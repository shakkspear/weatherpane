import {useEffect,useRef} from 'react'
import {createSky} from './index.js'

// Keep the same renderer when only weather or time changes.
export function useSky(container,{condition='clear',time,hour,light,refraction,onTone}={}){
  const instance=useRef(null)
  const callback=useRef(onTone)
  useEffect(()=>{callback.current=onTone},[onTone])
  useEffect(()=>{
    if(!container.current)return
    const sky=createSky(container.current,{condition,time,hour,light,refraction,onTone:t=>callback.current?.(t)})
    instance.current=sky
    return ()=>{sky.stop();instance.current=null}
  },[container,light,refraction])
  useEffect(()=>{
    instance.current?.set({condition,time,hour:hour??(time===undefined?12:undefined)})
  },[condition,time,hour])
  return instance
}
