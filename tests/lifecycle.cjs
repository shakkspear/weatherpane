const {chromium}=require('playwright')
const {buildSync}=require('esbuild')
const assert=require('node:assert/strict')

async function test(){
  const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage()
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.setContent('<div id="host" style="height:320px"><div id="pane" style="height:200px"></div></div>')
    const bundle=buildSync({entryPoints:['dist/index.js'],bundle:true,write:false,format:'iife',globalName:'lib'})
    await page.addScriptTag({content:bundle.outputFiles[0].text})
    const stats=await page.evaluate(async()=>{
      const events=[],frames=new Set(),contexts=new Set()
      const raf=requestAnimationFrame,cancel=cancelAnimationFrame
      window.requestAnimationFrame=f=>{
        const id=raf(t=>{frames.delete(id);f(t)})
        frames.add(id);return id
      }
      window.cancelAnimationFrame=id=>{frames.delete(id);cancel(id)}
      const listen=EventTarget.prototype.addEventListener
      EventTarget.prototype.addEventListener=function(type,fn,o){
        if(type!=='abort')events.push(o?.signal)
        return listen.call(this,type,fn,o)
      }
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...rest){
        const ctx=get.call(this,type,...rest)
        if(type==='webgl'&&ctx)contexts.add(ctx)
        return ctx
      }
      const sky=lib.createSky(host,{condition:'rain',refraction:true})
      sky.attachGlass(pane);sky.attachGlass(pane)
      const attached=pane.childElementCount
      let hidden=true
      Object.defineProperty(document,'hidden',{get:()=>hidden})
      document.dispatchEvent(new Event('visibilitychange'))
      await new Promise(r=>setTimeout(r,80))
      const paused=frames.size
      hidden=false;document.dispatchEvent(new Event('visibilitychange'))
      const resumed=frames.size>0
      sky.detachGlass(pane)
      const detached=pane.childElementCount
      sky.set({time:'night',condition:'snow'})
      sky.stop();sky.stop()
      await new Promise(r=>setTimeout(r,80))
      return {attached,paused,resumed,detached,frames:frames.size,canvases:document.querySelectorAll('canvas').length,
        listeners:events.filter(s=>!s?.aborted).length,contexts:contexts.size,live:[...contexts].filter(c=>!c.isContextLost()).length}
    })
    console.log(stats)
    assert.deepEqual(stats,{attached:1,paused:0,resumed:true,detached:0,frames:0,canvases:0,listeners:0,contexts:2,live:0})
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
