// The panels of a scene, drawn as real glass over the painted sky: it bends the sky at its edge, catches light on
// its rim, and all of them together drift between clear and frosted. One canvas, one quad per panel, so nothing is blurred per frame: the
// soft copy of the sky is made only when the sky itself was repainted, and each panel mixes the two.
const VERT=`attribute vec2 pos;varying vec2 p;uniform vec4 box;uniform vec2 view;uniform float up;
void main(){p=box.xy+(pos*.5+.5)*box.zw;vec2 c=p/view*2.-1.;gl_Position=vec4(c.x,c.y*up,0.,1.);}`;
const COPY=`precision highp float;varying vec2 p;uniform sampler2D sky,fx;uniform vec2 view;uniform float dim;
void main(){vec2 u=p/view;vec4 f=texture2D(fx,u);gl_FragColor=vec4(texture2D(sky,u).rgb*dim*(1.-f.a)+f.rgb,1.);}`;
// Dual filter blur: four taps down, eight taps up.
const DOWN=`precision highp float;varying vec2 p;uniform sampler2D sky;uniform vec2 view,texel;
void main(){vec2 u=p/view;vec4 c=texture2D(sky,u)*4.;
c+=texture2D(sky,u-texel)+texture2D(sky,u+texel)+texture2D(sky,u+vec2(texel.x,-texel.y))+texture2D(sky,u-vec2(texel.x,-texel.y));gl_FragColor=c/8.;}`;
const UP=`precision highp float;varying vec2 p;uniform sampler2D sky;uniform vec2 view,texel;
void main(){vec2 u=p/view,a=vec2(texel.x*2.,0.),b=vec2(0.,texel.y*2.),d=texel,e=vec2(texel.x,-texel.y);
vec4 c=texture2D(sky,u-a)+texture2D(sky,u+a)+texture2D(sky,u-b)+texture2D(sky,u+b);
c+=2.*(texture2D(sky,u-d)+texture2D(sky,u+d)+texture2D(sky,u-e)+texture2D(sky,u+e));gl_FragColor=c/12.;}`;
const PANE=`precision highp float;varying vec2 p;
uniform sampler2D sky,fx,soft;uniform vec2 view,sun;uniform vec4 rect,tint,wave;uniform vec3 lamp,mist;
uniform float radius,frost,dim,light,scale;
float hash(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
vec3 clear(vec2 q){vec2 u=q/view;vec4 f=texture2D(fx,u);return texture2D(sky,u).rgb*dim*(1.-f.a)+f.rgb;}
void main(){
 vec2 half_=rect.zw*.5,q=p-rect.xy-half_,a=abs(q)-half_+radius;
 float d=min(max(a.x,a.y),0.)+length(max(a,0.))-radius;
 float cover=clamp(.5-d*scale,0.,1.);if(cover<=0.)discard;
 vec2 n=a.x>0.&&a.y>0.?normalize(a):a.x>a.y?vec2(1,0):vec2(0,1);n*=sign(q);
 // How far the change from ordinary panel to glass has reached: a wave that runs out from the origin.
 float away=distance(p,wave.xy),front=wave.z-away,k=smoothstep(0.,240.,front);if(wave.w<0.)k=1.-k;
 float ring=exp(-pow((front-70.)/58.,2.))*(1.-smoothstep(200.,2600.,away));
 float bevel=min(radius,min(half_.y,24.)),t=clamp(1.+d/bevel,0.,1.);
 float bend=(1.-sqrt(max(0.,1.-t*t)))*k;
 vec2 shift=-n*bend*min(46.,half_.y*1.5)-normalize(p-wave.xy+.001)*ring*18.;
 vec3 sharp=clear(p+shift);
 if(bend>.004){sharp.r=clear(p+shift*.9).r;sharp.b=clear(p+shift*1.12).b;}
 vec3 haze=texture2D(soft,(p+shift*.6)/view).rgb;
 // The same veil over every panel, edge to edge, only a little thinner at the rim.
 float f=frost*(1.-.45*t*t);
 vec3 glass=mix(sharp*mix(1.05,1.,light)+mist*.05,mix(haze,mist,mix(.30,.62,light)),f);
 glass+=(hash(p*1.7)-.5)*(.008+.016*f);
 glass=mix(mix(clear(p),tint.rgb,tint.a),glass,k);
 float ahead=dot(n,sun),line=smoothstep(-2.2,-.5,d),inner=t*t*t;
 float edge=line*(.16+.95*pow(max(ahead,0.),3.)+.5*pow(max(-ahead,0.),5.))+inner*(.10*max(ahead,0.)+.05*max(-ahead,0.));
 float sheen=exp(-pow((dot(q,vec2(.82,.57))/(half_.x+half_.y)-sun.x*.75)/.2,2.))*.045;
 glass+=k*(edge*mix(.62,.85,light)+sheen)*mix(vec3(.86,.93,1.),vec3(1.),light);
 glass-=k*light*inner*(1.-line)*.07*max(-ahead+.3,0.);
 float near=distance(p,lamp.xy);
 glass+=k*lamp.z*vec3(.74,.78,1.)*(line*.55*exp(-near/260.)+(.10+.16*f)*exp(-near/95.));
 glass+=ring*.16*(1.+1.4*line);
 // Premultiplied: a highlight brighter than white would leave colour above its own alpha, which Safari shows as fringes.
 gl_FragColor=vec4(clamp(glass,0.,1.),1.)*cover;
}`;

export function makeGlass(host,{engine,panels,lamp={},onFail}){
  const canvas=document.createElement('canvas');canvas.className='wp-glassy';canvas.setAttribute('aria-hidden','true');
  const g=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'});
  if(!g)return null;
  const calm=matchMedia('(prefers-reduced-motion: reduce)'),off=new AbortController(),root=host;
  function program(src){
    const pr=g.createProgram();
    for(const [type,text] of [[g.VERTEX_SHADER,VERT],[g.FRAGMENT_SHADER,src]]){
      const sh=g.createShader(type);g.shaderSource(sh,text);g.compileShader(sh);
      if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));
      g.attachShader(pr,sh);
    }
    g.bindAttribLocation(pr,0,'pos');g.linkProgram(pr);
    if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
    const u={};for(let i=0;i<g.getProgramParameter(pr,g.ACTIVE_UNIFORMS);i++){const {name}=g.getActiveUniform(pr,i);u[name]=g.getUniformLocation(pr,name);}
    g.useProgram(pr);['sky','fx','soft'].forEach((name,i)=>u[name]&&g.uniform1i(u[name],i));
    return {pr,u};
  }
  let P;
  try{P={copy:program(COPY),down:program(DOWN),up:program(UP),pane:program(PANE)};}catch(error){g.getExtension('WEBGL_lose_context')?.loseContext();console.warn('Glass fallback',error);return null;}
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
  g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const texture=()=>{
    const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);
    for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
    g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));
    return t;
  };
  const sky=texture(),fx=texture();
  let steps=[],W=0,H=0,scale=1,panes=[],dirty=true,frame=0,begun=0,last=0,clock=0,wave=null,stopped=false,drawn=0,place=null;
  function levels(){
    steps.forEach(s=>{g.deleteTexture(s.t);g.deleteFramebuffer(s.f);});
    steps=[3,6,12,24,48].map(k=>{
      const w=Math.max(2,Math.round(W/k)),h=Math.max(2,Math.round(H/k)),t=texture(),f=g.createFramebuffer();
      g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
      g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);
      return {w,h,t,f};
    });
  }
  function pass({pr,u},from,to,set){
    g.useProgram(pr);g.bindFramebuffer(g.FRAMEBUFFER,to.f);g.viewport(0,0,to.w,to.h);
    // Off-screen textures keep the top row first, like the uploaded ones. Only the screen is drawn bottom up.
    g.uniform1f(u.up,1);g.uniform4f(u.box,0,0,1,1);g.uniform2f(u.view,1,1);
    g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,from.t);
    if(u.texel)g.uniform2f(u.texel,.5/from.w,.5/from.h);
    set?.(u);g.drawArrays(g.TRIANGLE_STRIP,0,4);
  }
  function soften(){
    dirty=false;g.disable(g.BLEND);
    g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,fx);
    pass(P.copy,{t:sky},steps[0],u=>g.uniform1f(u.dim,dim));
    for(let i=1;i<steps.length;i++)pass(P.down,steps[i-1],steps[i]);
    for(let i=steps.length-1;i>1;i--)pass(P.up,steps[i],steps[i-1]);
  }
  const css=name=>getComputedStyle(root).getPropertyValue(name),numbers=text=>(text.match(/[\d.]+/g)||[0,0,0,0]).map(Number);
  let dim=1,bright=false,mist=[.6,.7,.85];
  const shade=name=>{const [r,gr,b,a=1]=numbers(css(name));return [r/255,gr/255,b/255,a];};
  function look(){
    dim=Number(css('--wp-dim'))||1;bright=root.dataset.mode==='light';
    const [r,gr,b]=shade('--wp-glass');
    // Frost takes the colour of the sky, lifted towards white.
    mist=bright?[r,gr,b].map(v=>v+(1-v)*.45):[r,gr,b].map(v=>v*1.5+.16);
    dirty=true;
  }
  const PERIOD=14; // Seconds from clear to frosted and back, for all panels at once.
  function measure(){
    place=lamp.current?.at()||place;
    const plain=shade('--wp-glass');
    panes=[...panels].flatMap(el=>{
      const b=host.getBoundingClientRect(),a=el.getBoundingClientRect(),r={width:a.width,height:a.height,left:a.left-b.left,right:a.right-b.left,top:a.top-b.top,bottom:a.bottom-b.top};
      if(r.width<2||r.bottom<0||r.top>H||r.right<0||r.left>W)return [];
      return [{x:r.left,y:r.top,w:r.width,h:r.height,radius:Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,r.height/2,r.width/2),
        tint:plain}];
    });
  }
  function size(){
    // On phones the wall is taller than the window while the browser bars show, and the sky is painted for the wall.
    W=Math.max(1,host.clientWidth);H=Math.max(1,host.clientHeight);
    scale=Math.min(devicePixelRatio,2,Math.sqrt(3.2e6/(W*H)));
    canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
    levels();look();measure();
  }
  function draw(t){
    frame=0;if(stopped)return;
    // Falling rain is followed frame by frame, or at thirty a second on a computer that cannot keep up.
    // Without it everything moves slowly once the wave has passed: fifteen look the same and save power.
    if(!wave&&last&&t-last<(engine.busy?engine.brisk?0:31:64)&&!calm.matches)return ask();
    if(wet){const from=wet;wet=null;upload('fx',from);}
    // The slow cycle runs on its own clock, so a pause in the background does not make it jump.
    if(last&&!calm.matches)clock+=Math.min(100,t-last)/1000;last=t;
    if(dirty)soften();
    g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,canvas.width,canvas.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
    const {pr,u}=P.pane;g.useProgram(pr);
    [sky,fx,steps[1].t].forEach((tex,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,tex);});
    // On the way out the real page is back and still settling.
    if(!place||wave?.dir<0)measure();
    const lit={x:-999,y:-999,...place,v:lamp.current?.glow||0},far=Math.hypot(W,H)+400;
    let reach=far;
    if(wave){
      if(!begun)begun=t;
      const s=calm.matches?1:Math.min(1,(t-begun)/wave.ms);reach=far*(1-(1-s)**2.2);
      if(s===1){const {done}=wave;if(wave.dir<0){done?.();return;}wave=null;reach=far;done?.();}
    }
    g.uniform1f(u.up,-1);g.uniform2f(u.view,W,H);g.uniform1f(u.dim,dim);g.uniform1f(u.light,+bright);g.uniform1f(u.scale,scale);
    g.uniform3fv(u.mist,mist);g.uniform3f(u.lamp,lit.x,lit.y,lit.v);
    g.uniform4f(u.wave,lit.x,lit.y,wave?reach:far*3,wave?.dir??1);
    const turn=-2.2+Math.sin(clock/17)*.9;
    g.uniform1f(u.frost,calm.matches?.5:.5-.5*Math.cos(6.28318*(clock/PERIOD+.25)));g.uniform2f(u.sun,Math.cos(turn),Math.sin(turn));
    for(const q of panes){
      g.uniform4f(u.box,q.x-1,q.y-1,q.w+2,q.h+2);g.uniform4f(u.rect,q.x,q.y,q.w,q.h);g.uniform1f(u.radius,q.radius);
      g.uniform4fv(u.tint,q.tint);
      g.drawArrays(g.TRIANGLE_STRIP,0,4);
    }
    drawn++;
    if(!calm.matches||wave)ask();
  }
  const ask=()=>{if(!frame&&!stopped&&!document.hidden)frame=requestAnimationFrame(draw);};
  // The 3D canvas of the sky is only readable right after it was painted; the rain is a 2D one and can wait for the next frame.
  let wet=null;
  function take(layer,from){if(layer==='fx')wet=from;else upload(layer,from);ask();}
  function upload(layer,from){
    g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,layer==='sky'?sky:fx);
    if(from&&from.width>1)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,from);
    else if(layer==='sky')g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,Uint8Array.from([...shade('--wp-base').slice(0,3).map(v=>v*255),255]));
    dirty=true;
  }
  const on=(to,type,run)=>to.addEventListener(type,run,{signal:off.signal,passive:true});
  on(window,'resize',()=>{if(W===Math.max(1,host.clientWidth)&&H===(Math.max(1,host.clientHeight)))measure();else size();ask();});window.addEventListener('scroll',()=>{measure();ask();},{signal:off.signal,capture:true,passive:true});
  on(document,'visibilitychange',()=>{cancelAnimationFrame(frame);frame=last=0;ask();});
  on(calm,'change',ask);
  on(canvas,'webglcontextlost',()=>onFail?.());
  const modes=new MutationObserver(()=>{look();ask();});modes.observe(root,{attributes:true,attributeFilter:['data-mode','style']});
  const bounds=new ResizeObserver(()=>{size();ask()});bounds.observe(host);host.append(canvas);size();engine.tap(take);
  return {
    canvas,measure(){look();measure();ask();},
    // dir 1 turns the panels into glass, -1 turns them back.
    run(dir,done){wave={dir,ms:dir>0?1500:950,done};begun=0;last=0;measure();ask();},
    stop(){stopped=true;cancelAnimationFrame(frame);off.abort();bounds.disconnect();modes.disconnect();engine.tap(null);canvas.remove();g.getExtension('WEBGL_lose_context')?.loseContext();},
    get drawn(){return drawn;},get panes(){return panes.length;}
  };
}
