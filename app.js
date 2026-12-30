(()=>{var ih=["\u66B4\u9732\u80C6\u56CA","\u5206\u79BB\u80C6\u56CA\u4E09\u89D2","\u5939\u95ED\u4E0E\u79BB\u65AD","\u5206\u79BB\u809D\u5E8A","\u88C5\u5165\u53D6\u7269\u888B","\u6E05\u7406\u672F\u91CE","\u53D6\u51FA\u6807\u672C"],Ns={grasp:"\u6293\u94B3",hook:"\u7535\u94A9",probe:"\u63A2\u9488",clip:"\u65BD\u5939\u94B3",scissors:"\u526A\u5200",bag:"\u53D6\u7269\u888B",suction:"\u5438\u5F15\u5668"},ye=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),wt=(i,e,t)=>i.map((n,r)=>n+(e[r]-n)*t),ut=(i,e)=>Math.hypot(...i.map((t,n)=>t-e[n]));function xt(i,e){let t=ye(e)*(i.length-1),n=Math.min(Math.floor(t),i.length-2);return wt(i[n],i[n+1],t-n)}var Os=[[1.58,1.36,-.32],[1.48,.6,.08],[1.36,-.11,.28],[1.23,-.91,.4],[1.31,-1.45,.38],[1.65,-2.56,.1]],nm=[[-1.044,.114,.73],[-.68,-.2,.75],[-.26,-.52,.67],[.21,-.78,.59],[.7,-.91,.51],[1.23,-.91,.4]],im=[[-.89,.28,.65],[-.52,.28,.68],[-.08,.24,.66],[.38,.12,.54],[.76,-.04,.39],[.98,-.22,-.25]],Zn=[nm,im],rr=[.29,.66,.81],sr=.48,Bs=[[-.53,.42,.86],[-.33,.73,.75],[-.26,1.14,.64],[-.22,1.47,.59],[-.31,1.82,.58],[-.52,2.06,.5]],Ac=[[-.35,.66,.46],[-.05,1.45,.39],[.61,-.14,.32]],rh=[[-.45,-.24,1.62],[1.49,-1.46,1.96]],Xr=[];function Jn(i,e,t,n,r,s,a={}){Xr.push({phase:i,tool:e,title:t,hint:n,path:r,seconds:s,side:e==="grasp"||e==="suction"?0:1,...a})}Jn(0,"grasp","\u5939\u4F4F\u80C6\u56CA\u5E95\u5E76\u5411\u4E0A\u63D0\u8D77","\u6309\u4F4F\u5149\u5708\u5904\uFF0C\u6CBF\u865A\u7EBF\u5411\u4E0A\u62D6\u52A8\u3002",[[-.48,.4,1.53],[-.62,1.13,1.56],[-.9,1.98,1.39]],2.4,{kind:"lift"});Jn(0,"grasp","\u5411\u5DE6\u7275\u5F15\u80C6\u56CA\u9888","\u5939\u4F4F\u4E0B\u65B9\u6807\u8BB0\uFF0C\u5411\u5DE6\u4E0B\u65B9\u7275\u62C9\u3002",[[-.37,.29,1.04],[-.78,.16,1.06],[-1.15,.14,1.04]],1.9,{kind:"pull"});Jn(1,"hook","\u6253\u5F00\u8986\u76D6\u5C42","\u6309\u4F4F\u7535\u94A9\uFF0C\u6CBF\u6807\u8BB0\u8FDE\u7EED\u626B\u8FC7\u8986\u76D6\u5C42\u3002",[[-.77,-.16,1.06],[-.29,-.17,1.05],[.17,-.28,.98],[.62,-.46,.82],[.92,-.6,.72]],3,{kind:"open"});for(let[i,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())Jn(1,"probe","\u8FA8\u8BA4"+e,"\u7528\u63A2\u9488\u70B9\u9009"+e+"\u3002\u9700\u8981\u63D0\u793A\u65F6\u53EF\u5F00\u542F\u6807\u6CE8\u3002",[xt(Zn[i],.5)],1.2,{kind:"identify",branch:i});for(let[i,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())for(let[t,n]of rr.entries())Jn(2,"clip","\u5939\u95ED"+e+" \xB7 "+(t+1)+"/3","\u5BF9\u51C6\u6807\u8BB0\u5408\u62E2\u65BD\u5939\u94B3\uFF0C\u6BCF\u6B21\u5939\u95ED\u540E\u677E\u5F00\u3002",[xt(Zn[i],n)],.79,{kind:"clip",branch:i,slot:t});for(let[i,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())Jn(2,"scissors","\u79BB\u65AD"+e,"\u5728\u4E24\u4FA7\u91D1\u5C5E\u5939\u4E4B\u95F4\u5408\u62E2\u526A\u5200\u3002",[xt(Zn[i],sr)],1.1,{kind:"cut",branch:i});Jn(3,"hook","\u5206\u79BB\u809D\u5E8A","\u6309\u4F4F\u7535\u94A9\uFF0C\u987A\u7740\u9644\u7740\u9762\u7684\u6807\u8BB0\u5411\u4E0A\u79FB\u52A8\u3002",Bs,3.6,{kind:"release"});Jn(4,"bag","\u5C55\u5F00\u53D6\u7269\u888B","\u4ECE\u4E0B\u65B9\u6258\u8D77\u6807\u672C\uFF0C\u5411\u4E0A\u62D6\u52A8\u4EE5\u6536\u62E2\u888B\u53E3\u3002",[[-1.31,-.83,1.14],[-1.34,.23,1.38],[-1.44,1.27,1.45],[-1.54,1.93,1.3]],2.2,{kind:"bag"});Ac.forEach((i,e)=>Jn(5,"suction","\u6E05\u7406\u672F\u91CE \xB7 "+(e+1)+"/3","\u5C06\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\uFF0C\u6309\u4F4F\u76F4\u5230\u5149\u5708\u586B\u6EE1\u3002",[i],.94,{kind:"clean",hold:.35,slot:e}));Jn(6,"bag","\u53D6\u51FA\u6807\u672C","\u6309\u4F4F\u888B\u53E3\u7684\u7275\u5F15\u7EBF\uFF0C\u5411\u53F3\u4E0A\u65B9\u62D6\u51FA\u3002",[[-1.43,2.96,1.6],[-.5,2.73,1.8],[.55,2.88,1.95],[1.7,3.38,2.1]],2.6,{kind:"extract"});var rm=i=>Xr.findIndex(e=>e.phase===i);function gi(i,e){let t=1/0,n=0;for(let r=1;r<e.length;r++){let s=e[r-1],a=e[r],o=a.map((u,d)=>u-s[d]),l=ye(o.reduce((u,d,h)=>u+d*(i[h]-s[h]),0)/(o.reduce((u,d)=>u+d*d,0)||1)),c=ut(i,wt(s,a,l));c<t&&(t=c,n=(r-1+l)/(e.length-1))}return{distance:t,t:n}}var qr=class{constructor(){this.reset()}reset(e=0){this.index=rm(e),this.fraction=0,this.held=!1,this.errors=0,this.risks=0,this.elapsed=0,this.travel=[0,0],this.shift=[0,0,0],this.traction=!1,this.start=e,this.events=[],this.demoSteps=0,this.started=!1}get done(){return this.index===Xr.length}get step(){return Xr[Math.min(this.index,Xr.length-1)]}get canSupport(){return this.index>1&&this.step.phase<=3&&!this.done}get supportPoint(){let e=this.progress("release");return[-1.15-.78*e,.14-.14*e,1.04+.55*e]}gripSupport(e){return this.traction=this.canSupport&&ut(e,this.supportPoint)<.45,this.traction}tension(e,t){this.canSupport||(this.traction=!1);let n=this.supportPoint,r=ut(e,n);r>1.05&&(this.traction=!1);let s=this.traction?Math.min(.72,.4/Math.max(.01,r)):0,a=1-Math.exp(-t*(s?23:12));for(let o=0;o<3;o++){let l=(e[o]-n[o])*s;this.shift[o]+=(l-this.shift[o])*a,Math.abs(this.shift[o])<1e-4&&(this.shift[o]=0)}}branch(e){let t=this.progress("lift"),n=this.progress("pull"),r=1.29-.51*t-.78*n;return Zn[e].map((s,a)=>{let o=(1-a/(Zn[e].length-1))**1.66;return[s[0]+(this.shift[0]+r)*o,s[1]+(this.shift[1]-.61*(1-t)-.24*(1-n))*o,s[2]+(this.shift[2]-.6*(1-t)-.16*(1-n))*o]})}get path(){let{path:e,kind:t}=this.step;return t!=="open"?e:e.map((n,r)=>{let s=(1-r/(e.length-1))**1.65;return n.map((a,o)=>a+this.shift[o]*s)})}get target(){let{branch:e,kind:t,slot:n}=this.step,r=this.path;return e!==void 0?xt(this.branch(e),t==="clip"?rr[n]:t==="cut"?sr:.5):r.length>1?xt(r,this.fraction):r[0]}progress(e,t,n){let r=Xr.findIndex(s=>s.kind===e&&(t==null||s.branch===t)&&(n==null||s.slot===n));return this.index>r?1:this.index<r?0:this.fraction}fail(e,t=!1){return this.errors++,t&&this.risks++,this.events.push({title:e,time:this.elapsed,error:!0}),{message:e,risk:t}}press(e,t,n,r=!1){if(this.done||this.held)return{};this.started=!0;let s=this.step;if(["clip","cut","identify","open"].includes(s.kind)&&gi(e.slice(0,2),Os.map(a=>a.slice(0,2))).distance<.245&&e[2]<1.27)return this.fail("\u9760\u8FD1\u4E3B\u80C6\u7BA1\uFF0C\u5DF2\u963B\u6B62\u64CD\u4F5C",!0);if(t!==s.side||n!==s.tool)return this.fail("\u8BF7\u9009\u62E9"+(s.side?"\u53F3":"\u5DE6")+"\u4FA7"+Ns[s.tool]);if(s.kind==="identify"){let a=gi(e,this.branch(s.branch)),o=gi(e,this.branch(1-s.branch));if(o.distance<a.distance&&o.distance<.29)return this.fail("\u8FD9\u662F"+(s.branch?"\u80C6\u56CA\u7BA1":"\u80C6\u56CA\u52A8\u8109")+"\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21");if(a.distance>(r?.34:.24))return this.fail("\u8BF7\u70B9\u9009\u4E00\u6761\u8FDE\u63A5\u80C6\u56CA\u7684\u7ED3\u6784")}else if(ut(e,this.target)>(r?.36:.265))return this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u6807\u8BB0\u5904");return s.path.length===1&&!s.hold?this.advance():(this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};let n=this.step;if(n.hold)ut(e,this.target)<.39&&(this.fraction=ye(this.fraction+t/n.hold));else{let r=this.path,s=gi(e,r);s.distance<.46&&(this.fraction=Math.max(this.fraction,s.t)),ut(e,r.at(-1))<.16&&(this.fraction=1)}return this.fraction>=.995?this.advance():{}}up(){this.held=!1}advance(e=!1){return this.events.push({title:this.step.title,time:this.elapsed,demo:e}),e&&this.demoSteps++,this.index++,this.held=!1,this.fraction=0,{advanced:!0}}};var{sin:sh,cos:ah,exp:Ec}=Math,Ot=i=>(i=ye(i),i*i*(3-2*i));function Cc(i){return i-=Math.floor(i),Ot(i/.18)*(1-Ot((i-.26)/.245))+.052*Ot((i-.77)/.13)*(1-Ot((i-.9)/.1))}function oh(i,e,t,n,r=e){let[s,a,o]=i,l=s-t[0],c=a-t[1],u=ye(.48-a*.24),d=ye((2.68-a)*.61),h=n*Ec(-1.62*(l*l+c*c)),f=d*(1-.959*h),g=f*(r+(e-r)*u),x=(.205*u-.084)*f*r,m=s-.14+.34*a,p=o+.14,v=1-.089*g,S=n*Ec(-47*(Math.abs(l)-.46)**2-6*c*c);return[s+v*(m*ah(x)+p*sh(x))-m+g*.047,a+g*(.115-.079*a-.025*m)+.034*f*(r-e),o+v*(p*ah(x)-m*sh(x))-p+g*(.228-.038*a)-.074*S]}var lh=`
uniform float pulse,late,stability;
uniform vec2 anchor;
vec3 contract(vec3 p){
  vec2 d=p.xy-anchor;
  float apex=clamp(.48-p.y*.24,0.,1.);
  float k=clamp((2.68-p.y)*.61,0.,1.)*(1.-.959*stability*exp(-1.62*dot(d,d)));
  float s=k*mix(late,pulse,apex), angle=(.205*apex-.084)*k*late;
  vec2 q=vec2(p.x-.14+.34*p.y,p.z+.14);
  float dx=abs(d.x)-.46;
  float pad=stability*exp(-47.*dx*dx-6.*d.y*d.y);
  vec2 offset=(1.-.089*s)*mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q-q;
  return p+vec3(offset.x+s*.047,s*(.115-.079*p.y-.025*q.x)+.034*k*(late-pulse),offset.y+s*(.228-.038*p.y)-.074*pad);
}`,ch=`
  vec3 n=normalize(norm)*mat3(viewMatrix);
  vec3 a=normalize(cross(n,abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0)));
  vec3 b=cross(n,a), warped=contract(pos);
  norm=mat3(viewMatrix)*normalize(cross(contract(pos+a*.007)-warped,contract(pos+b*.007)-warped));
  pos=warped;
`;function fh(i){if(i.stopped)return 0;let e=(t,n)=>Ec(-(((i.cycle-t)/n)**2));return i.id==="coronary"?.15+.71*e(.535,.154)+.22*(1-i.beat):i.id==="mitral"?i.opening*(.08+.94*e(.54,.116)+.41*e(.888,.068))-.65*(1-i.correction)*i.beat*(1-i.opening):(.29+.36*e(.36,.2)+.19*e(.81,.12))*(1-Ot(i.progress("unroll")))}var{sin:Tt,cos:Jt,exp:ar,PI:ks}=Math,rn=[.68,2.18,3.9,5.36],Nn=(i,e=1)=>[.17+e*(.98*Jt(i)-.16*Tt(i)),.03+e*(.79*Tt(i)+.107*Jt(i)),.45+.042*Tt(3*i)],uh=i=>Ot((i-.53)/.47);function Ka(i,e){return i.index>2+e?.8:i.index<2+e?0:i.loads.force}function Rc(i){let e=i.progress("unroll"),t=1-e,n=xt(i.steps[1].path,e),r=rn.map((h,f)=>Ka(i,f)),s=Math.hypot(...i.shift),a=.11*i.recoil+.019*i.drift,o=i.sewing?rn[i.index-2]:0,{contact:l,force:c,shear:u}=i.loads,d=i.sewing&&i.stitchStage===0;return(h,f)=>{let g=.029*Tt(3*h+.53)+.016*Tt(5*h-1.4)+.007*Jt(12*h),x=Nn(h,f*(1.22+g*f*f)),m=x[0]-.17,p=x[1]-.03,v=0,S=0,M=0;for(let L=0;L<4;L++){if(!r[L])continue;let D=h-rn[L],U=r[L]*ar(32*(Jt(D)-1)-11*(f-.94)**2)*f;v+=U,S+=U*.027*Jt(35*D-4*f),M+=U*.062}let w=h-o,T=i.sewing?ar(48*(Jt(w)-1)-35*(f-.864)**2)*f:0,A=T*(.071*c-.032*l),_=T*((d?.169:.071)*c-.082*l+.048*c*Jt(49*w-8*f)+.086*l*Tt(21*w)),y=ar(-((m+.77)**2+p*p)*3.45)*ye(1-v),I=t*(.19*Jt(m*11+1.6*p)+.08*Tt(7*m))+e*(.018*Tt(5*h+2*f)+.009*Jt(19*h+5*f+Tt(8*h)))*f*f,C=.037*T*(c+l)*Jt(42*w+7*f+Tt(9*w));return[n[0]+m*(.19+.81*e+M+A)+i.shift[0]*y-u*T*p,n[1]+p*(.63+.37*e+M+A)+i.shift[1]*y+u*T*m,n[2]+.08+I+C+_+(i.sewing?i.sheet.sample(h,f):0)+.027*Tt(4*m+9*p)+a*(1-f*f)-.135*f*f-.069*v+S+.043*Tt(9*h)*f**4*(1-v)+(i.shift[2]+s*(.17+.11*Tt(25*p+7*m)))*y]}}function Fi(i,e,t){let n=Nn(i,e),r=rn.reduce((u,d,h)=>u+Ka(t,h)*ar(26*(Jt(i-d)-1)),0),s=ar(-9*(e-1.18)**2),a=t.sewing?ar(50*(Jt(i-rn[t.index-2])-1)-59*(e-1.345)**2):0,{contact:o,force:l,shear:c}=t.loads;return n[2]+=a*(.148*l-.072*o+.04*l*Tt(33*i)+(t.sewing?.47*t.sheet.sample(i,.98):0)),n[0]-=a*c*Tt(i)+.089*r*s*Jt(i),n[1]-=.089*r*s*Tt(i)-a*c*Jt(i),n[2]+=s*(.042*t.recoil-.045*r+.016*t.drift*Tt(i*3)),n}function hh(i,e){let t=rn[e],n=Rc(i)(t,.855),r=Fi(t,1.39,i);r[2]+=.124;let s=[];for(let a=0;a<=6;a++){let o=a/6,l=wt(n,r,o);l[0]-=.055*Tt(ks*o)*Tt(t),l[1]+=.055*Tt(ks*o)*Jt(t),l[2]+=.052-.181*Tt(ks*o),s.push(l)}for(let a=1;a<=6;a++){let o=a/6;s.push([r[0]+.68*o*Jt(t)-.27*o*o*Tt(t),r[1]+.68*o*Tt(t)+.27*o*o*Jt(t),r[2]+.052+.62*o])}return s}var Yr=class{constructor(e=24){this.n=e}solve(e,t,n,r,s=!1){let a=this.n;(!this.p||s||ut(e,this.p[0])>.45||ut(t,this.p[a])>.55)&&(this.p=Array.from({length:a+1},(d,h)=>{let f=h/a,g=wt(e,t,f);return g[1]-=.56*n*Tt(ks*f),g[2]+=.46*n*Tt(ks*f),g}),this.old=this.p.map(d=>d.slice()));let{p:o,old:l}=this,c=(ut(e,t)+n)/a,u=Math.max(1,Math.ceil(r*90));for(let d=0;d<u;d++){let h=r/u;for(let f=1;f<a;f++)for(let g=0;g<3;g++){let x=o[f][g];o[f][g]+=(x-l[f][g])*ar(-7*h)+(g===1?-5.7:g===2?-1.6:0)*h*h,l[f][g]=x}o[0]=e.slice(),o[a]=t.slice();for(let f=0;f<14;f++)for(let g=0;g<a;g++){let x=f%2?a-1-g:g,m=o[x],p=o[x+1],v=Math.hypot(m[0]-p[0],m[1]-p[1],m[2]-p[2])||1e-7,S=(1-c/v)*(x===0||x===a-1?1:.5);for(let M=0;M<3;M++){let w=(p[M]-m[M])*S;x>0&&(m[M]+=w),x+1<a&&(p[M]-=w)}if(x>0){let M=.76-.23*ye(Math.hypot(m[0]-.17,m[1]-.03)-.76);m[2]=Math.max(m[2],Math.min(M,e[2]+x*c*.65,t[2]+(a-x)*c*.65))}}}return o}};var{sin:or,cos:mh,PI:zs,hypot:gh}=Math,dh=i=>i.slice(0,2),xh=[3.75,3.95,2.65];function xi(i){let e=Nn(rn[i],1.125);return e[2]=1.11,e}function ph(i,e){let[t,n,r]=xi(i),s=e*2*zs;return[t+.41*mh(s),n+.36*or(s),r+.092*or(s-.8)+.12*e]}function lr(i,e){let[t,n,r]=xi(i);return[t-.235-.65*e,n-.04-.1*e,r-.07+.08*e]}function _h(i){let e=i.index-2;if(i.stitchStage===0)return hh(i,e);if(i.stitchStage===1)return Array.from({length:41},(s,a)=>ph(e,a/40));let[t,n,r]=xi(e);return[ph(e,1),[t+.76,n+.05,r+.12],[t+1.11,n+.12,r+.16]]}function vh(i,e){let t=i.path.map(dh),n=dh(e),r=t.length-1;if(i.stitchStage===1){let[s,a]=xi(i.index-2),o=Math.atan2((n[1]-a)/.36,(n[0]-s)/.41),l=o-(i.orbitAngle??i.fraction*2*zs);i.orbitAngle=o;let c=Math.atan2(or(l),mh(l));if(c<=0||c>.86)return;let u=Math.max(0,Math.floor(i.fraction*r)-2),d=Math.min(r,Math.ceil(i.fraction*r)+6),h=gi(n,t.slice(u,d+1)),f=(u+h.t*(d-u))/r;h.distance<.182&&f-i.fraction<.14&&(i.fraction=Math.max(i.fraction,f)),i.fraction>.94&&ut(n,t[r])<.103&&(i.fraction=1)}else{let s=gi(n,t),a=i.stitchStage===2;if(s.distance<(a?.24:.265)&&s.t-i.fraction<.42){let o=Math.max(i.fraction,s.t);o>.78&&ut(n,t[r])<.103&&(o=1),a&&!i.assisted&&(o=Math.min(o,i.leftPull)),i.fraction=o}}}var Vs=class{force=0;velocity=0;contact=0;shear=0;pullX=0;pullY=0;lift=0;step(e,t,n,r){let s=e.fraction,a=e.stitchStage,o=e.sewing&&(e.held||e.playing),l=a===0?.53*Ot((s-.48)/.52):a===1?.21+.1*or(zs*s):.24+.76*Ot(s),c=xi(e.index-2),u=r?.pos||e.target,h=a===2&&o&&!e.needsLeft?ye((ut(n,u)-.73)/1.14):0,f=a===0?ye((ut(u,c)-.51)/.75):h,g=o&&!e.needsLeft?ye(.73*l+.27*f):0,x=u[0]-c[0],m=u[1]-c[1],p=g/Math.max(.35,gh(x,m)),v=r?.roll||0,S=1-Math.exp(-18*t);this.pullX+=(x*p-this.pullX)*S,this.pullY+=(m*p-this.pullY)*S,this.lift+=(g*ye((u[2]-.73)*1.6)-this.lift)*S;let M=o&&a===0?or(zs*ye(s*1.88)):0,w=Math.ceil(t*150);for(let T=0;T<w;T++){let A=t/w;this.velocity+=A*(350*(g-this.force)-25*this.velocity),this.force=ye(this.force+A*this.velocity,0,1.08),this.contact+=(M-this.contact)*(1-Math.exp(-26*A));let _=o?(a===1?or(s*zs*2)*.065:0)+.054*or(v)*(M+g):0;this.shear+=(_-this.shear)*(1-Math.exp(-15*A))}}};function yh(i,e,t){let r=xt(i,e),s=xt(i,Math.min(1,e+.0125)),a=s[0]-r[0],o=s[1]-r[1],l=gh(a,o);return l<1e-6?null:xt(i,e+Math.min(.05,t*.0125/l))}var Pc=[{left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",close:"Space",ccw:"KeyQ",cw:"KeyE",in:"KeyZ",out:"KeyX"},{left:"ArrowLeft",right:"ArrowRight",up:"ArrowUp",down:"ArrowDown",close:"Enter",ccw:"KeyJ",cw:"KeyL",in:"KeyU",out:"KeyI"}];function Mh({scope:i,c:e,arms:t,opts:n,setGoal:r,press:s,release:a,takeOver:o}){let l=new Set,c=g=>n.mode==="keyboard"||n.mode==="hybrid"&&g===0,u=new Map(Pc.flatMap((g,x)=>Object.values(g).map(m=>[m,x]))),d=(g,x)=>{let m=u.get(g);return m===void 0||!c(m)?!1:(x&&n.demo&&o(),x?l.add(g):l.delete(g),Pc[m].close===g&&(x?s(m):a(m)),!0)},h=(g,x)=>Number(l.has(g))-Number(l.has(x));function f(g,x){if(l.size)for(let[m,p]of Pc.entries()){if(!c(m))continue;let v=t[m],S=!l.has("ShiftLeft")&&!l.has("ShiftRight"),M=h(p.right,p.left),w=h(p.up,p.down),T=h(p.out,p.in),A=h(p.cw,p.ccw),_=S?1:.37;if(A&&(v.wrist=ye((v.wrist||0)+A*g*2.5*_,-2.8,2.8)),!M&&!w&&!T)continue;let y=Math.min(g,.045)*_,I=Math.hypot(M,w)||1;if(!m&&e.sewing&&e.stitchStage===2&&e.traction&&n.guide){let X=(e.supportPoint[0]-v.goal[0])/.65;r(0,lr(e.index-2,ye(X-M*y*2.5)),!0);continue}let L=x===m&&e.held&&!e.step.hold&&n.guide&&ut(v.goal,e.target)<.42&&e.path;if(L&&L.length>1&&!T&&(M||w)){let X=xt(L,Math.min(1,e.fraction+.0125)),[$,le]=i.screen(e.target),[ce,re]=i.screen(X),Ce=Math.hypot(ce-$,re-le);if(((ce-$)*M+(le-re)*w)/(Ce*I)>.45){let He=yh(L,e.fraction,y*(e.sewing?1.41:1.84));He&&r(m,He,!0)}continue}let[D,U]=i.screen(v.goal),N=i.rect(),k=N.height*.52*y/I;v.depth=ye(v.depth+T*1.4*y,-.67,.93);let z=(e.canSupport&&!m?e.supportPoint[2]:m===e.step.side?e.target[2]:1.1)+v.depth;r(m,i.world(ye(D+M*k,13,N.width-13),ye(U-w*k,13,N.height-13),z),!0)}}return{tick:f,owns:c,key:d,clear(){l.clear()},modifier(g,x){x?l.add(g):l.delete(g)}}}var{sin:$a,cos:Gs,exp:ja,PI:sm,floor:Ic}=Math,Dt=96,Ui=12,Qa=Dt*(Ui+1),eo=sm*2,to=class{h=new Float32Array(Qa);speed=new Float32Array(Qa);push=new Float32Array(Qa);pin=new Float32Array(Dt);constructor(e){this.sites=e,this.basis=e.map(t=>Array.from({length:Dt},(n,r)=>{let s=r*eo/Dt-t;return[ja(38*(Gs(s)-1)),$a(s),Gs(19*s)]}))}step(e,t,n,r,s){if(!r)return;let{h:a,speed:o,push:l,pin:c,basis:u}=this;for(let f=0;f<Dt;f++){let[g,x,m]=u[e][f],p=f*eo/Dt,v=0;for(let _=0;_<e;_++)v+=u[_][f][0];c[f]=ye(v);let S=t.pullX*Gs(p)+t.pullY*$a(p),M=t.pullY*Gs(p)-t.pullX*$a(p),w=t.force,T=(s===0?.22:.1)*S+.088*t.lift,A=.055*w*m+M*x*.42;for(let _=1;_<=Ui;_++){let y=_/Ui,I=1.18*y*Gs(p),C=.98*y*$a(p),L=ja(-9*((I+.77)**2+C*C)),D=g*ja(-20*(y-.9)**2)*(T+w*.062+A),U=g*t.contact*ja(-80*(y-.84)**2);l[f+_*Dt]=D-.124*U+L*(.31*n[2]-.24*n[0])-.056*c[f]*y**5}}let d=Math.ceil(r*135),h=r/d;for(let f=0;f<d;f++){for(let g=1;g<=Ui;g++)for(let x=0;x<Dt;x++){let m=x+g*Dt,p=a[m],v=a[x===0?m+Dt-1:m-1]+a[x===Dt-1?m-Dt+1:m+1]-2*p,S=a[m-Dt]+(g===Ui?p:a[m+Dt])-2*p,M=g>=Ui-2?c[x]:0,w=525*v+342*S+191*(l[m]-p)-550*M*p;o[m]+=(w-18.5*o[m])*h}for(let g=Dt;g<Qa;g++)a[g]=ye(a[g]+o[g]*h,-.18,.21)}}sample(e,t){let n=Dt*(e/eo-Ic(e/eo)),r=ye(t)*Ui,s=Ic(n),a=Math.min(Ui-1,Ic(r)),o=a*Dt+s,l=s===Dt-1?o-Dt+1:o+1,c=n-s,u=r-a,{h:d}=this;return(d[o]*(1-c)+d[l]*c)*(1-u)+(d[o+Dt]*(1-c)+d[l+Dt]*c)*u}};var{sin:Kt,cos:fr,PI:cr,exp:Zr,sqrt:am}=Math,Dc={coronary:{name:"\u640F\u52A8\u5FC3\u810F \xB7 \u51A0\u8109",phases:["\u5FC3\u8868\u5B9A\u4F4D","\u5C40\u90E8\u7A33\u5B9A","\u6CBF\u51A0\u8109\u8FFD\u8E2A"],views:[[0,.41,10.74],[.18,-.13,7.2],[.26,-.26,6.74]],rest:[[-2.86,.16,1.55],[1.68,-.68,1.65]],left:"stabilizer",right:"probe"},mitral:{name:"\u4E8C\u5C16\u74E3 \xB7 \u8171\u7D22",phases:["\u89C2\u5BDF\u74E3\u53F6","\u7275\u5F15\u540E\u53F6","\u89C2\u5BDF\u5BF9\u5408"],views:[[0,0,8.6],[0,-.32,7],[0,0,8.24]],rest:[[-1.59,-.54,1.2],[1.7,.48,1.2]],left:"grasp",right:"probe"},septum:{name:"\u623F\u95F4\u9694 \xB7 \u8865\u7247",phases:["\u8FA8\u8BA4\u7F3A\u635F","\u5C55\u5F00\u8865\u7247","\u56FA\u5B9A\u8FB9\u7F18"],views:[[0,0,8.12],[0,0,7.78],[.16,.04,7.09]],rest:[[-1.65,-.56,1.3],[1.64,.53,1.3]],left:"grasp",right:"probe"}},On=i=>-.1+.14*Kt(4.7*i)+.036*Kt(14*i)+.013*Kt(32*i);function ur(i,e){let t=Kt(cr*i)**.54*(1.16+.92*i),n=.96-1.57*i+.09*Kt(cr*i),r=-2.34+4.04*i,s=1+.042*fr(3*e-3*i)+.027*Kt(6*e+4*i)+.011*fr(15*e+8*i),a=.086*Zr(-(Kt((e-On(i))*.5)**2)*178),o=t*(s-a);return[n+o*Kt(e),r+.28*o*Kt(e),-.14+.76*o*fr(e)]}function Jr(i){let e=ur(i,On(i));return e[2]+=.112,e}var no=Jr(.545),Lc=[no[0]-.47,no[1],no[2]+.11],Sh=[[-1.3,-.35,.95],[-.78,-.32,.98],[-.3,-.16,.97],[.16,.04,.76]];function hn(i,e,t,n){let{opening:r,correction:s,tractionAmount:a,shift:o,drift:l=0}=n,c=2*i-1,u=am(Math.max(0,1-c*c)),d=Zr(-c*c*10),h=t<0?.088*fr(3*cr*c)*u:0,f=t>0?1.04*u-.04:-1.24*u-.04+h,g=(1-s)*d*(1-r),m=-.018-.23*u+.119*Kt(4*c)+.034*Kt(11*c+.4)+t*(.65*r+.16*g)*u+(t<0?h*.91*r:0)-.022*t*u*(1-r),p=(t<0?Zr(-((c+.15)**2)*12):0)*e*e,v=u*l*(.15*t*Kt(cr*e)+.067*fr(7*c+t)*e),S=.075*p*Math.hypot(...o)*fr(30*c+4*e);return[1.73*c+.083*u*Kt(cr*e)*Kt(3*c)+p*o[0],f+(m-f)*e+p*(a*.454+o[1]),.54+v+S+.15*fr(cr*c)*u+.09*Kt(cr*e)*u+e*u*(.24-.93*r)+.041*Kt(16*c+3*e+Kt(6*c))*u*(.25+e)+(t<0?.48*g*e*e:0)+p*(a*.307+o[2])]}var _n=(i,e,t,n,r,s,a,o,l=0)=>({phase:i,kind:e,tool:t,side:n,title:r,hint:s,path:a,seconds:o,hold:l});function om(i){return i==="coronary"?[_n(0,"apex","probe",1,"\u8DDF\u968F\u5FC3\u5C16","\u53F3\u4FA7\u63A2\u9488\u70B9\u9009\u5FC3\u5C16\uFF0C\u89C2\u5BDF\u5B83\u968F\u5FC3\u640F\u79FB\u52A8\u3002",[ur(.055,.18)],2.1),_n(0,"lad","probe",1,"\u8FA8\u8BA4\u524D\u964D\u652F","\u627E\u5230\u524D\u5BA4\u95F4\u6C9F\u5185\u7684\u7EA2\u8272\u8840\u7BA1\uFF0C\u70B9\u9009\u5149\u5708\u3002",[Jr(.71)],2.25),_n(1,"fix","stabilizer",0,"\u653E\u7F6E\u7A33\u5B9A\u5668","\u5DE6\u624B\u5728\u6807\u8BB0\u5904\u6309\u4F4F\uFF0C\u89C2\u5BDF\u5C40\u90E8\u640F\u52A8\u51CF\u5F31\u3002",[Lc],2.8,.68),_n(2,"trace","probe",1,"\u6CBF\u524D\u964D\u652F\u79FB\u52A8","\u53F3\u624B\u6309\u4F4F\u5E76\u6CBF\u8840\u7BA1\u62D6\u52A8\u3002\u5DE6\u624B\u53EF\u5FAE\u8C03\u652F\u6491\u4F4D\u7F6E\u3002",Array.from({length:12},(e,t)=>Jr(.72-t*.036)),4.4),_n(2,"free","stabilizer",0,"\u79FB\u5F00\u7A33\u5B9A\u5668","\u5DE6\u624B\u4ECE\u5149\u5708\u5411\u5DE6\u62D6\u52A8\uFF0C\u89C2\u5BDF\u5FC3\u8868\u6062\u590D\u640F\u52A8\u3002",[Lc,[-1.1,.17,1.5],[-1.89,.41,1.78]],2.85)]:i==="mitral"?[_n(0,"anterior","probe",1,"\u8FA8\u8BA4\u524D\u53F6 A2","\u4ECE\u5DE6\u623F\u4FA7\u89C2\u5BDF\u74E3\u53F6\u5F00\u5408\uFF0C\u70B9\u9009\u524D\u53F6\u4E2D\u6BB5\u3002",[[0,.7,.62]],2.8),_n(0,"prolapse","probe",1,"\u89C2\u5BDF\u540E\u53F6 P2","\u70B9\u9009\u540E\u53F6\u4E2D\u6BB5\uFF0C\u89C2\u5BDF\u6536\u7F29\u65F6\u7684\u9686\u8D77\u3002",[[0,-.71,.71]],2.6),_n(1,"liftP2","grasp",0,"\u63D0\u8D77\u540E\u53F6\u8FB9\u7F18","\u6A21\u578B\u6682\u65F6\u505C\u640F\u3002\u5DE6\u624B\u6CBF\u6807\u8BB0\u5411\u4E0A\u7275\u5F15\u3002",[[-.27,-.72,.75],[-.27,-.46,.95],[-.28,-.22,1.11]],3.2),_n(1,"chord","needle",1,"\u8FDE\u63A5\u6A21\u62DF\u8171\u7D22","\u53F3\u624B\u5728\u6807\u8BB0\u5904\u6309\u4F4F\u3002\u5DE6\u624B\u53EF\u5FAE\u8C03\u540E\u53F6\u4F4D\u7F6E\u3002",[[.22,-.39,.94]],2.9,.65),_n(2,"review","probe",1,"\u590D\u770B\u74E3\u53F6\u5BF9\u5408","\u5FC3\u640F\u6062\u590D\u3002\u6309\u4F4F\u524D\u53F6\u6807\u8BB0\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F\u3002",[[0,.6,.7]],3.5,.95)]:[_n(0,"rim","probe",1,"\u8FA8\u8BA4\u7F3A\u635F\u8FB9\u7F18","\u4ECE\u53F3\u623F\u4FA7\u89C2\u5BDF\uFF0C\u70B9\u9009\u7F3A\u635F\u7684\u4E0A\u7F18\u3002",[Nn(1.66)],2.15),_n(1,"unroll","grasp",0,"\u5411\u53F3\u5C55\u5F00\u8865\u7247","\u5DE6\u624B\u4ECE\u6298\u53E0\u8FB9\u7F18\u5411\u53F3\u62D6\u52A8\uFF0C\u8986\u76D6\u4E2D\u592E\u7F3A\u635F\u3002",Sh,3.8),...rn.map((e,t)=>_n(2,"stitch"+t,"needle",1,"\u56FA\u5B9A\u8865\u7247 \xB7 "+(t+1)+"/4","\u5DE6\u624B\u7275\u5F15\u8865\u7247\uFF0C\u53F3\u624B\u634F\u5408\u6216\u6309\u4F4F\u9F20\u6807\uFF0C\u6CBF\u5F27\u7EBF\u5411\u5916\u62D6\u81F3\u7BAD\u5934\u3002",Array.from({length:13},(n,r)=>Nn(e,.995+r*.08)),3.75))]}var io=class extends qr{constructor(e){super(),this.id=e,this.topic=Dc[e],this.steps=om(e),this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(e=0){super.reset(),this.id&&(this.start=e,this.index=this.steps.findIndex(t=>t.phase===e),this.stitchStage=0,this.leftPull=0,this.playing=!1,this.loads=new Vs,this.id==="septum"&&(this.sheet=new to(rn)),this.cycle=.54,this.compare=!1,this.beat=0,this.late=0,this.flow=0,this.transport=0,this.eddy=0,this.drift=0,this.recoil=0,this.velocity=0,this.shift=[0,0,0],this.stable=this.progress("fix"),this.opening=this.id==="mitral"&&e===1?.42:1)}get done(){return this.index>=this.steps.length}get step(){return this.steps[Math.min(this.index,this.steps.length-1)]}progress(e){let t=this.steps.findIndex(n=>n.kind===e);return t<0||t>this.index?0:t<this.index?1:this.sewing?[.5*this.fraction,.5+.3*this.fraction,.8+.2*this.fraction][this.stitchStage]:this.fraction}get anchor(){return no.map((e,t)=>e+this.shift[t])}get stopped(){return this.id==="mitral"&&this.step.phase===1}get correction(){return this.compare&&this.step.kind==="review"?0:this.progress("chord")}get tractionAmount(){return this.stopped?this.progress("liftP2")*(1-this.correction):0}get canSupport(){return!this.done&&(this.step.kind==="trace"||this.step.kind==="chord"||this.step.kind.startsWith("stitch"))}get sewing(){return this.id==="septum"&&this.step.phase===2&&!this.done}get supportTool(){return this.topic.left}get supportPoint(){return this.id==="coronary"?Lc:this.id==="mitral"?hn(.414,.94,-1,this).map((t,n)=>t-this.shift[n]*.64):this.sewing&&this.stitchStage?lr(this.index-2,0):[-.6,-.02,.8]}tension(e,t,n){this.sewing&&this.stitchStage?(ut(e,this.supportPoint)>1.25&&(this.traction=!1),this.leftPull=this.traction?ye((this.supportPoint[0]-e[0])/.54):0,this.shift=this.shift.map(r=>r*Zr(-t*15))):super.tension(e,t),this.sewing&&(this.loads.step(this,t,e,n),this.sheet.step(this.index-2,this.loads,this.shift,t,this.stitchStage))}get needsLeft(){return this.sewing&&this.stitchStage>0&&!this.assisted&&!this.traction}nextStage(){return this.traction=!1,this.leftPull=0,this.held=!1,this.fraction=0,this.stitchStage++,this.stitchStage===3?(this.stitchStage=0,this.loads=new Vs,this.advance(this.playing)):{transition:!0}}stepTime(e){this.sewing&&this.stitchStage===2&&!this.playing&&(!this.held||this.needsLeft)&&(this.fraction*=Zr(-e*4.2),this.fraction<.01&&(this.fraction=0)),this.stopped||(this.cycle=(this.cycle+this.bpm*e*this.speed/60)%1),this.beat=this.stopped?0:Cc(this.cycle),this.late=this.stopped?0:Cc(this.cycle-.047),this.drift=this.beat-this.late,this.flow=fh(this),this.transport+=e*this.speed*(this.bpm/72)*this.flow,this.stopped||(this.eddy+=e*this.speed*(.13+Math.abs(this.flow)));let t=Math.ceil(e*120);for(let n=0;n<t;n++)this.velocity+=(470*(this.beat-this.recoil)-36*this.velocity)*e/t,this.recoil+=this.velocity*e/t;this.opening+=((this.stopped?.42:1-Ot(this.beat*1.62))-this.opening)*(1-Zr(-e*46)),this.stable=this.progress("fix")*(1-this.progress("free"))}pose(e){return oh(e,this.beat,this.anchor,this.stable,this.late)}get path(){let{kind:e,path:t}=this.step;if(["lad","apex","trace"].includes(e))return t.map(n=>this.pose(n));if(e==="anterior"||e==="review")return[hn(.5,.31,1,this)];if(e==="prolapse")return[hn(.5,.63,-1,this)];if(e==="liftP2"){let n=hn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:0,shift:[0,0,0]}),r=hn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:1,shift:[0,0,0]});return[n,[n[0],(n[1]+r[1])*.5,(n[2]+r[2])*.5],r]}return e==="rim"?[Fi(1.66,1.03,this)]:this.sewing?_h(this):e==="chord"?[hn(.56,.9,-1,this)]:t}get target(){let e=this.path;return e.length===1?e[0]:xt(e,this.fraction)}press(e,t,n,r=!1){return this.done||this.held?{}:(this.started=!0,this.needsLeft?{message:"\u5148\u7528\u5DE6\u94B3\u5939\u4F4F L \u5904\u7684\u77ED\u7EBF\u5C3E\uFF0C\u518D\u5408\u62E2\u53F3\u94B3"}:t!==this.step.side||n!==this.step.tool?this.fail("\u8BF7\u5207\u6362\u5230\u63A8\u8350\u5668\u68B0\uFF0C\u6309 F \u53EF\u5BF9\u51C6\u76EE\u6807"):ut(e,this.target)>(r?.39:.3)?this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u5149\u5708\u5185"):this.step.path.length===1&&!this.step.hold?this.advance():(this.orbitAngle=void 0,this.held=!0,{holding:!0}))}move(e,t){if(!this.held||this.done)return{};if(this.sewing)return this.needsLeft?{}:(vh(this,e),this.fraction>=.995?this.nextStage():{});if(this.step.hold)ut(e,this.target)<.48&&(this.fraction=ye(this.fraction+t/this.step.hold));else{let n=this.path,r=gi(e,n);r.distance<.51&&r.t-this.fraction<.54&&(this.fraction=Math.max(this.fraction,r.t)),this.fraction>.62&&ut(e,n.at(-1))<.13&&(this.fraction=1)}return this.fraction>=.995?this.advance():{}}get tags(){return this.id==="coronary"?[["\u5DE6\u524D\u964D\u652F",this.pose(Jr(.57)),123,35],["\u5FC3\u5C16",this.pose(ur(.057,.12)),94,4],["\u4E3B\u52A8\u8109",this.pose([-.33,1.99,.08]),-103,-20],["\u53F3\u5FC3\u5BA4",this.pose(ur(.59,-.7)),-93,54]]:this.id==="mitral"?[["\u524D\u53F6 A2",hn(.5,.32,1,this),98,-49],["\u540E\u53F6 P2",hn(.5,.42,-1,this),-95,44],["\u74E3\u73AF",[1.68,.34,.48],82,-36]]:this.sewing?[]:[["\u623F\u95F4\u9694",[-1.5,1,.38],-84,-40],["\u7F3A\u635F\u8FB9\u7F18",Nn(.8,1.17),85,-54],[this.index>=2?"\u8865\u7247":"\u6298\u53E0\u8865\u7247",this.index>=2?[.02,-.44,.69]:xt(Sh,this.progress("unroll")),-84,57]]}};var qh=0,xf=1,Yh=2;var wa=1,Zh=2,gs=3,wi=0,ln=1,cn=2,si=0,_r=1,_f=2,vf=3,yf=4,Jh=5;var Hi=100,Kh=101,$h=102,jh=103,Qh=104,ed=200,td=201,nd=202,id=203,Po=204,Io=205,rd=206,sd=207,ad=208,od=209,ld=210,cd=211,fd=212,ud=213,hd=214,Lo=0,Do=1,Fo=2,vr=3,Uo=4,No=5,Oo=6,Bo=7,Mf=0,dd=1,pd=2,Hn=0,Sf=1,bf=2,wf=3,Tf=4,Af=5,Ef=6,Cf=7;var Rf=300,Ji=301,Lr=302,dl=303,pl=304,Ta=306,yr=1e3,jn=1001,ko=1002,qt=1003,md=1004;var Aa=1005;var Bt=1006,ml=1007;var ai=1008;var wn=1009,Pf=1010,If=1011,xs=1012,gl=1013,Tn=1014,Ln=1015,oi=1016,xl=1017,_l=1018,_s=1020,Lf=35902,Df=35899,Ff=1021,Uf=1022,gn=1023,Qn=1026,Ki=1027,vl=1028,yl=1029,Dr=1030,Ml=1031;var Sl=1033,Ea=33776,Ca=33777,Ra=33778,Pa=33779,bl=35840,wl=35841,Tl=35842,Al=35843,El=36196,Cl=37492,Rl=37496,Pl=37488,Il=37489,Ll=37490,Dl=37491,Fl=37808,Ul=37809,Nl=37810,Ol=37811,Bl=37812,kl=37813,zl=37814,Vl=37815,Gl=37816,Hl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,Jl=36494,Kl=36495,$l=36283,jl=36284,Ql=36285,ec=36286;var Qs=2300,zo=2301,Ro=2302,of=2303,lf=2400,cf=2401,ff=2402;var gd=3200;var xd=0,_d=1,Ei="",Mn="srgb",Mr="srgb-linear",ea="linear",ht="srgb";var gr=7680;var uf=519,vd=512,yd=513,Md=514,tc=515,Sd=516,bd=517,nc=518,wd=519,hf=35044;var Nf="300 es",Vn=2e3,ta=2001;function lm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){let i=na("canvas");return i.style.display="block",i}var bh={},fs=null;function Of(...i){let e="THREE."+i.shift();fs?fs("log",e,...i):console.log(e,...i)}function Ad(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Ad(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Ad(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ia(...i){let e=i.join(" ");e in bh||(bh[e]=!0,qe(...i))}function Ed(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Cd={[Lo]:Do,[Fo]:Oo,[Uo]:Bo,[vr]:No,[Do]:Lo,[Oo]:Fo,[Bo]:Uo,[No]:vr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,Vo=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function fm(i,e){return(i%e+e)%e}function Uc(i,e,t){return(1-t)*i+t*e}function Hs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(d!==x||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*x;m<0&&(h=-h,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+x*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),h=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new F,wh=new ei,je=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=r[0],m=r[3],p=r[6],v=r[1],S=r[4],M=r[7],w=r[2],T=r[5],A=r[8];return s[0]=a*x+o*v+l*w,s[3]=a*m+o*S+l*T,s[6]=a*p+o*M+l*A,s[1]=c*x+u*v+d*w,s[4]=c*m+u*S+d*T,s[7]=c*p+u*M+d*A,s[2]=h*x+f*v+g*w,s[5]=h*m+f*S+g*T,s[8]=h*p+f*M+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,g=t*d+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Oc.makeScale(e,t)),this}rotate(e){return this.premultiply(Oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new je,Th=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=bi(r.r),r.g=bi(r.g),r.b=bi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=cs(r.r),r.g=cs(r.g),r.b=cs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ei?ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ia("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ia("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var ot=um();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kr===void 0&&(Kr=na("canvas")),Kr.width=e.width,Kr.height=e.height;let r=Kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=bi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bc(r[a].image)):s.push(Bc(r[a]))}else s=Bc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var dm=0,kc=new F,sn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,r=jn,s=Bt,a=ai,o=gn,l=wn,c=i.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=vs(),this.name="",this.source=new us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yr:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yr:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Rf;sn.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(f+1)/2,w=(p+1)/2,T=(u+h)/4,A=(d+x)/4,_=(g+m)/4;return S>M&&S>w?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=T/n,s=A/n):M>w?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=T/r,s=_/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=A/s,r=_/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:n.depth},s=new sn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new us(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _t=class i{constructor(e,t,n,r,s,a,o,l,c,u,d,h,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,d,h,f,g,x,m)}set(e,t,n,r,s,a,o,l,c,u,d,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/$r.setFromMatrixColumn(e,0).length(),s=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pm,e,mm)}lookAt(e,t,n){let r=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ni.crossVectors(n,vn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ni.crossVectors(n,vn)),Ni.normalize(),ro.crossVectors(vn,Ni),r[0]=Ni.x,r[4]=ro.x,r[8]=vn.x,r[1]=Ni.y,r[5]=ro.y,r[9]=vn.y,r[2]=Ni.z,r[6]=ro.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],S=n[7],M=n[11],w=n[15],T=r[0],A=r[4],_=r[8],y=r[12],I=r[1],C=r[5],L=r[9],D=r[13],U=r[2],N=r[6],k=r[10],z=r[14],X=r[3],$=r[7],le=r[11],ce=r[15];return s[0]=a*T+o*I+l*U+c*X,s[4]=a*A+o*C+l*N+c*$,s[8]=a*_+o*L+l*k+c*le,s[12]=a*y+o*D+l*z+c*ce,s[1]=u*T+d*I+h*U+f*X,s[5]=u*A+d*C+h*N+f*$,s[9]=u*_+d*L+h*k+f*le,s[13]=u*y+d*D+h*z+f*ce,s[2]=g*T+x*I+m*U+p*X,s[6]=g*A+x*C+m*N+p*$,s[10]=g*_+x*L+m*k+p*le,s[14]=g*y+x*D+m*z+p*ce,s[3]=v*T+S*I+M*U+w*X,s[7]=v*A+S*C+M*N+w*$,s[11]=v*_+S*L+M*k+w*le,s[15]=v*y+S*D+M*z+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*f-c*h,S=o*f-c*d,M=o*h-l*d,w=a*f-c*u,T=a*h-l*u,A=a*d-o*u;return t*(x*v-m*S+p*M)-n*(g*v-m*w+p*T)+r*(g*S-x*w+p*A)-s*(g*M-x*T+m*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*o-n*a,S=t*l-r*a,M=t*c-s*a,w=n*l-r*o,T=n*c-s*o,A=r*c-s*l,_=u*x-d*g,y=u*m-h*g,I=u*p-f*g,C=d*m-h*x,L=d*p-f*x,D=h*p-f*m,U=v*D-S*L+M*C+w*I-T*y+A*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/U;return e[0]=(o*D-l*L+c*C)*N,e[1]=(r*L-n*D-s*C)*N,e[2]=(x*A-m*T+p*w)*N,e[3]=(h*T-d*A-f*w)*N,e[4]=(l*I-a*D-c*y)*N,e[5]=(t*D-r*I+s*y)*N,e[6]=(m*M-g*A-p*S)*N,e[7]=(u*A-h*M+f*S)*N,e[8]=(a*L-o*I+c*_)*N,e[9]=(n*I-t*L-s*_)*N,e[10]=(g*T-x*M+p*v)*N,e[11]=(d*M-u*T-f*v)*N,e[12]=(o*y-a*C-l*_)*N,e[13]=(t*C-n*y+r*_)*N,e[14]=(x*S-g*w-m*v)*N,e[15]=(u*w-d*S+h*v)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,g=s*d,x=a*u,m=a*d,p=o*d,v=l*c,S=l*u,M=l*d,w=n.x,T=n.y,A=n.z;return r[0]=(1-(x+p))*w,r[1]=(f+M)*w,r[2]=(g-S)*w,r[3]=0,r[4]=(f-M)*T,r[5]=(1-(h+p))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+S)*A,r[9]=(m-v)*A,r[10]=(1-(h+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=$r.set(r[0],r[1],r[2]).length(),o=$r.set(r[4],r[5],r[6]).length(),l=$r.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Vn,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===Vn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===ta)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Vn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===Vn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===ta)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$r=new F,Bn=new _t,pm=new F(0,0,0),mm=new F(1,1,1),Ni=new F,ro=new F,vn=new F,Eh=new _t,Ch=new ei,ti=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gm=0,Rh=new F,jr=new ei,_i=new _t,so=new F,Ws=new F,xm=new F,_m=new ei,Ph=new F(1,0,0),Ih=new F(0,1,0),Lh=new F(0,0,1),Dh={type:"added"},vm={type:"removed"},Qr={type:"childadded",child:null},zc={type:"childremoved",child:null},Yt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new ti,n=new ei,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new je}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ws,so,this.up):_i.lookAt(so,Ws,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),jr.setFromRotationMatrix(_i),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,_m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Yt.DEFAULT_UP=new F(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=fm(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Vc(a,s,e+1/3),this.g=Vc(a,s,e),this.b=Vc(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Mn){function n(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return ot.workingToColorSpace(en.copy(this),e),Math.round(rt(en.r*255,0,255))*65536+Math.round(rt(en.g*255,0,255))*256+Math.round(rt(en.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(en.copy(this),t);let n=en.r,r=en.g,s=en.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Mn){ot.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,r=en.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(ao);let n=Uc(Oi.h,ao.h,t),r=Uc(Oi.s,ao.s,t),s=Uc(Oi.l,ao.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new st;st.NAMES=Rd;var Sr=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new F,vi=new F,Gc=new F,yi=new F,es=new F,ts=new F,Fh=new F,Hc=new F,Wc=new F,Xc=new F,qc=new Et,Yc=new Et,Zc=new Et,Gi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kn.subVectors(e,t),r.cross(kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){kn.subVectors(r,t),vi.subVectors(n,t),Gc.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(vi),l=kn.dot(Gc),c=vi.dot(vi),u=vi.dot(Gc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(qc,s.x),a.addScaledVector(Yc,s.y),a.addScaledVector(Zc,s.z),a}static isFrontFacing(e,t,n,r){return kn.subVectors(n,t),vi.subVectors(e,t),kn.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),kn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;es.subVectors(r,n),ts.subVectors(s,n),Hc.subVectors(e,n);let l=es.dot(Hc),c=ts.dot(Hc);if(l<=0&&c<=0)return t.copy(n);Wc.subVectors(e,r);let u=es.dot(Wc),d=ts.dot(Wc);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(es,a);Xc.subVectors(e,s);let f=es.dot(Xc),g=ts.dot(Xc);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ts,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Fh.subVectors(s,r),o=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(Fh,o);let p=1/(m+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(s,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),lo.subVectors(this.max,Xs),ns.subVectors(e.a,Xs),is.subVectors(e.b,Xs),rs.subVectors(e.c,Xs),Bi.subVectors(is,ns),ki.subVectors(rs,is),hr.subVectors(ns,rs);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-hr.z,hr.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,hr.z,0,-hr.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-hr.y,hr.x,0];return!Jc(t,ns,is,rs,lo)||(t=[1,0,0,0,1,0,0,0,1],!Jc(t,ns,is,rs,lo))?!1:(co.crossVectors(Bi,ki),t=[co.x,co.y,co.z],Jc(t,ns,is,rs,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new F,new F,new F,new F,new F,new F,new F,new F],zn=new F,oo=new ni,ns=new F,is=new F,rs=new F,Bi=new F,ki=new F,hr=new F,Xs=new F,lo=new F,co=new F,dr=new F;function Jc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){dr.fromArray(i,s);let o=r.x*Math.abs(dr.x)+r.y*Math.abs(dr.y)+r.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),u=n.dot(dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ut=new F,fo=new Se,Mm=0,pn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hf,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),r=dn(r,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hf&&(e.usage=this.usage),e}};var aa=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sm=new ni,qs=new F,Kc=new F,Wi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(qs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Kc)),this.expandByPoint(qs.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bm=0,In=new _t,$c=new Yt,ss=new F,yn=new ni,Ys=new ni,Wt=new F,on=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lm(e)?oa:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(yn.min,Ys.min),yn.expandByPoint(Wt),Wt.addVectors(yn.max,Ys.max),yn.expandByPoint(Wt)):(yn.expandByPoint(Ys.min),yn.expandByPoint(Ys.max))}yn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wt.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(e,c),Wt.add(ss)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new F,l[_]=new F;let c=new F,u=new F,d=new F,h=new Se,f=new Se,g=new Se,x=new F,m=new F;function p(_,y,I){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),d.fromBufferAttribute(n,I),h.fromBufferAttribute(s,_),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,I),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),o[_].add(x),o[y].add(x),o[I].add(x),l[_].add(m),l[y].add(m),l[I].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,y=v.length;_<y;++_){let I=v[_],C=I.start,L=I.count;for(let D=C,U=C+L;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new F,M=new F,w=new F,T=new F;function A(_){w.fromBufferAttribute(r,_),T.copy(w);let y=o[_];S.copy(y),S.sub(w.multiplyScalar(w.dot(y))).normalize(),M.crossVectors(T,y);let C=M.dot(l[_])<0?-1:1;a.setXYZW(_,S.x,S.y,S.z,C)}for(let _=0,y=v.length;_<y;++_){let I=v[_],C=I.start,L=I.count;for(let D=C,U=C+L;D<U;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new pn(h,u,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wm=0,br=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=_r,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Io,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Po&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Si=new F,jc=new F,uo=new F,zi=new F,Qc=new F,ho=new F,ef=new F,Xo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){jc.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(jc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(uo),o=zi.dot(this.direction),l=-zi.dot(uo),c=zi.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(jc).addScaledVector(uo,h),f}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),r=Si.dot(Si)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,r,s){Qc.subVectors(t,e),ho.subVectors(n,e),ef.crossVectors(Qc,ho);let a=this.direction.dot(ef),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,e);let l=o*this.direction.dot(ho.crossVectors(zi,ho));if(l<0)return null;let c=o*this.direction.dot(Qc.cross(zi));if(c<0||l+c>a)return null;let u=-o*zi.dot(ef);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wr=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uh=new _t,pr=new Xo,po=new Wi,Nh=new F,mo=new F,go=new F,xo=new F,tf=new F,_o=new F,Oh=new F,vo=new F,bt=class extends Yt{constructor(e=new on,t=new wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(tf.fromBufferAttribute(d,e),a?_o.addScaledVector(tf,u):_o.addScaledVector(tf.sub(t),u))}t.add(_o)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),pr.copy(e.ray).recast(e.near),!(po.containsPoint(pr.origin)===!1&&(pr.intersectSphere(po,Nh)===null||pr.origin.distanceToSquared(Nh)>(e.far-e.near)**2))&&(Uh.copy(s).invert(),pr.copy(e.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=S;M<w;M+=3){let T=o.getX(M),A=o.getX(M+1),_=o.getX(M+2);r=yo(this,p,e,n,c,u,d,T,A,_),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);r=yo(this,a,e,n,c,u,d,v,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=S;M<w;M+=3){let T=M,A=M+1,_=M+2;r=yo(this,p,e,n,c,u,d,T,A,_),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,S=m+1,M=m+2;r=yo(this,a,e,n,c,u,d,v,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Tm(i,e,t,n,r,s,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===wi,o),l===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:i}}function yo(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,mo),i.getVertexPosition(l,go),i.getVertexPosition(c,xo);let u=Tm(i,e,t,n,mo,go,xo,Oh);if(u){let d=new F;Gi.getBarycoord(Oh,mo,go,xo,d),r&&(u.uv=Gi.getInterpolatedAttribute(r,o,l,c,d,new Se)),s&&(u.uv1=Gi.getInterpolatedAttribute(s,o,l,c,d,new Se)),a&&(u.normal=Gi.getInterpolatedAttribute(a,o,l,c,d,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};Gi.getNormal(mo,go,xo,h.normal),u.face=h,u.barycoord=d}return u}var Tr=class extends sn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=qt,u=qt,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var la=class extends pn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},as=new _t,Bh=new _t,Mo=[],kh=new ni,Am=new _t,Zs=new bt,Js=new Wi,Ai=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),kh.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Js.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,as),Bh.multiplyMatrices(n,as),Zs.matrixWorld=Bh,Zs.raycast(e,Mo);for(let a=0,o=Mo.length;a<o;a++){let l=Mo[a];l.instanceId=s,l.object=this,t.push(l)}Mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(r*this.count),r,this.count,vl,Ln));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nf=new F,Em=new F,Cm=new je,$n=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nf.subVectors(n,t).cross(Em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cm.getNormalMatrix(e),r=this.coplanarPoint(nf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new Wi,Rm=new Se(.5,.5),So=new F,ca=class{constructor(e=new $n,t=new $n,n=new $n,r=new $n,s=new $n,a=new $n){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],S=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-a,f-u,p-g,w-v).normalize(),r[1].setComponents(c+a,f+u,p+g,w+v).normalize(),r[2].setComponents(c+o,f+d,p+x,w+S).normalize(),r[3].setComponents(c-o,f-d,p-x,w-S).normalize(),n)r[4].setComponents(l,h,m,M).normalize(),r[5].setComponents(c-l,f-h,p-m,w-M).normalize();else if(r[4].setComponents(c-l,f-h,p-m,w-M).normalize(),t===Vn)r[5].setComponents(c+l,f+h,p+m,w+M).normalize();else if(t===ta)r[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=Rm.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(So.x=r.normal.x>0?e.max.x:e.min.x,So.y=r.normal.y>0?e.max.y:e.min.y,So.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fa=class extends sn{constructor(e=[],t=Ji,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends sn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ii=class extends sn{constructor(e,t,n=Tn,r,s,a,o=qt,l=qt,c,u=Qn,d=1){if(u!==Qn&&u!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qo=class extends ii{constructor(e,t=Tn,n=Ji,r,s,a=qt,o=qt,l,c=Qn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class i extends on{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function g(x,m,p,v,S,M,w,T,A,_,y){let I=M/A,C=w/_,L=M/2,D=w/2,U=T/2,N=A+1,k=_+1,z=0,X=0,$=new F;for(let le=0;le<k;le++){let ce=le*C-D;for(let re=0;re<N;re++){let Ce=re*I-L;$[x]=Ce*v,$[m]=ce*S,$[p]=U,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=T>0?1:-1,u.push($.x,$.y,$.z),d.push(re/A),d.push(1-le/_),z+=1}}for(let le=0;le<_;le++)for(let ce=0;ce<A;ce++){let re=h+ce+N*le,Ce=h+ce+N*(le+1),Ze=h+(ce+1)+N*(le+1),He=h+(ce+1)+N*le;l.push(re,Ce,He),l.push(Ce,Ze,He),X+=6}o.addGroup(f,X,y),f+=X,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ar=class i extends on{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(f,2));function v(){let M=new F,w=new F,T=0,A=(t-e)/n;for(let _=0;_<=s;_++){let y=[],I=_/s,C=I*(t-e)+e;for(let L=0;L<=r;L++){let D=L/r,U=D*l+o,N=Math.sin(U),k=Math.cos(U);w.x=C*N,w.y=-I*n+m,w.z=C*k,d.push(w.x,w.y,w.z),M.set(N,A,k).normalize(),h.push(M.x,M.y,M.z),f.push(D,1-I),y.push(g++)}x.push(y)}for(let _=0;_<r;_++)for(let y=0;y<s;y++){let I=x[y][_],C=x[y+1][_],L=x[y+1][_+1],D=x[y][_+1];(e>0||y!==0)&&(u.push(I,C,D),T+=3),(t>0||y!==s-1)&&(u.push(C,L,D),T+=3)}c.addGroup(p,T,0),p+=T}function S(M){let w=g,T=new Se,A=new F,_=0,y=M===!0?e:t,I=M===!0?1:-1;for(let L=1;L<=r;L++)d.push(0,m*I,0),h.push(0,I,0),f.push(.5,.5),g++;let C=g;for(let L=0;L<=r;L++){let U=L/r*l+o,N=Math.cos(U),k=Math.sin(U);A.x=y*k,A.y=m*I,A.z=y*N,d.push(A.x,A.y,A.z),h.push(0,I,0),T.x=N*.5+.5,T.y=k*.5*I+.5,f.push(T.x,T.y),g++}for(let L=0;L<r;L++){let D=w+L,U=C+L;M===!0?u.push(U,U+1,D):u.push(U+1,U,D),_+=3}c.addGroup(p,_,M===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(a-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Se:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],a=[],o=new F,l=new _t;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(rt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ds=class extends Sn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends ds{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bf(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,r(a,o,h,f)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var bo=new F,rf=new Bf,sf=new Bf,af=new Bf,Xi=class extends Sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(bo.subVectors(r[0],r[1]).add(r[0]),c=bo);let d=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(bo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),rf.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,x,m),sf.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,x,m),af.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(rf.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),sf.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),af.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(rf.calc(l),sf.calc(l),af.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zh(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Pm(i,e){let t=1-i;return t*t*e}function Im(i,e){return 2*(1-i)*i*e}function Lm(i,e){return i*i*e}function $s(i,e,t,n){return Pm(i,e)+Im(i,t)+Lm(i,n)}function Dm(i,e){let t=1-i;return t*t*t*e}function Fm(i,e){let t=1-i;return 3*t*t*i*e}function Um(i,e){return 3*(1-i)*i*i*e}function Nm(i,e){return i*i*i*e}function js(i,e,t,n,r){return Dm(i,e)+Fm(i,t)+Um(i,n)+Nm(i,r)}var da=class extends Sn{constructor(e=new Se,t=new Se,n=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(js(e,r.x,s.x,a.x,o.x),js(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Sn{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(js(e,r.x,s.x,a.x,o.x),js(e,r.y,s.y,a.y,o.y),js(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends Sn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Sn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Sn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set($s(e,r.x,s.x,a.x),$s(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Sn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set($s(e,r.x,s.x,a.x),$s(e,r.y,s.y,a.y),$s(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(zh(o,l.x,c.x,u.x,d.x),zh(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},Ko=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Xi,CubicBezierCurve:da,CubicBezierCurve3:Zo,EllipseCurve:ds,LineCurve:pa,LineCurve3:Jo,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),$o=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ko[r.type]().fromJSON(r))}return this}},Er=class extends $o{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pa(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ma(this.currentPoint.clone(),new Se(e,t),new Se(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new da(this.currentPoint.clone(),new Se(e,t),new Se(n,r),new Se(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new ds(e,t,n,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ps=class extends Er{constructor(e){super(e),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Er().fromJSON(r))}return this}};function Om(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Pd(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Gm(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<r;h+=t){let f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return _a(s,a,t,o,l,c,0),a}function Pd(i,e,t,n,r){let s;if(r===Qm(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Vh(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Vh(a/n|0,i[a],i[a+1],s);return s&&ms(s,s.next)&&(ya(s),s=s.next),s}function Cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ms(t,t.next)||Ct(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _a(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Ym(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?km(i,n,r,s):Bm(i)){e.push(l.i,i.i,c.i),ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zm(Cr(i),e),_a(i,e,t,n,r,s,2)):a===2&&Vm(i,e,t,n,r,s):_a(Cr(i),e,t,n,r,s,1);break}}}function Bm(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),d=Math.min(o,l,c),h=Math.max(r,s,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Ks(r,o,s,l,a,c,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function km(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Ct(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),x=Math.max(o,l,c),m=Math.max(u,d,h),p=df(f,g,e,t,n),v=df(x,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=v;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&Ks(o,u,l,d,c,h,S.x,S.y)&&Ct(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&Ks(o,u,l,d,c,h,M.x,M.y)&&Ct(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==r&&S!==a&&Ks(o,u,l,d,c,h,S.x,S.y)&&Ct(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&Ks(o,u,l,d,c,h,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zm(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ms(n,r)&&Ld(n,t,t.next,r)&&va(n,r)&&va(r,n)&&(e.push(n.i,t.i,r.i),ya(t),ya(t.next),t=i=r),t=t.next}while(t!==i);return Cr(t)}function Vm(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Km(a,o)){let l=Dd(a,o);a=Cr(a,a.next),l=Cr(l,l.next),_a(a,e,t,n,r,s,0),_a(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Gm(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=Pd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Jm(c))}r.sort(Hm);for(let s=0;s<r.length;s++)t=Wm(r[s],t);return t}function Hm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Wm(i,e){let t=Xm(i,e);if(!t)return e;let n=Dd(t,i);return Cr(n,n.next),Cr(t,t.next)}function Xm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(ms(i,t))return t;do{if(ms(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Id(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);va(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&qm(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function qm(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function Ym(i,e,t,n){let r=i;do r.z===0&&(r.z=df(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Zm(r)}function Zm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function df(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Id(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ks(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Id(i,e,t,n,r,s,a,o)}function Km(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$m(i,e)&&(va(i,e)&&va(e,i)&&jm(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||ms(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ms(i,e){return i.x===e.x&&i.y===e.y}function Ld(i,e,t,n){let r=To(Ct(i,e,t)),s=To(Ct(i,e,n)),a=To(Ct(t,n,i)),o=To(Ct(t,n,e));return!!(r!==s&&a!==o||r===0&&wo(i,t,e)||s===0&&wo(i,n,e)||a===0&&wo(t,i,n)||o===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function To(i){return i>0?1:i<0?-1:0}function $m(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ld(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function jm(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dd(i,e){let t=pf(i.i,i.x,i.y),n=pf(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Vh(i,e,t,n){let r=pf(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qm(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var mf=class{static triangulate(e,t,n=2){return Om(e,t,n)}},xr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Gh(e),Hh(n,e);let a=e.length;t.forEach(Gh);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Hh(n,t[l]);let o=mf.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Gh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ma=class i extends on{constructor(e=new ps([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:eg,S,M=!1,w,T,A,_;if(p){S=p.getSpacedPoints(u),M=!0,h=!1;let te=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,te),T=new F,A=new F,_=new F}h||(m=0,f=0,g=0,x=0);let y=o.extractPoints(c),I=y.shape,C=y.holes;if(!xr.isClockWise(I)){I=I.reverse();for(let te=0,ae=C.length;te<ae;te++){let ne=C[te];xr.isClockWise(ne)&&(C[te]=ne.reverse())}}function D(te){let ne=10000000000000001e-36,ue=te[0];for(let P=1;P<=te.length;P++){let Ne=P%te.length,oe=te[Ne],Re=oe.x-ue.x,pe=oe.y-ue.y,R=Re*Re+pe*pe,b=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(ue.x),Math.abs(ue.y)),O=ne*b*b;if(R<=O){te.splice(Ne,1),P--;continue}ue=oe}}D(I),C.forEach(D);let U=C.length,N=I;for(let te=0;te<U;te++){let ae=C[te];I=I.concat(ae)}function k(te,ae,ne){return ae||We("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ae,ne)}let z=I.length;function X(te,ae,ne){let ue,P,Ne,oe=te.x-ae.x,Re=te.y-ae.y,pe=ne.x-te.x,R=ne.y-te.y,b=oe*oe+Re*Re,O=oe*R-Re*pe;if(Math.abs(O)>Number.EPSILON){let q=Math.sqrt(b),ee=Math.sqrt(pe*pe+R*R),J=ae.x-Re/q,Pe=ae.y+oe/q,me=ne.x-R/ee,Be=ne.y+pe/ee,_e=((me-J)*R-(Be-Pe)*pe)/(oe*R-Re*pe);ue=J+oe*_e-te.x,P=Pe+Re*_e-te.y;let ie=ue*ue+P*P;if(ie<=2)return new Se(ue,P);Ne=Math.sqrt(ie/2)}else{let q=!1;oe>Number.EPSILON?pe>Number.EPSILON&&(q=!0):oe<-Number.EPSILON?pe<-Number.EPSILON&&(q=!0):Math.sign(Re)===Math.sign(R)&&(q=!0),q?(ue=-Re,P=oe,Ne=Math.sqrt(b)):(ue=oe,P=Re,Ne=Math.sqrt(b/2))}return new Se(ue/Ne,P/Ne)}let $=[];for(let te=0,ae=N.length,ne=ae-1,ue=te+1;te<ae;te++,ne++,ue++)ne===ae&&(ne=0),ue===ae&&(ue=0),$[te]=X(N[te],N[ne],N[ue]);let le=[],ce,re=$.concat();for(let te=0,ae=U;te<ae;te++){let ne=C[te];ce=[];for(let ue=0,P=ne.length,Ne=P-1,oe=ue+1;ue<P;ue++,Ne++,oe++)Ne===P&&(Ne=0),oe===P&&(oe=0),ce[ue]=X(ne[ue],ne[Ne],ne[oe]);le.push(ce),re=re.concat(ce)}let Ce;if(m===0)Ce=xr.triangulateShape(N,C);else{let te=[],ae=[];for(let ne=0;ne<m;ne++){let ue=ne/m,P=f*Math.cos(ue*Math.PI/2),Ne=g*Math.sin(ue*Math.PI/2)+x;for(let oe=0,Re=N.length;oe<Re;oe++){let pe=k(N[oe],$[oe],Ne);De(pe.x,pe.y,-P),ue===0&&te.push(pe)}for(let oe=0,Re=U;oe<Re;oe++){let pe=C[oe];ce=le[oe];let R=[];for(let b=0,O=pe.length;b<O;b++){let q=k(pe[b],ce[b],Ne);De(q.x,q.y,-P),ue===0&&R.push(q)}ue===0&&ae.push(R)}}Ce=xr.triangulateShape(te,ae)}let Ze=Ce.length,He=g+x;for(let te=0;te<z;te++){let ae=h?k(I[te],re[te],He):I[te];M?(A.copy(w.normals[0]).multiplyScalar(ae.x),T.copy(w.binormals[0]).multiplyScalar(ae.y),_.copy(S[0]).add(A).add(T),De(_.x,_.y,_.z)):De(ae.x,ae.y,0)}for(let te=1;te<=u;te++)for(let ae=0;ae<z;ae++){let ne=h?k(I[ae],re[ae],He):I[ae];M?(A.copy(w.normals[te]).multiplyScalar(ne.x),T.copy(w.binormals[te]).multiplyScalar(ne.y),_.copy(S[te]).add(A).add(T),De(_.x,_.y,_.z)):De(ne.x,ne.y,d/u*te)}for(let te=m-1;te>=0;te--){let ae=te/m,ne=f*Math.cos(ae*Math.PI/2),ue=g*Math.sin(ae*Math.PI/2)+x;for(let P=0,Ne=N.length;P<Ne;P++){let oe=k(N[P],$[P],ue);De(oe.x,oe.y,d+ne)}for(let P=0,Ne=C.length;P<Ne;P++){let oe=C[P];ce=le[P];for(let Re=0,pe=oe.length;Re<pe;Re++){let R=k(oe[Re],ce[Re],ue);M?De(R.x,R.y+S[u-1].y,S[u-1].x+ne):De(R.x,R.y,d+ne)}}}Z(),fe();function Z(){let te=r.length/3;if(h){let ae=0,ne=z*ae;for(let ue=0;ue<Ze;ue++){let P=Ce[ue];we(P[2]+ne,P[1]+ne,P[0]+ne)}ae=u+m*2,ne=z*ae;for(let ue=0;ue<Ze;ue++){let P=Ce[ue];we(P[0]+ne,P[1]+ne,P[2]+ne)}}else{for(let ae=0;ae<Ze;ae++){let ne=Ce[ae];we(ne[2],ne[1],ne[0])}for(let ae=0;ae<Ze;ae++){let ne=Ce[ae];we(ne[0]+z*u,ne[1]+z*u,ne[2]+z*u)}}n.addGroup(te,r.length/3-te,0)}function fe(){let te=r.length/3,ae=0;se(N,ae),ae+=N.length;for(let ne=0,ue=C.length;ne<ue;ne++){let P=C[ne];se(P,ae),ae+=P.length}n.addGroup(te,r.length/3-te,1)}function se(te,ae){let ne=te.length;for(;--ne>=0;){let ue=ne,P=ne-1;P<0&&(P=te.length-1);for(let Ne=0,oe=u+m*2;Ne<oe;Ne++){let Re=z*Ne,pe=z*(Ne+1),R=ae+ue+Re,b=ae+P+Re,O=ae+P+pe,q=ae+ue+pe;he(R,b,O,q)}}}function De(te,ae,ne){l.push(te),l.push(ae),l.push(ne)}function we(te,ae,ne){Qe(te),Qe(ae),Qe(ne);let ue=r.length/3,P=v.generateTopUV(n,r,ue-3,ue-2,ue-1);ze(P[0]),ze(P[1]),ze(P[2])}function he(te,ae,ne,ue){Qe(te),Qe(ae),Qe(ue),Qe(ae),Qe(ne),Qe(ue);let P=r.length/3,Ne=v.generateSideWallUV(n,r,P-6,P-3,P-2,P-1);ze(Ne[0]),ze(Ne[1]),ze(Ne[3]),ze(Ne[1]),ze(Ne[2]),ze(Ne[3])}function Qe(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function ze(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ko[r.type]().fromJSON(r)),new i(n,e.options)}},eg={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Se(s,a),new Se(o,l),new Se(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[r*3],f=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-d),new Se(h,1-g),new Se(x,1-p)]:[new Se(o,1-l),new Se(u,1-d),new Se(f,1-g),new Se(m,1-p)]}};function tg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gn=class i extends on{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*h-a;for(let S=0;S<c;S++){let M=S*d-s;g.push(M,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let S=v+c*p,M=v+c*(p+1),w=v+1+c*(p+1),T=v+1+c*p;f.push(S,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var mn=class i extends on{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new F,h=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],S=p/n,M=0;p===0&&a===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let T=w/t;d.x=-e*Math.cos(r+T*s)*Math.sin(a+S*o),d.y=e*Math.cos(a+S*o),d.z=e*Math.sin(r+T*s)*Math.sin(a+S*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(T+M,1-S),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let S=u[p][v+1],M=u[p][v],w=u[p+1][v],T=u[p+1][v+1];(p!==0||a>0)&&f.push(S,M,T),(p!==n-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rr=class i extends on{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],d=[],h=new F,f=new F,g=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=r;p++){let v=p/r*s;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/r),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=r;m++){let p=(r+1)*x+m-1,v=(r+1)*(x-1)+m-1,S=(r+1)*(x-1)+m,M=(r+1)*x+m;l.push(p,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Pr=class i extends on{constructor(e=new ga(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Se,u=new F,d=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(f,2));function x(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),v(),p()}function m(S){u=e.getPointAt(S/t,u);let M=a.normals[S],w=a.binormals[S];for(let T=0;T<=r;T++){let A=T/r*Math.PI*2,_=Math.sin(A),y=-Math.cos(A);l.x=y*M.x+_*w.x,l.y=y*M.y+_*w.y,l.z=y*M.z+_*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=t;S++)for(let M=1;M<=r;M++){let w=(r+1)*(S-1)+(M-1),T=(r+1)*S+(M-1),A=(r+1)*S+M,_=(r+1)*(S-1)+M;g.push(w,T,_),g.push(T,A,_)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=r;M++)c.x=S/t,c.y=M/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=Fr(i[t]);for(let r in n)e[r]=n[r]}return e}function ng(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Fd={clone:Fr,merge:nn},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jo=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qo=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var qi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends qi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case cf:s=e,o=2*t-n;break;case ff:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cf:a=e,l=2*n-t;break;case ff:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let w=0;w!==o;++w)s[w]=p*a[u+w]+v*a[c+w]+S*a[l+w]+M*a[d+w];return s}},nl=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},il=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rl=class extends qi{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let x=(n-t)/(r-t),m=1-x;for(let p=0;p!==o;++p)s[p]=a[c+p]*m+a[l+p]*x;return s}let f=o*2,g=e-1;for(let x=0;x!==o;++x){let m=a[c+x],p=a[l+x],v=g*f+x*2,S=h[v],M=h[v+1],w=e*f+x*2,T=d[w],A=d[w+1],_=(n-t)/(r-t),y,I,C,L,D;for(let U=0;U<8;U++){y=_*_,I=y*_,C=1-_,L=C*C,D=L*C;let k=D*t+3*L*_*S+3*C*y*T+I*r-n;if(Math.abs(k)<1e-10)break;let z=3*L*(S-t)+6*C*_*(T-S)+3*y*(r-T);if(Math.abs(z)<1e-10)break;_=_-k/z,_=Math.max(0,Math.min(1,_))}s[x]=D*m+3*L*_*M+3*C*y*A+I*p}return s}},bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break;case of:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return of}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&cm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ro,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=zo;var Yi=class extends bn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Qs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};sl.prototype.ValueTypeName="color";var al=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};al.prototype.ValueTypeName="number";var ol=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)ei.slerpFlat(s,0,a,c-o,a,c,l);return s}},Sa=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends bn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Qs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends bn{constructor(e,t,n,r){super(e,t,n,r)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ud=new cl,fl=class{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=new F,Co=new ei,Kn=new F,ba=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,Co,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Co,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Eo,Co,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Co,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new F,Wh=new Se,Xh=new Se,tn=class extends ba{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Wh,Xh),t.subVectors(Xh,Wh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ir=class extends ba{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var os=-90,ls=1,ul=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tn(os,ls,e,t);r.layers=this.layers,this.add(r);let s=new tn(os,ls,e,t);s.layers=this.layers,this.add(s);let a=new tn(os,ls,e,t);a.layers=this.layers,this.add(a);let o=new tn(os,ls,e,t);o.layers=this.layers,this.add(o);let l=new tn(os,ls,e,t);l.layers=this.layers,this.add(l);let c=new tn(os,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zf="\\[\\]\\.:\\/",sg=new RegExp("["+zf+"]","g"),Vf="[^"+zf+"]",ag="[^"+zf.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",Vf),lg=/(WCOD+)?/.source.replace("WCOD",ag),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vf),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vf),ug=new RegExp("^"+og+lg+cg+fg+"$"),hg=["material","materials","bones","map"],gf=class{constructor(e,t,n){let r=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(e){let t=ug.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);hg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=gf;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hy=new Float32Array(1);function Gf(i,e,t,n){let r=dg(n);switch(t){case Ff:return i*e;case vl:return i*e/r.components*r.byteLength;case yl:return i*e/r.components*r.byteLength;case Dr:return i*e*2/r.components*r.byteLength;case Ml:return i*e*2/r.components*r.byteLength;case Uf:return i*e*3/r.components*r.byteLength;case gn:return i*e*4/r.components*r.byteLength;case Sl:return i*e*4/r.components*r.byteLength;case Ea:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:case Al:return Math.max(i,16)*Math.max(e,8)/4;case bl:case Tl:return Math.max(i,8)*Math.max(e,8)/2;case El:case Cl:case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ql:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dg(i){switch(i){case wn:case Pf:return{byteLength:1,components:1};case xs:case If:case oi:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Tn:case gl:case Ln:return{byteLength:4,components:1};case Lf:case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function rp(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function mg(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,l0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,p0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,T0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ex=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Px=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ox=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:gg,alphahash_pars_fragment:xg,alphamap_fragment:_g,alphamap_pars_fragment:vg,alphatest_fragment:yg,alphatest_pars_fragment:Mg,aomap_fragment:Sg,aomap_pars_fragment:bg,batching_pars_vertex:wg,batching_vertex:Tg,begin_vertex:Ag,beginnormal_vertex:Eg,bsdfs:Cg,iridescence_fragment:Rg,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Fg,color_fragment:Ug,color_pars_fragment:Ng,color_pars_vertex:Og,color_vertex:Bg,common:kg,cube_uv_reflection_fragment:zg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Hg,emissivemap_fragment:Wg,emissivemap_pars_fragment:Xg,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:Zg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:Kg,envmap_pars_vertex:$g,envmap_physical_pars_fragment:l0,envmap_vertex:jg,fog_vertex:Qg,fog_pars_vertex:e0,fog_fragment:t0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:r0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:f0,lights_phong_fragment:u0,lights_phong_pars_fragment:h0,lights_physical_fragment:d0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:x0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:M0,map_fragment:S0,map_pars_fragment:b0,map_particle_fragment:w0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:E0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:F0,normal_pars_fragment:U0,normal_pars_vertex:N0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:G0,opaque_fragment:H0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:rx,specularmap_fragment:sx,specularmap_pars_fragment:ax,tonemapping_fragment:ox,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:fx,uv_pars_fragment:ux,uv_pars_vertex:hx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:_x,cube_vert:vx,cube_frag:yx,depth_vert:Mx,depth_frag:Sx,distance_vert:bx,distance_frag:wx,equirect_vert:Tx,equirect_frag:Ax,linedashed_vert:Ex,linedashed_frag:Cx,meshbasic_vert:Rx,meshbasic_frag:Px,meshlambert_vert:Ix,meshlambert_frag:Lx,meshmatcap_vert:Dx,meshmatcap_frag:Fx,meshnormal_vert:Ux,meshnormal_frag:Nx,meshphong_vert:Ox,meshphong_frag:Bx,meshphysical_vert:kx,meshphysical_frag:zx,meshtoon_vert:Vx,meshtoon_frag:Gx,points_vert:Hx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:Yx,sprite_frag:Zx},be={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ci={basic:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:nn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:nn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new st(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:nn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:nn([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:nn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:nn([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:nn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:nn([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:nn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:nn([be.lights,be.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ci.physical={uniforms:nn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ic={r:0,b:0,g:0},Ur=new ti,Jx=new _t;function Kx(i,e,t,n,r,s){let a=new st(0),o=r===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(v){let S=!1,M=f(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,S){let M=f(S);M&&(M.isCubeTexture||M.mapping===Ta)?(c===void 0&&(c=new bt(new ri(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Fr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ur.copy(S.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(Ur)),c.material.toneMapped=ot.getTransfer(M.colorSpace)!==ht,(u!==M||d!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new bt(new Gn(2,2),new Nt({name:"BackgroundMaterial",uniforms:Fr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(ic,kf(i)),t.buffers.color.setClear(ic.r,ic.g,ic.b,S,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:x,dispose:p}}function $x(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(C,L,D,U,N){let k=!1,z=d(C,U,D,L);s!==z&&(s=z,c(s.object)),k=f(C,U,D,N),k&&g(C,U,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(C,L,D,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function d(C,L,D,U){let N=U.wireframe===!0,k=n[L.id];k===void 0&&(k={},n[L.id]=k);let z=C.isInstancedMesh===!0?C.id:0,X=k[z];X===void 0&&(X={},k[z]=X);let $=X[D.id];$===void 0&&($={},X[D.id]=$);let le=$[N];return le===void 0&&(le=h(l()),$[N]=le),le}function h(C){let L=[],D=[],U=[];for(let N=0;N<t;N++)L[N]=0,D[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:U,object:C,attributes:{},index:null}}function f(C,L,D,U){let N=s.attributes,k=L.attributes,z=0,X=D.getAttributes();for(let $ in X)if(X[$].location>=0){let ce=N[$],re=k[$];if(re===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(re=C.instanceColor)),ce===void 0||ce.attribute!==re||re&&ce.data!==re.data)return!0;z++}return s.attributesNum!==z||s.index!==U}function g(C,L,D,U){let N={},k=L.attributes,z=0,X=D.getAttributes();for(let $ in X)if(X[$].location>=0){let ce=k[$];ce===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor));let re={};re.attribute=ce,ce&&ce.data&&(re.data=ce.data),N[$]=re,z++}s.attributes=N,s.attributesNum=z,s.index=U}function x(){let C=s.newAttributes;for(let L=0,D=C.length;L<D;L++)C[L]=0}function m(C){p(C,0)}function p(C,L){let D=s.newAttributes,U=s.enabledAttributes,N=s.attributeDivisors;D[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),N[C]!==L&&(i.vertexAttribDivisor(C,L),N[C]=L)}function v(){let C=s.newAttributes,L=s.enabledAttributes;for(let D=0,U=L.length;D<U;D++)L[D]!==C[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function S(C,L,D,U,N,k,z){z===!0?i.vertexAttribIPointer(C,L,D,N,k):i.vertexAttribPointer(C,L,D,U,N,k)}function M(C,L,D,U){x();let N=U.attributes,k=D.getAttributes(),z=L.defaultAttributeValues;for(let X in k){let $=k[X];if($.location>=0){let le=N[X];if(le===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(le=C.instanceColor)),le!==void 0){let ce=le.normalized,re=le.itemSize,Ce=e.get(le);if(Ce===void 0)continue;let Ze=Ce.buffer,He=Ce.type,Z=Ce.bytesPerElement,fe=He===i.INT||He===i.UNSIGNED_INT||le.gpuType===gl;if(le.isInterleavedBufferAttribute){let se=le.data,De=se.stride,we=le.offset;if(se.isInstancedInterleavedBuffer){for(let he=0;he<$.locationSize;he++)p($.location+he,se.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let he=0;he<$.locationSize;he++)m($.location+he);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let he=0;he<$.locationSize;he++)S($.location+he,re/$.locationSize,He,ce,De*Z,(we+re/$.locationSize*he)*Z,fe)}else{if(le.isInstancedBufferAttribute){for(let se=0;se<$.locationSize;se++)p($.location+se,le.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let se=0;se<$.locationSize;se++)m($.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let se=0;se<$.locationSize;se++)S($.location+se,re/$.locationSize,He,ce,re*Z,re/$.locationSize*se*Z,fe)}}else if(z!==void 0){let ce=z[X];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv($.location,ce);break;case 3:i.vertexAttrib3fv($.location,ce);break;case 4:i.vertexAttrib4fv($.location,ce);break;default:i.vertexAttrib1fv($.location,ce)}}}}v()}function w(){y();for(let C in n){let L=n[C];for(let D in L){let U=L[D];for(let N in U){let k=U[N];for(let z in k)u(k[z].object),delete k[z];delete U[N]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let D in L){let U=L[D];for(let N in U){let k=U[N];for(let z in k)u(k[z].object),delete k[z];delete U[N]}}delete n[C.id]}function A(C){for(let L in n){let D=n[L];for(let U in D){let N=D[U];if(N[C.id]===void 0)continue;let k=N[C.id];for(let z in k)u(k[z].object),delete k[z];delete N[C.id]}}}function _(C){for(let L in n){let D=n[L],U=C.isInstancedMesh===!0?C.id:0,N=D[U];if(N!==void 0){for(let k in N){let z=N[k];for(let X in z)u(z[X].object),delete z[X];delete N[k]}delete D[U],Object.keys(D).length===0&&delete n[L]}}}function y(){I(),a=!0,s!==r&&(s=r,c(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:y,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function jx(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let _=A===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ln&&!_)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:T}}function e_(i){let e=this,t=null,n=0,r=!1,s=!1,a=new $n,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,S=v*4,M=p.clippingState||null;l.value=M,M=u(g,h,S,f);for(let w=0;w!==S;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==x;++S,M+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var $i=4,Nd=[.125,.215,.35,.446,.526,.582],Or=20,t_=256,Ia=new Ir,Od=new st,Hf=null,Wf=0,Xf=0,qf=!1,n_=new F,sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=n_}=s;Hf=this._renderer.getRenderTarget(),Wf=this._renderer.getActiveCubeFace(),Xf=this._renderer.getActiveMipmapLevel(),qf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Hf,Wf,Xf),this._renderer.xr.enabled=qf,e.scissorTest=!1,ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hf=this._renderer.getRenderTarget(),Wf=this._renderer.getActiveCubeFace(),Xf=this._renderer.getActiveMipmapLevel(),qf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:oi,format:gn,colorSpace:Mr,depthBuffer:!1},r=Bd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bd(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=i_(s)),this._blurMaterial=s_(s,e,t),this._ggxMaterial=r_(s,e,t)}return r}_compileMaterial(e){let t=new bt(new on,e);this._renderer.compile(t,Ia)}_sceneToCubeUV(e,t,n,r,s){let l=new tn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Od),d.toneMapping=Hn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new bt(new ri,new wr({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,p=!0):(m.color.copy(Od),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[S],s.y,s.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[S]));let w=this._cubeSize;ys(r,M*w,S>2?w:0,w,w),d.setRenderTarget(r),p&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ji||e.mapping===Lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;ys(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ia)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,f=d*h,{_lodMax:g}=this,x=this._sizeLods[n],m=3*x*(n>g-$i?n-g+$i:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,ys(s,m,p,3*x,2*x),r.setRenderTarget(s),r.render(o,Ia),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,ys(e,m,p,3*x,2*x),r.setRenderTarget(e),r.render(o,Ia)}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&We("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[r];d.material=c;let h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Or-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Or;m>Or&&qe(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Or}`);let p=[],v=0;for(let A=0;A<Or;++A){let _=A/x,y=Math.exp(-_*_/2);p.push(y),A===0?v+=y:A<m&&(v+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-n;let M=this._sizeLods[r],w=3*M*(r>S-$i?r-S+$i:0),T=4*(this._cubeSize-M);ys(t,w,T,3*M,2*M),l.setRenderTarget(t),l.render(d,Ia)}};function i_(i){let e=[],t=[],n=[],r=i,s=i-$i+1+Nd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-$i?l=Nd[a-i+$i-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,_=T>2?0:-1,y=[A,_,0,A+2/3,_,0,A+2/3,_+1,0,A,_,0,A+2/3,_+1,0,A,_+1,0];v.set(y,x*g*T),S.set(h,m*g*T);let I=[T,T,T,T,T,T];M.set(I,p*g*T)}let w=new on;w.setAttribute("position",new pn(v,x)),w.setAttribute("uv",new pn(S,m)),w.setAttribute("faceIndex",new pn(M,p)),n.push(new bt(w,null)),r>$i&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Bd(i,e,t){let n=new an(i,e,t);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function r_(i,e,t){return new Nt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:t_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:lc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function s_(i,e,t){let n=new Float32Array(Or),r=new F(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function kd(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function zd(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function lc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var ac=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ri(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:si});s.uniforms.tEquirect.value=t;let a=new bt(r,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=Bt),new ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};function a_(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===dl||f===pl)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new ac(g.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,g=f===dl||f===pl,x=f===Ji||f===Lr;if(g||x){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new sc(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new sc(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===dl?h.mapping=Ji:f===pl&&(h.mapping=Lr),h}function l(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function o_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ia("WebGLRenderer: "+n+" extension not supported."),r}}}function l_(i,e,t,n){let r={},s=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(f!==null){let v=f.array;x=f.version;for(let S=0,M=v.length;S<M;S+=3){let w=v[S+0],T=v[S+1],A=v[S+2];h.push(w,T,T,A,A,w)}}else{let v=g.array;x=g.version;for(let S=0,M=v.length/3-1;S<M;S+=3){let w=S+0,T=S+1,A=S+2;h.push(w,T,T,A,A,w)}}let m=new(g.count>=65535?oa:aa)(h,1);m.version=x;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){let h=s.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function c_(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*a),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,h*a,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function f_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function u_(i,e,t){let n=new WeakMap,r=new Et;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*w*4*d),A=new ra(T,M,w,d);A.type=Ln,A.needsUpdate=!0;let _=S*4;for(let I=0;I<d;I++){let C=m[I],L=p[I],D=v[I],U=M*w*4*I;for(let N=0;N<C.count;N++){let k=N*_;f===!0&&(r.fromBufferAttribute(C,N),T[U+k+0]=r.x,T[U+k+1]=r.y,T[U+k+2]=r.z,T[U+k+3]=0),g===!0&&(r.fromBufferAttribute(L,N),T[U+k+4]=r.x,T[U+k+5]=r.y,T[U+k+6]=r.z,T[U+k+7]=0),x===!0&&(r.fromBufferAttribute(D,N),T[U+k+8]=r.x,T[U+k+9]=r.y,T[U+k+10]=r.z,T[U+k+11]=D.itemSize===4?r.w:1)}}h={count:d,texture:A,size:new Se(M,w)},n.set(o,h),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function h_(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var d_={[Sf]:"LINEAR_TONE_MAPPING",[bf]:"REINHARD_TONE_MAPPING",[wf]:"CINEON_TONE_MAPPING",[Tf]:"ACES_FILMIC_TONE_MAPPING",[Ef]:"AGX_TONE_MAPPING",[Cf]:"NEUTRAL_TONE_MAPPING",[Af]:"CUSTOM_TONE_MAPPING"};function p_(i,e,t,n,r){let s=new an(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),a=new an(e,t,{type:oi,depthBuffer:!1,stencilBuffer:!1}),o=new on;o.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new St([0,2,0,0,2,0],2));let l=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new bt(o,l),u=new Ir(-1,1,1,-1,0,1),d=null,h=null,f=!1,g,x=null,m=[],p=!1;this.setSize=function(v,S){s.setSize(v,S),a.setSize(v,S);for(let M=0;M<m.length;M++){let w=m[M];w.setSize&&w.setSize(v,S)}},this.setEffects=function(v){m=v,p=m.length>0&&m[0].isRenderPass===!0;let S=s.width,M=s.height;for(let w=0;w<m.length;w++){let T=m[w];T.setSize&&T.setSize(S,M)}},this.begin=function(v,S){if(f||v.toneMapping===Hn&&m.length===0)return!1;if(x=S,S!==null){let M=S.width,w=S.height;(s.width!==M||s.height!==w)&&this.setSize(M,w)}return p===!1&&v.setRenderTarget(s),g=v.toneMapping,v.toneMapping=Hn,!0},this.hasRenderPass=function(){return p},this.end=function(v,S){v.toneMapping=g,f=!0;let M=s,w=a;for(let T=0;T<m.length;T++){let A=m[T];if(A.enabled!==!1&&(A.render(v,w,M,S),A.needsSwap!==!1)){let _=M;M=w,w=_}}if(d!==v.outputColorSpace||h!==v.toneMapping){d=v.outputColorSpace,h=v.toneMapping,l.defines={},ot.getTransfer(d)===ht&&(l.defines.SRGB_TRANSFER="");let T=d_[h];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(x),v.render(c,u),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var sp=new sn,Jf=new ii(1,1),ap=new ra,op=new Wo,lp=new fa,Vd=[],Gd=[],Hd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function Ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Vd[r];if(s===void 0&&(s=new Float32Array(r),Vd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cc(i,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function m_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function v_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Xd.set(n),i.uniformMatrix2fv(this.addr,!1,Xd),zt(t,n)}}function y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),zt(t,n)}}function M_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Hd.set(n),i.uniformMatrix4fv(this.addr,!1,Hd),zt(t,n)}}function S_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function A_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function P_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Jf.compareFunction=t.isReversedDepthBuffer()?nc:tc,s=Jf):s=sp,t.setTexture2D(e||s,r)}function I_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||op,r)}function L_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||lp,r)}function D_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ap,r)}function F_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return b_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return E_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(i,e){i.uniform1fv(this.addr,e)}function N_(i,e){let t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function O_(i,e){let t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function B_(i,e){let t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function k_(i,e){let t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function z_(i,e){let t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V_(i,e){let t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G_(i,e){i.uniform1iv(this.addr,e)}function H_(i,e){i.uniform2iv(this.addr,e)}function W_(i,e){i.uniform3iv(this.addr,e)}function X_(i,e){i.uniform4iv(this.addr,e)}function q_(i,e){i.uniform1uiv(this.addr,e)}function Y_(i,e){i.uniform2uiv(this.addr,e)}function Z_(i,e){i.uniform3uiv(this.addr,e)}function J_(i,e){i.uniform4uiv(this.addr,e)}function K_(i,e,t){let n=this.cache,r=e.length,s=cc(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jf:a=sp;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function $_(i,e,t){let n=this.cache,r=e.length,s=cc(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||op,s[a])}function j_(i,e,t){let n=this.cache,r=e.length,s=cc(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||lp,s[a])}function Q_(i,e,t){let n=this.cache,r=e.length,s=cc(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ap,s[a])}function ev(i){switch(i){case 5126:return U_;case 35664:return N_;case 35665:return O_;case 35666:return B_;case 35674:return k_;case 35675:return z_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}var Kf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F_(t.type)}},$f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ev(t.type)}},jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Yf=/(\w+)(\])?(\[|\.)?/g;function qd(i,e){i.seq.push(e),i.map[e.id]=e}function tv(i,e,t){let n=i.name,r=n.length;for(Yf.lastIndex=0;;){let s=Yf.exec(n),a=Yf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){qd(t,c===void 0?new Kf(o,i,e):new $f(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new jf(o),qd(t,d)),t=d}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tv(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var nv=37297,iv=0;function rv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zd=new je;function sv(i){ot._getMatrix(Zd,ot.workingColorSpace,i);let e=`mat3( ${Zd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+rv(i.getShaderSource(e),o)}else return s}function av(i,e){let t=sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ov={[Sf]:"Linear",[bf]:"Reinhard",[wf]:"Cineon",[Tf]:"ACESFilmic",[Ef]:"AgX",[Cf]:"Neutral",[Af]:"Custom"};function lv(i,e){let t=ov[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new F;function cv(){ot.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Da(i){return i!==""}function Kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $d(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(i){return i.replace(dv,mv)}var pv=new Map;function mv(i,e){let t=et[e];if(t===void 0){let n=pv.get(e);if(n!==void 0)t=et[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qf(t)}var gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(gv,xv)}function xv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var _v={[wa]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function vv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yv={[Ji]:"ENVMAP_TYPE_CUBE",[Lr]:"ENVMAP_TYPE_CUBE",[Ta]:"ENVMAP_TYPE_CUBE_UV"};function Mv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":yv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Sv={[Lr]:"ENVMAP_MODE_REFRACTION"};function bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Mf]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function Tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ev(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=vv(t),c=Mv(t),u=bv(t),d=Tv(t),h=Av(t),f=fv(t),g=uv(s),x=r.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Da).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(m=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?et.tonemapping_pars_fragment:"",t.toneMapping!==Hn?lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,av("linearToOutputTexel",t.outputColorSpace),cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),a=Qf(a),a=Kd(a,t),a=$d(a,t),o=Qf(o),o=Kd(o,t),o=$d(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=v+m+a,M=v+p+o,w=Yd(r,r.VERTEX_SHADER,S),T=Yd(r,r.FRAGMENT_SHADER,M);r.attachShader(x,w),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(w)||"",U=r.getShaderInfoLog(T)||"",N=L.trim(),k=D.trim(),z=U.trim(),X=!0,$=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,T);else{let le=Jd(r,w,"vertex"),ce=Jd(r,T,"fragment");We("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+le+`
`+ce)}else N!==""?qe("WebGLProgram: Program Info Log:",N):(k===""||z==="")&&($=!1);$&&(C.diagnostics={runnable:X,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}r.deleteShader(w),r.deleteShader(T),_=new Ms(r,x),y=hv(r,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(x,nv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var Cv=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}};function Rv(i,e,t,n,r,s){let a=new sa,o=new eu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,y,I,C,L){let D=C.fog,U=L.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||N,k),X=z&&z.mapping===Ta?z.image.height:null,$=f[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let le=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=le!==void 0?le.length:0,re=0;U.morphAttributes.position!==void 0&&(re=1),U.morphAttributes.normal!==void 0&&(re=2),U.morphAttributes.color!==void 0&&(re=3);let Ce,Ze,He,Z;if($){let pt=ci[$];Ce=pt.vertexShader,Ze=pt.fragmentShader}else Ce=_.vertexShader,Ze=_.fragmentShader,o.update(_),He=o.getVertexShaderID(_),Z=o.getFragmentShaderID(_);let fe=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,we=L.isBatchedMesh===!0,he=!!_.map,Qe=!!_.matcap,ze=!!z,te=!!_.aoMap,ae=!!_.lightMap,ne=!!_.bumpMap,ue=!!_.normalMap,P=!!_.displacementMap,Ne=!!_.emissiveMap,oe=!!_.metalnessMap,Re=!!_.roughnessMap,pe=_.anisotropy>0,R=_.clearcoat>0,b=_.dispersion>0,O=_.iridescence>0,q=_.sheen>0,ee=_.transmission>0,J=pe&&!!_.anisotropyMap,Pe=R&&!!_.clearcoatMap,me=R&&!!_.clearcoatNormalMap,Be=R&&!!_.clearcoatRoughnessMap,_e=O&&!!_.iridescenceMap,ie=O&&!!_.iridescenceThicknessMap,j=q&&!!_.sheenColorMap,ve=q&&!!_.sheenRoughnessMap,Ee=!!_.specularMap,Me=!!_.specularColorMap,Je=!!_.specularIntensityMap,B=ee&&!!_.transmissionMap,ge=ee&&!!_.thicknessMap,xe=!!_.gradientMap,Le=!!_.alphaMap,de=_.alphaTest>0,K=!!_.alphaHash,Ue=!!_.extensions,Ke=Hn;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let Mt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:Ze,defines:_.defines,customVertexShaderID:He,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:we,batchingColor:we&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Mr,alphaToCoverage:!!_.alphaToCoverage,map:he,matcap:Qe,envMap:ze,envMapMode:ze&&z.mapping,envMapCubeUVHeight:X,aoMap:te,lightMap:ae,bumpMap:ne,normalMap:ue,displacementMap:P,emissiveMap:Ne,normalMapObjectSpace:ue&&_.normalMapType===_d,normalMapTangentSpace:ue&&_.normalMapType===xd,metalnessMap:oe,roughnessMap:Re,anisotropy:pe,anisotropyMap:J,clearcoat:R,clearcoatMap:Pe,clearcoatNormalMap:me,clearcoatRoughnessMap:Be,dispersion:b,iridescence:O,iridescenceMap:_e,iridescenceThicknessMap:ie,sheen:q,sheenColorMap:j,sheenRoughnessMap:ve,specularMap:Ee,specularColorMap:Me,specularIntensityMap:Je,transmission:ee,transmissionMap:B,thicknessMap:ge,gradientMap:xe,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:de,alphaHash:K,combine:_.combine,mapUv:he&&g(_.map.channel),aoMapUv:te&&g(_.aoMap.channel),lightMapUv:ae&&g(_.lightMap.channel),bumpMapUv:ne&&g(_.bumpMap.channel),normalMapUv:ue&&g(_.normalMap.channel),displacementMapUv:P&&g(_.displacementMap.channel),emissiveMapUv:Ne&&g(_.emissiveMap.channel),metalnessMapUv:oe&&g(_.metalnessMap.channel),roughnessMapUv:Re&&g(_.roughnessMap.channel),anisotropyMapUv:J&&g(_.anisotropyMap.channel),clearcoatMapUv:Pe&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:me&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:j&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ve&&g(_.sheenRoughnessMap.channel),specularMapUv:Ee&&g(_.specularMap.channel),specularColorMapUv:Me&&g(_.specularColorMap.channel),specularIntensityMapUv:Je&&g(_.specularIntensityMap.channel),transmissionMapUv:B&&g(_.transmissionMap.channel),thicknessMapUv:ge&&g(_.thicknessMap.channel),alphaMapUv:Le&&g(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ue||pe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(he||Le),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:re,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:he&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&_.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function m(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(y,_),v(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function v(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function S(_){let y=f[_.type],I;if(y){let C=ci[y];I=Fd.clone(C.uniforms)}else I=_.uniforms;return I}function M(_,y){let I=u.get(y);return I!==void 0?++I.usedTimes:(I=new Ev(i,y,_,r),c.push(I),u.set(y,I)),I}function w(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:A}}function Pv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,x,m,p){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=p),e++,v}function l(h,f,g,x,m,p){let v=o(h,f,g,x,m,p);g.transmission>0?n.push(v):g.transparent===!0?r.push(v):t.push(v)}function c(h,f,g,x,m,p){let v=o(h,f,g,x,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Iv),n.length>1&&n.sort(f||ep),r.length>1&&r.sort(f||ep)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function Lv(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new tp,i.set(n,[a])):r>=s.length?(a=new tp,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new st};break;case"SpotLight":t={position:new F,direction:new F,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Uv=0;function Nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ov(i){let e=new Dv,t=Fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let r=new F,s=new _t,a=new _t;function o(c){let u=0,d=0,h=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,S=0,M=0,w=0,T=0,A=0;c.sort(Nv);for(let y=0,I=c.length;y<I;y++){let C=c[y],L=C.color,D=C.intensity,U=C.distance,N=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Dr?N=C.shadow.map.texture:N=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=L.r*D,d+=L.g*D,h+=L.b*D;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],D);A++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,X=t.get(C);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=k,f++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(L).multiplyScalar(D),k.distance=U,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[x]=k;let z=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,z.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=z.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=N,M++}x++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(L).multiplyScalar(D),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let z=C.shadow,X=t.get(C);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(D),k.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let _=n.hash;(_.directionalLength!==f||_.pointLength!==g||_.spotLength!==x||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==v||_.numPointShadows!==S||_.numSpotShadows!==M||_.numSpotMaps!==w||_.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,_.directionalLength=f,_.pointLength=g,_.spotLength=x,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=v,_.numPointShadows=S,_.numSpotShadows=M,_.numSpotMaps=w,_.numLightProbes=A,n.version=Uv++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let S=c[p];if(S.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),d++}else if(S.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function np(i){let e=new Ov(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Bv(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new np(i),e.set(r,[o])):s>=a.length?(o=new np(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Gv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ip=new _t,La=new F,Zf=new F;function Hv(i,e,t){let n=new ca,r=new Se,s=new Se,a=new Et,o=new Qo,l=new el,c={},u=t.maxTextureSize,d={[wi]:ln,[ln]:wi,[cn]:cn},h=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:kv,fragmentShader:zv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new on;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let p=this.type;this.render=function(T,A,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Zh&&(qe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=wa);let y=i.getRenderTarget(),I=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(si),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==this.type;D&&A.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(N=>N.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,N=T.length;U<N;U++){let k=T[U],z=k.shadow;if(z===void 0){qe("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let X=z.getFrameExtents();r.multiply(X),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,z.mapSize.y=s.y));let $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===gs){if(k.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new an(r.x,r.y,{format:Dr,type:oi,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new ii(r.x,r.y,Ln),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Qn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt}else k.isPointLight?(z.map=new ac(r.x),z.map.depthTexture=new qo(r.x,Tn)):(z.map=new an(r.x,r.y),z.map.depthTexture=new ii(r.x,r.y,Tn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Qn,this.type===wa?(z.map.depthTexture.compareFunction=$?nc:tc,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt);z.camera.updateProjectionMatrix()}let le=z.map.isWebGLCubeRenderTarget?6:1;for(let ce=0;ce<le;ce++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(z.map),i.clear());let re=z.getViewport(ce);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),L.viewport(a)}if(k.isPointLight){let re=z.camera,Ce=z.matrix,Ze=k.distance||re.far;Ze!==re.far&&(re.far=Ze,re.updateProjectionMatrix()),La.setFromMatrixPosition(k.matrixWorld),re.position.copy(La),Zf.copy(re.position),Zf.add(Vv[ce]),re.up.copy(Gv[ce]),re.lookAt(Zf),re.updateMatrixWorld(),Ce.makeTranslation(-La.x,-La.y,-La.z),ip.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ip,re.coordinateSystem,re.reversedDepth)}else z.updateMatrices(k);n=z.getFrustum(),M(A,_,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===gs&&v(z,_),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,I,C)};function v(T,A){let _=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new an(r.x,r.y,{format:Dr,type:oi})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,_,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,_,f,x,null)}function S(T,A,_,y){let I=null,C=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)I=C;else if(I=_.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=I.uuid,D=A.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let N=U[D];N===void 0&&(N=I.clone(),U[D]=N,A.addEventListener("dispose",w)),I=N}if(I.visible=A.visible,I.wireframe=A.wireframe,y===gs?I.side=A.shadowSide!==null?A.shadowSide:A.side:I.side=A.shadowSide!==null?A.shadowSide:d[A.side],I.alphaMap=A.alphaMap,I.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,I.map=A.map,I.clipShadows=A.clipShadows,I.clippingPlanes=A.clippingPlanes,I.clipIntersection=A.clipIntersection,I.displacementMap=A.displacementMap,I.displacementScale=A.displacementScale,I.displacementBias=A.displacementBias,I.wireframeLinewidth=A.wireframeLinewidth,I.linewidth=A.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=i.properties.get(I);L.light=_}return I}function M(T,A,_,y,I){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===gs)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let D=e.update(T),U=T.material;if(Array.isArray(U)){let N=D.groups;for(let k=0,z=N.length;k<z;k++){let X=N[k],$=U[X.materialIndex];if($&&$.visible){let le=S(T,$,y,I);T.onBeforeShadow(i,T,A,_,D,le,X),i.renderBufferDirect(_,null,D,le,T,X),T.onAfterShadow(i,T,A,_,D,le,X)}}}else if(U.visible){let N=S(T,U,y,I);T.onBeforeShadow(i,T,A,_,D,N,null),i.renderBufferDirect(_,null,D,N,T,null),T.onAfterShadow(i,T,A,_,D,N,null)}}let L=T.children;for(let D=0,U=L.length;D<U;D++)M(L[D],A,_,y,I)}function w(T){T.target.removeEventListener("dispose",w);for(let _ in c){let y=c[_],I=T.target.uuid;I in y&&(y[I].dispose(),delete y[I])}}}function Wv(i,e){function t(){let B=!1,ge=new Et,xe=null,Le=new Et(0,0,0,0);return{setMask:function(de){xe!==de&&!B&&(i.colorMask(de,de,de,de),xe=de)},setLocked:function(de){B=de},setClear:function(de,K,Ue,Ke,Mt){Mt===!0&&(de*=Ke,K*=Ke,Ue*=Ke),ge.set(de,K,Ue,Ke),Le.equals(ge)===!1&&(i.clearColor(de,K,Ue,Ke),Le.copy(ge))},reset:function(){B=!1,xe=null,Le.set(-1,0,0,0)}}}function n(){let B=!1,ge=!1,xe=null,Le=null,de=null;return{setReversed:function(K){if(ge!==K){let Ue=e.get("EXT_clip_control");K?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ge=K;let Ke=de;de=null,this.setClear(Ke)}},getReversed:function(){return ge},setTest:function(K){K?fe(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(K){xe!==K&&!B&&(i.depthMask(K),xe=K)},setFunc:function(K){if(ge&&(K=Cd[K]),Le!==K){switch(K){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=K}},setLocked:function(K){B=K},setClear:function(K){de!==K&&(de=K,ge&&(K=1-K),i.clearDepth(K))},reset:function(){B=!1,xe=null,Le=null,de=null,ge=!1}}}function r(){let B=!1,ge=null,xe=null,Le=null,de=null,K=null,Ue=null,Ke=null,Mt=null;return{setTest:function(pt){B||(pt?fe(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(pt){ge!==pt&&!B&&(i.stencilMask(pt),ge=pt)},setFunc:function(pt,pi,mi){(xe!==pt||Le!==pi||de!==mi)&&(i.stencilFunc(pt,pi,mi),xe=pt,Le=pi,de=mi)},setOp:function(pt,pi,mi){(K!==pt||Ue!==pi||Ke!==mi)&&(i.stencilOp(pt,pi,mi),K=pt,Ue=pi,Ke=mi)},setLocked:function(pt){B=pt},setClear:function(pt){Mt!==pt&&(i.clearStencil(pt),Mt=pt)},reset:function(){B=!1,ge=null,xe=null,Le=null,de=null,K=null,Ue=null,Ke=null,Mt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,S=null,M=null,w=null,T=null,A=new st(0,0,0),_=0,y=!1,I=null,C=null,L=null,D=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=z>=1):X.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=z>=2);let $=null,le={},ce=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),Ce=new Et().fromArray(ce),Ze=new Et().fromArray(re);function He(B,ge,xe,Le){let de=new Uint8Array(4),K=i.createTexture();i.bindTexture(B,K),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<xe;Ue++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ge+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return K}let Z={};Z[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(vr),ne(!1),ue(xf),fe(i.CULL_FACE),te(si);function fe(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function se(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function De(B,ge){return d[B]!==ge?(i.bindFramebuffer(B,ge),d[B]=ge,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ge),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function we(B,ge){let xe=f,Le=!1;if(B){xe=h.get(ge),xe===void 0&&(xe=[],h.set(ge,xe));let de=B.textures;if(xe.length!==de.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Ue=de.length;K<Ue;K++)xe[K]=i.COLOR_ATTACHMENT0+K;xe.length=de.length,Le=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Le=!0);Le&&i.drawBuffers(xe)}function he(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let Qe={[Hi]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};Qe[jh]=i.MIN,Qe[Qh]=i.MAX;let ze={[ed]:i.ZERO,[td]:i.ONE,[nd]:i.SRC_COLOR,[Po]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[rd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Io]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function te(B,ge,xe,Le,de,K,Ue,Ke,Mt,pt){if(B===si){x===!0&&(se(i.BLEND),x=!1);return}if(x===!1&&(fe(i.BLEND),x=!0),B!==Jh){if(B!==m||pt!==y){if((p!==Hi||M!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,M=Hi),pt)switch(B){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _f:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",B);break}else switch(B){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _f:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vf:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yf:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",B);break}v=null,S=null,w=null,T=null,A.set(0,0,0),_=0,m=B,y=pt}return}de=de||ge,K=K||xe,Ue=Ue||Le,(ge!==p||de!==M)&&(i.blendEquationSeparate(Qe[ge],Qe[de]),p=ge,M=de),(xe!==v||Le!==S||K!==w||Ue!==T)&&(i.blendFuncSeparate(ze[xe],ze[Le],ze[K],ze[Ue]),v=xe,S=Le,w=K,T=Ue),(Ke.equals(A)===!1||Mt!==_)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Mt),A.copy(Ke),_=Mt),m=B,y=!1}function ae(B,ge){B.side===cn?se(i.CULL_FACE):fe(i.CULL_FACE);let xe=B.side===ln;ge&&(xe=!xe),ne(xe),B.blending===_r&&B.transparent===!1?te(si):te(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);let Le=B.stencilWrite;o.setTest(Le),Le&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ne(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function ue(B){B!==qh?(fe(i.CULL_FACE),B!==C&&(B===xf?i.cullFace(i.BACK):B===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),C=B}function P(B){B!==L&&(k&&i.lineWidth(B),L=B)}function Ne(B,ge,xe){B?(fe(i.POLYGON_OFFSET_FILL),(D!==ge||U!==xe)&&(D=ge,U=xe,a.getReversed()&&(ge=-ge),i.polygonOffset(ge,xe))):se(i.POLYGON_OFFSET_FILL)}function oe(B){B?fe(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Re(B){B===void 0&&(B=i.TEXTURE0+N-1),$!==B&&(i.activeTexture(B),$=B)}function pe(B,ge,xe){xe===void 0&&($===null?xe=i.TEXTURE0+N-1:xe=$);let Le=le[xe];Le===void 0&&(Le={type:void 0,texture:void 0},le[xe]=Le),(Le.type!==B||Le.texture!==ge)&&($!==xe&&(i.activeTexture(xe),$=xe),i.bindTexture(B,ge||Z[B]),Le.type=B,Le.texture=ge)}function R(){let B=le[$];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(B){We("WebGLState:",B)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(B){We("WebGLState:",B)}}function q(){try{i.texSubImage2D(...arguments)}catch(B){We("WebGLState:",B)}}function ee(){try{i.texSubImage3D(...arguments)}catch(B){We("WebGLState:",B)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(B){We("WebGLState:",B)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){We("WebGLState:",B)}}function me(){try{i.texStorage2D(...arguments)}catch(B){We("WebGLState:",B)}}function Be(){try{i.texStorage3D(...arguments)}catch(B){We("WebGLState:",B)}}function _e(){try{i.texImage2D(...arguments)}catch(B){We("WebGLState:",B)}}function ie(){try{i.texImage3D(...arguments)}catch(B){We("WebGLState:",B)}}function j(B){Ce.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Ce.copy(B))}function ve(B){Ze.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ze.copy(B))}function Ee(B,ge){let xe=c.get(ge);xe===void 0&&(xe=new WeakMap,c.set(ge,xe));let Le=xe.get(B);Le===void 0&&(Le=i.getUniformBlockIndex(ge,B.name),xe.set(B,Le))}function Me(B,ge){let Le=c.get(ge).get(B);l.get(ge)!==Le&&(i.uniformBlockBinding(ge,Le,B.__bindingPointIndex),l.set(ge,Le))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},$=null,le={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,S=null,M=null,w=null,T=null,A=new st(0,0,0),_=0,y=!1,I=null,C=null,L=null,D=null,U=null,Ce.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:se,bindFramebuffer:De,drawBuffers:we,useProgram:he,setBlending:te,setMaterial:ae,setFlipSided:ne,setCullFace:ue,setLineWidth:P,setPolygonOffset:Ne,setScissorTest:oe,activeTexture:Re,bindTexture:pe,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:O,texImage2D:_e,texImage3D:ie,updateUBOMapping:Ee,uniformBlockBinding:Me,texStorage2D:me,texStorage3D:Be,texSubImage2D:q,texSubImage3D:ee,compressedTexSubImage2D:J,compressedTexSubImage3D:Pe,scissor:j,viewport:ve,reset:Je}}function Xv(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):na("canvas")}function x(R,b,O){let q=1,ee=pe(R);if((ee.width>O||ee.height>O)&&(q=O/Math.max(ee.width,ee.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(q*ee.width),Pe=Math.floor(q*ee.height);d===void 0&&(d=g(J,Pe));let me=b?g(J,Pe):d;return me.width=J,me.height=Pe,me.getContext("2d").drawImage(R,0,0,J,Pe),qe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+Pe+")."),me}else return"data"in R&&qe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,b,O,q,ee=!1){if(R!==null){if(i[R]!==void 0)return i[R];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=b;if(b===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),b===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let Pe=ee?ea:ot.getTransfer(q);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=Pe===ht?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(R,b){let O;return R?b===null||b===Tn||b===_s?O=i.DEPTH24_STENCIL8:b===Ln?O=i.DEPTH32F_STENCIL8:b===xs&&(O=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Tn||b===_s?O=i.DEPTH_COMPONENT24:b===Ln?O=i.DEPTH_COMPONENT32F:b===xs&&(O=i.DEPTH_COMPONENT16),O}function w(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==qt&&R.minFilter!==Bt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){let b=R.target;b.removeEventListener("dispose",T),_(b),b.isVideoTexture&&u.delete(b)}function A(R){let b=R.target;b.removeEventListener("dispose",A),I(b)}function _(R){let b=n.get(R);if(b.__webglInit===void 0)return;let O=R.source,q=h.get(O);if(q){let ee=q[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(R),Object.keys(q).length===0&&h.delete(O)}n.remove(R)}function y(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let O=R.source,q=h.get(O);delete q[b.__cacheKey],a.memory.textures--}function I(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let ee=0;ee<b.__webglFramebuffer[q].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[q][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=R.textures;for(let q=0,ee=O.length;q<ee;q++){let J=n.get(O[q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(R)}let C=0;function L(){C=0}function D(){let R=C;return R>=r.maxTextures&&qe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function U(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function N(R,b){let O=n.get(R);if(R.isVideoTexture&&oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let q=R.image;if(q===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,R,b);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function k(R,b){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Z(O,R,b);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function z(R,b){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Z(O,R,b);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function X(R,b){let O=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&O.__version!==R.version){fe(O,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}let $={[yr]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},le={[qt]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},ce={[vd]:i.NEVER,[wd]:i.ALWAYS,[yd]:i.LESS,[tc]:i.LEQUAL,[Md]:i.EQUAL,[nc]:i.GEQUAL,[Sd]:i.GREATER,[bd]:i.NOTEQUAL};function re(R,b){if(b.type===Ln&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Bt||b.magFilter===ml||b.magFilter===Aa||b.magFilter===ai||b.minFilter===Bt||b.minFilter===ml||b.minFilter===Aa||b.minFilter===ai)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,le[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qt||b.minFilter!==Aa&&b.minFilter!==ai||b.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ce(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));let q=b.source,ee=h.get(q);ee===void 0&&(ee={},h.set(q,ee));let J=U(b);if(J!==R.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[J].usedTimes++;let Pe=ee[R.__cacheKey];Pe!==void 0&&(ee[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(b)),R.__cacheKey=J,R.__webglTexture=ee[J].texture}return O}function Ze(R,b,O){return Math.floor(Math.floor(R/O)/b)}function He(R,b,O,q){let J=R.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,O,q,b.data);else{J.sort((ie,j)=>ie.start-j.start);let Pe=0;for(let ie=1;ie<J.length;ie++){let j=J[Pe],ve=J[ie],Ee=j.start+j.count,Me=Ze(ve.start,b.width,4),Je=Ze(j.start,b.width,4);ve.start<=Ee+1&&Me===Je&&Ze(ve.start+ve.count-1,b.width,4)===Me?j.count=Math.max(j.count,ve.start+ve.count-j.start):(++Pe,J[Pe]=ve)}J.length=Pe+1;let me=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ie=0,j=J.length;ie<j;ie++){let ve=J[ie],Ee=Math.floor(ve.start/4),Me=Math.ceil(ve.count/4),Je=Ee%b.width,B=Math.floor(Ee/b.width),ge=Me,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Je,B,ge,xe,O,q,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function Z(R,b,O){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);let ee=Ce(R,b),J=b.source;t.bindTexture(q,R.__webglTexture,i.TEXTURE0+O);let Pe=n.get(J);if(J.version!==Pe.__version||ee===!0){t.activeTexture(i.TEXTURE0+O);let me=ot.getPrimaries(ot.workingColorSpace),Be=b.colorSpace===Ei?null:ot.getPrimaries(b.colorSpace),_e=b.colorSpace===Ei||me===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ie=x(b.image,!1,r.maxTextureSize);ie=Re(b,ie);let j=s.convert(b.format,b.colorSpace),ve=s.convert(b.type),Ee=S(b.internalFormat,j,ve,b.colorSpace,b.isVideoTexture);re(q,b);let Me,Je=b.mipmaps,B=b.isVideoTexture!==!0,ge=Pe.__version===void 0||ee===!0,xe=J.dataReady,Le=w(b,ie);if(b.isDepthTexture)Ee=M(b.format===Ki,b.type),ge&&(B?t.texStorage2D(i.TEXTURE_2D,1,Ee,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ee,ie.width,ie.height,0,j,ve,null));else if(b.isDataTexture)if(Je.length>0){B&&ge&&t.texStorage2D(i.TEXTURE_2D,Le,Ee,Je[0].width,Je[0].height);for(let de=0,K=Je.length;de<K;de++)Me=Je[de],B?xe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Me.width,Me.height,j,ve,Me.data):t.texImage2D(i.TEXTURE_2D,de,Ee,Me.width,Me.height,0,j,ve,Me.data);b.generateMipmaps=!1}else B?(ge&&t.texStorage2D(i.TEXTURE_2D,Le,Ee,ie.width,ie.height),xe&&He(b,ie,j,ve)):t.texImage2D(i.TEXTURE_2D,0,Ee,ie.width,ie.height,0,j,ve,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){B&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ee,Je[0].width,Je[0].height,ie.depth);for(let de=0,K=Je.length;de<K;de++)if(Me=Je[de],b.format!==gn)if(j!==null)if(B){if(xe)if(b.layerUpdates.size>0){let Ue=Gf(Me.width,Me.height,b.format,b.type);for(let Ke of b.layerUpdates){let Mt=Me.data.subarray(Ke*Ue/Me.data.BYTES_PER_ELEMENT,(Ke+1)*Ue/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ke,Me.width,Me.height,1,j,Mt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Me.width,Me.height,ie.depth,j,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ee,Me.width,Me.height,ie.depth,0,Me.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Me.width,Me.height,ie.depth,j,ve,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ee,Me.width,Me.height,ie.depth,0,j,ve,Me.data)}else{B&&ge&&t.texStorage2D(i.TEXTURE_2D,Le,Ee,Je[0].width,Je[0].height);for(let de=0,K=Je.length;de<K;de++)Me=Je[de],b.format!==gn?j!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Me.width,Me.height,j,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ee,Me.width,Me.height,0,Me.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?xe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Me.width,Me.height,j,ve,Me.data):t.texImage2D(i.TEXTURE_2D,de,Ee,Me.width,Me.height,0,j,ve,Me.data)}else if(b.isDataArrayTexture)if(B){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ee,ie.width,ie.height,ie.depth),xe)if(b.layerUpdates.size>0){let de=Gf(ie.width,ie.height,b.format,b.type);for(let K of b.layerUpdates){let Ue=ie.data.subarray(K*de/ie.data.BYTES_PER_ELEMENT,(K+1)*de/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,j,ve,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,j,ve,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,ie.width,ie.height,ie.depth,0,j,ve,ie.data);else if(b.isData3DTexture)B?(ge&&t.texStorage3D(i.TEXTURE_3D,Le,Ee,ie.width,ie.height,ie.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,j,ve,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,ie.width,ie.height,ie.depth,0,j,ve,ie.data);else if(b.isFramebufferTexture){if(ge)if(B)t.texStorage2D(i.TEXTURE_2D,Le,Ee,ie.width,ie.height);else{let de=ie.width,K=ie.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Ee,de,K,0,j,ve,null),de>>=1,K>>=1}}else if(Je.length>0){if(B&&ge){let de=pe(Je[0]);t.texStorage2D(i.TEXTURE_2D,Le,Ee,de.width,de.height)}for(let de=0,K=Je.length;de<K;de++)Me=Je[de],B?xe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,j,ve,Me):t.texImage2D(i.TEXTURE_2D,de,Ee,j,ve,Me);b.generateMipmaps=!1}else if(B){if(ge){let de=pe(ie);t.texStorage2D(i.TEXTURE_2D,Le,Ee,de.width,de.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,j,ve,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ee,j,ve,ie);m(b)&&p(q),Pe.__version=J.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function fe(R,b,O){if(b.image.length!==6)return;let q=Ce(R,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);let J=n.get(ee);if(ee.version!==J.__version||q===!0){t.activeTexture(i.TEXTURE0+O);let Pe=ot.getPrimaries(ot.workingColorSpace),me=b.colorSpace===Ei?null:ot.getPrimaries(b.colorSpace),Be=b.colorSpace===Ei||Pe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,j=[];for(let K=0;K<6;K++)!_e&&!ie?j[K]=x(b.image[K],!0,r.maxCubemapSize):j[K]=ie?b.image[K].image:b.image[K],j[K]=Re(b,j[K]);let ve=j[0],Ee=s.convert(b.format,b.colorSpace),Me=s.convert(b.type),Je=S(b.internalFormat,Ee,Me,b.colorSpace),B=b.isVideoTexture!==!0,ge=J.__version===void 0||q===!0,xe=ee.dataReady,Le=w(b,ve);re(i.TEXTURE_CUBE_MAP,b);let de;if(_e){B&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Je,ve.width,ve.height);for(let K=0;K<6;K++){de=j[K].mipmaps;for(let Ue=0;Ue<de.length;Ue++){let Ke=de[Ue];b.format!==gn?Ee!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue,0,0,Ke.width,Ke.height,Ee,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue,Je,Ke.width,Ke.height,0,Ke.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue,0,0,Ke.width,Ke.height,Ee,Me,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue,Je,Ke.width,Ke.height,0,Ee,Me,Ke.data)}}}else{if(de=b.mipmaps,B&&ge){de.length>0&&Le++;let K=pe(j[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Je,K.width,K.height)}for(let K=0;K<6;K++)if(ie){B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,j[K].width,j[K].height,Ee,Me,j[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Je,j[K].width,j[K].height,0,Ee,Me,j[K].data);for(let Ue=0;Ue<de.length;Ue++){let Mt=de[Ue].image[K].image;B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue+1,0,0,Mt.width,Mt.height,Ee,Me,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue+1,Je,Mt.width,Mt.height,0,Ee,Me,Mt.data)}}else{B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ee,Me,j[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Je,Ee,Me,j[K]);for(let Ue=0;Ue<de.length;Ue++){let Ke=de[Ue];B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue+1,0,0,Ee,Me,Ke.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue+1,Je,Ee,Me,Ke.image[K])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),J.__version=ee.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function se(R,b,O,q,ee,J){let Pe=s.convert(O.format,O.colorSpace),me=s.convert(O.type),Be=S(O.internalFormat,Pe,me,O.colorSpace),_e=n.get(b),ie=n.get(O);if(ie.__renderTarget=b,!_e.__hasExternalTextures){let j=Math.max(1,b.width>>J),ve=Math.max(1,b.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,Be,j,ve,b.depth,0,Pe,me,null):t.texImage2D(ee,J,Be,j,ve,0,Pe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ne(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ee,ie.__webglTexture,0,P(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ee,ie.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(R,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let q=b.depthTexture,ee=q&&q.isDepthTexture?q.type:null,J=M(b.stencilBuffer,ee),Pe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ne(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(b),J,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let q=b.textures;for(let ee=0;ee<q.length;ee++){let J=q[ee],Pe=s.convert(J.format,J.colorSpace),me=s.convert(J.type),Be=S(J.internalFormat,Pe,me,J.colorSpace);Ne(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(b),Be,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(b),Be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Be,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(R,b,O){let q=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(b.depthTexture);if(ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,b.depthTexture.addEventListener("dispose",T)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),re(i.TEXTURE_CUBE_MAP,b.depthTexture);let _e=s.convert(b.depthTexture.format),ie=s.convert(b.depthTexture.type),j;b.depthTexture.format===Qn?j=i.DEPTH_COMPONENT24:b.depthTexture.format===Ki&&(j=i.DEPTH24_STENCIL8);for(let ve=0;ve<6;ve++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,j,b.width,b.height,0,_e,ie,null)}}else N(b.depthTexture,0);let J=ee.__webglTexture,Pe=P(b),me=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,Be=b.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qn)Ne(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,me,J,0,Pe):i.framebufferTexture2D(i.FRAMEBUFFER,Be,me,J,0);else if(b.depthTexture.format===Ki)Ne(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,me,J,0,Pe):i.framebufferTexture2D(i.FRAMEBUFFER,Be,me,J,0);else throw new Error("Unknown depthTexture format")}function he(R){let b=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",ee)};q.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let q=0;q<6;q++)we(b.__webglFramebuffer[q],R,q);else{let q=R.texture.mipmaps;q&&q.length>0?we(b.__webglFramebuffer[0],R,0):we(b.__webglFramebuffer,R,0)}else if(O){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),De(b.__webglDepthbuffer[q],R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),De(b.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(R,b,O){let q=n.get(R);b!==void 0&&se(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&he(R)}function ze(R){let b=R.texture,O=n.get(R),q=n.get(b);R.addEventListener("dispose",A);let ee=R.textures,J=R.isWebGLCubeRenderTarget===!0,Pe=ee.length>1;if(Pe||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,a.memory.textures++),J){O.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[me]=[];for(let Be=0;Be<b.mipmaps.length;Be++)O.__webglFramebuffer[me][Be]=i.createFramebuffer()}else O.__webglFramebuffer[me]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)O.__webglFramebuffer[me]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let me=0,Be=ee.length;me<Be;me++){let _e=n.get(ee[me]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ne(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let me=0;me<ee.length;me++){let Be=ee[me];O.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[me]);let _e=s.convert(Be.format,Be.colorSpace),ie=s.convert(Be.type),j=S(Be.internalFormat,_e,ie,Be.colorSpace,R.isXRRenderTarget===!0),ve=P(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,j,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,O.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),De(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),re(i.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)se(O.__webglFramebuffer[me][Be],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be);else se(O.__webglFramebuffer[me],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let me=0,Be=ee.length;me<Be;me++){let _e=ee[me],ie=n.get(_e),j=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),re(j,_e),se(O.__webglFramebuffer,R,_e,i.COLOR_ATTACHMENT0+me,j,0),m(_e)&&p(j)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,q.__webglTexture),re(me,b),b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)se(O.__webglFramebuffer[Be],R,b,i.COLOR_ATTACHMENT0,me,Be);else se(O.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,me,0);m(b)&&p(me),t.unbindTexture()}R.depthBuffer&&he(R)}function te(R){let b=R.textures;for(let O=0,q=b.length;O<q;O++){let ee=b[O];if(m(ee)){let J=v(R),Pe=n.get(ee).__webglTexture;t.bindTexture(J,Pe),p(J),t.unbindTexture()}}}let ae=[],ne=[];function ue(R){if(R.samples>0){if(Ne(R)===!1){let b=R.textures,O=R.width,q=R.height,ee=i.COLOR_BUFFER_BIT,J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),me=b.length>1;if(me)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Be=R.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[_e]);let ie=n.get(b[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,ee,i.NEAREST),l===!0&&(ae.length=0,ne.length=0,ae.push(i.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ae.push(J),ne.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[_e]);let ie=n.get(b[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function P(R){return Math.min(r.maxSamples,R.samples)}function Ne(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function oe(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Re(R,b){let O=R.colorSpace,q=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Mr&&O!==Ei&&(ot.getTransfer(O)===ht?(q!==gn||ee!==wn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",O)),b}function pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=z,this.setTextureCube=X,this.rebindTextures=Qe,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function qv(i,e){function t(n,r=Ei){let s,a=ot.getTransfer(r);if(n===wn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return i.BYTE;if(n===If)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===Ff)return i.ALPHA;if(n===Uf)return i.RGB;if(n===gn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===Dr)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Ea||n===Ca||n===Ra||n===Pa)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===wl||n===Tl||n===Al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===El||n===Cl)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return s.COMPRESSED_R11_EAC;if(n===Il)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ll)return s.COMPRESSED_RG11_EAC;if(n===Dl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ul||n===Nl||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===Kl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zl)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===jl||n===Ql||n===ec)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===$l)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:Yv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Ti{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new nu,p={},v=t.getContextAttributes(),S=null,M=null,w=[],T=[],A=new Se,_=null,y=new tn;y.viewport=new Et;let I=new tn;I.viewport=new Et;let C=[y,I],L=new hl,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=w[Z];return fe===void 0&&(fe=new hs,w[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=w[Z];return fe===void 0&&(fe=new hs,w[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=w[Z];return fe===void 0&&(fe=new hs,w[Z]=fe),fe.getHandSpace()};function N(Z){let fe=T.indexOf(Z.inputSource);if(fe===-1)return;let se=w[fe];se!==void 0&&(se.update(Z.inputSource,Z.frame,c||a),se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",z);for(let Z=0;Z<w.length;Z++){let fe=T[Z];fe!==null&&(T[Z]=null,w[Z].disconnect(fe))}D=null,U=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(S),f=null,h=null,d=null,r=null,M=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",k),r.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,De=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?Ki:Qn,De=v.stencil?_s:Tn);let he={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(he),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new an(h.textureWidth,h.textureHeight,{format:gn,type:wn,depthTexture:new ii(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new an(f.framebufferWidth,f.framebufferHeight,{format:gn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),He.setContext(r),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Z){for(let fe=0;fe<Z.removed.length;fe++){let se=Z.removed[fe],De=T.indexOf(se);De>=0&&(T[De]=null,w[De].disconnect(se))}for(let fe=0;fe<Z.added.length;fe++){let se=Z.added[fe],De=T.indexOf(se);if(De===-1){for(let he=0;he<w.length;he++)if(he>=T.length){T.push(se),De=he;break}else if(T[he]===null){T[he]=se,De=he;break}if(De===-1)break}let we=w[De];we&&we.connect(se)}}let X=new F,$=new F;function le(Z,fe,se){X.setFromMatrixPosition(fe.matrixWorld),$.setFromMatrixPosition(se.matrixWorld);let De=X.distanceTo($),we=fe.projectionMatrix.elements,he=se.projectionMatrix.elements,Qe=we[14]/(we[10]-1),ze=we[14]/(we[10]+1),te=(we[9]+1)/we[5],ae=(we[9]-1)/we[5],ne=(we[8]-1)/we[0],ue=(he[8]+1)/he[0],P=Qe*ne,Ne=Qe*ue,oe=De/(-ne+ue),Re=oe*-ne;if(fe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Re),Z.translateZ(oe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),we[10]===-1)Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let pe=Qe+oe,R=ze+oe,b=P-Re,O=Ne+(De-Re),q=te*ze/R*pe,ee=ae*ze/R*pe;Z.projectionMatrix.makePerspective(b,O,q,ee,pe,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ce(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let fe=Z.near,se=Z.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(se=m.depthFar)),L.near=I.near=y.near=fe,L.far=I.far=y.far=se,(D!==L.near||U!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,U=L.far),L.layers.mask=Z.layers.mask|6,y.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let De=Z.parent,we=L.cameras;ce(L,De);for(let he=0;he<we.length;he++)ce(we[he],De);we.length===2?le(L,y,I):L.projectionMatrix.copy(y.projectionMatrix),re(Z,L,De)};function re(Z,fe,se){se===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let Ce=null;function Ze(Z,fe){if(u=fe.getViewerPose(c||a),g=fe,u!==null){let se=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let De=!1;se.length!==L.cameras.length&&(L.cameras.length=0,De=!0);for(let ze=0;ze<se.length;ze++){let te=se[ze],ae=null;if(f!==null)ae=f.getViewport(te);else{let ue=d.getViewSubImage(h,te);ae=ue.viewport,ze===0&&(e.setRenderTargetTextures(M,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(M))}let ne=C[ze];ne===void 0&&(ne=new tn,ne.layers.enable(ze),ne.viewport=new Et,C[ze]=ne),ne.matrix.fromArray(te.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(te.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ae.x,ae.y,ae.width,ae.height),ze===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),De===!0&&L.cameras.push(ne)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let ze=d.getDepthInformation(se[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,r.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let ze=0;ze<se.length;ze++){let te=se[ze].camera;if(te){let ae=p[te];ae||(ae=new ha,p[te]=ae);let ne=d.getCameraImage(te);ae.sourceTexture=ne}}}}for(let se=0;se<w.length;se++){let De=T[se],we=w[se];De!==null&&we!==void 0&&we.update(De,fe,c||a)}Ce&&Ce(Z,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let He=new rp;He.setAnimationLoop(Ze),this.setAnimationLoop=function(Z){Ce=Z},this.dispose=function(){}}},Nr=new ti,Jv=new _t;function Kv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,S,M){p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,Nr.copy(M),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),m.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(Nr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $v(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let M=S.program;n.uniformBlockBinding(v,M)}function c(v,S){let M=r[v.id];M===void 0&&(g(v),M=u(v),r[v.id]=M,v.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(v,w);let T=e.render.frame;s[v.id]!==T&&(h(v),s[v.id]=T)}function u(v){let S=d();v.__bindingPointIndex=S;let M=i.createBuffer(),w=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return We("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let S=r[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,A=M.length;T<A;T++){let _=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,I=_.length;y<I;y++){let C=_[y];if(f(C,T,y,w)===!0){let L=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],U=0;for(let N=0;N<D.length;N++){let k=D[N],z=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+U,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,S,M,w){let T=v.value,A=S+"_"+M;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let _=w[A];if(typeof T=="number"||typeof T=="boolean"){if(_!==T)return w[A]=T,!0}else if(_.equals(T)===!1)return _.copy(T),!0}return!1}function g(v){let S=v.uniforms,M=0,w=16;for(let A=0,_=S.length;A<_;A++){let y=Array.isArray(S[A])?S[A]:[S[A]];for(let I=0,C=y.length;I<C;I++){let L=y[I],D=Array.isArray(L.value)?L.value:[L.value];for(let U=0,N=D.length;U<N;U++){let k=D[U],z=x(k),X=M%w,$=X%z.boundary,le=X+$;M+=$,le!==0&&w-le<z.storage&&(M+=w-le),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=z.storage}}}let T=M%w;return T>0&&(M+=w-T),v.__size=M,v.__cache={},this}function x(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):qe("WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){let S=v.target;S.removeEventListener("dispose",m);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let v in r)i.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Qv(){return li===null&&(li=new Tr(jv,16,16,Dr,oi),li.name="DFG_LUT",li.minFilter=Bt,li.magFilter=Bt,li.wrapS=jn,li.wrapT=jn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var oc=class{constructor(e={}){let{canvas:t=Td(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,m=new Set([Sl,Ml,yl]),p=new Set([wn,Tn,xs,_s,xl,_l]),v=new Uint32Array(4),S=new Int32Array(4),M=null,w=null,T=[],A=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,I=!1;this._outputColorSpace=Mn;let C=0,L=0,D=null,U=-1,N=null,k=new Et,z=new Et,X=null,$=new st(0),le=0,ce=t.width,re=t.height,Ce=1,Ze=null,He=null,Z=new Et(0,0,ce,re),fe=new Et(0,0,ce,re),se=!1,De=new ca,we=!1,he=!1,Qe=new _t,ze=new F,te=new Et,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ue(){return D===null?Ce:1}let P=n;function Ne(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Mt,!1),P===null){let G="webgl2";if(P=Ne(G,E),P===null)throw Ne(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw We("WebGLRenderer: "+E.message),E}let oe,Re,pe,R,b,O,q,ee,J,Pe,me,Be,_e,ie,j,ve,Ee,Me,Je,B,ge,xe,Le;function de(){oe=new o_(P),oe.init(),ge=new qv(P,oe),Re=new Qx(P,oe,e,ge),pe=new Wv(P,oe),Re.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),R=new f_(P),b=new Pv,O=new Xv(P,oe,pe,b,Re,ge,R),q=new a_(y),ee=new mg(P),xe=new $x(P,ee),J=new l_(P,ee,R,xe),Pe=new h_(P,J,ee,xe,R),Me=new u_(P,Re,O),j=new e_(b),me=new Rv(y,q,oe,Re,xe,j),Be=new Kv(y,b),_e=new Lv,ie=new Bv(oe),Ee=new Kx(y,q,pe,Pe,g,l),ve=new Hv(y,Pe,Re),Le=new $v(P,R,Re,pe),Je=new jx(P,oe,R),B=new c_(P,oe,R),R.programs=me.programs,y.capabilities=Re,y.extensions=oe,y.properties=b,y.renderLists=_e,y.shadowMap=ve,y.state=pe,y.info=R}de(),x!==wn&&(_=new p_(x,t.width,t.height,r,s));let K=new iu(y,P);this.xr=K,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(E){E!==void 0&&(Ce=E,this.setSize(ce,re,!1))},this.getSize=function(E){return E.set(ce,re)},this.setSize=function(E,G,Y=!0){if(K.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=E,re=G,t.width=Math.floor(E*Ce),t.height=Math.floor(G*Ce),Y===!0&&(t.style.width=E+"px",t.style.height=G+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(ce*Ce,re*Ce).floor()},this.setDrawingBufferSize=function(E,G,Y){ce=E,re=G,Ce=Y,t.width=Math.floor(E*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(x===wn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(Z)},this.setViewport=function(E,G,Y,W){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,G,Y,W),pe.viewport(k.copy(Z).multiplyScalar(Ce).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,G,Y,W){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,G,Y,W),pe.scissor(z.copy(fe).multiplyScalar(Ce).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){pe.setScissorTest(se=E)},this.setOpaqueSort=function(E){Ze=E},this.setTransparentSort=function(E){He=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Y=!0){let W=0;if(E){let H=!1;if(D!==null){let Te=D.texture.format;H=m.has(Te)}if(H){let Te=D.texture.type,Ie=p.has(Te),Ae=Ee.getClearColor(),Oe=Ee.getClearAlpha(),Ve=Ae.r,$e=Ae.g,nt=Ae.b;Ie?(v[0]=Ve,v[1]=$e,v[2]=nt,v[3]=Oe,P.clearBufferuiv(P.COLOR,0,v)):(S[0]=Ve,S[1]=$e,S[2]=nt,S[3]=Oe,P.clearBufferiv(P.COLOR,0,S))}else W|=P.COLOR_BUFFER_BIT}G&&(W|=P.DEPTH_BUFFER_BIT),Y&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Mt,!1),Ee.dispose(),_e.dispose(),ie.dispose(),b.dispose(),q.dispose(),Pe.dispose(),xe.dispose(),Le.dispose(),me.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ju),K.removeEventListener("sessionend",Ku),nr.stop()};function Ue(E){E.preventDefault(),Of("WebGLRenderer: Context Lost."),I=!0}function Ke(){Of("WebGLRenderer: Context Restored."),I=!1;let E=R.autoReset,G=ve.enabled,Y=ve.autoUpdate,W=ve.needsUpdate,H=ve.type;de(),R.autoReset=E,ve.enabled=G,ve.autoUpdate=Y,ve.needsUpdate=W,ve.type=H}function Mt(E){We("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){let G=E.target;G.removeEventListener("dispose",pt),pi(G)}function pi(E){mi(E),b.remove(E)}function mi(E){let G=b.get(E).programs;G!==void 0&&(G.forEach(function(Y){me.releaseProgram(Y)}),E.isShaderMaterial&&me.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Y,W,H,Te){G===null&&(G=ae);let Ie=H.isMesh&&H.matrixWorld.determinant()<0,Ae=Kp(E,G,Y,W,H);pe.setMaterial(W,Ie);let Oe=Y.index,Ve=1;if(W.wireframe===!0){if(Oe=J.getWireframeAttribute(Y),Oe===void 0)return;Ve=2}let $e=Y.drawRange,nt=Y.attributes.position,Ge=$e.start*Ve,mt=($e.start+$e.count)*Ve;Te!==null&&(Ge=Math.max(Ge,Te.start*Ve),mt=Math.min(mt,(Te.start+Te.count)*Ve)),Oe!==null?(Ge=Math.max(Ge,0),mt=Math.min(mt,Oe.count)):nt!=null&&(Ge=Math.max(Ge,0),mt=Math.min(mt,nt.count));let Lt=mt-Ge;if(Lt<0||Lt===1/0)return;xe.setup(H,W,Ae,Y,Oe);let Rt,gt=Je;if(Oe!==null&&(Rt=ee.get(Oe),gt=B,gt.setIndex(Rt)),H.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*ue()),gt.setMode(P.LINES)):gt.setMode(P.TRIANGLES);else if(H.isLine){let jt=W.linewidth;jt===void 0&&(jt=1),pe.setLineWidth(jt*ue()),H.isLineSegments?gt.setMode(P.LINES):H.isLineLoop?gt.setMode(P.LINE_LOOP):gt.setMode(P.LINE_STRIP)}else H.isPoints?gt.setMode(P.POINTS):H.isSprite&&gt.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ia("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))gt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let jt=H._multiDrawStarts,ke=H._multiDrawCounts,xn=H._multiDrawCount,ft=Oe?ee.get(Oe).bytesPerElement:1,Un=b.get(W).currentProgram.getUniforms();for(let Yn=0;Yn<xn;Yn++)Un.setValue(P,"_gl_DrawID",Yn),gt.render(jt[Yn]/ft,ke[Yn])}else if(H.isInstancedMesh)gt.renderInstances(Ge,Lt,H.count);else if(Y.isInstancedBufferGeometry){let jt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,jt);gt.renderInstances(Ge,Lt,ke)}else gt.render(Ge,Lt)};function Zu(E,G,Y){E.transparent===!0&&E.side===cn&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,Ja(E,G,Y),E.side=wi,E.needsUpdate=!0,Ja(E,G,Y),E.side=cn):Ja(E,G,Y)}this.compile=function(E,G,Y=null){Y===null&&(Y=E),w=ie.get(Y),w.init(G),A.push(w),Y.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),E!==Y&&E.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights();let W=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Te=H.material;if(Te)if(Array.isArray(Te))for(let Ie=0;Ie<Te.length;Ie++){let Ae=Te[Ie];Zu(Ae,Y,H),W.add(Ae)}else Zu(Te,Y,H),W.add(Te)}),w=A.pop(),W},this.compileAsync=function(E,G,Y=null){let W=this.compile(E,G,Y);return new Promise(H=>{function Te(){if(W.forEach(function(Ie){b.get(Ie).currentProgram.isReady()&&W.delete(Ie)}),W.size===0){H(E);return}setTimeout(Te,10)}oe.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let wc=null;function Jp(E){wc&&wc(E)}function Ju(){nr.stop()}function Ku(){nr.start()}let nr=new rp;nr.setAnimationLoop(Jp),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(E){wc=E,K.setAnimationLoop(E),E===null?nr.stop():nr.start()},K.addEventListener("sessionstart",Ju),K.addEventListener("sessionend",Ku),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;let Y=K.enabled===!0&&K.isPresenting===!0,W=_!==null&&(D===null||Y)&&_.begin(y,D);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(G),G=K.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,G,D),w=ie.get(E,A.length),w.init(G),A.push(w),Qe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),De.setFromProjectionMatrix(Qe,Vn,G.reversedDepth),he=this.localClippingEnabled,we=j.init(this.clippingPlanes,he),M=_e.get(E,T.length),M.init(),T.push(M),K.enabled===!0&&K.isPresenting===!0){let Ie=y.xr.getDepthSensingMesh();Ie!==null&&Tc(Ie,G,-1/0,y.sortObjects)}Tc(E,G,0,y.sortObjects),M.finish(),y.sortObjects===!0&&M.sort(Ze,He),ne=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ne&&Ee.addToRenderList(M,E),this.info.render.frame++,we===!0&&j.beginShadows();let H=w.state.shadowsArray;if(ve.render(H,E,G),we===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&_.hasRenderPass())===!1){let Ie=M.opaque,Ae=M.transmissive;if(w.setupLights(),G.isArrayCamera){let Oe=G.cameras;if(Ae.length>0)for(let Ve=0,$e=Oe.length;Ve<$e;Ve++){let nt=Oe[Ve];ju(Ie,Ae,E,nt)}ne&&Ee.render(E);for(let Ve=0,$e=Oe.length;Ve<$e;Ve++){let nt=Oe[Ve];$u(M,E,nt,nt.viewport)}}else Ae.length>0&&ju(Ie,Ae,E,G),ne&&Ee.render(E),$u(M,E,G)}D!==null&&L===0&&(O.updateMultisampleRenderTarget(D),O.updateRenderTargetMipmap(D)),W&&_.end(y),E.isScene===!0&&E.onAfterRender(y,E,G),xe.resetDefaultState(),U=-1,N=null,A.pop(),A.length>0?(w=A[A.length-1],we===!0&&j.setGlobalState(y.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?M=T[T.length-1]:M=null};function Tc(E,G,Y,W){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||De.intersectsSprite(E)){W&&te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Qe);let Ie=Pe.update(E),Ae=E.material;Ae.visible&&M.push(E,Ie,Ae,Y,te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||De.intersectsObject(E))){let Ie=Pe.update(E),Ae=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),te.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),te.copy(Ie.boundingSphere.center)),te.applyMatrix4(E.matrixWorld).applyMatrix4(Qe)),Array.isArray(Ae)){let Oe=Ie.groups;for(let Ve=0,$e=Oe.length;Ve<$e;Ve++){let nt=Oe[Ve],Ge=Ae[nt.materialIndex];Ge&&Ge.visible&&M.push(E,Ie,Ge,Y,te.z,nt)}}else Ae.visible&&M.push(E,Ie,Ae,Y,te.z,null)}}let Te=E.children;for(let Ie=0,Ae=Te.length;Ie<Ae;Ie++)Tc(Te[Ie],G,Y,W)}function $u(E,G,Y,W){let{opaque:H,transmissive:Te,transparent:Ie}=E;w.setupLightsView(Y),we===!0&&j.setGlobalState(y.clippingPlanes,Y),W&&pe.viewport(k.copy(W)),H.length>0&&Za(H,G,Y),Te.length>0&&Za(Te,G,Y),Ie.length>0&&Za(Ie,G,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ju(E,G,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Ge=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new an(1,1,{generateMipmaps:!0,type:Ge?oi:wn,minFilter:ai,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Te=w.state.transmissionRenderTarget[W.id],Ie=W.viewport||k;Te.setSize(Ie.z*y.transmissionResolutionScale,Ie.w*y.transmissionResolutionScale);let Ae=y.getRenderTarget(),Oe=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(Te),y.getClearColor($),le=y.getClearAlpha(),le<1&&y.setClearColor(16777215,.5),y.clear(),ne&&Ee.render(Y);let $e=y.toneMapping;y.toneMapping=Hn;let nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),we===!0&&j.setGlobalState(y.clippingPlanes,W),Za(E,Y,W),O.updateMultisampleRenderTarget(Te),O.updateRenderTargetMipmap(Te),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let mt=0,Lt=G.length;mt<Lt;mt++){let Rt=G[mt],{object:gt,geometry:jt,material:ke,group:xn}=Rt;if(ke.side===cn&&gt.layers.test(W.layers)){let ft=ke.side;ke.side=ln,ke.needsUpdate=!0,Qu(gt,Y,W,jt,ke,xn),ke.side=ft,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(O.updateMultisampleRenderTarget(Te),O.updateRenderTargetMipmap(Te))}y.setRenderTarget(Ae,Oe,Ve),y.setClearColor($,le),nt!==void 0&&(W.viewport=nt),y.toneMapping=$e}function Za(E,G,Y){let W=G.isScene===!0?G.overrideMaterial:null;for(let H=0,Te=E.length;H<Te;H++){let Ie=E[H],{object:Ae,geometry:Oe,group:Ve}=Ie,$e=Ie.material;$e.allowOverride===!0&&W!==null&&($e=W),Ae.layers.test(Y.layers)&&Qu(Ae,G,Y,Oe,$e,Ve)}}function Qu(E,G,Y,W,H,Te){E.onBeforeRender(y,G,Y,W,H,Te),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(y,G,Y,W,E,Te),H.transparent===!0&&H.side===cn&&H.forceSinglePass===!1?(H.side=ln,H.needsUpdate=!0,y.renderBufferDirect(Y,G,W,H,E,Te),H.side=wi,H.needsUpdate=!0,y.renderBufferDirect(Y,G,W,H,E,Te),H.side=cn):y.renderBufferDirect(Y,G,W,H,E,Te),E.onAfterRender(y,G,Y,W,H,Te)}function Ja(E,G,Y){G.isScene!==!0&&(G=ae);let W=b.get(E),H=w.state.lights,Te=w.state.shadowsArray,Ie=H.state.version,Ae=me.getParameters(E,H.state,Te,G,Y),Oe=me.getProgramCacheKey(Ae),Ve=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,W.fog=G.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=q.get(E.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",pt),Ve=new Map,W.programs=Ve);let nt=Ve.get(Oe);if(nt!==void 0){if(W.currentProgram===nt&&W.lightsStateVersion===Ie)return th(E,Ae),nt}else Ae.uniforms=me.getUniforms(E),E.onBeforeCompile(Ae,y),nt=me.acquireProgram(Ae,Oe),Ve.set(Oe,nt),W.uniforms=Ae.uniforms;let Ge=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=j.uniform),th(E,Ae),W.needsLights=jp(E),W.lightsStateVersion=Ie,W.needsLights&&(Ge.ambientLightColor.value=H.state.ambient,Ge.lightProbe.value=H.state.probe,Ge.directionalLights.value=H.state.directional,Ge.directionalLightShadows.value=H.state.directionalShadow,Ge.spotLights.value=H.state.spot,Ge.spotLightShadows.value=H.state.spotShadow,Ge.rectAreaLights.value=H.state.rectArea,Ge.ltc_1.value=H.state.rectAreaLTC1,Ge.ltc_2.value=H.state.rectAreaLTC2,Ge.pointLights.value=H.state.point,Ge.pointLightShadows.value=H.state.pointShadow,Ge.hemisphereLights.value=H.state.hemi,Ge.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ge.spotLightMatrix.value=H.state.spotLightMatrix,Ge.spotLightMap.value=H.state.spotLightMap,Ge.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=nt,W.uniformsList=null,nt}function eh(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Ms.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function th(E,G){let Y=b.get(E);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Kp(E,G,Y,W,H){G.isScene!==!0&&(G=ae),O.resetTextureUnits();let Te=G.fog,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?G.environment:null,Ae=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Mr,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=q.get(W.envMap||Ie,Oe),$e=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,nt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ge=!!Y.morphAttributes.position,mt=!!Y.morphAttributes.normal,Lt=!!Y.morphAttributes.color,Rt=Hn;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,jt=gt!==void 0?gt.length:0,ke=b.get(W),xn=w.state.lights;if(we===!0&&(he===!0||E!==N)){let Ht=E===N&&W.id===U;j.setState(W,E,Ht)}let ft=!1;W.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==xn.state.version||ke.outputColorSpace!==Ae||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==Ve||W.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==j.numPlanes||ke.numIntersection!==j.numIntersection)||ke.vertexAlphas!==$e||ke.vertexTangents!==nt||ke.morphTargets!==Ge||ke.morphNormals!==mt||ke.morphColors!==Lt||ke.toneMapping!==Rt||ke.morphTargetsCount!==jt)&&(ft=!0):(ft=!0,ke.__version=W.version);let Un=ke.currentProgram;ft===!0&&(Un=Ja(W,G,H));let Yn=!1,ir=!1,Hr=!1,yt=Un.getUniforms(),Zt=ke.uniforms;if(pe.useProgram(Un.program)&&(Yn=!0,ir=!0,Hr=!0),W.id!==U&&(U=W.id,ir=!0),Yn||N!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),yt.setValue(P,"projectionMatrix",E.projectionMatrix),yt.setValue(P,"viewMatrix",E.matrixWorldInverse);let Di=yt.map.cameraPosition;Di!==void 0&&Di.setValue(P,ze.setFromMatrixPosition(E.matrixWorld)),Re.logarithmicDepthBuffer&&yt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),N!==E&&(N=E,ir=!0,Hr=!0)}if(ke.needsLights&&(xn.state.directionalShadowMap.length>0&&yt.setValue(P,"directionalShadowMap",xn.state.directionalShadowMap,O),xn.state.spotShadowMap.length>0&&yt.setValue(P,"spotShadowMap",xn.state.spotShadowMap,O),xn.state.pointShadowMap.length>0&&yt.setValue(P,"pointShadowMap",xn.state.pointShadowMap,O)),H.isSkinnedMesh){yt.setOptional(P,H,"bindMatrix"),yt.setOptional(P,H,"bindMatrixInverse");let Ht=H.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),yt.setValue(P,"boneTexture",Ht.boneTexture,O))}H.isBatchedMesh&&(yt.setOptional(P,H,"batchingTexture"),yt.setValue(P,"batchingTexture",H._matricesTexture,O),yt.setOptional(P,H,"batchingIdTexture"),yt.setValue(P,"batchingIdTexture",H._indirectTexture,O),yt.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&yt.setValue(P,"batchingColorTexture",H._colorsTexture,O));let Li=Y.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&Me.update(H,Y,Un),(ir||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,yt.setValue(P,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&G.environment!==null&&(Zt.envMapIntensity.value=G.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Qv()),ir&&(yt.setValue(P,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&$p(Zt,Hr),Te&&W.fog===!0&&Be.refreshFogUniforms(Zt,Te),Be.refreshMaterialUniforms(Zt,W,Ce,re,w.state.transmissionRenderTarget[E.id]),Ms.upload(P,eh(ke),Zt,O)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ms.upload(P,eh(ke),Zt,O),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(P,"center",H.center),yt.setValue(P,"modelViewMatrix",H.modelViewMatrix),yt.setValue(P,"normalMatrix",H.normalMatrix),yt.setValue(P,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Ht=W.uniformsGroups;for(let Di=0,Wr=Ht.length;Di<Wr;Di++){let nh=Ht[Di];Le.update(nh,Un),Le.bind(nh,Un)}}return Un}function $p(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function jp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,G,Y){let W=b.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),b.get(E.texture).__webglTexture=G,b.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let Y=b.get(E);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};let Qp=P.createFramebuffer();this.setRenderTarget=function(E,G=0,Y=0){D=E,C=G,L=Y;let W=null,H=!1,Te=!1;if(E){let Ae=b.get(E);if(Ae.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(P.FRAMEBUFFER,Ae.__webglFramebuffer),k.copy(E.viewport),z.copy(E.scissor),X=E.scissorTest,pe.viewport(k),pe.scissor(z),pe.setScissorTest(X),U=-1;return}else if(Ae.__webglFramebuffer===void 0)O.setupRenderTarget(E);else if(Ae.__hasExternalTextures)O.rebindTextures(E,b.get(E.texture).__webglTexture,b.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(Ae.__boundDepthTexture!==$e){if($e!==null&&b.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(E)}}let Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Te=!0);let Ve=b.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?W=Ve[G][Y]:W=Ve[G],H=!0):E.samples>0&&O.useMultisampledRTT(E)===!1?W=b.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[Y]:W=Ve,k.copy(E.viewport),z.copy(E.scissor),X=E.scissorTest}else k.copy(Z).multiplyScalar(Ce).floor(),z.copy(fe).multiplyScalar(Ce).floor(),X=se;if(Y!==0&&(W=Qp),pe.bindFramebuffer(P.FRAMEBUFFER,W)&&pe.drawBuffers(E,W),pe.viewport(k),pe.scissor(z),pe.setScissorTest(X),H){let Ae=b.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,Y)}else if(Te){let Ae=G;for(let Oe=0;Oe<E.textures.length;Oe++){let Ve=b.get(E.textures[Oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,Y,Ae)}}else if(E!==null&&Y!==0){let Ae=b.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ae.__webglTexture,Y)}U=-1},this.readRenderTargetPixels=function(E,G,Y,W,H,Te,Ie,Ae=0){if(!(E&&E.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){pe.bindFramebuffer(P.FRAMEBUFFER,Oe);try{let Ve=E.textures[Ae],$e=Ve.format,nt=Ve.type;if(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae),!Re.textureFormatReadable($e)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(nt)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-W&&Y>=0&&Y<=E.height-H&&P.readPixels(G,Y,W,H,ge.convert($e),ge.convert(nt),Te)}finally{let Ve=D!==null?b.get(D).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,G,Y,W,H,Te,Ie,Ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe)if(G>=0&&G<=E.width-W&&Y>=0&&Y<=E.height-H){pe.bindFramebuffer(P.FRAMEBUFFER,Oe);let Ve=E.textures[Ae],$e=Ve.format,nt=Ve.type;if(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ae),!Re.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.bufferData(P.PIXEL_PACK_BUFFER,Te.byteLength,P.STREAM_READ),P.readPixels(G,Y,W,H,ge.convert($e),ge.convert(nt),0);let mt=D!==null?b.get(D).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,mt);let Lt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ed(P,Lt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Te),P.deleteBuffer(Ge),P.deleteSync(Lt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,Y=0){let W=Math.pow(2,-Y),H=Math.floor(E.image.width*W),Te=Math.floor(E.image.height*W),Ie=G!==null?G.x:0,Ae=G!==null?G.y:0;O.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Ie,Ae,H,Te),pe.unbindTexture()};let em=P.createFramebuffer(),tm=P.createFramebuffer();this.copyTextureToTexture=function(E,G,Y=null,W=null,H=0,Te=0){let Ie,Ae,Oe,Ve,$e,nt,Ge,mt,Lt,Rt=E.isCompressedTexture?E.mipmaps[Te]:E.image;if(Y!==null)Ie=Y.max.x-Y.min.x,Ae=Y.max.y-Y.min.y,Oe=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,$e=Y.min.y,nt=Y.isBox3?Y.min.z:0;else{let Zt=Math.pow(2,-H);Ie=Math.floor(Rt.width*Zt),Ae=Math.floor(Rt.height*Zt),E.isDataArrayTexture?Oe=Rt.depth:E.isData3DTexture?Oe=Math.floor(Rt.depth*Zt):Oe=1,Ve=0,$e=0,nt=0}W!==null?(Ge=W.x,mt=W.y,Lt=W.z):(Ge=0,mt=0,Lt=0);let gt=ge.convert(G.format),jt=ge.convert(G.type),ke;G.isData3DTexture?(O.setTexture3D(G,0),ke=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(O.setTexture2DArray(G,0),ke=P.TEXTURE_2D_ARRAY):(O.setTexture2D(G,0),ke=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let xn=P.getParameter(P.UNPACK_ROW_LENGTH),ft=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Un=P.getParameter(P.UNPACK_SKIP_PIXELS),Yn=P.getParameter(P.UNPACK_SKIP_ROWS),ir=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Rt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ve),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,nt);let Hr=E.isDataArrayTexture||E.isData3DTexture,yt=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Zt=b.get(E),Li=b.get(G),Ht=b.get(Zt.__renderTarget),Di=b.get(Li.__renderTarget);pe.bindFramebuffer(P.READ_FRAMEBUFFER,Ht.__webglFramebuffer),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Wr=0;Wr<Oe;Wr++)Hr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(E).__webglTexture,H,nt+Wr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(G).__webglTexture,Te,Lt+Wr)),P.blitFramebuffer(Ve,$e,Ie,Ae,Ge,mt,Ie,Ae,P.DEPTH_BUFFER_BIT,P.NEAREST);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||b.has(E)){let Zt=b.get(E),Li=b.get(G);pe.bindFramebuffer(P.READ_FRAMEBUFFER,em),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,tm);for(let Ht=0;Ht<Oe;Ht++)Hr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Zt.__webglTexture,H,nt+Ht):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Zt.__webglTexture,H),yt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Li.__webglTexture,Te,Lt+Ht):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Li.__webglTexture,Te),H!==0?P.blitFramebuffer(Ve,$e,Ie,Ae,Ge,mt,Ie,Ae,P.COLOR_BUFFER_BIT,P.NEAREST):yt?P.copyTexSubImage3D(ke,Te,Ge,mt,Lt+Ht,Ve,$e,Ie,Ae):P.copyTexSubImage2D(ke,Te,Ge,mt,Ve,$e,Ie,Ae);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yt?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(ke,Te,Ge,mt,Lt,Ie,Ae,Oe,gt,jt,Rt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(ke,Te,Ge,mt,Lt,Ie,Ae,Oe,gt,Rt.data):P.texSubImage3D(ke,Te,Ge,mt,Lt,Ie,Ae,Oe,gt,jt,Rt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Te,Ge,mt,Ie,Ae,gt,jt,Rt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Te,Ge,mt,Rt.width,Rt.height,gt,Rt.data):P.texSubImage2D(P.TEXTURE_2D,Te,Ge,mt,Ie,Ae,gt,jt,Rt);P.pixelStorei(P.UNPACK_ROW_LENGTH,xn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Un),P.pixelStorei(P.UNPACK_SKIP_ROWS,Yn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ir),Te===0&&G.generateMipmaps&&P.generateMipmap(ke),pe.unbindTexture()},this.initRenderTarget=function(E){b.get(E).__webglFramebuffer===void 0&&O.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?O.setTextureCube(E,0):E.isData3DTexture?O.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?O.setTexture2DArray(E,0):O.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){C=0,L=0,D=null,pe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var{sin:Ci,cos:cp,PI:bs,exp:ru}=Math,Fa=(i,e)=>xt(i,ye(e));function fp(i,e,t,n,r,s){let a=n?t.skin("#a5373e",.55,.68,.4,.89,1,5):t.skin("#d09f99",.62,.84,.53,.92,1,5),o=n?.068:.113,l=46,c=22;function u(w){let T=new Gn(1,1,c,l),A=new bt(T,a);return A.frustumCulled=!1,w.add(A),A}let d=[u(i),u(e),u(i)],h=new F,f=new F,g=new F,x=new _t,m=[0,0,0],p=0;function v(w,T){h.fromArray(Fa(w,T+.033)).sub(new F(...Fa(w,T-.033))).normalize(),f.set(-h.y,h.x,0).normalize(),g.crossVectors(h,f)}function S(w,T,A,_,y){let I=w.geometry,C=I.attributes.position,L=0;for(let D=0;D<=l;D++){let U=A+(_-A)*D/l,N=Fa(T,U);v(T,U);let k=ru(-((U-sr)**2)*92),z=Ci(U*bs)*Ci(U*bs*2.1+n)*.033+y*.027*p*k,X=0;for(let le=0;le<3;le++)X+=m[le]*ru(-((U-rr[le])**2)*1550);let $=o*(1+.29*cp(bs*U*2)+.043*Ci(31*U+n)+.037*Ci(49*U));for(let le=0;le<=c;le++){let ce=le*bs*2/c,re=$*(1+.035*Ci(3*ce+U*19)+.014*Ci(7*ce+39*U)),Ce=cp(ce)*re*(1+.23*X)+z,Ze=Ci(ce)*re*(1-.57*X);C.setXYZ(L++,N[0]+Ce*f.x+Ze*g.x,N[1]+Ce*f.y+Ze*g.y,N[2]+Ze*g.z)}}C.needsUpdate=!0,I.computeVertexNormals()}let M="";return(w,T,A)=>{let _=w.branch(n),y=w.progress("cut",n)>0,I=A?1:1-ru(-T*21);p+=(Number(y)-p)*I;for(let D=0;D<3;D++)m[D]+=(+(w.progress("clip",n,D)>0)-m[D])*I;let C=_[0].concat(m,p,Number(y)).map(D=>D.toFixed(3)).join();if(C===M&&!A)return;M=C,d[0].visible=!y,d[1].visible=d[2].visible=y,y||S(d[0],_,0,1,0);let L=.006+.061*p;y&&(S(d[1],_,0,sr-L,-1),S(d[2],_,sr+L,1,1)),r.forEach((D,U)=>{if(D.visible=y,!y)return;let N=sr+(U?L:-L);D.position.fromArray(Fa(_,N)),v(_,N),D.quaternion.setFromRotationMatrix(x.makeBasis(h,f,g)),D.scale.set(.018,o*.71,o*.7)}),s.forEach((D,U)=>{let N=rr[U];D.visible=m[U]>.015,D.visible&&(v(_,N),D.position.fromArray(Fa(_,N)).addScaledVector(f,Ci(N*bs)*Ci(N*bs*2.1+n)*.033),D.quaternion.setFromRotationMatrix(x.makeBasis(h,f,g)),D.scale.z=1.15-.54*m[U])})}}var Ri=24,ji=20,su=Ri*(ji+1),up=Math.PI*2,ws=(i,e)=>3*(i*Ri+(e+Ri)%Ri),{sin:Ts,cos:fc,exp:Ua,sqrt:ey}=Math;function hp(i,e,t,n){let r=Math.max(0,Ts(Math.PI*i)),s=(1-i)**1.48,a=r**(.46-.053*t)*(.8+.18*i-.08*t-.14*t*s),o=.29-.15*r-.54*t*s-.78*n*s-.17*t*r+.045*Ts(5*i+.27)*t-.2*t*i,l=-.85+i*1.87+t*(.5+i*.94)+.3*n*s,c=.64+.22*r+.17*i+.09*t,u=1+.027*Ts(e*3+i*6)+.013*fc(e*5-i*13);return[o-a*fc(e)*u,l+.08*Ts(e)*r-.14*fc(e)*r*n,c+a*Ts(e)*.86*u]}var uc=class{constructor(){let e=()=>new Float32Array(3*su);this.ref=e(),this.q=e(),this.vel=e(),this.previous=e(),this.edges=[],this.weights=new Float32Array(su);for(let t=0;t<=ji;t++)for(let n=0;n<Ri;n++){let r=ws(t,n);this.weights[r/3]=.12+.88*Math.min(1,t/3,(ji-t)/3);for(let[s,a,o]of[[0,1,.57],[1,0,.56],[1,1,.27],[1,-1,.27],[2,0,.14],[0,2,.17],[0,12,.24]])t+s>ji||a===12&&n>=12||this.edges.push(r,ws(t+s,n+a),o,0)}this.edges=Float32Array.from(this.edges),this.goal=new Float32Array(su*3),this.tension=0}reset(){this.vel.fill(0),this.q.set(this.ref)}shape(e,t){if(this.lift===e&&this.pull===t)return;this.lift=e,this.pull=t;let n=this.ref;for(let s=0;s<=ji;s++)for(let a=0;a<Ri;a++){let o=hp(s/ji,a*up/Ri,e,t),l=ws(s,a);for(let c=0;c<3;c++)this.q[l+c]+=o[c]-n[l+c],n[l+c]=o[c]}let r=this.edges;for(let s=0;s<r.length;s+=4){let a=r[s],o=r[s+1];r[s+3]=Math.hypot(n[a]-n[o],n[a+1]-n[o+1],n[a+2]-n[o+2])}}update(e,t,n,r,s=!1){this.shape(e,t),s&&this.reset();let{ref:a,q:o,vel:l,previous:c,goal:u,weights:d,edges:h}=this;if(u.fill(0),this.tension=0,n){let{point:x,strength:m,upper:p,roll:v=0}=n,S=ws(p?15:2,p?3:4),M=x[0]-a[S],w=x[1]-a[S+1],T=x[2]-a[S+2],A=Math.hypot(M,w,T);this.tension=ye(A/1.14)*m;let _=m*Math.min(1,.94/(A+1e-5));for(let y=0;y<o.length;y+=3){let I=a[y]-a[S],C=a[y+1]-a[S+1],L=a[y+2]-a[S+2],D=I*I+C*C+L*L,U=_*(.78*Ua(-D*3.6)+.22*Ua(-D*.94)),N=m*Ua(-D*12),k=.64*v*m*Ua(-D*4.2),z=fc(k)-1,X=Ts(k);u[y]=U*M-.52*I*N+z*I-X*C,u[y+1]=U*w-.78*C*N+z*C+X*I,u[y+2]=U*T-.54*L*N+.15*I*X}}let f=Math.max(1,Math.ceil(r*100)),g=r/f;if(g!==0)for(let x=0;x<f;x++){c.set(o);let m=Ua(-16*g);for(let p=0;p<o.length;p++){let v=(a[p]+u[p]-o[p])*560;o[p]+=(l[p]+g*v)*m*g,Math.abs(u[p])>5e-4&&(o[p]+=(a[p]+u[p]-o[p])*Math.min(.32,Math.abs(u[p])*.85)*g*100)}for(let p=0;p<3;p++)for(let v=0;v<h.length;v+=4){let S=h[v],M=h[v+1],w=o[S]-o[M],T=o[S+1]-o[M+1],A=o[S+2]-o[M+2],_=ey(w*w+T*T+A*A);if(_<1e-7)continue;let y=d[S/3],I=d[M/3],C=(_-h[v+3])/_*h[v+2]/(y+I),L=C*y,D=C*I;o[S]-=L*w,o[S+1]-=L*T,o[S+2]-=L*A,o[M]+=D*w,o[M+1]+=D*T,o[M+2]+=D*A}for(let p=0;p<o.length;p++)l[p]=ye((o[p]-c[p])/g,-5,5)}}displacement(e,t){let n=ye(e)*ji,r=Math.min(ji-1,Math.floor(n)),s=n-r,a=t*Ri/up,o=Math.floor(a),l=a-o,c=ws(r,o),u=ws(r,o+1),d=3*Ri,h=this.ref,f=this.q,g=[0,0,0];for(let x=0;x<3;x++){let m=c+x,p=u+x,v=m+d,S=p+d;g[x]=((f[m]-h[m])*(1-l)+(f[p]-h[p])*l)*(1-s)+((f[v]-h[v])*(1-l)+(f[S]-h[S])*l)*s}return g}point(e,t){let n=hp(e,t,this.lift,this.pull),r=this.displacement(e,t);return[n[0]+r[0],n[1]+r[1],n[2]+r[2]]}};function Br(i=74){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var An=Br();function ty(){let e=new Uint8Array(4194304);for(let n=0;n<4;n++){let r=[12,55,210,740][n],s=Float32Array.from({length:r*r},An),a=o=>o*o*(3-2*o);for(let o=0;o<1024;o++){let l=o*r/1024,c=l|0,u=a(l-c),d=c*r,h=(c+1)%r*r;for(let f=0;f<1024;f++){let g=f*r/1024,x=g|0,m=(x+1)%r,p=a(g-x);e[(o*1024+f)*4+n]=255*((s[d+x]*(1-p)+s[d+m]*p)*(1-u)+(s[h+x]*(1-p)+s[h+m]*p)*u)}}}let t=new Tr(e,1024,1024,gn);return t.wrapS=t.wrapT=yr,t.generateMipmaps=!0,t.magFilter=Bt,t.minFilter=ai,t.needsUpdate=!0,t}function ny(){let i=document.createElement("canvas"),e=2048;i.width=i.height=e;let t=i.getContext("2d");t.fillStyle="white",t.fillRect(0,0,e,e),t.lineCap="round";function n(s,a,o,l,c,u){let d=Math.ceil(c/10),h=0;for(let f=0;f<d;f++){let g=l*(1-f/d*.84);h=h*.61+(An()-.5)*.19,o+=h+(An()-.5)*.24;let x=s+Math.cos(o)*10,m=a+Math.sin(o)*10;t.beginPath(),t.moveTo(s,a),t.lineTo(x,m),t.lineWidth=g*2.7,t.strokeStyle="rgba(80,20,10,.095)",t.stroke(),t.lineWidth=g,t.strokeStyle="rgba(40,0,0,.48)",t.stroke(),s=x,a=m,u&&f>2&&An()<.1&&n(s,a,o+(An()<.5?1:-1)*(.46+An()*.82),g*.67,(.2+.55*An())*c,u-1)}}for(let s=0;s<95;s++)n(An()*e,An()*e,An()*6.28,1.7+An()*7.2,170+390*An(),3);let r=new ua(i);return r.wrapS=r.wrapT=yr,r.anisotropy=4,r}var pp=`
varying vec3 pos, norm;
varying vec2 tex;
void main(){
  vec4 point=vec4(position,1.);
  #ifdef USE_INSTANCING
    point=instanceMatrix*point;
  #endif
  pos=(modelMatrix*point).xyz;
  #ifdef USE_INSTANCING
    norm=normalMatrix*mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)));
  #else
    norm=normalMatrix*normal;
  #endif
  tex=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,iy=pp.replace("void main()",`
uniform vec3 markA, markB;
uniform float tissue;
vec3 dimple(vec3 p, vec3 tool){
  vec3 d=p-tool;
  float weight=exp(-dot(d,d)*17.)*smoothstep(-.18,.04,d.z+.10);
  return vec3(d.xy*weight*-.16,-.092*weight);
}
void main()`).replace("gl_Position=",`
  if(tissue==1.||tissue==3.||tissue==6.||tissue==9.){
    vec3 delta=dimple(pos,markA)+dimple(pos,markB);
    pos+=delta;
    norm=normalize(norm)+mat3(viewMatrix)*vec3(delta.xy*13.5,0.);
  }
  gl_Position=`),ry=`varying vec3 pos, norm;
varying vec2 tex;
uniform sampler2D noiseTex, veins;
uniform vec3 tint, mid, markA, markB;
uniform vec4 style;
uniform float seed, strength, alpha, film, tissue;
float shadow(vec3 p,vec3 tip,vec3 axis){
  vec3 d=p-tip;
  float t=clamp(dot(d.xy,axis.xy)/dot(axis.xy,axis.xy),0.,1.);
  float h=tip.z+axis.z*t-p.z;
  vec2 r=d.xy-axis.xy*t+vec2(.04,.085)*h;
  return .34*exp(-dot(r,r)/(.011+.057*h*h)-abs(h)*.82)*smoothstep(-.13,.13,h);
}
void main(){
  vec2 tc=tex*style.xy+vec2(seed,seed*.325);
  vec4 a=texture2D(noiseTex,tc);
  vec2 flow=.018*(a.rg-.5)+.003*(a.ba-.5);
  vec4 b=texture2D(noiseTex,tc*1.7+flow);
  vec4 g=texture2D(noiseTex,tc*3.2+.021*a.rg);
  vec4 detail=texture2D(noiseTex,tc*.77+flow);
  vec2 capUV=tex+flow*.31+vec2(seed,.2*seed);
  float vein=1.-texture2D(veins,capUV).g;
  float small=1.-texture2D(veins,capUV*2.1+vec2(.43,.13)).g;
  vec3 v=normalize((viewMatrix*vec4(cameraPosition-pos,0.)).xyz);
  vec3 n=normalize(norm);
  if(dot(n,v)<0.)n=-n;
  vec3 l=normalize(v+vec3(.21,.24,-.03));
  float nl=max(0.,dot(n,l)),nv=max(.0,dot(n,v));
  float granule=.52*g.g+.22*a.b+.26*b.g;
  float mottled=.145*(a.r-.5)+.108*(b.r-.5)+.095*(a.g-.5)+.09*(b.g-.5)+.069*(b.b-.5)+.045*(a.a-.5);
  vec3 base=tint*(1.+mottled)+vec3(.055,.077,.059)*(g.r-.5);
  base*=1.-style.z*(vein+.45*small)*vec3(.45,1.,.89);
  float wetness=.94,rough=.78;
  if(tissue==1.){ // liver parenchyma
    float pits=smoothstep(.45,.74,.49*a.b+.26*b.g+.25*detail.b);
    base=tint*(1.+mottled*.66-.22*pits)+vec3(.053,.076,.063)*(a.r-.48);
    base+=vec3(.075,.060,.05)*(vein+.49*small);
    base+=vec3(.07,.032,.045)*smoothstep(.4,.94,g.r)*.4;
    rough=.91;wetness=.61;
  }else if(tissue==2.){ // lipid lobules, pale collagen and recesses
    float pockets=smoothstep(.14,.71,granule+.26*(a.r-.6));
    base*=.83+.218*pockets;
    base+=vec3(.085,.11,.043)*(b.r-.39)+vec3(.029,.048,.064)*smoothstep(.46,.97,g.b);
    base*=vec3(1.,.99,.93)+.115*(a.g-.52);
    wetness=.23;rough=1.21;
  }else if(tissue==3.){ // translucent gallbladder wall and subserosal vessels
    float violet=smoothstep(.24,.85,.49*a.r+.29*b.r+.22*g.r);
    base=mix(vec3(.746,.717,.652),vec3(.74,.636,.71),violet)+vec3(.07,.068,.061)*mottled;
    base+=vec3(.072,.081,.074)*(detail.g-.5)+.105*(granule-.47);
    base+=vec3(.066,.047,.064)*smoothstep(.34,.98,b.b);
    base*=1.-(.49*vein+.21*small)*vec3(.87,1.,.89);
    base=mix(base,vec3(.41,.28,.48),.56*pow(1.-nv,1.9));
    rough=.69;wetness=1.06;
  }else if(tissue==4.){ // filmy connective tissue
    float fiber=texture2D(noiseTex,tc*vec2(.34,3.6)+flow*2.).g;
    base+=vec3(.22,.235,.245)*(fiber-.53)+.14*(g.r-.48);
    base*=.76+.38*granule;
    rough=1.2;wetness=1.04;
  }else if(tissue==6.){ // muscular wall, oriented fascicles below the surface
    float band=texture2D(noiseTex,vec2(tc.x+.19*tc.y,tc.y*3.45)+.025*a.rg).g;
    base+=vec3(.16,.083,.07)*(band-.5)+vec3(.081,.071,.053)*(detail.g-.49);
    base*=1.+.092*(b.r-.5)-.092*smoothstep(.35,.79,g.g);
    wetness=.69;rough=.85;
  }else if(tissue==9.){
    float blotch=smoothstep(.18,.91,b.r*.67+g.r*.33);
    base+=vec3(.115,.108,.102)*(blotch-.22)+.047*(detail.g-.4);
    base=mix(base,vec3(.68,.416,.398),.22*pow(1.-nv,1.32));
    wetness=1.16;rough=.69;
  }else if(tissue==8.){
    wetness=.025;
  }else if(tissue==7.){ // woven patch
    float warp=sin(tc.x*279.+flow.y*5.)*cos(tc.y*279.+flow.x*5.);
    base*=.96+.053*warp;
    rough=1.17;wetness=.26;
  }else if(tissue==5.){
    base+=vec3(.085,.068,.089)*smoothstep(.22,.83,g.r);
    rough=.63;wetness=.77;
  }
  vec3 m=normalize(n+rough*style.w*vec3((b.g-.5)*.126+(b.b-.5)*.14+(a.a-.5)*.111+(g.g-.5)*.08,
    (g.r-.5)*.10+(a.b-.5)*.16+(b.a-.5)*.092+(g.b-.5)*.09,0.));
  float nh=max(0.,dot(m,normalize(v+l)));
  float wet=pow(nh,290.)*.56+pow(nh,720.)*1.65+pow(nh,22.)*.071;
  wet+=pow(max(.0,dot(m,normalize(v+vec3(-.096,-.07,.0)))),560.)*.38;
  wet*=.62+.71*a.b;
  float shadowing=1.-.36*exp(-dot((pos-mid)*vec3(1.09,.81,1.),(pos-mid)*vec3(1.09,.81,1.)))*smoothstep(.12,.68,mid.z-pos.z);
  shadowing*=1.-shadow(pos,markA,vec3(-4.,2.,1.6))-shadow(pos,markB,vec3(.63,5.,2.));
  float falloff=clamp(1.045-.022*dot(pos.xy,pos.xy)+.085*pos.z,.22,1.105);
  float light=(.359+.41*nl+.166*nv)*falloff;
  vec3 col=base*vec3(light+.034,light,light+.004)+vec3(.058,.032,.035)*pow(1.-nv,2.);
  col+=wet*wetness*vec3(.992,.936,.931)*falloff;
  col*=shadowing*strength;
  col+=vec3(.017,.009,.017);
  gl_FragColor=vec4(col,alpha+film*(.32*pow(1.-nv,2.)+.43*wet+.18*(a.g-.5)+.106*(detail.r-.5)));
}
`,sy=`
varying vec3 pos,norm;
varying vec2 tex;
uniform vec3 tint;
uniform float polish;
void main(){
  vec3 n=normalize(norm);
  vec3 v=normalize((viewMatrix*vec4(cameraPosition-pos,0.)).xyz);
  vec3 r=reflect(-v,n);
  float f=dot(r,normalize(vec3(-.3,.85,.35)));
  float b=.285+.11*f+.22*pow(abs(f),5.)+.10*sin(f*11.+.7);
  b+=.54*exp(-pow(abs(f-.48)*14.,2.))+.61*exp(-pow(abs(f+.72)*24.,2.));
  b+=.54*pow(abs(dot(r,normalize(vec3(.84,.46,.5)))),25.);
  float diffuse=.47+.46*max(0.,dot(n,normalize(v+vec3(-.34,.4,0.))));
  float edge=pow(1.-abs(dot(n,v)),3.);
  float s=mix(diffuse*1.09,b*1.14,polish)+.23*edge;
  s+=.27*pow(max(0.,dot(n,normalize(v+vec3(.17,.13,0.)))),24.);
  gl_FragColor=vec4(tint*s*vec3(1.,.91,.91)+vec3(.036,.022,.034),1.);
}`,dp=i=>new st(i).convertLinearToSRGB();function mp(){let i=ty(),e=ny(),t=new F,n=new F,r=new F,s={value:1};function a(l,c=1,u=1,d=.4,h=1,f=1,g=0){let x={strength:s};for(let[m,p]of Object.entries({noiseTex:i,veins:e,tint:dp(l),style:new Et(c,u,d,h),seed:An(),mid:t,markA:n,markB:r,alpha:f,tissue:g,film:f<1?1:0}))x[m]={value:p};return new Nt({vertexShader:iy,fragmentShader:ry,uniforms:x,side:cn,transparent:f<1,depthWrite:f===1})}function o(l="#ecedf1",c=.97){return new Nt({vertexShader:pp,fragmentShader:sy,uniforms:{tint:{value:dp(l)},polish:{value:c}},side:cn})}return{skin:a,steel:o,mid:t,markA:n,markB:r,power:s}}var{sin:it,cos:Qi,PI:En,exp:As}=Math,Na=i=>(i=ye(i),i*i*(3-2*i)),Cn=Br(83);function dt(i,e,t,n){let r=new Gn(1,1,t,n),s=new bt(r,e);return s.frustumCulled=!1,i.add(s),s.setShape=a=>{let o=r.attributes.position,l=0;for(let c=0;c<=n;c++)for(let u=0;u<=t;u++)o.setXYZ(l++,...a(u/t,1-c/n));o.needsUpdate=!0,r.computeVertexNormals()},s}function xp(i,e){let t=dt(i,e,224,90),n=Array.from({length:65},()=>[Cn()*8-4,Cn()*2.4,.055+.28*Cn(),.04+.07*Cn()]);return t.setShape((r,s)=>{let a=-4.15+8.48*r,o=(s-.59)*En*1.48,l=Math.sin(o),c=Math.cos(o),u=.045*it(6*a+3*c)+.065*Qi(4*a+l*2)+.036*it(14*a+c*2+l),d=1+.023*it(a*9+it(l*6))+.02*Qi(13*a+2*l)*it(22*l+7*a)+.024*it(24*a+3*l+it(l*7)),h=0;for(let[g,x,m,p]of n)h+=p*As(-((g-a)**2+(x-o)**2)/(m*m));let f=d+h;return[a+.065*it(o*3+a*1.6),-2.56-.116*a+.9*f*l+u,.74+.84*f*c]}),t}function gp(i,e,t){let n=xt(i,e),r=(1-e)**1.65;return n.map((s,a)=>s+r*t[a])}function _p(i,e){let t=e.skin("#d99683",1.28,.46,1.11,1.12,1,4),n=e.skin("#e9af86",1.1,.53,.87,1.06,1,4),r=e.skin("#f9ccb2",1.1,.53,.85,.93,.38,4),s=e.skin("#efb178",1.1,.74,.42,.7,1,2),a=[n,t].map(p=>[dt(i,p,84,23),dt(i,r,80,6)]),o=new Ai(new mn(1,10,8),s,106),l=new Yt,c=Array.from({length:o.count},()=>[Cn(),Cn(),Cn()*.031+.012,Cn()>.48?1:0]);o.frustumCulled=!1,i.add(o);let u=Array.from({length:20},(p,v)=>({t:.08+.84*(v+.3*Cn())/20,width:.002+Cn()*.006,mesh:dt(i,r,2,7)})),d=(p,v,S,M=0)=>{let w=ye(p*.995),T=gp(Zn[0],w,h),A=gp(Zn[1],w,h),_=S?1:-1,y=it(En*w)**.46,I=Na((f*1.32-w+.075)/.29)*Na((w-.03)*12)*Na((.974-w)*10),C=.018*it(21*p+2*v)*Qi(15*v+34*p)+.011*it(49*p+13*v)+.013*it(67*p-5*v),L=I*(.57+.038*it(13*p)+C),D=.5+_*(L+v*(.59-.29*I)+M*.032),U=wt(T,A,D),N=.15*As(-((p-f)**2)*90)*it(f*En),k=As(-150*(p-.09)**2)+As(-70*(p-.86)**2),z=(1-I)*y*(.42+.06*Qi(w*18))+.27*k;U[0]+=-.11+p*.18+_*(.12*v+.044*I)*y+C*.73,U[1]+=_*((.68-.39*S)*v+I*(-.014+.021*k+.011*it(29*p)))*y,U[2]+=(z+.14+N)*(1-v)-v*v*.44+C*y*.87+.017*it(14*v+7*w)+.014*M,U[2]+=.31*v*(1-S)+.087*v*S,U[0]+=(1-S)*v*.64,U[1]-=.29*v*(1-S),U[2]-=.15*I*S*Na((p-.7)*6),U[1]-=(1-x)*(.44+.23*p),U[0]+=(1-g)*.82*(1-p),U[2]-=(1-x)*.68;let X=m*(1-Na(p));return U[0]+=1.19*X,U[1]-=X*(.68+.31*S),U[2]-=X*.53+I*(.24+.12*S)*it(En*p),U[0]+=.075*I*it(En*p)*it(7*p+v),U[1]+=I*y*(.048*it(32*p+S)+.038*Qi(13*p+v)),U},h=[0,0,0],f=0,g=0,x=0,m=0;return(p,v)=>{h=v,f=p.progress("open"),g=p.progress("pull"),x=p.progress("lift"),m=p.progress("release");let S=1-m;for(let M=0;M<2;M++){let[w,T]=a[M];w.setShape((A,_)=>d(A,_,M)),T.visible=f>.015,T.visible&&T.setShape((A,_)=>d(A,-.22*(1-_)*it(En*A),M,1));for(let A of[w,T])A.position.y=-(1-S)*.46,A.position.z=-(1-S)*.19}for(let{t:M,width:w,mesh:T}of u)T.visible=f>.018&&f<.978&&M<f+.09&&M>f-.17,T.visible&&T.setShape((A,_)=>{let y=wt(d(M,-.02,0),d(M+.021,-.02,1),_);return y[0]+=(A-.5)*w*2+.018*it(En*_),y[2]+=.055*it(En*_),y});c.forEach(([M,w,T,A],_)=>{let y=d(M,.13+.47*w,A);l.position.set(y[0],y[1]-(1-S)*.46,y[2]-(1-S)*.19),l.scale.set(T*1.72,T,T*.62),l.rotation.z=5*M+8*w,l.updateMatrix(),o.setMatrixAt(_,l.matrix)}),o.instanceMatrix.needsUpdate=!0}}function vp(i,e){let t=e.skin("#b76b61",.67,.63,.72,1.22,1,4),n=e.skin("#ffd6b6",.57,.7,.3,1.02,.54,4),r=e.skin("#981d23",.5,.31,.54,1.2,1,5),s=dt(i,t,54,28),a=Array.from({length:38},(c,u)=>({t:(u+.5)/38,width:Cn()*.05+.01,mesh:dt(i,n,10,3)})),o=(c,u)=>{let d=xt(Bs,c),h=it(En*c)**.54*(.325+.046*it(41*c));return d[0]+=(u*2-1)*h+.026*it(12*u+28*c),d[1]+=.04*it(9*u+32*c),d[2]=.34+.09*it(c*En)+.024*it(37*c+8*u)+.018*Qi(31*u-15*c),d},l=Array.from({length:10},(c,u)=>{let d=.04+.092*u,h=.19+Cn()*.6,f=dt(i,r,9,10),g=.036+Cn()*.048;return f.setShape((x,m)=>{let p=2*En*x,v=(1+.15*it(p*4+.38))*g*m,S=o(d,h);return[S[0]+Qi(p)*v,S[1]+it(p)*v*1.28,S[2]+.032*(1-m*m)+.006]}),{blood:f,t:d}});return c=>{s.visible=c>0,s.visible&&s.setShape((u,d)=>o(u*c,d)),l.forEach(({blood:u,t:d})=>u.visible=c>d);for(let{t:u,width:d,mesh:h}of a)h.visible=c>0&&u>c-.125&&u<c+.14&&c<.995,h.visible&&h.setShape((f,g)=>{let x=o(u,g*.16+.41);return x[0]-=(.25+.81*c)*f,x[1]+=(g-.5)*d*2+.075*it(4*f+u*6),x[2]+=.51*f+.12*it(En*f),x})}}function yp(i,e){let t=e.skin("#ac6f59",.78,.96,.68,1.02,.62,4),n=dt(i,t,36,72);return n.setShape((r,s)=>{let a=-1.37+2.25*s,o=r*2-1,l=.33+.092*Qi(5*s)+.14*s,c=As(-((s-.72)**2)*26),u=.94+.06*it(29*r+11*s)+.038*it(41*s-r*15);return[1.21+.32*s+o*l+.036*it(a*9+r*2),a+.041*it(r*15+s*7)+.13*o*o,-.065+(.57-.49*s+.28*c)*u*As(-o*o*2.65)+.11*it(En*s)-.46*o*o-.26*s**15]}),n}var{sin:Ft,cos:fi,PI:Es,sqrt:ay,pow:Sp,exp:Mp}=Math,bb=Br(592),Oa=(i,e,t)=>{let n=new bt(e,t);return i.add(n),n},bp=i=>new F(...i);function er(i,e,t,n,r=28){let s=new Xi(e.map(bp));return Oa(i,new Pr(s,r,t,14,!1),n)}function hc(i,e,t=72,n=48){let r=new mn(1,t,n),s=Oa(i,r,e);s.frustumCulled=!1;let a=r.attributes.position;return s.reshape=o=>{let l=0;for(let u=0;u<=n;u++)for(let d=0;d<=t;d++)a.setXYZ(l++,...o(1-u/n,d/t*2*Es));a.needsUpdate=!0,r.computeVertexNormals();let c=r.attributes.normal;for(let u=0;u<=n;u++){let d=u*(t+1),h=d+t;for(let f=0;f<3;f++){let g=(c.array[3*d+f]+c.array[3*h+f])*.5;c.array[3*d+f]=c.array[3*h+f]=g}}},s}function wp(i,e,t){return .4*Ft(5*i+2*Ft(e*5)+t*2)*fi(5*t-e*3)+.32*Ft(e*10+i*7)*Ft(i*4+t*12)+.19*fi(e*15+t*17)*Ft(21*i+e*8)+.09*Ft(41*i+24*t)*fi(37*e-t*11)}function lt(i,e,t,n,r=.06,s=1,a=80){let o=hc(i,e,a,Math.round(a*.66));return o.reshape((l,c)=>{let u=-fi(Es*l),d=-Ft(Es*l)*fi(c),h=Ft(Es*l)*Ft(c),f=1+r*wp(d,u,h),g=x=>Math.sign(x)*Sp(Math.abs(x),s)*f;return[g(d),g(u),g(h)]}),o.position.set(...t),o.scale.set(...n),o}function Tp(i,e){let{skin:t,steel:n}=e,r=t("#763c43",3.9,1.88,.4,.85,1,1),s=t("#6c3540",3.2,1.78,.46,.83,1,1),a=t("#ca8073",1,1,.82,1.21),o=t("#ffbf69",1.6,.89,.82,.96,1,2),l=t("#e4a278",.83,.59,.7,1.37),c=t("#61352e",2.1,1.67,.64,.7),u=t("#9d7560",.65,.42,.64,1.09,1,5),d=t("#cec1bf",1.21,.64,1.08,.95,1,3),h=t("#cb9993",.7,.46,.48,.88,1,5),f=t("#8b111c",.56,.43,.4,.97),g=t("#942831",.82,.32,.47,.97,1,5),x=t("#c9d6df",1,.7,.03,1.23,.31),m=n("#f2f1e9"),p=n("#c4eeee",.1),v=new Xt;i.add(v),lt(v,c,[0,.1,-5],[13,9,3.08],.12,.86,148),lt(v,c,[-5.25,-.4,-1.92],[2.73,5,2.7],.1,.86,132).rotation.z=.28,lt(v,a,[5.6,-.9,-2.3],[2.22,5.7,3.33],.08,.89,140).rotation.z=-.29;let S=lt(i,r,[-.74,1.84,-1.01],[2.78,3.34,1.33],.036,.735,158);S.rotation.z=-.32;let M=lt(i,s,[2.14,1.31,-.95],[1.72,3.64,1.22],.072,.76,146);M.rotation.z=-.46;let w=lt(i,r,[1.05,2.22,.91],[.72,2.59,.81],.049,.88,112);w.rotation.z=-.115;let T=lt(i,s,[-1.69,-.15,-.62],[1.92,1.22,1],.056,.8,140);T.rotation.z=.5,lt(v,a,[2.31,-1.68,-1.03],[2.39,1.31,1.38],.079,.84,120).rotation.z=.7,lt(v,l,[3.87,1.76,.06],[1.32,2.7,1.47],.094,.79,110).rotation.z=.57,lt(v,o,[3.67,2.64,.44],[.91,3.29,1.51],.05,.87,116).rotation.z=.42,lt(v,a,[-.63,-3.19,-.83],[3.89,1.71,1.48],.08,.89,108).rotation.z=-.16,xp(v,o);let A=_p(i,e),_=vp(i,e),y=new uc;lt(v,l,[1.35,-1.65,-.12],[1.46,.76,.84],.12,.9,98).rotation.z=-.43,er(i,Os,.131,u,56);let I=lt(i,s,[1.57,.64,-.07],[.42,.86,.42],.09,.91,56);I.rotation.z=-.19,yp(i,e);let C=lt(i,l,[1.62,-1.71,.19],[1.41,.86,.61],.12,.94,92);C.rotation.z=-.16;let L=new Xt;i.add(L);let D=hc(L,d,100,72),U=hc(L,x,72,54);U.renderOrder=3;let N=Oa(L,new Rr(1,.023,10,84),p),k=Oa(i,new Ar(.036,.029,1,16),m),z=new F,X=new F,$=new F(0,1,0);function le(he){k.visible=N.visible&&he.name==="bag"&&N.scale.x>.21,k.visible&&(X.fromArray(he.pos),z.copy(X),N.worldToLocal(z),z.z=0,z.normalize(),N.localToWorld(z),k.position.copy(X).lerp(z,.5),z.sub(X),k.scale.y=z.length(),k.quaternion.setFromUnitVectors($,z.normalize()))}let ce=er(L,[[0,0,0],[.14,.18,.19],[.57,.2,.47]],.017,p),re=hc(i,h,44,34),Ce=Zn.map((he,Qe)=>{let ze=Qe?.068:.109,te=[L,i].map(ne=>lt(ne,f,[0,0,0],[1,1,1],.09,1,24)),ae=rr.map((ne,ue)=>{let P=xt(he,ne),Ne=xt(he,ne-.04),oe=new Xt;oe.position.set(...P),oe.rotation.z=Math.atan2(P[1]-Ne[1],P[0]-Ne[0]),oe.rotation.y=.24;let Re=ze*1.46;er(oe,[[0,-Re,ze],[0,Re,ze],[0,Re,-ze],[0,-Re,-ze]],.027,m,20);let pe=Oa(oe,new ri(.046,Re*2,.04),m);return pe.position.z=ze+.018,(ue===0?L:i).add(oe),oe});return fp(i,L,e,Qe,te,ae)}),Ze=Ac.map(([he,Qe,ze])=>lt(i,f,[he,Qe,ze],[.22,.152,.052],.21,.89,50)),He="",Z="",fe=-1,se=0,De=-1;function we(he,Qe,ze,te,ae,ne){let ue=he.progress("lift"),P=he.progress("pull"),Ne=he.progress("open"),oe=he.progress("release"),Re=he.progress("bag"),pe=he.progress("extract"),R=.024*Ft(1.5*Qe);v.position.y=R,S.position.y=2.88-ue*.66+R,S.position.x=-.2-.54*ue,M.position.y=1.31+ue*.21+R,T.position.y=1.39-ue*1.09+R,T.position.x=-.09-ue*1.6,w.position.y=1.68+ue*3.24+R,w.position.x=1.02+.89*ue,w.position.z=.98-.96*ue,Ce.forEach(_e=>_e(he,te,ae));let b=ze[0],O=b.name==="grasp"&&he.step.phase<=3&&b.closure>.018&&(he.step.phase===0&&(he.held||ne&&b.closed)||he.traction||he.index>1&&!b.tracked&&b.pos[0]<-.7&&b.pos[0]>-2.1);(De!==he.index||O&&b.tracked)&&(se=.68),De=he.index;let q=[he.index,he.fraction.toFixed(4),...he.shift.map(_e=>_e.toFixed(3)),...O?b.pos.concat(b.closure,b.roll).map(_e=>_e.toFixed(3)):[]].join("/");if(q===He&&se<=0&&!ae){le(ze[1]);return}He=q,se-=te;let ee=null;if(O){let _e=b.pos.slice();if(oe){let ie=_e[0]+.57*oe,j=_e[1]-.06*oe,ve=.17*oe;_e[0]=ie*fi(ve)+j*Ft(ve),_e[1]=j*fi(ve)-ie*Ft(ve),_e[2]-=.31*oe}ee={point:_e,strength:b.closure,upper:he.index===0,roll:b.roll}}y.update(ue,P,ee,te,ae),b.tension=y.tension;let J=[-.57*oe,.06*oe,.31*oe];L.rotation.z=.17*oe-.94*pe;let Pe=ye((pe-.68)/.32),me=1-Pe*Pe*.965;if(L.scale.setScalar(me),he.step.kind==="extract"){let _e=new F(-.35,3,1.29).applyEuler(L.rotation).multiplyScalar(me);bp(he.target).sub(_e).toArray(J)}L.position.set(...J),L.visible=pe<.99,e.mid.set(.15-ue*.58+J[0],.04+ue*.99+J[1],.82+J[2]),D.reshape((_e,ie)=>{let j=y.point(_e,ie);if(j[0]-=.9*oe*_e,P>0&&oe<.7){let ve=(j[0]+.6)**2+(j[1]-2)**2+(j[2]-1.35)**2,Ee=Mp(-ve*10)*P*(1-oe/.7);j[0]-=.11*Ee,j[2]-=.076*Ee}if(ee){let[ve,Ee,Me]=ee.point,Je=[j[0]-ve,j[1]-Ee,j[2]-Me],B=Je[0]**2+Je[1]**2+Je[2]**2,ge=Mp(-B*9.7)*ee.strength;j[0]-=.68*ge*Je[0],j[1]-=.73*ge*Je[1],j[2]-=.098*ge+.66*ge*Je[2]}return j});let Be=[ue,P,Ne,oe,...he.shift].map(_e=>_e.toFixed(4)).join();if(Be!==Z&&(A(he,he.shift),Z=Be),oe!==fe&&(_(oe),fe=oe),re.visible=ue>.68&&oe<1,re.visible&&re.reshape((_e,ie)=>{let[j,ve,Ee]=xt(Bs,oe+_e*(1-oe)),Me=Ft(Es*_e)**.48;return[j+.28*Me*fi(ie)-.08+.037*Ft(17*_e+4*ie)*Me,ve,Ee-.22+.21*Me*Ft(ie)]}),Ze.forEach((_e,ie)=>{let j=1-he.progress("clean",void 0,ie);_e.visible=oe>.7&&j>0,_e.scale.set(.22*j,.152*j,.052*j)}),U.visible=N.visible=Re>0,ce.visible=Re>=.98,Re>0){let _e=-.65+Re*3.45,ie=1.32-1.13*ye((Re-.82)/.18);U.reshape((j,ve)=>{let Ee=1+Ft(Es*j)**.5*(.042*Ft(ve*13+4*j)+.027*Ft(ve*19-6*j)+.057*wp(fi(ve),Ft(ve),j)+.027*Ft(33*j+4*ve)),Me=Math.min(1,ay(j*6))*(1.32-(1.32-ie)*Sp(j,10))*Ee;return[-.92+.39*(1-j)-Me*fi(ve),-1.07+(_e+1.07)*j,.82+Me*Ft(ve)*1.04]}),N.position.set(-.92,_e,.82),N.rotation.x=1.48,N.scale.set(ie,ie,1),ce.position.set(-.92,_e,.82)}le(ze[1])}return we}var oy=i=>new F(...i),Pt=2*Math.PI,{sin:Rn,cos:Cs}=Math;function fn(i,e,t,n,r=n,s=32,a=16){let o=new Xi(t.map(oy)),l=new Pr(o,s,1,a,!1),c=l.attributes.position;for(let d=0;d<=s;d++){let h=d/s,f=o.getPointAt(h),g=(n+(r-n)*h)*(1+.023*Rn(17*h)+.012*Rn(44*h));for(let x=0;x<=a;x++){let m=d*(a+1)+x;c.setXYZ(m,f.x+g*(c.getX(m)-f.x),f.y+g*(c.getY(m)-f.y),f.z+g*(c.getZ(m)-f.z))}}l.computeVertexNormals();let u=new bt(l,e);return i.add(u),u}function dc(i,e,t=!1){let n=e.skin("#391422",2.8,1.55,.37,.78,1,6),r=e.skin(t?"#793739":"#833639",2.5,1.6,.46,1,1,6),s=e.skin(t?"#c98379":"#aa5551",1.1,1.6,.76,1.12,1,4),a=e.skin("#a26d76",1.85,1.46,.6,1.17,1,4);lt(i,n,[0,0,-6],[12,10,3.25],.13,.9,100);let o=t?1.17:1;dt(i,r,170,64).setShape((c,u)=>{let d=Pt*c,h=(1.38+u*2.94+.071*Cs(13*d+u*3)+.075*Rn(9*d-5*u)+.032*Rn(39*d+8*u))*o;return[Cs(d)*h*1.14+.21*Rn(u*7),Rn(d)*h,-2.25+4.13*u+.36*Cs(d*3+2*u)-(t?1.42*Math.max(0,Rn(d))**3:0)+.14*Rn(d*11+13*u)]});for(let c=0;c<10;c++){let u=Pt*c/10,d=(3.88+.48*Rn(c*19))*o,h=lt(i,c%3?s:a,[Cs(u)*d*1.26,Rn(u)*d,.33+.82*Rn(c*23)],[1.05+.2*Rn(c),2.05,1.26],.13,.88,72);h.rotation.z=u+.26*Cs(c*7)}}function ui(i,e,t,n=20){let r=dt(i,e,6,n),s=new F,a=new F,o=new F,l=new F,c=new F(.46,.79,.39);return(u,d,h=[0,0,0],f=1)=>{if(r.visible=f>.001,!r.visible)return;let g=r.geometry.attributes.position,x=0;for(let m=0;m<=n;m++){let p=f*m/n,v=p*(1-p)*4;for(let S=0;S<3;S++)l.setComponent(S,u[S]*(1-p)+d[S]*p+v*h[S]),o.setComponent(S,d[S]-u[S]+(4-8*p)*h[S]);s.crossVectors(o,c).normalize().multiplyScalar(t),a.crossVectors(o,s).normalize().multiplyScalar(t);for(let S=0;S<=6;S++){let M=Cs(S*Pt/6),w=Rn(S*Pt/6);g.setXYZ(x++,l.x+s.x*M+a.x*w,l.y+s.y*M+a.y*w,l.z+s.z*M+a.z*w)}}g.needsUpdate=!0,r.geometry.computeVertexNormals()}}function ly(i,e,t){let n={value:0},r={value:0},s={value:0},a={value:0},o=new Nt({uniforms:{clock:n,phase:r,speed:s,pressure:a,light:e.power},vertexShader:`
    uniform float clock,phase,speed,pressure;
    varying vec2 xy;
    varying vec3 w;
    void main(){
      xy=position.xy;
      float r=length(xy);
      float h=.033*sin(10.*r+phase*9.+sin(xy.y*9.))+.022*sin(12.*xy.y+clock*7.+sin(xy.x*7.));
      w=position+vec3(0.,0.,pressure*.114+h*(.21+abs(speed))+.093*r*r);
      gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
    }`,fragmentShader:`
    uniform float clock,phase,speed,light;
    varying vec2 xy;
    varying vec3 w;
    void main(){
      float r=length(xy);
      vec2 p=xy+.058*vec2(sin(xy.y*9.+clock*4.),cos(xy.x*6.+clock*3.));
      float s=sin(length(p)*19.+phase*17.+2.*sin(p.x*4.-clock));
      float t=sin(18.*p.y+phase*10.+sin(42.*p.x-clock*4.));
      float a=.57*s+.23*t+.2*sin(53.*p.y+clock*14.+p.x*39.);
      vec3 n=normalize(cross(dFdx(w),dFdy(w))+.075*vec3(a,t,0.));
      vec3 v=normalize(cameraPosition-w);
      float shine=pow(max(dot(n,normalize(v+vec3(.13,.12,0.))),0.),245.);
      float ripple=pow(max(0.,.5+.5*sin(24.*r+phase*12.+s*.7+t*.4)),16.);
      shine+=.57*ripple*smoothstep(.25,.94,t)*(.25+abs(speed));
      float glint=pow(max(dot(n,normalize(v+vec3(-.18,-.12,0.))),0.),510.);
      vec3 color=mix(vec3(.18,.009,.025),vec3(.62,.021,.042),.43+.21*a+.16*abs(speed));
      float shade=1.-.72*smoothstep(.32,1.46,r);
      color+=(.045+.61*shine+.32*glint)*vec3(1.,.79,.81);
      gl_FragColor=vec4(color*light*shade,1.);
    }`,side:cn});return dt(i,o,96,48).setShape((c,u)=>[(t?.17:0)+(t?1.23:1.86)*Math.cos(Pt*c)*u,(t?.03:-.1)+(t?1.14:1.35)*Math.sin(Pt*c)*u,t?-.59:-1.19]),c=>{n.value=c.eddy,r.value=c.transport,s.value=c.flow,a.value=c.recoil}}function Ap(i,e,t){let n=t==="coronary",r=t==="septum",s=!n&&ly(i,e,r),a=new wr({color:16766646,transparent:!0,opacity:.83,depthWrite:!1}),o=new Ai(new mn(1,8,6),a,n?11:38);o.frustumCulled=!1,i.add(o);let l=new Yt,c=new F(0,0,1),u=new F;return d=>{if(s&&s(d),o.visible=!!d.tracers&&!d.stopped&&(!r||d.progress("unroll")<.99),!o.visible)return;let h=d.flow<0;a.color.set(h?16741205:16769973),a.opacity=n?.85:ye(Math.abs(d.flow)*2.9,.08,.9);for(let f=0;f<o.count;f++){let g=f*13/o.count+d.transport*(n?.48:1.05),x=g-Math.floor(g),m=f*2.4+.32*Math.sin(x*4+f),p=.19+.81*(f*29%41)/41,v,S;if(n){let w=T=>{let A=d.pose(Jr(.849-.75*T));return A[2]+=.104,A};v=w(x),S=w(x+.019)}else{let w=T=>{let A=r?.68*(.39+.61*T):.75*(.44+.56*T)*(.18+.82*d.opening);return[(r?.17:0)+Math.cos(m)*A*p,(r?.03:-.17)+Math.sin(m)*A*p*.68,r?-.39+T*1.58:1.48-T*2.4]};v=w(x),S=w(x+.035)}l.position.fromArray(v),u.fromArray(S).sub(l.position).normalize(),l.quaternion.setFromUnitVectors(c,u);let M=.018*ye(Math.min(x,1-x)*12);l.scale.set(M,M,M*(1.5+Math.abs(d.flow)*3.2)),l.updateMatrix(),o.setMatrixAt(f,l.matrix)}o.instanceMatrix.needsUpdate=!0}}var{cos:au,sin:Vt}=Math;function Ep(i,e){dc(i,e,!0);let t=Br(1478),n={value:0},r={value:0},s={value:0},a={value:new Se},o=new Xt;i.add(o);let l=(..._)=>{let y=e.skin(..._);return Object.assign(y.uniforms,{pulse:n,late:r,stability:s,anchor:a}),y.vertexShader=lh+y.vertexShader.replace("  if(tissue==1.",ch+"  if(tissue==1."),y},c=l("#a94f54",2.05,1.41,.67,1.09,1,9),u=l("#8b3840",1.47,1.29,.7,1.05,1,6),d=l("#983239",.57,.65,.51,.64,1,5),h=l("#c07767",1.4,.93,.68,.84,1,5),f=l("#623e53",.7,.64,.46,.68,1,5),g=l("#955966",1.1,.72,.78,.84,1,5),x=l("#d19372",1.06,.89,.72,1.09,1,2),m=l("#e5ad88",1.06,.89,.55,.97,1,2),p=l("#f7c7b2",1.28,.57,.69,.89,.18,4);dt(o,c,184,118).setShape((_,y)=>ur(y,Pt*_)),fn(o,h,[[-.33,1.08,-.35],[-.45,1.91,-.16],[-.34,2.5,-.28],[.16,2.83,-.42],[.78,2.59,-.84],[.91,1.42,-1.47]],.495,.36,76,40);for(let _=0;_<3;_++){let y=-.32+.31*_;fn(o,h,[[y,2.66,-.38],[y+.02,3.11,-.45],[y+.14*(_-1),3.62,-.54],[y+.24*(_-1),4.5,-1.4]],.153,.098,28,18)}fn(o,g,[[-.5,.64,.24],[-.19,1.19,.5],[.18,1.64,.36],[.58,2.07,-.18],[1.47,2.3,-.93],[2.74,2.38,-1.78]],.4,.263,54,34),fn(o,g,[[.49,1.9,-.06],[.27,2.01,-.73],[-1.49,2.05,-.8],[-2.14,2.23,-1.37]],.26,.22,38),fn(o,f,[[-1.54,-1.14,-1.08],[-1.54,.98,-.54],[-1.4,2.1,-.38],[-1.52,3.6,-.88]],.35,.27,40,28),lt(o,u,[-1.66,.86,-.21],[.85,1.13,.87],.065,.87,92).rotation.z=-.27,lt(o,u,[.96,1.25,-.48],[.92,.71,.93],.094,.91,85).rotation.z=.16,lt(o,u,[-1.13,1.42,.39],[.71,.45,.37],.13,.74,70).rotation.z=-.25,lt(o,u,[.89,1.33,.31],[.51,.33,.38],.17,.83,64).rotation.z=.44;let S=(_,y,I)=>{let C=ur(_,y);return C[2]+=I,C},M=(_,y)=>Array.from({length:_},(I,C)=>y(C/(_-1))),w=M(54,_=>{let y=.9-.862*_;return S(y,On(y),.103-.045*_)});w.unshift([.27,1.48,.12],[.05,1.39,.56]),fn(o,d,w,.085,.026,132,19);let T=_=>On(_)-.145+.024*Vt(_*17);fn(o,f,M(58,_=>{let y=.09+_*.79;return S(y,T(y),.044)}),.022,.074,97,14);for(let _=0;_<14;_++){let N=function(X,$){let le=(t()-.5)*.38;return M(26,ce=>{let re=X+(1-X)*ce,Ce=C*(1-re*L)-.024*Vt(re*5+_)*re-.01*Vt(11*re+_),Ze=k(Ce+$*ce+.008*Vt(8*ce)),He=(y?On(C):T(C))+I*(.24+C*D)*re+.056*Vt(10*re+_)*re+le*ce+.025*Vt(6*ce)*ce;return S(Ze,He,.052-.034*re)})},y=_%2===0,I=y?1:-1,C=.815-.05*_+.026*(t()-.5),L=.15+t()*.26,D=.57+.41*t(),U=(X,$=0)=>{let le=C*(1-X*L)-.024*Vt(X*5+_)*X-.01*Vt(11*X+_),ce=(y?On(C):T(C))+I*(.24+C*D)*X+.056*Vt(10*X+_)*X+$;return S(le,ce,.051-.038*X)},k=X=>Math.max(.03,Math.min(.875,X)),z=y?d:f;fn(o,z,M(29,X=>U(X)),.042,.004,39,10);for(let X=1;X<4;X++)fn(o,z,N(.17*X,(X%2?1:-1)*(.05+t()*.09)),.018,.002,22,7)}for(let _ of[-1,1])fn(o,_<0?d:f,M(29,y=>S(.838+.027*Vt(4*y),_*y*1.9,.056)),.079,.041,56,14),_<0&&fn(o,d,M(27,y=>S(.832-y*.583,-1.25+.51*y,.048)),.052,.014,48,10);let A=new Yt;for(let _ of[x,m]){let y=new Ai(new mn(1,11,8),_,490);y.frustumCulled=!1;for(let I=0;I<y.count;I++){let C=I<184,L=t()<.5?-1:1,D=C?.817+t()*.093:.14+.712*t()**.64,U=C?(t()-.5)*2.86:On(D)+L*(.056+.165*t()**2),N=C?.04+.065*t():(.015+.053*t())*(.49+D),k=S(D,U,.012+t()*.016);A.position.set(...k),A.rotation.set(.18*t(),U,t()*3),A.scale.set(N*1.82,N*1.21,N*.31),A.updateMatrix(),y.setMatrixAt(I,A.matrix)}o.add(y)}dt(o,p,26,87).setShape((_,y)=>{let I=.19+.64*y;return S(I,On(I)+.45*(_-.54),.062+.13*Vt(_*Math.PI)**2+.012*Vt(31*_+76*y))});for(let _ of[-1,1])dt(o,m,34,125).setShape((y,I)=>{let C=.104+.745*I,L=On(C)+_*(.039+y*(.182+.045*Vt(C*28)+.046*au(C*36)));return S(C,L,.029+.018*Vt(65*I+4*y)+.017*au(29*y+146*I)-.094*y**5-.013*(y-.49)**2)});for(let _ of[-1,1])dt(o,p,33,105).setShape((y,I)=>{let C=.19+.654*I,L=On(C)+_*(.073+y*(.56+.061*Vt(C*28)));return S(C,L,.024+.086*(1-y)**2+.009*Vt(I*71+4*y))});for(let _ of[-1,1])dt(i,e.skin("#b68890",1.34,1.82,.88,1.2,1,4),46,100).setShape((I,C)=>{let L=(C-.5)*8;return[_*(2.89+.18*L+.28*Vt(C*5)+.069*Vt(29*C)+1.49*I),L,-.57+I*2.35+.07*au(15*I+5*C)+.029*Vt(51*I+21*C)]});return _=>{n.value=_.beat,r.value=_.late,a.value.fromArray(_.anchor),s.value=_.stable}}var{sin:Rs,cos:Ps}=Math;function Ba(i,e,t,n){let r=dt(i,e,8,t),s=new F,a=new F,o=new F,l=new F;return c=>{if(r.visible=!!c,!c)return;let u=r.geometry.attributes.position;s.set(0,0,1);for(let d=0;d<=t;d++){o.fromArray(c[Math.min(d+1,t)]).sub(l.fromArray(c[Math.max(0,d-1)])).normalize(),Math.abs(o.dot(s))>.997&&s.set(0,1,0),a.crossVectors(o,s).normalize(),s.crossVectors(a,o).normalize();let h=n(d/t);for(let f=0;f<=8;f++)l.fromArray(c[d]).addScaledVector(s,h*Ps(Pt*f/8)).addScaledVector(a,h*Rs(Pt*f/8)),u.setXYZ(d*9+f,l.x,l.y,l.z)}u.needsUpdate=!0,r.geometry.computeVertexNormals()}}function Cp(i,e,t){let n=new Yr(28),r=Ba(i,e.steel("#f1e5de",1),30,x=>.014*(.075+.925*Ot(x*4))),s=Ba(i,t,n.n,()=>.0095),a=ui(i,t,.009,28),o=Ba(i,t,64,()=>.012),l=Ba(i,t,24,()=>.011),c=Ba(i,t,18,()=>.009),u=new Yr(24),d=new Yr(18),h=-1,f=-1;function g(){o(null),l(null),c(null)}return(x,m,p,v,S,M)=>{let w=m[1];if(!x.sewing||w.name!=="needle"){g(),r(null),s(null),a([0,0,0],[0,0,0],[],0),h=-1;return}let T=x.index-2,A=x.fraction,_=rn[T],y=uh(A),I=p(_,.855),C=Fi(_,1.39,x);C[2]+=.079;let L=x.target,D=S||h!==T||f!==x.stitchStage;if(h=T,f=x.stitchStage,x.stitchStage){r(null);let se=x.stitchStage===2,De=se?1:A,we=se?Ot(A):0,he=wt(I,C,.44);he[2]=Math.max(I[2],C[2])+.048;let Qe=xi(T),ze=m[0],ae=x.traction||M||x.assisted?ze.pos:x.supportPoint,ne=x.held||M?w.pos:L,ue=wt(Qe,he,we);ue[0]+=.16*(ae[0]-x.supportPoint[0])*(1-we),ue[1]+=.16*(ae[1]-x.supportPoint[1])*(1-we);let P=Array.from({length:65},(pe,R)=>{let b=R/64,O=De*b,q=O*Pt,ee=.275*(1-we)+.038,J=.058*Math.sin(2*q)+.087*(b-.5);return[ue[0]+ee*Math.cos(q),ue[1]+ee*.89*Math.sin(q),ue[2]+J*(1-.68*we)+.067*Math.sin(q+w.roll)*(1-we)]});o(De>.004?P:null);let Ne=P[0],oe=P.at(-1),Re=1-we;l(u.solve(he,ae,.018+.12*Re,v,D)),c(d.solve(C,Ne,.01+.081*Re,v,D)),s(n.solve(oe,ne,.009+.18*Re,v,D)),a(I,he,[-.012,.012,.06*(1-we)+.018]);return}g();let U=x.held&&ut(w.goal,L)<.48,N=A>.015&&!x.held&&!M,k=U||N?L:w.pos,z=_+.58*w.roll+.12,X=1.06-1.86*Ot(A*2)+1.23*y,$=.254,le=Array.from({length:31},(se,De)=>{let we=2.59*De/30,he=$*(Rs(X)-Rs(X+we)),Qe=.093*Rs(we)*Ps(w.roll);return[k[0]+he*Ps(z)-Qe*Rs(z),k[1]+he*Rs(z)+Qe*Ps(z),k[2]+$*(Ps(X)-Ps(X+we))]});r(le);let ce=le.at(-1),re=le[21],Ce=p(_-.37,.81);Ce[2]+=.025;let Ze=Ot((A-.17)/.35),He=wt(Ce,I,Ze),Z=ce,fe=wt(He,C,Ot((A-.51)/.11));if(a(I,C,[0,0,-.185],Ot((A-.13)/.42)),v||D){let se=n.solve(fe,Z,.61*(1-y)+.006,v,D);s(se)}if(!N)return{handle:re,roll:w.roll+X*.67}}}var{sin:at,cos:Pn,exp:Zb,PI:Pi}=Math;function Rp(i){let{position:e,uv:t}=i.geometry.attributes;for(let n=0;n<e.count;n++){let r=e.getX(n),s=e.getY(n);t.setXY(n,.5+.123*r+.018*at(s*3+r),.5+.136*s+.024*at(r*3+s))}t.needsUpdate=!0}function Pp(i,e){dc(i,e);let t=e.skin("#651e27",1.6,.82,.41,.92,1,6),n=e.skin("#9e4139",1.3,.89,.53,1.13,1,6),r=e.skin("#9b4b40",.7,.9,.75,.93,1,6),s=e.skin("#ce806c",1.4,.95,.68,1.04,1,4),a=e.skin("#eacfb1",.35,.84,.42,.67,1,5);for(let o=0;o<25;o++){let l=Pt*o/25,c=lt(i,o%3?t:n,[1.05*Pn(l),1.47*at(l),-2.04+.24*at(31*l)],[.24,.67,.42],.15,.79,40);c.rotation.z=l-1.48}return{deep:t,muscle:n,tissue:s,cords:a,ridges:r}}function Ip(i,e){let{deep:t,muscle:n,tissue:r,cords:s}=Pp(i,e),a=e.skin("#360f18",1.4,1.3,.91,1.17,1,8);lt(i,a,[0,0,-2.55],[1.22,1.2,.88],.19,.95,70);let o=e.skin("#e4b499",1.45,.61,.51,.97,1,4),l=e.skin("#edc4a3",.33,.28,.25,.85,1,5),c=e.skin("#81d4d1",.46,.32,.1,.82,1,5),u=(g,x)=>[1.73*Pn(g)*x,1.14*at(g)*x-.04-.1*at(g)**2,.51-.095*Pn(2*g)+.048*at(3*g)],d=dt(i,n,168,56);d.setShape((g,x)=>{let m=Pt*g,p=u(m,.962+1.68*x);return p[2]+=.21*at(Pi*x)+.87*x*x+.14*at(10*m+4*x)*x+.076*at(7*x+5*m)+.047*at(19*x+8*m)*x+.1*Pn(19*x+2*at(7*m)+m)*x,p}),Rp(d),dt(i,r,140,29).setShape((g,x)=>{let m=Pt*g,p=u(m,.928+.31*x);return p[2]+=.118*at(x*Pi)-.032+.03*at(15*m+3*x)+.015*Pn(42*m+9*x)+.035*Pn(5*m+3*x),p});for(let g of[-1,1]){let x=lt(i,n,[g*.86,-.21,-1.39],[.41,.47,.81],.09,.9,65);x.rotation.y=g*.39,lt(i,t,[g*1.46,.04,-.52],[.68,1.26,.77],.15,.78,64);for(let m=0;m<6;m++){let p=g*.76+.034*m;fn(i,n,[[p,.05*m-.45,-.81],[p*1.12,.03*m-.54,-1.24],[p*1.46,-.85,-2.21]],.072,.13)}}let h=[-1,1].map(g=>{let x=dt(i,o,106,35),m=dt(i,l,92,7),p=Array.from({length:16},(v,S)=>({u:.078+.846*S/15,cord:ui(i,s,.008+.005*(S%3)/2),fork:ui(i,s,.007,11)}));return v=>{x.setShape((S,M)=>{let w=hn(S,M,g,v);return w[2]+=.016*at(33*S+M*5+Pn(17*S))*at(M*Pi)+.007*at(91*S+M*5)*at(M*Pi),w}),m.setShape((S,M)=>{let w=hn(S,.947+.053*M,g,v);return w[2]+=.027*at(Pi*M),w}),p.forEach(({u:S,cord:M,fork:w},T)=>{let _=[(S<.5?-1:1)*(.79+.087*Pn(T*7)),-.23+.16*g+.071*at(11*T),-.76+.06*Pn(T*3)],y=hn(S,1,g,v),I=[.077*at(T*31),.13*g,.11*v.opening];M(_,y,I),w(y.map((C,L)=>C*.59+_[L]*.41+.968*I[L]),hn(S+.044,.97,g,v),[0,.04*g,.016])})}}),f=[.47,.55].map(g=>({u:g,draw:ui(i,c,.019,22),knot:lt(i,c,[0,0,0],[.048,.034,.03],.045,1,18)}));return g=>{h.forEach(x=>x(g)),f.forEach(({u:x,draw:m,knot:p})=>{let v=hn(x,.902,-1,g);p.position.fromArray(v),p.position.z+=.033,p.visible=g.correction>.5,m([x>.5?.72:-.72,-.31,-.68],v,[.04,-.046,g.opening*.11],g.correction)})}}function Lp(i,e){let{deep:t,muscle:n,tissue:r,ridges:s}=Pp(i,e),a=e.skin("#d6b4a3",1.72,1.47,.05,1.23,1,7),o=e.skin("#244458",.23,.63,.16,.74,1,5),l=e.skin("#dfc0b4",.28,.44,.15,.8,1,7),c=e.skin("#a5524e",2.12,1.41,.92,1.15,1,4),u=lt(i,t,[.21,.07,-2.62],[2.02,2.06,1.06],.062,.87,92),d=dt(i,r,176,44),h=T=>d.setShape((A,_)=>{let y=Pt*A,I=Fi(y,.926+.59*_*_+.045*at(5*y+.4)+.026*at(9*y+1.1),T);return I[2]+=.088*at(_*Pi)-.89*(1-_)**8+.023*at(21*y+4*_)+.014*at(17*_-42*y)+.04*at(5*y-2*_),I}),f=dt(i,c,174,72);f.setShape((T,A)=>{let _=Pt*T,y=Nn(_,1.13+3.9*A);return y[2]+=-.037+.16*at(7*_+7*A)*A+.047*Pn(16*A+5*_)+.071*at(19*_+7*A)*at(A*Pi)+.068*Pn(3*_+7*A)+1.19*A*A+.19*at(Pi*A),y}),Rp(f);for(let T=0;T<11;T++){let A=2.18+.115*T,_=2.23+.37*at(2*T),y=Array.from({length:14},(I,C)=>{let L=A+C*.088,D=Nn(L,_+.071*at(L*11+T*.48)+.044*C);return D[2]+=.1+.16*Pn(2*L+.3*T)+.03*C-.55*((C-6.5)/6.5)**6,D});fn(i,T%3?s:n,y,.091,.046,20,11)}let g=dt(i,a,144,60),x=g.geometry.attributes.uv;for(let T=0;T<x.count;T++){let A=Pt*x.getX(T),_=.5*x.getY(T);x.setXY(T,.5+_*Pn(A),.5+_*at(A))}x.needsUpdate=!0;let m=dt(i,l,112,6),p=rn,v=Cp(i,e,o),S=p.map((T,A)=>({a:T,stitch:ui(i,o,.012),loop:ui(i,o,.009),knot:lt(i,o,[0,0,0],[.042,.032,.027],.11,1,22),tails:[ui(i,o,.011,12),ui(i,o,.011,12)]})),M=e.skin("#811322",.57,.57,.23,.34,1,5),w=p.map(()=>lt(i,M,[0,0,0],[1,1,1],.09,1,23));return(T,A,_,y,I,C)=>{u.position.z=-2.65+.14*T.beat;let L=Rc(T);return h(T),g.setShape((D,U)=>L(Pt*D,U)),m.setShape((D,U)=>{let N=L(Pt*D,.946+.054*U);return N[2]+=.012+.018*at(Pi*U),N}),S.forEach(({a:D,stitch:U,loop:N,knot:k,tails:z},X)=>{let $=T.progress("stitch"+X),le=Ka(T,X),ce=L(D,.855),re=Fi(D,1.39,T);ce[2]+=.017,re[2]+=.076;let Ce=.113+.097*(1-le),Ze=T.index>X+2,He=ce.map((De,we)=>De*.56+re[we]*.44);He[2]=Math.max(ce[2],re[2])+.048;let Z=Ze?1:ye(($-.9)*10);U(ce,He,[.007,.009,.35*Ce],Z),N(re,He,[-.013,.014,Ce*.47],Z),k.visible=Ze,k.position.fromArray(He),z.forEach((De,we)=>{let he=we===0?-1:1;De(He,[He[0]+.133*he,He[1]+.056*he+.024*Math.cos(D),He[2]+.062],[0,.025*he,.033],Ze?1:0)});let fe=w[X],se=ye(($-.35)*4)*(.061-.039*le)*(.81+.19*T.recoil);fe.visible=se>0,fe.position.fromArray(re),fe.scale.set(se,se*1.39,se*.63)}),v(T,_,L,y,I,C)}}function Dp(i,e){let t=new an(2,2,{depthTexture:new ii(2,2,Tn),samples:0}),n=new Se,r=new Sr,s=new Ir(-1,1,1,-1,0,2),a=new Nt({uniforms:{rgb:{value:t.texture},depth:{value:t.depthTexture},size:{value:n},nearFar:{value:new Se(e.near,e.far)}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 v;
    uniform vec2 size,nearFar;
    uniform sampler2D rgb,depth;
    float linearZ(vec2 uv){
      return nearFar.x*nearFar.y/(nearFar.y-texture2D(depth,uv).r*(nearFar.y-nearFar.x));
    }
    float random(vec2 x){return fract(52.982*fract(dot(x,vec2(.06711056,.00583715))));}
    float shade(float delta,float radius){
      return smoothstep(.03,.95,delta/radius)*(1.-smoothstep(.35,1.6,delta));
    }
    void main(){
      float z=linearZ(v);
      float rnd=random(gl_FragCoord.xy);
      float angle=rnd*3.1416;
      vec2 dir=vec2(cos(angle),sin(angle));
      float occ=0.;
      for(int i=0;i<7;i++){
        float r=.018+float(i*i)*.0054;
        vec2 stepUV=dir*(r*size.y/(.65*z))/size;
        float a=z-linearZ(v+stepUV),b=z-linearZ(v-stepUV);
        occ+=(shade(a,r)+shade(b,r))*smoothstep(-.025,.65,(a+b)/r);
        dir=mat2(.3624,.932,-.932,.3624)*dir;
      }
      vec2 d=vec2(.68)/size;
      vec3 center=texture2D(rgb,v).rgb;
      vec3 blur=.25*(texture2D(rgb,v+d).rgb+texture2D(rgb,v-d).rgb+
        texture2D(rgb,v+vec2(d.x,-d.y)).rgb+texture2D(rgb,v+vec2(-d.x,d.y)).rgb);
      vec3 c=mix(center,blur,.48);
      c*=exp(-vec3(.078,.108,.102)*occ);
      c+=max(blur-.67,vec3(0.))*.18;
      c+=.017*(rnd-.5);
      gl_FragColor=vec4(c,1.);
    }`});return r.add(new bt(new Gn(2,2),a)),o=>{i.getDrawingBufferSize(n),(t.width!==n.x||t.height!==n.y)&&t.setSize(n.x,n.y),i.setRenderTarget(t),i.render(o,e),i.setRenderTarget(null),i.render(r,s)}}var ka=new F;function Dn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;ka.copy(e),ka[n]=0,ka.normalize();let c=.5*a/(a+o),u=1-ka.angleTo(i)/l;return Math.sign(ka[t])===1?u*c:o/(a+o)+c+c*(1-u)}var pc=class i extends ri{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,u=new F(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new F,m=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*s,d[p+1]=u.y*Math.sign(l.y)+c.y*s,d[p+2]=u.z*Math.sign(l.z)+c.z*s,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[v+0]=Dn(x,c,"z","y",s,n),f[v+1]=1-Dn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),f[v+0]=1-Dn(x,c,"z","y",s,n),f[v+1]=1-Dn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),f[v+0]=1-Dn(x,c,"x","z",s,e),f[v+1]=Dn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Dn(x,c,"x","z",s,e),f[v+1]=1-Dn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),f[v+0]=1-Dn(x,c,"x","y",s,e),f[v+1]=1-Dn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),f[v+0]=Dn(x,c,"x","y",s,e),f[v+1]=1-Dn(x,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Fp(i,e,t,n){let r=e.steel("#d8d0c9"),s=e.steel("#524859",.21),a=e.steel("#8b8c91"),o=e.steel("#fff6df",.12),l=e.steel("#252530",.26),c=new Xt;i.add(c);let u={};function d(M,w,T,A,_,y){let I=new bt(w,T);return I.position.set(A,_,y),M.add(I),I}function h(M,w,T,A,_,y){let I=new Ar(_,A,T-w,36);return I.rotateX(Math.PI/2),d(M,I,y,0,0,(w+T)/2)}function f(M,w,T,A,_,y,I,C=r){return d(M,new pc(w,T,A,2,.012),C,_,y,I)}let g=new Xt;if(n){let M=e.steel("#84cdca",.18);for(let w of[0,.92]){f(g,.16,.94,.086,w,0,-.032,M),f(g,.118,.93,.074,w,0,.038);for(let T=0;T<6;T++){let A=h(g,.072,.087,.034,.034,a);A.position.x=w,A.position.y=-.357+T*.143}}er(g,[[0,.36,.045],[.086,.565,.128],[.54,.595,.16],[.87,.545,.12],[.92,.36,.045]],.041,r,36),i.add(g)}for(let M of n?["grasp","probe","needle","stabilizer"]:Object.keys(Ns)){let w=new Xt,T=[];if(c.add(w),u[M]={part:w,jaws:T},M==="stabilizer"){h(w,.06,11,.066,.113,r),h(w,.53,10,.095,.122,s),d(w,new mn(.104,22,16),a,0,0,.03);for(let A=0;A<4;A++)h(w,.25+A*.06,.28+A*.06,.072,.072,a)}else if(M==="hook"||M==="probe")h(w,.79,13,.109,.135,s),h(w,.78,.82,.115,.115,l),h(w,.27,.79,.039,.106,o),h(w,.14,.3,.029,.029,r),M==="hook"?er(w,[[0,0,.17],[0,0,.055],[.024,0,.005],[.095,0,-.025],[.125,0,.06]],.028,r,26):(h(w,0,.18,.018,.028,r),d(w,new mn(.044,18,12),r,0,0,0));else if(M==="suction"||M==="bag"){h(w,.04,12,.092,.108,r),h(w,0,.06,.099,.099,a),h(w,-.002,.001,.078,.078,l);for(let A=0;A<4;A++)h(w,.21+.047*A,.231+.047*A,.095,.095,a);if(M==="bag"){let A=d(w,new Rr(.41,.021,12,54),o,0,0,-.35);A.scale.x=1.2,A.rotation.x=1.35}}else{h(w,1.15,12,.107,.136,s),h(w,.52,1.17,.098,.11,r),h(w,.42,.56,.075,.097,a);for(let y of[.52,.58,1.1,1.17])h(w,y,y+.018,.11,.11,a);let A=h(w,-.088,.088,.067,.067,r);A.position.z=.46,A.rotation.x=Math.PI/2;let _=h(w,-.092,.092,.032,.032,l);_.position.z=.46,_.rotation.x=Math.PI/2;for(let y of[-1,1]){let I=new Xt;if(w.add(I),T.push(I),I.position.set(.017*y,0,.46),M==="grasp"){let C=new ps;C.moveTo(-.06,0),C.lineTo(-.065,.399),C.quadraticCurveTo(-.063,.47,0,.47),C.quadraticCurveTo(.063,.47,.065,.399),C.lineTo(.06,0),C.closePath();let L=new Er;L.moveTo(-.031,.11),L.lineTo(.031,.11),L.lineTo(.031,.389),L.quadraticCurveTo(0,.455,-.031,.389),L.closePath(),C.holes.push(L);let D=new Ma(C,{depth:.024,bevelEnabled:!0,bevelSegments:3,bevelSize:.008,bevelThickness:.006});d(I,D,r,.012,0,0).rotation.set(-Math.PI/2,0,Math.PI/2,"ZXY");for(let N=0;N<10;N++)f(I,.014,.022,.014,-y*.016,.047,-.105-N*.031,a)}else M==="needle"?(f(I,.05,.087,.465,.006*y,0,-.224),f(I,.035,.064,.22,-.014*y,0,-.353,a),y>0&&n!=="septum"&&er(I,[[0,0,-.45],[-.04,.146,-.49],[-.13,.189,-.52],[-.23,.12,-.53],[-.257,.025,-.525]],.013,r,22)):M==="scissors"?(f(I,.061,.04,.55,0,y*.023,-.22),f(I,.018,.042,.45,-y*.029,y*.023,-.267,o)):(f(I,.075,.122,.485,.03*y,0,-.19),f(I,.07,.116,.13,.016*y,0,-.449),f(I,.017,.085,.227,-.024*y,0,-.373,a))}}}let x=new F,m=new F,p=new F,v=new F,S=new _t;return(M,w,T,A,_=0,y=0,I=0)=>{if(c.visible=!!M,g.visible=!!M&&w==="stabilizer",g.visible&&(g.position.fromArray(M),g.rotation.z=.13*_,g.rotation.y=.18),!M)return;let C=w==="hook"||w==="probe",L=C?1.73:w==="grasp"?1.36:1.27;c.scale.set(L,L,C?1.66:w==="grasp"?1.89:1.36),t===2?v.set(-6,.5,3.12):t?v.set(1.55-y*.59,5.6,3.95):v.set(-6+y*2.29-3.26*I,.78+y*3.46-1.15*I,3.26+2.46*I),n&&(v.set(t?5.8:-5.8,t?2.68:1.48,5.1),c.scale.multiplyScalar(n==="coronary"?.72:.79)),c.position.fromArray(M);for(let U in u)u[U].part.visible=U===w;if(w==="bag"){let U=u.bag.part.children.at(-1);U.visible=!A}x.copy(v).sub(c.position).normalize(),m.set(-x.y,x.x,0).normalize(),p.crossVectors(x,m).normalize(),c.quaternion.setFromRotationMatrix(S.makeBasis(m,p,x)),c.rotateZ((w==="grasp"?.69:.13)+_);let D=(1-T)*(w==="needle"?.16:w==="clip"?.33:.51)+.018;u[w].jaws.forEach((U,N)=>U.rotation.y=(N===0?1:-1)*D),t!==2&&(t?e.markB:e.markA).fromArray(M)}}var Up=[[0,.03,9.54],[-.12,-.25,5.94],[-.06,-.31,5.84],[-.64,1.19,7.15],[-.74,.69,9.35],[.19,.59,7.71],[0,1.28,10.38]];function Np(i,e){let t=new oc({canvas:i,antialias:!0,powerPreference:"high-performance"}),n=new Sr,r=new tn(36,1,.08,50);n.background=new st("#260d15");let s=Dp(t,r),a=mp(),o=(e?{coronary:Ep,mitral:Ip,septum:Lp}[e]:Tp)(n,a),l=e&&Ap(n,a,e),c=[0,1,2].map(w=>Fp(n,a,w,e)),u=0,d=0,h={yaw:0,pitch:0,roll:0,zoom:1,light:1},f,g=Up[0];function x(){f=i.getBoundingClientRect(),t.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2048/f.width)),t.setSize(f.width,f.height,!1),r.aspect=f.width/f.height,r.updateProjectionMatrix()}x(),new ResizeObserver(x).observe(i);let m=new F;function p(w){return m.fromArray(w).project(r),[(m.x+1)*.5*f.width,(1-m.y)*.5*f.height]}function v(w,T,A){return m.set(w/f.width*2-1,1-2*T/f.height,.5).unproject(r),m.sub(r.position),m.multiplyScalar((A-r.position.z)/m.z).add(r.position).toArray()}function S(w,T,A){let _=Math.min(f.width*.94,f.height*1.52);return v(f.width*.5+(w-.5)*_,f.height*T,A)}function M(w,T,A,_,y=!1,I=!1){let C=Up[w.step.phase];if(w.index===1&&(C=[-.33,.63,8.68]),w.step.phase===0&&w.index===0&&(C=wt(C,[-.24,.52,9.82],w.fraction)),e&&(C=w.topic.views[w.step.phase]),I&&w.sewing){let[Z,fe]=xi(w.index-2);C=[.14+.59*Z,.63*fe,5.64]}let L=y?1:1-Math.exp(-4.85*T);g=wt(g,C,L);let[D,U,N]=g;d+=(Number(I)-d)*L;let k=(N-.52)*(1+d*.018*Math.sin(A*1.13))/h.zoom/Math.min(1,r.aspect/1.24),z=Math.PI/6,X=ye(h.yaw+d*.052*Math.sin(A*.84)+Math.atan2(Math.sin(h.roll)*Math.sin(z),Math.cos(z)),-.89,.89),$=ye(h.pitch+d*.033*Math.sin(A*1.53)+Math.asin(.5*Math.cos(h.roll))-z,-.74,.74);r.position.set(D+k*Math.sin(X)*Math.cos($),U+k*Math.sin($),.52+k*Math.cos(X)*Math.cos($)),r.lookAt(D,U,.52),r.rotateZ(h.roll),r.updateMatrixWorld(),a.power.value=h.light;let le=o(w,A,_,T,y,I);if(e){l(w),_.forEach((Z,fe)=>{let se=fe===1&&le;c[fe](se?se.handle:Z.pos,Z.name,Z.closure,!1,se?se.roll:Z.roll)}),c[2](null),s(n);return}u+=(+(w.index>0&&w.step.phase<5)-u)*L,_.forEach((Z,fe)=>c[fe](Z.pos,Z.name,Z.closure,w.step.phase>4||w.progress("bag")>.001,Z.roll||0,u,w.progress("release")));let ce=w.progress("lift"),re=ye(w.progress("release")*3),Ce=ye((ce-.52)/.48),Ze=Ce*Ce*(3-2*Ce)*(1-re*re),He=ye((Ce-.83)*6)*(1-ye(re*6));c[2](Ze>.001?wt([-5.05,.9,2.05],[-.57,2,1.32],Ze):null,"grasp",He,!1,-.37,0),s(n)}return{frame:M,screen:p,world:v,pointFromVideo:S,options:h,rect:()=>f,reset(){Object.assign(h,{yaw:0,pitch:0,roll:0,zoom:1,light:1})}}}var cy=typeof document<"u"&&new URL("tracker.js",document.currentScript?.src||location.href),fy=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]],ou=()=>({x:.5,y:.5,closed:!1,last:-1/0,armed:!1,streak:0,scale:0,angle:0,rawX:0,rawY:0,vx:0,vy:0,label:0}),lu=i=>Math.atan2(Math.sin(i),Math.cos(i)),mc=(i,e)=>1-Math.exp(-Math.PI*2*i*e);function uy(i,e,t){let n=(c,u)=>Math.hypot((i[c].x-i[u].x)*e,i[c].y-i[u].y),r=c=>i[5][c]*.37+i[9][c]*.33+i[13][c]*.2+i[17][c]*.1,s=Math.max(.03,n(0,9),n(5,17),.94*n(0,5),.98*n(0,13)),a=Math.atan2((i[0].x-i[9].x)*e,i[0].y-i[9].y),o=t?.[0],l=o?(o.categoryName==="Left"?-1:1)*ye((o.score-.54)/.36):0;return{x:1-r("x"),y:r("y"),angle:a,scale:s,ratio:n(4,8)/s,points:i,label:l}}var cu=class{constructor(){this.states=[ou(),ou()],this.dual=-1/0,this.zero=[null,null],this.singleZero=null,this.locked=!1,this.gain=1,this.mode="single"}calibrate(e){let t=this.states.filter(r=>e-r.last<220);if(!t.length)return!1;let n=r=>({x:r.x,y:r.y,scale:r.scale,angle:r.angle});if(t.length===2)this.zero=this.states.map(n);else{if(this.locked)return!1;this.singleZero=n(t[0])}return!0}read(e,t,n,r,s=[]){let a=e.map((h,f)=>uy(h,t,s[f])).sort((h,f)=>h.x-f.x),o=(h,f)=>{let g=this.states[f],x=n-g.last;if(x>850)return Math.abs(h.x-(f?.69:.31))+.075;let m=Math.min(.095,x*.001),p=Math.hypot(h.x-g.rawX-g.vx*m,h.y-g.rawY-g.vy*m),v=Math.max(0,-g.label*h.label),S=Math.min(1,Math.abs(Math.log(h.scale/g.scale)));return p+.19*v+.032*S+.027*Math.abs(lu(h.angle-g.angle))};a.length===2&&(this.dual=n,o(a[0],1)+o(a[1],0)<o(a[0],0)+o(a[1],1)&&a.reverse());let l=this.locked||n-this.dual<650,c=l?"dual":"single",u=c!==this.mode;this.mode=c;let d=[null,null];for(let[h,f]of a.entries()){let g=a.length===2?h:l?+(o(f,1)<o(f,0)):r,x=this.states[g],m=ye((n-x.last)/1e3,.008,.095),p=n-x.last>260||u;p&&Object.assign(x,ou(),{x:f.x,y:f.y,rawX:f.x,rawY:f.y,scale:f.scale,angle:f.angle,label:f.label,initial:{x:f.x,y:f.y,angle:f.angle,scale:f.scale}});let v=mc(4,m);x.vx+=v*(ye((f.x-x.rawX)/m,-3,3)-x.vx),x.vy+=v*(ye((f.y-x.rawY)/m,-3,3)-x.vy);let S=Math.hypot(x.vx,x.vy),M=mc(1.07+Math.min(12,14*S),m);x.x+=(f.x-x.x)*M,x.y+=(f.y-x.y)*M,x.rawX=f.x,x.rawY=f.y,x.angle+=mc(3.3,m)*lu(f.angle-x.angle),x.scale+=mc(2.35,m)*(f.scale-x.scale),f.label&&(x.label+=v*(f.label-x.label)),x.last=n,f.ratio>.47&&(x.armed=!0);let w=x.armed&&f.ratio<(x.closed?.46:.285);x.streak=w!==x.closed?x.streak+1:0,x.streak>=2&&(x.closed=w,x.streak=0);let T=(l?this.zero[g]:this.singleZero)||{...x.initial,x:l?g?.67:.33:.5,y:.52},A=ye((l?g?.57:.43:.5)+(x.x-T.x)*(l?1.48:1.27)*this.gain,.04,.96),_=ye(.5+(x.y-T.y)*1.59*this.gain,.045,.955),y=ye(Math.log(x.scale/T.scale)*1.26,-.29,.34),I=ye(lu(x.angle-T.angle)*1.45,-1.38,1.38),C=x.armed?ye((.86-f.ratio)/.62,0,x.closed?1:.86):0;d[g]={u:A,v:_,depth:y,roll:I,squeeze:C,closed:x.closed,points:f.points,ratio:f.ratio,returning:p}}return d}};function Op(i,e){let t=i.getContext("2d"),n=i.width,r=i.height;t.clearRect(0,0,n,r),e.forEach((s,a)=>{if(!s)return;let o=u=>[(1-s.points[u].x)*n,s.points[u].y*r];t.strokeStyle=a?"#a1ceff":"#69ffe4",t.shadowBlur=6,t.shadowColor="#060914",t.lineWidth=4.5;for(let u of fy)t.beginPath(),u.forEach(d=>t.lineTo(...o(d))),t.stroke();let[l,c]=o(0);t.fillStyle=t.strokeStyle,t.textAlign="center",t.font="bold 31px system-ui",t.fillText(a?"R":"L",ye(l,19,n-19),ye(c+37,32,r-4)),t.fillStyle=s.closed?"#ffbc74":"#fff",s.points.forEach((u,d)=>{t.beginPath(),t.arc(...o(d),d===4||d===8?7:3,0,Math.PI*2),t.fill()})})}var gc=class{constructor(e,t,n,r,s){Object.assign(this,{video:e,canvas:t,active:n,receive:r,status:s}),this.generation=0}calibrate(){return this.gestures?.calibrate(performance.now())}async start(e){if(this.on)return;let t=++this.generation;this.gestures=new cu,this.on=!0,this.status("starting");let n=a=>{t===this.generation&&this.stop(a)},{video:r,canvas:s}=this;try{if(!navigator.mediaDevices?.getUserMedia){n("\u8BF7\u901A\u8FC7\u672C\u673A\u5730\u5740\u7528 Chrome \u6253\u5F00");return}let a=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:720},height:{ideal:480},frameRate:{ideal:30},...e?{deviceId:{exact:e}}:{facingMode:"user"}}});if(t!==this.generation){a.getTracks().forEach(h=>h.stop());return}if(this.stream=a,a.getVideoTracks()[0].onended=()=>n("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00"),r.srcObject=a,await r.play(),t!==this.generation)return;s.width=r.videoWidth,s.height=r.videoHeight,this.status("loading");let o=this.worker=new Worker(cy);o.onerror=()=>n("\u8FFD\u8E2A\u7EBF\u7A0B\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u7528\u65B0\u7248 Chrome \u91CD\u8BD5");let l=!1,c=-1,u=0,d=async h=>{if(t===this.generation&&(this.frame=requestAnimationFrame(d),!(l||r.readyState<2||c===r.currentTime||h-u<32||document.hidden))){l=!0,c=r.currentTime,u=h;try{let f=await createImageBitmap(r);if(t!==this.generation){f.close();return}o.postMessage({image:f,stamp:h},[f])}catch{n("\u6444\u50CF\u5934\u753B\u9762\u8BFB\u53D6\u5931\u8D25")}}};o.onmessage=({data:h})=>{if(t!==this.generation)return;if(h.error){console.error(h.error),n("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5728\u672C\u673A Chrome \u91CD\u8BD5");return}if(h.ready){this.status("ready"),this.frame=requestAnimationFrame(d);return}if(performance.now()-h.stamp>340){l=!1;return}let f=this.gestures.read(h.hands,s.width/s.height,h.stamp,this.active(),h.classes);Op(s,f),this.receive(f,h.stamp),l=!1},o.postMessage({init:!0})}catch(a){n({NotAllowedError:"\u672A\u83B7\u6444\u50CF\u5934\u6743\u9650\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u5141\u8BB8\u540E\u91CD\u8BD5",NotFoundError:"\u6CA1\u6709\u53EF\u7528\u7684\u6444\u50CF\u5934",NotReadableError:"\u6444\u50CF\u5934\u53EF\u80FD\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528"}[a.name]||"\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u6743\u9650")}}stop(e){++this.generation,this.on=!1,this.worker?.terminate(),cancelAnimationFrame(this.frame),this.stream?.getTracks().forEach(t=>t.stop()),this.video.srcObject=null,Op(this.canvas,[]),this.status("off",e)}};var Bp=(i,e,t=[])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t.length&&t.forEach(r=>{let s=Bp(...r);n.appendChild(s)}),n},fu=([i,e,t])=>Bp(i,e,t);var Ye={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var uu=["svg",Ye,[["path",{d:"M20 6 9 17l-5-5"}]]];var hu=["svg",Ye,[["path",{d:"m6 9 6 6 6-6"}]]];var du=["svg",Ye,[["path",{d:"m18 15-6-6-6 6"}]]];var xc=["svg",Ye,[["circle",{cx:"12",cy:"12",r:"10"}],["polygon",{points:"10 8 16 12 10 16 10 8"}]]];var pu=["svg",Ye,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var mu=["svg",Ye,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var gu=["svg",Ye,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var xu=["svg",Ye,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var _u=["svg",Ye,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var vu=["svg",Ye,[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]]];var yu=["svg",Ye,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var Mu=["svg",Ye,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var Su=["svg",Ye,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var bu=["svg",Ye,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var wu=["svg",Ye,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var Tu=["svg",Ye,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var Au=["svg",Ye,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var Eu=["svg",Ye,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Cu=["svg",Ye,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var Ru=["svg",Ye,[["path",{d:"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"}],["path",{d:"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"6.5",cy:"9.5",r:".5",fill:"currentColor"}]]];var Pu=["svg",Ye,[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]]];var Iu=["svg",Ye,[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]]];var Lu=["svg",Ye,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];var Du=["svg",Ye,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var hy={ChevronDown:hu,ChevronUp:du,CirclePlay:xc,Video:Lu,VideoOff:Iu,Keyboard:vu,Maximize:Mu,Minimize:Su,Timer:Pu,Crosshair:pu,Mouse:bu,Scan:Eu,Play:Tu,Pause:wu,RotateCcw:Au,Focus:xu,Tags:Ru,SlidersHorizontal:Cu,EyeOff:mu,Eye:gu,X:Du,LockKeyhole:yu,Check:uu,Hand:_u},Ls=i=>fu(hy[i]),Q=i=>document.querySelector(i),Ii=i=>Array.from(document.querySelectorAll(i)),Is=i=>String(i).padStart(2,"0"),_c=i=>Is(Math.floor(i/60))+":"+Is(Math.floor(i%60)),kp=()=>Ii("[data-i]").forEach(i=>i.replaceWith(Ls(i.dataset.i)));function za(i,e,t=""){let n=Q(i);if(n.replaceChildren(Ls(e)),t){let r=document.createElement("span");r.textContent=t,n.append(r)}}function zp(i,e){let t="url(#steel"+e+")",n={grasp:'<path d="M60 18L72 12 95 9Q100 10 96 13L73 17 66 20M60 22L72 28 95 31Q100 30 96 27L73 23 66 20" stroke-width="2.6" stroke="'+t+'"/>',stabilizer:'<path stroke="'+t+'" stroke-width="6" d="M56 20H71M71 8V32M93 8V32M71 10Q81 4 93 10"/><path d="M67 8V32M89 8V32" stroke="#89c8c3" stroke-width="2"/>',needle:'<path d="M58 20L86 15M58 20L86 25" stroke-width="4" stroke="'+t+'"/><path d="M84 16C100 6 103 25 91 28" stroke="#fff"/>',hook:'<path fill="#d6d4c9" d="M46 14L77 18 77 22 46 26Z"/><path d="M77 20H93Q99 20 96 26L92 28" stroke="#eee" stroke-width="2.8"/>',clip:'<path d="M58 20L75 12H95M58 20L75 28H95" stroke="'+t+'" stroke-width="6"/>',scissors:'<path d="M58 20L94 7 91 12 61 22 92 28 97 33Z" fill="#e5e6e8"/>',probe:'<path stroke="#dde3e6" stroke-width="3" d="M61 20H94"/><circle fill="#def" cx="94" cy="20" r="3"/>',bag:'<ellipse cx="80" cy="20" rx="17" ry="12" stroke="#adced9" stroke-width="2" fill="#b6d1de55"/>',suction:'<rect x="53" y="15" width="41" height="10" fill="'+t+'"/>'};return'<svg viewBox="0 0 102 40" fill="none"><defs><linearGradient id="steel'+e+'" x2="0" y2="1"><stop stop-color="#818489"/><stop offset=".34" stop-color="#fffdf8"/><stop offset=".66" stop-color="#666970"/><stop offset="1" stop-color="#c2c5c8"/></linearGradient></defs><path d="M1 14H42V26H1" fill="#545760"/><path d="M1 17H40" stroke="#898d93" stroke-width="2"/><rect x="32" y="14" width="31" height="12" rx="3" fill="'+t+'"/><path d="M35 14V26M56 14V26" stroke="#34363a"/>'+n[i]+"</svg>"}function Vp(i){let e=Q("#overlay"),t=e.getContext("2d"),n="#66ffdb",r="#a4d5ff";function s(l,c,u,d,h=2,f){t.beginPath(),t.arc(l,c,u,0,Math.PI*2),f&&(t.fillStyle=f,t.fill()),d&&(t.strokeStyle=d,t.lineWidth=h,t.stroke())}function a(l,c,u=1.5){t.beginPath();for(let d of l)t.lineTo(...d);t.strokeStyle=c,t.lineWidth=u,t.stroke()}function o(l,c,u,d,h=n){let[f,g]=i.screen(c),{width:x,height:m}=i.rect(),p=f+u,v=g+d;t.font="500 13px system-ui";let S=t.measureText(l).width+22;p-S/2<0||p+S/2>x||v<16||v>m-16||(a([[f,g],[f+u*.64,v],[p,v]],h,1.2),s(f,g,3,"#fff",1,h),t.beginPath(),t.roundRect(p-S/2,v-14,S,28,7),t.fillStyle="#0b1115ed",t.fill(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=h,t.fillText(l,p,v))}return(l,c,u,d,h)=>{let{width:f,height:g}=i.rect(),x=Math.min(devicePixelRatio,2);if((e.width!==Math.round(f*x)||e.height!==Math.round(g*x))&&(e.width=Math.round(f*x),e.height=Math.round(g*x),t.setTransform(x,0,0,x,0,0)),t.clearRect(0,0,f,g),l.done||d.hidden)return;t.lineCap="round",t.lineJoin="round",t.shadowColor="#0009",t.shadowBlur=4;let{step:m}=l;if(l.id){if(d.labels||d.demo&&m.phase===0)for(let p of l.tags)o(...p)}else(d.labels||d.demo&&m.kind==="identify")&&(o("\u809D\u810F",[-2.23,.48,.24],-84,-49),m.phase<4&&o("\u80C6\u56CA",wt([-.13,.69,1.5],[-1.15,1.2,1.5],l.progress("lift")),-114,-34),l.progress("open")>.84&&(o("\u80C6\u56CA\u7BA1",xt(l.branch(0),.68),-94,61),o("\u80C6\u56CA\u52A8\u8109",xt(l.branch(1),.71),56,-64),o("\u4E3B\u80C6\u7BA1 \xB7 \u4FDD\u62A4",Os[2],110,42,"#ffb190")));if(d.guide&&!d.demo&&l.canSupport&&c[0].name===(l.supportTool||"grasp")&&(c.every(p=>p.tracked)||d.mode==="keyboard"||d.mode==="hybrid")&&!l.traction){let[p,v]=i.screen(l.supportPoint);s(p,v,16,n,1.5,"#0519176e"),t.save(),t.font="600 12px system-ui",t.textBaseline="middle",t.textAlign="center",t.fillStyle=n,t.fillText("L",p-23,v),t.restore()}if(d.guide&&!d.demo&&m.kind!=="identify"){let[p,v]=i.screen(l.target),M=ut(l.target,c[u].pos)<.29&&m.side===u?n:"#fff";if(l.sewing&&l.stitchStage===2&&!l.assisted){let T=l.supportPoint,[A,_]=i.screen(T),y=i.screen([T[0]-.65,T[1]-.1,T[2]+.08]);t.setLineDash([5,5]),a([[A,_],y],n,2),t.setLineDash([]);let I=Math.atan2(y[1]-_,y[0]-A);t.save(),t.translate(...y),t.rotate(I),a([[-9,-6],[0,0],[-9,6]],n,2.3),t.restore()}if(m.path.length>1){let T=l.path,A=[l.target,...T.filter((U,N)=>N/(T.length-1)>l.fraction)].map(i.screen);t.setLineDash([4,7]),t.lineDashOffset=-h*13,a(A,"#cefff5dc",1.8),t.setLineDash([]);let _=l.sewing&&l.stitchStage===1?Math.min(6,A.length-1):A.length-1,[y,I]=A[_],[C,L]=A[_-1]||[p,v],D=Math.atan2(I-L,y-C);t.save(),t.translate(y,I),t.rotate(D),a([[-9,-6],[0,0],[-9,6]],n,2.3),t.restore()}let w=2+2*Math.cos(h*4);s(p,v,17+w,n+"90",1.25,"#29b59f28"),s(p,v,12,M,2),s(p,v,2.6,null,0,n),m.hold&&l.fraction&&(t.beginPath(),t.arc(p,v,16,-Math.PI/2,(l.fraction*2-.5)*Math.PI),t.strokeStyle=n,t.lineWidth=4,t.stroke())}c.forEach((p,v)=>{if(!p.tracked&&!(d.guide&&!d.demo&&(d.mode==="keyboard"||d.mode==="hybrid"&&!v)))return;let[S,M]=i.screen(p.pos);s(S,M,p.closed?6:10,v?r:n,2.2,"#080d1466"),s(S,M,2,null,0,"white")})}}var Uu=new URL(".",document.currentScript.src),kr=new URLSearchParams(location.search),Gp=kr.get("scene")||document.documentElement.dataset.defaultScene,ct=Object.hasOwn(Dc,Gp)?Gp:null,V=ct?new io(ct):new qr,Va=V.topic?.phases||ih,Fs=V.topic?.rest||rh,Wp=ct?{probe:"\u63A2\u9488",grasp:"\u6293\u94B3",stabilizer:"\u7A33\u5B9A\u5668",needle:"\u6301\u9488\u94B3"}:Ns;kp();var Xn=Q("#field"),$t;try{$t=Np(Xn,ct)}catch(i){throw Q("#fault").showModal(),i}var dy=Vp($t),Xe=Fs.map((i,e)=>({pos:i.slice(),goal:i.slice(),name:e?"hook":"grasp",closed:!1,closure:0,tracked:!1,seen:0,depth:0,roll:0,twist:0,squeeze:0})),Nu=["mouse","keyboard","hybrid"],Fe={guide:!0,labels:!!ct,hidden:!1,demo:!1,mode:Nu.includes(kr.get("mode"))?kr.get("mode"):"mouse"},un=Mh({c:V,scope:$t,arms:Xe,opts:Fe,setGoal:It,press:Sc,release:tr,takeOver:di}),tt=0,Fn=null,Wa=!1,Gt=null,Hp,Ga=0,Vu,Gu,Ou=performance.now(),Fu=0,Bu=!0,Ds=0,Xp=i=>!Q(i).hidden,hi=()=>Wa||V.done||!!Q("dialog[open]")||!!Q(".panel:not([hidden])");function Vr(i,e=!1,t=2100){let n=Q("#toast");n.textContent=i,n.hidden=!1,n.classList.toggle("risk",e),clearTimeout(Hp),Hp=setTimeout(()=>n.hidden=!0,t)}function tr(i=Fn){i===0&&(V.traction=!1),i===Fn&&(V.up(),Fn=null),i!=null&&(Xe[i].closed=!1)}function qn(){un.clear(),tr(),V.traction=!1,Xe.forEach(i=>{i.closed=!1,i.depth=0,i.squeeze=0,i.twist=0}),Gt=null}function yc(i){i!==tt&&(tr(),tt=i),Xa()}function It(i,e,t=!1){let n=Xe[i];t&&(n.follow=null),t&&V.started&&!Fe.demo&&(V.travel[i]+=ut(e,n.goal)),n.goal=e}function py(){V.done||(Fe.demo&&di(),V.step.kind==="identify"&&!Fe.labels&&(Fe.labels=!0,Gr()),yc(V.step.side),Xe[tt].name=V.step.tool,Xe[tt].depth=0,It(tt,V.target),ct&&(Xe[tt].follow=V.index),V.canSupport&&un.owns(0)&&!V.traction&&(Xe[0].depth=0,Xe[0].name=V.supportTool||"grasp",It(0,V.supportPoint)),Xa())}function Hu(){if(V.done){gy();return}let{step:i}=V;ct&&i.kind==="review"&&!Xe[0].tracked&&It(0,Fs[0]),ct&&i.kind==="liftP2"&&!Xe[1].tracked&&It(1,Fs[1]),tt=i.side,Xe[tt].name=i.tool,Xe[tt].depth=0,!ct&&V.index===1&&(Xe[0].tracked||It(0,[-.45,.46,1.22]),Xe[1].tracked||It(1,[1.39,.18,1.55])),i.kind==="open"&&!Xe[0].tracked&&It(0,V.supportPoint),i.kind==="bag"&&It(0,[-2.68,.35,1.47]),i.kind==="clean"&&It(1,[1.69,.51,1.03]),i.kind==="extract"&&It(0,[-2.64,-.12,1.52]),Fe.demo&&(Ga=0,Vu=Xe[tt].pos.slice(),Gu=Xe[0].pos.slice()),Us()}function Us(){let i=V.step,e=un.owns(0);if(Q("#keyGuide").hidden=!e||Fe.demo||V.done,Q("#rightKeys").hidden=Fe.mode!=="keyboard",Q("#phaseId").textContent="\u9636\u6BB5 "+Is(i.phase+1)+" / "+Is(Va.length),Q("#phaseName").textContent=Va[i.phase],Q("#segments").innerHTML=Va.map((t,n)=>'<span class="'+(n<=i.phase?"filled":"")+'"></span>').join(""),Q("#title").textContent=V.done?"\u5DF2\u5B8C\u6210\u7EC3\u4E60":i.title,Q("#hint").textContent=V.done?"\u70B9\u51FB\u67E5\u770B\u672C\u6B21\u590D\u76D8\u3002":Fe.demo&&i.kind==="identify"?"\u89C2\u5BDF\u4E24\u6761\u5206\u652F\u4E0E\u65C1\u4FA7\u4E3B\u80C6\u7BA1\u7684\u4F4D\u7F6E\u3002":i.hint,Q("#taskMeta span").textContent=Fe.demo?"\u6F14\u793A\u4E2D":V.done?"\u7EC3\u4E60\u7ED3\u675F":"\u5F53\u524D\u4EFB\u52A1",Q("#inputHint").hidden=Fe.demo||V.done,!V.done){let t=Q("#inputHint"),n=i.path.length>1?"\u6309\u4F4F\u62D6\u52A8":i.hold?ct?"\u6309\u4F4F\u64CD\u4F5C":"\u6309\u4F4F\u5438\u5F15":"\u5355\u51FB\u64CD\u4F5C";t.replaceChildren(Ls(vt.on?"Hand":"Mouse"),vt.on?i.path.length>1?"\u634F\u5408\u62D6\u52A8":"\u634F\u5408\u64CD\u4F5C":n);let r=document.createElement("span");r.textContent="\xB7";let s=document.createElement("kbd");s.textContent="F",un.owns(i.side)&&t.replaceChildren(Ls("Keyboard"),i.side?"Enter \u64CD\u4F5C \xB7 \u65B9\u5411\u952E\u79FB\u52A8":"\u7A7A\u683C\u64CD\u4F5C \xB7 WASD \u79FB\u52A8"),t.append(r,s,"\u5BF9\u51C6\u76EE\u6807")}Q("#live").hidden=!Fe.demo,za("#demo",Fe.demo?"Hand":"CirclePlay",Fe.demo?"\u63A5\u7BA1\u64CD\u4F5C":"\u89C2\u770B\u6F14\u793A"),Xa()}function Xa(){Xe.forEach((i,e)=>{let t=Q(e?"#right":"#left");t.classList.toggle("chosen",tt===e),t.querySelector(".select").setAttribute("aria-pressed",tt===e),t.dataset.tool!==i.name&&(t.dataset.tool=i.name,t.querySelector(".thumb").innerHTML=zp(i.name,e),t.querySelector("strong").textContent=Wp[i.name]);let n=i.closed||i.closure>.65,r=n?i.name==="grasp"?"\u5939\u6301\u4E2D":"\u64CD\u4F5C\u4E2D":i.name==="grasp"||i.name==="clip"||i.name==="scissors"?"\u5F20\u5F00":"\u5C31\u7EEA";!n&&e===tt&&!V.done&&ut(i.pos,V.target)<.265&&(r="\u5DF2\u5BF9\u51C6"),e===0&&V.traction&&(r=V.sewing&&V.stitchStage?"\u5939\u4F4F\u7EBF\u5C3E":"\u7275\u5F15\u4E2D"),V.sewing&&V.stitchStage&&e===0&&V.assisted&&!Fe.demo&&(r="\u8F85\u52A9\u5939\u7EBF"),e===1&&V.sewing&&V.held&&(r=["\u6301\u9488\u4E2D","\u7ED5\u7EBF\u4E2D","\u6536\u7D27\u4E2D"][V.stitchStage]),i.name==="stabilizer"&&(n||V.stable>.5)&&(r=V.stable>.5?"\u5C40\u90E8\u7A33\u5B9A":"\u652F\u6491\u4E2D"),i.tracked&&(r+=" \xB7 "+Math.round(i.roll*180/Math.PI)+"\xB0"),i.depth&&(r+=" "+(i.depth>0?"+":"")+Math.round(i.depth*10));let s=V.sewing&&V.stitchStage===2?V.loads.force:e===0&&V.traction?ye(ut(V.shift,[0,0,0])/.4):i.closure,a=Math.round(s*100)+"%";t.style.getPropertyValue("--pressure")!==a&&t.style.setProperty("--pressure",a);let o=t.querySelector("small");o.textContent!==r&&(o.textContent=r)})}function Gr(){Q("#guide").setAttribute("aria-pressed",Fe.guide),Q("#labels").setAttribute("aria-pressed",Fe.labels),document.body.classList.toggle("clean",Fe.hidden),Q("#restore").hidden=!Fe.hidden}function Wu(i){qn(),Wa=i,Q("#resume").hidden=!i,Q("#pause").title=i?"\u7EE7\u7EED (P)":"\u6682\u505C (P)",za("#pause",i?"Play":"Pause")}function qa(i=0,e=!1){qn(),zr(),Q("#summary").close(),Ds=0,Q("#toast").hidden=!0,V.reset(i),$t.reset(),Ya(),ct&&Q("#compareValve").setAttribute("aria-pressed","false"),Fe.demo=e,V.playing=e,Ga=0,Bu=!0,Xe.forEach((t,n)=>Object.assign(t,{pos:Fs[n].slice(),goal:Fs[n].slice(),follow:null,wrist:0,name:ct?n?V.topic.right:V.topic.left:n?"hook":"grasp",closure:0})),!ct&&i>0&&i<=3&&(Xe[0].pos=Xe[0].goal=[-1.15,.14,1.04]),e&&(V.started=!0),Wu(!1),Hu(),Gr()}function di(){Fe.demo&&(Fe.demo=!1,V.playing=!1,qn(),!V.done&&V.step.path.length>1&&V.fraction>0&&It(tt,V.target),Us(),Vr("\u5DF2\u63A5\u7BA1\uFF0C\u5F53\u524D\u8FDB\u5EA6\u5DF2\u4FDD\u7559",!1,1350))}function my(i){let e=V.step;Ga+=i;let t=ye(Ga/(V.sewing?xh[V.stitchStage]:e.seconds)),n=l=>(l=ye(l),l*l*(3-2*l)),r=e.path.length>1?.27:.48,s=n(ye((t-r)/(.95-r)));(e.path.length>1||e.hold)&&(V.fraction=s);let a=Xe[tt];a.closed=t>=r&&t<.96;let o=wt(Vu,V.target,n(ye(t/r)));if(V.sewing&&t<r&&(o[2]+=.43*Math.sin(Math.PI*t/r)),It(tt,o),a.pos=o,V.sewing){let l=Math.sin(Math.PI*t),c=V.supportPoint;V.traction=t>=.2;let u=V.stitchStage?lr(V.index-2,V.stitchStage===2?V.fraction:0):[c[0]-.23*l,c[1]+.078*l,c[2]+.144*l],d=wt(Gu,u,n(t/.22));t<.22&&(d[2]+=.37*Math.sin(Math.PI*t/.22)),It(0,d),Xe[0].closed=V.traction,Xe[0].roll=-.44*l,a.roll=.64*Math.sin(Math.PI*V.fraction)}e.kind==="lift"&&It(1,wt(Fs[1],[1.39,.18,1.55],V.fraction)),t>=1&&(a.closed=!1,V.sewing?Mc(V.nextStage()):(V.advance(!0),Hu()))}function Mc(i){if((i.transition||i.advanced&&ct==="septum")&&(Xe.forEach(e=>{e.closed=!1,e.follow=null}),V.traction=!1,Fn=null,i.transition)){tt=1,Ga=0,Vu=Xe[1].pos.slice(),Gu=Xe[0].pos.slice(),!Fe.demo&&un.owns(0)&&It(0,V.supportPoint),Us();return}i.advanced?(Fn=null,Xe[tt].closure=1,Xe[tt].closed=!1,Hu()):i.message&&Vr(i.message,i.risk)}function Sc(i,e=!1){if(hi())return;Fe.demo&&di();let t=Xe[i];if(t.closed=!0,i===0&&V.canSupport&&t.name===(V.supportTool||"grasp")){!V.gripSupport(t.goal)&&e&&Vr(ct?"\u5DE6\u624B\u5668\u68B0\u9760\u8FD1 L \u6807\u8BB0\u540E\u518D\u634F\u5408":"\u5DE6\u94B3\u9760\u8FD1\u80C6\u56CA\u9888\u540E\u518D\u634F\u5408\uFF0C\u53EF\u6301\u7EED\u7275\u5F15");return}if(Fn!==null||e&&i!==tt)return;un.owns(i)&&i===V.step.side&&(tt=i);let n=V.press(t.goal,i,t.name,e);n.holding&&(Fn=i),Mc(n)}function gy(){let i=Fe.demo;Fe.demo=!1,V.playing=!1,Fe.hidden=!1,Gr(),qn(),Us(),Q("#finish").textContent=i?"\u6F14\u793A\u7ED3\u675F":"\u7EC3\u4E60\u590D\u76D8";let e=V.events.filter(n=>!n.error&&!n.demo).length,t=[["\u7528\u65F6",_c(V.elapsed)],["\u624B\u52A8\u64CD\u4F5C",e],["\u6F14\u793A\u64CD\u4F5C",V.demoSteps],ct?["\u504F\u79BB\u76EE\u6807",V.errors]:["\u98CE\u9669\u62E6\u622A",V.risks]];Q("#stats").innerHTML=t.map(([n,r])=>"<div><strong>"+r+"</strong><small>"+n+"</small></div>").join(""),Q("#log").innerHTML=V.events.map(n=>'<div class="'+(n.error?"error":"")+'"><time>'+_c(n.time)+"</time>"+(n.demo?"\u6F14\u793A \xB7 ":"")+n.title+"</div>").join(""),Ds=performance.now()+680}var vt=new gc(Q("video"),Q("#landmarks"),()=>tt,_y,(i,e)=>{let t=i==="off";Q("#preview").hidden=t,Q("#camera").setAttribute("aria-pressed",!t),za("#camera",t?"Video":"VideoOff",t?"\u5F00\u542F\u6444\u50CF\u5934":"\u5173\u95ED\u6444\u50CF\u5934"),Q("#camStatus").textContent={starting:"\u7B49\u5F85\u6444\u50CF\u5934\u6388\u6743",loading:"\u6B63\u5728\u52A0\u8F7D\u6A21\u578B",ready:"\u7B49\u5F85\u53CC\u624B"}[i]||"",i==="ready"&&(vt.gestures.locked=Q("#dualLock").checked,vt.gestures.gain=Number(Q("#sensitivity").value),xy()),t&&(Fe.mode==="camera"&&qu(Ha),Q("#device").hidden=!0,Xe.forEach(n=>{n.tracked=!1,n.pinched=!1}),qn(),e&&Vr(e+"\uFF0C\u53EF\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807",!1,4500)),Us()});async function xy(){let i=vt.generation;try{let e=(await navigator.mediaDevices.enumerateDevices()).filter(n=>n.kind==="videoinput");if(i!==vt.generation||e.length<2)return;let t=Q("#device");t.replaceChildren(...e.map((n,r)=>new Option(n.label||"\u6444\u50CF\u5934 "+(r+1),n.deviceId))),t.value=vt.stream.getVideoTracks()[0].getSettings().deviceId,t.hidden=!1}catch{}}Q("#device").onchange=()=>{let i=Q("#device").value;vt.stop(),vt.start(i)};function _y(i){let e=i.filter(Boolean).length;ct&&(!V.held||e===2)&&(V.assisted=!vt.gestures.locked&&e<2);let t=vt.gestures,n=e===2?"\u53CC\u624B\u8FFD\u8E2A\u4E2D":e===1?t.locked?"\u5355\u4FA7\u5165\u955C":"\u5355\u624B\u8FFD\u8E2A\u4E2D":"\u7B49\u5F85\u53CC\u624B";Q("#camStatus").textContent!==n&&(Q("#camStatus").textContent=n);let r=i.map((o,l)=>o?.closed?l?"\u53F3":"\u5DE6":"").join(""),s=V.sewing&&V.stitchStage&&e===2?"\u5DE6\u94B3\u5939\u7262\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u6CBF\u865A\u7EBF\u79FB\u52A8":e===0?"\u624B\u638C\u671D\u5411\u955C\u5934\uFF0C\u5F20\u5F00\u62C7\u6307\u548C\u98DF\u6307":V.traction?ct==="coronary"?"\u5DE6\u624B\u8C03\u8282\u7A33\u5B9A\u5668\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u94B3\u4FDD\u6301\u7275\u5F15\uFF0C\u53F3\u624B\u53EF\u72EC\u7ACB\u64CD\u4F5C":e===2&&V.canSupport?ct==="coronary"?"\u5DE6\u624B\u634F\u5408\u8C03\u6574\u4F4D\u7F6E\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u624B\u634F\u5408\u7275\u5F15\uFF0C\u53F3\u624B\u6267\u884C\u5F53\u524D\u64CD\u4F5C":r?r+"\u4FA7\u5DF2\u634F\u5408 \xB7 \u5F20\u5F00\u624B\u6307\u677E\u5F00":"\u8F6C\u8155\u65CB\u8F6C\u5668\u68B0 \xB7 \u6309 K \u6821\u51C6";if(Q("#camTip").textContent!==s&&(Q("#camTip").textContent=s),hi()||Fe.demo||Gt){Xe.forEach((o,l)=>{o.pinched=!!i[l]?.closed});return}let a=V.index;i.forEach((o,l)=>{if(!o)return;let c=Xe[l];(o.returning||!c.tracked)&&(tr(l),c.pinched=o.closed),c.tracked=!0,c.seen=performance.now(),c.squeeze=o.squeeze,c.twist=o.roll;let u=l===0&&V.canSupport&&c.name===(V.supportTool||"grasp"),d=u?V.supportPoint:V.target,h=(u||l===tt?d[2]:1.36)+o.depth,f=$t.pointFromVideo(o.u,o.v,h),g=ut(f,d);if(u&&!V.traction&&(g<.32||ct==="coronary"))f=d;else if(!u&&l===tt&&V.step.kind!=="identify"&&!V.held&&g<.34){let x=ye((.34-g)/.15);f=wt(f,d,x)}It(l,f,!0),c.pinched!==o.closed&&(c.pinched=o.closed,o.closed&&a===V.index&&Sc(l,!0),o.closed||tr(l))})}function zr(){Ii(".panel").forEach(i=>i.hidden=!0),Q("#scope").classList.remove("on")}function Xu(i){let e=!Xp(i);return zr(),Q(i).hidden=!e,i==="#lens"&&Q("#scope").classList.toggle("on",e),qn(),e}function qp(i,e,t,n){let r=document.createElement("button");if(r.className="option"+(e?" active":""),n){let s=document.createElement("span");s.textContent=n,r.append(s)}return r.append(i),e&&r.append(Ls("Check")),r.onclick=()=>{zr(),t()},r}function vy(i){let e=Q("#picker");if(Xp("#picker")&&e.dataset.side===String(i)){zr();return}zr(),Xu("#picker"),e.dataset.side=i,e.style.left=i?"auto":"var(--gap)",e.style.right=i?"var(--gap)":"auto",e.innerHTML="<h4>"+(i?"\u53F3":"\u5DE6")+"\u624B\u5668\u68B0</h4>";for(let[t,n]of Object.entries(Wp))e.append(qp(n,t===Xe[i].name,()=>{di(),yc(i),Xe[i].name=t,Xa()},V.step.tool===t&&V.step.side===i?"\u63A8\u8350":"\u2014"))}function Ya(){for(let i of Ii("#lens input")){let e=i.dataset.prop,t=$t.options[e];i.value=t,i.previousElementSibling.textContent=e==="roll"?Math.round(t*180/Math.PI)+"\xB0":e==="zoom"?t.toFixed(2)+"\xD7":Math.round(t*100)+"%"}Q("#zoomReadout").textContent=$t.options.zoom.toFixed(1)+"\xD7"}Q("#phase").onclick=()=>{if(!Xu("#phases"))return;let i=Q("#phases");i.innerHTML="<h4>\u4ECE\u6240\u9009\u9636\u6BB5\u91CD\u65B0\u7EC3\u4E60</h4>",Va.forEach((e,t)=>i.append(qp(e,t===V.step.phase,()=>qa(t),Is(t+1))))};var Ha=Fe.mode;function qu(i){Fe.mode=Ha=i,Q("#mode").value=i,ct&&(V.assisted=i==="mouse")}function Yu(i){Fe.demo&&di(),qn(),vt.on&&i!=="camera"&&vt.stop(),Xe.forEach(e=>{e.follow=null,e.wrist=0,e.closed=!1}),tt=V.step.side,i==="camera"?(Fe.mode="camera",Q("#mode").value="camera",vt.on||vt.start()):(qu(i),V.canSupport&&un.owns(0)&&It(0,V.supportPoint)),Us(),Xn.focus({preventScroll:!0})}qu(Fe.mode);Q("#mode").onchange=i=>Yu(i.target.value);Q("#camera").onclick=()=>Yu(vt.on?Ha:"camera");Q("#calibrate").onclick=()=>Vr(vt.calibrate()?"\u5DF2\u6821\u51C6\uFF0C\u79FB\u52A8\u624B\u638C\u63A7\u5236\u5668\u68B0":"\u8BF7\u5148\u5C06\u624B\u638C\u653E\u5165\u955C\u5934");Q("#dualLock").onchange=i=>{vt.gestures&&(vt.gestures.locked=i.target.checked),i.target.blur()};Q("#sensitivity").oninput=i=>{let e=Number(i.target.value);vt.gestures&&(vt.gestures.gain=e),Q("#gain").textContent=e.toFixed(1)+"\xD7"};Q("#sensitivity").onchange=i=>i.target.blur();Q("#guide").onclick=()=>{Fe.guide=!Fe.guide,Gr()};Q("#labels").onclick=()=>{Fe.labels=!Fe.labels,Gr()};Q("#scope").onclick=()=>{Ya(),Xu("#lens")};Q("#hide").onclick=Q("#restore").onclick=()=>{Fe.hidden=!Fe.hidden,Gr()};Q("#reset").onclick=Q("#restart").onclick=()=>qa();Q("#replay").onclick=()=>qa(0,!0);Q("#pause").onclick=Q("#resume").onclick=()=>{V.done?Q("#summary").showModal():Wu(!Wa)};Q("#demo").onclick=()=>Fe.demo?di():qa(kr.has("phase")?V.start:0,!0);Q("#take").onclick=di;Q("#help").onclick=()=>{qn(),Q("#manual").showModal()};Q("#recenter").onclick=()=>{$t.reset(),Ya()};Q("#fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Vr("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")}};document.onfullscreenchange=()=>za("#fullscreen",document.fullscreenElement?"Minimize":"Maximize");Ii(".dismiss").forEach(i=>i.onclick=()=>i.closest("dialog").close());Ii(".select").forEach((i,e)=>i.onclick=()=>{di(),yc(e)});Ii(".swap").forEach((i,e)=>i.onclick=()=>vy(e));Ii("#lens input").forEach(i=>i.oninput=()=>{$t.options[i.dataset.prop]=Number(i.value),Ya()});document.addEventListener("pointerdown",i=>{i.target.closest(".panel,#phase,.swap,#scope,#scenes")||(Q(".panel:not([hidden])")&&i.target===Xn&&(i.stopPropagation(),i.preventDefault()),zr())},!0);function bc(i,e){let t=$t.rect(),n=Xe[e],r=$t.world(i.clientX-t.left,i.clientY-t.top,(V.step.side===e?V.target[2]:1.1)+n.depth);It(e,r,!0)}Xn.oncontextmenu=i=>i.preventDefault();Xn.onpointerdown=i=>{if(V.done){Ds=0,Q("#summary").showModal();return}if(hi())return;let e=i.button===2||i.altKey;if(Xn.setPointerCapture(i.pointerId),!e&&Fe.demo){di();return}!e&&un.owns(tt)||(Gt={id:i.pointerId,x:i.clientX,y:i.clientY,i:tt,orbit:e},e||(bc(i,tt),Sc(tt)))};Xn.onpointermove=i=>{if(!hi())if(Gt?.orbit){let e=$t.options;e.yaw=ye(e.yaw+(Gt.x-i.clientX)*.003,-.63,.63),e.pitch=ye(e.pitch+(i.clientY-Gt.y)*.003,-.54,.54),Gt.x=i.clientX,Gt.y=i.clientY}else!Fe.demo&&!un.owns(tt)&&(!Xe[tt].tracked||Gt)&&bc(i,Gt?.i??tt)};function yy(i){!Gt||i.pointerId!==Gt.id||(Gt.orbit||(i.type==="pointerup"&&Fn===Gt.i&&(bc(i,Gt.i),Mc(V.move(Xe[Gt.i].goal,0))),tr(Gt.i)),Gt=null)}Xn.onpointerup=Xn.onpointercancel=Xn.onlostpointercapture=yy;Xn.addEventListener("wheel",i=>{if(i.preventDefault(),hi())return;let e=Xe[tt];i.shiftKey?(e.depth=ye(e.depth-(i.deltaY||i.deltaX)*.002,-.65,1.25),bc(i,tt)):($t.options.zoom=ye($t.options.zoom*Math.exp(-i.deltaY*.0016),.82,1.65),Ya())},{passive:!1});var My={KeyG:"#guide",KeyA:"#labels",KeyB:"#labels",KeyP:"#pause",KeyH:"#hide",KeyR:"#reset",KeyC:"#scope",Slash:"#help"};document.addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey||Q("dialog[open]")||["INPUT","SELECT"].includes(i.target.tagName))return;if(i.code==="Space"&&i.preventDefault(),i.repeat){i.code==="Enter"&&Fe.mode==="keyboard"&&i.preventDefault();return}if(i.code==="Escape"){zr(),Fe.hidden=!1,Gr();return}if(i.code==="KeyM"){Yu(Nu[(Nu.indexOf(Fe.mode)+1)%3]);return}if(!hi()&&(i.code.startsWith("Shift")&&un.modifier(i.code,!0),un.key(i.code,!0))){i.preventDefault();return}let e=My[i.code];if(e){Q(e).click();return}hi()||(i.code==="Space"&&Sc(tt),(i.code==="Digit1"||i.code==="Digit2")&&(di(),yc(i.code==="Digit1"?0:1)),i.code==="KeyF"&&py(),i.code==="KeyK"&&vt.on&&Q("#calibrate").click())});document.addEventListener("keyup",i=>{i.code.startsWith("Shift")&&un.modifier(i.code,!1),!un.key(i.code,!1)&&i.code==="Space"&&tr(Fn??tt)});window.addEventListener("blur",()=>{qn()});window.addEventListener("pagehide",()=>{vt.on&&vt.stop()});document.addEventListener("visibilitychange",()=>{Ou=performance.now(),document.hidden&&(qn(),vt.on&&vt.stop("\u9875\u9762\u5207\u5230\u540E\u53F0\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"),V.started&&!V.done&&!Wa&&Wu(!0))});function Yp(i){let e=ye((i-Ou)*.001,0,.1);if(Ou=i,Ds&&i>=Ds&&(Ds=0,V.done&&!Q("#summary").open&&Q("#summary").showModal()),!hi()){Fu+=e,ct&&V.stepTime(e),V.started&&(V.elapsed+=e);for(let[n,r]of Xe.entries())r.tracked&&i-r.seen>255&&(r.tracked=!1,r.pinched=!1,r.twist=0,r.squeeze=0,Gt||tr(n),n===0&&V.canSupport&&It(0,V.supportPoint));Fe.demo||un.tick(e,Fn),ct&&!Fe.demo&&Xe[tt].follow===V.index&&It(tt,V.target),Fe.demo?my(e):Fn!==null&&Mc(V.move(Xe[Fn].goal,e))}Xe.forEach((n,r)=>{let s=r===0&&n.name===(V.supportTool||"grasp")&&V.canSupport&&!n.tracked&&tt!==0&&(!un.owns(0)||Fe.demo)&&!(Fe.demo&&V.sewing);s&&!V.traction&&!hi()&&!(Fe.demo&&V.sewing)&&It(0,V.sewing&&V.stitchStage===2&&V.assisted?lr(V.index-2,V.fraction):V.supportPoint),n.pos=wt(n.pos,n.goal,1-Math.exp(-e*(n.tracked?29:42))),n.roll+=((n.tracked?n.twist:n.wrist||0)-n.roll)*(1-Math.exp(-23*e));let a=n.tracked&&!Fe.demo?n.squeeze:0;n.closure+=((n.closed||s?1:a)-n.closure)*(1-Math.exp(-30*e))}),hi()||V.tension(Xe[0].pos,e,Xe[1]),$t.frame(V,Wa?0:e,Fu,Xe,Bu,Fe.demo),Bu=!1,dy(V,Xe,tt,Fe,Fu),ct&&Zp();let t=_c(V.elapsed);Q("#timer time").textContent!==t&&(Q("#timer time").textContent=t),Xa(),requestAnimationFrame(Yp)}var ku=[["coronary","\u640F\u52A8\u5FC3\u810F \xB7 \u51A0\u8109","\u5B9A\u4F4D\u5FC3\u5C16\u4E0E\u524D\u964D\u652F\uFF0C\u7A33\u5B9A\u5C40\u90E8\u5FC3\u8868\uFF0C\u8FFD\u8E2A\u8840\u7BA1\u3002"],["mitral","\u4E8C\u5C16\u74E3 \xB7 \u8171\u7D22","\u89C2\u5BDF\u524D\u540E\u53F6\u5F00\u5408\uFF0C\u7275\u5F15\u540E\u53F6\uFF0C\u6A21\u62DF\u8171\u7D22\u8FDE\u63A5\u3002"],["septum","\u623F\u95F4\u9694 \xB7 \u8865\u7247","\u5C55\u5F00\u67D4\u6027\u8865\u7247\uFF0C\u6CBF\u7F3A\u635F\u8FB9\u7F18\u5B8C\u6210\u56DB\u4E2A\u56FA\u5B9A\u70B9\u3002"],["biliary","\u8179\u8154\u955C\u80C6\u56CA\u5207\u9664\u672F","\u7275\u62C9\u3001\u5206\u79BB\u3001\u5939\u95ED\u4E0E\u53D6\u7269\uFF0C\u5B8C\u6210\u4E03\u9636\u6BB5\u7EC3\u4E60\u3002"]],zu=i=>new URL((Uu.pathname==="/"?"try/play":"")+"?scene="+i+(Ha==="mouse"?"":"&mode="+Ha),Uu).href;for(let[i,e,t]of ku){let n=document.createElement("a");n.href=zu(i),n.addEventListener("click",()=>{n.href=zu(i)});let r=(ct||"biliary")===i;n.innerHTML='<img alt="" src="'+Uu.pathname+"scenes/"+i+'.jpg"><strong>'+e+(r?" \xB7 \u5F53\u524D":"")+"</strong><span>"+t+"</span>",r&&(n.classList.add("current"),n.onclick=s=>{s.preventDefault(),Q("#library").close()}),Q("#cards").append(n)}Q("#scenes").onclick=()=>{qn(),Q("#library").showModal()};if(ct){let i=V.topic.name;Q("#scenes span").textContent=i,document.title="Laparo Lab \xB7 "+i,Q("#field").setAttribute("aria-label","\u5FC3\u810F\u4E09\u7EF4\u6A21\u578B \xB7 "+i),Q("#monitor").hidden=!1,Q("#slow").onclick=()=>{V.speed=V.speed===1?.25:1,Q("#slow").setAttribute("aria-pressed",V.speed!==1),Q("#slow").textContent=V.speed===1?"\u6162\u653E \xD7 0.25":"\u6062\u590D\u539F\u901F \xD7 1"},Q("#compareValve").onclick=()=>{V.compare=!V.compare,Q("#compareValve").setAttribute("aria-pressed",V.compare),Zp()},Q("#flow").onclick=()=>{V.tracers=!V.tracers,Q("#flow").setAttribute("aria-pressed",String(V.tracers)),V.tracers&&Vr("\u793A\u610F\u6D41\u5411\u4E0E\u76F8\u5BF9\u901F\u5EA6\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6D41\u91CF",!1,2400)},Q("#rate").oninput=t=>{V.bpm=Number(t.target.value)},Q("#rate").onchange=t=>t.target.blur(),Q("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u9760\u8FD1 L \u6807\u8BB0\u540E\u634F\u5408\u53EF\u8C03\u8282\u652F\u6491\uFF0C\u53F3\u624B\u72EC\u7ACB\u64CD\u4F5C\u3002\u53EA\u6709\u4E00\u53EA\u624B\u65F6\u53EF\u4F7F\u7528\u81EA\u52A8\u652F\u6491\u3002\u6A21\u62DF\u5FC3\u7387\u53EF\u5728\u5DE6\u4FA7\u8C03\u8282\u3002",Q("#next").hidden=!1;let e=ku[(ku.findIndex(t=>t[0]===ct)+1)%3];Q("#next").textContent="\u4E0B\u4E00\u573A\u666F \xB7 "+e[1],Q("#next").onclick=()=>location.assign(zu(e[0]))}function Zp(){let i=(t,n)=>{Q(t).textContent!==n&&(Q(t).textContent=n)},e=ct==="coronary"?"\u524D\u964D\u652F\u704C\u6CE8":ct==="mitral"?V.stopped?"\u6682\u505C":V.flow<-.01?"\u53CD\u6D41":V.opening<.1?"\u5BF9\u5408":"\u6D41\u5165\u5FC3\u5BA4":V.progress("unroll")>.99?"\u5DF2\u8986\u76D6":"\u5DE6\u5411\u53F3\u5206\u6D41";if(i("#flow",V.tracers?"\u793A\u610F \xB7 "+e:"\u663E\u793A\u8840\u6D41\u793A\u610F"),Q("#sewing").hidden=!V.sewing,V.sewing){let t=V.stitchStage,n=V.fraction,r=t?t+1:n<.5?0:1,s=["\u8FDB\u9488","\u62C9\u7EBF","\u7ED5\u7EBF","\u6536\u7ED3"][r],a=V.loads.force;i("#stitchNote",s+" \xB7 "+Math.round((t?n:r?2*n-1:2*n)*100)+"%"),i("#stitchCount","\u7B2C "+(V.index-1)+" / 4 \u9488"),Ii("#passes span").forEach((h,f)=>{h.classList.toggle("on",r===f),h.classList.toggle("ok",r>f)}),Q("#strain").value=a,i("#load",a<.13?"\u677E\u5F1B":a<.55?"\u53D7\u529B":"\u7EF7\u7D27");let o=!V.assisted&&!Fe.demo,l=Fe.mode==="keyboard"?"\u6309\u4F4F Enter":vt.on?"\u53F3\u624B\u634F\u5408":"\u6309\u4F4F\u5DE6\u952E",c=vt.on?"\u5DE6\u624B\u634F\u5408 L \u7EBF\u5C3E":"\u7A7A\u683C\u5939\u4F4F L \u7EBF\u5C3E",u=o&&t?c+"\uFF0C":"",d=r<2?l+"\uFF0C\u6CBF\u865A\u7EBF\u7A7F\u8FC7\u8865\u7247\uFF0C\u5411\u5916\u62BD\u7EBF\u3002":r===2?u+l+"\uFF0C\u4ECE\u53F3\u4FA7\u6CBF\u7BAD\u5934\u9006\u65F6\u9488\u7ED5\u4E00\u5708\u3002":u+l+"\uFF0C"+(o?"\u53CC\u624B\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00\u3002":"\u5411\u53F3\u62C9\u7D27\uFF0C\u5DE6\u94B3\u81EA\u52A8\u5BF9\u62C9\u3002");if(Fe.mode==="keyboard"&&!Fe.demo){let h=V.path,f=$t.screen(V.target),g=$t.screen(h[Math.min(h.length-1,Math.floor(V.fraction*(h.length-1))+1)]),x=g[0]-f[0],m=g[1]-f[1],p=Math.abs(x)>Math.abs(m)?x>0?"\u2192":"\u2190":m>0?"\u2193":"\u2191",v=t===2?"A + \u2192 \u5BF9\u62C9":"\u65B9\u5411\u952E "+p;i("#inputHint","F \u5BF9\u51C6  \xB7  "+(Fe.guide?v:"\u81EA\u7531\u79FB\u52A8")+"  \xB7  Shift \u5FAE\u8C03")}i("#hint",Fe.demo?["\u5F27\u9488\u968F\u6301\u9488\u94B3\u8F6C\u52A8\uFF0C\u538B\u5165\u8865\u7247\u8FB9\u7F18\u3002","\u9488\u5C16\u9732\u51FA\uFF0C\u7EBF\u5C3E\u968F\u53F3\u94B3\u5411\u5916\u6ED1\u52A8\u3002","\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u5E26\u7EBF\u6210\u73AF\u3002","\u53CC\u7AEF\u5206\u79BB\uFF0C\u7EBF\u5708\u4E0B\u79FB\uFF0C\u8FB9\u7F18\u9010\u6E10\u805A\u62E2\u3002"][r]:d),i("#taskMeta span",Fe.demo?"\u6F14\u793A\u4E2D":V.needsLeft?"\u7B49\u5F85\u5DE6\u94B3\u5939\u7EBF":V.held?"\u64CD\u4F5C\u4E2D":t&&n===0?"\u677E\u5F00\u540E\u91CD\u65B0\u5939\u6301":"\u5F53\u524D\u4EFB\u52A1")}i("#bpm",V.stopped?"\u6682\u505C":V.bpm+" bpm"),i("#cycle",V.stopped?"\u9759\u6001\u64CD\u4F5C":V.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),i("#phys",ct==="coronary"?V.stable>.4?"\u5C40\u90E8\u7A33\u5B9A":"\u81EA\u4E3B\u640F\u52A8":ct==="mitral"?V.correction>.9?"\u5BF9\u5408\u590D\u770B":V.stopped?"\u540E\u53F6\u7275\u5F15":"\u74E3\u53F6\u5F00\u5408":"\u5DF2\u56FA\u5B9A "+[0,1,2,3].filter(t=>V.progress("stitch"+t)>=.99).length+" / 4"),Q("#compareValve").hidden=ct!=="mitral"||V.step.kind!=="review"||V.done,Q("#compareValve").hidden||i("#compareValve",V.compare?"\u8FD4\u56DE\u8FDE\u63A5\u540E":"\u67E5\u770B\u8FDE\u63A5\u524D"),Q("#wave").value=V.stopped?0:V.beat,Q("#rate").disabled=Q("#slow").disabled=V.stopped}var vc=Number(kr.get("phase"))-1;qa(Number.isInteger(vc)&&vc>=0&&vc<Va.length?vc:0,kr.get("demo")==="1");ct&&kr.get("flow")==="1"&&(V.tracers=!0,Q("#flow").setAttribute("aria-pressed","true"));requestAnimationFrame(Yp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/createElement.js:
lucide/dist/esm/defaultAttributes.js:
lucide/dist/esm/icons/check.js:
lucide/dist/esm/icons/chevron-down.js:
lucide/dist/esm/icons/chevron-up.js:
lucide/dist/esm/icons/circle-play.js:
lucide/dist/esm/icons/crosshair.js:
lucide/dist/esm/icons/eye-off.js:
lucide/dist/esm/icons/eye.js:
lucide/dist/esm/icons/focus.js:
lucide/dist/esm/icons/hand.js:
lucide/dist/esm/icons/keyboard.js:
lucide/dist/esm/icons/lock-keyhole.js:
lucide/dist/esm/icons/maximize.js:
lucide/dist/esm/icons/minimize.js:
lucide/dist/esm/icons/mouse.js:
lucide/dist/esm/icons/pause.js:
lucide/dist/esm/icons/play.js:
lucide/dist/esm/icons/rotate-ccw.js:
lucide/dist/esm/icons/scan.js:
lucide/dist/esm/icons/sliders-horizontal.js:
lucide/dist/esm/icons/tags.js:
lucide/dist/esm/icons/timer.js:
lucide/dist/esm/icons/video-off.js:
lucide/dist/esm/icons/video.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
