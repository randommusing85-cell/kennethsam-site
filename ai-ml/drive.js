'use strict';
// Public Web client ID only. Access tokens stay in memory.
const GOOGLE_WEB_CLIENT = '896918456070-8rtviveb95apo5fhhm5794elgose2dt4.apps.googleusercontent.com';
const driveScope = 'https://www.googleapis.com/auth/drive.appdata';
const api = 'https://www.googleapis.com/drive/v3/files';
const upload = 'https://www.googleapis.com/upload/drive/v3/files';
const fileName = 'kennethsam-ai-ml-v1.json';
function makeDrive(token) {
  async function request(url,options={}) {
    const perform=()=>fetch(url,{...options,headers:{...options.headers,Authorization:'Bearer '+token},cache:'no-store',redirect:'error'});
    const response=await perform();
    if(!response.ok) throw Error(response.status===401?'Google session expired. Sync again.':'Drive could not complete the request. Check access and retry.');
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
    metadataForAccount:head,
    metadata:()=>base,
    async read(){
      const found=await head();
      if(!found)return null;
      const raw=await request(api+'/'+encodeURIComponent(found.id)+'?alt=media');
      base=found;return raw;
    },
    async write(data){
      const now=await head();
      if(now?.id!==base?.id||now?.version!==base?.version)throw Error('Another device updated progress. Sync again.');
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
function combine(local,remote,ids){
  const result={schema:1,marks:{},scores:{}};
  if(remote&&(remote.schema!==1||!remote.marks||!remote.scores))throw Error('Unknown save format. No changes made.');
  for(const id of ids){
    const here=local.marks[id]||(local.done.includes(id)?{time:0,on:true}:null);
    const there=remote?.marks[id];
    if(there!=null&&(!Number.isSafeInteger(there.time)||typeof there.on!=='boolean'))throw Error('Invalid cloud completion record.');
    const mark=there&&(!here||there.time>here.time)?there:here;
    if(mark)result.marks[id]={time:mark.time,on:mark.on};
    const score=remote?.scores[id];
    if(score!=null&&![0,1,2].includes(score))throw Error('Invalid cloud quiz score.');
    const best=Math.max(local.scores[id]??-1,score??-1);
    if(best>=0)result.scores[id]=best;
  }
  return result;
}
function startSync(state,ids,save,refresh){
  const button=document.getElementById('connect');
  const status=document.getElementById('message');
  const profile='ks-ml-drive-id';
  function reset(msg){
    status.textContent=msg;
    button.disabled=false;
    button.textContent='Sync with Google Drive';
  }
  async function sync(response){
    try{
      if(!response.access_token)throw Error('Sign-in cancelled. Progress stays on this device.');
      const drive=makeDrive(response.access_token);
      const remote=await drive.read();
      const previous=localStorage.getItem(profile);
      if(previous&&previous!==drive.metadata()?.id)throw Error('Choose the Google account previously linked to this browser profile.');
      if(!previous&&!confirm('Combine this browser’s AI/ML progress with the selected Google account? Only use your own browser profile. Use a separate browser profile for another learner.'))return reset('Sync cancelled.');
      const merged=combine(state,remote,ids);
      if(!remote||JSON.stringify(merged)!==JSON.stringify(remote))await drive.write(merged);
      localStorage.setItem(profile,drive.metadata().id);
      const latest=combine(state,merged,ids);
      state.marks=latest.marks;
      state.scores=latest.scores;
      state.done=ids.filter(id=>state.marks[id]?.on);
      refresh();
      if(!save())return reset('Drive saved. Local storage unavailable.');
      reset(JSON.stringify(latest)===JSON.stringify(merged)?'Synced at '+new Date().toLocaleTimeString()+'. Sync again after studying.':'Progress changed during sync. Sync again.');
    }catch(e){reset(e.message+' Your local progress is still available.')}
  }
  const sdk=document.createElement('script');
  sdk.src='https://accounts.google.com/gsi/client';
  sdk.onerror=()=>{button.textContent='Google unavailable';status.textContent='Check your connection and reload. Local study still works.'};
  sdk.onload=()=>{
    const client=google.accounts.oauth2.initTokenClient({
      client_id:GOOGLE_WEB_CLIENT,scope:driveScope,include_granted_scopes:false,
      callback:sync,error_callback:()=>reset('Sign-in closed. Your progress stays here.')
    });
    reset('Highest scores and the most recent completion changes are kept. Sync one device at a time.');
    button.onclick=()=>{
      button.disabled=true;
      status.textContent='Waiting for Google…';
      try{client.requestAccessToken({prompt:'select_account'})}catch{reset('Allow Google sign-in and try again.')}
    };
  };
  document.head.append(sdk);
}
