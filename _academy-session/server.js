import http from 'node:http';
import {randomBytes,createCipheriv,createDecipheriv} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const origin='https://kennethsam.com',scope='https://www.googleapis.com/auth/drive.appdata';
const name='__Host-academy', lifetime=30*86400;
const encode=b=>b.toString('base64url');
export function handler({CLIENT_ID,CLIENT_SECRET,SESSION_KEY},send=fetch){
  const key=Buffer.from(SESSION_KEY,'base64');
  if(key.length!==32||!CLIENT_ID||!CLIENT_SECRET)throw Error('Missing session configuration');
  function seal(refresh){
    const iv=randomBytes(12), cipher=createCipheriv('aes-256-gcm',key,iv);
    const data=Buffer.concat([cipher.update(JSON.stringify({refresh,until:Date.now()+lifetime*1000})),cipher.final()]);
    return [iv,data,cipher.getAuthTag()].map(encode).join('.');
  }
  function open(value){
    const [iv,data,tag]=value.split('.').map(v=>Buffer.from(v,'base64url'));
    const decipher=createDecipheriv('aes-256-gcm',key,iv);
    decipher.setAuthTag(tag);
    const session=JSON.parse(Buffer.concat([decipher.update(data),decipher.final()]));
    if(session.until>Date.now())return session.refresh;
  }
  return async(req,res)=>{
    const reply=(status,data={})=>{res.writeHead(status);res.end(JSON.stringify(data))};
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Content-Type','application/json');
    res.setHeader('X-Content-Type-Options','nosniff');
    if(req.headers.origin!==origin)return reply(403);
    res.setHeader('Access-Control-Allow-Origin',origin);
    res.setHeader('Access-Control-Allow-Credentials','true');
    res.setHeader('Access-Control-Allow-Headers','Content-Type, X-Requested-With');
    res.setHeader('Access-Control-Allow-Methods','POST');
    if(req.method==='OPTIONS')return reply(204);
    if(req.method!=='POST'||req.headers['x-requested-with']!=='XMLHttpRequest'||req.headers['content-type']!=='application/json')return reply(403);
    const cookie=v=>res.setHeader('Set-Cookie',name+'='+v+'; Max-Age='+(v?lifetime:0)+'; Path=/; Secure; HttpOnly; SameSite=None; Partitioned');
    if(req.url==='/logout'){cookie('');return reply(204)}
    let grant;
    if(req.url==='/connect'){
      try{
        let body='';
        for await(const chunk of req){body+=chunk;if(body.length>4096)return reply(413)}
        const {code}=JSON.parse(body);
        if(!code||typeof code!=='string')return reply(400);
        grant={code,grant_type:'authorization_code',redirect_uri:origin};
      }catch{return reply(400)}
    }else if(req.url==='/refresh'){
      let refresh;
      try{refresh=open((req.headers.cookie||'').split(/; */).find(s=>s.startsWith(name+'=')).slice(name.length+1))}catch{}
      if(!refresh)return reply(401);
      grant={refresh_token:refresh,grant_type:'refresh_token'};
    }else return reply(404);
    try{
      const response=await send('https://oauth2.googleapis.com/token',{method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),body:new URLSearchParams({...grant,client_id:CLIENT_ID,client_secret:CLIENT_SECRET})});
      const data=await response.json();
      if(!response.ok)return reply(data.error==='invalid_grant'?401:502);
      if(!data.access_token||!data.scope?.split(' ').includes(scope)||data.scope.trim()!==scope)return reply(403);
      if(data.refresh_token)cookie(seal(data.refresh_token));
      return reply(200,{access_token:data.access_token,expires_in:data.expires_in,remembered:!!(grant.refresh_token||data.refresh_token)});
    }catch{return reply(502)}
  };
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)http.createServer(handler(process.env)).listen(Number(process.env.PORT||8080),'0.0.0.0');
