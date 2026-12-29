'use strict';
// Public Web client ID only. Access tokens stay in memory.
const GOOGLE_WEB_CLIENT = '896918456070-8rtviveb95apo5fhhm5794elgose2dt4.apps.googleusercontent.com';
const driveScope = 'https://www.googleapis.com/auth/drive.appdata';
const api = 'https://www.googleapis.com/drive/v3/files';
const upload = 'https://www.googleapis.com/upload/drive/v3/files';
const fileName = 'kennethsam-academy-progress-v2.json';
function combineProgress(remote, local) {
  const result = {...remote,notes:{...remote.notes}};
  for (const k of ['completed','missions','bosses','quests','hints'])
    result[k] = [...new Set([...remote[k],...local[k]])];
  for (const [id,note] of Object.entries(local.notes)) {
    if (!note || result.notes[id]===note) continue;
    if (!result.notes[id]) result.notes[id]=note;
    else if (!result.notes[id].endsWith('\n\nFrom this browser\n'+note))
      result.notes[id]+='\n\nFrom this browser\n'+note;
  }
  if (Object.values(result.notes).some(n=>n.length>15000)) throw Error('A combined note is too long. Export your notes and shorten them before merging.');
  result.camp=Math.max(remote.camp,local.camp);
  return validState(result);
}
function makeDrive(token) {
  async function request(url,options={}) {
    const response=await fetch(url,{...options,headers:{...options.headers,Authorization:'Bearer '+token},cache:'no-store',redirect:'error'});
    if(!response.ok) throw Error(response.status===401?'Google session expired. Export unsaved work before reconnecting.':'Drive could not complete the request. Check access and retry.');
    return response.json();
  }
  async function head(){
    const params=new URLSearchParams({spaces:'appDataFolder',q:"trashed = false and name = '"+fileName+"'",fields:'nextPageToken,files(id,version)',pageSize:'2'});
    const listing=await request(api+'?'+params);
    if(listing.files.length>1||listing.nextPageToken)throw Error('Multiple cloud saves found. Sync paused to protect both copies.');
    return listing.files[0]||null;
  }
  let base=null;
  return {
    async read(){
      const found=await head();
      if(!found)return null;
      const raw=await request(api+'/'+encodeURIComponent(found.id)+'?alt=media');
      if(!raw||!raw.notes||Object.values(raw.notes).some(n=>typeof n!=='string'||n.length>15000))throw Error('Cloud save cannot be read safely.');
      const parsed=validState(raw);base=found;return parsed;
    },
    async write(data){
      const now=await head();
      if(now?.id!==base?.id||now?.version!==base?.version)throw Error('Another device changed the save. Export this copy before reloading from Drive.');
      const json=JSON.stringify(data);
      if(base){
        base=await request(upload+'/'+encodeURIComponent(base.id)+'?uploadType=media&fields=id,version',{method:'PATCH',headers:{'Content-Type':'application/json'},body:json});
      } else {
        const sep='academy_'+crypto.randomUUID();
        const body=['--'+sep,'Content-Type: application/json; charset=UTF-8','',JSON.stringify({name:fileName,parents:['appDataFolder']}),'--'+sep,'Content-Type: application/json; charset=UTF-8','',json,'--'+sep+'--',''].join('\r\n');
        base=await request(upload+'?uploadType=multipart&fields=id,version',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+sep},body});
      }
    }
  };
}
function installSync(){
  const panel=document.getElementById('cloud');
  if(!panel||!GOOGLE_WEB_CLIENT)return;
  let generation=0,drive=null,dirty=false,busy=false,timer,guest=null,error='',connecting=false,client;
  const localSave=save;
  function show(){
    const label=error||(connecting?'Connecting to Google…':!drive?'Guest · saved on this browser':busy?'Saving to Drive…':dirty?'Changes waiting to sync':'Saved to Google Drive');
    panel.innerHTML='<span role="status">'+esc(label)+'</span>'+(drive?
      '<button id="sync-now">Sync now</button><button id="logout">Sign out</button>':
      '<button id="google-login" '+(connecting||!client?'disabled':'')+'>Sign in with Google</button>')+
      '<details><summary>What gets saved?</summary>Signing in saves progress, study notes, skills, hints and your last lesson in the Academy’s private Google Drive app folder. Guest progress stays separate. Use one device at a time and wait for “Saved to Google Drive” before switching. Google may require a new sign-in after a refresh. Export a backup under Your progress if saving fails.</details>';
    const status=document.querySelector('#topbar .status');
    if(status&&drive)status.textContent='Google Drive · see sync status above';
  }
  async function flush(){
    if(!drive||busy||!dirty)return;
    busy=true;error='';show();
    try{
      while(dirty){
        dirty=false;
        await drive.write(JSON.parse(JSON.stringify(state)));
      }
    }catch(e){dirty=true;error=e.message;}
    finally{busy=false;show();}
  }
  save=function(){
    if(!drive){localSave();return;}
    generation++;dirty=true;clearTimeout(timer);timer=setTimeout(flush,900);show();
  };
  const drawShell=shell;
  shell=function(route){drawShell(route);show();};
  function goHome(){if(location.hash==='#dashboard')render();else go('dashboard');show();}
  async function login(response){
    try{
      if(!response.access_token)throw Error('Google sign-in was cancelled or access was declined.');
      const candidate=makeDrive(response.access_token);
      const cloud=await candidate.read();
      const snapshot=JSON.stringify(state);const local=validState(state);
      let selected=cloud;
      if(!cloud){
        if(!await ask('Create a private Drive save using this browser’s progress and study notes? Cancel to stay in guest mode.'))return;
        selected=local;
      }else if(JSON.stringify(local)!==JSON.stringify(blank())){
        const merge=await ask('Drive has '+cloud.completed.length+' mastered lessons. This browser has '+local.completed.length+'. Confirm to combine achievements and notes, keeping Drive skills, mana and last lesson. Cancel to use Drive alone and leave the guest copy here.');
        if(merge)selected=combineProgress(cloud,local);
      }
      if(snapshot!==JSON.stringify(state))throw Error("Guest progress changed. Please sign in again.");
      if(JSON.stringify(selected)!==JSON.stringify(cloud))await candidate.write(selected);
      guest=state;state=selected;drive=candidate;error='';goHome();
    }catch(e){error=e.message;}
    finally{connecting=false;show();}
  }
  panel.addEventListener('click',async e=>{
    if(e.target.id==='google-login'&&client&&!connecting){
      connecting=true;error='';show();
      try{client.requestAccessToken({prompt:'select_account'});}catch{connecting=false;error='Allow the Google sign-in window and try again.';show();}
    }
    if(e.target.id==='sync-now'&&drive&&!busy){
      if(dirty){await flush();return;}
      const current=drive,revision=generation;busy=true;document.getElementById('main').inert=true;
      try{const fresh=await current.read();if(current===drive&&generation===revision&&!dirty&&fresh){state=fresh;error='';goHome();}}catch(e){error=e.message;}finally{document.getElementById('main').inert=false;busy=false;if(dirty)error='Progress changed during refresh. Export a backup before reconnecting.';show();}
    }
    if(e.target.id==='logout'&&drive&&!busy){
      clearTimeout(timer);await flush();
      if(dirty&&!await ask('Drive has unsaved changes. Export a backup first if needed. Confirm to discard unsaved changes and return to guest mode.'))return;
      drive=null;state=guest;guest=null;dirty=false;error='';goHome();
    }
  });
  window.addEventListener('beforeunload',e=>{if(dirty||busy){e.preventDefault();e.returnValue='';}});
  window.addEventListener('online',flush);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();});
  const sdk=document.createElement('script');
  sdk.src='https://accounts.google.com/gsi/client';
  sdk.onload=()=>{client=google.accounts.oauth2.initTokenClient({client_id:GOOGLE_WEB_CLIENT,scope:driveScope,include_granted_scopes:false,callback:login,error_callback:()=>{connecting=false;error='Google sign-in closed. Guest progress is unchanged.';show();}});show();};
  sdk.onerror=()=>{error='Google sign-in is unavailable. Guest mode still works.';show();};
  document.head.append(sdk);show();
}
installSync();
