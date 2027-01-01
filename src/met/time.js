import {sunOf} from '../sky/solar.js'

// Compare on a 24-hour UTC clock so both daylight and twilight can wrap midnight.
const wrap=h=>(h+24)%24
const distance=(a,b)=>Math.abs(wrap(a-b+12)-12)

export function timeFor(lat,lon,date=new Date()){
  const ms=date.getTime()
  if(!Number.isFinite(ms))throw RangeError('Invalid date')
  const {rise,set,up}=sunOf({lat,lon,tz:'UTC'},date)
  if(rise===null)return up?'day':'night'

  const hour=wrap(ms%86400000/3600000)
  const dawn=distance(hour,rise),dusk=distance(hour,set)
  // Within half an hour of either event, prefer the closer one near the poles.
  if(Math.min(dawn,dusk)<=0.5)return dawn<=dusk?'sunrise':'sunset'
  return wrap(hour-rise)<wrap(set-rise)?'day':'night'
}
