import {useEffect,useRef} from 'react'
import {createSky} from './index.js'

// A stable object ref can point to a different element on every commit.
export function useSky(container,{condition='clear',time,hour,light,refraction,onTone}={}){
  const instance=useRef(null),state=useRef(null),callback=useRef(onTone)
  useEffect(()=>()=>{
    instance.current?.stop()
    state.current=instance.current=null
  },[])
  useEffect(()=>{
    callback.current=onTone
    const host=container.current,old=state.current
    const scene={condition,time,hour:hour??(time===undefined?12:undefined)}
    let layer=old?.layer
    if(!host||old?.host!==host||old.light!==light||old.refraction!==refraction){
      instance.current?.stop()
      state.current=instance.current=null
      if(!host)return
      instance.current=createSky(host,{...scene,light,refraction,onTone:t=>callback.current?.(t)})
      layer=host.firstChild
    }else{
      // React may replace the entire textContent, including the independent sky layer.
      if(old.layer.parentNode!==host)host.prepend(old.layer)
      if(condition!==old.condition||time!==old.time||hour!==old.hour)instance.current.set(scene)
    }
    state.current={host,light,refraction,condition,time,hour,layer}
  })
  return instance
}
