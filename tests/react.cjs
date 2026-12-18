const {chromium}=require('playwright')
const {buildSync}=require('esbuild')
const assert=require('node:assert/strict')
const path=require('node:path')
const content=buildSync({
  stdin:{resolveDir:process.cwd(),contents:`
    import {createElement as h,useRef} from 'react'
    import {createRoot} from 'react-dom/client'
    import {flushSync} from 'react-dom'
    import {useSky} from './dist/react.js'
    const root=createRoot(document.querySelector('main'))
    function View({show,id,condition}){
      const ref=useRef(null)
      window.sky=useSky(ref,{condition})
      return show?h('section',{ref,key:id,style:{height:200}},condition):null
    }
    window.render=(show,id,condition)=>flushSync(()=>root.render(h(View,{show,id,condition})))
    window.unmount=()=>flushSync(()=>root.unmount())
  `},
  nodePaths:process.env.NODE_PATH?.split(path.delimiter),write:false,bundle:true
}).outputFiles[0].text

async function test(){
  const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage()
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.setContent('<main></main>')
    await page.addScriptTag({content})
    for(const [name,args,visible] of [
      ['initially absent',[false,1,'snow'],false],
      ['late mount',[true,1,'snow'],true],
      ['text update',[true,1,'rain'],true],
      ['key replacement',[true,2,'rain'],true],
      ['hidden',[false,2,'rain'],false],
      ['remount',[true,3,'snow'],true],
      ['unmount',null,false]
    ]){
      const result=await page.evaluate(async args=>{
        const old=document.querySelector('section'),prev=window.sky?.current
        if(args)render(...args);else unmount()
        await new Promise(requestAnimationFrame)
        const host=document.querySelector('section')
        return [!!sky.current,document.querySelectorAll('canvas').length,
          host?.innerText??'',old&&old!==host?old.childElementCount:0,
          old&&host===old?prev===sky.current:true]
      },args)
      assert.deepEqual(result,[visible,visible?2:0,visible?args[2]:'',0,true],name)
      console.log(name,'PASS')
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
