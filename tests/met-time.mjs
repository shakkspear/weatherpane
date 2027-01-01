import {test} from 'node:test'
import assert from 'node:assert/strict'
import {timeFor} from '../src/met/time.js'

test('sunrise and sunset extend 30 minutes on each side of the event',()=>{
  // At 0°N 0°E, the solar model gives about 06:04:45 and 18:11:16 UTC.
  const at=time=>timeFor(0,0,new Date('2026-03-20T'+time+'Z'))
  assert.equal(at('05:34:30'),'night')
  assert.equal(at('05:35:00'),'sunrise')
  assert.equal(at('06:34:30'),'sunrise')
  assert.equal(at('06:35:00'),'day')
  assert.equal(at('17:41:00'),'day')
  assert.equal(at('17:41:30'),'sunset')
  assert.equal(at('18:41:00'),'sunset')
  assert.equal(at('18:41:30'),'night')
})

test('daylight in Brisbane spans UTC midnight',()=>{
  const at=time=>timeFor(-27.4698,153.0251,new Date(time))
  assert.equal(at('2026-12-20T19:00Z'),'sunrise')
  assert.equal(at('2026-12-20T23:00Z'),'day')
  assert.equal(at('2026-12-21T12:00+10:00'),'day')
  assert.equal(at('2026-12-21T08:45Z'),'sunset')
  assert.equal(at('2026-12-21T12:00Z'),'night')
})

test('twilight windows wrap across UTC midnight in both directions',()=>{
  for(const time of ['2026-03-19T23:59Z','2026-03-20T00:01Z']){
    assert.equal(timeFor(0,92,new Date(time)),'sunrise')
    assert.equal(timeFor(0,-88,new Date(time)),'sunset')
  }
})

test('overlapping twilight windows use the nearest crossing',()=>{
  assert.equal(timeFor(65.7,0,new Date('2026-06-20T23:55Z')),'sunset')
  assert.equal(timeFor(65.7,0,new Date('2026-06-21T00:05Z')),'sunrise')
  assert.equal(timeFor(67.38,0,new Date('2026-12-21T11:53Z')),'sunrise')
  assert.equal(timeFor(67.38,0,new Date('2026-12-21T12:03Z')),'sunset')
})

test('polar day and night reverse between hemispheres',()=>{
  for(const hour of ['00','12']){
    const june=new Date(`2026-06-21T${hour}:00Z`)
    const december=new Date(`2026-12-21T${hour}:00Z`)
    assert.equal(timeFor(78,15,june),'day')
    assert.equal(timeFor(78,15,december),'night')
    assert.equal(timeFor(-90,0,june),'night')
    assert.equal(timeFor(-90,0,december),'day')
  }
})

test('invalid dates cannot silently select a scene',()=>{
  assert.throws(()=>timeFor(0,0,new Date(NaN)),RangeError)
})
