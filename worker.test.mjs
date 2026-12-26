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
  prepare(sql){return {sql,bind(...args){this.args=args;return this},run(){return DB.batch([this])}}},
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
})
