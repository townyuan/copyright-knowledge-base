import test from 'node:test'
import assert from 'node:assert/strict'
import worker from './worker.mjs'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const host='ai-copyright.townyuan.tw',origin='https://'+host
test('anonymous AI protection, SQLite admission and accounting',async t=>{
 const dir=mkdtempSync(join(tmpdir(),'quota-'))
 const old=Date.now, http=global.fetch
 t.after(()=>{Date.now=old;global.fetch=http;rmSync(dir,{recursive:true,force:true})})
 let time=Date.UTC(2026,11,27,12),n=0,count=0
 Date.now=()=>time
 global.fetch=async(url,o)=>Response.json({success:o.body.get('response')!=='invalid',hostname:host,action:'copyright_ask'})
 const DB={
  prepare(sql){return {sql,bind(...args){this.args=args;return this},run(){return DB.batch([this]).then(rows=>rows[0])}}},
  async batch(q){
   const p=spawnSync('python3',['-c',`
import json,sqlite3,sys
db=sqlite3.connect(sys.argv[1])
db.row_factory=sqlite3.Row
results=[]
with db:
 for q in json.load(sys.stdin):
  stmt=db.execute(q['sql'],q.get('args',[]))
  results.append(dict(meta=dict(changes=stmt.rowcount),results=list(map(dict,stmt.fetchall()))))
print(json.dumps(results))`,join(dir,'test.db')],{input:JSON.stringify(q)})
   assert.equal(p.status,0,p.stderr.toString())
   return JSON.parse(p.stdout)
  }
 }
 const env={DB,TURNSTILE_SECRET:'local',AI:{async run(){count++;return {response:'ok',usage:{neurons:6.25}}}}}
 async function ask(ip='192.0.2.1',token=String(++n),device='a'){
  const body=JSON.stringify({q:'授權',docs:['著作權法第37條'],token})
  const res=await worker.fetch(new Request(origin+'/api/ask',{method:'POST',headers:{origin,'Content-Type':'application/json','CF-Connecting-IP':ip,'Content-Length':Buffer.byteLength(body),cookie:'__Host-qa='+device.repeat(36)},body}),env)
  const d=await res.json()
  return d.error||d.remaining
 }
 assert.equal(await ask(undefined,'invalid'),'verify')
 assert.equal(count,0)
 assert.deepEqual(await Promise.all([ask(),ask(),ask(),ask()]).then(a=>a.sort()),[7,8,9,'minute'])
 assert.equal(await ask('192.0.2.2'),'minute')
 assert.equal(await ask(undefined,undefined,'b'),'minute')
 for(let i=4;i<=10;i++){if(i%3===1)time+=60000;assert.equal(await ask(),10-i)}
 assert.equal(await ask(),'daily')
 assert.equal(count,10)
 assert.equal((await DB.batch([DB.prepare('select sum(cost) as spent from calls')]))[0].results[0].spent,62500000)
 await DB.prepare('update calls set cost=800000000').run()
 assert.equal(await ask('192.0.2.4',undefined,'c'),'budget')
 assert.equal(count,10)
 time+=86400000
 assert.equal(await ask(),9)
 const request=(key='',body,source=origin)=>worker.fetch(new Request(origin+'/api/admin'+(body?'/state':''),{method:body?'POST':'GET',headers:{'CF-Connecting-IP':'192.0.2.50',cookie:key,origin:source,'X-Admin-Action':'1','Content-Type':'application/json'},body:body?JSON.stringify(body):undefined}),env)
 const gate=await request()
 assert.equal(gate.status,403)
 const cookie=gate.headers.get('set-cookie').split(';')[0]
 const text=await gate.text()
 assert.ok(!text.includes('今日全站用量'))
 const fp=text.match(/<code>([0-9a-f]{64})<\/code>/)[1]
 await DB.prepare('INSERT INTO owner9 VALUES(1,?,?)').bind(fp,time+30*86400000).run()
 const upgrade=(await import('./worker.mjs?upgrade')).default
 assert.equal((await upgrade.fetch(new Request(origin+'/api/admin',{headers:{cookie}}),env)).status,200)
 assert.equal((await request('bad',{paused:true})).status,403)
 assert.equal((await request(cookie,{paused:true},'https://example.com')).status,403)
 assert.equal((await request(cookie,{paused:true})).status,200)
 assert.equal(await ask(),'paused')
 assert.equal(count,11)
 assert.equal((await request(cookie,{paused:false})).status,200)
 assert.equal(await ask(),8)
 for(const [used,msg] of [[5000,'已達 50%'],[7000,'已達 70%'],[8000,'已達 80%']]){
  await DB.prepare('UPDATE calls SET cost=? WHERE dt=?').bind(used*500000,time-time%86400000).run()
  const page=await request(cookie)
  assert.equal(page.status,200)
  assert.ok((await page.text()).includes(msg))
 }
 time+=86400000
 assert.equal(await ask(),9)
 assert.equal((await DB.batch([DB.prepare('select count(*) n from totals9')]))[0].results[0].n,1)
 const issue=async()=>{
  const gate=await request()
  const key=gate.headers.get('set-cookie').split(';')[0]
  const r=await request(key,{action:'issue'})
  assert.equal(r.status,200)
  return {key:r.headers.get('set-cookie').split(';')[0],code:(await r.json()).code}
 }
 const approve=(d,name)=>request(cookie,{action:'approve',name,code:d.code})
 const b=await issue(),c=await issue(),d=await issue()
 assert.equal((await request(b.key,{action:'approve',code:c.code,name:'unauthorized'})).status,403)
 assert.equal((await approve(b,'手機')).status,200)
 assert.equal((await approve(b,'手機')).status,409)
 assert.equal((await request(b.key)).status,200)
 const race=(await Promise.all([approve(c,'平板'),approve(d,'第四台')])).map(r=>r.status)
 assert.deepEqual([...race].sort(),[200,409])
 const id=(await DB.batch([DB.prepare("SELECT id FROM devices10 WHERE name='手機'")]))[0].results[0].id
 assert.equal((await request(cookie,{action:'revoke',id})).status,200)
 assert.equal((await request(b.key)).status,403)
 assert.equal((await request(b.key,{paused:true})).status,403)
 assert.equal((await approve(b,'replay')).status,409)
 assert.equal((await approve(race[0]===409?c:d,'替補')).status,200)
 const late=await issue()
 time+=24*86400000
 const warning=await (await request(cookie)).text()
 assert.ok(warning.includes('有裝置將於 7 天內到期'))
 assert.equal((await request(cookie,{action:'renew',id:'original'})).status,200)
 time+=7*86400000
 assert.equal((await request(c.key)).status,403)
 assert.equal((await request(cookie)).status,200)
 assert.equal((await approve(late,'逾時')).status,409)
 assert.equal((await request(cookie,{action:'logout'})).status,200)
 assert.equal((await request(cookie)).status,403)
})
