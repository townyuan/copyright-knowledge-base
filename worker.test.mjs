// Local simulated identity and service tests. No external requests.
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
const origin='https://ai-copyright.townyuan.tw';
const client='demo.apps.googleusercontent.com';
const db=new Map([['oauth-client-id',client]]);
let calls=0;
const env={SESSIONS:{get:k=>db.get(k),put:(k,v,opts)=>{assert.equal(opts.expirationTtl,2592000);db.set(k,v)},delete:k=>db.delete(k)},AI:{run(){calls++;return {response:'test',usage:{neurons:1}}}}};
const send=(path,body,cookie='',site=origin)=>worker.fetch(new Request(origin+'/api/'+path,{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:site,'Content-Type':'application/json'},body:JSON.stringify(body)}),env);
test('personal session, access denial, expiry, sign-out and rate limit',async()=>{
 const pair=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',hash:'SHA-256',modulusLength:2048,publicExponent:new Uint8Array([1,0,1])},true,['sign','verify']);
 const pub=await crypto.subtle.exportKey('jwk',pair.publicKey);
 global.fetch=async()=>Response.json({keys:[{...pub,kid:'test'}]});
 const base=await send('session');
 const cookie=base.headers.get('Set-Cookie').split(';')[0];
 const {nonce}=await base.json();
 const encode=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
 const login=async extras=>{
  const claims={aud:client,iss:'https://accounts.google.com',email:'REPLACE_WITH_OWNER_BEFORE_DEPLOYMENT',email_verified:true,sub:'1',exp:Date.now()/1000+200,nonce,...extras};
  const p=encode({alg:'RS256',kid:'test'})+'.'+encode(claims);
  const sig=await crypto.subtle.sign('RSASSA-PKCS1-v1_5',pair.privateKey,Buffer.from(p));
  return send('login',{credential:p+'.'+Buffer.from(sig).toString('base64url')},cookie)
 };
 for(const invalid of [{nonce:'no'},{aud:'other'},{iss:'wrong'},{email:'other'},{email_verified:false},{exp:0}])assert.equal((await login(invalid)).status,403);
 const body={q:'demo',docs:['test']};
 assert.equal((await send('ask',body)).status,401);
 const auth=await login({});assert.equal(auth.status,200);
 const sid=auth.headers.getSetCookie()[1].split(';')[0];
 assert.equal((await send('ask',body,sid,'https://example.com')).status,403);
 assert.equal(calls,0);
 for(let i=0;i<10;i++)assert.equal((await send('ask',body,sid)).status,200);
 assert.equal((await send('ask',body,sid)).status,429);
 assert.equal((await send('logout',{},sid)).status,200);
 assert.equal((await send('ask',body,sid)).status,401);
 assert.equal(calls,10);
})
