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
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
