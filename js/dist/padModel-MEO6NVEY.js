import"./chunk-GFGPM4PE.js";var q=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 ids;
layout(location=3) in vec2 uv;
uniform bool sony;
uniform vec4 sticks;
uniform float press[18];
uniform float pitch;
out vec3 local, N;
out vec2 tex;
flat out int id, key;
flat out float amount;
mat2 turn(float a){ return mat2(cos(a),sin(a),-sin(a),cos(a)); }
void main(){
  key=int(ids.x); id=int(ids.y); amount=press[key];
  tex=uv/8192.;
  local=point/10000.;
  vec3 p=local,n=normal;
  if(key==7 || key==8){
    bool left=key==7;
    vec3 pivot=sony ? vec3(left?-.834:.836,0.,.61) :
      (left?vec3(-.827,.401,.27):vec3(.416,-.113,.245));
    vec2 tilt=(left?sticks.xy:sticks.zw)*.44;
    p-=pivot;
    p.xz=turn(-tilt.x)*p.xz; n.xz=turn(-tilt.x)*n.xz;
    p.yz=turn(-tilt.y)*p.yz; n.yz=turn(-tilt.y)*n.yz;
    p+=pivot;
  }
  if(key>=16){
    vec2 hinge=sony?vec2(1.13,0.):vec2(.64,-.03);
    mat2 t=turn(-.39*amount);
    p.yz=hinge+t*(p.yz-hinge); n.yz=t*n.yz;
  } else if(key==5 || key==6){
    p.y-=amount*(sony?.063:.043);
  } else {
    p.z-=amount*(sony?.069:.035);
  }
  mat2 view=turn(pitch);
  p.yz=view*p.yz; n.yz=view*n.yz;
  N=n;
  p*=sony?.351:.594;
  float w=1.-p.z*.14;
  gl_Position=vec4(p.x,p.y*1.5,-p.z,w);
}`,_=`#version 300 es
precision highp float;
uniform bool sony;
uniform sampler2D skin;
in vec3 local,N;
in vec2 tex;
flat in int id,key;
flat in float amount;
out vec4 color;
float sq(vec2 p){return max(abs(p.x),abs(p.y));}
void main(){
  vec3 n=normalize(N);
  vec3 light=normalize(vec3(-.6,.93,.95));
  float d=max(dot(n,light),0.);
  float spec=pow(max(0.,dot(n,normalize(vec3(0,0,1)+light))),32.);
  float rim=pow(1.-clamp(n.z,0.,1.),3.);
  vec3 paint=vec3(.11,.12,.15);
  float ink=0.;
  if(sony){
    if(id==0 || (id>=6&&id<=9) || (id>=12&&id<=21) || id==39 || id==46||id==47)paint=vec3(.94,.949,.963);
    if(id==8)paint=vec3(.84,.86,.9);
    if(id==23||id==24)paint=vec3(.038,.044,.052);
    if(key==7||key==8){
      vec2 q=vec2(abs(local.x)-.834,local.y+.004);
      paint=vec3(.185,.195,.221);
      if(length(q)<.255)paint*=.74;
      if(length(q)>.27)paint+=.019*sin(atan(q.y,q.x)*120.);
    }
    if(id>=40&&id<=42)paint=vec3(.48,.5,.56);
    if(id==45)paint=vec3(.64,.66,.68);
    if(id>=64&&id<68){
      vec2 center=id==64?vec2(1.64,1.115):id==65?vec2(1.256,.729):id==66?vec2(1.64,.343):vec2(2.026,.731);
      vec2 q=local.xy-center;
      paint=vec3(.91,.934,.96)*(.81+.19*smoothstep(.096,.153,length(q)));
      float l=id==64?abs(max(abs(q.x)*.866+.50*q.y,-q.y)-.059):
        id==65?abs(sq(q)-.078):id==66?max(abs(abs(q.x)-abs(q.y))*.707,sq(q)-.08):abs(length(q)-.093);
      ink=1.-smoothstep(.009,.02,l);
    }
    if(id>=68 && (id-68)%3==0){
      paint=vec3(.82,.843,.885);
      vec2 q=id==68?local.xy-vec2(-1.64,1.04):id==71?vec2(-local.y+.72,local.x+1.33):id==74?vec2(local.x+1.65,-local.y+.408):vec2(local.y-.72,-local.x-1.956);
      ink=1.-smoothstep(.029,.037,max(.866*abs(q.x)+q.y*.5,-q.y));
    }
  } else {
    paint=texture(skin,tex).rgb*.88+vec3(.08,.084,.093);
    if(key>=1&&key<=4){
      paint=vec3(.095,.098,.11);
      if(id==2)paint=key==1?vec3(.44,.95,.25):key==2?vec3(1.,.26,.24):key==3?vec3(.24,.63,1.):vec3(1.,.83,.18);
    }
  }
  vec3 c=paint*(.62+.32*d+.088*n.y+.055*n.x+.054*n.z)+spec*(sony?.075:.124);
  c+=vec3(.22,.255,.34)*rim+vec3(.24,.35,.72)*pow(max(0.,dot(n,normalize(vec3(.86,.64,-.34)))),4.);
  if(sony){
    if(id==43)c=vec3(.155,.46,1.);
    if(id==44)c=vec3(.77,.87,1.);
    if(id==61)c=vec3(.046,.05,.077);
    c=mix(c,vec3(.17,.19,.24),ink);
  }
  if(!sony && id==2)ink=1.;
  c=mix(c,mix(vec3(.025,.44,.98)+.18*d,vec3(1),ink),min(1.,amount*1.4));
  color=vec4(c,1.);
}`,g=[0,4096,8192,16384,32768,256,512,64,128,1,2,4,8,16,32,65536];async function S(E,b,d){let u=b==="ps",T=new URL("../../assets/controllers/",import.meta.url),x=async e=>{let n=await fetch(new URL(e,T),{signal:d});if(!n.ok)throw Error(e);return n},[p,a]=await Promise.all([x(u?"dualsense.bin":"xbox.bin").then(e=>e.arrayBuffer()),u?null:x("xbox.png").then(e=>e.blob()).then(e=>createImageBitmap(e))]);if(d.aborted){a==null||a.close();return}let t=E.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!t)throw a==null||a.close(),Error("WebGL 2 unavailable");let s=0;d.addEventListener("abort",()=>{var e;cancelAnimationFrame(s),(e=t.getExtension("WEBGL_lose_context"))==null||e.loseContext()},{once:!0});let w=t.createTexture();t.bindTexture(t.TEXTURE_2D,w),a?(t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,a),a.close()):t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null),t.generateMipmap(t.TEXTURE_2D);let r=t.createProgram();for(let[e,n]of[[t.VERTEX_SHADER,q],[t.FRAGMENT_SHADER,_]]){let i=t.createShader(e);if(t.shaderSource(i,n),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(i));t.attachShader(r,i),t.deleteShader(i)}if(t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))throw Error(t.getProgramInfoLog(r));t.useProgram(r);let f=4+new DataView(p).getUint32(0,!0)*16,R=(p.byteLength-f)/4;for(let[e,n]of[[t.ARRAY_BUFFER,new Uint8Array(p,4,f-4)],[t.ELEMENT_ARRAY_BUFFER,new Uint32Array(p,f)]])t.bindBuffer(e,t.createBuffer()),t.bufferData(e,n,t.STATIC_DRAW);for(let[e,n,i,c]of[[0,3,t.SHORT,0],[1,3,t.BYTE,6],[2,2,t.UNSIGNED_BYTE,9],[3,2,t.SHORT,12]])t.enableVertexAttribArray(e),t.vertexAttribPointer(e,n,i,e===1,16,c);t.enable(t.DEPTH_TEST);let y=e=>t.getUniformLocation(r,e);t.uniform1i(y("sony"),+u);let k=y("sticks"),z=y("press[0]"),A=y("pitch"),l=new Float32Array(23),o=new Float32Array(23),v=0;function m(e){s=0;let n=v?Math.min(1,Math.max(.18,(e-v)/38)):1;v=e;let i=!1;for(let c=0;c<o.length;c++){let h=o[c]-l[c];Math.abs(h)<.002||n===1?l[c]=o[c]:(l[c]+=h*n,i=!0)}t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform1fv(z,l,0,18),t.uniform4fv(k,l,18,4),t.uniform1f(A,l[22]),t.drawElements(t.TRIANGLES,R,t.UNSIGNED_INT,0),i&&(s=requestAnimationFrame(m))}return e=>{for(let n=1;n<g.length;n++)o[n]=(e==null?void 0:e.Buttons)&g[n]?1:0;o[16]=((e==null?void 0:e.L)||0)/255,o[17]=((e==null?void 0:e.R)||0)/255,o[18]=(e==null?void 0:e.LX)||0,o[19]=(e==null?void 0:e.LY)||0,o[20]=(e==null?void 0:e.RX)||0,o[21]=(e==null?void 0:e.RY)||0,o[22]=.21+.32*Math.max(o[16],o[17]),!s&&o.some((n,i)=>l[i]!==n)&&(v&&(v=performance.now()-12),s=requestAnimationFrame(m))}}export{S as padModel};
