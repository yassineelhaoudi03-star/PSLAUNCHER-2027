var d={sx:.177,sy:-.2772,phi0:.2819,sL:.4305,sR:.2511,pw:3.0452,r0:.02,q:.6426,phi2:.6749,s2:.2656,r2:.02,q2:1.1694,g3:.3729,vf:.8675,hfU:.0878,hfD:.1123,uf:.2166,wfL:.434,wfR:.1803},mt=[34.9,34.1,41.4],dt=[-20,-17.6,-12.7],vt=[1,.8,-.5],pt=[312.5,279.7,240.4],xt=[2185.3,1869,1543.1],gt=[111.1,82.7,77.4],wt=[23.8,29.2,30.5],yt=.19,Rt=.45,k=512,D=null,F=null;function H(){F={j:0,still:new Float32Array(129600*3),lit:new Float32Array(129600*3),depth:new Float32Array(129600),phis:new Float32Array(129600),lo:1/0,hi:-1/0}}function bt(){F||H(),K(F,270),Z(F)}function Y(){if(D||F)return;H();let o=window.requestIdleCallback||(i=>setTimeout(()=>i({timeRemaining:()=>4}),40)),t=i=>{if(F){for(;F.j<270&&i.timeRemaining()>1;)K(F,4);F.j<270?o(t):Z(F)}};o(t)}function Z(o){let i=new Uint16Array(129600);for(let e=0;e<129600;e++)i[e]=Math.round((o.phis[e]-o.lo)/(o.hi-o.lo)*(k-1));D={still:o.still,lit:o.lit,depth:o.depth,angle:i,lo:o.lo,hi:o.hi,beams:new Float32Array(k)},F=null}function K(o,t){let{still:i,lit:e,depth:r,phis:s}=o,{lo:n,hi:l}=o;for(let a=Math.min(270,o.j+t);o.j<a;o.j++){let c=o.j;for(let u=0;u<480;u++){let m=c*480+u,h=(u+.5)/480,x=(c+.5)/270,p=h*16/9-d.sx,R=x-d.sy,w=Math.hypot(p,R),y=Math.atan2(p,R),f=y-d.phi0,v=Math.exp(-Math.pow(Math.abs(f)/(f<0?d.sL:d.sR),d.pw)),g=v/(1+Math.pow(w/d.r0,d.q)),E=y-d.phi2,T=Math.exp(-(E*E)/(d.s2*d.s2))/(1+Math.pow(w/d.r2,d.q2)),B=Math.exp(-(w*w)/(d.g3*d.g3))*v,L=x-d.vf,U=L<0?d.hfU:d.hfD,P=h-d.uf,ft=Math.exp(-(L*L)/(U*U))*(P<0?Math.exp(-(P*P)/(d.wfL*d.wfL)):1/(1+P*P/(d.wfR*d.wfR))),ht=Math.random()-.5;for(let A=0;A<3;A++)i[m*3+A]=mt[A]+dt[A]*h+vt[A]*x+wt[A]*ft+ht,e[m*3+A]=pt[A]*g+xt[A]*T+gt[A]*B;r[m]=yt*Math.exp(-(w+d.sy)/Rt),s[m]=y,y<n&&(n=y),y>l&&(l=y)}}o.lo=n,o.hi=l}function Et(o){let{lo:t,hi:i,beams:e}=D,r=.5+1.2*Math.sin(.52*o),s=2.2+1.5*Math.sin(.37*o+2),n=4+1.7*Math.sin(.61*o+4),l=.55*(.65+.35*Math.sin(.43*o+1)),a=.38*(.6+.4*Math.sin(.71*o+.3)),c=.22*(.6+.4*Math.sin(.57*o+2.5));for(let u=0;u<k;u++){let m=t+(i-t)*u/(k-1);e[u]=l*Math.sin(13*m+r)+a*Math.sin(24*m+s)+c*Math.sin(39*m+n)}}function $(){let o=document.createElement("canvas");o.className="set-bg",o.width=480,o.height=270;let t=o.getContext("2d",{alpha:!1}),i=t.createImageData(480,270),e=i.data;for(let h=3;h<e.length;h+=4)e[h]=255;let r=0,s=0,n=!1,l=h=>{D||bt(),Et(h);let{still:x,lit:p,depth:R,angle:w,beams:y}=D;for(let f=0,v=0,g=0;f<480*270;f++,v+=4,g+=3){let E=1+R[f]*y[w[f]];e[v]=x[g]+p[g]*E,e[v+1]=x[g+1]+p[g+1]*E,e[v+2]=x[g+2]+p[g+2]*E}t.putImageData(i,0,0)},a=1e3/20,c=h=>{r=0,!(!n||document.hidden)&&(l(h/1e3),s=setTimeout(()=>{s=0,n&&!document.hidden&&!r&&(r=requestAnimationFrame(c))},a-6))},u=()=>{r&&cancelAnimationFrame(r),r=0,clearTimeout(s),s=0},m=()=>{document.hidden?u():n&&!r&&!s&&(r=requestAnimationFrame(c))};return document.addEventListener("visibilitychange",m),{el:o,start(){let h=document.body.classList.contains("reduce-motion");n=!h,h?(u(),l(0)):!document.hidden&&!r&&!s&&(r=requestAnimationFrame(c))},stop(){n=!1,u()},destroy(){this.stop(),document.removeEventListener("visibilitychange",m)}}}var C=[[[.143728,.101556,.0914814],[.562137,.191171,.258015],[.490764,.140616,.0200432],[1.30181,.712101,.1379],[.252055,.322996,.357724],[0,0,.006],.454545,1,.008],[[.106029,.108743,.131155],[2.22108,2.38284,3.45149],[.0706921,.0620771,.212309],[1.94374,2.21375,3.08759],[.223412,.400931,.487805],[.0189466,.0235001,.0431372],.607273,.532,.008],[[.106029,.108743,.131155],[2.91198,4.12963,6.66642],[.119403,.108259,.323686],[1.53379,1.22619,4.24556],[.223412,.400931,.487805],[.0439216,.0511557,.0823529],.560455,.346,.008],[[.106029,.108743,.131155],[2.91198,4.12963,6.66642],[.119403,.108259,.323686],[1.53379,1.22619,4.24556],[.223412,.400931,.487805],[.0439216,.0511557,.0823529],.560455,.346,.008],[[.072,.07,.0731],[1,1,1],[.119,.119,.119],[2,1,1.3],[.06255,.0625,.06],[.0375,.0375,.0376],.454545,1,.008],[[.072,.07,.0731],[1,1,1],[.119,.119,.119],[2,1,1.3],[.06255,.0625,.06],[.0175,.0175,.0176],.454545,.52,.008],[[.072,.07,.0731],[1,1,1],[.119,.119,.119],[2,1,1.3],[.06255,.0625,.06],[.0175,.0175,.0176],.454545,.32,.008],[[.072,.07,.0731],[1,1,1],[.119,.119,.119],[2,1,1.3],[.06255,.0625,.06],[.0175,.0175,.0176],.454545,.27,.008],[[.03,.03,.2915],[1,1,1],[.119,.119,.119],[5,5,5],[.2,.2,.4],[0,0,0],.454545,.8,.008],[[.02,.02,.2],[1,1,1],[.119,.119,.119],[5,5,5],[.2,.2,.4],[0,0,0],.454545,.52,.008],[[.02,.02,.2],[1,1,1],[.119,.119,.119],[5,5,5],[.2,.2,.4],[0,0,0],.454545,.32,.008],[[.02,.02,.2],[1,1,1],[.119,.119,.119],[5,5,5],[.2,.2,.4],[0,0,0],.454545,.27,.008],[[.065,.065,.07],[.45,.45,.45],[.119,.119,.119],[1.75,1.75,1.75],[0,0,.01],[0,0,0],.454545,1,.008],[[.065,.065,.07],[.55,.55,.55],[.119,.119,.119],[1.75,1.75,1.75],[0,0,.01],[0,0,0],.454545,.52,.008],[[.065,.065,.07],[.55,.55,.55],[.119,.119,.119],[1.75,1.75,1.75],[0,0,.01],[0,0,0],.454545,.32,.008],[[.065,.065,.07],[.55,.55,.55],[.119,.119,.119],[1.75,1.75,1.75],[0,0,.01],[0,0,0],.454545,.27,.008],[[.1,.175,.3],[1,2.75,3],[.119,.119,.119],[3,7.15,9],[.15,.35,1.1],[.0195,.017,.08],.454545,1,.008],[[.05,.09,.15],[1,2.75,3],[.119,.119,.119],[3,7.15,9],[.15,.35,1.1],[.0125,.01,.05],.454545,.52,.008],[[.05,.09,.15],[1,2.75,3],[.119,.119,.119],[3,7.15,9],[.15,.35,1.1],[.0125,.01,.05],.454545,.32,.008],[[.05,.09,.15],[1,2.75,3],[.119,.119,.119],[3,7.15,9],[.15,.35,1.1],[.0125,.01,.05],.454545,.27,.008]];function tt(o=0,{dim:t=!1,highContrast:i=!1}={}){return Math.min(4,Math.max(0,o|0))*4+(t?1:0)+(i?2:0)}var V=0,O=new Set;function kt(o){if(o=Math.min(4,Math.max(0,o|0)),o!==V){V=o;for(let t of O)t.setEntry(tt(o,t.mode))}}function et(){return V}var Tt=`#version 300 es
uniform float uAspect;  // (width / height) / (16 / 9)
out vec2 vUV;   // the PS5's coordinates: 0..1 across a 16:9 screen, (0, 0) top left
out vec2 vTex;  // this canvas's, for the particles' picture
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vTex = p * 0.5 + 0.5;
  vUV = vec2(0.5 + (vTex.x - 0.5) * uAspect, 1.0 - vTex.y);
  gl_Position = vec4(p, 0.0, 1.0);
}`,At=`#version 300 es
precision highp float;
in vec2 vUV;
in vec2 vTex;
out vec4 outColor;
uniform sampler2D uFloor;
uniform sampler2D uVolume;
uniform sampler2D uP;
uniform vec4 uState;   // time, opacity, intensity, particles' alpha
uniform vec3 uCol[6];  // volume, floor 1, (unused), floor 2, point, ambient
uniform vec3 uGamma;   // gamma, intensity, dither
uniform float uSeed;

const float PI = 3.14159265;

// The PS5 samples its textures with a black border; the edge texel fades into it.
float border(vec2 t) {
  vec2 w = clamp(min(t, 1.0 - t) * 128.0 + 0.5, 0.0, 1.0);
  return w.x * w.y;
}

// A spotlight's gobo on the floor: the angle around its axis and the angle off it.
float gobo(float turn, float off) {
  vec2 t = 0.5 + vec2(cos(turn), sin(turn)) * (off / PI);
  float s = texture(uFloor, t).r * border(t);
  return s * s;
}

void main() {
  float u = vUV.x;
  float v = vUV.y;
  float time = uState.x;
  float spin = 0.24 * time;
  vec3 col = uCol[5];

  // Where this pixel's ray meets the floor.
  float dy = 0.04335658 * (u - 0.5) - 0.4653521 * (v - 0.5);
  float dx = 0.8272926 * (u - 0.5) + 0.02438807 * (v - 0.5);
  float b = 8.75 * dy - 1.25;
  float t = 42.75 / (sqrt(b * b + 42.75 * dy) - b);
  vec3 P = vec3(dx * t, dy * t, t);

  if (u < 1.2 * v) {
    // Floor light 1, its gobo turning with time.
    vec3 D = vec3(P.x + 2.642, P.y - 3.858, 11.63392 - P.z);
    float dd = dot(D, D);
    float d = dot(D, vec3(-0.4082483, -0.8164966, 0.4082483));
    float a1 = -0.4082483 * d - D.x;
    float b1 = -0.8164966 * d - D.y;
    float turn = atan(-0.4472136 * a1 - 0.8944272 * b1, 0.4472136 * b1 - 0.8944272 * a1) + spin;
    col += uCol[1] * (2.0 * gobo(turn, acos(clamp(d * inversesqrt(dd), -1.0, 1.0))) / dd);

    // Floor light 2, turning the other way, slower.
    vec3 E = vec3(P.x + 1.36454, P.y - 4.25408, 3.35236 - P.z);
    float ee = dot(E, E);
    float e = dot(E, vec3(-0.5998126, -0.7997501, 0.02499219));
    float a2 = 0.5998126 * e + E.x;
    float b2 = 0.7997501 * e + E.y;
    float turn2 = atan(-0.6 * a2 - 0.8 * b2, 0.6 * b2 - 0.8 * a2) - 0.7 * spin;
    col += uCol[3] * (gobo(turn2, acos(clamp(e * inversesqrt(ee), -1.0, 1.0))) / ee);
  }

  // The point light, and the rays in the air from the lamp above the corner.
  vec3 Q = vec3(P.x + 3.0, P.y + 0.15, 12.5 - P.z);
  col += uCol[4] / dot(Q, Q);
  float ra = 3.555556 * u - 0.427778;
  float rb = 2.0 * v + 0.45;
  vec2 rt = vec2(0.03819718 * time, atan(ra, rb) / PI + 0.45);
  float rays = texture(uVolume, rt).r * border(vec2(0.5, rt.y));
  col += uCol[0] * (rays * rays / (ra * ra + rb * rb + 0.01));
  col *= uState.z;

  // The particles, with a touch of colour fringing towards the edges.
  if (uState.w > 0.01) {
    vec2 o = 0.0015 * (vTex - 0.5);
    col += uState.w * vec3(texture(uP, vTex + o).r, texture(uP, vTex).g, texture(uP, vTex - o).b);
  }

  col = pow(abs(col), vec3(uGamma.x)) * (uGamma.y * uState.y);
  float n = uGamma.z * (2.0 * fract(sin(dot(vUV, vec2(12.9898, 78.233)) + uSeed) * 43758.55) - 1.0);
  outColor = vec4(col + n, uState.y);
}`,b=128,N=null;function it(){return N||(N=Promise.resolve({...Ft(),ps5:!1})),N}function Q(o,t,i,e){let r=o>>>0,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,n=[];for(let a=0;a<e;a++){let c=t<<a,u=i<<a;n.push({cx:c,cy:u,g:Float32Array.from({length:c*u},s)})}let l=a=>a*a*(3-2*a);return(a,c)=>{let u=0,m=1,h=0;for(let{cx:x,cy:p,g:R}of n){let w=a*x,y=c*p,f=Math.floor(w),v=Math.floor(y),g=l(w-f),E=l(y-v),T=(U,P)=>R[(P%p+p)%p*x+(U%x+x)%x],B=T(f,v)+(T(f+1,v)-T(f,v))*g,L=T(f,v+1)+(T(f+1,v+1)-T(f,v+1))*g;u+=(B+(L-B)*E)*m,h+=m,m*=.5}return u/h}}function Ft(){let o=new Uint8Array(b*b),t=new Uint8Array(b*b),i=Q(7,4,4,4),e=Q(11,3,12,3),r=s=>Math.round(255*Math.sqrt(Math.min(1,Math.max(0,s))));for(let s=0;s<b;s++)for(let n=0;n<b;n++){let l=(n+.5)/b,a=(s+.5)/b,c=.85*Math.exp(-((Math.hypot(l-.5,a-.5)/.17)**1.7));o[s*b+n]=r(c*(.3+1.4*i(l,a)));let u=.5*Math.exp(-.5*((a-.54)/.118)**2);t[s*b+n]=r(u*(.3+1.4*e(l,a+.08*Math.sin(2*Math.PI*l))))}return{floor:o,volume:t}}var X=new WeakMap;function q(o){let t=o.createProgram();for(let[i,e]of[[o.VERTEX_SHADER,Tt],[o.FRAGMENT_SHADER,At]]){let r=o.createShader(i);o.shaderSource(r,e),o.compileShader(r),o.attachShader(t,r),o.deleteShader(r)}return o.linkProgram(t),X.set(o,t),t}function J(o,t,i){let e=o.createTexture();return o.bindTexture(o.TEXTURE_2D,e),o.pixelStorei(o.UNPACK_ALIGNMENT,1),o.texImage2D(o.TEXTURE_2D,0,o.R8,b,b,0,o.RED,o.UNSIGNED_BYTE,t),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,i),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),e}var _=class{constructor(t,{entry:i=null}={}){this.gl=t,this.mode={},i===null&&(i=tt(V),O.add(this));let e=X.get(t)||q(t);if(X.delete(t),!t.getProgramParameter(e,t.LINK_STATUS))throw new Error(`ps5light link: ${t.getProgramInfoLog(e)}`);this.prog=e,this.loc={};for(let r of["uAspect","uFloor","uVolume","uP","uState","uCol","uGamma","uSeed"])this.loc[r]=t.getUniformLocation(e,r);this.vao=t.createVertexArray(),this.time=0,this.ready=!1,this.col=C[i].slice(0,6).flat(),this.gamma=C[i].slice(6),this.blend=null,it().then(r=>{this.gl!==t||t.isContextLost()||(this.floor=J(t,r.floor,t.CLAMP_TO_EDGE),this.volume=J(t,r.volume,t.REPEAT),this.ready=!0)})}setEntry(t,i=!1){let e=[...C[t].slice(0,6).flat(),...C[t].slice(6)];i||this.still?(this.col=e.slice(0,18),this.gamma=e.slice(18),this.blend=null):this.blend={from:[...this.col,...this.gamma],to:e,t:0},this.onEntry&&this.onEntry()}update(t){this.time+=t,this.time>3600&&(this.time-=3600);let i=this.blend;if(i){i.t=Math.min(1,i.t+t/.3);let e=1-(1-i.t)**4,r=i.from.map((s,n)=>s+(i.to[n]-s)*e);this.col=r.slice(0,18),this.gamma=r.slice(18),i.t>=1&&(this.blend=null)}}draw(t,i,{particles:e=null,particleAlpha:r=0,intensity:s=1,opacity:n=1,still:l=!1}={}){if(!this.ready)return!1;let a=this.gl,c=this.loc;return a.useProgram(this.prog),a.uniform1f(c.uAspect,t/i/(16/9)),a.uniform4f(c.uState,this.time,n,s,e?r:0),a.uniform3fv(c.uCol,this.col),a.uniform3f(c.uGamma,this.gamma[0],this.gamma[1],this.gamma[2]),a.uniform1f(c.uSeed,l?0:Math.random()*100),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.floor),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.volume),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,e||this.floor),a.uniform1i(c.uFloor,0),a.uniform1i(c.uVolume,1),a.uniform1i(c.uP,2),a.disable(a.BLEND),a.bindVertexArray(this.vao),a.drawArrays(a.TRIANGLES,0,3),a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE0),!0}destroy(){O.delete(this);let t=this.gl;this.gl=null,!(!t||t.isContextLost())&&(t.deleteProgram(this.prog),t.deleteVertexArray(this.vao),this.floor&&t.deleteTexture(this.floor),this.volume&&t.deleteTexture(this.volume))}};function zt(){return Pt()||$()}var z=null,Ct={use(o){return z||(z=zt()),o.prepend(z.el),z.start(),z.el},release(o){z&&z.el.parentElement===o&&z.stop()}};function Vt(){typeof WebGL2RenderingContext<"u"?it():Y()}var Mt=30;function Pt({className:o="set-bg",entry:t=null}={}){let i=document.createElement("canvas");i.className=o;let e=i.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!e)return null;let r;try{r=new _(e,{entry:t})}catch(f){return console.warn(f),null}let s=0,n=0,l=0,a=!1,c=!1,u=null,m=new ResizeObserver(([f])=>u=f.contentRect);m.observe(i);let h=(f,v)=>{if(e.isContextLost())return!0;if(u){let g=Math.min(window.devicePixelRatio||1,2),E=Math.max(2,Math.round(u.width*g)),T=Math.max(2,Math.round(u.height*g));u=null,(i.width!==E||i.height!==T)&&(i.width=E,i.height=T)}return r.update(f),e.viewport(0,0,i.width,i.height),r.draw(i.width,i.height,{still:v})},x=1e3/Mt,p=0,R=f=>{if(s=0,!a||c)return;if(f>=p){p+=x,p<f&&(p=f+x-3);let g=l?Math.min(.1,(f-l)/1e3):0;l=f,h(g,!1)}let v=p-performance.now()-5;v>2?n=setTimeout(()=>{n=0,a&&!c&&!s&&(s=requestAnimationFrame(R))},v):s=requestAnimationFrame(R)},w=()=>{s&&cancelAnimationFrame(s),s=0,clearTimeout(n),n=0},y=()=>{c=document.hidden,c?w():a&&!s&&!n&&(l=0,p=0,s=requestAnimationFrame(R))};return document.addEventListener("visibilitychange",y),{el:i,pass:r,start(){let f=document.body.classList.contains("reduce-motion");if(a=!f,c=document.hidden,r.still=f,r.onEntry=f?()=>this.start():null,f){w();let v=()=>{!a&&!e.isContextLost()&&!h(0,!0)?s=requestAnimationFrame(v):s=0};v()}else!c&&!s&&!n&&(l=0,p=0,s=requestAnimationFrame(R))},stop(){a=!1,r.onEntry=null,w()},destroy(){this.stop(),document.removeEventListener("visibilitychange",y),m.disconnect(),r.destroy();let f=e.getExtension("WEBGL_lose_context");f&&f.loseContext()}}}var G=6e3,rt=1.207107,M=(o,t=0)=>({pos:[t,o,0],w:[0,1,0],inner:0,outer:10,strength:.4}),j=[{num:400,offset:200,stride:4,min:[1.75,-1.8,6],max:[3.5,-.4,8],rv:M(-1.1)},{num:300,offset:201,stride:4,min:[0,-.8,6],max:[1.75,.2,8],rv:M(-.3)},{num:300,offset:202,stride:4,min:[-1.75,-.85,6],max:[0,-.15,8],rv:M(-.7)},{num:500,offset:203,stride:4,min:[-3.5,-.65,6],max:[-1.75,.65,8],rv:M(0)},{num:200,offset:4500,stride:1,min:[-6.5,-4,3],max:[6.5,4,5]},{num:10,offset:0,stride:1,life:[30,60],min:[2.3,1,6],max:[1.8,2,8],rv:{pos:[2.1,2.5,0],w:[.707107,.707107,0],inner:0,outer:1,strength:.4}},{num:60,offset:10,stride:1,life:[3,6],blurPow:.05,maxRot:.2,min:[2.8,-1.8,6],max:[3.2,-1.5,8]},{num:50,offset:70,stride:1,life:[3,6],blurPow:.05,maxRot:.2,min:[-3.2,-1.8,6],max:[-2,-.5,8]}],St=j.map((o,t)=>{let i=[{min:[1.75,-1.4,6],max:[5.5,-1.2,8],rv:M(-1.3)},{min:[0,-1.7,6],max:[1.75,-1.5,8],rv:M(-1.6)},{min:[-1.75,-1.35,6],max:[0,-.85,8],rv:M(-1)},{min:[-5.5,-.85,6],max:[-1.75,-.45,8],rv:M(-.6)},{},{rv:{...o.rv,inner:.1}}][t];return{...o,...i}}),Lt={life:[10,20],blurPow:.2,clearEdge:.1,maxAccel:.006,maxRot:.35,curlSize:[.2,.2,.2],curlSpeed:.006,curlTimeRate:.06,curlInit:[.05,.05,.05],rv:null},I=[{num:400,ramp:!0,blur:[3.8,1.8],size:[.004,.012,.05],dark:!0,diffuse:.10125},{num:300,ramp:!0,blur:[3.8,1.8],size:[.006,.016,.038],dark:!0,diffuse:.10125},{num:300,ramp:!0,blur:[3.8,1.8],size:[.002,.01,.064],dark:!0,diffuse:.10125},{num:500,ramp:!0,blur:[3.8,1.8],size:[.002,.008,.038]},{num:200,ramp:!0,blur:[3.2,2],size:[.005,.01,.075]},{num:10,blur:[6.2,4.8],size:[.002,.008,.053],spec:153.6,power:64,light1:!1},{num:160,blur:[6.2,4.8],size:[.002,.008,.111],spec:10.6,power:32,light1:!1}],S=[[0,10.2],[3,10.05],[4,10.02],[5,10]],Dt=5,_t=`
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
float mod289(float x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
float permute(float x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float taylorInvSqrt(float r) { return 1.79284291400159 - 0.85373472095314 * r; }

vec4 grad4(float j, vec4 ip) {
  vec4 p, s;
  p.xyz = floor(fract(vec3(j) * ip.xyz) * 7.0) * ip.z - 1.0;
  p.w = 1.5 - dot(abs(p.xyz), vec3(1.0));
  s = vec4(lessThan(p, vec4(0.0)));
  p.xyz = p.xyz + (s.xyz * 2.0 - 1.0) * s.www;
  return p;
}

// The spatial gradient of 4D simplex noise, the PS5's variant: kernel (0.5 - r^2)^3.
vec3 snoiseGrad(vec4 v) {
  const vec4 C = vec4(0.138196601125011, 0.276393202250021, 0.414589803375032, -0.447213595499958);
  vec4 i = floor(v + dot(v, vec4(0.309016994374947451)));
  vec4 x0 = v - i + dot(i, C.xxxx);
  vec4 i0;
  vec3 isX = step(x0.yzw, x0.xxx);
  vec3 isYZ = step(x0.zww, x0.yyz);
  i0.x = isX.x + isX.y + isX.z;
  i0.yzw = 1.0 - isX;
  i0.y += isYZ.x + isYZ.y;
  i0.zw += 1.0 - isYZ.xy;
  i0.z += isYZ.z;
  i0.w += 1.0 - isYZ.z;
  vec4 i3 = clamp(i0, 0.0, 1.0);
  vec4 i2 = clamp(i0 - 1.0, 0.0, 1.0);
  vec4 i1 = clamp(i0 - 2.0, 0.0, 1.0);
  vec4 x1 = x0 - i1 + C.xxxx;
  vec4 x2 = x0 - i2 + C.yyyy;
  vec4 x3 = x0 - i3 + C.zzzz;
  vec4 x4 = x0 + C.wwww;
  i = mod289(i);
  float j0 = permute(permute(permute(permute(i.w) + i.z) + i.y) + i.x);
  vec4 j1 = permute(permute(permute(permute(
    i.w + vec4(i1.w, i2.w, i3.w, 1.0)) + i.z + vec4(i1.z, i2.z, i3.z, 1.0))
    + i.y + vec4(i1.y, i2.y, i3.y, 1.0)) + i.x + vec4(i1.x, i2.x, i3.x, 1.0));
  vec4 ip = vec4(1.0 / 294.0, 1.0 / 49.0, 1.0 / 7.0, 0.0);
  vec4 p0 = grad4(j0, ip);
  vec4 p1 = grad4(j1.x, ip);
  vec4 p2 = grad4(j1.y, ip);
  vec4 p3 = grad4(j1.z, ip);
  vec4 p4 = grad4(j1.w, ip);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  p4 *= taylorInvSqrt(dot(p4, p4));
  vec3 m0 = max(0.5 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
  vec2 m1 = max(0.5 - vec2(dot(x3, x3), dot(x4, x4)), 0.0);
  vec3 g0 = vec3(dot(p0, x0), dot(p1, x1), dot(p2, x2));
  vec2 g1 = vec2(dot(p3, x3), dot(p4, x4));
  vec3 m02 = m0 * m0; vec2 m12 = m1 * m1;
  vec3 m03 = m02 * m0; vec2 m13 = m12 * m1;
  vec3 t0 = -6.0 * m02 * g0; vec2 t1 = -6.0 * m12 * g1;
  vec4 g = t0.x * x0 + t0.y * x1 + t0.z * x2 + t1.x * x3 + t1.y * x4
         + m03.x * p0 + m03.y * p1 + m03.z * p2 + m13.x * p3 + m13.y * p4;
  return g.xyz;
}

// Curl of three noise potentials (offset copies of one field), 3 octaves; the
// persistence comes from the particle's id, time is the 4th dimension.
vec3 curlNoise(vec3 p, float w, float pers, vec3 o0, vec3 o1, vec3 o2) {
  vec3 a = vec3(0.0), b = vec3(0.0), c = vec3(0.0);
  float lp = log2(pers);
  for (int k = 0; k < 3; k++) {
    float f = exp2(float(k));
    float amp = 24.5 * exp2(float(k) * lp) * f;
    a += amp * snoiseGrad(vec4(f * (p + o0), w));
    b += amp * snoiseGrad(vec4(f * (p + o1), w));
    c += amp * snoiseGrad(vec4(f * (p + o2), w));
  }
  return vec3(c.y - b.z, a.z - c.x, b.x - a.y);
}
`,ot=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 aPos;   // xyz, blurBoundary
layout(location = 1) in vec4 aVel;   // xyz, life left
layout(location = 2) in vec4 aFore;  // xyz, life at birth
layout(location = 3) in vec4 aRight; // xyz, life when first drawn (-1: not yet)
layout(location = 4) in ivec4 aInfo; // simulation group, draw group, place in the draw group, slot
out vec4 oPos;
out vec4 oVel;
out vec4 oFore;
out vec4 oRight;

uniform float uTime;
uniform float uDt;
uniform uint uFrame;
uniform int uRespawn;
uniform int uNoRespawn;  // groups (bits) that stay dead now
uniform vec3 uSpawnMin[8];
uniform vec3 uSpawnMax[8];
uniform vec4 uLife[8];   // min, max, blur boundary power, clear edge
uniform vec4 uMotion[8]; // max acceleration, max rotation speed, curl speed, curl time rate
uniform vec3 uCurlSize[8];
uniform vec3 uCurlInit[8];
uniform vec3 uRvPos[8];
uniform vec3 uRvW[8];
uniform vec4 uRv[8];     // inner, outer, strength, on
uniform int uDrawn[8];

${_t}

const vec3 O1 = vec3(123.4, 129845.6, -1239.1);
const vec3 O2 = vec3(-9519.0, 9051.0, -123.0);
const vec3 R0 = vec3(20.0);
const vec3 R1 = vec3(143.4, 129865.6, -1219.1);
const vec3 R2 = vec3(-9499.0, 9071.0, -103.0);

uint seed;
float rnd() { seed = (seed * 16807u) % 2147483647u; return float(seed % 1000u); }

void main() {
  int g = aInfo.x;
  vec3 pos = aPos.xyz;
  float edge = aPos.w;
  vec3 vel = aVel.xyz;
  float life = aVel.w;
  vec3 fore = aFore.xyz;
  float born = aFore.w;
  vec3 right = aRight.xyz;
  float shown = aRight.w;
  float slot = float(aInfo.w);
  float pers = 0.5 * slot / ${G}.0 + 0.5;
  vec4 mo = uMotion[g];

  // Life: counts down to half a second, then fades out over that half second.
  if (life > 0.5) life = max(life - uDt, 0.5);
  else life -= uDt;

  if (life <= 0.0) {
    if (uRespawn == 0 || ((uNoRespawn >> g) & 1) != 0) {
      oPos = vec4(100000.0, 100000.0, 100000.0, edge);
      oVel = vec4(0.0);
      oFore = vec4(fore, 0.0);
      oRight = vec4(right, shown);
      return;
    }
    // Born again: a life, a random orientation, a place in the spawn box
    // moved along the flow.
    seed = uint(${G}) * uFrame + uint(aInfo.w);
    float r = rnd();
    life = uLife[g].x + 0.001 * r * (uLife[g].y - uLife[g].x);
    born = life;
    vec3 a;
    a.x = rnd(); a.y = rnd(); a.z = rnd();
    a = normalize(a * 0.002 - 1.0);
    vec3 q;
    q.x = rnd(); q.y = rnd(); q.z = rnd();
    q = q * 0.002 - 1.0;
    fore = a;
    right = normalize(cross(a, q));
    vel = vec3(0.0);
    shown = -1.0;
    float t = slot / ${G}.0;
    float ce = uLife[g].w, pw = uLife[g].z;
    float f = t > ce ? pow(abs((t - ce) / (1.0 - ce)), pw) * (1.0 - ce) + ce : ce - ce * pow(abs(1.0 - t / ce), pw);
    edge = 0.8 * f * f + 0.2;
    vec3 s;
    s.x = rnd(); s.y = rnd(); s.z = rnd();
    s = uSpawnMin[g] + 0.001 * s * (uSpawnMax[g] - uSpawnMin[g]);
    float w = uTime + rnd() * mo.w;
    pos = s + uCurlInit[g] * curlNoise(s * uCurlSize[g], w, pers, vec3(0.0), O1, O2);
  }

  // Pull towards the rendezvous point (per axis), stronger further away.
  vec3 force = vec3(0.0);
  vec4 rv = uRv[g];
  if (rv.w > 0.5) {
    vec3 d = uRvPos[g] - pos;
    float dist = length(d);
    if (dist >= 1e-6) {
      float t = clamp((dist - rv.x) / (rv.y - rv.x), 0.0, 1.0);
      force = uRvW[g] * d * (t * t * (3.0 - 2.0 * t)) * rv.z / dist;
    }
  }
  // Steer towards the flow, with limited acceleration.
  vec3 target = force + mo.z * curlNoise(pos * uCurlSize[g], uTime * mo.w, pers, vec3(0.0), O1, O2);
  vec3 dv = target - vel;
  float m = uDt * mo.x;
  vel = dot(dv, dv) >= m * m ? vel + normalize(dv) * m : target;

  // Tumble: turn towards a finer flow, with a limited turn rate.
  vec3 nf = fore + mo.z * curlNoise(20.0 * pos, uTime * mo.w, pers, R0, R1, R2);
  float mr = uDt * mo.y;
  vec3 f0 = normalize(fore);
  vec3 tn = normalize(nf);
  vec3 newFore = f0;
  if (dot(tn, tn) > 1e-12) {
    tn = normalize(tn);
    if (dot(f0, tn) < 0.0) tn = -tn;
    vec3 d = tn - f0;
    if (dot(d, d) > mr * mr) tn = normalize(f0 + normalize(d) * mr);
    if (dot(f0, tn) < 0.0) tn = -tn;
    newFore = tn;
  }
  vec3 axis = cross(newFore, newFore - fore);
  vec3 r0 = normalize(right);
  vec3 newRight = r0;
  if (dot(axis, axis) > 1e-12) {
    vec3 c = normalize(axis);
    if (dot(r0, c) < 0.0) c = -c;
    vec3 d = c - r0;
    if (dot(d, d) > mr * mr) c = normalize(r0 + normalize(d) * mr);
    if (dot(r0, c) < 0.0) c = -c;
    newRight = c;
  }

  pos += uDt * vel;
  if (shown < 0.0 && aInfo.z < uDrawn[aInfo.y]) shown = life;
  oPos = vec4(pos, edge);
  oVel = vec4(vel, life);
  oFore = vec4(newFore, born);
  oRight = vec4(newRight, shown);
}
`,nt=`#version 300 es
precision mediump float;
out vec4 o;
void main() { o = vec4(0.0); }
`,st=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 aPos;
layout(location = 1) in vec4 aVel;
layout(location = 2) in vec4 aFore;
layout(location = 3) in vec4 aRight;
layout(location = 4) in ivec4 aInfo;

uniform vec4 uBlur; // begin, end (full), again start, again end
uniform vec3 uBlurW;
uniform vec3 uBlurC; // the blur's centre (blendBlur.center)
uniform vec3 uSize; // sharp min, sharp max, blurred
uniform float uCamZ;
uniform vec2 uProj;
uniform float uMinR; // smallest radius drawn (clip units)

out vec4 vPos;   // centre, blur
out vec3 vInter; // this point of the flake
out vec4 vUV;    // corner, axis scales
out vec3 vN;
out vec3 vView;  // for the darkening by distance
flat out int vId;
flat out vec4 vLife; // left, first drawn, blur boundary, gain

const vec2 CORNERS[6] = vec2[6](vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0), vec2(1.0, 1.0));
float ss(float t) { return t * t * (3.0 - 2.0 * t); }

void main() {
  vec2 uv = CORNERS[gl_VertexID];
  vec3 p = aPos.xyz;
  vec3 view = vec3(-p.x, p.y, uCamZ - p.z);
  float d = dot(uBlurW, view - uBlurC);
  float blur = ss(clamp((d - uBlur.x) / (uBlur.y - uBlur.x), 0.0, 1.0)) + ss(clamp((d - uBlur.w) / (uBlur.z - uBlur.w), 0.0, 1.0));
  float sharpStep = ss(clamp((d - uBlur.x) / (0.01 * (uBlur.y - uBlur.x)), 0.0, 1.0)) + ss(clamp((d - uBlur.w) / (0.01 * (uBlur.z - uBlur.w)), 0.0, 1.0));
  uint r = (uint(aInfo.w) * 16807u) % 2147483647u;
  float s0 = uSize.x + 0.001 * float(r % 1000u) * (uSize.y - uSize.x);
  float size = s0 + blur * (uSize.z - s0);
  // In focus: the flake's own axes. Out of focus: a disc facing the camera.
  vec3 F = aFore.xyz * s0;
  vec3 R = aRight.xyz * s0;
  vec2 mr = mix(R.xy, vec2(F.y, -F.x), sharpStep);
  float fl = length(F.xy) + 1e-6;
  float rl = length(mr) + 1e-6;
  float sf = max(size, fl) / fl;
  float sr = max(size, rl) / rl;
  vec2 off = uv.x * F.xy * sf + uv.y * mr * sr;
  float zo = (1.0 - blur) * (uv.x * F.z + uv.y * R.z);
  float w = uCamZ - p.z + zo;
  float gain = 1.0;
  float rad = size * uProj.y / max(uCamZ - p.z, 0.01);
  if (rad < uMinR) {
    off *= uMinR / rad;
    gain = (rad * rad) / (uMinR * uMinR);
  }
  gl_Position = vec4(uProj.x * (off.x - p.x), uProj.y * (p.y + off.y), 1.002002 * w - 0.1001, w);
  vPos = vec4(p, blur);
  vInter = vec3(p.xy + off, p.z + zo);
  vUV = vec4(uv, sf, sr);
  vN = normalize(cross(aRight.xyz, aFore.xyz));
  vView = view;
  vId = aInfo.w;
  vLife = vec4(aVel.w, aRight.w, aPos.w, gain);
}
`,at=`#version 300 es
precision highp float;
precision highp int;
in vec4 vPos;
in vec3 vInter;
in vec4 vUV;
in vec3 vN;
in vec3 vView;
flat in int vId;
flat in vec4 vLife;
out vec4 outColor;

uniform vec4 uL[8];   // per light: pos + cosine mix, dir + on, (diffuse, fade begin, fade end, ambient), (specular, power)
uniform vec4 uDark;   // begin, end, intensity, on
uniform vec3 uDarkW;
uniform int uGroup;
uniform int uPattern;

const vec3 PS[4] = vec3[4](vec3(0.913725, 0.329412, 0.435294), vec3(0.788235, 0.498039, 0.701961), vec3(0.0, 0.627451, 0.533333), vec3(0.345098, 0.501961, 0.756863));
const vec3 WARM[3] = vec3[3](vec3(0.693767, 0.459286, 0.204934), vec3(0.420054, 0.187302, 0.075132), vec3(0.501961, 0.329412, 0.211765));
float ss(float t) { return t * t * (3.0 - 2.0 * t); }

void main() {
  vec2 uv = vUV.xy;
  float r = length(uv);
  if (r >= 0.99) discard;
  vec3 pos = vPos.xyz;
  float blur = vPos.w;
  float s10 = ss(clamp(10.0 * blur, 0.0, 1.0));
  vec3 P = mix(vInter, pos, s10);
  vec3 N = vN;
  float ib = 1.0 / ((1.0 + blur) * (1.0 + blur));
  vec3 V = vec3(0.0, 0.0, -3.0) - pos;
  float diffuse = 0.0, ambient = 0.0, spec = 0.0;
  for (int i = 0; i < 2; i++) {
    vec4 a = uL[i * 4], b = uL[i * 4 + 1], c = uL[i * 4 + 2], e = uL[i * 4 + 3];
    if (b.w < 0.5) continue;
    vec3 D = a.xyz - P;
    float dd = dot(D, D);
    vec3 L = D * inversesqrt(dd);
    float nl = dot(N, L);
    float dl = dot(b.xyz, L);
    vec3 I = normalize(pos - a.xyz);
    vec3 R = I + 2.0 * nl * N;
    float perp = sqrt(dd * (1.0 - dl * dl));
    float q = (1.0 - a.w) * perp - a.w * dl;
    float spot = min(1.0, ss(clamp((q - c.z) / (c.y - c.z), 0.0, 1.0)));
    float rv = dot(R, V) * inversesqrt(dot(V, V) * dot(R, R));
    diffuse += c.x * abs(nl) * ib * spot;
    ambient += c.w * ib;
    spec += e.x * pow(abs(rv), e.y) * ib * spot;
  }
  int k3 = vId % 3;
  vec3 col = uPattern != 0 ? PS[vId % 4] : (uGroup == 6 && k3 == 2 ? vec3(0.420054, 0.2549, 0.142295) : WARM[k3]);
  // The disc's edge: the flake's outline when sharp, the soft boundary when blurred.
  vec2 dir = r < 1e-6 ? vec2(0.0) : uv / r;
  float eSharp = inversesqrt(dot(abs(vUV.zw) * dir, abs(vUV.zw) * dir) + 1e-6);
  float e = min(0.98, eSharp + (vLife.z - eSharp) * s10);
  float edge = pow(ss(clamp((r - 0.99) / (e - 0.99), 0.0, 1.0)), 1.0 + blur);
  float dark = 1.0;
  if (uDark.w > 0.5) dark = ss(clamp((dot(uDarkW, vView) - uDark.x) / (uDark.y - uDark.x), 0.0, 1.0)) * (uDark.z - 1.0) + 1.0;
  float fadeOut = ss(clamp(2.0 * vLife.x, 0.0, 1.0));
  float fadeIn = ss(clamp(2.0 * (vLife.y - vLife.x), 0.0, 1.0));
  vec3 rgb = col * ((diffuse + ambient + spec) * edge * dark * fadeOut * fadeIn * vLife.w);
  outColor = vec4(rgb, 0.0);
}
`;function W(o,t,i,e=null){let r=o.createProgram();for(let[s,n]of[[o.VERTEX_SHADER,t],[o.FRAGMENT_SHADER,i]]){let l=o.createShader(s);o.shaderSource(l,n),o.compileShader(l),o.attachShader(r,l),o.deleteShader(l)}return e&&o.transformFeedbackVaryings(r,e,o.INTERLEAVED_ATTRIBS),o.linkProgram(r),r}function lt(o,t,i,e=null,r=W(o,t,i,e)){if(!o.getProgramParameter(r,o.LINK_STATUS))throw new Error(`ps5particles link: ${o.getProgramInfoLog(r)}`);let s=new Map;return r.u=n=>(s.has(n)||s.set(n,o.getUniformLocation(r,n)),s.get(n)),r}function It(){let o=[];j.forEach((i,e)=>{for(let r=0;r<i.num;r++){let s=i.offset+i.stride*r,n=e<6?e:6,l=e<6?r:s-10;o.push([e,n,l,s])}}),o.sort((i,e)=>i[1]-e[1]||i[2]-e[2]);let t=I.map(()=>({first:0,count:0}));return o.forEach((i,e)=>{let r=t[i[1]];r.count||(r.first=e),r.count++}),{slots:o,ranges:t}}var ct=64;var ut=class{constructor(t,i="bottom",{light:e=!1,now:r=!1,after:s=0,onfail:n=null,onready:l=null}={}){this.canvas=t,this.preset=i,this.raf=0,this.respawn=!0,this.fadeAt=1/0,this.alpha=1,this.alphaFade=null,this.layer=null,this.held=!1,this.ok=!1,this.light=null;let a=t.getContext("webgl2",{alpha:!e,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!a){console.warn("ps5particles: no WebGL2, no particles");return}if(this.gl=a,this.wantLight=e,r)return this.finish();this.ok=!0,this.pending=!0,e&&(this.light={destroy(){}}),this.warm=setTimeout(()=>{let c=a.getExtension("KHR_parallel_shader_compile");this.early=[W(a,ot,nt,["oPos","oVel","oFore","oRight"]),W(a,st,at)];let u=e?[...this.early,q(a)]:this.early,m=performance.now(),h=()=>{var p,R;if(this.gl!==a)return;if(a.isContextLost())return this.failed(n);if(c?performance.now()-m<15e3&&!u.every(w=>a.getProgramParameter(w,c.COMPLETION_STATUS_KHR)):performance.now()-m<1200)return void(this.warm=setTimeout(h,60));if(this.pending=!1,this.finish(),!this.ok)return this.failed(n);(R=(p=this.canvas).animate)==null||R.call(p,[{opacity:0},{opacity:1}],700),this.wanted&&this.start(),l&&l()};h()},s)}failed(t){this.pending=!1,this.ok=!1,this.light=null,t&&t()}finish(){let t=this.gl;try{this.build(),this.wantLight&&(this.light=new _(t),this.halfFloat=!!t.getExtension("EXT_color_buffer_float"),this.fbo=t.createFramebuffer(),this.target=null),this.ok=!0}catch(i){console.warn(i),this.light=null,this.ok=!1}}build(){let t=this.gl,[i,e]=this.early||[];this.early=null,this.sim=lt(t,ot,nt,["oPos","oVel","oFore","oRight"],i),this.draw=lt(t,st,at,null,e);let{slots:r,ranges:s}=It();this.n=r.length,this.ranges=s;let n=new Int32Array(this.n*4);r.forEach((a,c)=>n.set(a,c*4)),this.info=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.info),t.bufferData(t.ARRAY_BUFFER,n,t.STATIC_DRAW);let l=new Float32Array(this.n*16);this.state=[0,1].map(()=>{let a=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,l,t.DYNAMIC_COPY),a}),t.bindBuffer(t.ARRAY_BUFFER,null),this.simVao=this.state.map(a=>{let c=t.createVertexArray();return t.bindVertexArray(c),this.attribs(a,0,0),c}),this.drawVao=t.createVertexArray(),this.tf=this.state.map(a=>{let c=t.createTransformFeedback();return t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,c),t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,0,a),c}),t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,null),t.bindVertexArray(null),this.cur=0,this.frame=0,this.drawnBuf=new Int32Array(I.length+1),this.setPreset(this.preset)}attribs(t,i,e){let r=this.gl;r.bindBuffer(r.ARRAY_BUFFER,t);for(let s=0;s<4;s++)r.enableVertexAttribArray(s),r.vertexAttribPointer(s,4,r.FLOAT,!1,ct,i*ct+s*16),r.vertexAttribDivisor(s,e);r.bindBuffer(r.ARRAY_BUFFER,this.info),r.enableVertexAttribArray(4),r.vertexAttribIPointer(4,4,r.INT,16,i*16),r.vertexAttribDivisor(4,e),r.bindBuffer(r.ARRAY_BUFFER,null)}setLayer(t){this.layer=t}hold(){this.held=!0}release(){this.held&&(this.held=!1,this.time=0)}setPreset(t){if(this.preset=t,!this.gl||!this.sim)return;let i=this.gl,e=this.sim,r=(t==="spread"?j:St).map(n=>({...Lt,...n})),s=n=>new Float32Array(r.flatMap(n));i.useProgram(e),i.uniform3fv(e.u("uSpawnMin"),s(n=>n.min)),i.uniform3fv(e.u("uSpawnMax"),s(n=>n.max)),i.uniform4fv(e.u("uLife"),s(n=>[n.life[0],n.life[1],n.blurPow,n.clearEdge])),i.uniform4fv(e.u("uMotion"),s(n=>[n.maxAccel,n.maxRot,n.curlSpeed,n.curlTimeRate])),i.uniform3fv(e.u("uCurlSize"),s(n=>n.curlSize)),i.uniform3fv(e.u("uCurlInit"),s(n=>n.curlInit)),i.uniform3fv(e.u("uRvPos"),s(n=>n.rv?n.rv.pos:[0,0,0])),i.uniform3fv(e.u("uRvW"),s(n=>n.rv?n.rv.w:[0,0,0])),i.uniform4fv(e.u("uRv"),s(n=>n.rv?[n.rv.inner,n.rv.outer,n.rv.strength,1]:[0,1,0,0])),this.cosine=t==="spread"?0:1,this.setDrawUniforms()}setDrawUniforms(){this.draw&&(this.groupUniforms=I.map((t,i)=>{let e=new Float32Array(32);return e.set([-.3,1.1,10,this.cosine||0,0,-1,0,1,0,60,80,0,t.spec??76.8,t.power??256,0,0],0),e.set([.8,-1.3,-1,this.cosine||0,0,0,1,t.light1===!1?0:1,t.diffuse||0,45,50,0,2.4,16,0,0],16),{L:e,dark:t.dark?[1,5.5,0,1]:[0,1,0,0],group:i}}))}fadeOut(t=0){this.fadeAt=Math.min(this.fadeAt,(this.time||0)+.1),t>0&&!this.alphaFade&&(this.alphaFade={at:this.time||0,s:t})}particleTarget(t,i){let e=this.gl;if(this.target&&this.target.w===t&&this.target.h===i)return this.target.tex;this.target&&e.deleteTexture(this.target.tex);let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),this.halfFloat?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,i,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,i,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,this.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0);let s=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),!s&&this.halfFloat?(this.halfFloat=!1,e.deleteTexture(r),this.target=null,this.particleTarget(t,i)):(this.target={tex:r,w:t,h:i},r)}start(){if(this.wanted=!0,!this.ok||this.pending||this.running)return;this.running=!0,this.box=null,this.ro=new ResizeObserver(([r])=>this.box=r.contentRect),this.ro.observe(this.canvas),this.last=performance.now(),this.time===void 0&&(this.time=0);let t=1e3/60,i=0,e=r=>{if(this.raf=0,!this.running)return;if(r>=i){i+=t,i<r&&(i=r+t-3);let n=Math.min(.1,Math.max(0,(r-this.last)/1e3));this.last=r,this.step(n)}let s=i-performance.now()-5;s>2?this.timer=setTimeout(()=>{this.timer=0,this.running&&!this.raf&&(this.raf=requestAnimationFrame(e))},s):this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}resize(){if(!this.box)return;let t=Math.min(window.devicePixelRatio||1,2),i=Math.max(2,Math.round(this.box.width*t)),e=Math.max(2,Math.round(this.box.height*t));this.box=null,(this.canvas.width!==i||this.canvas.height!==e)&&(this.canvas.width=i,this.canvas.height=e)}camera(t){if(t>=S[S.length-1][0])return S[S.length-1][1];for(let i=1;i<S.length;i++){let[e,r]=S[i],[s,n]=S[i-1];if(t<=e)return n+(t-s)/(e-s)*(r-n)}return 10}step(t){let i=this.gl;if(i.isContextLost())return;let e=this.layer;e&&(e.update(t),e.done&&(e.destroy(),this.layer=null)),this.held||(this.time+=t);let r=this.time,s=this.held,n=this.layer?this.layer.lightLevel:1;if(r>=this.fadeAt&&(this.respawn=!1),this.alphaFade){let h=Math.min(1,(r-this.alphaFade.at)/this.alphaFade.s);this.alpha=(1-h)*(1-h)}this.resize();let l=this.canvas.width,a=this.canvas.height;if(this.light&&this.alpha<=0)return this.drawLight(t,l,a,null,n);let c=Math.min(1,r/Dt),u=I.map((h,x)=>s?0:Math.min(this.ranges[x].count,h.ramp?Math.trunc(1+c*(h.num-1)):h.num));s||this.simulate(r,t,u);let m=this.light?this.particleTarget(l,a):null;m&&i.bindFramebuffer(i.FRAMEBUFFER,this.fbo),i.viewport(0,0,l,a),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),s||this.drawParticles(r,l,a,u),this.layer&&this.layer.draw(l,a),i.disable(i.BLEND),m&&(i.bindFramebuffer(i.FRAMEBUFFER,null),this.drawLight(t,l,a,m,n))}simulate(t,i,e){let r=this.gl,s=this.cur,n=1-s;r.useProgram(this.sim),r.uniform1f(this.sim.u("uTime"),t),r.uniform1f(this.sim.u("uDt"),i),r.uniform1ui(this.sim.u("uFrame"),this.frame++),r.uniform1i(this.sim.u("uRespawn"),this.respawn?1:0);for(let l=0;l<e.length;l++)this.drawnBuf[l]=e[l];this.drawnBuf[e.length]=0,r.uniform1iv(this.sim.u("uDrawn"),this.drawnBuf),r.bindVertexArray(this.simVao[s]),r.bindTransformFeedback(r.TRANSFORM_FEEDBACK,this.tf[n]),r.enable(r.RASTERIZER_DISCARD),r.beginTransformFeedback(r.POINTS),r.drawArrays(r.POINTS,0,this.n),r.endTransformFeedback(),r.disable(r.RASTERIZER_DISCARD),r.bindTransformFeedback(r.TRANSFORM_FEEDBACK,null),this.cur=n}drawParticles(t,i,e,r){let s=this.gl,n=this.draw;s.useProgram(n),s.uniform1f(n.u("uCamZ"),this.camera(t)),s.uniform2f(n.u("uProj"),rt*e/i,rt),s.uniform1f(n.u("uMinR"),2/e),s.uniform3f(n.u("uBlurW"),0,0,1),s.uniform3f(n.u("uDarkW"),0,0,1),s.uniform1i(n.u("uPattern"),et()>0?1:0),s.bindVertexArray(this.drawVao),I.forEach((l,a)=>{let c=r[a];if(!c)return;let u=this.groupUniforms[a];s.uniform4f(n.u("uBlur"),l.blur[0],l.blur[1],15.5,15),s.uniform3f(n.u("uSize"),l.size[0],l.size[1],l.size[2]),s.uniform4fv(n.u("uL"),u.L),s.uniform4f(n.u("uDark"),u.dark[0],u.dark[1],u.dark[2],u.dark[3]),s.uniform1i(n.u("uGroup"),a),this.attribs(this.state[this.cur],this.ranges[a].first,1),s.drawArraysInstanced(s.TRIANGLES,0,6,c)}),s.bindVertexArray(null)}drawLight(t,i,e,r,s=1){let n=this.gl;this.light.update(t),n.viewport(0,0,i,e),this.light.draw(i,e,{particles:r,particleAlpha:this.alpha,intensity:s})}stop(){this.wanted=!1,this.running=!1,cancelAnimationFrame(this.raf),this.raf=0,clearTimeout(this.timer),this.timer=0,this.ro&&this.ro.disconnect(),this.ro=null,this.target&&this.gl&&!this.gl.isContextLost()&&(this.gl.deleteTexture(this.target.tex),this.target=null)}destroy(){this.stop(),clearTimeout(this.warm);let t=this.gl;if(!t)return;this.fbo&&!t.isContextLost()&&t.deleteFramebuffer(this.fbo),this.fbo=null,this.layer&&this.layer.destroy(),this.layer=null,this.light&&this.light.destroy(),this.light=null;let i=t.getExtension("WEBGL_lose_context");i&&i.loseContext(),this.gl=null,this.ok=!1}};export{$ as a,kt as b,et as c,zt as d,Ct as e,Vt as f,rt as g,ot as h,nt as i,st as j,at as k,lt as l,ct as m,ut as n};
