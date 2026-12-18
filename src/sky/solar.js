const formats=new Map();
const clock=tz=>{let f=formats.get(tz);if(!f)formats.set(tz,f=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}));return f;};
export const hourIn=(tz,d=new Date())=>{const p=Object.fromEntries(clock(tz).formatToParts(d).map(x=>[x.type,+x.value]));return p.hour+p.minute/60;};
export const hourText=h=>{const m=Math.round(h*60)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');};

// NOAA solar approximation in the city's local hours. rise is null when the sun does not cross the horizon; up then says which side it is on.
export function sunOf(c,d=new Date()){
  const R=Math.PI/180,day=(d-Date.UTC(d.getUTCFullYear(),0,0))/864e5,g=2*Math.PI/365*(day-1);
  const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
  const dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
  const x=Math.cos(90.833*R)/(Math.cos(c.lat*R)*Math.cos(dec))-Math.tan(c.lat*R)*Math.tan(dec);
  if(Math.abs(x)>1)return {rise:null,set:null,up:x<-1};
  const off=((hourIn(c.tz,d)-(d.getUTCHours()+d.getUTCMinutes()/60)+36)%24)-12,ha=Math.acos(x)/R,m=h=>((h+off)%24+24)%24;
  return {rise:m((720-4*(c.lon+ha)-eq)/60),set:m((720-4*(c.lon-ha)-eq)/60),up:true};
}
// Maps a city's local hour to the reference day used by the sky presets.
export function warpHour(h,s,[a,b]){
  if(s.rise==null)return s.up?(a+b)/2:0;
  const len=(s.set-s.rise+24)%24,d=(h-s.rise+24)%24;
  return d<=len?a+d/len*(b-a):(b+(d-len)/(24-len)*(24-b+a))%24;
}
