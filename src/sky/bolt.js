// Lightning brighter than white: one WebGPU canvas over the sky that uses the display's HDR headroom.
// The display needs about a second to open that headroom and a bolt lasts a tenth, so the layer stays up for the whole
// storm and is only drawn while a bolt is on. Without WebGPU makeBolt gives null and the engine paints the bolt in 2D.
// A panel's fill would swallow most of the light, so each panel gets a window on the same picture above its fill and
// below its text.
const PANELS=24,PIXELS=3e6,SEG=10;
const CODE=`
struct Scene{size:vec2f,panels:f32,glass:f32,box:array<vec4f,${PANELS}>,round:array<vec4f,${PANELS}>};
@group(0) @binding(0) var<uniform> s:Scene;
struct V{@builtin(position) at:vec4f,@location(0) p:vec2f,@location(1) @interpolate(flat) a:vec2f,@location(2) @interpolate(flat) b:vec2f,
  @location(3) @interpolate(flat) k:vec4f,@location(4) @interpolate(flat) m:vec2f};
// k: half width at a and b, brightness in the open, brightness behind glass. m: spread, reach.
@vertex fn vs(@builtin(vertex_index) i:u32,@location(0) ab:vec4f,@location(1) k:vec4f,@location(2) m:vec2f)->V{
  let d=ab.zw-ab.xy;let u=d/max(length(d),.001);let n=vec2f(-u.y,u.x);
  let c=vec2f(f32(i&1u),f32(i>>1u));
  let p=mix(ab.xy-u*m.y,ab.zw+u*m.y,c.x)+n*(c.y*2.-1.)*m.y;
  var o:V;o.at=vec4f(p/s.size*vec2f(2.,-2.)+vec2f(-1.,1.),0.,1.);o.p=p;o.a=ab.xy;o.b=ab.zw;o.k=k;o.m=m;return o;
}
fn inside(p:vec2f)->f32{
  var v=0.;
  for(var i=0;i<i32(s.panels);i++){
    let b=s.box[i];let r=s.round[i].x;let q=abs(p-b.xy)-b.zw+r;
    v=max(v,clamp(.5-(length(max(q,vec2f(0.)))+min(max(q.x,q.y),0.)-r),0.,1.));
  }
  return v;
}
// The sharp channel. Neighbouring pieces are joined with max, so joints do not light up.
@fragment fn core(v:V)->@location(0) vec4f{
  let ba=v.b-v.a;let t=clamp(dot(v.p-v.a,ba)/max(dot(ba,ba),.001),0.,1.);
  let d=length(v.p-v.a-ba*t)-mix(v.k.x,v.k.y,t);
  let l=v.k.z*(1.-smoothstep(-.6,.7,d))*(1.-inside(v.p));
  return vec4f(l,l,l*.99,0.);
}
// Light gathered from a whole piece of the channel, solved exactly, so the pieces add up without seams or steps.
@fragment fn glow(v:V)->@location(0) vec4f{
  let ba=v.b-v.a;let len=max(length(ba),.001);let u=ba/len;let q=v.p-v.a;
  let t=dot(q,u);let h2=max(dot(q,q)-t*t,0.)+v.m.x*v.m.x;
  let sum=((len-t)/sqrt(h2+(len-t)*(len-t))+t/sqrt(h2+t*t))*v.m.x*v.m.x/h2*.5;
  let d=length(q-u*clamp(t,0.,len))/v.m.y;let edge=max(0.,1.-d*d);
  let l=max(0.,sum)*edge*edge*mix(v.k.z,v.k.w,inside(v.p));
  return vec4f(l*.93,l*.965,l*1.06,0.);
}`;
// Safari drops colour that has no alpha under it, so light is summed off screen first and gets its alpha here, once.
const LAST=`
@group(0) @binding(0) var sum:texture_2d<f32>;
@group(0) @binding(1) var<uniform> shift:vec4f;
@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{return vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0.,1.);}
@fragment fn fs(@builtin(position) p:vec4f)->@location(0) vec4f{
  let q=floor(p.xy)+shift.xy;if(any(q<vec2f(0.))||any(q>=vec2f(textureDimensions(sum)))){return vec4f(0.);}
  let c=textureLoad(sum,vec2u(q),0).rgb;return vec4f(c,min(1.,max(c.r,max(c.g,c.b))));
}`;

export async function makeBolt(canvas,lost){
  const adapter=await navigator.gpu?.requestAdapter({powerPreference:'low-power'});if(!adapter)return null;
  const device=await adapter.requestDevice(),ctx=canvas.getContext('webgpu');if(!ctx){device.destroy();return null;}
  try {
  let dead=false;
  device.addEventListener('uncapturederror',event=>{
    event.preventDefault();
    if(!dead)lost();
  });
  device.lost.then(()=>{if(!dead){dead=true;lost();}});
  const format='rgba16float';
  const setup=c=>c.configure({device,format,alphaMode:'premultiplied',toneMapping:{mode:'extended'}});setup(ctx);
  const module=device.createShaderModule({code:CODE});
  const layout=device.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:'uniform'}}]});
  const pipe=(entryPoint,operation)=>device.createRenderPipelineAsync({
    layout:device.createPipelineLayout({bindGroupLayouts:[layout]}),primitive:{topology:'triangle-strip'},
    vertex:{module,entryPoint:'vs',buffers:[{arrayStride:SEG*4,stepMode:'instance',attributes:[{shaderLocation:0,offset:0,format:'float32x4'},{shaderLocation:1,offset:16,format:'float32x4'},{shaderLocation:2,offset:32,format:'float32x2'}]}]},
    fragment:{module,entryPoint,targets:[{format,blend:{color:{operation,srcFactor:'one',dstFactor:'one'},alpha:{operation,srcFactor:'one',dstFactor:'one'}}}]}});
  const last=device.createShaderModule({code:LAST});
  const [glow,core,show]=await Promise.all([pipe('glow','add'),pipe('core','max'),
    device.createRenderPipelineAsync({layout:'auto',vertex:{module:last,entryPoint:'vs'},fragment:{module:last,entryPoint:'fs',targets:[{format}]}})]);
  const scene=new Float32Array(4+PANELS*8),uniform=device.createBuffer({size:scene.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
  const group=device.createBindGroup({layout,entries:[{binding:0,resource:{buffer:uniform}}]});
  let data=new Float32Array(0),store=null,room=0,sum=null;
  const windows=new Map();
  const view=ctx=>({ctx,from:device.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),group:null,of:null}),whole=view(ctx);
  const close=(el,v)=>{v.canvas.remove();v.ctx.unconfigure();v.from.destroy();windows.delete(el);};
  function aim(v,x,y){
    device.queue.writeBuffer(v.from,0,new Float32Array([Math.round(x),Math.round(y),0,0]));
    if(v.of!==sum){v.of=sum;v.group=device.createBindGroup({layout:show.getBindGroupLayout(0),entries:[{binding:0,resource:sum.createView()},{binding:1,resource:{buffer:v.from}}]});}
    return v;
  }
  // One window per panel on screen; those of panels that left go away.
  function frame(panels,k){
    const on=new Set();
    for(const r of panels)if(r.el?.isConnected){
      on.add(r.el);let v=windows.get(r.el);
      if(!v){const c=document.createElement('canvas');c.className='wp-wet wp-bolt';c.setAttribute('aria-hidden','true');const x=c.getContext('webgpu');if(!x)throw Error('No panel context');setup(x);windows.set(r.el,v={...view(x),canvas:c});}
      if(v.canvas.parentNode!==r.el)r.el.append(v.canvas);
      const w=Math.max(1,Math.round(r.w*k)),h=Math.max(1,Math.round(r.h*k));if(v.canvas.width!==w||v.canvas.height!==h){v.canvas.width=w;v.canvas.height=h;}
      aim(v,r.x*k,r.y*k);
    }
    for(const [el,v] of windows)if(!on.has(el))close(el,v);
  }
  function size(W,H,dpr,panels){
    const limit=device.limits.maxTextureDimension2D;
    const scale=(w,h)=>Math.min(limit/w,limit/h,Math.sqrt(PIXELS/(w*h)));
    let k=Math.min(dpr,scale(W,H));
    for(const r of panels)if(r.el)k=Math.min(k,scale(r.w,r.h));
    const w=Math.min(limit,Math.ceil(W*k)),h=Math.min(limit,Math.ceil(H*k));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    if(sum?.width!==w||sum.height!==h){
      sum?.destroy();sum=device.createTexture({size:[w,h],format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});
    }
    return k;
  }
  // soft and sharp are flat lists of SEG numbers per piece: ax ay bx by, half widths, brightness open and behind glass, spread, reach.
  function draw(W,H,dpr,panels=[],soft=[],sharp=[]){
    if(dead)return;
    frame(panels,size(W,H,dpr,panels));aim(whole,0,0);
    const n=Math.min(PANELS,panels.length);scene.set([W,H,n,0]);
    for(let i=0;i<n;i++){const r=panels[i];scene.set([r.x+r.w/2,r.y+r.h/2,r.w/2,r.h/2],4+i*4);scene[4+PANELS*4+i*4]=Math.min(r.round,r.w/2,r.h/2);}
    device.queue.writeBuffer(uniform,0,scene);
    const count=soft.length+sharp.length;
    if(count>room){store?.destroy();room=count*2;data=new Float32Array(room);store=device.createBuffer({size:room*4,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});}
    if(count){data.set(soft);data.set(sharp,soft.length);device.queue.writeBuffer(store,0,data,0,count);}
    const code=device.createCommandEncoder(),open=view=>code.beginRenderPass({colorAttachments:[{view,loadOp:'clear',storeOp:'store',clearValue:[0,0,0,0]}]});
    if(count){
      const pass=open(sum.createView());pass.setBindGroup(0,group);pass.setVertexBuffer(0,store);
      pass.setPipeline(glow);pass.draw(4,soft.length/SEG);
      pass.setPipeline(core);pass.draw(4,sharp.length/SEG,0,soft.length/SEG);pass.end();
    }
    for(const v of [whole,...windows.values()]){
      const pass=open(v.ctx.getCurrentTexture().createView());
      if(count){pass.setPipeline(show);pass.setBindGroup(0,v.group);pass.draw(3);}
      pass.end();
    }
    device.queue.submit([code.finish()]);
  }
  function detach(el){const v=windows.get(el);if(v)close(el,v);}
  return {draw,detach,stop(){dead=true;for(const [el,v] of windows)close(el,v);ctx.unconfigure();device.destroy();}};
  } catch(error){ctx.unconfigure();device.destroy();throw error;}
}
