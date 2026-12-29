'use strict';
// Public Web client ID only. Access tokens stay in memory.
const GOOGLE_WEB_CLIENT = '896918456070-8rtviveb95apo5fhhm5794elgose2dt4.apps.googleusercontent.com';
const driveScope = 'https://www.googleapis.com/auth/drive.appdata';
const api = 'https://www.googleapis.com/drive/v3/files';
const upload = 'https://www.googleapis.com/upload/drive/v3/files';
const fileName = 'kennethsam-ai-ml-v1.json';
const sessionHost='https://academy-session-896918456070.asia-southeast1.run.app';
async function sessionCall(path,code){
  const res=await fetch(sessionHost+'/'+path,{
    method:'POST',credentials:'include',cache:'no-store',redirect:'error',
    signal:AbortSignal.timeout(20000),
    headers:{'Content-Type':'application/json','X-Requested-With':'XMLHttpRequest'},
    body:JSON.stringify({code})
  });
  if(!res.ok)throw Error(res.status===401?'Reconnect Drive to renew access.':'Automatic sync unavailable. Reconnect Drive or continue locally.');
  return path==='logout'?null:res.json();
}
function makeDrive(token) {
  async function request(url,options={}) {
    const perform=()=>fetch(url,{...options,headers:{...options.headers,Authorization:'Bearer '+token},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(20000),keepalive:!!options.method});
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
  const result={schema:1,marks:{},scores:{},attempts:{}};
  const latest=(a,b)=>!a||b&&b.time>a.time?b:a;
  const last=latest(local.last,remote?.last);
  if(last&&Number.isSafeInteger(last.time)&&ids.some(id=>last.page===id||last.page===courseChecks[id][0])){
    result.last={page:last.page,time:last.time,quiz:!!last.quiz};
  }
  if(remote&&(remote.schema!==1||!remote.marks||!remote.scores))throw Error('Unknown save format. No changes made.');
  for(const id of ids){
    const attempt=latest(local.attempts[id]?.time!=null?local.attempts[id]:null,remote?.attempts?.[id]);
    if(attempt){
      if(!Number.isSafeInteger(attempt.time)||!Array.isArray(attempt.order)||!['0,1','1,0'].includes(attempt.order.join())||
         !Array.isArray(attempt.answers)||attempt.answers.length>2||![...attempt.order,...attempt.answers].every(n=>n===0||n===1))
        throw Error('Invalid quiz save. Sync paused.');
      result.attempts[id]={order:[...attempt.order],answers:[...attempt.answers],time:attempt.time};
    }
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
function startSync(state,ids,save,refresh,redraw,lesson){
  const profile='ks-ml-drive-id', flag='ks-ml-auto-v2';
  const button=document.getElementById('connect'), off=document.getElementById('disconnect');
  const status=document.getElementById('message')||document.createElement('a');
  if(!button){
    status.href='study.html';
    status.style.cssText='display:block;width:min(92%,1050px);margin:10px auto;font-size:14px';
    document.querySelector('header').after(status);
  }
  const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
  let enabled=get(flag)==='yes', busy=false, timer, changes=0, drive, expires=0, client, retry=0;
  function show(msg){
    status.textContent=msg;
    if(button){
      button.disabled=busy||!client;
      button.textContent=enabled?'Reconnect Google Drive':'Enable automatic sync with Google';
      off.hidden=!enabled;
      off.disabled=busy;
    }
  }
  function schedule(){
    if(!enabled)return;
    changes++;
    clearTimeout(timer);
    show('Saved locally · sync pending');
    timer=setTimeout(()=>sync(),450);
  }
  async function sync(code){
    if(busy||(!enabled&&!code))return;
    clearTimeout(timer);timer=null;
    busy=true;
    let message='Saved to Drive';
    show('Syncing with Google Drive…');
    clearTimeout(timer);
    try{
      if(!navigator.onLine)throw Error('Offline · changes stay here until you reconnect.');
      if(code||!drive||Date.now()>=expires){
        const auth=await sessionCall(code?'connect':'refresh',code);
        if(!auth.access_token)throw Error('Reconnect Google Drive.');
        drive=makeDrive(auth.access_token);
        expires=Date.now()+Math.max(0,(auth.expires_in||300)-60)*1000;
        if(code&&!auth.remembered)message='Progress merged once. Google did not grant automatic access. Reconnect to try again.';
      }
      const remote=await drive.read();
      const previous=get(profile);
      if(previous&&previous!==drive.metadata()?.id)throw Error('Reconnect with the Google account linked to this browser.');
      if(!code&&(!previous||get(flag)!=='yes'))throw Error('Automatic sync paused.');
      if(code&&message!=='Saved to Drive'&&remote){
        // Google can omit a new refresh token for a previously authorised app.
        try{
          const resumed=await sessionCall('refresh');
          const existing=makeDrive(resumed.access_token);
          if(resumed.remembered&&resumed.access_token&&(await existing.metadataForAccount())?.id===drive.metadata().id)
            message='Saved to Drive';
        }catch{}
      }
      const revision=changes;
      const merged=combine(state,remote,ids);
      if(!remote||JSON.stringify(merged)!==JSON.stringify(remote))await drive.write(merged);
      if(!code&&get(flag)!=='yes')return;
      localStorage.setItem(profile,drive.metadata().id);
      if(code){
        enabled=message==='Saved to Drive';
        if(enabled)localStorage.setItem(flag,'yes');
        else localStorage.removeItem(flag);
      }
      const latest=combine(state,merged,ids);
      const before=JSON.stringify(state);

      let changedAttempt=false;
      for(const [id,a] of Object.entries(latest.attempts)){
        if(!state.attempts[id]||a.time>(state.attempts[id].time??-1)){
          state.attempts[id]=a;
          if(id===lesson)changedAttempt=true;
        }
      }
      state.marks=latest.marks;
      state.scores=latest.scores;
      state.last=latest.last;
      state.done=ids.filter(id=>state.marks[id]?.on);
      if(before!==JSON.stringify(state)&&!save(true))message='Drive saved · browser storage unavailable';
      refresh();
      if(changedAttempt)redraw();
      retry=0;
      if(revision!==changes){
        schedule();
        message='Sync pending';
      }
    }catch(e){
      drive=null;
      message=e.message+' · Local study available';
      if(enabled&&navigator.onLine&&retry++<2&&!code){
        clearTimeout(timer);
        timer=setTimeout(()=>sync(),3000*retry);
      }
    }finally{busy=false;show(message)}
  }
  show(enabled?'Checking Drive…':button?'Automatic sync is off.':'Study on another device · Enable Drive sync →');
  if(button){
    const sdk=document.createElement('script');
    sdk.src='https://accounts.google.com/gsi/client';
    sdk.onerror=()=>show('Google sign-in unavailable. Reload to try again.');
    sdk.onload=()=>{
      const cancel=()=>{busy=false;show('Sign-in cancelled. Progress stays on this device.')};
      client=google.accounts.oauth2.initCodeClient({
        client_id:GOOGLE_WEB_CLIENT,scope:driveScope,include_granted_scopes:false,
        ux_mode:'popup',select_account:true,error_callback:cancel,
        callback:res=>{busy=false;if(res.code)sync(res.code);else cancel()}
      });
      show(status.textContent);
      button.onclick=()=>{
        if(!enabled&&!confirm('Remember this browser and combine progress with your Google Drive? Only enable this on your own device.'))return;
        busy=true;show('Waiting for Google…');
        try{client.requestCode()}catch{cancel()}
      };
    };
    document.head.append(sdk);
    off.onclick=()=>{
      localStorage.removeItem(flag);
      enabled=false;drive=null;clearTimeout(timer);
      show('Automatic sync is off on this browser.');
    };
  }
  window.addEventListener('storage',e=>{
    if(e.key===flag||e.key===null)location.reload();
  });
  window.addEventListener('online',()=>{retry=0;sync()});
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden||timer)sync();
  });
  if(enabled)sync();
  return schedule;
}
