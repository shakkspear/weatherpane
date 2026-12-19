const {chromium,webkit}=require('playwright')
const {buildSync}=require('esbuild')
const assert=require('node:assert/strict')

async function test(){
  const browser=process.argv[2]==='webkit'?await webkit.launch():await chromium.launch({args:['--enable-unsafe-swiftshader']})
  const bundle=buildSync({entryPoints:['dist/index.js'],bundle:true,write:false,format:'iife',globalName:'lib'})
  async function check(name,run,options={}){
    const page=await browser.newPage(options)
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    try{
      await page.setContent('<main id="host" style="width:400px;height:240px;padding:30px"><section id="pane" style="width:240px;height:100px;border-radius:16px"></section></main>')
      await page.addScriptTag({content:bundle.outputFiles[0].text})
      await run(page)
      assert.deepEqual(errors,[],name)
      console.log(name,'PASS')
    }finally{await page.close()}
  }
  try{
    for(const refraction of [false,true]){
      await check('reduced motion panel resize, refraction='+refraction,async page=>{
        const result=await page.evaluate(async refraction=>{
          const rects=[]
          // Observe the real panel bounds sent to the glass shader or the particle mask.
          const proto=refraction?WebGLRenderingContext.prototype:CanvasRenderingContext2D.prototype
          const method=refraction?'uniform4f':'clearRect',original=proto[method]
          proto[method]=function(...args){
            const rect=args.slice(-4)
            if(rect[0]===30&&rect[1]===30)rects.push(rect)
            return original.apply(this,args)
          }
          const sky=lib.createSky(host,{condition:'heavyRain',refraction})
          sky.attachGlass(pane)
          const settle=async()=>{for(let i=0;i<4;i++)await new Promise(requestAnimationFrame)}
          await settle()
          const initial=rects.at(-1)
          pane.style.width='320px'
          pane.style.height='200px'
          await settle()
          const resized=rects.at(-1),count=rects.length
          await settle()
          sky.stop()
          return [initial,resized,rects.length===count]
        },refraction)
        assert.deepEqual(result,[[30,30,240,100],[30,30,320,200],true])
      },{reducedMotion:'reduce'})
    }
    for(const layer of ['sky','glass']){
      await check('WebGL context recovery: '+layer,async page=>{
        const result=await page.evaluate(async layer=>{
          const sky=lib.createSky(host,{condition:'rain',refraction:true})
          sky.attachGlass(pane)
          const canvas=host.querySelector(layer==='sky'?'.wp-wall canvas':'.wp-glassy')
          const ext=canvas.getContext('webgl').getExtension('WEBGL_lose_context')
          const event=type=>new Promise((resolve,reject)=>{
            const timer=setTimeout(()=>reject(Error(type+' timed out')),3000)
            canvas.addEventListener(type,e=>{clearTimeout(timer);resolve(e)},{once:true})
          })
          const lost=event('webglcontextlost')
          ext.loseContext()
          if(!(await lost).defaultPrevented)throw Error('Restoration disabled for '+layer)
          const fallback=[sky.renderer,!!host.querySelector('.wp-glassy')]
          await new Promise(r=>setTimeout(r,80))
          const restored=event('webglcontextrestored')
          ext.restoreContext()
          await restored
          await new Promise(requestAnimationFrame)
          const active=[sky.renderer,host.querySelectorAll('.wp-glassy').length,!!pane.querySelector('.wp-wet')]
          // A restoration may arrive after the view (or just the panel) went away.
          const gl=canvas.getContext('webgl'),retry=gl.getExtension('WEBGL_lose_context')
          const again=event('webglcontextlost')
          retry.loseContext()
          await again
          if(layer==='sky')sky.stop();else sky.detachGlass(pane)
          await new Promise(r=>setTimeout(r,80))
          const late=event('webglcontextrestored')
          retry.restoreContext()
          await late
          await new Promise(requestAnimationFrame)
          const disposed=gl.isContextLost()&&!host.querySelector('.wp-glassy')
          sky.stop()
          return [fallback,active,disposed,host.querySelectorAll('canvas').length]
        },layer)
        assert.deepEqual(result,[[layer==='sky'?'gradient':'webgl',false],['webgl',1,true],true,0])
      })
    }
    await check('2D lightning covers an enlarged sky',async page=>{
      await page.clock.install()
      await page.evaluate(()=>{
        Object.defineProperty(navigator,'gpu',{value:undefined})
        window.corners={}
        const ctx=CanvasRenderingContext2D.prototype,clip=ctx.clip
        ctx.clip=function(path,rule){
          if(rule==='evenodd'){
            const {width,height}=this.canvas
            corners[width]=this.isPointInPath(path,width-5,height-5,rule)
          }
          return clip.apply(this,arguments)
        }
        window.sky=lib.createSky(host,{condition:'storm'})
      })
      await page.clock.runFor(2600)
      await page.evaluate(()=>{
        host.style.width='740px'
        host.style.height='480px'
        dispatchEvent(new Event('resize'))
      })
      await page.clock.runFor(2600)
      assert.deepEqual(await page.evaluate(()=>{sky.stop();return corners}),{460:true,800:true})
    })
    await check('reduced motion rechecks DPR on set and resume',async page=>{
      const result=await page.evaluate(()=>{
        const sky=lib.createSky(host,{condition:'rain',refraction:true})
        sky.attachGlass(pane)
        const sizes=()=>[...host.querySelectorAll('.wp-wall canvas')].slice(1).map(c=>[c.width,c.height])
        // A density change can precede the browser's resize or media notification.
        const setDpr=d=>Object.defineProperty(window,'devicePixelRatio',{value:d,configurable:true})
        setDpr(2)
        sky.set({condition:'snow'})
        const changed=sizes()
        let hidden=true
        Object.defineProperty(document,'hidden',{get:()=>hidden})
        document.dispatchEvent(new Event('visibilitychange'))
        setDpr(1.5)
        hidden=false
        document.dispatchEvent(new Event('visibilitychange'))
        const resumed=sizes()
        sky.stop()
        return [changed,resumed]
      })
      assert.deepEqual(result,[[[920,600],[920,600]],[[690,450],[690,450]]])
    },{reducedMotion:'reduce'})
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
