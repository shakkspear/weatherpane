import {makeSky,WX,SUN} from './sky/engine'
import {makeGlass} from './sky/glass'
import {applyTone} from './sky/tone'
import css from './sky/sky.css'
export {hourText} from './sky/solar'
export {weatherIcon} from './sky/icons'
export const name=__NAME__, prefix='--wp-'
export const times={sunrise:SUN[0],day:12,sunset:SUN[1],night:22}
const english='Clear|Partly cloudy|Mostly cloudy|Overcast|Drizzle|Light rain|Rain|Heavy rain|Thunderstorm|Sleet|Flurries|Snow|Heavy snow|Blizzard|Hail|Fog|Haze|Smoke|Dust|Wind|Hurricane|Heat|Cold|Sun shower|Sun snow|Freezing rain'.split('|')
export const labels=Object.fromEntries(Object.keys(WX).map((k,i)=>[k,{zh:WX[k].name,en:english[i]}]))

function position(el){
  const style=el.style
  const old=['position','isolation'].map(k=>[k,style.getPropertyValue(k),style.getPropertyPriority(k)])
  if(getComputedStyle(el).position==='static')style.position='relative'
  style.isolation='isolate'
  return ()=>{for(const args of old)style.setProperty(...args)}
}
export function createSky(container,options={}){
  let wx='clear',hour=12,dead=false,glass,engine,firstTone
  function read({condition=wx,time,hour:h}){
    if(h===undefined){
      if(time!==undefined&&(typeof time!=='string'||!Object.hasOwn(times,time)))throw RangeError('Invalid time')
      h=time===undefined?hour:times[time]
    }
    if(typeof condition!=='string'||!Object.hasOwn(WX,condition)||!Number.isFinite(h)||h<0||h>24)throw RangeError('Invalid condition or hour')
    wx=condition;hour=h
  }
  read(options)
  const wall=document.createElement('div'),style=document.createElement('style')
  const panels=new Map(),restore=position(container)
  style.textContent=css
  wall.className='wp-wall'
  wall.dataset.mode=options.light?'light':'dark'
  wall.append(style);container.prepend(wall)
  const elements={has:el=>panels.has(el),[Symbol.iterator]:()=>panels.keys()}
  const scene=()=>({wx,solar:()=>hour,anim:true})
  function tone(pixels){
    const color=applyTone(pixels,wall)
    glass?.measure()
    const value={color,glass:wall.style.getPropertyValue('--wp-glass'),ink:wall.style.getPropertyValue('--wp-sky-ink')}
    if(engine)options.onTone?.(value)
    else firstTone=value
  }
  function reconcile(canvas){
    if(!options.refraction||!panels.size||!engine.ok){
      glass?.stop();glass=null
    }else if(!glass){
      glass=makeGlass(wall,{engine,canvas,onRestore(restored){
        glass=null;reconcile(restored);engine.sync()
      }})
    }
  }
  function sync(){reconcile();engine.sync();glass?.measure()}
  function stop(){
    if(dead)return
    dead=true;glass?.stop();engine?.stop();engine=glass=null
    for(const undo of panels.values())undo()
    panels.clear();wall.remove();restore()
  }
  try{
    engine=makeSky(wall,scene(),tone,elements,reconcile)
    if(firstTone)options.onTone?.(firstTone)
  }catch(error){stop();throw error}
  return {
    get renderer(){return engine?.ok?'webgl':'gradient'},
    get hdr(){return !!engine?.hdr},
    set(next){if(!dead){read(next);engine.update(scene())}},
    attachGlass(el){
      if(dead||panels.has(el))return
      panels.set(el,position(el));sync()
    },
    detachGlass(el){
      if(!panels.has(el))return
      panels.get(el)();panels.delete(el);sync()
    },
    stop
  }
}
