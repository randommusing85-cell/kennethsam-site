import {handler} from './server.js';
import {randomBytes} from 'node:crypto';
import {Readable} from 'node:stream';
import test from 'node:test';
import assert from 'node:assert/strict';
test('session lifecycle',async t=>{
 const scope='https://www.googleapis.com/auth/drive.appdata';
 let response={scope,access_token:'short',refresh_token:'private'},calls=0;
 const serve=handler({CLIENT_ID:'test',CLIENT_SECRET:'secret',SESSION_KEY:randomBytes(32).toString('base64')},async(url,{body})=>{
   calls++;
   assert.equal(url,'https://oauth2.googleapis.com/token');
   if(body.has('refresh_token'))assert.equal(body.get('refresh_token'),'private');
   else assert.equal(body.get('redirect_uri'),'https://kennethsam.com');
   return Response.json(response);
 });
 const post=async(path,headers={})=>{
 const req=Object.assign(Readable.from(['{"code":"fake"}']),{url:'/'+path,method:'POST',headers:Object.fromEntries(new Headers({Origin:'https://kennethsam.com','X-Requested-With':'XMLHttpRequest','Content-Type':'application/json',...headers}))});
 const h=new Headers();let status,body;
 await serve(req,{setHeader:(k,v)=>h.set(k,v),writeHead:s=>status=s,end:v=>body=v});
 return new Response(status===204?null:body,{status,headers:h});
 };
 assert.equal((await post('connect',{Origin:'https://example.org'})).status,403);
 assert.equal((await post('connect',{'X-Requested-With':''})).status,403);
 assert.equal((await post('refresh')).status,401);assert.equal(calls,0);
 const first=await post('connect'),header=first.headers.get('set-cookie');
 assert.equal(first.status,200);assert.match(header,/Secure; HttpOnly; SameSite=None; Partitioned/);
 assert(!header.includes('private'));assert(!(await first.text()).includes('private'));
 const cookie=header.split(';')[0];
 delete response.refresh_token;
 assert.equal((await post('refresh',{cookie})).status,200);
 assert.equal((await post('refresh',{cookie:cookie.replace(/=./,'=xx')})).status,401);
 response.scope+=' extra';assert.equal((await post('refresh',{cookie})).status,403);
 assert.match((await post('logout')).headers.get('set-cookie'),/Max-Age=0/);
});
