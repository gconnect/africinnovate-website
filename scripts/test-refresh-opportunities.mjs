import assert from 'node:assert/strict'
import {applyReview} from './refresh-opportunities.mjs'
const at = new Date('2026-12-29T20:00:00Z')
const now=at.toISOString()
const prior={schemaVersion:1,listings:[],failedChecks:[],lastSuccessfulReviewAt:'2026-12-28T20:00:00Z'}
const listing={id:'demo',kind:'Internship',title:'Test role',organisation:'Test employer',location:'Nigeria',source:'Employer',href:'https://example.com/example',detail:'Test only',level:'Entry level',tracks:['web-development']}
const check={id:listing.id,href:listing.href,status:'open',checkedAt:now,evidence:'Test fixture: verified role application.',listing}
const good=applyReview(prior,{schemaVersion:1,checks:[check]},at)
assert.equal(good.listings.length,1)
assert.equal(good.listings[0].visibleUntil,'2027-01-01T20:00:00.000Z')
const bad=applyReview(good,{schemaVersion:1,checks:[{...check,status:'unverified',evidence:'Source access failed'}]},at)
assert.equal(bad.listings.length,0)
assert.equal(bad.failedChecks[0].status,'unverified')
const failed = applyReview(prior,{schemaVersion:1,checks:[{...check,status:'unverified'}]},at)
assert.equal(failed.lastSuccessfulReviewAt,prior.lastSuccessfulReviewAt)
assert.throws(()=>applyReview(prior,{schemaVersion:1,checks:[]},at))
assert.throws(()=>applyReview(prior,{schemaVersion:1,checks:[{...check,checkedAt:'2026-12-20T00:00:00Z'}]},at))
assert.throws(()=>applyReview(good,{schemaVersion:1,checks:[{...check,id:'dupe',listing:{...listing,id:'dupe',href:listing.href+'?utm_source=test'}}]},at))
const dated={...check,listing:{...listing,deadline:'29 Dec',closesAt:'2026-12-29T19:59:00Z'}}
assert.equal(applyReview(prior,{schemaVersion:1,checks:[dated]},at).listings.length,0)
console.log('Refresh checks PASS: positive, failed source, no fake successful timestamp, stale timestamp, duplicates, expired deadline')
