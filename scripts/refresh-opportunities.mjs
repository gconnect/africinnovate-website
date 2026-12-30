// Safe data-only refresh. The scheduled reviewer verifies original sources and
// supplies explicit evidence, never treats an HTTP 200/JS shell as proof of availability.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const base = path.dirname(fileURLToPath(import.meta.url))
const target = path.join(base,'../data/opportunities.json')
const tracks=new Set(['web-development','data-analysis','cyber-security','digital-marketing','mobile-development','product-design','devops','product-management','ai-automation','blockchain'])
const kinds=new Set(['Job','Internship','Hackathon','Programme'])
const levels=new Set(['Entry level','Beginner friendly','Experienced','All levels'])
const canon=(value)=>{const u=new URL(value); if(u.protocol!=='https:'||u.username||u.password||u.port||!u.hostname.includes('.'))throw Error('Public HTTPS URL required'); u.hash=''; for(const k of [...u.searchParams.keys()])if(/^(utm_|gh_src$|ref$|source$)/i.test(k))u.searchParams.delete(k);return u.href.replace(/\/$/,'')}
const assert=(b,msg)=>{if(!b)throw Error(msg)}
const validDate=(v)=>typeof v==='string' && Number.isFinite(Date.parse(v))
const string=(v,max=500)=>typeof v==='string'&&v.trim().length>0&&v.length<=max
export function applyReview(previous, review, now=new Date()){
 const time=now.getTime(), stamp=now.toISOString()
 assert(previous.schemaVersion===1&&Array.isArray(previous.listings),'Invalid existing snapshot')
 assert(review.schemaVersion===1&&Array.isArray(review.checks)&&review.checks.length>0,'No source checks supplied')
 const items=new Map(previous.listings.map(x=>[x.id,x]))
 const failures=new Map((previous.failedChecks??[]).map(x=>[x.id,x]))
 const seen=new Set()
 let success=0
 for(const check of review.checks){
  assert(string(check.id,100)&&!seen.has(check.id),'Missing/duplicate check id')
  seen.add(check.id)
  assert(['open','closed','unverified'].includes(check.status),'Unknown source status')
  assert(validDate(check.checkedAt)&&Date.parse(check.checkedAt)<=time+60000&&Date.parse(check.checkedAt)>time-24*3600000,'Check timestamp is not fresh')
  assert(string(check.evidence,800),'Missing review evidence')
  const href=canon(check.href)
  if(check.status!=='open'){
   const old=items.get(check.id)
   if(old)assert(canon(old.href)===href,'Failure must match existing source')
   items.delete(check.id)
   failures.set(check.id,{id:check.id,href:check.href,status:check.status,checkedAt:check.checkedAt,reason:check.evidence})
   continue
  }
  const x=check.listing
  assert(x&&x.id===check.id&&canon(x.href)===href,'Listing/source mismatch')
  for(const k of ['title','organisation','location','source','detail'])assert(string(x[k]),'Missing listing '+k)
  assert(kinds.has(x.kind)&&levels.has(x.level),'Unknown opportunity category or level')
  assert(Array.isArray(x.tracks)&&x.tracks.length>0&&x.tracks.every(t=>tracks.has(t)),'Unknown track')
  const closed=x.closesAt ? Date.parse(x.closesAt):Infinity
  assert(!x.closesAt||validDate(x.closesAt)&&string(x.deadline),'Deadline requires exact closing timestamp and original display wording')
  assert(!x.deadline||x.closesAt,'Do not invent an unparseable deadline')
  if(closed<=time){items.delete(x.id);failures.set(x.id,{id:x.id,href:x.href,status:'closed',checkedAt:check.checkedAt,reason:'Published deadline passed.'});continue}
  if(x.officialGuide) {canon(x.officialGuide.href);assert(string(x.officialGuide.label),'Invalid guide label')}
  const old=items.get(x.id)
  if(old)assert(canon(old.href)===href,'Stable id/source changed; use a new unique id')
  const duplicate=[...items.values()].find(y=>y.id!==x.id&&canon(y.href)===href)
  assert(!duplicate,'Duplicate canonical posting: '+href)
  const {id,kind,title,organisation,location,detail,source,href:link,tracks:categories,level,deadline,closesAt,officialGuide}=x
  items.set(x.id,{id,kind,title,organisation,location,detail,source,href:link,tracks:[...new Set(categories)],level,...(deadline?{deadline,closesAt}:{}),...(officialGuide?{officialGuide}:{}),status:'open',checkedAt:check.checkedAt,checkedOn:check.checkedAt.slice(0,10),visibleUntil:new Date(Math.min(Date.parse(check.checkedAt)+72*3600000,closed)).toISOString(),evidence:check.evidence})
  failures.delete(x.id);success++
 }
 return {schemaVersion:1,lastAttemptAt:stamp,lastSuccessfulReviewAt:success?stamp:previous.lastSuccessfulReviewAt,listings:[...items.values()].filter(x=>x.status==='open'&&Date.parse(x.visibleUntil)>time),failedChecks:[...failures.values()],reviewSummary:{checked:review.checks.length,positivelyVerified:success}}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const file=process.argv[2]
 if(!file){console.error('Usage: node scripts/refresh-opportunities.mjs <review.json> [--write]');process.exit(2)}
 const previous=JSON.parse(fs.readFileSync(target,'utf8'))
 const next=applyReview(previous,JSON.parse(fs.readFileSync(file,'utf8')))
 console.log(JSON.stringify({active:next.listings.length,failedChecks:next.failedChecks.length,...next.reviewSummary,write:process.argv.includes('--write')},null,2))
 if(process.argv.includes('--write')){fs.writeFileSync(target+'.tmp',JSON.stringify(next,null,2)+'\n');fs.renameSync(target+'.tmp',target)}
}
