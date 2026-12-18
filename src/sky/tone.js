// The glass, the sky dimming and the title backing all follow the sky actually painted behind them.
const lum=c=>.2126*c[0]+.7152*c[1]+.0722*c[2],lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const rgba=(c,a)=>'rgba('+c.map(v=>Math.round(Math.min(255,v))).join()+','+a.toFixed(3)+')';
const blend=(a,b,t)=>a+(b-a)*t;


// d: RGBA bytes of the painted sky at 24x15.
export function applyTone(d,root){
  const light=root.dataset.mode==='light',px=[];for(let i=0;i<d.length;i+=4)px.push([d[i],d[i+1],d[i+2]]);
  const upper=px.slice(0,216),avg=[0,1,2].map(i=>upper.reduce((s,c)=>s+c[i],0)/upper.length),L=px.map(lum).sort((a,b)=>a-b),hi=L[Math.floor(L.length*.96)],lo=L[Math.floor(L.length*.04)];
  const dim=light?1:lim(150/hi,.58,1),h=hi*dim,set=(k,v)=>root.style.setProperty(k,v);
  const base=light?avg.map(c=>c+(255-c)*.93):avg.map(c=>c*36/Math.max(20,lum(avg))),T=lum(base);
  const a=light?lim((222-lo)/(T-lo),.62,.92):lim((h-70)/(h-T),.5,.84),up=light?base:base.map(c=>c*1.35+6);
  set('--wp-glass',rgba(base,a));set('--wp-pop',rgba(light?base.map(c=>c+(255-c)*.4):base.map(c=>c*1.1+4),1));set('--wp-glass2',rgba(up,Math.min(.94,a+.06)));set('--wp-dim',dim.toFixed(3));
  const top=px.slice(0,72).map(lum).sort((a,b)=>a-b),th=top[58]*dim,tl=top[4]*dim,dark=light&&top[36]>168;
  const s=dark?lim((185-tl)/(250-tl),0,.75):lim(1-118/th,0,.5);
  set('--wp-sky-ink',dark?'#1d1d1f':'#fff');set('--wp-scrim',rgba(dark?[250,250,252]:avg.map(c=>c*.12),s));
  // The status bar continues the top rows of the sky. The tags only match on phones.
  const strip=px.slice(0,48),under=dark?[250,250,252]:avg.map(c=>c*.12);
  return 'rgb('+[0,1,2].map(i=>Math.round(blend(strip.reduce((sum,c)=>sum+c[i],0)/strip.length*dim,under[i],s)))+')';
}
