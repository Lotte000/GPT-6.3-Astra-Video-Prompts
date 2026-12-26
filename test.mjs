import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import {runInNewContext} from 'node:vm'
const page=readFileSync(new URL('index.html',import.meta.url),'utf8')
const scripts=Array.from(page.matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1])
new Function(scripts[1])
const {build,presets}=runInNewContext(scripts[0]+';({build,presets})')
for(const p of presets)for(const en of [0,1])test(p[en],()=>{
 for(const mode of [0,1,2])for(const fps of [24,25,30,50,60]){
 const {prompt,cuts}=build({brief:p[2+en],anchors:p[6+en],beats:p[8+en].join('\n'),seconds:p[4],ratio:p[5],mode,en,fps})
 assert.equal(cuts[0].start,0)
 assert.equal(cuts.at(-1).end,p[4]*fps)
 assert.ok(!prompt.includes('undefined')&&prompt.includes(p[6+en]))
 cuts.forEach((c,i)=>{assert.ok(c.end>c.start&&prompt.includes(c.beat));if(i)assert.equal(c.start,cuts[i-1].end)})
 }
})
const base={brief:'test',anchors:'',seconds:1,fps:25,ratio:'1:1',beats:'A\nB\nC',en:1,mode:0}
test('rounding distributes remaining frame',()=>assert.equal(build(base).cuts.map(x=>x.end-x.start).join(','),'8,9,8'))
test('reject empty or impossible budgets',()=>{
 for(const changes of [{seconds:0},{seconds:1.5},{beats:' '},{beats:'x\n'.repeat(26)},{brief:''}])assert.throws(()=>build({...base,...changes}))
})
