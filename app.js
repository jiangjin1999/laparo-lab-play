(()=>{var Uh=["\u66B4\u9732\u80C6\u56CA","\u5206\u79BB\u80C6\u56CA\u4E09\u89D2","\u5939\u95ED\u4E0E\u79BB\u65AD","\u5206\u79BB\u809D\u5E8A","\u88C5\u5165\u53D6\u7269\u888B","\u6E05\u7406\u672F\u91CE","\u53D6\u51FA\u6807\u672C"],ra={grasp:"\u6293\u94B3",hook:"\u7535\u94A9",probe:"\u63A2\u9488",clip:"\u65BD\u5939\u94B3",scissors:"\u526A\u5200",bag:"\u53D6\u7269\u888B",suction:"\u5438\u5F15\u5668"},pe=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),gt=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),ft=(n,e)=>Math.hypot(...n.map((t,i)=>t-e[i]));function mt(n,e){let t=pe(e)*(n.length-1),i=Math.min(Math.floor(t),n.length-2);return gt(n[i],n[i+1],t-i)}var sa=[[1.58,1.36,-.32],[1.48,.6,.08],[1.36,-.11,.28],[1.23,-.91,.4],[1.31,-1.45,.38],[1.65,-2.56,.1]],qm=[[-1.044,.114,.73],[-.68,-.2,.75],[-.26,-.52,.67],[.21,-.78,.59],[.7,-.91,.51],[1.23,-.91,.4]],Ym=[[-.89,.28,.65],[-.52,.28,.68],[-.08,.24,.66],[.38,.12,.54],[.76,-.04,.39],[.98,-.22,-.25]],pi=[qm,Ym],Rr=[.29,.66,.81],Pr=.48,aa=[[-.53,.42,.86],[-.33,.73,.75],[-.26,1.14,.64],[-.22,1.47,.59],[-.31,1.82,.58],[-.52,2.06,.5]],rf=[[-.35,.66,.46],[-.05,1.45,.39],[.61,-.14,.32]],Nh=[[-.45,-.24,1.62],[1.49,-1.46,1.96]],ms=[];function mi(n,e,t,i,r,s,a={}){ms.push({phase:n,tool:e,title:t,hint:i,path:r,seconds:s,side:e==="grasp"||e==="suction"?0:1,...a})}mi(0,"grasp","\u5939\u4F4F\u80C6\u56CA\u5E95\u5E76\u5411\u4E0A\u63D0\u8D77","\u6309\u4F4F\u5149\u5708\u5904\uFF0C\u6CBF\u865A\u7EBF\u5411\u4E0A\u62D6\u52A8\u3002",[[-.48,.4,1.53],[-.62,1.13,1.56],[-.9,1.98,1.39]],2.4,{kind:"lift"});mi(0,"grasp","\u5411\u5DE6\u7275\u5F15\u80C6\u56CA\u9888","\u5939\u4F4F\u4E0B\u65B9\u6807\u8BB0\uFF0C\u5411\u5DE6\u4E0B\u65B9\u7275\u62C9\u3002",[[-.37,.29,1.04],[-.78,.16,1.06],[-1.15,.14,1.04]],1.9,{kind:"pull"});mi(1,"hook","\u6253\u5F00\u8986\u76D6\u5C42","\u6309\u4F4F\u7535\u94A9\uFF0C\u6CBF\u6807\u8BB0\u8FDE\u7EED\u626B\u8FC7\u8986\u76D6\u5C42\u3002",[[-.77,-.16,1.06],[-.29,-.17,1.05],[.17,-.28,.98],[.62,-.46,.82],[.92,-.6,.72]],3,{kind:"open"});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())mi(1,"probe","\u8FA8\u8BA4"+e,"\u7528\u63A2\u9488\u70B9\u9009"+e+"\u3002\u9700\u8981\u63D0\u793A\u65F6\u53EF\u5F00\u542F\u6807\u6CE8\u3002",[mt(pi[n],.5)],1.2,{kind:"identify",branch:n});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())for(let[t,i]of Rr.entries())mi(2,"clip","\u5939\u95ED"+e+" \xB7 "+(t+1)+"/3","\u5BF9\u51C6\u6807\u8BB0\u5408\u62E2\u65BD\u5939\u94B3\uFF0C\u6BCF\u6B21\u5939\u95ED\u540E\u677E\u5F00\u3002",[mt(pi[n],i)],.79,{kind:"clip",branch:n,slot:t});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())mi(2,"scissors","\u79BB\u65AD"+e,"\u5728\u4E24\u4FA7\u91D1\u5C5E\u5939\u4E4B\u95F4\u5408\u62E2\u526A\u5200\u3002",[mt(pi[n],Pr)],1.1,{kind:"cut",branch:n});mi(3,"hook","\u5206\u79BB\u809D\u5E8A","\u6309\u4F4F\u7535\u94A9\uFF0C\u987A\u7740\u9644\u7740\u9762\u7684\u6807\u8BB0\u5411\u4E0A\u79FB\u52A8\u3002",aa,3.6,{kind:"release"});mi(4,"bag","\u5C55\u5F00\u53D6\u7269\u888B","\u4ECE\u4E0B\u65B9\u6258\u8D77\u6807\u672C\uFF0C\u5411\u4E0A\u62D6\u52A8\u4EE5\u6536\u62E2\u888B\u53E3\u3002",[[-1.31,-.83,1.14],[-1.34,.23,1.38],[-1.44,1.27,1.45],[-1.54,1.93,1.3]],2.2,{kind:"bag"});rf.forEach((n,e)=>mi(5,"suction","\u6E05\u7406\u672F\u91CE \xB7 "+(e+1)+"/3","\u5C06\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\uFF0C\u6309\u4F4F\u76F4\u5230\u5149\u5708\u586B\u6EE1\u3002",[n],.94,{kind:"clean",hold:.35,slot:e}));mi(6,"bag","\u53D6\u51FA\u6807\u672C","\u6309\u4F4F\u888B\u53E3\u7684\u7275\u5F15\u7EBF\uFF0C\u5411\u53F3\u4E0A\u65B9\u62D6\u51FA\u3002",[[-1.43,2.96,1.6],[-.5,2.73,1.8],[.55,2.88,1.95],[1.7,3.38,2.1]],2.6,{kind:"extract"});var Zm=n=>ms.findIndex(e=>e.phase===n);function $n(n,e){let t=1/0,i=0;for(let r=1;r<e.length;r++){let s=e[r-1],a=e[r],o=a.map((f,p)=>f-s[p]),l=pe(o.reduce((f,p,d)=>f+p*(n[d]-s[d]),0)/(o.reduce((f,p)=>f+p*p,0)||1)),c=ft(n,gt(s,a,l));c<t&&(t=c,i=(r-1+l)/(e.length-1))}return{distance:t,t:i}}var gs=class{constructor(){this.reset()}reset(e=0){this.index=Zm(e),this.fraction=0,this.held=!1,this.errors=0,this.risks=0,this.elapsed=0,this.travel=[0,0],this.shift=[0,0,0],this.traction=!1,this.start=e,this.events=[],this.repairs=[],this.depleted=0,this.incident=null,this.fit=1,this.challenge=!1,this.hints=0,this.practiceLeak=!1,this.demoSteps=0,this.started=!1}get done(){return this.index===ms.length}get step(){return this.interruption||ms[Math.min(this.index,ms.length-1)]}get searching(){return!!(this.challenge&&!this.playing&&this.incident?.stage===0&&!this.incident.revealed)}get interruption(){return this.incident?.tasks[this.incident.stage]}get canSupport(){return!this.incident&&this.index>1&&this.step.phase<=3&&!this.done}get supportPoint(){let e=this.progress("release");return[-1.15-.78*e,.14-.14*e,1.04+.55*e]}gripSupport(e){return this.traction=this.canSupport&&ft(e,this.supportPoint)<.45,this.traction}tension(e,t){this.canSupport||(this.traction=!1);let i=this.supportPoint,r=ft(e,i);r>1.05&&(this.traction=!1);let s=this.traction?Math.min(.72,.4/Math.max(.01,r)):0,a=1-Math.exp(-t*(s?23:12));for(let o=0;o<3;o++){let l=(e[o]-i[o])*s;this.shift[o]+=(l-this.shift[o])*a,Math.abs(this.shift[o])<1e-4&&(this.shift[o]=0)}}branch(e){let t=this.progress("lift"),i=this.progress("pull"),r=1.29-.51*t-.78*i;return pi[e].map((s,a)=>{let o=(1-a/(pi[e].length-1))**1.66;return[s[0]+(this.shift[0]+r)*o,s[1]+(this.shift[1]-.61*(1-t)-.24*(1-i))*o,s[2]+(this.shift[2]-.6*(1-t)-.16*(1-i))*o]})}get path(){let{path:e,kind:t}=this.step;return t!=="open"?e:e.map((i,r)=>{let s=(1-r/(e.length-1))**1.65;return i.map((a,o)=>a+this.shift[o]*s)})}get target(){let{branch:e,kind:t,slot:i}=this.step,r=this.path;return e!==void 0?mt(this.branch(e),t==="clip"?Rr[i]:t==="cut"?Pr:.5):r.length>1?mt(r,this.fraction):r[0]}progress(e,t,i){let r=ms.findIndex(s=>s.kind===e&&(t==null||s.branch===t)&&(i==null||s.slot===i));return this.index>r?1:this.index<r?0:this.incident?.saved??this.fraction}fail(e,t=!1){return this.errors++,t&&this.risks++,this.events.push({title:e,time:this.elapsed,error:!0}),{message:e,risk:t}}press(e,t,i,r=!1){if(this.done||this.held)return{};this.started=!0;let s=this.step;if(["hook","scissors"].includes(i)&&(i!==s.tool||ft(e,this.target)>.48)){let a=nf(this,e);if(a)return Hn(this,"\u9510\u5668\u63A5\u89E6\u56CA\u58C1",a)}if(["clip","cut","identify","open"].includes(s.kind)&&$n(e.slice(0,2),sa.map(a=>a.slice(0,2))).distance<.245&&e[2]<1.27)return this.fail("\u9760\u8FD1\u4E3B\u80C6\u7BA1\uFF0C\u5DF2\u963B\u6B62\u64CD\u4F5C",!0);if(t!==s.side||i!==s.tool)return this.fail("\u8BF7\u9009\u62E9"+(s.side?"\u53F3":"\u5DE6")+"\u4FA7"+ra[s.tool]);if(s.kind==="identify"){let a=$n(e,this.branch(s.branch)),o=$n(e,this.branch(1-s.branch));if(o.distance<a.distance&&o.distance<.29)return this.fail("\u8FD9\u662F"+(s.branch?"\u80C6\u56CA\u7BA1":"\u80C6\u56CA\u52A8\u8109")+"\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21");if(a.distance>(r?.34:.24))return this.fail("\u8BF7\u70B9\u9009\u4E00\u6761\u8FDE\u63A5\u80C6\u56CA\u7684\u7ED3\u6784")}else if(ft(e,this.target)>(r?.36:.265))return this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u6807\u8BB0\u5904");return s.path.length===1&&!s.hold?this.advance():(this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};let i=this.step;if(!this.incident&&i.tool==="hook"&&$n(e,this.path).distance>.42){let r=nf(this,e);if(r)return Hn(this,"\u9510\u5668\u504F\u79BB\u8DEF\u5F84",r)}if(i.hold)ft(e,this.target)<.39&&(this.fraction=pe(this.fraction+t/i.hold));else{let r=this.path,s=$n(e,r);s.distance<.46&&(this.fraction=Math.max(this.fraction,s.t)),ft(e,r.at(-1))<.16&&(this.fraction=1)}return i.tune?this.fraction>=1?this.up():{}:this.fraction>=.995?this.advance():{}}up(e=!0){if(this.held&&this.step.tune){if(e)return Bh(this);this.fraction=0}return this.held=!1,{}}advance(e=!1){if(this.events.push({title:this.step.title,time:this.elapsed,demo:e}),e&&this.demoSteps++,this.incident)return Oh(this);let t=this.step.finding,i=this.practiceLeak&&this.step.kind==="pull";return this.index++,this.held=!1,this.fraction=0,i?Hn(this,"\u610F\u5916\u7A7F\u7834"):t&&(e||this.challenge||this.fit<.53)?Hn(this,"\u529F\u80FD\u590D\u67E5"):{advanced:!0}}};var Ui=24,$i=20,sf=Ui*($i+1),kh=Math.PI*2,xs=(n,e)=>3*(n*Ui+(e+Ui)%Ui),{sin:_s,cos:wo,exp:oa,sqrt:Jm}=Math;function To(n,e,t,i){let r=Math.max(0,_s(Math.PI*n)),s=(1-n)**1.48,a=r**(.46-.053*t)*(.8+.18*n-.08*t-.14*t*s),o=.29-.15*r-.54*t*s-.78*i*s-.17*t*r+.045*_s(5*n+.27)*t-.2*t*n,l=-.85+n*1.87+t*(.5+n*.94)+.3*i*s,c=.64+.22*r+.17*n+.09*t,f=1+.027*_s(e*3+n*6)+.013*wo(e*5-n*13);return[o-a*wo(e)*f,l+.08*_s(e)*r-.14*wo(e)*r*i,c+a*_s(e)*.86*f]}var Ao=class{constructor(){let e=()=>new Float32Array(3*sf);this.ref=e(),this.q=e(),this.vel=e(),this.previous=e(),this.edges=[],this.weights=new Float32Array(sf);for(let t=0;t<=$i;t++)for(let i=0;i<Ui;i++){let r=xs(t,i);this.weights[r/3]=.12+.88*Math.min(1,t/3,($i-t)/3);for(let[s,a,o]of[[0,1,.57],[1,0,.56],[1,1,.27],[1,-1,.27],[2,0,.14],[0,2,.17],[0,12,.24]])t+s>$i||a===12&&i>=12||this.edges.push(r,xs(t+s,i+a),o,0)}this.edges=Float32Array.from(this.edges),this.goal=new Float32Array(sf*3),this.tension=0}reset(){this.vel.fill(0),this.q.set(this.ref)}shape(e,t){if(this.lift===e&&this.pull===t)return;this.lift=e,this.pull=t;let i=this.ref;for(let s=0;s<=$i;s++)for(let a=0;a<Ui;a++){let o=To(s/$i,a*kh/Ui,e,t),l=xs(s,a);for(let c=0;c<3;c++)this.q[l+c]+=o[c]-i[l+c],i[l+c]=o[c]}let r=this.edges;for(let s=0;s<r.length;s+=4){let a=r[s],o=r[s+1];r[s+3]=Math.hypot(i[a]-i[o],i[a+1]-i[o+1],i[a+2]-i[o+2])}}update(e,t,i,r,s=!1){this.shape(e,t),s&&this.reset();let{ref:a,q:o,vel:l,previous:c,goal:f,weights:p,edges:d}=this;if(f.fill(0),this.tension=0,i){let{point:x,strength:m,upper:u,roll:_=0}=i,y=xs(u?15:2,u?3:4),v=x[0]-a[y],w=x[1]-a[y+1],S=x[2]-a[y+2],A=Math.hypot(v,w,S);this.tension=pe(A/1.14)*m;let M=m*Math.min(1,.94/(A+1e-5));for(let T=0;T<o.length;T+=3){let F=a[T]-a[y],C=a[T+1]-a[y+1],U=a[T+2]-a[y+2],R=F*F+C*C+U*U,P=M*(.78*oa(-R*3.6)+.22*oa(-R*.94)),D=m*oa(-R*12),N=.64*_*m*oa(-R*4.2),k=wo(N)-1,H=_s(N);f[T]=P*v-.52*F*D+k*F-H*C,f[T+1]=P*w-.78*C*D+k*C+H*F,f[T+2]=P*S-.54*U*D+.15*F*H}}let h=Math.max(1,Math.ceil(r*100)),g=r/h;if(g!==0)for(let x=0;x<h;x++){c.set(o);let m=oa(-16*g);for(let u=0;u<o.length;u++){let _=(a[u]+f[u]-o[u])*560;o[u]+=(l[u]+g*_)*m*g,Math.abs(f[u])>5e-4&&(o[u]+=(a[u]+f[u]-o[u])*Math.min(.32,Math.abs(f[u])*.85)*g*100)}for(let u=0;u<3;u++)for(let _=0;_<d.length;_+=4){let y=d[_],v=d[_+1],w=o[y]-o[v],S=o[y+1]-o[v+1],A=o[y+2]-o[v+2],M=Jm(w*w+S*S+A*A);if(M<1e-7)continue;let T=p[y/3],F=p[v/3],C=(M-d[_+3])/M*d[_+2]/(T+F),U=C*T,R=C*F;o[y]-=U*w,o[y+1]-=U*S,o[y+2]-=U*A,o[v]+=R*w,o[v+1]+=R*S,o[v+2]+=R*A}for(let u=0;u<o.length;u++)l[u]=pe((o[u]-c[u])/g,-5,5)}}displacement(e,t){let i=pe(e)*$i,r=Math.min($i-1,Math.floor(i)),s=i-r,a=t*Ui/kh,o=Math.floor(a),l=a-o,c=xs(r,o),f=xs(r,o+1),p=3*Ui,d=this.ref,h=this.q,g=[0,0,0];for(let x=0;x<3;x++){let m=c+x,u=f+x,_=m+p,y=u+p;g[x]=((h[m]-d[m])*(1-l)+(h[u]-d[u])*l)*(1-s)+((h[_]-d[_])*(1-l)+(h[y]-d[y])*l)*s}return g}point(e,t){let i=To(e,t,this.lift,this.pull),r=this.displacement(e,t);return[i[0]+r[0],i[1]+r[1],i[2]+r[2]]}};var{sin:ca,cos:vs,PI:Wn}=Math,jn=(n,e=24)=>Array.from({length:e+1},(t,i)=>n(i/e)),af=(n,e,t,i,r,s,a)=>jn(o=>[n+r*vs(t+(i-t)*o),e+s*ca(t+(i-t)*o),a]),nn=n=>[-2.55+5.1*n,.39*ca(6*n-.4),.41+.08*ca(n*6)],Ir=(n,e,t=1)=>[n*1.05+(.81+.08*vs(4*Wn*e))*t*vs(2*Wn*e),1.46*t*ca(2*Wn*e),.64+.06*vs(6*Wn*e)],Wt=(n,e=1)=>[1.36*e*vs(n),1.28*e*ca(n),.6+.075*vs(3*n)],ot=(n,e,t,i,r,s,a,o=3.4,l=0)=>({phase:n,kind:e,tool:t,side:i,title:r,hint:s,path:a,seconds:o,hold:l}),ji=(n,e,t,i,r,s,a=.67,o=1)=>({...ot(n,e,t,o,i,"\u5BF9\u51C6\u540E\u6309\u4F4F\u8C03\u8282"+s+"\uFF0C\u6307\u9488\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002",[r],3.9,2.65),tune:s,center:a}),Xn=(n,e,t,i,r,s=!1)=>({...ot(n,e,"probe",1,t,r,[i],3.45,1.22),finding:s}),la={rest:[[-1.79,-.72,1.18],[1.9,-.43,1.29]],left:"grasp",right:"probe"},ys={coronary:{name:"\u51A0\u8109\u642D\u6865 \xB7 CABG",group:"\u5916\u79D1",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u640F\u52A8\u7684\u5FC3\u8868\u5B9A\u4F4D\u72ED\u7A84\uFF0C\u5C55\u5F00\u6865\u8840\u7BA1\uFF0C\u5B8C\u6210\u8FDC\u7AEF\u543B\u5408\u4E0E\u704C\u6CE8\u590D\u6838\u3002",phases:["\u5B9A\u4F4D\u72ED\u7A84","\u7A33\u5B9A\u5FC3\u8868","\u8FDC\u7AEF\u543B\u5408","\u6062\u590D\u704C\u6CE8"],views:[[0,.4,10.58],[.18,-.13,7.2],[.36,-.18,6.3],[0,.21,9.18]],rest:[[-2.86,.16,1.55],[1.68,-.68,1.65]],left:"stabilizer",right:"probe"},mitral:{...la,name:"\u4E8C\u5C16\u74E3\u6210\u5F62",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u89C2\u5BDF P2 \u8131\u5782\uFF0C\u8FDE\u63A5\u4E24\u7EC4\u4EBA\u5DE5\u8171\u7D22\uFF0C\u8C03\u6574\u6210\u5F62\u73AF\uFF0C\u590D\u770B\u74E3\u53F6\u5BF9\u5408\u3002",phases:["\u8BC4\u4F30\u8131\u5782","\u8171\u7D22\u4E0E\u6210\u5F62\u73AF","\u590D\u67E5\u53CD\u6D41"],views:[[0,0,8.6],[0,-.18,7.65],[0,0,8.24]]},aortic:{...la,name:"\u4E3B\u52A8\u8109\u74E3\u7F6E\u6362 \xB7 SAVR",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u5206\u533A\u79FB\u9664\u9499\u5316\u74E3\u53F6\uFF0C\u68C0\u67E5\u74E3\u73AF\uFF0C\u843D\u5EA7\u751F\u7269\u74E3\u5E76\u590D\u67E5\u74E3\u5468\u3002",phases:["\u8BC4\u4F30\u72ED\u7A84","\u5904\u7406\u4E09\u74E3\u53F6","\u690D\u5165\u751F\u7269\u74E3","\u74E3\u5468\u590D\u67E5"],views:[[0,0,8.2],[0,0,7.56],[0,0,8.18],[0,0,7.95]]},septum:{...la,name:"\u623F\u95F4\u9694\u7F3A\u635F\u4FEE\u8865",group:"\u5916\u79D1",type:"\u5148\u5FC3\u75C5",desc:"\u6CBF\u7F3A\u635F\u8BC4\u4F30\u8FB9\u7F18\uFF0C\u5C55\u5E73\u8865\u7247\uFF0C\u53CC\u624B\u5B8C\u6210\u56DB\u7EC4\u8FDB\u9488\u3001\u62BD\u7EBF\u548C\u6536\u7ED3\uFF0C\u518D\u67E5\u5206\u6D41\u3002",phases:["\u6D4B\u7ED8\u7F3A\u635F","\u5C55\u5F00\u8865\u7247","\u53CC\u624B\u7F1D\u5408","\u68C0\u67E5\u5206\u6D41"],views:[[0,0,8.12],[0,0,7.78],[.16,.04,7.09],[0,0,7.81]]},pci:{...la,name:"\u51A0\u8109\u652F\u67B6 \xB7 PCI",group:"\u4ECB\u5165",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u8840\u7BA1\u5256\u9762\u8FFD\u8E2A\u5BFC\u4E1D\uFF0C\u89C2\u5BDF\u7403\u56CA\u3001\u652F\u67B6\u7F51\u548C\u6591\u5757\uFF0C\u68C0\u67E5\u8D34\u58C1\u4E0E\u8FDC\u7AEF\u8840\u6D41\u3002",phases:["\u75C5\u53D8\u6D4B\u7ED8","\u5BFC\u4E1D\u4E0E\u9884\u6269","\u652F\u67B6\u91CA\u653E","\u8D34\u58C1\u590D\u67E5"],views:[[0,0,8.5],[0,0,7.6],[.06,0,6.87],[0,0,8.5]],left:"catheter",right:"catheter"},pvi:{...la,name:"\u623F\u98A4\u6D88\u878D \xB7 PVI",group:"\u4ECB\u5165",type:"\u5FC3\u5F8B\u5931\u5E38",desc:"\u6807\u6D4B\u56DB\u4E2A\u80BA\u9759\u8109\u53E3\uFF0C\u5206\u6BB5\u5B8C\u6210\u5DE6\u53F3\u4E24\u5708\uFF0C\u5BFB\u627E\u4F20\u5BFC\u7F3A\u53E3\u5E76\u590D\u6D4B\u9694\u79BB\u3002",phases:["\u5DE6\u623F\u6807\u6D4B","\u5DE6\u4FA7\u73AF\u7EBF","\u53F3\u4FA7\u73AF\u7EBF","\u4F20\u5BFC\u590D\u6D4B"],views:[[0,0,8.55],[-.76,0,8.11],[.76,0,8.11],[0,0,8.55]],left:"catheter",right:"catheter"}},zh=["\u53F3\u51A0\u74E3","\u5DE6\u51A0\u74E3","\u65E0\u51A0\u74E3"],fa=(n,e)=>"line"+n+"_"+e;function Vh(n){if(n==="aortic")return[ot(0,"calc","probe",1,"\u5B9A\u4F4D\u9499\u5316\u7ED3\u8282","\u6CBF\u767D\u57A9\u8272\u75C5\u53D8\u626B\u8FC7\u53D7\u9650\u7684\u6E38\u79BB\u7F18\u3002",af(0,0,.06,1.91,.84,.79,.88)),Xn(0,"orifice","\u89C2\u5BDF\u53D7\u9650\u5F00\u53E3",[.03,.18,.66],"\u6309\u4F4F\u89C2\u5BDF\u74E3\u53E3\u968F\u5FC3\u640F\u53D8\u5316\u3002"),...zh.map((i,r)=>ot(1,"remove"+r,"grasp",0,"\u79FB\u9664\u6A21\u62DF\u74E3\u53F6 \xB7 "+i,"\u6CBF\u74E3\u53F6\u6839\u90E8\u62D6\u52A8\uFF0C\u89C2\u5BDF\u8BE5\u6247\u533A\u6298\u53E0\u9000\u51FA\u3002",jn(s=>Wt((r+.05+.9*s)*2*Wn/3,.91)))),ot(1,"size","probe",1,"\u6D4B\u91CF\u74E3\u73AF\u8DE8\u5EA6","\u6CBF\u76F4\u5F84\u626B\u8FC7\uFF0C\u6838\u5BF9\u4E24\u4FA7\u8FB9\u7F18\u3002",[Wt(Wn),[0,0,.71],Wt(0)]),...zh.map((i,r)=>ot(2,"anchor"+r,"needle",1,"\u653E\u7F6E\u7275\u5F15\u7EBF \xB7 "+(r+1)+"/3","\u6CBF\u5F15\u5BFC\u7EBF\u5411\u5916\u7275\u51FA\uFF0C\u4FDD\u7559\u5BF9\u5E94\u7684\u7F1D\u7EBF\u3002",[Wt((r+.5)*2*Wn/3),Wt((r+.5)*2*Wn/3,1.31)])),ot(2,"seat","grasp",0,"\u964D\u4E0B\u751F\u7269\u74E3","\u6CBF\u4E09\u7EC4\u7275\u5F15\u7EBF\u5411\u4E2D\u592E\u62D6\u52A8\uFF0C\u89C2\u5BDF\u7F1D\u5408\u73AF\u4E0B\u964D\u3002",[[-1.46,1.22,1.43],[-.81,.51,1.14],[0,0,.73]]),ji(2,"fasten","needle","\u8C03\u6574\u7F1D\u5408\u73AF\u8D34\u5408\u5EA6",Wt(Wn*1.45),"\u8D34\u5408\u5EA6",.59),Xn(3,"avalve","\u89C2\u5BDF\u751F\u7269\u74E3\u5F00\u95ED",[.13,.24,.71],"\u6309\u4F4F\u89C2\u5BDF\u6536\u7F29\u5F00\u653E\u4E0E\u8212\u5F20\u5173\u95ED\u3002",!0),ot(3,"edge","probe",1,"\u590D\u6838\u74E3\u5468\u5BC6\u5C01","\u6CBF\u7F1D\u5408\u73AF\u4E0B\u534A\u5468\u590D\u6838\u6709\u65E0\u6B8B\u4F59\u5C04\u6D41\u3002",af(0,0,Wn,2*Wn,1.42,1.31,.8))];if(n==="pci"){let i=(r,s)=>jn(a=>nn(r+a*(s-r)));return[ot(0,"stenosis","probe",1,"\u91CF\u53D6\u72ED\u7A84\u6BB5","\u4ECE\u8FD1\u7AEF\u5411\u8FDC\u7AEF\u626B\u63CF\u6591\u5757\u8986\u76D6\u8303\u56F4\u3002",i(.27,.74)),Xn(0,"base","\u5BF9\u7167\u8FDC\u7AEF\u704C\u6CE8",nn(.81),"\u6309\u4F4F\u89C2\u5BDF\u72ED\u7A84\u5904\u7684\u8840\u6D41\u793A\u610F\u3002"),ot(1,"wire","catheter",1,"\u5BFC\u4E1D\u901A\u8FC7\u72ED\u7A84","\u6CBF\u5F2F\u66F2\u7BA1\u8154\u5411\u8FDC\u7AEF\u62D6\u52A8\uFF0C\u907F\u514D\u504F\u5411\u4FA7\u58C1\u3002",i(.07,.91),5),ot(1,"cross","catheter",0,"\u9001\u5165\u9884\u6269\u7403\u56CA","\u5DE6\u4FA7\u6CBF\u5BFC\u4E1D\u5411\u75C5\u53D8\u4E2D\u5FC3\u63A8\u8FDB\u3002",i(.07,.5)),ji(1,"expand","catheter","\u7403\u56CA\u9884\u6269",nn(.5),"\u7403\u56CA\u5145\u76C8",.57,0),ot(1,"empty","catheter",0,"\u56DE\u7F29\u5E76\u64A4\u56DE\u7403\u56CA","\u6CBF\u5BFC\u4E1D\u53CD\u5411\u62D6\u56DE\uFF0C\u4FDD\u6301\u53F3\u4FA7\u5BFC\u4E1D\u4F4D\u7F6E\u3002",i(.5,.07)),ot(2,"deliver","catheter",0,"\u652F\u67B6\u8DE8\u8FC7\u75C5\u53D8","\u6CBF\u5BFC\u4E1D\u9001\u5165\u6298\u53E0\u652F\u67B6\uFF0C\u5BF9\u9F50\u4E24\u7AEF\u6807\u8BB0\u3002",i(.07,.52)),ji(2,"deploy","catheter","\u5C55\u5F00\u652F\u67B6\u7F51",nn(.52),"\u6269\u5F20\u5E45\u5EA6",.73,0),ot(2,"withdraw","catheter",0,"\u56DE\u64A4\u8F93\u9001\u7CFB\u7EDF","\u56DE\u64A4\u7403\u56CA\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u7F51\u67B6\u7559\u5728\u539F\u4F4D\u3002",i(.52,.07)),Xn(3,"appose","\u68C0\u6D4B\u652F\u67B6\u8D34\u58C1",nn(.61),"\u6309\u4F4F\u6BD4\u5BF9\u652F\u67B6\u5916\u7F18\u4E0E\u7BA1\u58C1\u95F4\u9699\u3002",!0),ot(3,"unlink","catheter",1,"\u64A4\u56DE\u5BFC\u4E1D","\u53F3\u4FA7\u6CBF\u7BA1\u8154\u64A4\u56DE\uFF0C\u89C2\u5BDF\u652F\u67B6\u5F62\u72B6\u3002",i(.91,.07)),Xn(3,"patent","\u590D\u6838\u8FDC\u7AEF\u704C\u6CE8",nn(.8),"\u6309\u4F4F\u89C2\u5BDF\u901A\u8FC7\u652F\u67B6\u540E\u7684\u6D41\u5411\u3002")]}let e=[-1,1],t=i=>i<0?"\u5DE6":"\u53F3";return[...e.flatMap(i=>[1,-1].map(r=>ot(0,"map"+i+"_"+r,"catheter",1,"\u6807\u6D4B"+t(i)+(r>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109\u53E3","\u6CBF\u5165\u53E3\u8FB9\u7F18\u626B\u8FC7\uFF0C\u8BC6\u522B\u5411\u5916\u4F20\u64AD\u7684\u6FC0\u52A8\u3002",af(1.05*i,.65*r,0,1.6*Wn,.4,.34,.67)))),...e.flatMap((i,r)=>[ji(r+1,"contact"+i,"catheter",t(i)+"\u4FA7\u5BFC\u7BA1\u8D34\u9760",Ir(i,0),"\u63A5\u89E6",r?.61:.7),...["\u4E0A\u7F18","\u540E\u4E0A\u6BB5","\u540E\u4E0B\u6BB5","\u4E0B\u7F18"].map((s,a)=>ot(r+1,fa(i,a),"catheter",1,t(i)+"\u4FA7\u73AF\u7EBF \xB7 "+s,"\u6CBF\u5F27\u7EBF\u8FDE\u7EED\u79FB\u52A8\uFF0C\u5B8C\u6210\u540E\u8BE5\u6BB5\u4F20\u5BFC\u51CF\u5F31\u3002",jn(o=>Ir(i,(a+o)/4)),3.85))]),Xn(3,"entrance","\u68C0\u67E5\u6B8B\u4F59\u4F20\u5BFC",[-1.06,.68,.6],"\u89C2\u5BDF\u73AF\u7EBF\u5185\u5916\u7684\u6FC0\u52A8\u6CE2\uFF0C\u68C0\u67E5\u662F\u5426\u5B58\u5728\u901A\u9053\u3002",!0),Xn(3,"exit","\u590D\u6838\u53CC\u4FA7\u9694\u79BB",[1.04,-.65,.6],"\u590D\u67E5\u56DB\u4E2A\u5165\u53E3\uFF0C\u786E\u8BA4\u6A21\u62DF\u6CE2\u524D\u662F\u5426\u8D8A\u8FC7\u73AF\u7EBF\u3002")]}var{sin:Lr,cos:ua,PI:Gh}=Math;function ha(n,e,t){let i=To(e,t,n.progress("lift"),n.progress("pull")),r=n.progress("release"),s=n.depleted*Lr(Gh*e);i[0]+=.24*s*ua(t)-.9*r*e,i[2]-=s*(.38*Lr(t)+.036*Lr(t*9+e*13));let a=[i[0]*ua(.17*r)-i[1]*Lr(.17*r)-.57*r,i[1]*ua(.17*r)+i[0]*Lr(.17*r)+.06*r,i[2]+.31*r];return a.uv=[e,t],a}function nf(n,e){if(n.id||n.step.phase>3||n.incident||n.depleted>.85)return;let t=.23,i;for(let r=4;r<=17;r++)for(let s=0;s<=16;s++){let a=ha(n,r/20,s*Gh/16),o=ft(e.slice(0,2),a.slice(0,2));o<t&&e[2]>a[2]-.89&&e[2]<a[2]+.32&&(t=o,i=a)}return i}var Km={bile:["\u80C6\u56CA\u58C1\u7A7F\u7834","\u80C6\u6C41\u5916\u6EA2","\u5939\u95ED\u6A21\u62DF\u7834\u53E3","clip"],mural:["\u5BFC\u7BA1\u63A5\u89E6\u635F\u4F24","\u5C40\u90E8\u58C1\u9762\u9686\u8D77","\u89E3\u9664\u6A21\u62DF\u58C1\u9762\u8D1F\u8377","catheter"],bleed:["\u7EC4\u7EC7\u635F\u4F24","\u672F\u91CE\u79EF\u8840","\u538B\u5408\u6A21\u62DF\u7834\u53E3","grasp"],seam:["\u543B\u5408\u53E3\u6E17\u6F0F","\u5C40\u90E8\u79EF\u8840","\u8865\u5F3A\u6E17\u6F0F\u70B9","needle"],gap:["\u8865\u7247\u8FB9\u7F18\u6B8B\u4F59\u5206\u6D41","\u5206\u6D41\u4FE1\u53F7","\u8865\u5F3A\u8FB9\u7F18\u7EBF\u7ED3","needle"],valve:["\u74E3\u53F6\u5BF9\u5408\u4E0D\u5168","\u53CD\u6D41\u4FE1\u53F7","\u5FAE\u8C03\u8171\u7D22\u5F20\u529B","needle"],cuff:["\u74E3\u5468\u5BC6\u5C01\u4E0D\u5168","\u74E3\u5468\u5C04\u6D41","\u6821\u6B63\u7F1D\u5408\u73AF","needle"],mesh:["\u652F\u67B6\u5C40\u90E8\u8D34\u58C1\u4E0D\u826F","\u8D34\u58C1\u95F4\u9699","\u4FEE\u6B63\u5C40\u90E8\u5C55\u5F00","catheter"],wave:["\u80BA\u9759\u8109\u6B8B\u4F59\u4F20\u5BFC","\u8D8A\u754C\u6FC0\u52A8","\u8865\u9F50\u73AF\u7EBF\u7F3A\u53E3","catheter"]},$m={coronary:["seam",[.31,-.51,1.38]],mitral:["valve",[.02,-.24,1.08]],septum:["gap",[1.27,.46,.83]],aortic:["cuff",Wt(-.73,1.04)],pci:["mesh",nn(.61)],pvi:["wave",Ir(-1,.36)]};function Hn(n,e="\u6A21\u62DF\u4E8B\u4EF6",t,i=!1){if(n.done||n.incident||!n.id&&n.step.phase>3)return{};let r=n.topic?.group==="\u4ECB\u5165"?"mural":"bleed",[s,a]=n.id?i?[r,n.target]:$m[n.id]:["bile",ha(n,.48,1.27)],[o,l,c,f]=Km[s],p=(t||a).slice(),d=(t||a).uv,h=n.challenge&&!n.playing,g={angle:.33,side:-1,line:26,cuff:-.73,axial:.61};if(h){let y=Math.floor(Math.random()*4);g.angle=[0,1.43,3.04,4.62][y],g.side=y%2?1:-1,g.line=y<2?26:50,g.cuff=[-.73,-2.22,.89,2.52][y],g.axial=[.41,.46,.56,.61][y];let v=g.angle;s==="gap"&&p.splice(0,3,.17+1.17*(.98*ua(v)-.16*Lr(v)),.03+1.17*(.79*Lr(v)+.107*ua(v)),.83),s==="wave"&&p.splice(0,3,...Ir(g.side,g.line/72)),s==="cuff"&&p.splice(0,3,...Wt(g.cuff,1.04)),s==="mesh"&&p.splice(0,3,...nn(g.axial)),s==="valve"&&(p[0]=y%2?.22:-.21)}p[2]+=s==="bile"?.035:s==="cuff"?.35:s==="mesh"?.38:.09;let x=["bile","bleed","seam"].includes(s),m=[p[0]+(p[0]>1.5?-.39:.39),p[1]+(p[1]<-1.1?.54:-.59),p[2]+.08],u=(y,v,w,S,A,M,T)=>({phase:n.step.phase,kind:y,title:v,hint:w,path:[S],tool:A,side:M,seconds:3,hold:T}),_=[u("locate","\u5B9A\u4F4D \xB7 "+o,"\u89C2\u5BDF\u53D8\u5316\uFF0C\u6309\u4F4F\u5F02\u5E38\u6E90\uFF0C\u786E\u8BA4\u9700\u8981\u5904\u7406\u7684\u4F4D\u7F6E\u3002",p,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,.65),u("seal",c,"\u6309\u4F4F\u8C03\u8282\uFF0C\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002\u8FC7\u91CF\u4F1A\u91CD\u65B0\u6269\u5927\u5F02\u5E38\u3002",p,f,f==="grasp"?0:1,2.55),...x?[u("drain","\u5438\u9664"+(s==="bile"?"\u5916\u6EA2\u80C6\u6C41":"\u672F\u91CE\u79EF\u8840"),"\u5DE6\u624B\u6309\u4F4F\u79EF\u6DB2\u533A\u57DF\uFF0C\u89C2\u5BDF\u6DB2\u9762\u9010\u6E10\u4E0B\u964D\u3002",m,"suction",0,1.65)]:[],u("verify","\u590D\u67E5 \xB7 "+l,"\u6301\u7EED\u89C2\u5BDF\u5F02\u5E38\u4F4D\u7F6E\uFF0C\u786E\u8BA4\u4FE1\u53F7\u6D88\u9000\u518D\u8FD4\u56DE\u539F\u4EFB\u52A1\u3002",p,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,1.22)];return Object.assign(_[1],{tune:"\u4FEE\u6B63\u5E45\u5EA6",center:.62}),n.incident={site:g,uv:d,key:s,name:o,label:l,p,pool:m,wet:x,tasks:_,stage:0,saved:n.fraction,level:x?.13:.93,source:1,age:0},n.held=!1,n.traction=!1,n.fraction=0,n.started=!0,n.risks++,n.events.push({title:e+" \xB7 "+o,time:n.elapsed,error:!0}),{advanced:!0,interrupted:!0}}function Hh(n,e){let t=n.incident;if(!t)return;t.age+=e;let i=n.step.kind;if(t.source=i==="locate"?1:i==="seal"?1-pe(n.fraction/n.step.center):0,!t.wet){t.level=t.source;return}let r=e*t.source*(t.key==="bile"?.17*(1-n.depleted):.16+.36*n.beat);if(t.key==="bile"&&(n.depleted=pe(n.depleted+r*.68),t.uv)){let s=ha(n,...t.uv);for(let a=0;a<3;a++)t.p[a]=s[a]+(a===2?.035:0)}i==="drain"?t.level=t.beforeDrain*(1-n.fraction):t.level=pe(t.level+r)}function Oh(n){let e=n.incident;return n.step.kind==="seal"&&(e.source=0,e.beforeDrain=e.level,e.wet||(e.level=0)),n.step.kind==="drain"&&(e.level=0),n.held=!1,n.fraction=0,++e.stage===e.tasks.length&&(n.repairs.push({key:e.key,p:e.p,uv:e.uv}),n.fraction=e.saved,n.incident=null),{advanced:!0}}function Bh(n){let e=n.step,t=n.fraction;if(n.held=!1,n.needsLeft)return n.fraction=0,n.fail("\u5DE6\u4FA7\u652F\u6491\u5DF2\u677E\u5F00\uFF0C\u8BF7\u6062\u590D\u652F\u6491\u518D\u8C03\u8282");if(Math.abs(t-e.center)<=.105){let i=1-Math.abs(t-e.center)/.105;return n.incident||(n.fit=Math.min(n.fit,i)),n.advance()}return n.fraction=0,t<e.center?n.fail(e.tune+"\u4E0D\u8DB3\uFF0C\u5C1A\u672A\u56FA\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282"):n.incident?(n.incident.source=1,n.incident.level=1,n.fail("\u4FEE\u6B63\u8FC7\u91CF\uFF0C\u5F02\u5E38\u518D\u6B21\u6269\u5927\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282",!0)):Hn(n,e.tune+"\u8FC7\u91CF",n.target,!0)}var{sin:Wh,cos:Xh,exp:of}=Math,Xt=n=>(n=pe(n),n*n*(3-2*n));function lf(n){return n-=Math.floor(n),Xt(n/.18)*(1-Xt((n-.26)/.245))+.052*Xt((n-.77)/.13)*(1-Xt((n-.9)/.1))}function qh(n,e,t,i,r=e){let[s,a,o]=n,l=s-t[0],c=a-t[1],f=pe(.48-a*.24),p=pe((2.68-a)*.61),d=i*of(-1.62*(l*l+c*c)),h=p*(1-.959*d),g=h*(r+(e-r)*f),x=(.205*f-.084)*h*r,m=s-.14+.34*a,u=o+.14,_=1-.089*g,y=i*of(-47*(Math.abs(l)-.46)**2-6*c*c);return[s+_*(m*Xh(x)+u*Wh(x))-m+g*.047,a+g*(.115-.079*a-.025*m)+.034*h*(r-e),o+_*(u*Xh(x)-m*Wh(x))-u+g*(.228-.038*a)-.074*y]}var Yh=`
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
}`,Zh=`
  vec3 n=normalize(norm)*mat3(viewMatrix);
  vec3 a=normalize(cross(n,abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0)));
  vec3 b=cross(n,a), warped=contract(pos);
  norm=mat3(viewMatrix)*normalize(cross(contract(pos+a*.007)-warped,contract(pos+b*.007)-warped));
  pos=warped;
`;function Jh(n){if(n.stopped)return 0;let e=(t,i)=>of(-(((n.cycle-t)/i)**2));return n.id==="coronary"||n.id==="pci"?(.15+.71*e(.535,.154)+.22*(1-n.beat))*(n.id==="pci"?n.lumen:.4+.6*n.graft):n.id==="aortic"?(.41+.59*n.progress("fasten"))*n.beat-.54*n.residual("cuff")*(1-n.beat):n.id==="pvi"?.15+.8*e(.59,.2):n.id==="mitral"?n.opening*(.08+.94*e(.54,.116)+.41*e(.888,.068))-.65*(1-n.correction)*n.beat*(1-n.opening):(.29+.36*e(.36,.2)+.19*e(.81,.12))*(1-Xt(n.progress("unroll"))+.38*n.residual("gap"))}var{sin:Et,cos:$t,exp:Qi,PI:da}=Math,dn=[.68,2.18,3.9,5.36],pn=(n,e=1)=>[.17+e*(.98*$t(n)-.16*Et(n)),.03+e*(.79*Et(n)+.107*$t(n)),.45+.042*Et(3*n)],Kh=n=>Xt((n-.53)/.47);function Eo(n,e){return n.stitchIndex>e?.8:n.stitchIndex<e?0:n.loads.force}function cf(n){let e=n.progress("unroll"),t=1-e,i=mt(n.steps.find(g=>g.kind==="unroll").path,e),r=dn.map((g,x)=>Eo(n,x)),s=Math.hypot(...n.shift),a=.11*n.recoil+.019*n.drift+.14*(n.mainStep.kind==="pressure"?n.progress("pressure"):0),o=n.residual("gap"),l=n.incident?.site.angle??0,c=n.sewing?dn[n.stitchIndex]:0,{contact:f,force:p,shear:d}=n.loads,h=n.sewing&&n.stitchStage===0;return(g,x)=>{let m=.029*Et(3*g+.53)+.016*Et(5*g-1.4)+.007*$t(12*g),u=pn(g,x*(1.22+m*x*x)),_=u[0]-.17,y=u[1]-.03,v=0,w=0,S=0;for(let P=0;P<4;P++){if(!r[P])continue;let D=g-dn[P],N=r[P]*Qi(32*($t(D)-1)-11*(x-.94)**2)*x;v+=N,w+=N*.027*$t(35*D-4*x),S+=N*.062}let A=g-c,M=n.sewing?Qi(48*($t(A)-1)-35*(x-.864)**2)*x:0,T=M*(.071*p-.032*f),F=M*((h?.169:.071)*p-.082*f+.048*p*$t(49*A-8*x)+.086*f*Et(21*A)),C=Qi(-((_+.77)**2+y*y)*3.45)*pe(1-v),U=t*(.19*$t(_*11+1.6*y)+.08*Et(7*_))+e*(.018*Et(5*g+2*x)+.009*$t(19*g+5*x+Et(8*g)))*x*x,R=.037*M*(p+f)*$t(42*A+7*x+Et(9*A));return[i[0]+_*(.19+.81*e+S+T)+n.shift[0]*C-d*M*y,i[1]+y*(.63+.37*e+S+T)+n.shift[1]*C+d*M*_,i[2]+.08+o*.26*x**4*Qi(36*($t(g-l)-1))+U+R+F+(n.sewing?n.sheet.sample(g,x):0)+.027*Et(4*_+9*y)+a*(1-x*x)-.135*x*x-.069*v+w+.043*Et(9*g)*x**4*(1-v)+(n.shift[2]+s*(.17+.11*Et(25*y+7*_)))*C]}}function er(n,e,t){let i=pn(n,e),r=dn.reduce((f,p,d)=>f+Eo(t,d)*Qi(26*($t(n-p)-1)),0),s=Qi(-9*(e-1.18)**2),a=t.sewing?Qi(50*($t(n-dn[t.stitchIndex])-1)-59*(e-1.345)**2):0,{contact:o,force:l,shear:c}=t.loads;return i[2]+=a*(.148*l-.072*o+.04*l*Et(33*n)+(t.sewing?.47*t.sheet.sample(n,.98):0)),i[0]-=a*c*Et(n)+.089*r*s*$t(n),i[1]-=.089*r*s*Et(n)-a*c*$t(n),i[2]+=s*(.042*t.recoil-.045*r+.016*t.drift*Et(n*3)),i}function $h(n,e){let t=dn[e],i=cf(n)(t,.855),r=er(t,1.39,n);r[2]+=.124;let s=[];for(let a=0;a<=6;a++){let o=a/6,l=gt(i,r,o);l[0]-=.055*Et(da*o)*Et(t),l[1]+=.055*Et(da*o)*$t(t),l[2]+=.052-.181*Et(da*o),s.push(l)}for(let a=1;a<=6;a++){let o=a/6;s.push([r[0]+.68*o*$t(t)-.27*o*o*Et(t),r[1]+.68*o*Et(t)+.27*o*o*$t(t),r[2]+.052+.62*o])}return s}var Ms=class{constructor(e=24){this.n=e}solve(e,t,i,r,s=!1){let a=this.n;(!this.p||s||ft(e,this.p[0])>.45||ft(t,this.p[a])>.55)&&(this.p=Array.from({length:a+1},(p,d)=>{let h=d/a,g=gt(e,t,h);return g[1]-=.56*i*Et(da*h),g[2]+=.46*i*Et(da*h),g}),this.old=this.p.map(p=>p.slice()));let{p:o,old:l}=this,c=(ft(e,t)+i)/a,f=Math.max(1,Math.ceil(r*90));for(let p=0;p<f;p++){let d=r/f;for(let h=1;h<a;h++)for(let g=0;g<3;g++){let x=o[h][g];o[h][g]+=(x-l[h][g])*Qi(-7*d)+(g===1?-5.7:g===2?-1.6:0)*d*d,l[h][g]=x}o[0]=e.slice(),o[a]=t.slice();for(let h=0;h<14;h++)for(let g=0;g<a;g++){let x=h%2?a-1-g:g,m=o[x],u=o[x+1],_=Math.hypot(m[0]-u[0],m[1]-u[1],m[2]-u[2])||1e-7,y=(1-c/_)*(x===0||x===a-1?1:.5);for(let v=0;v<3;v++){let w=(u[v]-m[v])*y;x>0&&(m[v]+=w),x+1<a&&(u[v]-=w)}if(x>0){let v=.76-.23*pe(Math.hypot(m[0]-.17,m[1]-.03)-.76);m[2]=Math.max(m[2],Math.min(v,e[2]+x*c*.65,t[2]+(a-x)*c*.65))}}}return o}};var{sin:Dr,cos:ed,PI:pa,hypot:td}=Math,jh=n=>n.slice(0,2),nd=[3.75,3.95,2.65];function Ni(n){let e=pn(dn[n],1.125);return e[2]=1.11,e}function Qh(n,e){let[t,i,r]=Ni(n),s=e*2*pa;return[t+.41*ed(s),i+.36*Dr(s),r+.092*Dr(s-.8)+.12*e]}function Fr(n,e){let[t,i,r]=Ni(n);return[t-.235-.65*e,i-.04-.1*e,r-.07+.08*e]}function id(n){let e=n.stitchIndex;if(n.stitchStage===0)return $h(n,e);if(n.stitchStage===1)return Array.from({length:41},(s,a)=>Qh(e,a/40));let[t,i,r]=Ni(e);return[Qh(e,1),[t+.76,i+.05,r+.12],[t+1.11,i+.12,r+.16]]}function rd(n,e){let t=n.path.map(jh),i=jh(e),r=t.length-1;if(n.stitchStage===1){let[s,a]=Ni(n.stitchIndex),o=Math.atan2((i[1]-a)/.36,(i[0]-s)/.41),l=o-(n.orbitAngle??n.fraction*2*pa);n.orbitAngle=o;let c=Math.atan2(Dr(l),ed(l));if(c<=0||c>.86)return;let f=Math.max(0,Math.floor(n.fraction*r)-2),p=Math.min(r,Math.ceil(n.fraction*r)+6),d=$n(i,t.slice(f,p+1)),h=(f+d.t*(p-f))/r;d.distance<.182&&h-n.fraction<.14&&(n.fraction=Math.max(n.fraction,h)),n.fraction>.94&&ft(i,t[r])<.103&&(n.fraction=1)}else{let s=$n(i,t),a=n.stitchStage===2;if(s.distance<(a?.24:.265)&&s.t-n.fraction<.42){let o=Math.max(n.fraction,s.t);o>.78&&ft(i,t[r])<.103&&(o=1),a&&!n.assisted&&(o=Math.min(o,n.leftPull)),n.fraction=o}}}var ma=class{force=0;velocity=0;contact=0;shear=0;pullX=0;pullY=0;lift=0;step(e,t,i,r){let s=e.fraction,a=e.stitchStage,o=e.sewing&&(e.held||e.playing),l=a===0?.53*Xt((s-.48)/.52):a===1?.21+.1*Dr(pa*s):.24+.76*Xt(s),c=Ni(e.stitchIndex),f=r?.pos||e.target,d=a===2&&o&&!e.needsLeft?pe((ft(i,f)-.73)/1.14):0,h=a===0?pe((ft(f,c)-.51)/.75):d,g=o&&!e.needsLeft?pe(.73*l+.27*h):0,x=f[0]-c[0],m=f[1]-c[1],u=g/Math.max(.35,td(x,m)),_=r?.roll||0,y=1-Math.exp(-18*t);this.pullX+=(x*u-this.pullX)*y,this.pullY+=(m*u-this.pullY)*y,this.lift+=(g*pe((f[2]-.73)*1.6)-this.lift)*y;let v=o&&a===0?Dr(pa*pe(s*1.88)):0,w=Math.ceil(t*150);for(let S=0;S<w;S++){let A=t/w;this.velocity+=A*(350*(g-this.force)-25*this.velocity),this.force=pe(this.force+A*this.velocity,0,1.08),this.contact+=(v-this.contact)*(1-Math.exp(-26*A));let M=o?(a===1?Dr(s*pa*2)*.065:0)+.054*Dr(_)*(v+g):0;this.shear+=(M-this.shear)*(1-Math.exp(-15*A))}}};function sd(n,e,t){let r=mt(n,e),s=mt(n,Math.min(1,e+.0125)),a=s[0]-r[0],o=s[1]-r[1],l=td(a,o);return l<1e-6?null:mt(n,e+Math.min(.05,t*.0125/l))}var ff=[{left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",close:"Space",ccw:"KeyQ",cw:"KeyE",in:"KeyZ",out:"KeyX"},{left:"ArrowLeft",right:"ArrowRight",up:"ArrowUp",down:"ArrowDown",close:"Enter",ccw:"KeyJ",cw:"KeyL",in:"KeyU",out:"KeyI"}];function ad({scope:n,c:e,arms:t,opts:i,setGoal:r,press:s,release:a,takeOver:o}){let l=new Set,c=g=>i.mode==="keyboard"||i.mode==="hybrid"&&g===0,f=new Map(ff.flatMap((g,x)=>Object.values(g).map(m=>[m,x]))),p=(g,x)=>{let m=f.get(g);return m===void 0||!c(m)?!1:(x&&i.demo&&o(),x?l.add(g):l.delete(g),ff[m].close===g&&(x?s(m):a(m)),!0)},d=(g,x)=>Number(l.has(g))-Number(l.has(x));function h(g,x){if(l.size)for(let[m,u]of ff.entries()){if(!c(m))continue;let _=t[m],y=!l.has("ShiftLeft")&&!l.has("ShiftRight"),v=d(u.right,u.left),w=d(u.up,u.down),S=d(u.out,u.in),A=d(u.cw,u.ccw),M=y?1:.37;if(A&&(_.wrist=pe((_.wrist||0)+A*g*2.5*M,-2.8,2.8)),!v&&!w&&!S)continue;let T=Math.min(g,.045)*M,F=Math.hypot(v,w)||1;if(!m&&e.sewing&&e.stitchStage===2&&e.traction&&i.guide){let H=(e.supportPoint[0]-_.goal[0])/.65;r(0,Fr(e.stitchIndex,pe(H-v*T*2.5)),!0);continue}let U=x===m&&e.held&&!e.step.hold&&i.guide&&ft(_.goal,e.target)<.42&&e.path;if(U&&U.length>1&&!S&&(v||w)){let H=mt(U,Math.min(1,e.fraction+.0125)),[q,j]=n.screen(e.target),[ae,fe]=n.screen(H),ge=Math.hypot(ae-q,fe-j);if(((ae-q)*v+(j-fe)*w)/(ge*F)>.45){let He=sd(U,e.fraction,T*(e.sewing?1.41:1.84));He&&r(m,He,!0)}continue}let[R,P]=n.screen(_.goal),D=n.rect(),N=D.height*.52*T/F;_.depth=pe(_.depth+S*1.4*T,-.67,.93);let k=(e.canSupport&&!m?e.supportPoint[2]:m===e.step.side?e.target[2]:1.1)+_.depth;r(m,n.world(pe(R+v*N,13,D.width-13),pe(P-w*N,13,D.height-13),k),!0)}}return{tick:h,owns:c,key:p,clear(){l.clear()},modifier(g,x){x?l.add(g):l.delete(g)}}}var{sin:Co,cos:ga,exp:Ro,PI:jm,floor:uf}=Math,kt=96,tr=12,Po=kt*(tr+1),Io=jm*2,Lo=class{h=new Float32Array(Po);speed=new Float32Array(Po);push=new Float32Array(Po);pin=new Float32Array(kt);constructor(e){this.sites=e,this.basis=e.map(t=>Array.from({length:kt},(i,r)=>{let s=r*Io/kt-t;return[Ro(38*(ga(s)-1)),Co(s),ga(19*s)]}))}step(e,t,i,r,s){if(!r)return;let{h:a,speed:o,push:l,pin:c,basis:f}=this;for(let h=0;h<kt;h++){let[g,x,m]=f[e][h],u=h*Io/kt,_=0;for(let M=0;M<e;M++)_+=f[M][h][0];c[h]=pe(_);let y=t.pullX*ga(u)+t.pullY*Co(u),v=t.pullY*ga(u)-t.pullX*Co(u),w=t.force,S=(s===0?.22:.1)*y+.088*t.lift,A=.055*w*m+v*x*.42;for(let M=1;M<=tr;M++){let T=M/tr,F=1.18*T*ga(u),C=.98*T*Co(u),U=Ro(-9*((F+.77)**2+C*C)),R=g*Ro(-20*(T-.9)**2)*(S+w*.062+A),P=g*t.contact*Ro(-80*(T-.84)**2);l[h+M*kt]=R-.124*P+U*(.31*i[2]-.24*i[0])-.056*c[h]*T**5}}let p=Math.ceil(r*135),d=r/p;for(let h=0;h<p;h++){for(let g=1;g<=tr;g++)for(let x=0;x<kt;x++){let m=x+g*kt,u=a[m],_=a[x===0?m+kt-1:m-1]+a[x===kt-1?m-kt+1:m+1]-2*u,y=a[m-kt]+(g===tr?u:a[m+kt])-2*u,v=g>=tr-2?c[x]:0,w=525*_+342*y+191*(l[m]-u)-550*v*u;o[m]+=(w-18.5*o[m])*d}for(let g=kt;g<Po;g++)a[g]=pe(a[g]+o[g]*d,-.18,.21)}}sample(e,t){let i=kt*(e/Io-uf(e/Io)),r=pe(t)*tr,s=uf(i),a=Math.min(tr-1,uf(r)),o=a*kt+s,l=s===kt-1?o-kt+1:o+1,c=i-s,f=r-a,{h:p}=this;return(p[o]*(1-c)+p[l]*c)*(1-f)+(p[o+kt]*(1-c)+p[l+kt]*c)*f}};var{sin:Lt,cos:gi,PI:Rn,exp:nr,sqrt:Qm}=Math;var ei=n=>-.1+.14*Lt(4.7*n)+.036*Lt(14*n)+.013*Lt(32*n);function Ur(n,e){let t=Lt(Rn*n)**.54*(1.16+.92*n),i=.96-1.57*n+.09*Lt(Rn*n),r=-2.34+4.04*n,s=1+.042*gi(3*e-3*n)+.027*Lt(6*e+4*n)+.011*gi(15*e+8*n),a=.086*nr(-(Lt((e-ei(n))*.5)**2)*178),o=t*(s-a);return[i+o*Lt(e),r+.28*o*Lt(e),-.14+.76*o*gi(e)]}function Qn(n){let e=Ur(n,ei(n));return e[2]+=.112,e}var Do=Qn(.545),df=[Do[0]-.47,Do[1],Do[2]+.11],od=[[-1.3,-.35,.95],[-.78,-.32,.98],[-.3,-.16,.97],[.16,.04,.76]];function Sn(n,e,t,i){let{opening:r,correction:s,tractionAmount:a,shift:o,drift:l=0}=i,c=2*n-1,f=Qm(Math.max(0,1-c*c)),p=nr(-c*c*10),d=t<0?.088*gi(3*Rn*c)*f:0,h=t>0?1.04*f-.04:-1.24*f-.04+d,g=(1-s)*p*(1-r),m=-.018-.23*f+.119*Lt(4*c)+.034*Lt(11*c+.4)+t*(.65*r+.16*g)*f+(t<0?d*.91*r:0)-.022*t*f*(1-r),u=(t<0?nr(-((c+.15)**2)*12):0)*e*e,_=f*l*(.15*t*Lt(Rn*e)+.067*gi(7*c+t)*e),y=.075*u*Math.hypot(...o)*gi(30*c+4*e);return[1.73*c+.083*f*Lt(Rn*e)*Lt(3*c)+u*o[0],h+(m-h)*e+u*(a*.454+o[1]),.54+_+y+.15*gi(Rn*c)*f+.09*Lt(Rn*e)*f+e*f*(.24-.93*r)+.041*Lt(16*c+3*e+Lt(6*c))*f*(.25+e)+(t<0?.48*g*e*e:0)+u*(a*.307+o[2])]}var hf=Qn(.43),ir=(n,e=1)=>[hf[0]+.162*e*gi(n),hf[1]+.236*e*Lt(n),hf[2]+.137+.047*Lt(n)],Uo=[[-.62,2.27,.36],[-.91,1.73,.88],[-.84,1.14,1.32],[-.64,.36,1.39],[-.33,-.5,1.4],ir(Math.PI,.28)],No=n=>[1.75*gi(n),1.15*Lt(n)-.04-.1*Lt(n)**2,.69-.095*gi(2*n)+.048*Lt(3*n)];function pf(n){return n==="coronary"?[ot(0,"apex","probe",1,"\u8DDF\u968F\u5FC3\u5C16","\u53F3\u4FA7\u63A2\u9488\u70B9\u9009\u5FC3\u5C16\uFF0C\u89C2\u5BDF\u5B83\u968F\u5FC3\u640F\u79FB\u52A8\u3002",[Ur(.055,.18)],2.1),ot(0,"lad","probe",1,"\u8FA8\u8BA4\u524D\u964D\u652F","\u627E\u5230\u524D\u5BA4\u95F4\u6C9F\u5185\u7684\u7EA2\u8272\u8840\u7BA1\uFF0C\u70B9\u9009\u5149\u5708\u3002",[Qn(.71)],2.25),Xn(0,"plaque","\u6BD4\u8F83\u72ED\u7A84\u4E0B\u6E38\u8840\u6D41",Qn(.49),"\u5BF9\u7167\u9EC4\u8272\u72ED\u7A84\u533A\u4E0E\u8FDC\u7AEF\u793A\u610F\u6D41\u901F\u3002"),ot(1,"fix","stabilizer",0,"\u653E\u7F6E\u7A33\u5B9A\u5668","\u5DE6\u624B\u5728\u6807\u8BB0\u5904\u6309\u4F4F\uFF0C\u89C2\u5BDF\u5C40\u90E8\u640F\u52A8\u51CF\u5F31\u3002",[df],2.8,.68),ot(2,"trace","probe",1,"\u6CBF\u524D\u964D\u652F\u79FB\u52A8","\u53F3\u624B\u6309\u4F4F\u5E76\u6CBF\u8840\u7BA1\u62D6\u52A8\u3002\u5DE6\u624B\u53EF\u5FAE\u8C03\u652F\u6491\u4F4D\u7F6E\u3002",Array.from({length:12},(e,t)=>Qn(.72-t*.036)),4.4),ot(2,"graft","grasp",1,"\u5F15\u5165\u6865\u8840\u7BA1","\u8FD1\u7AEF\u5DF2\u9884\u7F6E\u3002\u6CBF\u5FC3\u8868\u5C06\u6E38\u79BB\u7AEF\u62D6\u81F3\u72ED\u7A84\u4E0B\u6E38\u3002",Uo.slice(2),4.3),...["\u8DDF\u7AEF","\u4FA7\u7F18","\u8DBE\u7AEF","\u5BF9\u4FA7\u7F18"].map((e,t)=>ot(2,"pass"+t,"needle",1,"\u543B\u5408 \xB7 "+e,"\u6CBF\u6865\u8840\u7BA1\u4E0E\u51A0\u8109\u4EA4\u754C\u7684\u5F27\u7EBF\u8FDB\u9488\uFF0C\u5411\u5916\u62BD\u7EBF\u3002",jn(i=>ir(t*Rn/2-.67+1.34*i,.72+.62*i)),3.32)),ji(2,"bind","needle","\u6536\u62E2\u543B\u5408\u53E3",ir(.5),"\u7275\u62C9\u5F20\u529B"),ot(3,"free","stabilizer",0,"\u79FB\u5F00\u7A33\u5B9A\u5668","\u5DE6\u624B\u4ECE\u5149\u5708\u5411\u5DE6\u62D6\u52A8\uFF0C\u89C2\u5BDF\u5FC3\u8868\u6062\u590D\u640F\u52A8\u3002",[df,[-1.1,.17,1.5],[-1.89,.41,1.78]],2.85),Xn(3,"perfusion","\u68C0\u67E5\u543B\u5408\u53E3",ir(.34),"\u89C2\u5BDF\u6865\u8840\u7BA1\u5145\u76C8\uFF0C\u68C0\u67E5\u6709\u65E0\u6E17\u6F0F\u3002",!0),ot(3,"runoff","probe",1,"\u590D\u67E5\u8FDC\u7AEF\u704C\u6CE8","\u6CBF\u4E0B\u6E38\u62D6\u52A8\uFF0C\u89C2\u5BDF\u6062\u590D\u640F\u52A8\u540E\u7684\u6D41\u5411\u3002",jn(e=>Qn(.4-.24*e)))]:n==="mitral"?[ot(0,"anterior","probe",1,"\u8FA8\u8BA4\u524D\u53F6 A2","\u4ECE\u5DE6\u623F\u4FA7\u89C2\u5BDF\u74E3\u53F6\u5F00\u5408\uFF0C\u70B9\u9009\u524D\u53F6\u4E2D\u6BB5\u3002",[[0,.7,.62]],2.8),ot(0,"prolapse","probe",1,"\u89C2\u5BDF\u540E\u53F6 P2","\u70B9\u9009\u540E\u53F6\u4E2D\u6BB5\uFF0C\u89C2\u5BDF\u6536\u7F29\u65F6\u7684\u9686\u8D77\u3002",[[0,-.71,.71]],2.6),ot(0,"scan","probe",1,"\u626B\u63CF\u540E\u53F6\u6247\u533A","\u4ECE\u4E00\u4FA7\u4EA4\u754C\u62D6\u81F3\u53E6\u4E00\u4FA7\uFF0C\u6BD4\u8F83 P1\u3001P2 \u548C P3 \u7684\u6D3B\u52A8\u3002",jn(e=>[2.7*e-1.35,-.59-.18*Lt(e*Rn),.74])),ot(1,"liftP2","grasp",0,"\u63D0\u8D77\u540E\u53F6\u8FB9\u7F18","\u6A21\u578B\u6682\u65F6\u505C\u640F\u3002\u5DE6\u624B\u6CBF\u6807\u8BB0\u5411\u4E0A\u7275\u5F15\u3002",[[-.27,-.72,.75],[-.27,-.46,.95],[-.28,-.22,1.11]],3.2),...[.47,.55].map((e,t)=>ji(1,"chord"+t,"needle","\u8C03\u8282\u4EBA\u5DE5\u8171\u7D22 \xB7 "+(t+1)+"/2",[0,0,0],"\u8171\u7D22\u5F20\u529B",t?.58:.72)),ot(1,"ring","grasp",0,"\u653E\u7F6E\u6210\u5F62\u73AF","\u5DE6\u4FA7\u6CBF\u5F15\u5BFC\u7EBF\u5C06\u6210\u5F62\u73AF\u964D\u81F3\u74E3\u73AF\u5E73\u9762\u3002",[[-1.34,1.17,1.38],[-.66,.59,1.12],[0,0,.78]],3.27),...[0,1,2].map(e=>ot(1,"cinch"+e,"needle",1,"\u56FA\u5B9A\u6210\u5F62\u73AF \xB7 "+(e+1)+"/3","\u6CBF\u73AF\u6BB5\u7275\u5F15\u7F1D\u7EBF\uFF0C\u5B8C\u6210\u5206\u533A\u56FA\u5B9A\u3002",jn(t=>No(Rn*(e+t)*2/3)),3.48)),ot(2,"review","probe",1,"\u590D\u770B\u74E3\u53F6\u5BF9\u5408","\u5FC3\u640F\u6062\u590D\u3002\u6309\u4F4F\u524D\u53F6\u6807\u8BB0\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F\u3002",[[0,.6,.7]],3.5,.95),Xn(2,"leak","\u590D\u6D4B\u6536\u7F29\u671F\u53CD\u6D41",[0,-.21,1],"\u89C2\u5BDF\u74E3\u7F18\u4E4B\u95F4\u662F\u5426\u51FA\u73B0\u9006\u5411\u5C04\u6D41\u3002",!0),ot(2,"final","probe",1,"\u68C0\u67E5\u74E3\u53F6\u6D3B\u52A8","\u6CBF\u5BF9\u5408\u7EBF\u62D6\u52A8\uFF0C\u6BD4\u8F83\u5DE6\u53F3\u4E24\u4FA7\u3002",[[-1.03,-.18,.88],[0,-.23,.97],[1.08,-.14,.78]],3.26)]:n!=="septum"?Vh(n):[ot(0,"rim","probe",1,"\u8FA8\u8BA4\u7F3A\u635F\u8FB9\u7F18","\u4ECE\u53F3\u623F\u4FA7\u89C2\u5BDF\uFF0C\u70B9\u9009\u7F3A\u635F\u7684\u4E0A\u7F18\u3002",[pn(1.66)],2.15),...[0,1].map(e=>ot(0,"boundary"+e,"probe",1,"\u6D4B\u7ED8\u7F3A\u635F \xB7 "+(e?"\u4E0B\u7F18":"\u4E0A\u7F18"),"\u6CBF\u7F3A\u635F\u8FB9\u7F18\u62D6\u52A8\uFF0C\u6838\u5BF9\u53EF\u8986\u76D6\u7684\u8303\u56F4\u3002",jn(t=>pn((t+e)*Rn,1.1)),3.6)),ot(1,"unroll","grasp",0,"\u5411\u53F3\u5C55\u5F00\u8865\u7247","\u5DE6\u624B\u4ECE\u6298\u53E0\u8FB9\u7F18\u5411\u53F3\u62D6\u52A8\uFF0C\u8986\u76D6\u4E2D\u592E\u7F3A\u635F\u3002",od,3.8),...dn.map((e,t)=>ot(2,"stitch"+t,"needle",1,"\u56FA\u5B9A\u8865\u7247 \xB7 "+(t+1)+"/4","\u5DE6\u624B\u7275\u5F15\u8865\u7247\uFF0C\u53F3\u624B\u634F\u5408\u6216\u6309\u4F4F\u9F20\u6807\uFF0C\u6CBF\u5F27\u7EBF\u5411\u5916\u62D6\u81F3\u7BAD\u5934\u3002",Array.from({length:13},(i,r)=>pn(e,.995+r*.08)),3.75)),ji(3,"pressure","probe","\u8865\u7247\u8D1F\u8377\u6D4B\u8BD5",pn(1.37,1.18),"\u6A21\u62DF\u8D1F\u8377",.65),Xn(3,"shunt","\u68C0\u67E5\u6B8B\u4F59\u5206\u6D41",pn(.5,1.12),"\u68C0\u67E5\u56FA\u5B9A\u70B9\u4E4B\u95F4\u7684\u6D41\u52A8\u4FE1\u53F7\u3002",!0),ot(3,"margin","probe",1,"\u590D\u67E5\u8865\u7247\u4E0B\u7F18","\u6CBF\u8865\u7247\u8FB9\u7F18\u68C0\u67E5\u8D34\u5408\u60C5\u51B5\u3002",jn(e=>pn(Rn+e*Rn,1.23)))]}var Fo=class extends gs{constructor(e){super(),this.id=e,this.topic=ys[e],this.steps=pf(e),this.firstStitch=this.steps.findIndex(t=>t.kind==="stitch0"),this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(e=0){super.reset(),this.id&&(this.start=e,this.index=this.steps.findIndex(t=>t.phase===e),this.stitchStage=0,this.leftPull=0,this.playing=!1,this.loads=new ma,this.id==="septum"&&(this.sheet=new Lo(dn)),this.cycle=.54,this.compare=!1,this.beat=0,this.late=0,this.flow=0,this.transport=0,this.eddy=0,this.drift=0,this.recoil=0,this.velocity=0,this.shift=[0,0,0],this.stable=this.progress("fix"),this.opening=this.id==="mitral"&&e===1?.42:1)}get done(){return this.index>=this.steps.length}get step(){return this.interruption||this.mainStep}get mainStep(){return this.steps[Math.min(this.index,this.steps.length-1)]}progress(e){let t=this.steps.findIndex(r=>r.kind===e);if(t<0||t>this.index)return 0;if(t<this.index)return 1;let i=this.incident?.saved??this.fraction;return this.mainStep.tune?pe(i/this.mainStep.center):e.startsWith("stitch")?[.5*i,.5+.3*i,.8+.2*i][this.stitchStage]:i}get anchor(){return Do.map((e,t)=>e+this.shift[t])}get stopped(){return this.id==="mitral"&&this.step.phase===1||this.id==="aortic"&&[1,2].includes(this.step.phase)}get correction(){return this.compare&&this.step.kind==="review"?0:(.36*this.progress("chord0")+.36*this.progress("chord1")+.28*this.progress("cinch2"))*(1-.69*this.residual("valve"))}residual(e){return this.incident?.key===e?this.incident.source:0}get graft(){return this.progress("bind")*(1-.73*this.residual("seam"))}get lumen(){return .27+.23*this.progress("expand")+.5*this.progress("deploy")-.23*this.residual("mesh")-.12*this.residual("mural")}isolation(e){let t=e===this.incident?.site.side?.18*this.residual("wave"):0;return[0,1,2,3].reduce((i,r)=>i+this.progress(fa(e,r)),0)/4-t}get tractionAmount(){return this.stopped?this.progress("liftP2")*(1-this.correction):0}get canSupport(){return!this.incident&&!this.done&&(this.id==="coronary"&&this.step.phase===2||this.step.kind.startsWith("chord")||this.step.kind.startsWith("stitch"))}get stitchIndex(){return this.index-this.firstStitch}get sewing(){return this.step.kind.startsWith("stitch")&&!this.done}get supportTool(){return this.topic.left}get supportPoint(){return this.id==="coronary"?df:this.id==="mitral"?Sn(.414,.94,-1,this).map((t,i)=>t-this.shift[i]*.64):this.sewing&&this.stitchStage?Fr(this.stitchIndex,0):[-.6,-.02,.8]}tension(e,t,i){this.sewing&&this.stitchStage?(ft(e,this.supportPoint)>1.25&&(this.traction=!1),this.leftPull=this.traction?pe((this.supportPoint[0]-e[0])/.54):0,this.shift=this.shift.map(r=>r*nr(-t*15))):super.tension(e,t),this.sewing&&(this.loads.step(this,t,e,i),this.sheet.step(this.stitchIndex,this.loads,this.shift,t,this.stitchStage))}get paired(){return this.challenge&&this.canSupport&&(this.step.kind.startsWith("pass")||this.step.kind.startsWith("chord")||this.step.kind==="bind"||this.sewing)}get needsLeft(){return(this.sewing&&this.stitchStage>0||this.paired)&&!this.assisted&&!this.traction}nextStage(){return this.traction=!1,this.leftPull=0,this.held=!1,this.fraction=0,this.stitchStage++,this.stitchStage===3?(this.stitchStage=0,this.loads=new ma,this.advance(this.playing)):{transition:!0}}stepTime(e){this.sewing&&this.stitchStage===2&&!this.playing&&(!this.held||this.needsLeft)&&(this.fraction*=nr(-e*4.2),this.fraction<.01&&(this.fraction=0)),this.stopped||(this.cycle=(this.cycle+this.bpm*e*this.speed/60)%1),this.beat=this.stopped?0:lf(this.cycle),this.late=this.stopped?0:lf(this.cycle-.047),this.drift=this.beat-this.late,this.flow=Jh(this)*(1-.58*this.residual("bleed")),this.transport+=e*this.speed*(this.bpm/72)*this.flow,this.stopped||(this.eddy+=e*this.speed*(.13+Math.abs(this.flow)));let t=Math.ceil(e*120);for(let i=0;i<t;i++)this.velocity+=(470*(this.beat-this.recoil)-36*this.velocity)*e/t,this.recoil+=this.velocity*e/t;this.opening+=((this.stopped?.42:1-Xt(this.beat*1.62))-this.opening)*(1-nr(-e*46)),this.stable=this.progress("fix")*(1-this.progress("free"))}pose(e){return qh(e,this.beat,this.anchor,this.stable,this.late)}get path(){let{kind:e,path:t}=this.step;if(this.id==="coronary"&&!this.incident&&!["fix","free"].includes(e))return t.map(i=>this.pose(i));if(e==="anterior"||e==="review")return[Sn(.5,.31,1,this)];if(e==="prolapse")return[Sn(.5,.63,-1,this)];if(e==="liftP2"){let i=Sn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:0,shift:[0,0,0]}),r=Sn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:1,shift:[0,0,0]});return[i,[i[0],(i[1]+r[1])*.5,(i[2]+r[2])*.5],r]}return e==="rim"?[er(1.66,1.03,this)]:this.sewing?id(this):e.startsWith("chord")?[Sn(e==="chord0"?.47:.55,.9,-1,this)]:t}get target(){let e=this.path;return e.length===1?e[0]:mt(e,this.fraction)}press(e,t,i,r=!1){if(this.done||this.held)return{};this.started=!0;let s=ft(e,this.target);return!this.incident&&i==="needle"&&s<.69&&e[2]<this.target[2]-.265?Hn(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):this.needsLeft?{message:this.sewing&&this.stitchStage?"\u5148\u7528\u5DE6\u94B3\u5939\u4F4F L \u5904\u7684\u77ED\u7EBF\u5C3E\uFF0C\u518D\u5408\u62E2\u53F3\u94B3":"\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\uFF0C\u518D\u64CD\u4F5C\u53F3\u624B"}:t!==this.step.side||i!==this.step.tool?this.fail("\u8BF7\u5207\u6362\u5230\u63A8\u8350\u5668\u68B0\uFF0C\u6309 F \u53EF\u5BF9\u51C6\u76EE\u6807"):ft(e,this.target)>(r?.39:.3)?this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u5149\u5708\u5185"):this.step.path.length===1&&!this.step.hold?this.advance():(this.orbitAngle=void 0,this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};if(this.needsLeft)return this.step.tune&&(this.fraction*=nr(-t*3)),{};if(this.sewing)return!this.stitchStage&&e[2]<this.target[2]-.49&&ft(e,this.target)<.86?Hn(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):(rd(this,e),this.fraction>=.995?this.nextStage():{});if(this.step.hold){if(ft(e,this.target)<.48&&(this.fraction=pe(this.fraction+t/this.step.hold)),this.step.tune)return this.fraction>=1?this.up():{}}else{let i=this.path,r=$n(e,i);if(this.step.kind==="wire"){let s=$n(e.slice(0,2),i.map(o=>o.slice(0,2))),a=.64-.31*nr(-(((s.t-.52)/.21)**2));if(s.t>0&&s.t<1&&s.distance>a&&s.distance<a+.4)return Hn(this,"\u5BFC\u4E1D\u504F\u51FA\u7BA1\u8154",e,!0)}if(this.step.kind.startsWith("line")&&r.distance>.24)return r.distance>.43?(this.fit=Math.min(this.fit,.32),this.held=!1,{...this.fail("\u5BFC\u7BA1\u79BB\u5F00\u8868\u9762\uFF0C\u677E\u5F00\u540E\u4ECE\u65AD\u70B9\u91CD\u65B0\u8D34\u9760"),detached:!0}):{};r.distance<.51&&r.t-this.fraction<(i.length>9?.22:.54)&&(this.fraction=Math.max(this.fraction,r.t)),this.fraction>(i.length>9?.88:.62)&&ft(e,i.at(-1))<.13&&(this.fraction=1)}return this.fraction>=.995?this.advance():{}}get tags(){return this.searching?[]:this.incident?[[this.incident.name,this.incident.p,-86,-64]]:this.id==="aortic"?[["\u4E3B\u52A8\u8109\u6839\u90E8",[-1.55,.58,.57],-68,-54],[this.progress("seat")?"\u751F\u7269\u74E3":"\u74E3\u73AF",[1.26,-.41,.78],69,38]]:this.id==="pci"?[["\u8FD1\u7AEF",nn(.19),-63,-52],[this.progress("deploy")?"\u652F\u67B6":"\u6591\u5757",[.25,.39,.56],62,-55],["\u8FDC\u7AEF",nn(.82),49,48]]:this.id==="pvi"?[-1,1].flatMap(e=>[1,-1].map(t=>[(e<0?"\u5DE6":"\u53F3")+(t>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109",[1.05*e,.65*t,.44],e*85,-t*36])):this.id==="coronary"?[["\u5DE6\u524D\u964D\u652F",this.pose(Qn(.57)),123,35],["\u5FC3\u5C16",this.pose(Ur(.057,.12)),94,4],["\u4E3B\u52A8\u8109",this.pose([-.33,1.99,.08]),-103,-20],["\u53F3\u5FC3\u5BA4",this.pose(Ur(.59,-.7)),-93,54]]:this.id==="mitral"?[["\u524D\u53F6 A2",Sn(.5,.32,1,this),98,-49],["\u540E\u53F6 P2",Sn(.5,.42,-1,this),-95,44],["\u74E3\u73AF",[1.68,.34,.48],82,-36]]:this.sewing?[]:[["\u623F\u95F4\u9694",[-1.5,1,.38],-84,-40],["\u7F3A\u635F\u8FB9\u7F18",pn(.8,1.17),85,-54],[this.progress("unroll")>=1?"\u8865\u7247":"\u6298\u53E0\u8865\u7247",this.progress("unroll")>=1?[.02,-.44,.69]:mt(od,this.progress("unroll")),-84,57]]}};var Id=0,$f=1,Ld=2;var ja=1,Dd=2,Gs=3,Hi=0,vn=1,yn=2,Ai=0,Gr=1,jf=2,Qf=3,eu=4,Fd=5;var ur=100,Ud=101,Nd=102,Od=103,Bd=104,kd=200,zd=201,Vd=202,Gd=203,ll=204,cl=205,Hd=206,Wd=207,Xd=208,qd=209,Yd=210,Zd=211,Jd=212,Kd=213,$d=214,fl=0,ul=1,hl=2,Hr=3,dl=4,pl=5,ml=6,gl=7,tu=0,jd=1,Qd=2,oi=0,nu=1,iu=2,ru=3,su=4,au=5,ou=6,lu=7;var cu=300,xr=301,es=302,Xl=303,ql=304,Qa=306,Wr=1e3,vi=1001,xl=1002,Qt=1003,ep=1004;var eo=1005;var qt=1006,Yl=1007;var Ei=1008;var Un=1009,fu=1010,uu=1011,Hs=1012,Zl=1013,Nn=1014,Zn=1015,Ci=1016,Jl=1017,Kl=1018,Ws=1020,hu=35902,du=35899,pu=1021,mu=1022,Tn=1023,yi=1026,_r=1027,$l=1028,jl=1029,ts=1030,Ql=1031;var ec=1033,to=33776,no=33777,io=33778,ro=33779,tc=35840,nc=35841,ic=35842,rc=35843,sc=36196,ac=37492,oc=37496,lc=37488,cc=37489,fc=37490,uc=37491,hc=37808,dc=37809,pc=37810,mc=37811,gc=37812,xc=37813,_c=37814,vc=37815,yc=37816,Mc=37817,Sc=37818,bc=37819,wc=37820,Tc=37821,Ac=36492,Ec=36494,Cc=36495,Rc=36283,Pc=36284,Ic=36285,Lc=36286;var Ea=2300,_l=2301,ol=2302,Vf=2303,Gf=2400,Hf=2401,Wf=2402;var tp=3200;var np=0,ip=1,qi="",Ln="srgb",Xr="srgb-linear",Ca="linear",xt="srgb";var zr=7680;var Xf=519,rp=512,sp=513,ap=514,Dc=515,op=516,lp=517,Fc=518,cp=519,qf=35044;var gu="300 es",ri=2e3,Ra=2001;function eg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fp(){let n=Pa("canvas");return n.style.display="block",n}var ld={},Ns=null;function xu(...n){let e="THREE."+n.shift();Ns?Ns("log",e,...n):console.log(e,...n)}function up(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=up(n);let e="THREE."+n.shift();if(Ns)Ns("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=up(n);let e="THREE."+n.shift();if(Ns)Ns("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ia(...n){let e=n.join(" ");e in ld||(ld[e]=!0,Ye(...n))}function hp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var dp={[fl]:ul,[hl]:ml,[dl]:gl,[Hr]:pl,[ul]:fl,[ml]:hl,[gl]:dl,[pl]:Hr},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mf=Math.PI/180,vl=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function ng(n,e){return(n%e+e)%e}function gf(n,e,t){return(1-t)*n+t*e}function xa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],p=i[r+3],d=s[a+0],h=s[a+1],g=s[a+2],x=s[a+3];if(p!==x||l!==d||c!==h||f!==g){let m=l*d+c*h+f*g+p*x;m<0&&(d=-d,h=-h,g=-g,x=-x,m=-m);let u=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);u=Math.sin(u*_)/y,o=Math.sin(o*_)/y,l=l*u+d*o,c=c*u+h*o,f=f*u+g*o,p=p*u+x*o}else{l=l*u+d*o,c=c*u+h*o,f=f*u+g*o,p=p*u+x*o;let _=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=_,c*=_,f*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],p=s[a],d=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+f*p+l*h-c*d,e[t+1]=l*g+f*d+c*p-o*h,e[t+2]=c*g+f*h+o*d-l*p,e[t+3]=f*g-o*p-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),p=o(s/2),d=l(i/2),h=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*f*p+c*h*g,this._y=c*h*p-d*f*g,this._z=c*f*g+d*h*p,this._w=c*f*p-d*h*g;break;case"YXZ":this._x=d*f*p+c*h*g,this._y=c*h*p-d*f*g,this._z=c*f*g-d*h*p,this._w=c*f*p+d*h*g;break;case"ZXY":this._x=d*f*p-c*h*g,this._y=c*h*p+d*f*g,this._z=c*f*g+d*h*p,this._w=c*f*p-d*h*g;break;case"ZYX":this._x=d*f*p-c*h*g,this._y=c*h*p+d*f*g,this._z=c*f*g-d*h*p,this._w=c*f*p+d*h*g;break;case"YZX":this._x=d*f*p+c*h*g,this._y=c*h*p+d*f*g,this._z=c*f*g-d*h*p,this._w=c*f*p-d*h*g;break;case"XZY":this._x=d*f*p-c*h*g,this._y=c*h*p-d*f*g,this._z=c*f*g+d*h*p,this._w=c*f*p+d*h*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],p=t[10],d=i+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),p=2*(s*i-a*t);return this.x=t+l*c+a*p-o*f,this.y=i+l*f+o*c-s*p,this.z=r+l*p+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xf.copy(this).projectOnVector(e),this.sub(xf)}reflect(e){return this.sub(xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xf=new B,cd=new Mi,nt=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],d=i[2],h=i[5],g=i[8],x=r[0],m=r[3],u=r[6],_=r[1],y=r[4],v=r[7],w=r[2],S=r[5],A=r[8];return s[0]=a*x+o*_+l*w,s[3]=a*m+o*y+l*S,s[6]=a*u+o*v+l*A,s[1]=c*x+f*_+p*w,s[4]=c*m+f*y+p*S,s[7]=c*u+f*v+p*A,s[2]=d*x+h*_+g*w,s[5]=d*m+h*y+g*S,s[8]=d*u+h*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=f*a-o*c,d=o*l-f*s,h=c*s-a*l,g=t*p+i*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=p*x,e[1]=(r*c-f*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_f.makeScale(e,t)),this}rotate(e){return this.premultiply(_f.makeRotation(-e)),this}translate(e,t){return this.premultiply(_f.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_f=new nt,fd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let n={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(r.r=Us(r.r),r.g=Us(r.g),r.b=Us(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qi?Ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ia("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ia("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xr]:{primaries:e,whitePoint:i,transfer:Ca,toXYZ:fd,fromXYZ:ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:fd,fromXYZ:ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var dt=ig();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ss,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ss===void 0&&(Ss=Pa("canvas")),Ss.width=e.width,Ss.height=e.height;let r=Ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ss}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Gi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rg=0,Os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vf(r[a].image)):s.push(vf(r[a]))}else s=vf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function vf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var sg=0,yf=new B,mn=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=vi,r=vi,s=qt,a=Ei,o=Tn,l=Un,c=n.DEFAULT_ANISOTROPY,f=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Xs(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wr:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wr:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=cu;mn.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],f=l[4],p=l[8],d=l[1],h=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(h+1)/2,w=(u+1)/2,S=(f+d)/4,A=(p+x)/4,M=(g+m)/4;return y>v&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=S/i,s=A/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=S/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=A/s,r=M/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(p-x)/_,this.z=(d-f)/_,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},s=new mn(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ml{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},La=class extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var St=class n{constructor(e,t,i,r,s,a,o,l,c,f,p,d,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,p,d,h,g,x,m)}set(e,t,i,r,s,a,o,l,c,f,p,d,h,g,x,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=d,u[3]=h,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,r=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=a*f,h=a*p,g=o*f,x=o*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=h+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,h=l*p,g=c*f,x=c*p;t[0]=d+x*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=h*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,h=l*p,g=c*f,x=c*p;t[0]=d-x*o,t[4]=-a*p,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*f,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,h=a*p,g=o*f,x=o*p;t[0]=l*f,t[4]=g*c-h,t[8]=d*c+x,t[1]=l*p,t[5]=x*c+d,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=x-d*p,t[8]=g*p+h,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*p+g,t[10]=d-x*p}else if(e.order==="XZY"){let d=a*l,h=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=d*p+x,t[5]=a*f,t[9]=h*p-g,t[2]=g*p-h,t[6]=o*f,t[10]=x*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,og)}lookAt(e,t,i){let r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),rr.crossVectors(i,Pn),rr.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),rr.crossVectors(i,Pn)),rr.normalize(),Oo.crossVectors(Pn,rr),r[0]=rr.x,r[4]=Oo.x,r[8]=Pn.x,r[1]=rr.y,r[5]=Oo.y,r[9]=Pn.y,r[2]=rr.z,r[6]=Oo.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],d=i[9],h=i[13],g=i[2],x=i[6],m=i[10],u=i[14],_=i[3],y=i[7],v=i[11],w=i[15],S=r[0],A=r[4],M=r[8],T=r[12],F=r[1],C=r[5],U=r[9],R=r[13],P=r[2],D=r[6],N=r[10],k=r[14],H=r[3],q=r[7],j=r[11],ae=r[15];return s[0]=a*S+o*F+l*P+c*H,s[4]=a*A+o*C+l*D+c*q,s[8]=a*M+o*U+l*N+c*j,s[12]=a*T+o*R+l*k+c*ae,s[1]=f*S+p*F+d*P+h*H,s[5]=f*A+p*C+d*D+h*q,s[9]=f*M+p*U+d*N+h*j,s[13]=f*T+p*R+d*k+h*ae,s[2]=g*S+x*F+m*P+u*H,s[6]=g*A+x*C+m*D+u*q,s[10]=g*M+x*U+m*N+u*j,s[14]=g*T+x*R+m*k+u*ae,s[3]=_*S+y*F+v*P+w*H,s[7]=_*A+y*C+v*D+w*q,s[11]=_*M+y*U+v*N+w*j,s[15]=_*T+y*R+v*k+w*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],p=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],u=e[15],_=l*h-c*d,y=o*h-c*p,v=o*d-l*p,w=a*h-c*f,S=a*d-l*f,A=a*p-o*f;return t*(x*_-m*y+u*v)-i*(g*_-m*w+u*S)+r*(g*y-x*w+u*A)-s*(g*v-x*S+m*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],p=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],u=e[15],_=t*o-i*a,y=t*l-r*a,v=t*c-s*a,w=i*l-r*o,S=i*c-s*o,A=r*c-s*l,M=f*x-p*g,T=f*m-d*g,F=f*u-h*g,C=p*m-d*x,U=p*u-h*x,R=d*u-h*m,P=_*R-y*U+v*C+w*F-S*T+A*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=(o*R-l*U+c*C)*D,e[1]=(r*U-i*R-s*C)*D,e[2]=(x*A-m*S+u*w)*D,e[3]=(d*S-p*A-h*w)*D,e[4]=(l*F-a*R-c*T)*D,e[5]=(t*R-r*F+s*T)*D,e[6]=(m*v-g*A-u*y)*D,e[7]=(f*A-d*v+h*y)*D,e[8]=(a*U-o*F+c*M)*D,e[9]=(i*F-t*U-s*M)*D,e[10]=(g*S-x*v+u*_)*D,e[11]=(p*v-f*S-h*_)*D,e[12]=(o*T-a*C-l*M)*D,e[13]=(t*C-i*T+r*M)*D,e[14]=(x*y-g*w-m*_)*D,e[15]=(f*w-p*y+d*_)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,p=o+o,d=s*c,h=s*f,g=s*p,x=a*f,m=a*p,u=o*p,_=l*c,y=l*f,v=l*p,w=i.x,S=i.y,A=i.z;return r[0]=(1-(x+u))*w,r[1]=(h+v)*w,r[2]=(g-y)*w,r[3]=0,r[4]=(h-v)*S,r[5]=(1-(d+u))*S,r[6]=(m+_)*S,r[7]=0,r[8]=(g+y)*A,r[9]=(m-_)*A,r[10]=(1-(d+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinant();if(s===0)return i.set(1,1,1),t.identity(),this;let a=bs.set(r[0],r[1],r[2]).length(),o=bs.set(r[4],r[5],r[6]).length(),l=bs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ti.copy(this);let c=1/a,f=1/o,p=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=f,ti.elements[5]*=f,ti.elements[6]*=f,ti.elements[8]*=p,ti.elements[9]*=p,ti.elements[10]*=p,t.setFromRotationMatrix(ti),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=ri,l=!1){let c=this.elements,f=2*s/(t-e),p=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===ri)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ra)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ri,l=!1){let c=this.elements,f=2/(t-e),p=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===ri)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ra)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},bs=new B,ti=new St,ag=new B(0,0,0),og=new B(1,1,1),rr=new B,Oo=new B,Pn=new B,hd=new St,dd=new Mi,Si=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],p=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dd.setFromEuler(this),this.setFromQuaternion(dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lg=0,pd=new B,ws=new Mi,Oi=new St,Bo=new B,_a=new B,cg=new B,fg=new Mi,md=new B(1,0,0),gd=new B(0,1,0),xd=new B(0,0,1),_d={type:"added"},ug={type:"removed"},Ts={type:"childadded",child:null},Mf={type:"childremoved",child:null},en=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Si,i=new Mi,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new nt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(_a,Bo,this.up):Oi.lookAt(Bo,_a,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),ws.setFromRotationMatrix(Oi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ug),Mf.child=e,this.dispatchEvent(Mf),Mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};en.DEFAULT_UP=new B(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Sf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=ng(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Sf(a,s,e+1/3),this.g=Sf(a,s,e),this.b=Sf(a,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ln){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return dt.workingToColorSpace(ln.copy(this),e),Math.round(ct(ln.r*255,0,255))*65536+Math.round(ct(ln.g*255,0,255))*256+Math.round(ct(ln.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(ln.copy(this),t);let i=ln.r,r=ln.g,s=ln.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ln){dt.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,r=ln.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+t,sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(sr),e.getHSL(ko);let i=gf(sr.h,ko.h,t),r=gf(sr.s,ko.s,t),s=gf(sr.l,ko.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ht;ht.NAMES=pp;var qr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new B,Bi=new B,bf=new B,ki=new B,As=new B,Es=new B,vd=new B,wf=new B,Tf=new B,Af=new B,Ef=new Rt,Cf=new Rt,Rf=new Rt,fr=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ni.subVectors(e,t),r.cross(ni);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ni.subVectors(r,t),Bi.subVectors(i,t),bf.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Bi),l=ni.dot(bf),c=Bi.dot(Bi),f=Bi.dot(bf),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,h=(c*l-o*f)*d,g=(a*f-o*l)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ef.setScalar(0),Cf.setScalar(0),Rf.setScalar(0),Ef.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,i),Rf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ef,s.x),a.addScaledVector(Cf,s.y),a.addScaledVector(Rf,s.z),a}static isFrontFacing(e,t,i,r){return ni.subVectors(i,t),Bi.subVectors(e,t),ni.cross(Bi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ni.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;As.subVectors(r,i),Es.subVectors(s,i),wf.subVectors(e,i);let l=As.dot(wf),c=Es.dot(wf);if(l<=0&&c<=0)return t.copy(i);Tf.subVectors(e,r);let f=As.dot(Tf),p=Es.dot(Tf);if(f>=0&&p<=f)return t.copy(r);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(As,a);Af.subVectors(e,s);let h=As.dot(Af),g=Es.dot(Af);if(g>=0&&h<=g)return t.copy(s);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Es,o);let m=f*g-h*p;if(m<=0&&p-f>=0&&h-g>=0)return vd.subVectors(s,r),o=(p-f)/(p-f+(h-g)),t.copy(r).addScaledVector(vd,o);let u=1/(m+x+d);return a=x*u,o=d*u,t.copy(i).addScaledVector(As,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(s,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),Vo.subVectors(this.max,va),Cs.subVectors(e.a,va),Rs.subVectors(e.b,va),Ps.subVectors(e.c,va),ar.subVectors(Rs,Cs),or.subVectors(Ps,Rs),Nr.subVectors(Cs,Ps);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Nr.z,Nr.y,ar.z,0,-ar.x,or.z,0,-or.x,Nr.z,0,-Nr.x,-ar.y,ar.x,0,-or.y,or.x,0,-Nr.y,Nr.x,0];return!Pf(t,Cs,Rs,Ps,Vo)||(t=[1,0,0,0,1,0,0,0,1],!Pf(t,Cs,Rs,Ps,Vo))?!1:(Go.crossVectors(ar,or),t=[Go.x,Go.y,Go.z],Pf(t,Cs,Rs,Ps,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new B,new B,new B,new B,new B,new B,new B,new B],ii=new B,zo=new bi,Cs=new B,Rs=new B,Ps=new B,ar=new B,or=new B,Nr=new B,va=new B,Vo=new B,Go=new B,Or=new B;function Pf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Or.fromArray(n,s);let o=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=e.dot(Or),c=t.dot(Or),f=i.dot(Or);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Vt=new B,Ho=new be,dg=0,wn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qf,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xa(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xa(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xa(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qf&&(e.usage=this.usage),e}};var Fa=class extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ua=class extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var At=class extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}},pg=new bi,ya=new B,If=new B,hr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):pg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(If.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(If)),this.expandByPoint(ya.copy(e.center).sub(If))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mg=0,qn=new St,Lf=new en,Is=new B,In=new bi,Ma=new bi,jt=new B,xn=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eg(e)?Ua:Fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return Lf.lookAt(e),Lf.updateMatrix(),this.applyMatrix4(Lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(In.min,Ma.min),In.expandByPoint(jt),jt.addVectors(In.max,Ma.max),In.expandByPoint(jt)):(In.expandByPoint(Ma.min),In.expandByPoint(Ma.max))}In.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)jt.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(e,c),jt.add(Is)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<i.count;M++)o[M]=new B,l[M]=new B;let c=new B,f=new B,p=new B,d=new be,h=new be,g=new be,x=new B,m=new B;function u(M,T,F){c.fromBufferAttribute(i,M),f.fromBufferAttribute(i,T),p.fromBufferAttribute(i,F),d.fromBufferAttribute(s,M),h.fromBufferAttribute(s,T),g.fromBufferAttribute(s,F),f.sub(c),p.sub(c),h.sub(d),g.sub(d);let C=1/(h.x*g.y-g.x*h.y);isFinite(C)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(p,-h.y).multiplyScalar(C),m.copy(p).multiplyScalar(h.x).addScaledVector(f,-g.x).multiplyScalar(C),o[M].add(x),o[T].add(x),o[F].add(x),l[M].add(m),l[T].add(m),l[F].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let M=0,T=_.length;M<T;++M){let F=_[M],C=F.start,U=F.count;for(let R=C,P=C+U;R<P;R+=3)u(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new B,v=new B,w=new B,S=new B;function A(M){w.fromBufferAttribute(r,M),S.copy(w);let T=o[M];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(S,T);let C=v.dot(l[M])<0?-1:1;a.setXYZW(M,y.x,y.y,y.z,C)}for(let M=0,T=_.length;M<T;++M){let F=_[M],C=F.start,U=F.count;for(let R=C,P=C+U;R<P;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,f=new B,p=new B;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,s),p.subVectors(r,s),f.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,s),p.subVectors(r,s),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f),h=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*f;for(let u=0;u<f;u++)d[g++]=c[h++]}return new wn(d,f,p)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,p=c.length;f<p;f++){let d=c[f],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],p=s[c];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gg=0,Yr=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Gr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vi=new B,Df=new B,Wo=new B,lr=new B,Ff=new B,Xo=new B,Uf=new B,bl=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Df.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),lr.copy(this.origin).sub(Df);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=lr.dot(this.direction),l=-lr.dot(Wo),c=lr.lengthSq(),f=Math.abs(1-a*a),p,d,h,g;if(f>0)if(p=a*l-o,d=a*o-l,g=s*f,p>=0)if(d>=-g)if(d<=g){let x=1/f;p*=x,d*=x,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=s,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d=-s,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-a*s+o)),d=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(p=Math.max(0,-(a*s+o)),d=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+c);else d=a>0?-s:s,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Df).addScaledVector(Wo,d),h}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let i=Vi.dot(this.direction),r=Vi.dot(Vi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,r,s){Ff.subVectors(t,e),Xo.subVectors(i,e),Uf.crossVectors(Ff,Xo);let a=this.direction.dot(Uf),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;lr.subVectors(this.origin,e);let l=o*this.direction.dot(Xo.crossVectors(lr,Xo));if(l<0)return null;let c=o*this.direction.dot(Ff.cross(lr));if(c<0||l+c>a)return null;let f=-o*lr.dot(Uf);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends Yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new St,Br=new bl,qo=new hr,Md=new B,Yo=new B,Zo=new B,Jo=new B,Nf=new B,Ko=new B,Sd=new B,$o=new B,_t=class extends en{constructor(e=new xn,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],p=s[l];f!==0&&(Nf.fromBufferAttribute(p,e),a?Ko.addScaledVector(Nf,f):Ko.addScaledVector(Nf.sub(t),f))}t.add(Ko)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(qo.containsPoint(Br.origin)===!1&&(Br.intersectSphere(qo,Md)===null||Br.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(yd.copy(s).invert(),Br.copy(e.ray).applyMatrix4(yd),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=a[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,w=y;v<w;v+=3){let S=o.getX(v),A=o.getX(v+1),M=o.getX(v+2);r=jo(this,u,e,i,c,f,p,S,A,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=g,u=x;m<u;m+=3){let _=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);r=jo(this,a,e,i,c,f,p,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],u=a[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,w=y;v<w;v+=3){let S=v,A=v+1,M=v+2;r=jo(this,u,e,i,c,f,p,S,A,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,u=x;m<u;m+=3){let _=m,y=m+1,v=m+2;r=jo(this,a,e,i,c,f,p,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function xg(n,e,t,i,r,s,a,o){let l;if(e.side===vn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Hi,o),l===null)return null;$o.copy(o),$o.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:n}}function jo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Yo),n.getVertexPosition(l,Zo),n.getVertexPosition(c,Jo);let f=xg(n,e,t,i,Yo,Zo,Jo,Sd);if(f){let p=new B;fr.getBarycoord(Sd,Yo,Zo,Jo,p),r&&(f.uv=fr.getInterpolatedAttribute(r,o,l,c,p,new be)),s&&(f.uv1=fr.getInterpolatedAttribute(s,o,l,c,p,new be)),a&&(f.normal=fr.getInterpolatedAttribute(a,o,l,c,p,new B),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};fr.getNormal(Yo,Zo,Jo,d.normal),f.face=d,f.barycoord=p}return f}var Zr=class extends mn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Qt,f=Qt,p,d){super(null,a,o,l,c,f,r,s,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Na=class extends wn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new St,bd=new St,Qo=[],wd=new bi,_g=new St,Sa=new _t,ba=new hr,Xi=class extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Na(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),wd.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ls),ba.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),bd.multiplyMatrices(i,Ls),Sa.matrixWorld=bd,Sa.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=s,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(r*this.count),r,this.count,$l,Zn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Of=new B,vg=new B,yg=new nt,_i=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Of.subVectors(i,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Of),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yg.getNormalMatrix(e),r=this.coplanarPoint(Of).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new hr,Mg=new be(.5,.5),el=new B,Oa=class{constructor(e=new _i,t=new _i,i=new _i,r=new _i,s=new _i,a=new _i){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],p=s[5],d=s[6],h=s[7],g=s[8],x=s[9],m=s[10],u=s[11],_=s[12],y=s[13],v=s[14],w=s[15];if(r[0].setComponents(c-a,h-f,u-g,w-_).normalize(),r[1].setComponents(c+a,h+f,u+g,w+_).normalize(),r[2].setComponents(c+o,h+p,u+x,w+y).normalize(),r[3].setComponents(c-o,h-p,u-x,w-y).normalize(),i)r[4].setComponents(l,d,m,v).normalize(),r[5].setComponents(c-l,h-d,u-m,w-v).normalize();else if(r[4].setComponents(c-l,h-d,u-m,w-v).normalize(),t===ri)r[5].setComponents(c+l,h+d,u+m,w+v).normalize();else if(t===Ra)r[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=Mg.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(el.x=r.normal.x>0?e.max.x:e.min.x,el.y=r.normal.y>0?e.max.y:e.min.y,el.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ba=class extends mn{constructor(e=[],t=xr,i,r,s,a,o,l,c,f){super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends mn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class extends mn{constructor(e,t,i=Nn,r,s,a,o=Qt,l=Qt,c,f=yi,p=1){if(f!==yi&&f!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wl=class extends wi{constructor(e,t=Nn,i=xr,r,s,a=Qt,o=Qt,l,c=yi){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class n extends xn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],p=[],d=0,h=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(p,2));function g(x,m,u,_,y,v,w,S,A,M,T){let F=v/A,C=w/M,U=v/2,R=w/2,P=S/2,D=A+1,N=M+1,k=0,H=0,q=new B;for(let j=0;j<N;j++){let ae=j*C-R;for(let fe=0;fe<D;fe++){let ge=fe*F-U;q[x]=ge*_,q[m]=ae*y,q[u]=P,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[u]=S>0?1:-1,f.push(q.x,q.y,q.z),p.push(fe/A),p.push(1-j/M),k+=1}}for(let j=0;j<M;j++)for(let ae=0;ae<A;ae++){let fe=d+ae+D*j,ge=d+ae+D*(j+1),Xe=d+(ae+1)+D*(j+1),He=d+(ae+1)+D*j;l.push(fe,ge,He),l.push(ge,Xe,He),H+=6}o.addGroup(h,H,T),h+=H,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jr=class n extends xn{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],p=[],d=[],h=[],g=0,x=[],m=i/2,u=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(h,2));function _(){let v=new B,w=new B,S=0,A=(t-e)/i;for(let M=0;M<=s;M++){let T=[],F=M/s,C=F*(t-e)+e;for(let U=0;U<=r;U++){let R=U/r,P=R*l+o,D=Math.sin(P),N=Math.cos(P);w.x=C*D,w.y=-F*i+m,w.z=C*N,p.push(w.x,w.y,w.z),v.set(D,A,N).normalize(),d.push(v.x,v.y,v.z),h.push(R,1-F),T.push(g++)}x.push(T)}for(let M=0;M<r;M++)for(let T=0;T<s;T++){let F=x[T][M],C=x[T+1][M],U=x[T+1][M+1],R=x[T][M+1];(e>0||T!==0)&&(f.push(F,C,R),S+=3),(t>0||T!==s-1)&&(f.push(C,U,R),S+=3)}c.addGroup(u,S,0),u+=S}function y(v){let w=g,S=new be,A=new B,M=0,T=v===!0?e:t,F=v===!0?1:-1;for(let U=1;U<=r;U++)p.push(0,m*F,0),d.push(0,F,0),h.push(.5,.5),g++;let C=g;for(let U=0;U<=r;U++){let P=U/r*l+o,D=Math.cos(P),N=Math.sin(P);A.x=T*N,A.y=m*F,A.z=T*D,p.push(A.x,A.y,A.z),d.push(0,F,0),S.x=D*.5+.5,S.y=N*.5*F+.5,h.push(S.x,S.y),g++}for(let U=0;U<r;U++){let R=w+U,P=C+U;v===!0?f.push(P,P+1,R):f.push(P+1,P,R),M+=3}c.addGroup(u,M,v===!0?1:2),u+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let f=i[r],d=i[r+1]-f,h=(a-f)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new be:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,r=[],s=[],a=[],o=new B,l=new St;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new B)}s[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),p=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=c&&(c=f,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ct(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ct(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ks=class extends Dn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*p+this.aX,c=d*p+h*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tl=class extends ks{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,f,p){let d=(a-s)/c-(o-s)/(c+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+p)+(l-o)/p;d*=f,h*=f,r(a,o,d,h)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var tl=new B,Bf=new _u,kf=new _u,zf=new _u,dr=class extends Dn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,f;this.closed||o>0?c=r[(o-1)%s]:(tl.subVectors(r[0],r[1]).add(r[0]),c=tl);let p=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(tl.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=tl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),h),x=Math.pow(p.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(f),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Bf.initNonuniformCatmullRom(c.x,p.x,d.x,f.x,g,x,m),kf.initNonuniformCatmullRom(c.y,p.y,d.y,f.y,g,x,m),zf.initNonuniformCatmullRom(c.z,p.z,d.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(c.x,p.x,d.x,f.x,this.tension),kf.initCatmullRom(c.y,p.y,d.y,f.y,this.tension),zf.initCatmullRom(c.z,p.z,d.z,f.z,this.tension));return i.set(Bf.calc(l),kf.calc(l),zf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Td(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function Sg(n,e){let t=1-n;return t*t*e}function bg(n,e){return 2*(1-n)*n*e}function wg(n,e){return n*n*e}function Ta(n,e,t,i){return Sg(n,e)+bg(n,t)+wg(n,i)}function Tg(n,e){let t=1-n;return t*t*t*e}function Ag(n,e){let t=1-n;return 3*t*t*n*e}function Eg(n,e){return 3*(1-n)*n*n*e}function Cg(n,e){return n*n*n*e}function Aa(n,e,t,i,r){return Tg(n,e)+Ag(n,t)+Eg(n,i)+Cg(n,r)}var Va=class extends Dn{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Aa(e,r.x,s.x,a.x,o.x),Aa(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends Dn{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Aa(e,r.x,s.x,a.x,o.x),Aa(e,r.y,s.y,a.y,o.y),Aa(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Dn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Dn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Dn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ta(e,r.x,s.x,a.x),Ta(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Dn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ta(e,r.x,s.x,a.x),Ta(e,r.y,s.y,a.y),Ta(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],f=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return i.set(Td(o,l.x,c.x,f.x,p.x),Td(o,l.y,c.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:dr,CubicBezierCurve:Va,CubicBezierCurve3:Al,EllipseCurve:ks,LineCurve:Ga,LineCurve3:El,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Wa,SplineCurve:Xa}),Rl=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Cl[r.type]().fromJSON(r))}return this}},Kr=class extends Rl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ga(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Ha(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Va(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new ks(e,t,i,r,s,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zs=class extends Kr{constructor(e){super(e),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Kr().fromJSON(r))}return this}};function Rg(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=mp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Fg(n,e,s,t)),n.length>80*t){o=n[0],l=n[1];let f=o,p=l;for(let d=t;d<r;d+=t){let h=n[d],g=n[d+1];h<o&&(o=h),g<l&&(l=g),h>f&&(f=h),g>p&&(p=g)}c=Math.max(f-o,p-l),c=c!==0?32767/c:0}return qa(s,a,t,o,l,c,0),a}function mp(n,e,t,i,r){let s;if(r===Xg(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=Ad(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Ad(a/i|0,n[a],n[a+1],s);return s&&Vs(s,s.next)&&(Za(s),s=s.next),s}function $r(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vs(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Za(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&kg(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Ig(n,i,r,s):Pg(n)){e.push(l.i,n.i,c.i),Za(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Lg($r(n),e),qa(n,e,t,i,r,s,2)):a===2&&Dg(n,e,t,i,r,s):qa($r(n),e,t,i,r,s,1);break}}}function Pg(n){let e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(r,s,a),p=Math.min(o,l,c),d=Math.max(r,s,a),h=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=d&&g.y>=p&&g.y<=h&&wa(r,o,s,l,a,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ig(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Dt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,f=r.y,p=s.y,d=a.y,h=Math.min(o,l,c),g=Math.min(f,p,d),x=Math.max(o,l,c),m=Math.max(f,p,d),u=Yf(h,g,e,t,i),_=Yf(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=u&&v&&v.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&wa(o,f,l,p,c,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&wa(o,f,l,p,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=u;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&wa(o,f,l,p,c,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&wa(o,f,l,p,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lg(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Vs(i,r)&&xp(i,t,t.next,r)&&Ya(i,r)&&Ya(r,i)&&(e.push(i.i,t.i,r.i),Za(t),Za(t.next),t=n=r),t=t.next}while(t!==n);return $r(t)}function Dg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gg(a,o)){let l=_p(a,o);a=$r(a,a.next),l=$r(l,l.next),qa(a,e,t,i,r,s,0),qa(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Fg(n,e,t,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=mp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Vg(c))}r.sort(Ug);for(let s=0;s<r.length;s++)t=Ng(r[s],t);return t}function Ug(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Ng(n,e){let t=Og(n,e);if(!t)return e;let i=_p(t,n);return $r(i,i.next),$r(t,t.next)}function Og(n,e){let t=e,i=n.x,r=n.y,s=-1/0,a;if(Vs(n,t))return t;do{if(Vs(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>s&&(s=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&gp(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let p=Math.abs(r-t.y)/(i-t.x);Ya(t,n)&&(p<f||p===f&&(t.x>a.x||t.x===a.x&&Bg(a,t)))&&(a=t,f=p)}t=t.next}while(t!==o);return a}function Bg(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function kg(n,e,t,i){let r=n;do r.z===0&&(r.z=Yf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,zg(r)}function zg(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function Yf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Vg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function gp(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function wa(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&gp(n,e,t,i,r,s,a,o)}function Gg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Hg(n,e)&&(Ya(n,e)&&Ya(e,n)&&Wg(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||Vs(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vs(n,e){return n.x===e.x&&n.y===e.y}function xp(n,e,t,i){let r=il(Dt(n,e,t)),s=il(Dt(n,e,i)),a=il(Dt(t,i,n)),o=il(Dt(t,i,e));return!!(r!==s&&a!==o||r===0&&nl(n,t,e)||s===0&&nl(n,i,e)||a===0&&nl(t,n,i)||o===0&&nl(t,e,i))}function nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function il(n){return n>0?1:n<0?-1:0}function Hg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&xp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ya(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function Wg(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _p(n,e){let t=Zf(n.i,n.x,n.y),i=Zf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Ad(n,e,t,i){let r=Zf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xg(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Jf=class{static triangulate(e,t,i=2){return Rg(e,t,i)}},Vr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Ed(e),Cd(i,e);let a=e.length;t.forEach(Ed);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Cd(i,t[l]);let o=Jf.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Ed(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ja=class n extends xn{constructor(e=new zs([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new At(r,3)),this.setAttribute("uv",new At(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:qg,y,v=!1,w,S,A,M;if(u){y=u.getSpacedPoints(f),v=!0,d=!1;let ie=u.isCatmullRomCurve3?u.closed:!1;w=u.computeFrenetFrames(f,ie),S=new B,A=new B,M=new B}d||(m=0,h=0,g=0,x=0);let T=o.extractPoints(c),F=T.shape,C=T.holes;if(!Vr.isClockWise(F)){F=F.reverse();for(let ie=0,le=C.length;ie<le;ie++){let re=C[ie];Vr.isClockWise(re)&&(C[ie]=re.reverse())}}function R(ie){let re=10000000000000001e-36,ue=ie[0];for(let L=1;L<=ie.length;L++){let Ne=L%ie.length,ce=ie[Ne],Pe=ce.x-ue.x,me=ce.y-ue.y,I=Pe*Pe+me*me,b=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(ue.x),Math.abs(ue.y)),z=re*b*b;if(I<=z){ie.splice(Ne,1),L--;continue}ue=ce}}R(F),C.forEach(R);let P=C.length,D=F;for(let ie=0;ie<P;ie++){let le=C[ie];F=F.concat(le)}function N(ie,le,re){return le||qe("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(le,re)}let k=F.length;function H(ie,le,re){let ue,L,Ne,ce=ie.x-le.x,Pe=ie.y-le.y,me=re.x-ie.x,I=re.y-ie.y,b=ce*ce+Pe*Pe,z=ce*I-Pe*me;if(Math.abs(z)>Number.EPSILON){let Y=Math.sqrt(b),te=Math.sqrt(me*me+I*I),K=le.x-Pe/Y,Ie=le.y+ce/Y,xe=re.x-I/te,Be=re.y+me/te,ye=((xe-K)*I-(Be-Ie)*me)/(ce*I-Pe*me);ue=K+ce*ye-ie.x,L=Ie+Pe*ye-ie.y;let se=ue*ue+L*L;if(se<=2)return new be(ue,L);Ne=Math.sqrt(se/2)}else{let Y=!1;ce>Number.EPSILON?me>Number.EPSILON&&(Y=!0):ce<-Number.EPSILON?me<-Number.EPSILON&&(Y=!0):Math.sign(Pe)===Math.sign(I)&&(Y=!0),Y?(ue=-Pe,L=ce,Ne=Math.sqrt(b)):(ue=ce,L=Pe,Ne=Math.sqrt(b/2))}return new be(ue/Ne,L/Ne)}let q=[];for(let ie=0,le=D.length,re=le-1,ue=ie+1;ie<le;ie++,re++,ue++)re===le&&(re=0),ue===le&&(ue=0),q[ie]=H(D[ie],D[re],D[ue]);let j=[],ae,fe=q.concat();for(let ie=0,le=P;ie<le;ie++){let re=C[ie];ae=[];for(let ue=0,L=re.length,Ne=L-1,ce=ue+1;ue<L;ue++,Ne++,ce++)Ne===L&&(Ne=0),ce===L&&(ce=0),ae[ue]=H(re[ue],re[Ne],re[ce]);j.push(ae),fe=fe.concat(ae)}let ge;if(m===0)ge=Vr.triangulateShape(D,C);else{let ie=[],le=[];for(let re=0;re<m;re++){let ue=re/m,L=h*Math.cos(ue*Math.PI/2),Ne=g*Math.sin(ue*Math.PI/2)+x;for(let ce=0,Pe=D.length;ce<Pe;ce++){let me=N(D[ce],q[ce],Ne);Ce(me.x,me.y,-L),ue===0&&ie.push(me)}for(let ce=0,Pe=P;ce<Pe;ce++){let me=C[ce];ae=j[ce];let I=[];for(let b=0,z=me.length;b<z;b++){let Y=N(me[b],ae[b],Ne);Ce(Y.x,Y.y,-L),ue===0&&I.push(Y)}ue===0&&le.push(I)}}ge=Vr.triangulateShape(ie,le)}let Xe=ge.length,He=g+x;for(let ie=0;ie<k;ie++){let le=d?N(F[ie],fe[ie],He):F[ie];v?(A.copy(w.normals[0]).multiplyScalar(le.x),S.copy(w.binormals[0]).multiplyScalar(le.y),M.copy(y[0]).add(A).add(S),Ce(M.x,M.y,M.z)):Ce(le.x,le.y,0)}for(let ie=1;ie<=f;ie++)for(let le=0;le<k;le++){let re=d?N(F[le],fe[le],He):F[le];v?(A.copy(w.normals[ie]).multiplyScalar(re.x),S.copy(w.binormals[ie]).multiplyScalar(re.y),M.copy(y[ie]).add(A).add(S),Ce(M.x,M.y,M.z)):Ce(re.x,re.y,p/f*ie)}for(let ie=m-1;ie>=0;ie--){let le=ie/m,re=h*Math.cos(le*Math.PI/2),ue=g*Math.sin(le*Math.PI/2)+x;for(let L=0,Ne=D.length;L<Ne;L++){let ce=N(D[L],q[L],ue);Ce(ce.x,ce.y,p+re)}for(let L=0,Ne=C.length;L<Ne;L++){let ce=C[L];ae=j[L];for(let Pe=0,me=ce.length;Pe<me;Pe++){let I=N(ce[Pe],ae[Pe],ue);v?Ce(I.x,I.y+y[f-1].y,y[f-1].x+re):Ce(I.x,I.y,p+re)}}}J(),ne();function J(){let ie=r.length/3;if(d){let le=0,re=k*le;for(let ue=0;ue<Xe;ue++){let L=ge[ue];we(L[2]+re,L[1]+re,L[0]+re)}le=f+m*2,re=k*le;for(let ue=0;ue<Xe;ue++){let L=ge[ue];we(L[0]+re,L[1]+re,L[2]+re)}}else{for(let le=0;le<Xe;le++){let re=ge[le];we(re[2],re[1],re[0])}for(let le=0;le<Xe;le++){let re=ge[le];we(re[0]+k*f,re[1]+k*f,re[2]+k*f)}}i.addGroup(ie,r.length/3-ie,0)}function ne(){let ie=r.length/3,le=0;oe(D,le),le+=D.length;for(let re=0,ue=C.length;re<ue;re++){let L=C[re];oe(L,le),le+=L.length}i.addGroup(ie,r.length/3-ie,1)}function oe(ie,le){let re=ie.length;for(;--re>=0;){let ue=re,L=re-1;L<0&&(L=ie.length-1);for(let Ne=0,ce=f+m*2;Ne<ce;Ne++){let Pe=k*Ne,me=k*(Ne+1),I=le+ue+Pe,b=le+L+Pe,z=le+L+me,Y=le+ue+me;he(I,b,z,Y)}}}function Ce(ie,le,re){l.push(ie),l.push(le),l.push(re)}function we(ie,le,re){rt(ie),rt(le),rt(re);let ue=r.length/3,L=_.generateTopUV(i,r,ue-3,ue-2,ue-1);ze(L[0]),ze(L[1]),ze(L[2])}function he(ie,le,re,ue){rt(ie),rt(le),rt(ue),rt(le),rt(re),rt(ue);let L=r.length/3,Ne=_.generateSideWallUV(i,r,L-6,L-3,L-2,L-1);ze(Ne[0]),ze(Ne[1]),ze(Ne[3]),ze(Ne[1]),ze(Ne[2]),ze(Ne[3])}function rt(ie){r.push(l[ie*3+0]),r.push(l[ie*3+1]),r.push(l[ie*3+2])}function ze(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Yg(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Cl[r.type]().fromJSON(r)),new n(i,e.options)}},qg={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],f=e[r*3+1];return[new be(s,a),new be(o,l),new be(c,f)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],p=e[i*3+2],d=e[r*3],h=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],u=e[s*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-p),new be(d,1-g),new be(x,1-u)]:[new be(o,1-l),new be(f,1-p),new be(h,1-g),new be(m,1-u)]}};function Yg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var si=class n extends xn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,p=e/o,d=t/l,h=[],g=[],x=[],m=[];for(let u=0;u<f;u++){let _=u*d-a;for(let y=0;y<c;y++){let v=y*p-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){let y=_+c*u,v=_+c*(u+1),w=_+1+c*(u+1),S=_+1+c*u;h.push(y,v,S),h.push(v,w,S)}this.setIndex(h),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var _n=class n extends xn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],p=new B,d=new B,h=[],g=[],x=[],m=[];for(let u=0;u<=i;u++){let _=[],y=u/i,v=0;u===0&&a===0?v=.5/t:u===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let S=w/t;p.x=-e*Math.cos(r+S*s)*Math.sin(a+y*o),p.y=e*Math.cos(a+y*o),p.z=e*Math.sin(r+S*s)*Math.sin(a+y*o),g.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),m.push(S+v,1-y),_.push(c++)}f.push(_)}for(let u=0;u<i;u++)for(let _=0;_<t;_++){let y=f[u][_+1],v=f[u][_],w=f[u+1][_],S=f[u+1][_+1];(u!==0||a>0)&&h.push(y,v,S),(u!==i-1||l<Math.PI)&&h.push(v,w,S)}this.setIndex(h),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ai=class n extends xn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],f=[],p=[],d=new B,h=new B,g=new B;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let u=0;u<=r;u++){let _=u/r*s;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(h,d).normalize(),f.push(g.x,g.y,g.z),p.push(u/r),p.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){let u=(r+1)*x+m-1,_=(r+1)*(x-1)+m-1,y=(r+1)*(x-1)+m,v=(r+1)*x+m;l.push(u,_,v),l.push(_,y,v)}this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jr=class n extends xn{constructor(e=new Wa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new be,f=new B,p=[],d=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(h,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),u()}function m(y){f=e.getPointAt(y/t,f);let v=a.normals[y],w=a.binormals[y];for(let S=0;S<=r;S++){let A=S/r*Math.PI*2,M=Math.sin(A),T=-Math.cos(A);l.x=T*v.x+M*w.x,l.y=T*v.y+M*w.y,l.z=T*v.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,p.push(o.x,o.y,o.z)}}function u(){for(let y=1;y<=t;y++)for(let v=1;v<=r;v++){let w=(r+1)*(y-1)+(v-1),S=(r+1)*y+(v-1),A=(r+1)*y+v,M=(r+1)*(y-1)+v;g.push(w,S,M),g.push(S,A,M)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=r;v++)c.x=y/t,c.y=v/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=ns(n[t]);for(let r in i)e[r]=i[r]}return e}function Zg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var vp={clone:ns,merge:fn},Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Pl=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Il=class extends Yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends Yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var pr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends pr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gf,endingEnd:Gf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hf:s=e,o=2*t-i;break;case Wf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hf:a=e,l=2*i-t;break;case Wf:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,u=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-h)*m+(1.5+h)*x+.5*g,v=h*m-h*x;for(let w=0;w!==o;++w)s[w]=u*a[f+w]+_*a[c+w]+y*a[l+w]+v*a[p+w];return s}},Fl=class extends pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(r-t),p=1-f;for(let d=0;d!==o;++d)s[d]=a[c+d]*p+a[l+d]*f;return s}},Ul=class extends pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends pr{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.settings||this.DefaultSettings_,p=f.inTangents,d=f.outTangents;if(!p||!d){let x=(i-t)/(r-t),m=1-x;for(let u=0;u!==o;++u)s[u]=a[c+u]*m+a[l+u]*x;return s}let h=o*2,g=e-1;for(let x=0;x!==o;++x){let m=a[c+x],u=a[l+x],_=g*h+x*2,y=d[_],v=d[_+1],w=e*h+x*2,S=p[w],A=p[w+1],M=(i-t)/(r-t),T,F,C,U,R;for(let P=0;P<8;P++){T=M*M,F=T*M,C=1-M,U=C*C,R=U*C;let N=R*t+3*U*M*y+3*C*T*S+F*r-i;if(Math.abs(N)<1e-10)break;let k=3*U*(y-t)+6*C*M*(S-y)+3*T*(r-S);if(Math.abs(k)<1e-10)break;M=M-N/k,M=Math.max(0,Math.min(1,M))}s[x]=R*m+3*U*M*v+3*C*T*A+F*u}return s}},Fn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case Vf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Vf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&tg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ol,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let p=o*i,d=p-i,h=p+i;for(let g=0;g!==i;++g){let x=t[p+g];if(x!==t[d+g]||x!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[p+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=_l;var mr=class extends Fn{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Ea;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};Ol.prototype.ValueTypeName="color";var Bl=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};Bl.prototype.ValueTypeName="number";var kl=class extends pr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)Mi.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ka=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Fn{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Ea;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};zl.prototype.ValueTypeName="vector";var Vl=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],g=c[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new Vl,Gl=class{constructor(e){this.manager=e!==void 0?e:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=new B,al=new Mi,xi=new B,$a=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,al,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,al,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(sl,al,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,al,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cr=new B,Rd=new be,Pd=new be,cn=class extends $a{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Pd),t.subVectors(Pd,Rd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qr=class extends $a{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ds=-90,Fs=1,Hl=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(Ds,Fs,e,t);r.layers=this.layers,this.add(r);let s=new cn(Ds,Fs,e,t);s.layers=this.layers,this.add(s);let a=new cn(Ds,Fs,e,t);a.layers=this.layers,this.add(a);let o=new cn(Ds,Fs,e,t);o.layers=this.layers,this.add(o);let l=new cn(Ds,Fs,e,t);l.layers=this.layers,this.add(l);let c=new cn(Ds,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yu="\\[\\]\\.:\\/",$g=new RegExp("["+yu+"]","g"),Mu="[^"+yu+"]",jg="[^"+yu.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Mu),e0=/(WCOD+)?/.source.replace("WCOD",jg),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),n0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),i0=new RegExp("^"+Qg+e0+t0+n0+"$"),r0=["material","materials","bones","map"],Kf=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=i0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);r0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Kf;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);function Su(n,e,t,i){let r=s0(i);switch(t){case pu:return n*e;case $l:return n*e/r.components*r.byteLength;case jl:return n*e/r.components*r.byteLength;case ts:return n*e*2/r.components*r.byteLength;case Ql:return n*e*2/r.components*r.byteLength;case mu:return n*e*3/r.components*r.byteLength;case Tn:return n*e*4/r.components*r.byteLength;case ec:return n*e*4/r.components*r.byteLength;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case io:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:case rc:return Math.max(n,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(n,8)*Math.max(e,8)/2;case sc:case ac:case lc:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oc:case fc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Ec:case Cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(n){switch(n){case Un:case fu:return{byteLength:1,components:1};case Hs:case uu:case Ci:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case Nn:case Zl:case Zn:return{byteLength:4,components:1};case hu:case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Hp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function o0(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,f);else{p.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<p.length;h++){let g=p[d],x=p[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,p[d]=x)}p.length=d+1;for(let h=0,g=p.length;h<g;h++){let x=p[h];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,ax=`uniform sampler2D dfgLUT;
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
}`,ox=`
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,_x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,F1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,k1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:f0,alphamap_pars_fragment:u0,alphatest_fragment:h0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:v0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:S0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:E0,color_pars_fragment:C0,color_pars_vertex:R0,color_vertex:P0,common:I0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:F0,displacementmap_vertex:U0,emissivemap_fragment:N0,emissivemap_pars_fragment:O0,colorspace_fragment:B0,colorspace_pars_fragment:k0,envmap_fragment:z0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:ex,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:K0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:tx,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:rx,lights_physical_fragment:sx,lights_physical_pars_fragment:ax,lights_fragment_begin:ox,lights_fragment_maps:lx,lights_fragment_end:cx,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:xx,metalnessmap_fragment:_x,metalnessmap_pars_fragment:vx,morphinstance_vertex:yx,morphcolor_vertex:Mx,morphnormal_vertex:Sx,morphtarget_pars_vertex:bx,morphtarget_vertex:wx,normal_fragment_begin:Tx,normal_fragment_maps:Ax,normal_pars_fragment:Ex,normal_pars_vertex:Cx,normal_vertex:Rx,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Fx,opaque_fragment:Ux,packing:Nx,premultiplied_alpha_fragment:Ox,project_vertex:Bx,dithering_fragment:kx,dithering_pars_fragment:zx,roughnessmap_fragment:Vx,roughnessmap_pars_fragment:Gx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Wx,shadowmap_vertex:Xx,shadowmask_pars_fragment:qx,skinbase_vertex:Yx,skinning_pars_vertex:Zx,skinning_vertex:Jx,skinnormal_vertex:Kx,specularmap_fragment:$x,specularmap_pars_fragment:jx,tonemapping_fragment:Qx,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:r1,uv_vertex:s1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:f1,cube_vert:u1,cube_frag:h1,depth_vert:d1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:x1,equirect_frag:_1,linedashed_vert:v1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:S1,meshlambert_vert:b1,meshlambert_frag:w1,meshmatcap_vert:T1,meshmatcap_frag:A1,meshnormal_vert:E1,meshnormal_frag:C1,meshphong_vert:R1,meshphong_frag:P1,meshphysical_vert:I1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:F1,points_vert:U1,points_frag:N1,shadow_vert:O1,shadow_frag:B1,sprite_vert:k1,sprite_frag:z1},Te={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Pi={basic:{uniforms:fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:fn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:fn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ht(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:fn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:fn([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:fn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:fn([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:fn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:fn([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:fn([Te.common,Te.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:fn([Te.lights,Te.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Pi.physical={uniforms:fn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Uc={r:0,b:0,g:0},is=new Si,V1=new St;function G1(n,e,t,i,r,s){let a=new ht(0),o=r===!0?0:1,l,c,f=null,p=0,d=null;function h(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=e.get(y,v)}return y}function g(_){let y=!1,v=h(_);v===null?m(a,o):v&&v.isColor&&(m(v,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,y){let v=h(y);v&&(v.isCubeTexture||v.mapping===Qa)?(c===void 0&&(c=new _t(new Ti(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:ns(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),is.copy(y.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(is)),c.material.toneMapped=dt.getTransfer(v.colorSpace)!==xt,(f!==v||p!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _t(new si(2,2),new Gt({name:"BackgroundMaterial",uniforms:ns(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,p=v.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Uc,vu(n)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,y,s)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:x,dispose:u}}function H1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(C,U,R,P,D){let N=!1,k=p(C,P,R,U);s!==k&&(s=k,c(s.object)),N=h(C,P,R,D),N&&g(C,P,R,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,v(C,U,R,P),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function f(C){return n.deleteVertexArray(C)}function p(C,U,R,P){let D=P.wireframe===!0,N=i[U.id];N===void 0&&(N={},i[U.id]=N);let k=C.isInstancedMesh===!0?C.id:0,H=N[k];H===void 0&&(H={},N[k]=H);let q=H[R.id];q===void 0&&(q={},H[R.id]=q);let j=q[D];return j===void 0&&(j=d(l()),q[D]=j),j}function d(C){let U=[],R=[],P=[];for(let D=0;D<t;D++)U[D]=0,R[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:R,attributeDivisors:P,object:C,attributes:{},index:null}}function h(C,U,R,P){let D=s.attributes,N=U.attributes,k=0,H=R.getAttributes();for(let q in H)if(H[q].location>=0){let ae=D[q],fe=N[q];if(fe===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),ae===void 0||ae.attribute!==fe||fe&&ae.data!==fe.data)return!0;k++}return s.attributesNum!==k||s.index!==P}function g(C,U,R,P){let D={},N=U.attributes,k=0,H=R.getAttributes();for(let q in H)if(H[q].location>=0){let ae=N[q];ae===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor));let fe={};fe.attribute=ae,ae&&ae.data&&(fe.data=ae.data),D[q]=fe,k++}s.attributes=D,s.attributesNum=k,s.index=P}function x(){let C=s.newAttributes;for(let U=0,R=C.length;U<R;U++)C[U]=0}function m(C){u(C,0)}function u(C,U){let R=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;R[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),D[C]!==U&&(n.vertexAttribDivisor(C,U),D[C]=U)}function _(){let C=s.newAttributes,U=s.enabledAttributes;for(let R=0,P=U.length;R<P;R++)U[R]!==C[R]&&(n.disableVertexAttribArray(R),U[R]=0)}function y(C,U,R,P,D,N,k){k===!0?n.vertexAttribIPointer(C,U,R,D,N):n.vertexAttribPointer(C,U,R,P,D,N)}function v(C,U,R,P){x();let D=P.attributes,N=R.getAttributes(),k=U.defaultAttributeValues;for(let H in N){let q=N[H];if(q.location>=0){let j=D[H];if(j===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let ae=j.normalized,fe=j.itemSize,ge=e.get(j);if(ge===void 0)continue;let Xe=ge.buffer,He=ge.type,J=ge.bytesPerElement,ne=He===n.INT||He===n.UNSIGNED_INT||j.gpuType===Zl;if(j.isInterleavedBufferAttribute){let oe=j.data,Ce=oe.stride,we=j.offset;if(oe.isInstancedInterleavedBuffer){for(let he=0;he<q.locationSize;he++)u(q.location+he,oe.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let he=0;he<q.locationSize;he++)m(q.location+he);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let he=0;he<q.locationSize;he++)y(q.location+he,fe/q.locationSize,He,ae,Ce*J,(we+fe/q.locationSize*he)*J,ne)}else{if(j.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)u(q.location+oe,j.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let oe=0;oe<q.locationSize;oe++)y(q.location+oe,fe/q.locationSize,He,ae,fe*J,fe/q.locationSize*oe*J,ne)}}else if(k!==void 0){let ae=k[H];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(q.location,ae);break;case 3:n.vertexAttrib3fv(q.location,ae);break;case 4:n.vertexAttrib4fv(q.location,ae);break;default:n.vertexAttrib1fv(q.location,ae)}}}}_()}function w(){T();for(let C in i){let U=i[C];for(let R in U){let P=U[R];for(let D in P){let N=P[D];for(let k in N)f(N[k].object),delete N[k];delete P[D]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let U=i[C.id];for(let R in U){let P=U[R];for(let D in P){let N=P[D];for(let k in N)f(N[k].object),delete N[k];delete P[D]}}delete i[C.id]}function A(C){for(let U in i){let R=i[U];for(let P in R){let D=R[P];if(D[C.id]===void 0)continue;let N=D[C.id];for(let k in N)f(N[k].object),delete N[k];delete D[C.id]}}}function M(C){for(let U in i){let R=i[U],P=C.isInstancedMesh===!0?C.id:0,D=R[P];if(D!==void 0){for(let N in D){let k=D[N];for(let H in k)f(k[H].object),delete k[H];delete D[N]}delete R[P],Object.keys(R).length===0&&delete i[U]}}}function T(){F(),a=!0,s!==r&&(s=r,c(s.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:F,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function W1(n,e,t){let i;function r(c){i=c}function s(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function a(c,f,p){p!==0&&(n.drawArraysInstanced(i,c,f,p),t.update(f,i,p))}function o(c,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,p);let h=0;for(let g=0;g<p;g++)h+=f[g];t.update(h,i,1)}function l(c,f,p,d){if(p===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)a(c[g],f[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,p);let g=0;for(let x=0;x<p;x++)g+=f[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function X1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Tn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let M=A===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Un&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Zn&&!M)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Ye("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:S}}function q1(n){let e=this,t=null,i=0,r=!1,s=!1,a=new _i,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||i!==0||r;return r=d,i=p.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,h){let g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,u=n.get(p);if(!r||g===null||g.length===0||s&&!m)s?f(null):c();else{let _=s?0:i,y=_*4,v=u.clippingState||null;l.value=v,v=f(g,d,y,h);for(let w=0;w!==y;++w)v[w]=t[w];u.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,d,h,g){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=h+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,v=h;y!==x;++y,v+=4)a.copy(p[y]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var vr=4,Mp=[.125,.215,.35,.446,.526,.582],ss=20,Y1=256,so=new Qr,Sp=new ht,bu=null,wu=0,Tu=0,Au=!1,Z1=new B,Oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Z1}=s;bu=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Tu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,wu,Tu),this._renderer.xr.enabled=Au,e.scissorTest=!1,qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Tu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Ci,format:Tn,colorSpace:Xr,depthBuffer:!1},r=bp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bp(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=J1(s)),this._blurMaterial=$1(s,e,t),this._ggxMaterial=K1(s,e,t)}return r}_compileMaterial(e){let t=new _t(new xn,e);this._renderer.compile(t,so)}_sceneToCubeUV(e,t,i,r,s){let l=new cn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,d=p.autoClear,h=p.toneMapping;p.getClearColor(Sp),p.toneMapping=oi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new _t(new Ti,new Yn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,u=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,u=!0):(m.color.copy(Sp),u=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[y]));let w=this._cubeSize;qs(r,v*w,y>2?w:0,w,w),p.setRenderTarget(r),u&&p.render(x,l),p.render(e,l)}p.toneMapping=h,p.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===xr||e.mapping===es;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;qs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,so)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),p=Math.sqrt(c*c-f*f),d=0+c*1.25,h=p*d,{_lodMax:g}=this,x=this._sizeLods[i],m=3*x*(i>g-vr?i-g+vr:0),u=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=g-t,qs(s,m,u,3*x,2*x),r.setRenderTarget(s),r.render(o,so),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,qs(e,m,u,3*x,2*x),r.setRenderTarget(e),r.render(o,so)}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&qe("blur direction must be either latitudinal or longitudinal!");let f=3,p=this._lodMeshes[r];p.material=c;let d=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*ss-1),x=s/g,m=isFinite(s)?1+Math.floor(f*x):ss;m>ss&&Ye(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);let u=[],_=0;for(let A=0;A<ss;++A){let M=A/x,T=Math.exp(-M*M/2);u.push(T),A===0?_+=T:A<m&&(_+=2*T)}for(let A=0;A<u.length;A++)u[A]=u[A]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[r],w=3*v*(r>y-vr?r-y+vr:0),S=4*(this._cubeSize-v);qs(t,w,S,3*v,2*v),l.setRenderTarget(t),l.render(p,so)}};function J1(n){let e=[],t=[],i=[],r=n,s=n-vr+1+Mp.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>n-vr?l=Mp[a-n+vr-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),f=-c,p=1+c,d=[f,f,p,f,p,p,f,f,p,p,f,p],h=6,g=6,x=3,m=2,u=1,_=new Float32Array(x*g*h),y=new Float32Array(m*g*h),v=new Float32Array(u*g*h);for(let S=0;S<h;S++){let A=S%3*2/3-1,M=S>2?0:-1,T=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];_.set(T,x*g*S),y.set(d,m*g*S);let F=[S,S,S,S,S,S];v.set(F,u*g*S)}let w=new xn;w.setAttribute("position",new wn(_,x)),w.setAttribute("uv",new wn(y,m)),w.setAttribute("faceIndex",new wn(v,u)),i.push(new _t(w,null)),r>vr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function bp(n,e,t){let i=new gn(n,e,t);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function K1(n,e,t){return new Gt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Y1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function $1(n,e,t){let i=new Float32Array(ss),r=new B(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function wp(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Tp(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}var Bc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),s=new Gt({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Ai});s.uniforms.tEquirect.value=t;let a=new _t(r,s),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=qt),new Hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}};function j1(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?a(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===Xl||h===ql)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Bc(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,g=h===Xl||h===ql,x=h===xr||h===es;if(g||x){let m=t.get(d),u=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return i===null&&(i=new Oc(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Oc(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function o(d,h){return h===Xl?d.mapping=xr:h===ql&&(d.mapping=es),d}function l(d){let h=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&h++;return h===g}function c(d){let h=d.target;h.removeEventListener("dispose",c);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function Q1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ia("WebGLRenderer: "+i+" extension not supported."),r}}}function e_(n,e,t,i){let r={},s=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function c(p){let d=[],h=p.index,g=p.attributes.position,x=0;if(g===void 0)return;if(h!==null){let _=h.array;x=h.version;for(let y=0,v=_.length;y<v;y+=3){let w=_[y+0],S=_[y+1],A=_[y+2];d.push(w,S,S,A,A,w)}}else{let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let w=y+0,S=y+1,A=y+2;d.push(w,S,S,A,A,w)}}let m=new(g.count>=65535?Ua:Fa)(d,1);m.version=x;let u=s.get(p);u&&e.remove(u),s.set(p,m)}function f(p){let d=s.get(p);if(d){let h=p.index;h!==null&&d.version<h.version&&c(p)}else c(p);return s.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function t_(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*a),t.update(h,i,1)}function c(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,d*a,g),t.update(h,i,g))}function f(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let m=0;for(let u=0;u<g;u++)m+=h[u];t.update(m,i,1)}function p(d,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/a,h[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,x,0,g);let u=0;for(let _=0;_<g;_++)u+=h[_]*x[_];t.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function n_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function i_(n,e,t){let i=new WeakMap,r=new Rt;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==p){let T=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*w*4*p),A=new La(S,v,w,p);A.type=Zn,A.needsUpdate=!0;let M=y*4;for(let F=0;F<p;F++){let C=m[F],U=u[F],R=_[F],P=v*w*4*F;for(let D=0;D<C.count;D++){let N=D*M;h===!0&&(r.fromBufferAttribute(C,D),S[P+N+0]=r.x,S[P+N+1]=r.y,S[P+N+2]=r.z,S[P+N+3]=0),g===!0&&(r.fromBufferAttribute(U,D),S[P+N+4]=r.x,S[P+N+5]=r.y,S[P+N+6]=r.z,S[P+N+7]=0),x===!0&&(r.fromBufferAttribute(R,D),S[P+N+8]=r.x,S[P+N+9]=r.y,S[P+N+10]=r.z,S[P+N+11]=R.itemSize===4?r.w:1)}}d={count:p,texture:A,size:new be(v,w)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function r_(n,e,t,i,r){let s=new WeakMap;function a(c){let f=r.render.frame,p=c.geometry,d=e.get(c,p);if(s.get(d)!==f&&(e.update(d),s.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return d}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var s_={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[su]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[au]:"CUSTOM_TONE_MAPPING"};function a_(n,e,t,i,r){let s=new gn(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),a=new gn(e,t,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),o=new xn;o.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new At([0,2,0,0,2,0],2));let l=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new _t(o,l),f=new Qr(-1,1,1,-1,0,1),p=null,d=null,h=!1,g,x=null,m=[],u=!1;this.setSize=function(_,y){s.setSize(_,y),a.setSize(_,y);for(let v=0;v<m.length;v++){let w=m[v];w.setSize&&w.setSize(_,y)}},this.setEffects=function(_){m=_,u=m.length>0&&m[0].isRenderPass===!0;let y=s.width,v=s.height;for(let w=0;w<m.length;w++){let S=m[w];S.setSize&&S.setSize(y,v)}},this.begin=function(_,y){if(h||_.toneMapping===oi&&m.length===0)return!1;if(x=y,y!==null){let v=y.width,w=y.height;(s.width!==v||s.height!==w)&&this.setSize(v,w)}return u===!1&&_.setRenderTarget(s),g=_.toneMapping,_.toneMapping=oi,!0},this.hasRenderPass=function(){return u},this.end=function(_,y){_.toneMapping=g,h=!0;let v=s,w=a;for(let S=0;S<m.length;S++){let A=m[S];if(A.enabled!==!1&&(A.render(_,w,v,y),A.needsSwap!==!1)){let M=v;v=w,w=M}}if(p!==_.outputColorSpace||d!==_.toneMapping){p=_.outputColorSpace,d=_.toneMapping,l.defines={},dt.getTransfer(p)===xt&&(l.defines.SRGB_TRANSFER="");let S=s_[d];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(x),_.render(c,f),x=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Wp=new mn,Ru=new wi(1,1),Xp=new La,qp=new Sl,Yp=new Ba,Ap=[],Ep=[],Cp=new Float32Array(16),Rp=new Float32Array(9),Pp=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ap[r];if(s===void 0&&(s=new Float32Array(r),Ap[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vc(n,e){let t=Ep[e];t===void 0&&(t=new Int32Array(e),Ep[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function o_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function u_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Pp.set(i),n.uniformMatrix2fv(this.addr,!1,Pp),Zt(t,i)}}function h_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Rp.set(i),n.uniformMatrix3fv(this.addr,!1,Rp),Zt(t,i)}}function d_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Cp.set(i),n.uniformMatrix4fv(this.addr,!1,Cp),Zt(t,i)}}function p_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function __(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function S_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ru.compareFunction=t.isReversedDepthBuffer()?Fc:Dc,s=Ru):s=Wp,t.setTexture2D(e||s,r)}function b_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||qp,r)}function w_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Yp,r)}function T_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Xp,r)}function A_(n){switch(n){case 5126:return o_;case 35664:return l_;case 35665:return c_;case 35666:return f_;case 35674:return u_;case 35675:return h_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function E_(n,e){n.uniform1fv(this.addr,e)}function C_(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function R_(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function P_(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function I_(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function L_(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function D_(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function F_(n,e){n.uniform1iv(this.addr,e)}function U_(n,e){n.uniform2iv(this.addr,e)}function N_(n,e){n.uniform3iv(this.addr,e)}function O_(n,e){n.uniform4iv(this.addr,e)}function B_(n,e){n.uniform1uiv(this.addr,e)}function k_(n,e){n.uniform2uiv(this.addr,e)}function z_(n,e){n.uniform3uiv(this.addr,e)}function V_(n,e){n.uniform4uiv(this.addr,e)}function G_(n,e,t){let i=this.cache,r=e.length,s=Vc(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Zt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ru:a=Wp;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function H_(n,e,t){let i=this.cache,r=e.length,s=Vc(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Zt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||qp,s[a])}function W_(n,e,t){let i=this.cache,r=e.length,s=Vc(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Zt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Yp,s[a])}function X_(n,e,t){let i=this.cache,r=e.length,s=Vc(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Zt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Xp,s[a])}function q_(n){switch(n){case 5126:return E_;case 35664:return C_;case 35665:return R_;case 35666:return P_;case 35674:return I_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return F_;case 35667:case 35671:return U_;case 35668:case 35672:return N_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return k_;case 36295:return z_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A_(t.type)}},Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q_(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Ip(n,e){n.seq.push(e),n.map[e.id]=e}function Y_(n,e,t){let i=n.name,r=i.length;for(Eu.lastIndex=0;;){let s=Eu.exec(i),a=Eu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ip(t,c===void 0?new Pu(o,n,e):new Iu(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Lu(o),Ip(t,p)),t=p}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Y_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Lp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Z_=37297,J_=0;function K_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Dp=new nt;function $_(n){dt._getMatrix(Dp,dt.workingColorSpace,n);let e=`mat3( ${Dp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ca:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+K_(n.getShaderSource(e),o)}else return s}function j_(n,e){let t=$_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Q_={[nu]:"Linear",[iu]:"Reinhard",[ru]:"Cineon",[su]:"ACESFilmic",[ou]:"AgX",[lu]:"Neutral",[au]:"Custom"};function ev(n,e){let t=Q_[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new B;function tv(){dt.getLuminanceCoefficients(Nc);let n=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function iv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function oo(n){return n!==""}function Up(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(n){return n.replace(sv,ov)}var av=new Map;function ov(n,e){let t=st[e];if(t===void 0){let i=av.get(e);if(i!==void 0)t=st[i],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(n){return n.replace(lv,cv)}function cv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var fv={[ja]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function uv(n){return fv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[xr]:"ENVMAP_TYPE_CUBE",[es]:"ENVMAP_TYPE_CUBE",[Qa]:"ENVMAP_TYPE_CUBE_UV"};function dv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":hv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var pv={[es]:"ENVMAP_MODE_REFRACTION"};function mv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gv={[tu]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function xv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gv[n.combine]||"ENVMAP_BLENDING_NONE"}function _v(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function vv(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=uv(t),c=dv(t),f=mv(t),p=xv(t),d=_v(t),h=nv(t),g=iv(s),x=r.createProgram(),m,u,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),u.length>0&&(u+=`
`)):(m=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),u=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?st.tonemapping_pars_fragment:"",t.toneMapping!==oi?ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,j_("linearToOutputTexel",t.outputColorSpace),tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),a=Du(a),a=Up(a,t),a=Np(a,t),o=Du(o),o=Up(o,t),o=Np(o,t),a=Op(a),o=Op(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=_+m+a,v=_+u+o,w=Lp(r,r.VERTEX_SHADER,y),S=Lp(r,r.FRAGMENT_SHADER,v);r.attachShader(x,w),r.attachShader(x,S),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(C){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(w)||"",P=r.getShaderInfoLog(S)||"",D=U.trim(),N=R.trim(),k=P.trim(),H=!0,q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,w,S);else{let j=Fp(r,w,"vertex"),ae=Fp(r,S,"fragment");qe("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+j+`
`+ae)}else D!==""?Ye("WebGLProgram: Program Info Log:",D):(N===""||k==="")&&(q=!1);q&&(C.diagnostics={runnable:H,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:u}})}r.deleteShader(w),r.deleteShader(S),M=new Ys(r,x),T=rv(r,x)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(x,Z_)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var yv=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uu(e),t.set(e,i)),i}},Uu=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Mv(n,e,t,i,r,s){let a=new Da,o=new Fu,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,d=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,T,F,C,U){let R=C.fog,P=U.geometry,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,N=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=e.get(M.envMap||D,N),H=k&&k.mapping===Qa?k.image.height:null,q=h[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&Ye("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ae=j!==void 0?j.length:0,fe=0;P.morphAttributes.position!==void 0&&(fe=1),P.morphAttributes.normal!==void 0&&(fe=2),P.morphAttributes.color!==void 0&&(fe=3);let ge,Xe,He,J;if(q){let vt=Pi[q];ge=vt.vertexShader,Xe=vt.fragmentShader}else ge=M.vertexShader,Xe=M.fragmentShader,o.update(M),He=o.getVertexShaderID(M),J=o.getFragmentShaderID(M);let ne=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,we=U.isBatchedMesh===!0,he=!!M.map,rt=!!M.matcap,ze=!!k,ie=!!M.aoMap,le=!!M.lightMap,re=!!M.bumpMap,ue=!!M.normalMap,L=!!M.displacementMap,Ne=!!M.emissiveMap,ce=!!M.metalnessMap,Pe=!!M.roughnessMap,me=M.anisotropy>0,I=M.clearcoat>0,b=M.dispersion>0,z=M.iridescence>0,Y=M.sheen>0,te=M.transmission>0,K=me&&!!M.anisotropyMap,Ie=I&&!!M.clearcoatMap,xe=I&&!!M.clearcoatNormalMap,Be=I&&!!M.clearcoatRoughnessMap,ye=z&&!!M.iridescenceMap,se=z&&!!M.iridescenceThicknessMap,ee=Y&&!!M.sheenColorMap,Me=Y&&!!M.sheenRoughnessMap,Re=!!M.specularMap,Se=!!M.specularColorMap,Ke=!!M.specularIntensityMap,V=te&&!!M.transmissionMap,_e=te&&!!M.thicknessMap,ve=!!M.gradientMap,De=!!M.alphaMap,de=M.alphaTest>0,Q=!!M.alphaHash,Ue=!!M.extensions,et=oi;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(et=n.toneMapping);let Tt={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:Xe,defines:M.defines,customVertexShaderID:He,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:we,batchingColor:we&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Xr,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:rt,envMap:ze,envMapMode:ze&&k.mapping,envMapCubeUVHeight:H,aoMap:ie,lightMap:le,bumpMap:re,normalMap:ue,displacementMap:L,emissiveMap:Ne,normalMapObjectSpace:ue&&M.normalMapType===ip,normalMapTangentSpace:ue&&M.normalMapType===np,metalnessMap:ce,roughnessMap:Pe,anisotropy:me,anisotropyMap:K,clearcoat:I,clearcoatMap:Ie,clearcoatNormalMap:xe,clearcoatRoughnessMap:Be,dispersion:b,iridescence:z,iridescenceMap:ye,iridescenceThicknessMap:se,sheen:Y,sheenColorMap:ee,sheenRoughnessMap:Me,specularMap:Re,specularColorMap:Se,specularIntensityMap:Ke,transmission:te,transmissionMap:V,thicknessMap:_e,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Gr&&M.alphaToCoverage===!1,alphaMap:De,alphaTest:de,alphaHash:Q,combine:M.combine,mapUv:he&&g(M.map.channel),aoMapUv:ie&&g(M.aoMap.channel),lightMapUv:le&&g(M.lightMap.channel),bumpMapUv:re&&g(M.bumpMap.channel),normalMapUv:ue&&g(M.normalMap.channel),displacementMapUv:L&&g(M.displacementMap.channel),emissiveMapUv:Ne&&g(M.emissiveMap.channel),metalnessMapUv:ce&&g(M.metalnessMap.channel),roughnessMapUv:Pe&&g(M.roughnessMap.channel),anisotropyMapUv:K&&g(M.anisotropyMap.channel),clearcoatMapUv:Ie&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(M.sheenRoughnessMap.channel),specularMapUv:Re&&g(M.specularMap.channel),specularColorMapUv:Se&&g(M.specularColorMap.channel),specularIntensityMapUv:Ke&&g(M.specularIntensityMap.channel),transmissionMapUv:V&&g(M.transmissionMap.channel),thicknessMapUv:_e&&g(M.thicknessMap.channel),alphaMapUv:De&&g(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ue||me),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(he||De),fog:!!R,useFog:M.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&ue===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:oe,skinning:U.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:fe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===xt,decodeVideoTextureEmissive:Ne&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yn,flipSided:M.side===vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ue&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&M.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function m(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)T.push(F),T.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(u(T,M),_(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function u(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function _(M,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let T=h[M.type],F;if(T){let C=Pi[T];F=vp.clone(C.uniforms)}else F=M.uniforms;return F}function v(M,T){let F=f.get(T);return F!==void 0?++F.usedTimes:(F=new vv(n,T,M,r),c.push(F),f.set(T,F)),F}function w(M){if(--M.usedTimes===0){let T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:A}}function Sv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function bv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function kp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,x,m,u){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:u},n[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=g,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=u),e++,_}function l(d,h,g,x,m,u){let _=o(d,h,g,x,m,u);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):t.push(_)}function c(d,h,g,x,m,u){let _=o(d,h,g,x,m,u);g.transmission>0?i.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function f(d,h){t.length>1&&t.sort(d||bv),i.length>1&&i.sort(h||kp),r.length>1&&r.sort(h||kp)}function p(){for(let d=e,h=n.length;d<h;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:f}}function wv(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new zp,n.set(i,[a])):r>=s.length?(a=new zp,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Tv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new ht};break;case"SpotLight":t={position:new B,direction:new B,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ev=0;function Cv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rv(n){let e=new Tv,t=Av(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let r=new B,s=new St,a=new St;function o(c){let f=0,p=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,g=0,x=0,m=0,u=0,_=0,y=0,v=0,w=0,S=0,A=0;c.sort(Cv);for(let T=0,F=c.length;T<F;T++){let C=c[T],U=C.color,R=C.intensity,P=C.distance,D=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ts?D=C.shadow.map.texture:D=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=U.r*R,p+=U.g*R,d+=U.b*R;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],R);A++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.directionalShadow[h]=H,i.directionalShadowMap[h]=D,i.directionalShadowMatrix[h]=C.shadow.matrix,_++}i.directional[h]=N,h++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(U).multiplyScalar(R),N.distance=P,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[x]=N;let k=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,k.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[x]=k.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=D,v++}x++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(U).multiplyScalar(R),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=N,m++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let k=C.shadow,H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=C.shadow.matrix,y++}i.point[g]=N,g++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(R),N.groundColor.copy(C.groundColor).multiplyScalar(R),i.hemi[u]=N,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;let M=i.hash;(M.directionalLength!==h||M.pointLength!==g||M.spotLength!==x||M.rectAreaLength!==m||M.hemiLength!==u||M.numDirectionalShadows!==_||M.numPointShadows!==y||M.numSpotShadows!==v||M.numSpotMaps!==w||M.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,M.directionalLength=h,M.pointLength=g,M.spotLength=x,M.rectAreaLength=m,M.hemiLength=u,M.numDirectionalShadows=_,M.numPointShadows=y,M.numSpotShadows=v,M.numSpotMaps=w,M.numLightProbes=A,i.version=Ev++)}function l(c,f){let p=0,d=0,h=0,g=0,x=0,m=f.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let y=c[u];if(y.isDirectionalLight){let v=i.directional[p];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(y.isSpotLight){let v=i.spot[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Vp(n){let e=new Rv(n),t=[],i=[];function r(f){c.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Pv(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Vp(n),e.set(r,[o])):s>=a.length?(o=new Vp(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Fv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Gp=new St,ao=new B,Cu=new B;function Uv(n,e,t){let i=new Oa,r=new be,s=new be,a=new Rt,o=new Il,l=new Ll,c={},f=t.maxTextureSize,p={[Hi]:vn,[vn]:Hi,[yn]:yn},d=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Iv,fragmentShader:Lv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new xn;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let u=this.type;this.render=function(S,A,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Dd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ja);let T=n.getRenderTarget(),F=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ai),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let R=u!==this.type;R&&A.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=S.length;P<D;P++){let N=S[P],k=N.shadow;if(k===void 0){Ye("WebGLShadowMap:",N,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let H=k.getFrameExtents();r.multiply(H),s.copy(k.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/H.x),r.x=s.x*H.x,k.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/H.y),r.y=s.y*H.y,k.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gs){if(N.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new gn(r.x,r.y,{format:ts,type:Ci,minFilter:qt,magFilter:qt,generateMipmaps:!1}),k.map.texture.name=N.name+".shadowMap",k.map.depthTexture=new wi(r.x,r.y,Zn),k.map.depthTexture.name=N.name+".shadowMapDepth",k.map.depthTexture.format=yi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt}else N.isPointLight?(k.map=new Bc(r.x),k.map.depthTexture=new wl(r.x,Nn)):(k.map=new gn(r.x,r.y),k.map.depthTexture=new wi(r.x,r.y,Nn)),k.map.depthTexture.name=N.name+".shadowMap",k.map.depthTexture.format=yi,this.type===ja?(k.map.depthTexture.compareFunction=q?Fc:Dc,k.map.depthTexture.minFilter=qt,k.map.depthTexture.magFilter=qt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt);k.camera.updateProjectionMatrix()}let j=k.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<j;ae++){if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(k.map),n.clear());let fe=k.getViewport(ae);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),U.viewport(a)}if(N.isPointLight){let fe=k.camera,ge=k.matrix,Xe=N.distance||fe.far;Xe!==fe.far&&(fe.far=Xe,fe.updateProjectionMatrix()),ao.setFromMatrixPosition(N.matrixWorld),fe.position.copy(ao),Cu.copy(fe.position),Cu.add(Dv[ae]),fe.up.copy(Fv[ae]),fe.lookAt(Cu),fe.updateMatrixWorld(),ge.makeTranslation(-ao.x,-ao.y,-ao.z),Gp.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Gp,fe.coordinateSystem,fe.reversedDepth)}else k.updateMatrices(N);i=k.getFrustum(),v(A,M,k.camera,N,this.type)}k.isPointLightShadow!==!0&&this.type===Gs&&_(k,M),k.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(T,F,C)};function _(S,A){let M=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new gn(r.x,r.y,{format:ts,type:Ci})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,M,d,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,M,h,x,null)}function y(S,A,M,T){let F=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)F=C;else if(F=M.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=F.uuid,R=A.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let D=P[R];D===void 0&&(D=F.clone(),P[R]=D,A.addEventListener("dispose",w)),F=D}if(F.visible=A.visible,F.wireframe=A.wireframe,T===Gs?F.side=A.shadowSide!==null?A.shadowSide:A.side:F.side=A.shadowSide!==null?A.shadowSide:p[A.side],F.alphaMap=A.alphaMap,F.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,F.map=A.map,F.clipShadows=A.clipShadows,F.clippingPlanes=A.clippingPlanes,F.clipIntersection=A.clipIntersection,F.displacementMap=A.displacementMap,F.displacementScale=A.displacementScale,F.displacementBias=A.displacementBias,F.wireframeLinewidth=A.wireframeLinewidth,F.linewidth=A.linewidth,M.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let U=n.properties.get(F);U.light=M}return F}function v(S,A,M,T,F){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Gs)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let R=e.update(S),P=S.material;if(Array.isArray(P)){let D=R.groups;for(let N=0,k=D.length;N<k;N++){let H=D[N],q=P[H.materialIndex];if(q&&q.visible){let j=y(S,q,T,F);S.onBeforeShadow(n,S,A,M,R,j,H),n.renderBufferDirect(M,null,R,j,S,H),S.onAfterShadow(n,S,A,M,R,j,H)}}}else if(P.visible){let D=y(S,P,T,F);S.onBeforeShadow(n,S,A,M,R,D,null),n.renderBufferDirect(M,null,R,D,S,null),S.onAfterShadow(n,S,A,M,R,D,null)}}let U=S.children;for(let R=0,P=U.length;R<P;R++)v(U[R],A,M,T,F)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let T=c[M],F=S.target.uuid;F in T&&(T[F].dispose(),delete T[F])}}}function Nv(n,e){function t(){let V=!1,_e=new Rt,ve=null,De=new Rt(0,0,0,0);return{setMask:function(de){ve!==de&&!V&&(n.colorMask(de,de,de,de),ve=de)},setLocked:function(de){V=de},setClear:function(de,Q,Ue,et,Tt){Tt===!0&&(de*=et,Q*=et,Ue*=et),_e.set(de,Q,Ue,et),De.equals(_e)===!1&&(n.clearColor(de,Q,Ue,et),De.copy(_e))},reset:function(){V=!1,ve=null,De.set(-1,0,0,0)}}}function i(){let V=!1,_e=!1,ve=null,De=null,de=null;return{setReversed:function(Q){if(_e!==Q){let Ue=e.get("EXT_clip_control");Q?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),_e=Q;let et=de;de=null,this.setClear(et)}},getReversed:function(){return _e},setTest:function(Q){Q?ne(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(Q){ve!==Q&&!V&&(n.depthMask(Q),ve=Q)},setFunc:function(Q){if(_e&&(Q=dp[Q]),De!==Q){switch(Q){case fl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case hl:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case ml:n.depthFunc(n.GREATER);break;case gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=Q}},setLocked:function(Q){V=Q},setClear:function(Q){de!==Q&&(de=Q,_e&&(Q=1-Q),n.clearDepth(Q))},reset:function(){V=!1,ve=null,De=null,de=null,_e=!1}}}function r(){let V=!1,_e=null,ve=null,De=null,de=null,Q=null,Ue=null,et=null,Tt=null;return{setTest:function(vt){V||(vt?ne(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(vt){_e!==vt&&!V&&(n.stencilMask(vt),_e=vt)},setFunc:function(vt,Di,Fi){(ve!==vt||De!==Di||de!==Fi)&&(n.stencilFunc(vt,Di,Fi),ve=vt,De=Di,de=Fi)},setOp:function(vt,Di,Fi){(Q!==vt||Ue!==Di||et!==Fi)&&(n.stencilOp(vt,Di,Fi),Q=vt,Ue=Di,et=Fi)},setLocked:function(vt){V=vt},setClear:function(vt){Tt!==vt&&(n.clearStencil(vt),Tt=vt)},reset:function(){V=!1,_e=null,ve=null,De=null,de=null,Q=null,Ue=null,et=null,Tt=null}}}let s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap,f={},p={},d=new WeakMap,h=[],g=null,x=!1,m=null,u=null,_=null,y=null,v=null,w=null,S=null,A=new ht(0,0,0),M=0,T=!1,F=null,C=null,U=null,R=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=k>=2);let q=null,j={},ae=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),ge=new Rt().fromArray(ae),Xe=new Rt().fromArray(fe);function He(V,_e,ve,De){let de=new Uint8Array(4),Q=n.createTexture();n.bindTexture(V,Q),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<ve;Ue++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(_e+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return Q}let J={};J[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(Hr),re(!1),ue($f),ne(n.CULL_FACE),ie(Ai);function ne(V){f[V]!==!0&&(n.enable(V),f[V]=!0)}function oe(V){f[V]!==!1&&(n.disable(V),f[V]=!1)}function Ce(V,_e){return p[V]!==_e?(n.bindFramebuffer(V,_e),p[V]=_e,V===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=_e),V===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function we(V,_e){let ve=h,De=!1;if(V){ve=d.get(_e),ve===void 0&&(ve=[],d.set(_e,ve));let de=V.textures;if(ve.length!==de.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ue=de.length;Q<Ue;Q++)ve[Q]=n.COLOR_ATTACHMENT0+Q;ve.length=de.length,De=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,De=!0);De&&n.drawBuffers(ve)}function he(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let rt={[ur]:n.FUNC_ADD,[Ud]:n.FUNC_SUBTRACT,[Nd]:n.FUNC_REVERSE_SUBTRACT};rt[Od]=n.MIN,rt[Bd]=n.MAX;let ze={[kd]:n.ZERO,[zd]:n.ONE,[Vd]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[Xd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[Gd]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Wd]:n.ONE_MINUS_DST_ALPHA,[Zd]:n.CONSTANT_COLOR,[Jd]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[$d]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(V,_e,ve,De,de,Q,Ue,et,Tt,vt){if(V===Ai){x===!0&&(oe(n.BLEND),x=!1);return}if(x===!1&&(ne(n.BLEND),x=!0),V!==Fd){if(V!==m||vt!==T){if((u!==ur||v!==ur)&&(n.blendEquation(n.FUNC_ADD),u=ur,v=ur),vt)switch(V){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jf:n.blendFunc(n.ONE,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",V);break}else switch(V){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qf:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",V);break}_=null,y=null,w=null,S=null,A.set(0,0,0),M=0,m=V,T=vt}return}de=de||_e,Q=Q||ve,Ue=Ue||De,(_e!==u||de!==v)&&(n.blendEquationSeparate(rt[_e],rt[de]),u=_e,v=de),(ve!==_||De!==y||Q!==w||Ue!==S)&&(n.blendFuncSeparate(ze[ve],ze[De],ze[Q],ze[Ue]),_=ve,y=De,w=Q,S=Ue),(et.equals(A)===!1||Tt!==M)&&(n.blendColor(et.r,et.g,et.b,Tt),A.copy(et),M=Tt),m=V,T=!1}function le(V,_e){V.side===yn?oe(n.CULL_FACE):ne(n.CULL_FACE);let ve=V.side===vn;_e&&(ve=!ve),re(ve),V.blending===Gr&&V.transparent===!1?ie(Ai):ie(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let De=V.stencilWrite;o.setTest(De),De&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ne(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(V){F!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),F=V)}function ue(V){V!==Id?(ne(n.CULL_FACE),V!==C&&(V===$f?n.cullFace(n.BACK):V===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),C=V}function L(V){V!==U&&(N&&n.lineWidth(V),U=V)}function Ne(V,_e,ve){V?(ne(n.POLYGON_OFFSET_FILL),(R!==_e||P!==ve)&&(R=_e,P=ve,a.getReversed()&&(_e=-_e),n.polygonOffset(_e,ve))):oe(n.POLYGON_OFFSET_FILL)}function ce(V){V?ne(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function Pe(V){V===void 0&&(V=n.TEXTURE0+D-1),q!==V&&(n.activeTexture(V),q=V)}function me(V,_e,ve){ve===void 0&&(q===null?ve=n.TEXTURE0+D-1:ve=q);let De=j[ve];De===void 0&&(De={type:void 0,texture:void 0},j[ve]=De),(De.type!==V||De.texture!==_e)&&(q!==ve&&(n.activeTexture(ve),q=ve),n.bindTexture(V,_e||J[V]),De.type=V,De.texture=_e)}function I(){let V=j[q];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function Y(){try{n.texSubImage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function te(){try{n.texSubImage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function xe(){try{n.texStorage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function Be(){try{n.texStorage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function ye(){try{n.texImage2D(...arguments)}catch(V){qe("WebGLState:",V)}}function se(){try{n.texImage3D(...arguments)}catch(V){qe("WebGLState:",V)}}function ee(V){ge.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ge.copy(V))}function Me(V){Xe.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Xe.copy(V))}function Re(V,_e){let ve=c.get(_e);ve===void 0&&(ve=new WeakMap,c.set(_e,ve));let De=ve.get(V);De===void 0&&(De=n.getUniformBlockIndex(_e,V.name),ve.set(V,De))}function Se(V,_e){let De=c.get(_e).get(V);l.get(_e)!==De&&(n.uniformBlockBinding(_e,De,V.__bindingPointIndex),l.set(_e,De))}function Ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},q=null,j={},p={},d=new WeakMap,h=[],g=null,x=!1,m=null,u=null,_=null,y=null,v=null,w=null,S=null,A=new ht(0,0,0),M=0,T=!1,F=null,C=null,U=null,R=null,P=null,ge.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ne,disable:oe,bindFramebuffer:Ce,drawBuffers:we,useProgram:he,setBlending:ie,setMaterial:le,setFlipSided:re,setCullFace:ue,setLineWidth:L,setPolygonOffset:Ne,setScissorTest:ce,activeTexture:Pe,bindTexture:me,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:ye,texImage3D:se,updateUBOMapping:Re,uniformBlockBinding:Se,texStorage2D:xe,texStorage3D:Be,texSubImage2D:Y,texSubImage3D:te,compressedTexSubImage2D:K,compressedTexSubImage3D:Ie,scissor:ee,viewport:Me,reset:Ke}}function Ov(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,f=new WeakMap,p,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return h?new OffscreenCanvas(I,b):Pa("canvas")}function x(I,b,z){let Y=1,te=me(I);if((te.width>z||te.height>z)&&(Y=z/Math.max(te.width,te.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(Y*te.width),Ie=Math.floor(Y*te.height);p===void 0&&(p=g(K,Ie));let xe=b?g(K,Ie):p;return xe.width=K,xe.height=Ie,xe.getContext("2d").drawImage(I,0,0,K,Ie),Ye("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+Ie+")."),xe}else return"data"in I&&Ye("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function m(I){return I.generateMipmaps}function u(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,b,z,Y,te=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=b;if(b===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),b===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){let Ie=te?Ca:dt.getTransfer(Y);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=Ie===xt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(I,b){let z;return I?b===null||b===Nn||b===Ws?z=n.DEPTH24_STENCIL8:b===Zn?z=n.DEPTH32F_STENCIL8:b===Hs&&(z=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Nn||b===Ws?z=n.DEPTH_COMPONENT24:b===Zn?z=n.DEPTH_COMPONENT32F:b===Hs&&(z=n.DEPTH_COMPONENT16),z}function w(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qt&&I.minFilter!==qt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function S(I){let b=I.target;b.removeEventListener("dispose",S),M(b),b.isVideoTexture&&f.delete(b)}function A(I){let b=I.target;b.removeEventListener("dispose",A),F(b)}function M(I){let b=i.get(I);if(b.__webglInit===void 0)return;let z=I.source,Y=d.get(z);if(Y){let te=Y[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&T(I),Object.keys(Y).length===0&&d.delete(z)}i.remove(I)}function T(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let z=I.source,Y=d.get(z);delete Y[b.__cacheKey],a.memory.textures--}function F(I){let b=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let te=0;te<b.__webglFramebuffer[Y].length;te++)n.deleteFramebuffer(b.__webglFramebuffer[Y][te]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=I.textures;for(let Y=0,te=z.length;Y<te;Y++){let K=i.get(z[Y]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(z[Y])}i.remove(I)}let C=0;function U(){C=0}function R(){let I=C;return I>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),C+=1,I}function P(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function D(I,b){let z=i.get(I);if(I.isVideoTexture&&ce(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let Y=I.image;if(Y===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,I,b);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function N(I,b){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){J(z,I,b);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function k(I,b){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){J(z,I,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function H(I,b){let z=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&z.__version!==I.version){ne(z,I,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let q={[Wr]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[xl]:n.MIRRORED_REPEAT},j={[Qt]:n.NEAREST,[ep]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Yl]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},ae={[rp]:n.NEVER,[cp]:n.ALWAYS,[sp]:n.LESS,[Dc]:n.LEQUAL,[ap]:n.EQUAL,[Fc]:n.GEQUAL,[op]:n.GREATER,[lp]:n.NOTEQUAL};function fe(I,b){if(b.type===Zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===qt||b.magFilter===Yl||b.magFilter===eo||b.magFilter===Ei||b.minFilter===qt||b.minFilter===Yl||b.minFilter===eo||b.minFilter===Ei)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,q[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,q[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,q[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,j[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qt||b.minFilter!==eo&&b.minFilter!==Ei||b.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ge(I,b){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",S));let Y=b.source,te=d.get(Y);te===void 0&&(te={},d.set(Y,te));let K=P(b);if(K!==I.__cacheKey){te[K]===void 0&&(te[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[K].usedTimes++;let Ie=te[I.__cacheKey];Ie!==void 0&&(te[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&T(b)),I.__cacheKey=K,I.__webglTexture=te[K].texture}return z}function Xe(I,b,z){return Math.floor(Math.floor(I/z)/b)}function He(I,b,z,Y){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,Y,b.data);else{K.sort((se,ee)=>se.start-ee.start);let Ie=0;for(let se=1;se<K.length;se++){let ee=K[Ie],Me=K[se],Re=ee.start+ee.count,Se=Xe(Me.start,b.width,4),Ke=Xe(ee.start,b.width,4);Me.start<=Re+1&&Se===Ke&&Xe(Me.start+Me.count-1,b.width,4)===Se?ee.count=Math.max(ee.count,Me.start+Me.count-ee.start):(++Ie,K[Ie]=Me)}K.length=Ie+1;let xe=n.getParameter(n.UNPACK_ROW_LENGTH),Be=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let se=0,ee=K.length;se<ee;se++){let Me=K[se],Re=Math.floor(Me.start/4),Se=Math.ceil(Me.count/4),Ke=Re%b.width,V=Math.floor(Re/b.width),_e=Se,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,Ke,V,_e,ve,z,Y,b.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function J(I,b,z){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);let te=ge(I,b),K=b.source;t.bindTexture(Y,I.__webglTexture,n.TEXTURE0+z);let Ie=i.get(K);if(K.version!==Ie.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let xe=dt.getPrimaries(dt.workingColorSpace),Be=b.colorSpace===qi?null:dt.getPrimaries(b.colorSpace),ye=b.colorSpace===qi||xe===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let se=x(b.image,!1,r.maxTextureSize);se=Pe(b,se);let ee=s.convert(b.format,b.colorSpace),Me=s.convert(b.type),Re=y(b.internalFormat,ee,Me,b.colorSpace,b.isVideoTexture);fe(Y,b);let Se,Ke=b.mipmaps,V=b.isVideoTexture!==!0,_e=Ie.__version===void 0||te===!0,ve=K.dataReady,De=w(b,se);if(b.isDepthTexture)Re=v(b.format===_r,b.type),_e&&(V?t.texStorage2D(n.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Re,se.width,se.height,0,ee,Me,null));else if(b.isDataTexture)if(Ke.length>0){V&&_e&&t.texStorage2D(n.TEXTURE_2D,De,Re,Ke[0].width,Ke[0].height);for(let de=0,Q=Ke.length;de<Q;de++)Se=Ke[de],V?ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Se.width,Se.height,ee,Me,Se.data):t.texImage2D(n.TEXTURE_2D,de,Re,Se.width,Se.height,0,ee,Me,Se.data);b.generateMipmaps=!1}else V?(_e&&t.texStorage2D(n.TEXTURE_2D,De,Re,se.width,se.height),ve&&He(b,se,ee,Me)):t.texImage2D(n.TEXTURE_2D,0,Re,se.width,se.height,0,ee,Me,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){V&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Re,Ke[0].width,Ke[0].height,se.depth);for(let de=0,Q=Ke.length;de<Q;de++)if(Se=Ke[de],b.format!==Tn)if(ee!==null)if(V){if(ve)if(b.layerUpdates.size>0){let Ue=Su(Se.width,Se.height,b.format,b.type);for(let et of b.layerUpdates){let Tt=Se.data.subarray(et*Ue/Se.data.BYTES_PER_ELEMENT,(et+1)*Ue/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,et,Se.width,Se.height,1,ee,Tt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Se.width,Se.height,se.depth,ee,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Re,Se.width,Se.height,se.depth,0,Se.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Se.width,Se.height,se.depth,ee,Me,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Re,Se.width,Se.height,se.depth,0,ee,Me,Se.data)}else{V&&_e&&t.texStorage2D(n.TEXTURE_2D,De,Re,Ke[0].width,Ke[0].height);for(let de=0,Q=Ke.length;de<Q;de++)Se=Ke[de],b.format!==Tn?ee!==null?V?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Se.width,Se.height,ee,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Re,Se.width,Se.height,0,Se.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Se.width,Se.height,ee,Me,Se.data):t.texImage2D(n.TEXTURE_2D,de,Re,Se.width,Se.height,0,ee,Me,Se.data)}else if(b.isDataArrayTexture)if(V){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Re,se.width,se.height,se.depth),ve)if(b.layerUpdates.size>0){let de=Su(se.width,se.height,b.format,b.type);for(let Q of b.layerUpdates){let Ue=se.data.subarray(Q*de/se.data.BYTES_PER_ELEMENT,(Q+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,ee,Me,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ee,Me,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,ee,Me,se.data);else if(b.isData3DTexture)V?(_e&&t.texStorage3D(n.TEXTURE_3D,De,Re,se.width,se.height,se.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ee,Me,se.data)):t.texImage3D(n.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,ee,Me,se.data);else if(b.isFramebufferTexture){if(_e)if(V)t.texStorage2D(n.TEXTURE_2D,De,Re,se.width,se.height);else{let de=se.width,Q=se.height;for(let Ue=0;Ue<De;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Re,de,Q,0,ee,Me,null),de>>=1,Q>>=1}}else if(Ke.length>0){if(V&&_e){let de=me(Ke[0]);t.texStorage2D(n.TEXTURE_2D,De,Re,de.width,de.height)}for(let de=0,Q=Ke.length;de<Q;de++)Se=Ke[de],V?ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ee,Me,Se):t.texImage2D(n.TEXTURE_2D,de,Re,ee,Me,Se);b.generateMipmaps=!1}else if(V){if(_e){let de=me(se);t.texStorage2D(n.TEXTURE_2D,De,Re,de.width,de.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,Me,se)}else t.texImage2D(n.TEXTURE_2D,0,Re,ee,Me,se);m(b)&&u(Y),Ie.__version=K.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ne(I,b,z){if(b.image.length!==6)return;let Y=ge(I,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+z);let K=i.get(te);if(te.version!==K.__version||Y===!0){t.activeTexture(n.TEXTURE0+z);let Ie=dt.getPrimaries(dt.workingColorSpace),xe=b.colorSpace===qi?null:dt.getPrimaries(b.colorSpace),Be=b.colorSpace===qi||Ie===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ye=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,ee=[];for(let Q=0;Q<6;Q++)!ye&&!se?ee[Q]=x(b.image[Q],!0,r.maxCubemapSize):ee[Q]=se?b.image[Q].image:b.image[Q],ee[Q]=Pe(b,ee[Q]);let Me=ee[0],Re=s.convert(b.format,b.colorSpace),Se=s.convert(b.type),Ke=y(b.internalFormat,Re,Se,b.colorSpace),V=b.isVideoTexture!==!0,_e=K.__version===void 0||Y===!0,ve=te.dataReady,De=w(b,Me);fe(n.TEXTURE_CUBE_MAP,b);let de;if(ye){V&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Ke,Me.width,Me.height);for(let Q=0;Q<6;Q++){de=ee[Q].mipmaps;for(let Ue=0;Ue<de.length;Ue++){let et=de[Ue];b.format!==Tn?Re!==null?V?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue,0,0,et.width,et.height,Re,et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue,Ke,et.width,et.height,0,et.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue,0,0,et.width,et.height,Re,Se,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue,Ke,et.width,et.height,0,Re,Se,et.data)}}}else{if(de=b.mipmaps,V&&_e){de.length>0&&De++;let Q=me(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Ke,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ee[Q].width,ee[Q].height,Re,Se,ee[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,ee[Q].width,ee[Q].height,0,Re,Se,ee[Q].data);for(let Ue=0;Ue<de.length;Ue++){let Tt=de[Ue].image[Q].image;V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue+1,0,0,Tt.width,Tt.height,Re,Se,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue+1,Ke,Tt.width,Tt.height,0,Re,Se,Tt.data)}}else{V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Re,Se,ee[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,Re,Se,ee[Q]);for(let Ue=0;Ue<de.length;Ue++){let et=de[Ue];V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue+1,0,0,Re,Se,et.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ue+1,Ke,Re,Se,et.image[Q])}}}m(b)&&u(n.TEXTURE_CUBE_MAP),K.__version=te.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function oe(I,b,z,Y,te,K){let Ie=s.convert(z.format,z.colorSpace),xe=s.convert(z.type),Be=y(z.internalFormat,Ie,xe,z.colorSpace),ye=i.get(b),se=i.get(z);if(se.__renderTarget=b,!ye.__hasExternalTextures){let ee=Math.max(1,b.width>>K),Me=Math.max(1,b.height>>K);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,K,Be,ee,Me,b.depth,0,Ie,xe,null):t.texImage2D(te,K,Be,ee,Me,0,Ie,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ne(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,te,se.__webglTexture,0,L(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,te,se.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(I,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let Y=b.depthTexture,te=Y&&Y.isDepthTexture?Y.type:null,K=v(b.stencilBuffer,te),Ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ne(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L(b),K,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,L(b),K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,I)}else{let Y=b.textures;for(let te=0;te<Y.length;te++){let K=Y[te],Ie=s.convert(K.format,K.colorSpace),xe=s.convert(K.type),Be=y(K.internalFormat,Ie,xe,K.colorSpace);Ne(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L(b),Be,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,L(b),Be,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Be,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(I,b,z){let Y=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(b.depthTexture);if(te.__renderTarget=b,(!te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y){if(te.__webglInit===void 0&&(te.__webglInit=!0,b.depthTexture.addEventListener("dispose",S)),te.__webglTexture===void 0){te.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),fe(n.TEXTURE_CUBE_MAP,b.depthTexture);let ye=s.convert(b.depthTexture.format),se=s.convert(b.depthTexture.type),ee;b.depthTexture.format===yi?ee=n.DEPTH_COMPONENT24:b.depthTexture.format===_r&&(ee=n.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ee,b.width,b.height,0,ye,se,null)}}else D(b.depthTexture,0);let K=te.__webglTexture,Ie=L(b),xe=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,Be=b.depthTexture.format===_r?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===yi)Ne(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Be,xe,K,0,Ie):n.framebufferTexture2D(n.FRAMEBUFFER,Be,xe,K,0);else if(b.depthTexture.format===_r)Ne(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Be,xe,K,0,Ie):n.framebufferTexture2D(n.FRAMEBUFFER,Be,xe,K,0);else throw new Error("Unknown depthTexture format")}function he(I){let b=i.get(I),z=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",te)};Y.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=Y}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let Y=0;Y<6;Y++)we(b.__webglFramebuffer[Y],I,Y);else{let Y=I.texture.mipmaps;Y&&Y.length>0?we(b.__webglFramebuffer[0],I,0):we(b.__webglFramebuffer,I,0)}else if(z){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),Ce(b.__webglDepthbuffer[Y],I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,K)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ce(b.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(I,b,z){let Y=i.get(I);b!==void 0&&oe(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&he(I)}function ze(I){let b=I.texture,z=i.get(I),Y=i.get(b);I.addEventListener("dispose",A);let te=I.textures,K=I.isWebGLCubeRenderTarget===!0,Ie=te.length>1;if(Ie||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[xe]=[];for(let Be=0;Be<b.mipmaps.length;Be++)z.__webglFramebuffer[xe][Be]=n.createFramebuffer()}else z.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let xe=0;xe<b.mipmaps.length;xe++)z.__webglFramebuffer[xe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let xe=0,Be=te.length;xe<Be;xe++){let ye=i.get(te[xe]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Ne(I)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let xe=0;xe<te.length;xe++){let Be=te[xe];z.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[xe]);let ye=s.convert(Be.format,Be.colorSpace),se=s.convert(Be.type),ee=y(Be.internalFormat,ye,se,Be.colorSpace,I.isXRRenderTarget===!0),Me=L(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ee,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,z.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),fe(n.TEXTURE_CUBE_MAP,b);for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)oe(z.__webglFramebuffer[xe][Be],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be);else oe(z.__webglFramebuffer[xe],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(b)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let xe=0,Be=te.length;xe<Be;xe++){let ye=te[xe],se=i.get(ye),ee=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,se.__webglTexture),fe(ee,ye),oe(z.__webglFramebuffer,I,ye,n.COLOR_ATTACHMENT0+xe,ee,0),m(ye)&&u(ee)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,Y.__webglTexture),fe(xe,b),b.mipmaps&&b.mipmaps.length>0)for(let Be=0;Be<b.mipmaps.length;Be++)oe(z.__webglFramebuffer[Be],I,b,n.COLOR_ATTACHMENT0,xe,Be);else oe(z.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,xe,0);m(b)&&u(xe),t.unbindTexture()}I.depthBuffer&&he(I)}function ie(I){let b=I.textures;for(let z=0,Y=b.length;z<Y;z++){let te=b[z];if(m(te)){let K=_(I),Ie=i.get(te).__webglTexture;t.bindTexture(K,Ie),u(K),t.unbindTexture()}}}let le=[],re=[];function ue(I){if(I.samples>0){if(Ne(I)===!1){let b=I.textures,z=I.width,Y=I.height,te=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(I),xe=b.length>1;if(xe)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Be=I.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[ye]);let se=i.get(b[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,z,Y,0,0,z,Y,te,n.NEAREST),l===!0&&(le.length=0,re.length=0,le.push(n.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.resolveDepthBuffer===!1&&(le.push(K),re.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[ye]);let se=i.get(b[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function L(I){return Math.min(r.maxSamples,I.samples)}function Ne(I){let b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ce(I){let b=a.render.frame;f.get(I)!==b&&(f.set(I,b),I.update())}function Pe(I,b){let z=I.colorSpace,Y=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Xr&&z!==qi&&(dt.getTransfer(z)===xt?(Y!==Tn||te!==Un)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",z)),b}function me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=U,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=rt,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Ne,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Bv(n,e){function t(i,r=qi){let s,a=dt.getTransfer(r);if(i===Un)return n.UNSIGNED_BYTE;if(i===Jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===du)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return n.BYTE;if(i===uu)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===Nn)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Ci)return n.HALF_FLOAT;if(i===pu)return n.ALPHA;if(i===mu)return n.RGB;if(i===Tn)return n.RGBA;if(i===yi)return n.DEPTH_COMPONENT;if(i===_r)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===jl)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Ql)return n.RG_INTEGER;if(i===ec)return n.RGBA_INTEGER;if(i===to||i===no||i===io||i===ro)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===nc||i===ic||i===rc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===ac||i===oc||i===lc||i===cc||i===fc||i===uc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sc||i===ac)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===oc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===lc)return s.COMPRESSED_R11_EAC;if(i===cc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fc)return s.COMPRESSED_RG11_EAC;if(i===uc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===Sc||i===bc||i===wc||i===Tc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Ec||i===Cc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ac)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gt({vertexShader:kv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends Wi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new Nu,u={},_=t.getContextAttributes(),y=null,v=null,w=[],S=[],A=new be,M=null,T=new cn;T.viewport=new Rt;let F=new cn;F.viewport=new Rt;let C=[T,F],U=new Wl,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=w[J];return ne===void 0&&(ne=new Bs,w[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=w[J];return ne===void 0&&(ne=new Bs,w[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=w[J];return ne===void 0&&(ne=new Bs,w[J]=ne),ne.getHandSpace()};function D(J){let ne=S.indexOf(J.inputSource);if(ne===-1)return;let oe=w[ne];oe!==void 0&&(oe.update(J.inputSource,J.frame,c||a),oe.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",k);for(let J=0;J<w.length;J++){let ne=S[J];ne!==null&&(S[J]=null,w[J].disconnect(ne))}R=null,P=null,m.reset();for(let J in u)delete u[J];e.setRenderTarget(y),h=null,d=null,p=null,r=null,v=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",N),r.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Ce=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?_r:yi,Ce=_.stencil?Ws:Nn);let he={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new gn(d.textureWidth,d.textureHeight,{format:Tn,type:Un,depthTexture:new wi(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new gn(h.framebufferWidth,h.framebufferHeight,{format:Tn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(J){for(let ne=0;ne<J.removed.length;ne++){let oe=J.removed[ne],Ce=S.indexOf(oe);Ce>=0&&(S[Ce]=null,w[Ce].disconnect(oe))}for(let ne=0;ne<J.added.length;ne++){let oe=J.added[ne],Ce=S.indexOf(oe);if(Ce===-1){for(let he=0;he<w.length;he++)if(he>=S.length){S.push(oe),Ce=he;break}else if(S[he]===null){S[he]=oe,Ce=he;break}if(Ce===-1)break}let we=w[Ce];we&&we.connect(oe)}}let H=new B,q=new B;function j(J,ne,oe){H.setFromMatrixPosition(ne.matrixWorld),q.setFromMatrixPosition(oe.matrixWorld);let Ce=H.distanceTo(q),we=ne.projectionMatrix.elements,he=oe.projectionMatrix.elements,rt=we[14]/(we[10]-1),ze=we[14]/(we[10]+1),ie=(we[9]+1)/we[5],le=(we[9]-1)/we[5],re=(we[8]-1)/we[0],ue=(he[8]+1)/he[0],L=rt*re,Ne=rt*ue,ce=Ce/(-re+ue),Pe=ce*-re;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Pe),J.translateZ(ce),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let me=rt+ce,I=ze+ce,b=L-Pe,z=Ne+(Ce-Pe),Y=ie*ze/I*me,te=le*ze/I*me;J.projectionMatrix.makePerspective(b,z,Y,te,me,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ae(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ne=J.near,oe=J.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),U.near=F.near=T.near=ne,U.far=F.far=T.far=oe,(R!==U.near||P!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,P=U.far),U.layers.mask=J.layers.mask|6,T.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Ce=J.parent,we=U.cameras;ae(U,Ce);for(let he=0;he<we.length;he++)ae(we[he],Ce);we.length===2?j(U,T,F):U.projectionMatrix.copy(T.projectionMatrix),fe(J,U,Ce)};function fe(J,ne,oe){oe===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(oe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(J){return u[J]};let ge=null;function Xe(J,ne){if(f=ne.getViewerPose(c||a),g=ne,f!==null){let oe=f.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Ce=!1;oe.length!==U.cameras.length&&(U.cameras.length=0,Ce=!0);for(let ze=0;ze<oe.length;ze++){let ie=oe[ze],le=null;if(h!==null)le=h.getViewport(ie);else{let ue=p.getViewSubImage(d,ie);le=ue.viewport,ze===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let re=C[ze];re===void 0&&(re=new cn,re.layers.enable(ze),re.viewport=new Rt,C[ze]=re),re.matrix.fromArray(ie.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ie.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(le.x,le.y,le.width,le.height),ze===0&&(U.matrix.copy(re.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ce===!0&&U.cameras.push(re)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let ze=p.getDepthInformation(oe[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,r.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let ze=0;ze<oe.length;ze++){let ie=oe[ze].camera;if(ie){let le=u[ie];le||(le=new za,u[ie]=le);let re=p.getCameraImage(ie);le.sourceTexture=re}}}}for(let oe=0;oe<w.length;oe++){let Ce=S[oe],we=w[oe];Ce!==null&&we!==void 0&&we.update(Ce,ne,c||a)}ge&&ge(J,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let He=new Hp;He.setAnimationLoop(Xe),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}},rs=new Si,Vv=new St;function Gv(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,vu(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,_,y,v){u.isMeshBasicMaterial?s(m,u):u.isMeshLambertMaterial?(s(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(m,u),p(m,u)):u.isMeshPhongMaterial?(s(m,u),f(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(m,u),d(m,u),u.isMeshPhysicalMaterial&&h(m,u,v)):u.isMeshMatcapMaterial?(s(m,u),g(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),x(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,_,y):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===vn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===vn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=e.get(u),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,rs.copy(v),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(rs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,_,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=y*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function h(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let _=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Hv(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(g(_),v=f(_),r[_.id]=v,_.addEventListener("dispose",m));let w=y.program;i.updateUBOMapping(_,w);let S=e.render.frame;s[_.id]!==S&&(d(_),s[_.id]=S)}function f(_){let y=p();_.__bindingPointIndex=y;let v=n.createBuffer(),w=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function p(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],v=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,A=v.length;S<A;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let T=0,F=M.length;T<F;T++){let C=M[T];if(h(C,S,T,w)===!0){let U=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],P=0;for(let D=0;D<R.length;D++){let N=R[D],k=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,U+P,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,P),P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,v,w){let S=_.value,A=y+"_"+v;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{let M=w[A];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return w[A]=S,!0}else if(M.equals(S)===!1)return M.copy(S),!0}return!1}function g(_){let y=_.uniforms,v=0,w=16;for(let A=0,M=y.length;A<M;A++){let T=Array.isArray(y[A])?y[A]:[y[A]];for(let F=0,C=T.length;F<C;F++){let U=T[F],R=Array.isArray(U.value)?U.value:[U.value];for(let P=0,D=R.length;P<D;P++){let N=R[P],k=x(N),H=v%w,q=H%k.boundary,j=H+q;v+=q,j!==0&&w-j<k.storage&&(v+=w-j),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=k.storage}}}let S=v%w;return S>0&&(v+=w-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ye("WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function u(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}var Wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Xv(){return Ri===null&&(Ri=new Zr(Wv,16,16,ts,Ci),Ri.name="DFG_LUT",Ri.minFilter=qt,Ri.magFilter=qt,Ri.wrapS=vi,Ri.wrapT=vi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var kc=class{constructor(e={}){let{canvas:t=fp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Un}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=h,m=new Set([ec,Ql,jl]),u=new Set([Un,Nn,Hs,Ws,Jl,Kl]),_=new Uint32Array(4),y=new Int32Array(4),v=null,w=null,S=[],A=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,F=!1;this._outputColorSpace=Ln;let C=0,U=0,R=null,P=-1,D=null,N=new Rt,k=new Rt,H=null,q=new ht(0),j=0,ae=t.width,fe=t.height,ge=1,Xe=null,He=null,J=new Rt(0,0,ae,fe),ne=new Rt(0,0,ae,fe),oe=!1,Ce=new Oa,we=!1,he=!1,rt=new St,ze=new B,ie=new Rt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ue(){return R===null?ge:1}let L=i;function Ne(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Tt,!1),L===null){let G="webgl2";if(L=Ne(G,E),L===null)throw Ne(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw qe("WebGLRenderer: "+E.message),E}let ce,Pe,me,I,b,z,Y,te,K,Ie,xe,Be,ye,se,ee,Me,Re,Se,Ke,V,_e,ve,De;function de(){ce=new Q1(L),ce.init(),_e=new Bv(L,ce),Pe=new X1(L,ce,e,_e),me=new Nv(L,ce),Pe.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),I=new n_(L),b=new Sv,z=new Ov(L,ce,me,b,Pe,_e,I),Y=new j1(T),te=new o0(L),ve=new H1(L,te),K=new e_(L,te,I,ve),Ie=new r_(L,K,te,ve,I),Se=new i_(L,Pe,z),ee=new q1(b),xe=new Mv(T,Y,ce,Pe,ve,ee),Be=new Gv(T,b),ye=new wv,se=new Pv(ce),Re=new G1(T,Y,me,Ie,g,l),Me=new Uv(T,Ie,Pe),De=new Hv(L,I,Pe,me),Ke=new W1(L,ce,I),V=new t_(L,ce,I),I.programs=xe.programs,T.capabilities=Pe,T.extensions=ce,T.properties=b,T.renderLists=ye,T.shadowMap=Me,T.state=me,T.info=I}de(),x!==Un&&(M=new a_(x,t.width,t.height,r,s));let Q=new Ou(T,L);this.xr=Q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(E){E!==void 0&&(ge=E,this.setSize(ae,fe,!1))},this.getSize=function(E){return E.set(ae,fe)},this.setSize=function(E,G,Z=!0){if(Q.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=E,fe=G,t.width=Math.floor(E*ge),t.height=Math.floor(G*ge),Z===!0&&(t.style.width=E+"px",t.style.height=G+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(ae*ge,fe*ge).floor()},this.setDrawingBufferSize=function(E,G,Z){ae=E,fe=G,ge=Z,t.width=Math.floor(E*Z),t.height=Math.floor(G*Z),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(x===Un){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(J)},this.setViewport=function(E,G,Z,X){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,G,Z,X),me.viewport(N.copy(J).multiplyScalar(ge).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,G,Z,X){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,G,Z,X),me.scissor(k.copy(ne).multiplyScalar(ge).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){me.setScissorTest(oe=E)},this.setOpaqueSort=function(E){Xe=E},this.setTransparentSort=function(E){He=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Z=!0){let X=0;if(E){let W=!1;if(R!==null){let Ae=R.texture.format;W=m.has(Ae)}if(W){let Ae=R.texture.type,Le=u.has(Ae),Ee=Re.getClearColor(),Oe=Re.getClearAlpha(),Ve=Ee.r,tt=Ee.g,at=Ee.b;Le?(_[0]=Ve,_[1]=tt,_[2]=at,_[3]=Oe,L.clearBufferuiv(L.COLOR,0,_)):(y[0]=Ve,y[1]=tt,y[2]=at,y[3]=Oe,L.clearBufferiv(L.COLOR,0,y))}else X|=L.COLOR_BUFFER_BIT}G&&(X|=L.DEPTH_BUFFER_BIT),Z&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Tt,!1),Re.dispose(),ye.dispose(),se.dispose(),b.dispose(),Y.dispose(),Ie.dispose(),ve.dispose(),De.dispose(),xe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Eh),Q.removeEventListener("sessionend",Ch),Er.stop()};function Ue(E){E.preventDefault(),xu("WebGLRenderer: Context Lost."),F=!0}function et(){xu("WebGLRenderer: Context Restored."),F=!1;let E=I.autoReset,G=Me.enabled,Z=Me.autoUpdate,X=Me.needsUpdate,W=Me.type;de(),I.autoReset=E,Me.enabled=G,Me.autoUpdate=Z,Me.needsUpdate=X,Me.type=W}function Tt(E){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function vt(E){let G=E.target;G.removeEventListener("dispose",vt),Di(G)}function Di(E){Fi(E),b.remove(E)}function Fi(E){let G=b.get(E).programs;G!==void 0&&(G.forEach(function(Z){xe.releaseProgram(Z)}),E.isShaderMaterial&&xe.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Z,X,W,Ae){G===null&&(G=le);let Le=W.isMesh&&W.matrixWorld.determinant()<0,Ee=zm(E,G,Z,X,W);me.setMaterial(X,Le);let Oe=Z.index,Ve=1;if(X.wireframe===!0){if(Oe=K.getWireframeAttribute(Z),Oe===void 0)return;Ve=2}let tt=Z.drawRange,at=Z.attributes.position,Ge=tt.start*Ve,yt=(tt.start+tt.count)*Ve;Ae!==null&&(Ge=Math.max(Ge,Ae.start*Ve),yt=Math.min(yt,(Ae.start+Ae.count)*Ve)),Oe!==null?(Ge=Math.max(Ge,0),yt=Math.min(yt,Oe.count)):at!=null&&(Ge=Math.max(Ge,0),yt=Math.min(yt,at.count));let Bt=yt-Ge;if(Bt<0||Bt===1/0)return;ve.setup(W,X,Ee,Z,Oe);let Ut,Mt=Ke;if(Oe!==null&&(Ut=te.get(Oe),Mt=V,Mt.setIndex(Ut)),W.isMesh)X.wireframe===!0?(me.setLineWidth(X.wireframeLinewidth*ue()),Mt.setMode(L.LINES)):Mt.setMode(L.TRIANGLES);else if(W.isLine){let an=X.linewidth;an===void 0&&(an=1),me.setLineWidth(an*ue()),W.isLineSegments?Mt.setMode(L.LINES):W.isLineLoop?Mt.setMode(L.LINE_LOOP):Mt.setMode(L.LINE_STRIP)}else W.isPoints?Mt.setMode(L.POINTS):W.isSprite&&Mt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ia("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let an=W._multiDrawStarts,ke=W._multiDrawCounts,Cn=W._multiDrawCount,pt=Oe?te.get(Oe).bytesPerElement:1,Kn=b.get(X).currentProgram.getUniforms();for(let di=0;di<Cn;di++)Kn.setValue(L,"_gl_DrawID",di),Mt.render(an[di]/pt,ke[di])}else if(W.isInstancedMesh)Mt.renderInstances(Ge,Bt,W.count);else if(Z.isInstancedBufferGeometry){let an=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ke=Math.min(Z.instanceCount,an);Mt.renderInstances(Ge,Bt,ke)}else Mt.render(Ge,Bt)};function Ah(E,G,Z){E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,bo(E,G,Z),E.side=Hi,E.needsUpdate=!0,bo(E,G,Z),E.side=yn):bo(E,G,Z)}this.compile=function(E,G,Z=null){Z===null&&(Z=E),w=se.get(Z),w.init(G),A.push(w),Z.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights();let X=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ae=W.material;if(Ae)if(Array.isArray(Ae))for(let Le=0;Le<Ae.length;Le++){let Ee=Ae[Le];Ah(Ee,Z,W),X.add(Ee)}else Ah(Ae,Z,W),X.add(Ae)}),w=A.pop(),X},this.compileAsync=function(E,G,Z=null){let X=this.compile(E,G,Z);return new Promise(W=>{function Ae(){if(X.forEach(function(Le){b.get(Le).currentProgram.isReady()&&X.delete(Le)}),X.size===0){W(E);return}setTimeout(Ae,10)}ce.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ef=null;function km(E){ef&&ef(E)}function Eh(){Er.stop()}function Ch(){Er.start()}let Er=new Hp;Er.setAnimationLoop(km),typeof self<"u"&&Er.setContext(self),this.setAnimationLoop=function(E){ef=E,Q.setAnimationLoop(E),E===null?Er.stop():Er.start()},Q.addEventListener("sessionstart",Eh),Q.addEventListener("sessionend",Ch),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;let Z=Q.enabled===!0&&Q.isPresenting===!0,X=M!==null&&(R===null||Z)&&M.begin(T,R);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,G,R),w=se.get(E,A.length),w.init(G),A.push(w),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ce.setFromProjectionMatrix(rt,ri,G.reversedDepth),he=this.localClippingEnabled,we=ee.init(this.clippingPlanes,he),v=ye.get(E,S.length),v.init(),S.push(v),Q.enabled===!0&&Q.isPresenting===!0){let Le=T.xr.getDepthSensingMesh();Le!==null&&tf(Le,G,-1/0,T.sortObjects)}tf(E,G,0,T.sortObjects),v.finish(),T.sortObjects===!0&&v.sort(Xe,He),re=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,re&&Re.addToRenderList(v,E),this.info.render.frame++,we===!0&&ee.beginShadows();let W=w.state.shadowsArray;if(Me.render(W,E,G),we===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),(X&&M.hasRenderPass())===!1){let Le=v.opaque,Ee=v.transmissive;if(w.setupLights(),G.isArrayCamera){let Oe=G.cameras;if(Ee.length>0)for(let Ve=0,tt=Oe.length;Ve<tt;Ve++){let at=Oe[Ve];Ph(Le,Ee,E,at)}re&&Re.render(E);for(let Ve=0,tt=Oe.length;Ve<tt;Ve++){let at=Oe[Ve];Rh(v,E,at,at.viewport)}}else Ee.length>0&&Ph(Le,Ee,E,G),re&&Re.render(E),Rh(v,E,G)}R!==null&&U===0&&(z.updateMultisampleRenderTarget(R),z.updateRenderTargetMipmap(R)),X&&M.end(T),E.isScene===!0&&E.onAfterRender(T,E,G),ve.resetDefaultState(),P=-1,D=null,A.pop(),A.length>0?(w=A[A.length-1],we===!0&&ee.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function tf(E,G,Z,X){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ce.intersectsSprite(E)){X&&ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(rt);let Le=Ie.update(E),Ee=E.material;Ee.visible&&v.push(E,Le,Ee,Z,ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ce.intersectsObject(E))){let Le=Ie.update(E),Ee=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ie.copy(E.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ie.copy(Le.boundingSphere.center)),ie.applyMatrix4(E.matrixWorld).applyMatrix4(rt)),Array.isArray(Ee)){let Oe=Le.groups;for(let Ve=0,tt=Oe.length;Ve<tt;Ve++){let at=Oe[Ve],Ge=Ee[at.materialIndex];Ge&&Ge.visible&&v.push(E,Le,Ge,Z,ie.z,at)}}else Ee.visible&&v.push(E,Le,Ee,Z,ie.z,null)}}let Ae=E.children;for(let Le=0,Ee=Ae.length;Le<Ee;Le++)tf(Ae[Le],G,Z,X)}function Rh(E,G,Z,X){let{opaque:W,transmissive:Ae,transparent:Le}=E;w.setupLightsView(Z),we===!0&&ee.setGlobalState(T.clippingPlanes,Z),X&&me.viewport(N.copy(X)),W.length>0&&So(W,G,Z),Ae.length>0&&So(Ae,G,Z),Le.length>0&&So(Le,G,Z),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ph(E,G,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Ge=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new gn(1,1,{generateMipmaps:!0,type:Ge?Ci:Un,minFilter:Ei,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ae=w.state.transmissionRenderTarget[X.id],Le=X.viewport||N;Ae.setSize(Le.z*T.transmissionResolutionScale,Le.w*T.transmissionResolutionScale);let Ee=T.getRenderTarget(),Oe=T.getActiveCubeFace(),Ve=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor(q),j=T.getClearAlpha(),j<1&&T.setClearColor(16777215,.5),T.clear(),re&&Re.render(Z);let tt=T.toneMapping;T.toneMapping=oi;let at=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),we===!0&&ee.setGlobalState(T.clippingPlanes,X),So(E,Z,X),z.updateMultisampleRenderTarget(Ae),z.updateRenderTargetMipmap(Ae),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let yt=0,Bt=G.length;yt<Bt;yt++){let Ut=G[yt],{object:Mt,geometry:an,material:ke,group:Cn}=Ut;if(ke.side===yn&&Mt.layers.test(X.layers)){let pt=ke.side;ke.side=vn,ke.needsUpdate=!0,Ih(Mt,Z,X,an,ke,Cn),ke.side=pt,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(z.updateMultisampleRenderTarget(Ae),z.updateRenderTargetMipmap(Ae))}T.setRenderTarget(Ee,Oe,Ve),T.setClearColor(q,j),at!==void 0&&(X.viewport=at),T.toneMapping=tt}function So(E,G,Z){let X=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Ae=E.length;W<Ae;W++){let Le=E[W],{object:Ee,geometry:Oe,group:Ve}=Le,tt=Le.material;tt.allowOverride===!0&&X!==null&&(tt=X),Ee.layers.test(Z.layers)&&Ih(Ee,G,Z,Oe,tt,Ve)}}function Ih(E,G,Z,X,W,Ae){E.onBeforeRender(T,G,Z,X,W,Ae),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(T,G,Z,X,E,Ae),W.transparent===!0&&W.side===yn&&W.forceSinglePass===!1?(W.side=vn,W.needsUpdate=!0,T.renderBufferDirect(Z,G,X,W,E,Ae),W.side=Hi,W.needsUpdate=!0,T.renderBufferDirect(Z,G,X,W,E,Ae),W.side=yn):T.renderBufferDirect(Z,G,X,W,E,Ae),E.onAfterRender(T,G,Z,X,W,Ae)}function bo(E,G,Z){G.isScene!==!0&&(G=le);let X=b.get(E),W=w.state.lights,Ae=w.state.shadowsArray,Le=W.state.version,Ee=xe.getParameters(E,W.state,Ae,G,Z),Oe=xe.getProgramCacheKey(Ee),Ve=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;let tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=Y.get(E.envMap||X.environment,tt),X.envMapRotation=X.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",vt),Ve=new Map,X.programs=Ve);let at=Ve.get(Oe);if(at!==void 0){if(X.currentProgram===at&&X.lightsStateVersion===Le)return Dh(E,Ee),at}else Ee.uniforms=xe.getUniforms(E),E.onBeforeCompile(Ee,T),at=xe.acquireProgram(Ee,Oe),Ve.set(Oe,at),X.uniforms=Ee.uniforms;let Ge=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=ee.uniform),Dh(E,Ee),X.needsLights=Gm(E),X.lightsStateVersion=Le,X.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),X.currentProgram=at,X.uniformsList=null,at}function Lh(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Ys.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Dh(E,G){let Z=b.get(E);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function zm(E,G,Z,X,W){G.isScene!==!0&&(G=le),z.resetTextureUnits();let Ae=G.fog,Le=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,Ee=R===null?T.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xr,Oe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ve=Y.get(X.envMap||Le,Oe),tt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,at=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ge=!!Z.morphAttributes.position,yt=!!Z.morphAttributes.normal,Bt=!!Z.morphAttributes.color,Ut=oi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ut=T.toneMapping);let Mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,an=Mt!==void 0?Mt.length:0,ke=b.get(X),Cn=w.state.lights;if(we===!0&&(he===!0||E!==D)){let Kt=E===D&&X.id===P;ee.setState(X,E,Kt)}let pt=!1;X.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Cn.state.version||ke.outputColorSpace!==Ee||W.isBatchedMesh&&ke.batching===!1||!W.isBatchedMesh&&ke.batching===!0||W.isBatchedMesh&&ke.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ke.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ke.instancing===!1||!W.isInstancedMesh&&ke.instancing===!0||W.isSkinnedMesh&&ke.skinning===!1||!W.isSkinnedMesh&&ke.skinning===!0||W.isInstancedMesh&&ke.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ke.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ke.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ke.instancingMorph===!1&&W.morphTexture!==null||ke.envMap!==Ve||X.fog===!0&&ke.fog!==Ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==at||ke.morphTargets!==Ge||ke.morphNormals!==yt||ke.morphColors!==Bt||ke.toneMapping!==Ut||ke.morphTargetsCount!==an)&&(pt=!0):(pt=!0,ke.__version=X.version);let Kn=ke.currentProgram;pt===!0&&(Kn=bo(X,G,W));let di=!1,Cr=!1,ds=!1,wt=Kn.getUniforms(),tn=ke.uniforms;if(me.useProgram(Kn.program)&&(di=!0,Cr=!0,ds=!0),X.id!==P&&(P=X.id,Cr=!0),di||D!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),wt.setValue(L,"projectionMatrix",E.projectionMatrix),wt.setValue(L,"viewMatrix",E.matrixWorldInverse);let Ki=wt.map.cameraPosition;Ki!==void 0&&Ki.setValue(L,ze.setFromMatrixPosition(E.matrixWorld)),Pe.logarithmicDepthBuffer&&wt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&wt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),D!==E&&(D=E,Cr=!0,ds=!0)}if(ke.needsLights&&(Cn.state.directionalShadowMap.length>0&&wt.setValue(L,"directionalShadowMap",Cn.state.directionalShadowMap,z),Cn.state.spotShadowMap.length>0&&wt.setValue(L,"spotShadowMap",Cn.state.spotShadowMap,z),Cn.state.pointShadowMap.length>0&&wt.setValue(L,"pointShadowMap",Cn.state.pointShadowMap,z)),W.isSkinnedMesh){wt.setOptional(L,W,"bindMatrix"),wt.setOptional(L,W,"bindMatrixInverse");let Kt=W.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),wt.setValue(L,"boneTexture",Kt.boneTexture,z))}W.isBatchedMesh&&(wt.setOptional(L,W,"batchingTexture"),wt.setValue(L,"batchingTexture",W._matricesTexture,z),wt.setOptional(L,W,"batchingIdTexture"),wt.setValue(L,"batchingIdTexture",W._indirectTexture,z),wt.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&wt.setValue(L,"batchingColorTexture",W._colorsTexture,z));let Ji=Z.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&Se.update(W,Z,Kn),(Cr||ke.receiveShadow!==W.receiveShadow)&&(ke.receiveShadow=W.receiveShadow,wt.setValue(L,"receiveShadow",W.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(tn.envMapIntensity.value=G.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Xv()),Cr&&(wt.setValue(L,"toneMappingExposure",T.toneMappingExposure),ke.needsLights&&Vm(tn,ds),Ae&&X.fog===!0&&Be.refreshFogUniforms(tn,Ae),Be.refreshMaterialUniforms(tn,X,ge,fe,w.state.transmissionRenderTarget[E.id]),Ys.upload(L,Lh(ke),tn,z)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ys.upload(L,Lh(ke),tn,z),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&wt.setValue(L,"center",W.center),wt.setValue(L,"modelViewMatrix",W.modelViewMatrix),wt.setValue(L,"normalMatrix",W.normalMatrix),wt.setValue(L,"modelMatrix",W.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Kt=X.uniformsGroups;for(let Ki=0,ps=Kt.length;Ki<ps;Ki++){let Fh=Kt[Ki];De.update(Fh,Kn),De.bind(Fh,Kn)}}return Kn}function Vm(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Gm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,G,Z){let X=b.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),b.get(E.texture).__webglTexture=G,b.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let Z=b.get(E);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0};let Hm=L.createFramebuffer();this.setRenderTarget=function(E,G=0,Z=0){R=E,C=G,U=Z;let X=null,W=!1,Ae=!1;if(E){let Ee=b.get(E);if(Ee.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(L.FRAMEBUFFER,Ee.__webglFramebuffer),N.copy(E.viewport),k.copy(E.scissor),H=E.scissorTest,me.viewport(N),me.scissor(k),me.setScissorTest(H),P=-1;return}else if(Ee.__webglFramebuffer===void 0)z.setupRenderTarget(E);else if(Ee.__hasExternalTextures)z.rebindTextures(E,b.get(E.texture).__webglTexture,b.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let tt=E.depthTexture;if(Ee.__boundDepthTexture!==tt){if(tt!==null&&b.has(tt)&&(E.width!==tt.image.width||E.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(E)}}let Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ae=!0);let Ve=b.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?X=Ve[G][Z]:X=Ve[G],W=!0):E.samples>0&&z.useMultisampledRTT(E)===!1?X=b.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?X=Ve[Z]:X=Ve,N.copy(E.viewport),k.copy(E.scissor),H=E.scissorTest}else N.copy(J).multiplyScalar(ge).floor(),k.copy(ne).multiplyScalar(ge).floor(),H=oe;if(Z!==0&&(X=Hm),me.bindFramebuffer(L.FRAMEBUFFER,X)&&me.drawBuffers(E,X),me.viewport(N),me.scissor(k),me.setScissorTest(H),W){let Ee=b.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,Z)}else if(Ae){let Ee=G;for(let Oe=0;Oe<E.textures.length;Oe++){let Ve=b.get(E.textures[Oe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,Z,Ee)}}else if(E!==null&&Z!==0){let Ee=b.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,Z)}P=-1},this.readRenderTargetPixels=function(E,G,Z,X,W,Ae,Le,Ee=0){if(!(E&&E.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe){me.bindFramebuffer(L.FRAMEBUFFER,Oe);try{let Ve=E.textures[Ee],tt=Ve.format,at=Ve.type;if(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee),!Pe.textureFormatReadable(tt)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(at)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-X&&Z>=0&&Z<=E.height-W&&L.readPixels(G,Z,X,W,_e.convert(tt),_e.convert(at),Ae)}finally{let Ve=R!==null?b.get(R).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,G,Z,X,W,Ae,Le,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe)if(G>=0&&G<=E.width-X&&Z>=0&&Z<=E.height-W){me.bindFramebuffer(L.FRAMEBUFFER,Oe);let Ve=E.textures[Ee],tt=Ve.format,at=Ve.type;if(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee),!Pe.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.bufferData(L.PIXEL_PACK_BUFFER,Ae.byteLength,L.STREAM_READ),L.readPixels(G,Z,X,W,_e.convert(tt),_e.convert(at),0);let yt=R!==null?b.get(R).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,yt);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await hp(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ae),L.deleteBuffer(Ge),L.deleteSync(Bt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,Z=0){let X=Math.pow(2,-Z),W=Math.floor(E.image.width*X),Ae=Math.floor(E.image.height*X),Le=G!==null?G.x:0,Ee=G!==null?G.y:0;z.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Le,Ee,W,Ae),me.unbindTexture()};let Wm=L.createFramebuffer(),Xm=L.createFramebuffer();this.copyTextureToTexture=function(E,G,Z=null,X=null,W=0,Ae=0){let Le,Ee,Oe,Ve,tt,at,Ge,yt,Bt,Ut=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(Z!==null)Le=Z.max.x-Z.min.x,Ee=Z.max.y-Z.min.y,Oe=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,tt=Z.min.y,at=Z.isBox3?Z.min.z:0;else{let tn=Math.pow(2,-W);Le=Math.floor(Ut.width*tn),Ee=Math.floor(Ut.height*tn),E.isDataArrayTexture?Oe=Ut.depth:E.isData3DTexture?Oe=Math.floor(Ut.depth*tn):Oe=1,Ve=0,tt=0,at=0}X!==null?(Ge=X.x,yt=X.y,Bt=X.z):(Ge=0,yt=0,Bt=0);let Mt=_e.convert(G.format),an=_e.convert(G.type),ke;G.isData3DTexture?(z.setTexture3D(G,0),ke=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(z.setTexture2DArray(G,0),ke=L.TEXTURE_2D_ARRAY):(z.setTexture2D(G,0),ke=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let Cn=L.getParameter(L.UNPACK_ROW_LENGTH),pt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Kn=L.getParameter(L.UNPACK_SKIP_PIXELS),di=L.getParameter(L.UNPACK_SKIP_ROWS),Cr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ut.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ut.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,at);let ds=E.isDataArrayTexture||E.isData3DTexture,wt=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let tn=b.get(E),Ji=b.get(G),Kt=b.get(tn.__renderTarget),Ki=b.get(Ji.__renderTarget);me.bindFramebuffer(L.READ_FRAMEBUFFER,Kt.__webglFramebuffer),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let ps=0;ps<Oe;ps++)ds&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(E).__webglTexture,W,at+ps),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(G).__webglTexture,Ae,Bt+ps)),L.blitFramebuffer(Ve,tt,Le,Ee,Ge,yt,Le,Ee,L.DEPTH_BUFFER_BIT,L.NEAREST);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||b.has(E)){let tn=b.get(E),Ji=b.get(G);me.bindFramebuffer(L.READ_FRAMEBUFFER,Wm),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xm);for(let Kt=0;Kt<Oe;Kt++)ds?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tn.__webglTexture,W,at+Kt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tn.__webglTexture,W),wt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ji.__webglTexture,Ae,Bt+Kt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ji.__webglTexture,Ae),W!==0?L.blitFramebuffer(Ve,tt,Le,Ee,Ge,yt,Le,Ee,L.COLOR_BUFFER_BIT,L.NEAREST):wt?L.copyTexSubImage3D(ke,Ae,Ge,yt,Bt+Kt,Ve,tt,Le,Ee):L.copyTexSubImage2D(ke,Ae,Ge,yt,Ve,tt,Le,Ee);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else wt?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(ke,Ae,Ge,yt,Bt,Le,Ee,Oe,Mt,an,Ut.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(ke,Ae,Ge,yt,Bt,Le,Ee,Oe,Mt,Ut.data):L.texSubImage3D(ke,Ae,Ge,yt,Bt,Le,Ee,Oe,Mt,an,Ut):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ae,Ge,yt,Le,Ee,Mt,an,Ut.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ae,Ge,yt,Ut.width,Ut.height,Mt,Ut.data):L.texSubImage2D(L.TEXTURE_2D,Ae,Ge,yt,Le,Ee,Mt,an,Ut);L.pixelStorei(L.UNPACK_ROW_LENGTH,Cn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Kn),L.pixelStorei(L.UNPACK_SKIP_ROWS,di),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Cr),Ae===0&&G.generateMipmaps&&L.generateMipmap(ke),me.unbindTexture()},this.initRenderTarget=function(E){b.get(E).__webglFramebuffer===void 0&&z.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?z.setTextureCube(E,0):E.isData3DTexture?z.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?z.setTexture2DArray(E,0):z.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){C=0,U=0,R=null,me.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var{sin:Yi,cos:Zp,PI:Js,exp:Bu}=Math,lo=(n,e)=>mt(n,pe(e));function Jp(n,e,t,i,r,s){let a=i?t.skin("#a5373e",.55,.68,.4,.89,1,5):t.skin("#d09f99",.62,.84,.53,.92,1,5),o=i?.068:.113,l=46,c=22;function f(w){let S=new si(1,1,c,l),A=new _t(S,a);return A.frustumCulled=!1,w.add(A),A}let p=[f(n),f(e),f(n)],d=new B,h=new B,g=new B,x=new St,m=[0,0,0],u=0;function _(w,S){d.fromArray(lo(w,S+.033)).sub(new B(...lo(w,S-.033))).normalize(),h.set(-d.y,d.x,0).normalize(),g.crossVectors(d,h)}function y(w,S,A,M,T){let F=w.geometry,C=F.attributes.position,U=0;for(let R=0;R<=l;R++){let P=A+(M-A)*R/l,D=lo(S,P);_(S,P);let N=Bu(-((P-Pr)**2)*92),k=Yi(P*Js)*Yi(P*Js*2.1+i)*.033+T*.027*u*N,H=0;for(let j=0;j<3;j++)H+=m[j]*Bu(-((P-Rr[j])**2)*1550);let q=o*(1+.29*Zp(Js*P*2)+.043*Yi(31*P+i)+.037*Yi(49*P));for(let j=0;j<=c;j++){let ae=j*Js*2/c,fe=q*(1+.035*Yi(3*ae+P*19)+.014*Yi(7*ae+39*P)),ge=Zp(ae)*fe*(1+.23*H)+k,Xe=Yi(ae)*fe*(1-.57*H);C.setXYZ(U++,D[0]+ge*h.x+Xe*g.x,D[1]+ge*h.y+Xe*g.y,D[2]+Xe*g.z)}}C.needsUpdate=!0,F.computeVertexNormals()}let v="";return(w,S,A)=>{let M=w.branch(i),T=w.progress("cut",i)>0,F=A?1:1-Bu(-S*21);u+=(Number(T)-u)*F;for(let R=0;R<3;R++)m[R]+=(+(w.progress("clip",i,R)>0)-m[R])*F;let C=M[0].concat(m,u,Number(T)).map(R=>R.toFixed(3)).join();if(C===v&&!A)return;v=C,p[0].visible=!T,p[1].visible=p[2].visible=T,T||y(p[0],M,0,1,0);let U=.006+.061*u;T&&(y(p[1],M,0,Pr-U,-1),y(p[2],M,Pr+U,1,1)),r.forEach((R,P)=>{if(R.visible=T,!T)return;let D=Pr+(P?U:-U);R.position.fromArray(lo(M,D)),_(M,D),R.quaternion.setFromRotationMatrix(x.makeBasis(d,h,g)),R.scale.set(.018,o*.71,o*.7)}),s.forEach((R,P)=>{let D=Rr[P];R.visible=m[P]>.015,R.visible&&(_(M,D),R.position.fromArray(lo(M,D)).addScaledVector(h,Yi(D*Js)*Yi(D*Js*2.1+i)*.033),R.quaternion.setFromRotationMatrix(x.makeBasis(d,h,g)),R.scale.z=1.15-.54*m[P])})}}function as(n=74){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var Bn=as();function qv(){let e=new Uint8Array(4194304);for(let i=0;i<4;i++){let r=[12,55,210,740][i],s=Float32Array.from({length:r*r},Bn),a=o=>o*o*(3-2*o);for(let o=0;o<1024;o++){let l=o*r/1024,c=l|0,f=a(l-c),p=c*r,d=(c+1)%r*r;for(let h=0;h<1024;h++){let g=h*r/1024,x=g|0,m=(x+1)%r,u=a(g-x);e[(o*1024+h)*4+i]=255*((s[p+x]*(1-u)+s[p+m]*u)*(1-f)+(s[d+x]*(1-u)+s[d+m]*u)*f)}}}let t=new Zr(e,1024,1024,Tn);return t.wrapS=t.wrapT=Wr,t.generateMipmaps=!0,t.magFilter=qt,t.minFilter=Ei,t.needsUpdate=!0,t}function Yv(){let n=document.createElement("canvas"),e=2048;n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="white",t.fillRect(0,0,e,e),t.lineCap="round";function i(s,a,o,l,c,f){let p=Math.ceil(c/10),d=0;for(let h=0;h<p;h++){let g=l*(1-h/p*.84);d=d*.61+(Bn()-.5)*.19,o+=d+(Bn()-.5)*.24;let x=s+Math.cos(o)*10,m=a+Math.sin(o)*10;t.beginPath(),t.moveTo(s,a),t.lineTo(x,m),t.lineWidth=g*2.7,t.strokeStyle="rgba(80,20,10,.095)",t.stroke(),t.lineWidth=g,t.strokeStyle="rgba(40,0,0,.48)",t.stroke(),s=x,a=m,f&&h>2&&Bn()<.1&&i(s,a,o+(Bn()<.5?1:-1)*(.46+Bn()*.82),g*.67,(.2+.55*Bn())*c,f-1)}}for(let s=0;s<95;s++)i(Bn()*e,Bn()*e,Bn()*6.28,1.7+Bn()*7.2,170+390*Bn(),3);let r=new ka(n);return r.wrapS=r.wrapT=Wr,r.anisotropy=4,r}var $p=`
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
}`,Zv=$p.replace("void main()",`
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
  gl_Position=`),Jv=`varying vec3 pos, norm;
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
`,Kv=`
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
}`,Kp=n=>new ht(n).convertLinearToSRGB();function jp(){let n=qv(),e=Yv(),t=new B,i=new B,r=new B,s={value:1};function a(l,c=1,f=1,p=.4,d=1,h=1,g=0){let x={strength:s};for(let[m,u]of Object.entries({noiseTex:n,veins:e,tint:Kp(l),style:new Rt(c,f,p,d),seed:Bn(),mid:t,markA:i,markB:r,alpha:h,tissue:g,film:h<1?1:0}))x[m]={value:u};return new Gt({vertexShader:Zv,fragmentShader:Jv,uniforms:x,side:yn,transparent:h<1,depthWrite:h===1})}function o(l="#ecedf1",c=.97){return new Gt({vertexShader:$p,fragmentShader:Kv,uniforms:{tint:{value:Kp(l)},polish:{value:c}},side:yn})}return{skin:a,steel:o,mid:t,markA:i,markB:r,power:s}}var{sin:lt,cos:yr,PI:kn,exp:Ks}=Math,co=n=>(n=pe(n),n*n*(3-2*n)),zn=as(83);function $e(n,e,t,i){let r=new si(1,1,t,i),s=new _t(r,e);return s.frustumCulled=!1,n.add(s),s.setShape=a=>{let o=r.attributes.position,l=0;for(let c=0;c<=i;c++)for(let f=0;f<=t;f++)o.setXYZ(l++,...a(f/t,1-c/i));o.needsUpdate=!0,r.computeVertexNormals()},s}function em(n,e){let t=$e(n,e,224,90),i=Array.from({length:65},()=>[zn()*8-4,zn()*2.4,.055+.28*zn(),.04+.07*zn()]);return t.setShape((r,s)=>{let a=-4.15+8.48*r,o=(s-.59)*kn*1.48,l=Math.sin(o),c=Math.cos(o),f=.045*lt(6*a+3*c)+.065*yr(4*a+l*2)+.036*lt(14*a+c*2+l),p=1+.023*lt(a*9+lt(l*6))+.02*yr(13*a+2*l)*lt(22*l+7*a)+.024*lt(24*a+3*l+lt(l*7)),d=0;for(let[g,x,m,u]of i)d+=u*Ks(-((g-a)**2+(x-o)**2)/(m*m));let h=p+d;return[a+.065*lt(o*3+a*1.6),-2.56-.116*a+.9*h*l+f,.74+.84*h*c]}),t}function Qp(n,e,t){let i=mt(n,e),r=(1-e)**1.65;return i.map((s,a)=>s+r*t[a])}function tm(n,e){let t=e.skin("#d99683",1.28,.46,1.11,1.12,1,4),i=e.skin("#e9af86",1.1,.53,.87,1.06,1,4),r=e.skin("#f9ccb2",1.1,.53,.85,.93,.38,4),s=e.skin("#efb178",1.1,.74,.42,.7,1,2),a=[i,t].map(u=>[$e(n,u,84,23),$e(n,r,80,6)]),o=new Xi(new _n(1,10,8),s,106),l=new en,c=Array.from({length:o.count},()=>[zn(),zn(),zn()*.031+.012,zn()>.48?1:0]);o.frustumCulled=!1,n.add(o);let f=Array.from({length:20},(u,_)=>({t:.08+.84*(_+.3*zn())/20,width:.002+zn()*.006,mesh:$e(n,r,2,7)})),p=(u,_,y,v=0)=>{let w=pe(u*.995),S=Qp(pi[0],w,d),A=Qp(pi[1],w,d),M=y?1:-1,T=lt(kn*w)**.46,F=co((h*1.32-w+.075)/.29)*co((w-.03)*12)*co((.974-w)*10),C=.018*lt(21*u+2*_)*yr(15*_+34*u)+.011*lt(49*u+13*_)+.013*lt(67*u-5*_),U=F*(.57+.038*lt(13*u)+C),R=.5+M*(U+_*(.59-.29*F)+v*.032),P=gt(S,A,R),D=.15*Ks(-((u-h)**2)*90)*lt(h*kn),N=Ks(-150*(u-.09)**2)+Ks(-70*(u-.86)**2),k=(1-F)*T*(.42+.06*yr(w*18))+.27*N;P[0]+=-.11+u*.18+M*(.12*_+.044*F)*T+C*.73,P[1]+=M*((.68-.39*y)*_+F*(-.014+.021*N+.011*lt(29*u)))*T,P[2]+=(k+.14+D)*(1-_)-_*_*.44+C*T*.87+.017*lt(14*_+7*w)+.014*v,P[2]+=.31*_*(1-y)+.087*_*y,P[0]+=(1-y)*_*.64,P[1]-=.29*_*(1-y),P[2]-=.15*F*y*co((u-.7)*6),P[1]-=(1-x)*(.44+.23*u),P[0]+=(1-g)*.82*(1-u),P[2]-=(1-x)*.68;let H=m*(1-co(u));return P[0]+=1.19*H,P[1]-=H*(.68+.31*y),P[2]-=H*.53+F*(.24+.12*y)*lt(kn*u),P[0]+=.075*F*lt(kn*u)*lt(7*u+_),P[1]+=F*T*(.048*lt(32*u+y)+.038*yr(13*u+_)),P},d=[0,0,0],h=0,g=0,x=0,m=0;return(u,_)=>{d=_,h=u.progress("open"),g=u.progress("pull"),x=u.progress("lift"),m=u.progress("release");let y=1-m;for(let v=0;v<2;v++){let[w,S]=a[v];w.setShape((A,M)=>p(A,M,v)),S.visible=h>.015,S.visible&&S.setShape((A,M)=>p(A,-.22*(1-M)*lt(kn*A),v,1));for(let A of[w,S])A.position.y=-(1-y)*.46,A.position.z=-(1-y)*.19}for(let{t:v,width:w,mesh:S}of f)S.visible=h>.018&&h<.978&&v<h+.09&&v>h-.17,S.visible&&S.setShape((A,M)=>{let T=gt(p(v,-.02,0),p(v+.021,-.02,1),M);return T[0]+=(A-.5)*w*2+.018*lt(kn*M),T[2]+=.055*lt(kn*M),T});c.forEach(([v,w,S,A],M)=>{let T=p(v,.13+.47*w,A);l.position.set(T[0],T[1]-(1-y)*.46,T[2]-(1-y)*.19),l.scale.set(S*1.72,S,S*.62),l.rotation.z=5*v+8*w,l.updateMatrix(),o.setMatrixAt(M,l.matrix)}),o.instanceMatrix.needsUpdate=!0}}function nm(n,e){let t=e.skin("#b76b61",.67,.63,.72,1.22,1,4),i=e.skin("#ffd6b6",.57,.7,.3,1.02,.54,4),r=e.skin("#981d23",.5,.31,.54,1.2,1,5),s=$e(n,t,54,28),a=Array.from({length:38},(c,f)=>({t:(f+.5)/38,width:zn()*.05+.01,mesh:$e(n,i,10,3)})),o=(c,f)=>{let p=mt(aa,c),d=lt(kn*c)**.54*(.325+.046*lt(41*c));return p[0]+=(f*2-1)*d+.026*lt(12*f+28*c),p[1]+=.04*lt(9*f+32*c),p[2]=.34+.09*lt(c*kn)+.024*lt(37*c+8*f)+.018*yr(31*f-15*c),p},l=Array.from({length:10},(c,f)=>{let p=.04+.092*f,d=.19+zn()*.6,h=$e(n,r,9,10),g=.036+zn()*.048;return h.setShape((x,m)=>{let u=2*kn*x,_=(1+.15*lt(u*4+.38))*g*m,y=o(p,d);return[y[0]+yr(u)*_,y[1]+lt(u)*_*1.28,y[2]+.032*(1-m*m)+.006]}),{blood:h,t:p}});return c=>{s.visible=c>0,s.visible&&s.setShape((f,p)=>o(f*c,p)),l.forEach(({blood:f,t:p})=>f.visible=c>p);for(let{t:f,width:p,mesh:d}of a)d.visible=c>0&&f>c-.125&&f<c+.14&&c<.995,d.visible&&d.setShape((h,g)=>{let x=o(f,g*.16+.41);return x[0]-=(.25+.81*c)*h,x[1]+=(g-.5)*p*2+.075*lt(4*h+f*6),x[2]+=.51*h+.12*lt(kn*h),x})}}function im(n,e){let t=e.skin("#ac6f59",.78,.96,.68,1.02,.62,4),i=$e(n,t,36,72);return i.setShape((r,s)=>{let a=-1.37+2.25*s,o=r*2-1,l=.33+.092*yr(5*s)+.14*s,c=Ks(-((s-.72)**2)*26),f=.94+.06*lt(29*r+11*s)+.038*lt(41*s-r*15);return[1.21+.32*s+o*l+.036*lt(a*9+r*2),a+.041*lt(r*15+s*7)+.13*o*o,-.065+(.57-.49*s+.28*c)*f*Ks(-o*o*2.65)+.11*lt(kn*s)-.46*o*o-.26*s**15]}),i}var{sin:Pt,cos:li,PI:os,sqrt:$v,pow:sm,exp:rm}=Math,b2=as(592),fo=(n,e,t)=>{let i=new _t(e,t);return n.add(i),i},am=n=>new B(...n);function Mr(n,e,t,i,r=28){let s=new dr(e.map(am));return fo(n,new jr(s,r,t,14,!1),i)}function Gc(n,e,t=72,i=48){let r=new _n(1,t,i),s=fo(n,r,e);s.frustumCulled=!1;let a=r.attributes.position;return s.reshape=o=>{let l=0;for(let f=0;f<=i;f++)for(let p=0;p<=t;p++)a.setXYZ(l++,...o(1-f/i,p/t*2*os));a.needsUpdate=!0,r.computeVertexNormals();let c=r.attributes.normal;for(let f=0;f<=i;f++){let p=f*(t+1),d=p+t;for(let h=0;h<3;h++){let g=(c.array[3*p+h]+c.array[3*d+h])*.5;c.array[3*p+h]=c.array[3*d+h]=g}}},s}function om(n,e,t){return .4*Pt(5*n+2*Pt(e*5)+t*2)*li(5*t-e*3)+.32*Pt(e*10+n*7)*Pt(n*4+t*12)+.19*li(e*15+t*17)*Pt(21*n+e*8)+.09*Pt(41*n+24*t)*li(37*e-t*11)}function Qe(n,e,t,i,r=.06,s=1,a=80){let o=Gc(n,e,a,Math.round(a*.66));return o.reshape((l,c)=>{let f=-li(os*l),p=-Pt(os*l)*li(c),d=Pt(os*l)*Pt(c),h=1+r*om(p,f,d),g=x=>Math.sign(x)*sm(Math.abs(x),s)*h;return[g(p),g(f),g(d)]}),o.position.set(...t),o.scale.set(...i),o}function lm(n,e){let{skin:t,steel:i}=e,r=t("#763c43",3.9,1.88,.4,.85,1,1),s=t("#6c3540",3.2,1.78,.46,.83,1,1),a=t("#ca8073",1,1,.82,1.21),o=t("#ffbf69",1.6,.89,.82,.96,1,2),l=t("#e4a278",.83,.59,.7,1.37),c=t("#61352e",2.1,1.67,.64,.7),f=t("#9d7560",.65,.42,.64,1.09,1,5),p=t("#cec1bf",1.21,.64,1.08,.95,1,3),d=t("#cb9993",.7,.46,.48,.88,1,5),h=t("#8b111c",.56,.43,.4,.97),g=t("#942831",.82,.32,.47,.97,1,5),x=t("#c9d6df",1,.7,.03,1.23,.31),m=i("#f2f1e9"),u=i("#c4eeee",.1),_=new Nt;n.add(_),Qe(_,c,[0,.1,-5],[13,9,3.08],.12,.86,148),Qe(_,c,[-5.25,-.4,-1.92],[2.73,5,2.7],.1,.86,132).rotation.z=.28,Qe(_,a,[5.6,-.9,-2.3],[2.22,5.7,3.33],.08,.89,140).rotation.z=-.29;let y=Qe(n,r,[-.74,1.84,-1.01],[2.78,3.34,1.33],.036,.735,158);y.rotation.z=-.32;let v=Qe(n,s,[2.14,1.31,-.95],[1.72,3.64,1.22],.072,.76,146);v.rotation.z=-.46;let w=Qe(n,r,[1.05,2.22,.91],[.72,2.59,.81],.049,.88,112);w.rotation.z=-.115;let S=Qe(n,s,[-1.69,-.15,-.62],[1.92,1.22,1],.056,.8,140);S.rotation.z=.5,Qe(_,a,[2.31,-1.68,-1.03],[2.39,1.31,1.38],.079,.84,120).rotation.z=.7,Qe(_,l,[3.87,1.76,.06],[1.32,2.7,1.47],.094,.79,110).rotation.z=.57,Qe(_,o,[3.67,2.64,.44],[.91,3.29,1.51],.05,.87,116).rotation.z=.42,Qe(_,a,[-.63,-3.19,-.83],[3.89,1.71,1.48],.08,.89,108).rotation.z=-.16,em(_,o);let A=tm(n,e),M=nm(n,e),T=new Ao;Qe(_,l,[1.35,-1.65,-.12],[1.46,.76,.84],.12,.9,98).rotation.z=-.43,Mr(n,sa,.131,f,56);let F=Qe(n,s,[1.57,.64,-.07],[.42,.86,.42],.09,.91,56);F.rotation.z=-.19,im(n,e);let C=Qe(n,l,[1.62,-1.71,.19],[1.41,.86,.61],.12,.94,92);C.rotation.z=-.16;let U=new Nt;n.add(U);let R=Gc(U,p,100,72),P=Gc(U,x,72,54);P.renderOrder=3;let D=fo(U,new ai(1,.023,10,84),u),N=fo(n,new Jr(.036,.029,1,16),m),k=new B,H=new B,q=new B(0,1,0);function j(he){N.visible=D.visible&&he.name==="bag"&&D.scale.x>.21,N.visible&&(H.fromArray(he.pos),k.copy(H),D.worldToLocal(k),k.z=0,k.normalize(),D.localToWorld(k),N.position.copy(H).lerp(k,.5),k.sub(H),N.scale.y=k.length(),N.quaternion.setFromUnitVectors(q,k.normalize()))}let ae=Mr(U,[[0,0,0],[.14,.18,.19],[.57,.2,.47]],.017,u),fe=Gc(n,d,44,34),ge=pi.map((he,rt)=>{let ze=rt?.068:.109,ie=[U,n].map(re=>Qe(re,h,[0,0,0],[1,1,1],.09,1,24)),le=Rr.map((re,ue)=>{let L=mt(he,re),Ne=mt(he,re-.04),ce=new Nt;ce.position.set(...L),ce.rotation.z=Math.atan2(L[1]-Ne[1],L[0]-Ne[0]),ce.rotation.y=.24;let Pe=ze*1.46;Mr(ce,[[0,-Pe,ze],[0,Pe,ze],[0,Pe,-ze],[0,-Pe,-ze]],.027,m,20);let me=fo(ce,new Ti(.046,Pe*2,.04),m);return me.position.z=ze+.018,(ue===0?U:n).add(ce),ce});return Jp(n,U,e,rt,ie,le)}),Xe=rf.map(([he,rt,ze])=>Qe(n,h,[he,rt,ze],[.22,.152,.052],.21,.89,50)),He="",J="",ne=-1,oe=0,Ce=-1;function we(he,rt,ze,ie,le,re){let ue=he.progress("lift"),L=he.progress("pull"),Ne=he.progress("open"),ce=he.progress("release"),Pe=he.progress("bag"),me=he.progress("extract"),I=.024*Pt(1.5*rt);_.position.y=I,y.position.y=2.88-ue*.66+I,y.position.x=-.2-.54*ue,v.position.y=1.31+ue*.21+I,S.position.y=1.39-ue*1.09+I,S.position.x=-.09-ue*1.6,w.position.y=1.68+ue*3.24+I,w.position.x=1.02+.89*ue,w.position.z=.98-.96*ue,ge.forEach(ye=>ye(he,ie,le));let b=ze[0],z=b.name==="grasp"&&he.step.phase<=3&&b.closure>.018&&(he.step.phase===0&&(he.held||re&&b.closed)||he.traction||he.index>1&&!b.tracked&&b.pos[0]<-.7&&b.pos[0]>-2.1);(Ce!==he.index||z&&b.tracked)&&(oe=.68),Ce=he.index;let Y=[he.index,he.depleted.toFixed(3),he.fraction.toFixed(4),...he.shift.map(ye=>ye.toFixed(3)),...z?b.pos.concat(b.closure,b.roll).map(ye=>ye.toFixed(3)):[]].join("/");if(Y===He&&oe<=0&&!le){j(ze[1]);return}He=Y,oe-=ie;let te=null;if(z){let ye=b.pos.slice();if(ce){let se=ye[0]+.57*ce,ee=ye[1]-.06*ce,Me=.17*ce;ye[0]=se*li(Me)+ee*Pt(Me),ye[1]=ee*li(Me)-se*Pt(Me),ye[2]-=.31*ce}te={point:ye,strength:b.closure,upper:he.index===0,roll:b.roll}}T.update(ue,L,te,ie,le),b.tension=T.tension;let K=[-.57*ce,.06*ce,.31*ce];U.rotation.z=.17*ce-.94*me;let Ie=pe((me-.68)/.32),xe=1-Ie*Ie*.965;if(U.scale.setScalar(xe),he.step.kind==="extract"){let ye=new B(-.35,3,1.29).applyEuler(U.rotation).multiplyScalar(xe);am(he.target).sub(ye).toArray(K)}U.position.set(...K),U.visible=me<.99,e.mid.set(.15-ue*.58+K[0],.04+ue*.99+K[1],.82+K[2]),R.reshape((ye,se)=>{let ee=T.point(ye,se);if(he.depleted){let Me=he.depleted*Pt(os*ye);ee[0]+=.24*Me*li(se),ee[2]-=Me*(.38*Pt(se)+.036*Pt(se*9+ye*13))}if(ee[0]-=.9*ce*ye,L>0&&ce<.7){let Me=(ee[0]+.6)**2+(ee[1]-2)**2+(ee[2]-1.35)**2,Re=rm(-Me*10)*L*(1-ce/.7);ee[0]-=.11*Re,ee[2]-=.076*Re}if(te){let[Me,Re,Se]=te.point,Ke=[ee[0]-Me,ee[1]-Re,ee[2]-Se],V=Ke[0]**2+Ke[1]**2+Ke[2]**2,_e=rm(-V*9.7)*te.strength;ee[0]-=.68*_e*Ke[0],ee[1]-=.73*_e*Ke[1],ee[2]-=.098*_e+.66*_e*Ke[2]}return ee});let Be=[ue,L,Ne,ce,...he.shift].map(ye=>ye.toFixed(4)).join();if(Be!==J&&(A(he,he.shift),J=Be),ce!==ne&&(M(ce),ne=ce),fe.visible=ue>.68&&ce<1,fe.visible&&fe.reshape((ye,se)=>{let[ee,Me,Re]=mt(aa,ce+ye*(1-ce)),Se=Pt(os*ye)**.48;return[ee+.28*Se*li(se)-.08+.037*Pt(17*ye+4*se)*Se,Me,Re-.22+.21*Se*Pt(se)]}),Xe.forEach((ye,se)=>{let ee=1-he.progress("clean",void 0,se);ye.visible=ce>.7&&ee>0,ye.scale.set(.22*ee,.152*ee,.052*ee)}),P.visible=D.visible=Pe>0,ae.visible=Pe>=.98,Pe>0){let ye=-.65+Pe*3.45,se=1.32-1.13*pe((Pe-.82)/.18);P.reshape((ee,Me)=>{let Re=1+Pt(os*ee)**.5*(.042*Pt(Me*13+4*ee)+.027*Pt(Me*19-6*ee)+.057*om(li(Me),Pt(Me),ee)+.027*Pt(33*ee+4*Me)),Se=Math.min(1,$v(ee*6))*(1.32-(1.32-se)*sm(ee,10))*Re;return[-.92+.39*(1-ee)-Se*li(Me),-1.07+(ye+1.07)*ee,.82+Se*Pt(Me)*1.04]}),D.position.set(-.92,ye,.82),D.rotation.x=1.48,D.scale.set(se,se,1),ae.position.set(-.92,ye,.82)}j(ze[1])}return we}var jv=n=>new B(...n),je=2*Math.PI,{sin:Vn,cos:$s}=Math;function zt(n,e,t,i,r=i,s=32,a=16){let o=new dr(t.map(jv)),l=new jr(o,s,1,a,!1),c=l.attributes.position;for(let p=0;p<=s;p++){let d=p/s,h=o.getPointAt(d),g=(i+(r-i)*d)*(1+.023*Vn(17*d)+.012*Vn(44*d));for(let x=0;x<=a;x++){let m=p*(a+1)+x;c.setXYZ(m,h.x+g*(c.getX(m)-h.x),h.y+g*(c.getY(m)-h.y),h.z+g*(c.getZ(m)-h.z))}}l.computeVertexNormals();let f=new _t(l,e);return n.add(f),f}function Sr(n,e,t=!1){let i=e.skin("#391422",2.8,1.55,.37,.78,1,6),r=e.skin(t?"#793739":"#833639",2.5,1.6,.46,1,1,6),s=e.skin(t?"#c98379":"#aa5551",1.1,1.6,.76,1.12,1,4),a=e.skin("#a26d76",1.85,1.46,.6,1.17,1,4);Qe(n,i,[0,0,-6],[12,10,3.25],.13,.9,100);let o=t?1.17:1;$e(n,r,170,64).setShape((c,f)=>{let p=je*c,d=(1.38+f*2.94+.071*$s(13*p+f*3)+.075*Vn(9*p-5*f)+.032*Vn(39*p+8*f))*o;return[$s(p)*d*1.14+.21*Vn(f*7),Vn(p)*d,-2.25+4.13*f+.36*$s(p*3+2*f)-(t?1.42*Math.max(0,Vn(p))**3:0)+.14*Vn(p*11+13*f)]});for(let c=0;c<10;c++){let f=je*c/10,p=(3.88+.48*Vn(c*19))*o,d=Qe(n,c%3?s:a,[$s(f)*p*1.26,Vn(f)*p,.33+.82*Vn(c*23)],[1.05+.2*Vn(c),2.05,1.26],.13,.88,72);d.rotation.z=f+.26*$s(c*7)}}function un(n,e,t,i=20){let r=$e(n,e,6,i),s=new B,a=new B,o=new B,l=new B,c=new B(.46,.79,.39);return(f,p,d=[0,0,0],h=1)=>{if(r.visible=h>.001,!r.visible)return;let g=r.geometry.attributes.position,x=0;for(let m=0;m<=i;m++){let u=h*m/i,_=u*(1-u)*4;for(let y=0;y<3;y++)l.setComponent(y,f[y]*(1-u)+p[y]*u+_*d[y]),o.setComponent(y,p[y]-f[y]+(4-8*u)*d[y]);s.crossVectors(o,c).normalize().multiplyScalar(t),a.crossVectors(o,s).normalize().multiplyScalar(t);for(let y=0;y<=6;y++){let v=$s(y*je/6),w=Vn(y*je/6);g.setXYZ(x++,l.x+s.x*v+a.x*w,l.y+s.y*v+a.y*w,l.z+s.z*v+a.z*w)}}g.needsUpdate=!0,r.geometry.computeVertexNormals()}}var{PI:ci,sin:It,cos:Ft,exp:Hc,abs:cm}=Math;function rn(n,e,t=4,i=1.12){return n.skin(e,i,i*.85,.53,.83,1,t)}function br(n,e,t,i){return Qe(n,e,t,i,.08,.93,34)}function fm(n,e,t=22){let i=e.steel("#ffe5bf",.45),r=Array.from({length:t},()=>Qe(n,i,[0,0,0],[.031,.026,.032],0,1,9));return(s,a)=>r.forEach((o,l)=>{o.visible=!!s.tracers&&!s.stopped,o.visible&&o.position.fromArray(a((l/t+s.transport*.57+80)%1,l))})}function um(n,e){Sr(n,e);let t=rn(e,"#b65c50"),i=rn(e,"#e6ac90"),r=rn(e,"#dbaf8c"),s=rn(e,"#f2d4aa",5,.65),a=e.steel("#bac8bc"),o=rn(e,"#4b1320"),l=rn(e,"#64b5bc",5,.38),c=rn(e,"#acc7bc",7,.42),f=rn(e,"#ecc5ac");Qe(n,o,[0,0,-1.8],[2.03,2,1.42],.15,1,70),$e(n,t,196,52).setShape((m,u)=>{let _=m*je,y=1+u*2+.13*It(ci*u)*Ft(3*_)+.043*It(_*16+6*u)*u,v=Wt(_,y);return v[2]+=.38*It(ci*u)+.92*u*u+.096*It(17*_+3*u)*u+.07*It(7*_-11*u)+.03*Ft(31*_+7*u),v}),$e(n,i,132,16).setShape((m,u)=>{let _=Wt(m*je,.925+.25*u);return _[2]+=.077*It(ci*u)+.032*Ft(24*je*m+6*u),_});for(let m of[.99,2.97]){let u=Wt(m,1.31);u[2]+=.295,br(n,i,u,[.188,.151,.073]),u[2]+=.052,br(n,o,u,[.123,.103,.056])}let p=new Nt;n.add(p);let d=$e(p,c,152,12),h=[];for(let m=0;m<3;m++){let u=je*m/3,_=Wt(u,.91),y=[_[0],_[1],_[2]+.47];zt(p,a,[_,y],.061,.046),br(p,c,y,[.086,.081,.064]),h.push(un(n,l,.017))}let g=Array.from({length:6},(m,u)=>{let _=u>=3,y=u%3,v=$e(_?p:n,_?f:r,53,21),w=_?[]:Array.from({length:14},(S,A)=>br(n,s,[0,0,0],[.069+.034*It(13*A+y),.068+.034*It(23*A),.031+.022*Ft(7*A)]));return S=>{let A=_?0:S.progress("remove"+y);v.visible=A<.996;let M=_?S.beat*.88:.15+.24*S.beat;function T(F,C){let U=je*(y+F)/3,R=It(F*ci),P=Wt(U,_?.91:.988),D=Wt(je*(y+(F>.5?1:0))/3,cm(2*F-1)*(_?.9:.99)),N=gt(D,P,M*(.85+.12*R)),k=gt(P,N,C*(1-A));return k[2]=P[2]+(_?.41:.12)*C+.12*It(C*ci)*R+.025*Ft(27*F+C*5)*R+.13*A,k}v.visible&&v.setShape(T),w.forEach((F,C)=>{F.visible=A<.79,F.visible&&(F.position.fromArray(T(.11+.78*C/13,.69+.19*It(C*11+y))),F.position.z+=.013)})}}),x=fm(n,e);return m=>{let u=m.progress("seat"),_=m.residual("cuff");p.visible=u>.002,p.visible&&(p.position.set(-1.46*(1-u),1.22*(1-u),.79*(1-u)),p.rotation.y=.42*(1-u),d.setShape((y,v)=>{let w=je*y,S=Wt(w,1+.093*Ft(je*v));return S[2]+=.14+.104*It(je*v)+.23*_*Hc(21*(Ft(w-(m.incident?.site.cuff??0))-1))+.1*(1-m.progress("fasten")),S})),g.forEach(y=>y(m)),h.forEach((y,v)=>{let w=je*(v+.5)/3,S=Wt(w),A=Wt(w,1.31-.21*m.progress("fasten"));A[2]+=.14+.6*(1-m.progress("fasten")),y(S,A,[.06,.035,.13],m.progress("anchor"+v))}),x(m,(y,v)=>[.29*Ft(v*9),.29*It(v*9),.9+1.12*y])}}function hm(n,e){Sr(n,e);let t=rn(e,"#b75e57",6),i=rn(e,"#952635"),r=rn(e,"#efb57b",5),s=rn(e,"#db8580"),a=e.steel("#d7e1e6",.22),o=e.steel("#ffe2a0"),l=e.skin("#9ad7d7",.62,.53,.15,.56,.65,5);$e(n,t,148,64).setShape((y,v)=>[9*(y-.5),7*(v-.5),-.93+.2*It(12*v+4*y)+.072*Ft(73*v-11*y)+.07*It(11*y+8*v)]);let f=(y,v,w)=>{let S=nn(y);return[S[0],S[1]+w*Ft(v),S[2]+w*It(v)]},p=(y,v=98)=>Array.from({length:v+1},(w,S)=>y(S/v));$e(n,i,158,34).setShape((y,v)=>f(1.57*y-.285,-ci*v,.713+.031*Ft(45*y+4*v)));let h=[];for(let y of[-1,1]){zt(n,s,p(w=>f(w*1.57-.285,y>0?0:ci,.786)),.12,.14,122),zt(n,t,p(w=>f(w*1.57-.285,y>0?0:ci,1)),.14,.18,140);let v=$e(n,r,112,18);h.push((w,S)=>v.setShape((A,M)=>{let T=.13+.76*A,F=nn(T),C=Hc(-(((T-.5)/.163)**2)),U=C*(.51*(1-w)/.73+.064)*(1+.047*Ft(31*A+9*M)+.04*It(A*73));return F[1]+=y*(.735-U*It(M*ci)-.044*S*C),F[2]+=.28*Ft(ci*M)-.035,F}))}let g=zt(n,o,p(y=>{let v=nn(.07+.84*y);return v[2]+=.13,v}),.026,.016,120),x=$e(n,l,44,48),m=Array.from({length:12},(y,v)=>$e(n,a,5,82)),u=[-1,1].map(()=>br(n,o,[0,0,0],[.038,.109,.111])),_=fm(n,e,29);return y=>{let v=D=>y.progress(D),w=v("wire")*(1-v("unlink"));g.visible=w>.001,g.geometry.setDrawRange(0,Math.ceil(120*w)*16*6),h.forEach(D=>D(y.lumen,y.beat));let S=v("deliver"),A=v("deploy"),M=v("withdraw"),T=v("cross")*(1-v("empty")),F=.07+(S?.45*S:.43*T),C=.096+.495*A,U=y.residual("mesh"),R=(D,N)=>C-.153*U*Hc(-(((D-(y.incident?.site.axial??0))/.058)**2)+4*(Ft(N)-1));m.forEach((D,N)=>{D.visible=S>.001,D.visible&&D.setShape((k,H)=>{let q=F+(H-.5)*.413,j=je*(N%6)/6+(N<6?1:-1)*H*5.5,ae=f(q+.003*Ft(je*k),j,R(q,j)+.015*It(je*k));return ae[2]+=.025,ae})});let P=S?.45*S*(1-M):.43*T;if(x.visible=P>.001,x.visible){let D=.062+(S?.49*A*(1-pe(M*6)):.24*v("expand")*(1-pe(v("empty")*6)));x.setShape((N,k)=>f(.07+P+.375*(k-.5),je*N,D*It(ci*k)**.26))}u.forEach((D,N)=>{D.visible=x.visible,D.visible&&D.position.fromArray(nn(.07+P+.175*(2*N-1)))}),_(y,(D,N)=>f(D,1.5+.91*Ft(7*N),.6+.055*Ft(N)))}}function dm(n,e){Sr(n,e);let t=rn(e,"#aa4f49"),i=rn(e,"#e59584"),r=rn(e,"#561522",6),s=rn(e,"#d69772",5,.41),a=rn(e,"#863c34",5,.53),o=$e(n,t,148,91),l=(d,h)=>.31+.023*Ft(8*d+5*h)+.043*It(8*h+3*d)+.024*It(15*d-21*h)+.009*Ft(32*h+4*d)+.05*(d*d+h*h);o.setShape((d,h)=>{let g=7*(d-.5),x=5.7*(h-.5),m=0;for(let u of[-1,1])for(let _ of[-1,1])m+=Hc(-5*((g-1.05*u)**2+(x-.65*_)**2));return[g,x,l(g,x)-.61*m]});let c=[],f=[],p=[];for(let d of[-1,1]){for(let h of[-1,1]){let g=1.05*d,x=h*.65;$e(n,i,80,22).setShape((_,y)=>{let v=je*_,w=.236+.35*y+.016*Ft(9*v);return[g+1.09*w*Ft(v),x+w*.88*It(v),-.29+1.03*y-.241*y**8+.036*Ft(5*v+3*y)]}),br(n,r,[g,x,.03],[.36,.31,.22]);let u=br(n,s,[g,x,.27],[.069,.066,.04]);p.push({focus:u,s:d,v:h});for(let _=0;_<3;_++){let y=new Yn({color:16767382,transparent:!0,depthWrite:!1}),v=new _t(new ai(1,.013,5,64),y);n.add(v),v.position.set(g,x,.72),f.push({ring:v,s:d,v:h,j:_})}}for(let h=0;h<72;h++){let g=Ir(d,h/72);g[2]=l(g[0],g[1])+.043;let x=br(n,h%4?s:a,g,[.088,.087,.043]);c.push({s:d,j:h,o:x})}}return d=>{p.forEach(({focus:h,s:g,v:x})=>{let m=d.progress("map"+g+"_"+x);h.visible=m>.5,h.scale.setScalar(.078+.021*It(d.eddy*17))}),f.forEach(({ring:h,s:g,v:x,j:m})=>{let u=(d.eddy*1.32+m/3+(x+g)*.12+1)%1,_=d.isolation(g);h.visible=!!d.tracers||d.step.phase===3,h.scale.setScalar(.14+u*(_>.99?.21:1.08)),h.material.opacity=.85*(1-u)*(_>.99?.31:1)}),c.forEach(({s:h,j:g,o:x})=>{let m=h===d.incident?.site.side&&cm(g-d.incident.site.line)<2,u=d.progress(fa(h,Math.floor(g/18)));x.visible=u>g%18/18&&!(m&&d.residual("wave")>.25);let _=1+.14*Ft(g*63);x.scale.set(.077*_,.103*_,.024*_),x.rotation.z=je*g/72})}}var{sin:An,cos:ls,sqrt:ku}=Math;function pm(n,e,t){let i=e.skin(t?"#960b23":"#a4a02c",.44,.67,.09,.38,1,5),r=e.skin(t?"#4a0813":"#564310",.4,.72,.08,.31,1,5),s=e.steel("#c4d6cd"),a=new Nt;n.add(a);let o=Qe(a,r,[0,0,0],[1,1,1],.16,.86,28),l=$e(a,i,77,19),c=un(a,i,.045),f=Array.from({length:29},()=>Qe(a,i,[0,0,0],[1,1,1],.087,1,13)),p=Qe(n,s,[0,0,0],[.096,.027,.032],.05,.42,20),d=new Yn({color:16746584,transparent:!0,opacity:.65,depthWrite:!1}),h=$e(a,d,16,20),g=new Yn({color:16760195,transparent:!0}),x=new _t(new ai(.172,.014,8,44),g);return a.add(x),m=>{let u=m.incident,_=m.repairs.at(-1),y=u?["drain","verify"].includes(m.step.kind):_,v=u||_;if(p.visible=!!y&&["bile","bleed","seam","gap","cuff","valve"].includes(v.key)&&(t||m.step.phase<=3),p.visible&&(p.position.fromArray(v.uv?ha(m,...v.uv):v.p),p.position.z+=.052,p.rotation.z=.89),a.visible=!!u,!u)return;let{age:w,p:S,key:A,level:M,source:T}=u,F=T>.005,C=["mesh","wave"].includes(A),U=t?A==="cuff"?1-m.beat:m.beat:.45,R=T*(.58+.42*U)*(A==="bile"?1-.93*m.depleted:1),P=["gap","valve","cuff"].includes(A),D=(A==="gap"?.59+.41*U:U)*T;if(h.visible=P&&D>.015,h.visible){let k=S[1]>.81?-1:1;d.opacity=.56*D,h.setShape((H,q)=>{let j=je*H,ae=(.018+.106*q)*(.85+.15*An(31*q-w*11))*D;return[S[0]-.31*q+.021*An(w*7+q*12)+ls(j)*ae,S[1]+k*(.69*q+An(j)*ae),S[2]+.87*q+An(j)*ae]})}o.visible=F&&!C,o.position.fromArray(S),o.scale.set(.132*R,.049*T,.032),o.rotation.z=-.41,A==="mural"&&o.scale.set(.21*T,.135*T,.15*T),x.visible=F&&C,x.position.fromArray(S),x.position.z+=.16,x.scale.setScalar(1.1+.24*An(w*7)),g.opacity=R,l.visible=u.wet&&M>.001,l.position.fromArray(u.pool),l.visible&&l.setShape((k,H)=>{let q=k*je,j=H*(1+(.082*ls(5*q)+.061*ls(9*q+.27*w)+.08*An(4*q)+.038*An(16*q-w*.35))*H);return[j*ls(q),j*An(q),.095*(1-H**5)+.005*ls(28*H-w*9)+.009*An(24*H+ls(q*5)+w*4)+.02*Math.exp(-440*(H-.94)**2)]}),l.scale.set(.65*ku(M),.43*ku(M),ku(M)),l.rotation.z=.24+.04*An(w*4);let N=pe(w*2.6);c(S,u.pool,[-.048,.03,.085],u.wet&&F&&R>.093?N:0),f.forEach((k,H)=>{if(k.visible=F&&!C&&A!=="mural",!k.visible)return;let j=(w*(t?1.54:1.04)+H*.618)%1*N,ae=u.wet?gt(S,u.pool,j):[S[0]-.38*j,S[1]+(S[1]>.81?-.69:.69)*j,S[2]+.88*j];ae[0]+=.118*j*An(43*H)+(u.wet?-.06:0)*An(Math.PI*j),ae[1]+=.074*j*ls(H*19),ae[2]+=.101*An(Math.PI*j)+.033,k.position.fromArray(ae);let fe=(P?D:R)*(.018+.022*An(H*33)**2);k.scale.set(fe,fe*1.3,fe*1.6)})}}function Qv(n,e,t){let i={value:0},r={value:0},s={value:0},a={value:0},o=new Gt({uniforms:{clock:i,phase:r,speed:s,pressure:a,light:e.power},vertexShader:`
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
    }`,side:yn});return $e(n,o,96,48).setShape((c,f)=>[(t?.17:0)+(t?1.23:1.86)*Math.cos(je*c)*f,(t?.03:-.1)+(t?1.14:1.35)*Math.sin(je*c)*f,t?-.59:-1.19]),c=>{i.value=c.eddy,r.value=c.transport,s.value=c.flow,a.value=c.recoil}}function mm(n,e,t){let i=t==="coronary",r=t==="septum",s=!i&&Qv(n,e,r),a=new Yn({color:16766646,transparent:!0,opacity:.83,depthWrite:!1}),o=new Xi(new _n(1,8,6),a,i?11:38);o.frustumCulled=!1,n.add(o);let l=new en,c=new B(0,0,1),f=new B;return p=>{if(s&&s(p),o.visible=!!p.tracers&&!p.stopped&&(!r||p.progress("unroll")<.99),!o.visible)return;let d=p.flow<0;a.color.set(d?16741205:16769973),a.opacity=i?.85:pe(Math.abs(p.flow)*2.9,.08,.9);for(let h=0;h<o.count;h++){let g=h*13/o.count+p.transport*(i?.48:1.05),x=g-Math.floor(g),m=h*2.4+.32*Math.sin(x*4+h),u=.19+.81*(h*29%41)/41,_,y;if(i){let w=S=>{let A=p.pose(Qn(.849-.75*S));return A[2]+=.104,A};_=w(x),y=w(x+.019)}else{let w=S=>{let A=r?.68*(.39+.61*S):.75*(.44+.56*S)*(.18+.82*p.opening);return[(r?.17:0)+Math.cos(m)*A*u,(r?.03:-.17)+Math.sin(m)*A*u*.68,r?-.39+S*1.58:1.48-S*2.4]};_=w(x),y=w(x+.035)}l.position.fromArray(_),f.fromArray(y).sub(l.position).normalize(),l.quaternion.setFromUnitVectors(c,f);let v=.018*pe(Math.min(x,1-x)*12);l.scale.set(v,v,v*(1.5+Math.abs(p.flow)*3.2)),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}o.instanceMatrix.needsUpdate=!0}}var{cos:zu,sin:Ht}=Math;function gm(n,e){Sr(n,e,!0);let t=as(1478),i={value:0},r={value:0},s={value:0},a={value:new be},o=new Nt;n.add(o);let l=(...R)=>{let P=e.skin(...R);return Object.assign(P.uniforms,{pulse:i,late:r,stability:s,anchor:a}),P.vertexShader=Yh+P.vertexShader.replace("  if(tissue==1.",Zh+"  if(tissue==1."),P},c=l("#a94f54",2.05,1.41,.67,1.09,1,9),f=l("#8b3840",1.47,1.29,.7,1.05,1,6),p=l("#983239",.57,.65,.51,.64,1,5),d=l("#c07767",1.4,.93,.68,.84,1,5),h=l("#623e53",.7,.64,.46,.68,1,5),g=l("#955966",1.1,.72,.78,.84,1,5),x=l("#d19372",1.06,.89,.72,1.09,1,2),m=l("#e5ad88",1.06,.89,.55,.97,1,2),u=l("#f7c7b2",1.28,.57,.69,.89,.18,4);$e(o,c,184,118).setShape((R,P)=>Ur(P,je*R)),zt(o,d,[[-.33,1.08,-.35],[-.45,1.91,-.16],[-.34,2.5,-.28],[.16,2.83,-.42],[.78,2.59,-.84],[.91,1.42,-1.47]],.495,.36,76,40);for(let R=0;R<3;R++){let P=-.32+.31*R;zt(o,d,[[P,2.66,-.38],[P+.02,3.11,-.45],[P+.14*(R-1),3.62,-.54],[P+.24*(R-1),4.5,-1.4]],.153,.098,28,18)}zt(o,g,[[-.5,.64,.24],[-.19,1.19,.5],[.18,1.64,.36],[.58,2.07,-.18],[1.47,2.3,-.93],[2.74,2.38,-1.78]],.4,.263,54,34),zt(o,g,[[.49,1.9,-.06],[.27,2.01,-.73],[-1.49,2.05,-.8],[-2.14,2.23,-1.37]],.26,.22,38),zt(o,h,[[-1.54,-1.14,-1.08],[-1.54,.98,-.54],[-1.4,2.1,-.38],[-1.52,3.6,-.88]],.35,.27,40,28),Qe(o,f,[-1.66,.86,-.21],[.85,1.13,.87],.065,.87,92).rotation.z=-.27,Qe(o,f,[.96,1.25,-.48],[.92,.71,.93],.094,.91,85).rotation.z=.16,Qe(o,f,[-1.13,1.42,.39],[.71,.45,.37],.13,.74,70).rotation.z=-.25,Qe(o,f,[.89,1.33,.31],[.51,.33,.38],.17,.83,64).rotation.z=.44;let y=(R,P,D)=>{let N=Ur(R,P);return N[2]+=D,N},v=(R,P)=>Array.from({length:R},(D,N)=>P(N/(R-1))),w=v(54,R=>{let P=.9-.862*R;return y(P,ei(P),.103-.045*R)});w.unshift([.27,1.48,.12],[.05,1.39,.56]),zt(o,p,w,.085,.026,132,19);let S=R=>ei(R)-.145+.024*Ht(R*17);zt(o,h,v(58,R=>{let P=.09+R*.79;return y(P,S(P),.044)}),.022,.074,97,14);for(let R=0;R<14;R++){let j=function(ge,Xe){let He=(t()-.5)*.38;return v(26,J=>{let ne=ge+(1-ge)*J,oe=N*(1-ne*k)-.024*Ht(ne*5+R)*ne-.01*Ht(11*ne+R),Ce=ae(oe+Xe*J+.008*Ht(8*J)),we=(P?ei(N):S(N))+D*(.24+N*H)*ne+.056*Ht(10*ne+R)*ne+He*J+.025*Ht(6*J)*J;return y(Ce,we,.052-.034*ne)})},P=R%2===0,D=P?1:-1,N=.815-.05*R+.026*(t()-.5),k=.15+t()*.26,H=.57+.41*t(),q=(ge,Xe=0)=>{let He=N*(1-ge*k)-.024*Ht(ge*5+R)*ge-.01*Ht(11*ge+R),J=(P?ei(N):S(N))+D*(.24+N*H)*ge+.056*Ht(10*ge+R)*ge+Xe;return y(He,J,.051-.038*ge)},ae=ge=>Math.max(.03,Math.min(.875,ge)),fe=P?p:h;zt(o,fe,v(29,ge=>q(ge)),.042,.004,39,10);for(let ge=1;ge<4;ge++)zt(o,fe,j(.17*ge,(ge%2?1:-1)*(.05+t()*.09)),.018,.002,22,7)}for(let R of[-1,1])zt(o,R<0?p:h,v(29,P=>y(.838+.027*Ht(4*P),R*P*1.9,.056)),.079,.041,56,14),R<0&&zt(o,p,v(27,P=>y(.832-P*.583,-1.25+.51*P,.048)),.052,.014,48,10);let A=new en;for(let R of[x,m]){let P=new Xi(new _n(1,11,8),R,490);P.frustumCulled=!1;for(let D=0;D<P.count;D++){let N=D<184,k=t()<.5?-1:1,H=N?.817+t()*.093:.14+.712*t()**.64,q=N?(t()-.5)*2.86:ei(H)+k*(.056+.165*t()**2),j=N?.04+.065*t():(.015+.053*t())*(.49+H),ae=y(H,q,.012+t()*.016);A.position.set(...ae),A.rotation.set(.18*t(),q,t()*3),A.scale.set(j*1.82,j*1.21,j*.31),A.updateMatrix(),P.setMatrixAt(D,A.matrix)}o.add(P)}$e(o,u,26,87).setShape((R,P)=>{let D=.19+.64*P;return y(D,ei(D)+.45*(R-.54),.062+.13*Ht(R*Math.PI)**2+.012*Ht(31*R+76*P))});for(let R of[-1,1])$e(o,m,34,125).setShape((P,D)=>{let N=.104+.745*D,k=ei(N)+R*(.039+P*(.182+.045*Ht(N*28)+.046*zu(N*36)));return y(N,k,.029+.018*Ht(65*D+4*P)+.017*zu(29*P+146*D)-.094*P**5-.013*(P-.49)**2)});for(let R of[-1,1])$e(o,u,33,105).setShape((P,D)=>{let N=.19+.654*D,k=ei(N)+R*(.073+P*(.56+.061*Ht(N*28)));return y(N,k,.024+.086*(1-P)**2+.009*Ht(D*71+4*P))});for(let R of[-1,1])$e(n,e.skin("#b68890",1.34,1.82,.88,1.2,1,4),46,100).setShape((D,N)=>{let k=(N-.5)*8;return[R*(2.89+.18*k+.28*Ht(N*5)+.069*Ht(29*N)+1.49*D),k,-.57+D*2.35+.07*zu(15*D+5*N)+.029*Ht(51*D+21*N)]});let M=l("#e4b36d",.44,.56,.44,.7,1,5);for(let R=0;R<6;R++){let P=Qn(.583+R*.012);P[2]+=.051,Qe(o,M,P,[.076+.026*Ht(R*.75),.085,.048],.22,.88,19)}let T=zt(o,l("#ce6763",.82,.95,.46,.81,1,5),Uo,.127,.106,86),F=l("#80ccd3",.4,.57,.11,.8,1,5),C=Array.from({length:12},(R,P)=>{let D=P*Math.PI/6-.45;return{s:un(o,F,.012),a:D,knot:Qe(o,F,ir(D,1.21),[.029,.024,.038],.085,1,14)}}),U=Array.from({length:11},()=>Qe(n,e.steel("#ffddac"),[0,0,0],[.029,.034,.029],0,1,10));return R=>{let P=R.progress("graft");if(T.visible=!!P||R.step.kind==="graft",T.visible){let D=T.geometry.index.count/3;T.geometry.setDrawRange(0,Math.ceil(D*(.35+.65*P))*3)}C.forEach(({s:D,a:N,knot:k},H)=>{let q=pe(R.progress("pass"+Math.floor(H/3))*3-H%3),j=ir(N,.59),ae=ir(N,1.27-.22*R.progress("bind"));j[2]+=.045,ae[2]+=.062,D(j,ae,[0,0,.123-.076*R.progress("bind")],q),k.visible=q>.9,k.position.fromArray(ae)}),U.forEach((D,N)=>{if(D.visible=!!R.tracers&&R.graft>.12,!D.visible)return;let k=mt(Uo,(N/11+R.transport*.54)%1);k[2]+=.132,D.position.fromArray(R.pose(k))}),i.value=R.beat,r.value=R.late,a.value.fromArray(R.anchor),s.value=R.stable}}var{sin:js,cos:Qs}=Math;function uo(n,e,t,i){let r=$e(n,e,8,t),s=new B,a=new B,o=new B,l=new B;return c=>{if(r.visible=!!c,!c)return;let f=r.geometry.attributes.position;s.set(0,0,1);for(let p=0;p<=t;p++){o.fromArray(c[Math.min(p+1,t)]).sub(l.fromArray(c[Math.max(0,p-1)])).normalize(),Math.abs(o.dot(s))>.997&&s.set(0,1,0),a.crossVectors(o,s).normalize(),s.crossVectors(a,o).normalize();let d=i(p/t);for(let h=0;h<=8;h++)l.fromArray(c[p]).addScaledVector(s,d*Qs(je*h/8)).addScaledVector(a,d*js(je*h/8)),f.setXYZ(p*9+h,l.x,l.y,l.z)}f.needsUpdate=!0,r.geometry.computeVertexNormals()}}function xm(n,e,t){let i=new Ms(28),r=uo(n,e.steel("#f1e5de",1),30,x=>.014*(.075+.925*Xt(x*4))),s=uo(n,t,i.n,()=>.0095),a=un(n,t,.009,28),o=uo(n,t,64,()=>.012),l=uo(n,t,24,()=>.011),c=uo(n,t,18,()=>.009),f=new Ms(24),p=new Ms(18),d=-1,h=-1;function g(){o(null),l(null),c(null)}return(x,m,u,_,y,v)=>{let w=m[1];if(!x.sewing||w.name!=="needle"){g(),r(null),s(null),a([0,0,0],[0,0,0],[],0),d=-1;return}let S=x.stitchIndex,A=x.fraction,M=dn[S],T=Kh(A),F=u(M,.855),C=er(M,1.39,x);C[2]+=.079;let U=x.target,R=y||d!==S||h!==x.stitchStage;if(d=S,h=x.stitchStage,x.stitchStage){r(null);let oe=x.stitchStage===2,Ce=oe?1:A,we=oe?Xt(A):0,he=gt(F,C,.44);he[2]=Math.max(F[2],C[2])+.048;let rt=Ni(S),ze=m[0],le=x.traction||v||x.assisted?ze.pos:x.supportPoint,re=x.held||v?w.pos:U,ue=gt(rt,he,we);ue[0]+=.16*(le[0]-x.supportPoint[0])*(1-we),ue[1]+=.16*(le[1]-x.supportPoint[1])*(1-we);let L=Array.from({length:65},(me,I)=>{let b=I/64,z=Ce*b,Y=z*je,te=.275*(1-we)+.038,K=.058*Math.sin(2*Y)+.087*(b-.5);return[ue[0]+te*Math.cos(Y),ue[1]+te*.89*Math.sin(Y),ue[2]+K*(1-.68*we)+.067*Math.sin(Y+w.roll)*(1-we)]});o(Ce>.004?L:null);let Ne=L[0],ce=L.at(-1),Pe=1-we;l(f.solve(he,le,.018+.12*Pe,_,R)),c(p.solve(C,Ne,.01+.081*Pe,_,R)),s(i.solve(ce,re,.009+.18*Pe,_,R)),a(F,he,[-.012,.012,.06*(1-we)+.018]);return}g();let P=x.held&&ft(w.goal,U)<.48,D=A>.015&&!x.held&&!v,N=P||D?U:w.pos,k=M+.58*w.roll+.12,H=1.06-1.86*Xt(A*2)+1.23*T,q=.254,j=Array.from({length:31},(oe,Ce)=>{let we=2.59*Ce/30,he=q*(js(H)-js(H+we)),rt=.093*js(we)*Qs(w.roll);return[N[0]+he*Qs(k)-rt*js(k),N[1]+he*js(k)+rt*Qs(k),N[2]+q*(Qs(H)-Qs(H+we))]});r(j);let ae=j.at(-1),fe=j[21],ge=u(M-.37,.81);ge[2]+=.025;let Xe=Xt((A-.17)/.35),He=gt(ge,F,Xe),J=ae,ne=gt(He,C,Xt((A-.51)/.11));if(a(F,C,[0,0,-.185],Xt((A-.13)/.42)),_||R){let oe=i.solve(ne,J,.61*(1-T)+.006,_,R);s(oe)}if(!D)return{handle:fe,roll:w.roll+H*.67}}}var{sin:ut,cos:En,exp:iw,PI:Zi}=Math;function _m(n){let{position:e,uv:t}=n.geometry.attributes;for(let i=0;i<e.count;i++){let r=e.getX(i),s=e.getY(i);t.setXY(i,.5+.123*r+.018*ut(s*3+r),.5+.136*s+.024*ut(r*3+s))}t.needsUpdate=!0}function vm(n,e){Sr(n,e);let t=e.skin("#651e27",1.6,.82,.41,.92,1,6),i=e.skin("#9e4139",1.3,.89,.53,1.13,1,6),r=e.skin("#9b4b40",.7,.9,.75,.93,1,6),s=e.skin("#ce806c",1.4,.95,.68,1.04,1,4),a=e.skin("#eacfb1",.35,.84,.42,.67,1,5);for(let o=0;o<25;o++){let l=je*o/25,c=Qe(n,o%3?t:i,[1.05*En(l),1.47*ut(l),-2.04+.24*ut(31*l)],[.24,.67,.42],.15,.79,40);c.rotation.z=l-1.48}return{deep:t,muscle:i,tissue:s,cords:a,ridges:r}}function ym(n,e){let{deep:t,muscle:i,tissue:r,cords:s}=vm(n,e),a=e.skin("#360f18",1.4,1.3,.91,1.17,1,8);Qe(n,a,[0,0,-2.55],[1.22,1.2,.88],.19,.95,70);let o=e.skin("#e4b499",1.45,.61,.51,.97,1,4),l=e.skin("#edc4a3",.33,.28,.25,.85,1,5),c=e.skin("#81d4d1",.46,.32,.1,.82,1,5),f=(m,u)=>[1.73*En(m)*u,1.14*ut(m)*u-.04-.1*ut(m)**2,.51-.095*En(2*m)+.048*ut(3*m)],p=$e(n,i,168,56);p.setShape((m,u)=>{let _=je*m,y=f(_,.962+1.68*u);return y[2]+=.21*ut(Zi*u)+.87*u*u+.14*ut(10*_+4*u)*u+.076*ut(7*u+5*_)+.047*ut(19*u+8*_)*u+.1*En(19*u+2*ut(7*_)+_)*u,y}),_m(p),$e(n,r,140,29).setShape((m,u)=>{let _=je*m,y=f(_,.928+.31*u);return y[2]+=.118*ut(u*Zi)-.032+.03*ut(15*_+3*u)+.015*En(42*_+9*u)+.035*En(5*_+3*u),y});for(let m of[-1,1]){let u=Qe(n,i,[m*.86,-.21,-1.39],[.41,.47,.81],.09,.9,65);u.rotation.y=m*.39,Qe(n,t,[m*1.46,.04,-.52],[.68,1.26,.77],.15,.78,64);for(let _=0;_<6;_++){let y=m*.76+.034*_;zt(n,i,[[y,.05*_-.45,-.81],[y*1.12,.03*_-.54,-1.24],[y*1.46,-.85,-2.21]],.072,.13)}}let d=[-1,1].map(m=>{let u=$e(n,o,106,35),_=$e(n,l,92,7),y=Array.from({length:16},(v,w)=>({u:.078+.846*w/15,cord:un(n,s,.008+.005*(w%3)/2),fork:un(n,s,.007,11)}));return v=>{u.setShape((w,S)=>{let A=Sn(w,S,m,v);return A[2]+=.016*ut(33*w+S*5+En(17*w))*ut(S*Zi)+.007*ut(91*w+S*5)*ut(S*Zi),A}),_.setShape((w,S)=>{let A=Sn(w,.947+.053*S,m,v);return A[2]+=.027*ut(Zi*S),A}),y.forEach(({u:w,cord:S,fork:A},M)=>{let F=[(w<.5?-1:1)*(.79+.087*En(M*7)),-.23+.16*m+.071*ut(11*M),-.76+.06*En(M*3)],C=Sn(w,1,m,v),U=[.077*ut(M*31),.13*m,.11*v.opening];S(F,C,U),A(C.map((R,P)=>R*.59+F[P]*.41+.968*U[P]),Sn(w+.044,.97,m,v),[0,.04*m,.016])})}}),h=$e(n,e.skin("#91bcbe",.85,.72,.14,.73,1,7),128,10),g=Array.from({length:18},(m,u)=>{let _=No(u*je/18),y=Qe(n,c,_,[.037,.044,.082],.05,1,16);return y.position.z+=.05,y}),x=[.47,.55].map(m=>({u:m,draw:un(n,c,.019,22),knot:Qe(n,c,[0,0,0],[.048,.034,.03],.045,1,18)}));return m=>{d.forEach(y=>y(m));let u=m.compare&&m.step.kind==="review",_=u?0:m.progress("ring");h.visible=_>.001,h.visible&&h.setShape((y,v)=>{let w=je*y,S=No(w),A=1+.044*En(v*je);return[S[0]*A-1.34*(1-_),S[1]*A+1.17*(1-_),S[2]+.071*ut(je*v)+.63*(1-_)]}),g.forEach((y,v)=>y.visible=!!_&&m.progress("cinch"+Math.floor(v/6))>v%6/6),x.forEach(({u:y,draw:v,knot:w},S)=>{let A=u?0:m.progress("chord"+S),M=Sn(y,.902,-1,m);w.position.fromArray(M),w.position.z+=.033,w.visible=A>.6,v([y>.5?.72:-.72,-.31,-.68],M,[.04,-.046,m.opening*.11+.24*(1-A)],A)})}}function Mm(n,e){let{deep:t,muscle:i,tissue:r,ridges:s}=vm(n,e),a=e.skin("#d6b4a3",1.72,1.47,.05,1.23,1,7),o=e.skin("#244458",.23,.63,.16,.74,1,5),l=e.skin("#dfc0b4",.28,.44,.15,.8,1,7),c=e.skin("#a5524e",2.12,1.41,.92,1.15,1,4),f=Qe(n,t,[.21,.07,-2.62],[2.02,2.06,1.06],.062,.87,92),p=$e(n,r,176,44),d=S=>p.setShape((A,M)=>{let T=je*A,F=er(T,.926+.59*M*M+.045*ut(5*T+.4)+.026*ut(9*T+1.1),S);return F[2]+=.088*ut(M*Zi)-.89*(1-M)**8+.023*ut(21*T+4*M)+.014*ut(17*M-42*T)+.04*ut(5*T-2*M),F}),h=$e(n,c,174,72);h.setShape((S,A)=>{let M=je*S,T=pn(M,1.13+3.9*A);return T[2]+=-.037+.16*ut(7*M+7*A)*A+.047*En(16*A+5*M)+.071*ut(19*M+7*A)*ut(A*Zi)+.068*En(3*M+7*A)+1.19*A*A+.19*ut(Zi*A),T}),_m(h);for(let S=0;S<11;S++){let A=2.18+.115*S,M=2.23+.37*ut(2*S),T=Array.from({length:14},(F,C)=>{let U=A+C*.088,R=pn(U,M+.071*ut(U*11+S*.48)+.044*C);return R[2]+=.1+.16*En(2*U+.3*S)+.03*C-.55*((C-6.5)/6.5)**6,R});zt(n,S%3?s:i,T,.091,.046,20,11)}let g=$e(n,a,144,60),x=g.geometry.attributes.uv;for(let S=0;S<x.count;S++){let A=je*x.getX(S),M=.5*x.getY(S);x.setXY(S,.5+M*En(A),.5+M*ut(A))}x.needsUpdate=!0;let m=$e(n,l,112,6),u=dn,_=xm(n,e,o),y=u.map((S,A)=>({a:S,stitch:un(n,o,.012),loop:un(n,o,.009),knot:Qe(n,o,[0,0,0],[.042,.032,.027],.11,1,22),tails:[un(n,o,.011,12),un(n,o,.011,12)]})),v=e.skin("#811322",.57,.57,.23,.34,1,5),w=u.map(()=>Qe(n,v,[0,0,0],[1,1,1],.09,1,23));return(S,A,M,T,F,C)=>{f.position.z=-2.65+.14*S.beat;let U=cf(S);return d(S),g.setShape((R,P)=>U(je*R,P)),m.setShape((R,P)=>{let D=U(je*R,.946+.054*P);return D[2]+=.012+.018*ut(Zi*P),D}),y.forEach(({a:R,stitch:P,loop:D,knot:N,tails:k},H)=>{let q=S.progress("stitch"+H),j=Eo(S,H),ae=U(R,.855),fe=er(R,1.39,S);ae[2]+=.017,fe[2]+=.076;let ge=.113+.097*(1-j),Xe=S.stitchIndex>H,He=ae.map((Ce,we)=>Ce*.56+fe[we]*.44);He[2]=Math.max(ae[2],fe[2])+.048;let J=Xe?1:pe((q-.9)*10);P(ae,He,[.007,.009,.35*ge],J),D(fe,He,[-.013,.014,ge*.47],J),N.visible=Xe,N.position.fromArray(He),k.forEach((Ce,we)=>{let he=we===0?-1:1;Ce(He,[He[0]+.133*he,He[1]+.056*he+.024*Math.cos(R),He[2]+.062],[0,.025*he,.033],Xe?1:0)});let ne=w[H],oe=pe((q-.35)*4)*(.061-.039*j)*(.81+.19*S.recoil);ne.visible=oe>0,ne.position.fromArray(fe),ne.scale.set(oe,oe*1.39,oe*.63)}),_(S,M,U,T,F,C)}}function Sm(n,e){let t=new gn(2,2,{depthTexture:new wi(2,2,Nn),samples:0}),i=new be,r=new qr,s=new Qr(-1,1,1,-1,0,2),a=new Gt({uniforms:{rgb:{value:t.texture},depth:{value:t.depthTexture},size:{value:i},nearFar:{value:new be(e.near,e.far)}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`});return r.add(new _t(new si(2,2),a)),o=>{n.getDrawingBufferSize(i),(t.width!==i.x||t.height!==i.y)&&t.setSize(i.x,i.y),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),n.render(r,s)}}var ho=new B;function Jn(n,e,t,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;ho.copy(e),ho[i]=0,ho.normalize();let c=.5*a/(a+o),f=1-ho.angleTo(n)/l;return Math.sign(ho[t])===1?f*c:o/(a+o)+c+c*(1-f)}var Wc=class n extends Ti{constructor(e=1,t=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,f=new B(e,t,i).divideScalar(2).subScalar(s),p=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=p.length/6,x=new B,m=.5/a;for(let u=0,_=0;u<p.length;u+=3,_+=2)switch(l.fromArray(p,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[u+0]=f.x*Math.sign(l.x)+c.x*s,p[u+1]=f.y*Math.sign(l.y)+c.y*s,p[u+2]=f.z*Math.sign(l.z)+c.z*s,d[u+0]=c.x,d[u+1]=c.y,d[u+2]=c.z,Math.floor(u/g)){case 0:x.set(1,0,0),h[_+0]=Jn(x,c,"z","y",s,i),h[_+1]=1-Jn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),h[_+0]=1-Jn(x,c,"z","y",s,i),h[_+1]=1-Jn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),h[_+0]=1-Jn(x,c,"x","z",s,e),h[_+1]=Jn(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),h[_+0]=1-Jn(x,c,"x","z",s,e),h[_+1]=1-Jn(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),h[_+0]=1-Jn(x,c,"x","y",s,e),h[_+1]=1-Jn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),h[_+0]=Jn(x,c,"x","y",s,e),h[_+1]=1-Jn(x,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function bm(n,e,t,i){let r=e.steel("#d8d0c9"),s=e.steel("#524859",.21),a=e.steel("#8b8c91"),o=e.steel("#fff6df",.12),l=e.steel("#252530",.26),c=new Nt;n.add(c);let f={};function p(v,w,S,A,M,T){let F=new _t(w,S);return F.position.set(A,M,T),v.add(F),F}function d(v,w,S,A,M,T){let F=new Jr(M,A,S-w,36);return F.rotateX(Math.PI/2),p(v,F,T,0,0,(w+S)/2)}function h(v,w,S,A,M,T,F,C=r){return p(v,new Wc(w,S,A,2,.012),C,M,T,F)}let g=new Nt;if(i){let v=e.steel("#84cdca",.18);for(let w of[0,.92]){h(g,.16,.94,.086,w,0,-.032,v),h(g,.118,.93,.074,w,0,.038);for(let S=0;S<6;S++){let A=d(g,.072,.087,.034,.034,a);A.position.x=w,A.position.y=-.357+S*.143}}Mr(g,[[0,.36,.045],[.086,.565,.128],[.54,.595,.16],[.87,.545,.12],[.92,.36,.045]],.041,r,36),n.add(g)}for(let v of i?["grasp","probe","needle","stabilizer","suction","catheter"]:Object.keys(ra)){let w=new Nt,S=[];if(c.add(w),f[v]={part:w,jaws:S},v==="catheter"){d(w,.04,12,.034,.047,e.steel("#338c92")),d(w,0,.124,.054,.054,r),p(w,new _n(.054,20,12),o,0,0,0);for(let A=0;A<5;A++)d(w,.18+A*.125,.224+A*.125,.041,.041,r)}else if(v==="stabilizer"){d(w,.06,11,.066,.113,r),d(w,.53,10,.095,.122,s),p(w,new _n(.104,22,16),a,0,0,.03);for(let A=0;A<4;A++)d(w,.25+A*.06,.28+A*.06,.072,.072,a)}else if(v==="hook"||v==="probe")d(w,.79,13,.109,.135,s),d(w,.78,.82,.115,.115,l),d(w,.27,.79,.039,.106,o),d(w,.14,.3,.029,.029,r),v==="hook"?Mr(w,[[0,0,.17],[0,0,.055],[.024,0,.005],[.095,0,-.025],[.125,0,.06]],.028,r,26):(d(w,0,.18,.018,.028,r),p(w,new _n(.044,18,12),r,0,0,0));else if(v==="suction"||v==="bag"){d(w,.04,12,.092,.108,r),d(w,0,.06,.099,.099,a),d(w,-.002,.001,.078,.078,l);for(let A=0;A<4;A++)d(w,.21+.047*A,.231+.047*A,.095,.095,a);if(v==="bag"){let A=p(w,new ai(.41,.021,12,54),o,0,0,-.35);A.scale.x=1.2,A.rotation.x=1.35}}else{d(w,1.15,12,.107,.136,s),d(w,.52,1.17,.098,.11,r),d(w,.42,.56,.075,.097,a);for(let T of[.52,.58,1.1,1.17])d(w,T,T+.018,.11,.11,a);let A=d(w,-.088,.088,.067,.067,r);A.position.z=.46,A.rotation.x=Math.PI/2;let M=d(w,-.092,.092,.032,.032,l);M.position.z=.46,M.rotation.x=Math.PI/2;for(let T of[-1,1]){let F=new Nt;if(w.add(F),S.push(F),F.position.set(.017*T,0,.46),v==="grasp"){let C=new zs;C.moveTo(-.06,0),C.lineTo(-.065,.399),C.quadraticCurveTo(-.063,.47,0,.47),C.quadraticCurveTo(.063,.47,.065,.399),C.lineTo(.06,0),C.closePath();let U=new Kr;U.moveTo(-.031,.11),U.lineTo(.031,.11),U.lineTo(.031,.389),U.quadraticCurveTo(0,.455,-.031,.389),U.closePath(),C.holes.push(U);let R=new Ja(C,{depth:.024,bevelEnabled:!0,bevelSegments:3,bevelSize:.008,bevelThickness:.006});p(F,R,r,.012,0,0).rotation.set(-Math.PI/2,0,Math.PI/2,"ZXY");for(let D=0;D<10;D++)h(F,.014,.022,.014,-T*.016,.047,-.105-D*.031,a)}else v==="needle"?(h(F,.05,.087,.465,.006*T,0,-.224),h(F,.035,.064,.22,-.014*T,0,-.353,a),T>0&&i!=="septum"&&Mr(F,[[0,0,-.45],[-.04,.146,-.49],[-.13,.189,-.52],[-.23,.12,-.53],[-.257,.025,-.525]],.013,r,22)):v==="scissors"?(h(F,.061,.04,.55,0,T*.023,-.22),h(F,.018,.042,.45,-T*.029,T*.023,-.267,o)):(h(F,.075,.122,.485,.03*T,0,-.19),h(F,.07,.116,.13,.016*T,0,-.449),h(F,.017,.085,.227,-.024*T,0,-.373,a))}}}let x=new B,m=new B,u=new B,_=new B,y=new St;return(v,w,S,A,M=0,T=0,F=0)=>{if(c.visible=!!v,g.visible=!!v&&w==="stabilizer",g.visible&&(g.position.fromArray(v),g.rotation.z=.13*M,g.rotation.y=.18),!v)return;let C=w==="hook"||w==="probe",U=C?1.73:w==="grasp"?1.36:1.27;c.scale.set(U,U,C?1.66:w==="grasp"?1.89:1.36),t===2?_.set(-6,.5,3.12):t?_.set(1.55-T*.59,5.6,3.95):_.set(-6+T*2.29-3.26*F,.78+T*3.46-1.15*F,3.26+2.46*F),i&&(_.set(t?5.8:-5.8,t?2.68:1.48,5.1),c.scale.multiplyScalar(i==="coronary"?.72:.79)),c.position.fromArray(v);for(let P in f)f[P].part.visible=P===w;if(w==="bag"){let P=f.bag.part.children.at(-1);P.visible=!A}x.copy(_).sub(c.position).normalize(),m.set(-x.y,x.x,0).normalize(),u.crossVectors(x,m).normalize(),c.quaternion.setFromRotationMatrix(y.makeBasis(m,u,x)),c.rotateZ((w==="grasp"?.69:.13)+M);let R=(1-S)*(w==="needle"?.16:w==="clip"?.33:.51)+.018;f[w].jaws.forEach((P,D)=>P.rotation.y=(D===0?1:-1)*R),t!==2&&(t?e.markB:e.markA).fromArray(v)}}var wm=[[0,.03,9.54],[-.12,-.25,5.94],[-.06,-.31,5.84],[-.64,1.19,7.15],[-.74,.69,9.35],[.19,.59,7.71],[0,1.28,10.38]];function Tm(n,e){let t=new kc({canvas:n,antialias:!0,powerPreference:"high-performance"}),i=new qr,r=new cn(36,1,.08,50);i.background=new ht("#260d15");let s=Sm(t,r),a=jp(),o=(e?{coronary:gm,mitral:ym,septum:Mm,aortic:um,pci:hm,pvi:dm}[e]:lm)(i,a),l=pm(i,a,e),c=["coronary","mitral","septum"].includes(e)&&mm(i,a,e),f=[0,1,2].map(S=>bm(i,a,S,e)),p=0,d=0,h={yaw:0,pitch:0,roll:0,zoom:1,light:1},g,x=wm[0];function m(){g=n.getBoundingClientRect(),t.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2048/g.width)),t.setSize(g.width,g.height,!1),r.aspect=g.width/g.height,r.updateProjectionMatrix()}m(),new ResizeObserver(m).observe(n);let u=new B;function _(S){return u.fromArray(S).project(r),[(u.x+1)*.5*g.width,(1-u.y)*.5*g.height]}function y(S,A,M){return u.set(S/g.width*2-1,1-2*A/g.height,.5).unproject(r),u.sub(r.position),u.multiplyScalar((M-r.position.z)/u.z).add(r.position).toArray()}function v(S,A,M){let T=Math.min(g.width*.94,g.height*1.52);return y(g.width*.5+(S-.5)*T,g.height*A,M)}function w(S,A,M,T,F=!1,C=!1){let U=wm[S.step.phase];if(S.index===1&&(U=[-.33,.63,8.68]),S.step.phase===0&&S.index===0&&(U=gt(U,[-.24,.52,9.82],S.fraction)),e&&(U=S.topic.views[S.step.phase]),C&&S.sewing){let[ne,oe]=Ni(S.stitchIndex);U=[.14+.59*ne,.63*oe,5.64]}let R=F?1:1-Math.exp(-4.85*A);x=gt(x,U,R);let[P,D,N]=x;d+=(Number(C)-d)*R;let k=(N-.52)*(1+d*.018*Math.sin(M*1.13))/h.zoom/Math.min(1,r.aspect/1.24),H=Math.PI/6,q=pe(h.yaw+d*.052*Math.sin(M*.84)+Math.atan2(Math.sin(h.roll)*Math.sin(H),Math.cos(H)),-.89,.89),j=pe(h.pitch+d*.033*Math.sin(M*1.53)+Math.asin(.5*Math.cos(h.roll))-H,-.74,.74);r.position.set(P+k*Math.sin(q)*Math.cos(j),D+k*Math.sin(j),.52+k*Math.cos(q)*Math.cos(j)),r.lookAt(P,D,.52),r.rotateZ(h.roll),r.updateMatrixWorld(),a.power.value=h.light,l(S);let ae=o(S,M,T,A,F,C);if(e){c&&c(S),T.forEach((ne,oe)=>{let Ce=oe===1&&ae;f[oe](Ce?Ce.handle:ne.pos,ne.name,ne.closure,!1,Ce?Ce.roll:ne.roll)}),f[2](null),s(i);return}p+=(+(S.index>0&&S.step.phase<5)-p)*R,T.forEach((ne,oe)=>f[oe](ne.pos,ne.name,ne.closure,S.step.phase>4||S.progress("bag")>.001,ne.roll||0,p,S.progress("release")));let fe=S.progress("lift"),ge=pe(S.progress("release")*3),Xe=pe((fe-.52)/.48),He=Xe*Xe*(3-2*Xe)*(1-ge*ge),J=pe((Xe-.83)*6)*(1-pe(ge*6));f[2](He>.001?gt([-5.05,.9,2.05],[-.57,2,1.32],He):null,"grasp",J,!1,-.37,0),s(i)}return{frame:w,screen:_,world:y,pointFromVideo:v,options:h,rect:()=>g,reset(){Object.assign(h,{yaw:0,pitch:0,roll:0,zoom:1,light:1})}}}var ey=typeof document<"u"&&new URL("tracker.js",document.currentScript?.src||location.href),ty=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]],Vu=()=>({x:.5,y:.5,closed:!1,last:-1/0,armed:!1,streak:0,scale:0,angle:0,rawX:0,rawY:0,vx:0,vy:0,label:0}),Gu=n=>Math.atan2(Math.sin(n),Math.cos(n)),Xc=(n,e)=>1-Math.exp(-Math.PI*2*n*e);function ny(n,e,t){let i=(c,f)=>Math.hypot((n[c].x-n[f].x)*e,n[c].y-n[f].y),r=c=>n[5][c]*.37+n[9][c]*.33+n[13][c]*.2+n[17][c]*.1,s=Math.max(.03,i(0,9),i(5,17),.94*i(0,5),.98*i(0,13)),a=Math.atan2((n[0].x-n[9].x)*e,n[0].y-n[9].y),o=t?.[0],l=o?(o.categoryName==="Left"?-1:1)*pe((o.score-.54)/.36):0;return{x:1-r("x"),y:r("y"),angle:a,scale:s,ratio:i(4,8)/s,points:n,label:l}}var Hu=class{constructor(){this.states=[Vu(),Vu()],this.dual=-1/0,this.zero=[null,null],this.singleZero=null,this.locked=!1,this.gain=1,this.mode="single"}calibrate(e){let t=this.states.filter(r=>e-r.last<220);if(!t.length)return!1;let i=r=>({x:r.x,y:r.y,scale:r.scale,angle:r.angle});if(t.length===2)this.zero=this.states.map(i);else{if(this.locked)return!1;this.singleZero=i(t[0])}return!0}read(e,t,i,r,s=[]){let a=e.map((d,h)=>ny(d,t,s[h])).sort((d,h)=>d.x-h.x),o=(d,h)=>{let g=this.states[h],x=i-g.last;if(x>850)return Math.abs(d.x-(h?.69:.31))+.075;let m=Math.min(.095,x*.001),u=Math.hypot(d.x-g.rawX-g.vx*m,d.y-g.rawY-g.vy*m),_=Math.max(0,-g.label*d.label),y=Math.min(1,Math.abs(Math.log(d.scale/g.scale)));return u+.19*_+.032*y+.027*Math.abs(Gu(d.angle-g.angle))};a.length===2&&(this.dual=i,o(a[0],1)+o(a[1],0)<o(a[0],0)+o(a[1],1)&&a.reverse());let l=this.locked||i-this.dual<650,c=l?"dual":"single",f=c!==this.mode;this.mode=c;let p=[null,null];for(let[d,h]of a.entries()){let g=a.length===2?d:l?+(o(h,1)<o(h,0)):r,x=this.states[g],m=pe((i-x.last)/1e3,.008,.095),u=i-x.last>260||f;u&&Object.assign(x,Vu(),{x:h.x,y:h.y,rawX:h.x,rawY:h.y,scale:h.scale,angle:h.angle,label:h.label,initial:{x:h.x,y:h.y,angle:h.angle,scale:h.scale}});let _=Xc(4,m);x.vx+=_*(pe((h.x-x.rawX)/m,-3,3)-x.vx),x.vy+=_*(pe((h.y-x.rawY)/m,-3,3)-x.vy);let y=Math.hypot(x.vx,x.vy),v=Xc(1.07+Math.min(12,14*y),m);x.x+=(h.x-x.x)*v,x.y+=(h.y-x.y)*v,x.rawX=h.x,x.rawY=h.y,x.angle+=Xc(3.3,m)*Gu(h.angle-x.angle),x.scale+=Xc(2.35,m)*(h.scale-x.scale),h.label&&(x.label+=_*(h.label-x.label)),x.last=i,h.ratio>.47&&(x.armed=!0);let w=x.armed&&h.ratio<(x.closed?.46:.285);x.streak=w!==x.closed?x.streak+1:0,x.streak>=2&&(x.closed=w,x.streak=0);let S=(l?this.zero[g]:this.singleZero)||{...x.initial,x:l?g?.67:.33:.5,y:.52},A=pe((l?g?.57:.43:.5)+(x.x-S.x)*(l?1.48:1.27)*this.gain,.04,.96),M=pe(.5+(x.y-S.y)*1.59*this.gain,.045,.955),T=pe(Math.log(x.scale/S.scale)*1.26,-.29,.34),F=pe(Gu(x.angle-S.angle)*1.45,-1.38,1.38),C=x.armed?pe((.86-h.ratio)/.62,0,x.closed?1:.86):0;p[g]={u:A,v:M,depth:T,roll:F,squeeze:C,closed:x.closed,points:h.points,ratio:h.ratio,returning:u}}return p}};function Am(n,e){let t=n.getContext("2d"),i=n.width,r=n.height;t.clearRect(0,0,i,r),e.forEach((s,a)=>{if(!s)return;let o=f=>[(1-s.points[f].x)*i,s.points[f].y*r];t.strokeStyle=a?"#a1ceff":"#69ffe4",t.shadowBlur=6,t.shadowColor="#060914",t.lineWidth=4.5;for(let f of ty)t.beginPath(),f.forEach(p=>t.lineTo(...o(p))),t.stroke();let[l,c]=o(0);t.fillStyle=t.strokeStyle,t.textAlign="center",t.font="bold 31px system-ui",t.fillText(a?"R":"L",pe(l,19,i-19),pe(c+37,32,r-4)),t.fillStyle=s.closed?"#ffbc74":"#fff",s.points.forEach((f,p)=>{t.beginPath(),t.arc(...o(p),p===4||p===8?7:3,0,Math.PI*2),t.fill()})})}var qc=class{constructor(e,t,i,r,s){Object.assign(this,{video:e,canvas:t,active:i,receive:r,status:s}),this.generation=0}calibrate(){return this.gestures?.calibrate(performance.now())}async start(e){if(this.on)return;let t=++this.generation;this.gestures=new Hu,this.on=!0,this.status("starting");let i=a=>{t===this.generation&&this.stop(a)},{video:r,canvas:s}=this;try{if(!navigator.mediaDevices?.getUserMedia){i("\u8BF7\u901A\u8FC7\u672C\u673A\u5730\u5740\u7528 Chrome \u6253\u5F00");return}let a=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:720},height:{ideal:480},frameRate:{ideal:30},...e?{deviceId:{exact:e}}:{facingMode:"user"}}});if(t!==this.generation){a.getTracks().forEach(d=>d.stop());return}if(this.stream=a,a.getVideoTracks()[0].onended=()=>i("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00"),r.srcObject=a,await r.play(),t!==this.generation)return;s.width=r.videoWidth,s.height=r.videoHeight,this.status("loading");let o=this.worker=new Worker(ey);o.onerror=()=>i("\u8FFD\u8E2A\u7EBF\u7A0B\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u7528\u65B0\u7248 Chrome \u91CD\u8BD5");let l=!1,c=-1,f=0,p=async d=>{if(t===this.generation&&(this.frame=requestAnimationFrame(p),!(l||r.readyState<2||c===r.currentTime||d-f<32||document.hidden))){l=!0,c=r.currentTime,f=d;try{let h=await createImageBitmap(r);if(t!==this.generation){h.close();return}o.postMessage({image:h,stamp:d},[h])}catch{i("\u6444\u50CF\u5934\u753B\u9762\u8BFB\u53D6\u5931\u8D25")}}};o.onmessage=({data:d})=>{if(t!==this.generation)return;if(d.error){console.error(d.error),i("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5728\u672C\u673A Chrome \u91CD\u8BD5");return}if(d.ready){this.status("ready"),this.frame=requestAnimationFrame(p);return}if(performance.now()-d.stamp>340){l=!1;return}let h=this.gestures.read(d.hands,s.width/s.height,d.stamp,this.active(),d.classes);Am(s,h),this.receive(h,d.stamp),l=!1},o.postMessage({init:!0})}catch(a){i({NotAllowedError:"\u672A\u83B7\u6444\u50CF\u5934\u6743\u9650\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u5141\u8BB8\u540E\u91CD\u8BD5",NotFoundError:"\u6CA1\u6709\u53EF\u7528\u7684\u6444\u50CF\u5934",NotReadableError:"\u6444\u50CF\u5934\u53EF\u80FD\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528"}[a.name]||"\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u6743\u9650")}}stop(e){++this.generation,this.on=!1,this.worker?.terminate(),cancelAnimationFrame(this.frame),this.stream?.getTracks().forEach(t=>t.stop()),this.video.srcObject=null,Am(this.canvas,[]),this.status("off",e)}};var Em=(n,e,t=[])=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(r=>{i.setAttribute(r,String(e[r]))}),t.length&&t.forEach(r=>{let s=Em(...r);i.appendChild(s)}),i},Wu=([n,e,t])=>Em(n,e,t);var Ze={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Xu=["svg",Ze,[["path",{d:"M20 6 9 17l-5-5"}]]];var qu=["svg",Ze,[["path",{d:"m6 9 6 6 6-6"}]]];var Yu=["svg",Ze,[["path",{d:"m18 15-6-6-6 6"}]]];var Yc=["svg",Ze,[["circle",{cx:"12",cy:"12",r:"10"}],["polygon",{points:"10 8 16 12 10 16 10 8"}]]];var Zu=["svg",Ze,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var Ju=["svg",Ze,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var Ku=["svg",Ze,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var $u=["svg",Ze,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var ju=["svg",Ze,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var Qu=["svg",Ze,[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]]];var eh=["svg",Ze,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var th=["svg",Ze,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var nh=["svg",Ze,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var ih=["svg",Ze,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var rh=["svg",Ze,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var sh=["svg",Ze,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var ah=["svg",Ze,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var oh=["svg",Ze,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var lh=["svg",Ze,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var ch=["svg",Ze,[["path",{d:"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"}],["path",{d:"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"6.5",cy:"9.5",r:".5",fill:"currentColor"}]]];var fh=["svg",Ze,[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]]];var uh=["svg",Ze,[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]]];var hh=["svg",Ze,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];var dh=["svg",Ze,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var iy={ChevronDown:qu,ChevronUp:Yu,CirclePlay:Yc,Video:hh,VideoOff:uh,Keyboard:Qu,Maximize:th,Minimize:nh,Timer:fh,Crosshair:Zu,Mouse:ih,Scan:oh,Play:sh,Pause:rh,RotateCcw:ah,Focus:$u,Tags:ch,SlidersHorizontal:lh,EyeOff:Ju,Eye:Ku,X:dh,LockKeyhole:eh,Check:Xu,Hand:ju},cs=n=>Wu(iy[n]),$=n=>document.querySelector(n),fi=n=>Array.from(document.querySelectorAll(n)),ea=n=>String(n).padStart(2,"0"),Zc=n=>ea(Math.floor(n/60))+":"+ea(Math.floor(n%60)),Cm=()=>fi("[data-i]").forEach(n=>n.replaceWith(cs(n.dataset.i)));function po(n,e,t=""){let i=$(n);if(i.replaceChildren(cs(e)),t){let r=document.createElement("span");r.textContent=t,i.append(r)}}function Rm(n,e){let t="url(#steel"+e+")",i={grasp:'<path d="M60 18L72 12 95 9Q100 10 96 13L73 17 66 20M60 22L72 28 95 31Q100 30 96 27L73 23 66 20" stroke-width="2.6" stroke="'+t+'"/>',stabilizer:'<path stroke="'+t+'" stroke-width="6" d="M56 20H71M71 8V32M93 8V32M71 10Q81 4 93 10"/><path d="M67 8V32M89 8V32" stroke="#89c8c3" stroke-width="2"/>',needle:'<path d="M58 20L86 15M58 20L86 25" stroke-width="4" stroke="'+t+'"/><path d="M84 16C100 6 103 25 91 28" stroke="#fff"/>',hook:'<path fill="#d6d4c9" d="M46 14L77 18 77 22 46 26Z"/><path d="M77 20H93Q99 20 96 26L92 28" stroke="#eee" stroke-width="2.8"/>',clip:'<path d="M58 20L75 12H95M58 20L75 28H95" stroke="'+t+'" stroke-width="6"/>',scissors:'<path d="M58 20L94 7 91 12 61 22 92 28 97 33Z" fill="#e5e6e8"/>',catheter:'<path d="M55 20H73Q85 20 95 10" stroke="#82d8cd" stroke-width="3"/><path stroke="#ddd" stroke-width="4" d="M90 14L96 10"/>',probe:'<path stroke="#dde3e6" stroke-width="3" d="M61 20H94"/><circle fill="#def" cx="94" cy="20" r="3"/>',bag:'<ellipse cx="80" cy="20" rx="17" ry="12" stroke="#adced9" stroke-width="2" fill="#b6d1de55"/>',suction:'<rect x="53" y="15" width="41" height="10" fill="'+t+'"/>'};return'<svg viewBox="0 0 102 40" fill="none"><defs><linearGradient id="steel'+e+'" x2="0" y2="1"><stop stop-color="#818489"/><stop offset=".34" stop-color="#fffdf8"/><stop offset=".66" stop-color="#666970"/><stop offset="1" stop-color="#c2c5c8"/></linearGradient></defs><path d="M1 14H42V26H1" fill="#545760"/><path d="M1 17H40" stroke="#898d93" stroke-width="2"/><rect x="32" y="14" width="31" height="12" rx="3" fill="'+t+'"/><path d="M35 14V26M56 14V26" stroke="#34363a"/>'+i[n]+"</svg>"}function Pm(n){let e=$("#overlay"),t=e.getContext("2d"),i="#66ffdb",r="#a4d5ff";function s(l,c,f,p,d=2,h){t.beginPath(),t.arc(l,c,f,0,Math.PI*2),h&&(t.fillStyle=h,t.fill()),p&&(t.strokeStyle=p,t.lineWidth=d,t.stroke())}function a(l,c,f=1.5){t.beginPath();for(let p of l)t.lineTo(...p);t.strokeStyle=c,t.lineWidth=f,t.stroke()}function o(l,c,f,p,d=i){let[h,g]=n.screen(c),{width:x,height:m}=n.rect(),u=h+f,_=g+p;t.font="500 13px system-ui";let y=t.measureText(l).width+22;u-y/2<0||u+y/2>x||_<16||_>m-16||(a([[h,g],[h+f*.64,_],[u,_]],d,1.2),s(h,g,3,"#fff",1,d),t.beginPath(),t.roundRect(u-y/2,_-14,y,28,7),t.fillStyle="#0b1115ed",t.fill(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=d,t.fillText(l,u,_))}return(l,c,f,p,d)=>{let{width:h,height:g}=n.rect(),x=Math.min(devicePixelRatio,2);if((e.width!==Math.round(h*x)||e.height!==Math.round(g*x))&&(e.width=Math.round(h*x),e.height=Math.round(g*x),t.setTransform(x,0,0,x,0,0)),t.clearRect(0,0,h,g),l.done||p.hidden)return;t.lineCap="round",t.lineJoin="round",t.shadowColor="#0009",t.shadowBlur=4;let{step:m}=l;if(l.id){if(p.labels||p.demo&&m.phase===0)for(let u of l.tags)o(...u)}else(p.labels||p.demo&&m.kind==="identify")&&(o("\u809D\u810F",[-2.23,.48,.24],-84,-49),m.phase<4&&o("\u80C6\u56CA",gt([-.13,.69,1.5],[-1.15,1.2,1.5],l.progress("lift")),-114,-34),l.progress("open")>.84&&(o("\u80C6\u56CA\u7BA1",mt(l.branch(0),.68),-94,61),o("\u80C6\u56CA\u52A8\u8109",mt(l.branch(1),.71),56,-64),o("\u4E3B\u80C6\u7BA1 \xB7 \u4FDD\u62A4",sa[2],110,42,"#ffb190")));if(p.guide&&!p.demo&&l.canSupport&&c[0].name===(l.supportTool||"grasp")&&(c.every(u=>u.tracked)||p.mode==="keyboard"||p.mode==="hybrid")&&!l.traction){let[u,_]=n.screen(l.supportPoint);s(u,_,16,i,1.5,"#0519176e"),t.save(),t.font="600 12px system-ui",t.textBaseline="middle",t.textAlign="center",t.fillStyle=i,t.fillText("L",u-23,_),t.restore()}if(p.guide&&!p.demo&&!l.searching&&m.kind!=="identify"){let[u,_]=n.screen(l.target),v=ft(l.target,c[f].pos)<.29&&m.side===f?i:"#fff";if(l.sewing&&l.stitchStage===2&&!l.assisted){let S=l.supportPoint,[A,M]=n.screen(S),T=n.screen([S[0]-.65,S[1]-.1,S[2]+.08]);t.setLineDash([5,5]),a([[A,M],T],i,2),t.setLineDash([]);let F=Math.atan2(T[1]-M,T[0]-A);t.save(),t.translate(...T),t.rotate(F),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}if(m.path.length>1){let S=l.path,A=[l.target,...S.filter((P,D)=>D/(S.length-1)>l.fraction)].map(n.screen);t.setLineDash([4,7]),t.lineDashOffset=-d*13,a(A,"#cefff5dc",1.8),t.setLineDash([]);let M=l.sewing&&l.stitchStage===1?Math.min(6,A.length-1):A.length-1,[T,F]=A[M],[C,U]=A[M-1]||[u,_],R=Math.atan2(F-U,T-C);t.save(),t.translate(T,F),t.rotate(R),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}let w=2+2*Math.cos(d*4);s(u,_,17+w,i+"90",1.25,"#29b59f28"),s(u,_,12,v,2),s(u,_,2.6,null,0,i),m.hold&&l.fraction&&(t.beginPath(),t.arc(u,_,16,-Math.PI/2,(l.fraction*2-.5)*Math.PI),t.strokeStyle=i,t.lineWidth=4,t.stroke())}c.forEach((u,_)=>{if(!u.tracked&&!(p.guide&&!p.demo&&(p.mode==="keyboard"||p.mode==="hybrid"&&!_)))return;let[y,v]=n.screen(u.pos);s(y,v,u.closed?6:10,_?r:i,2.2,"#080d1466"),s(y,v,2,null,0,"white")})}}var mh=new URL(".",document.currentScript.src),Ii=new URLSearchParams(location.search),Im=Ii.get("scene")||document.documentElement.dataset.defaultScene,Je=Object.hasOwn(ys,Im)?Im:null,O=Je?new Fo(Je):new gs,mo=O.topic?.phases||Uh,ia=O.topic?.rest||Nh,Dm=Je?{probe:"\u63A2\u9488",grasp:"\u6293\u94B3",stabilizer:"\u7A33\u5B9A\u5668",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668",catheter:"\u5BFC\u7BA1"}:ra;Cm();var ui=$("#field"),sn;try{sn=Tm(ui,Je)}catch(n){throw $("#fault").showModal(),n}var ry=Pm(sn),We=ia.map((n,e)=>({pos:n.slice(),goal:n.slice(),name:e?"hook":"grasp",closed:!1,closure:0,tracked:!1,seen:0,depth:0,roll:0,twist:0,squeeze:0})),gh=["mouse","keyboard","hybrid"],Fe={guide:!0,labels:!!Je,hidden:!1,demo:!1,mode:gh.includes(Ii.get("mode"))?Ii.get("mode"):"mouse"},Mn=ad({c:O,scope:sn,arms:We,opts:Fe,setGoal:Ot,press:jc,release:wr,takeOver:Li}),it=0,hn=null,_o=!1,Jt=null,Lm,go=0,yh,Mh,xh=performance.now(),ph=0,_h=!0,na=0,Fm=n=>!$(n).hidden,hi=()=>_o||O.done||!!$("dialog[open]")||!!$(".panel:not([hidden])");function Tr(n,e=!1,t=2100){let i=$("#toast");i.textContent=n,i.hidden=!1,i.classList.toggle("risk",e),clearTimeout(Lm),Lm=setTimeout(()=>i.hidden=!0,t)}function wr(n=hn,e=!0){n===0&&(O.traction=!1),n===hn&&hn!==null&&(hn=null,fs(O.up(e))),n!=null&&(We[n].closed=!1)}function Gn(){Mn.clear(),wr(hn,!1),O.traction=!1,We.forEach(n=>{n.closed=!1,n.depth=0,n.squeeze=0,n.twist=0}),Jt=null}function $c(n){n!==it&&(wr(hn,!1),it=n),vo()}function Ot(n,e,t=!1){let i=We[n];t&&(i.follow=null),t&&O.started&&!Fe.demo&&(O.travel[n]+=ft(e,i.goal)),i.goal=e}function sy(){O.done||(Fe.demo&&Li(),O.searching&&(O.incident.revealed=!0,O.hints++,O.events.push({title:"\u4F7F\u7528\u5B9A\u4F4D\u63D0\u793A",time:O.elapsed,hint:!0}),Ar()),O.step.kind==="identify"&&!Fe.labels&&(Fe.labels=!0,hs()),$c(O.step.side),We[it].name=O.step.tool,We[it].depth=0,Ot(it,O.target),Je&&(We[it].follow=O.index),O.canSupport&&Mn.owns(0)&&!O.traction&&(We[0].depth=0,We[0].name=O.supportTool||"grasp",Ot(0,O.supportPoint)),vo())}function Um(){if(O.done){oy();return}let{step:n}=O;O.canSupport&&(We[0].name=O.supportTool||"grasp"),Je&&["review","avalve","entrance","cinch0","appose"].includes(n.kind)&&!We[0].tracked&&Ot(0,ia[0]),Je&&n.kind==="liftP2"&&!We[1].tracked&&Ot(1,ia[1]),it=n.side,We[it].name=n.tool,We[it].depth=0,!Je&&!O.incident&&O.index===1&&(We[0].tracked||Ot(0,[-.45,.46,1.22]),We[1].tracked||Ot(1,[1.39,.18,1.55])),n.kind==="open"&&!We[0].tracked&&Ot(0,O.supportPoint),n.kind==="bag"&&Ot(0,[-2.68,.35,1.47]),n.kind==="clean"&&Ot(1,[1.69,.51,1.03]),n.kind==="extract"&&Ot(0,[-2.64,-.12,1.52]),Fe.demo&&(go=0,yh=We[it].pos.slice(),Mh=We[0].pos.slice()),Ar()}function Ar(){let n=O.step,e=Mn.owns(0);if($("#keyGuide").hidden=!e||Fe.demo||O.done,$("#rightKeys").hidden=Fe.mode!=="keyboard",$("#phaseId").textContent="\u9636\u6BB5 "+ea(n.phase+1)+" / "+ea(mo.length),$("#phaseName").textContent=mo[n.phase],$("#segments").innerHTML=mo.map((t,i)=>'<span class="'+(i<=n.phase?"filled":"")+'"></span>').join(""),$("#title").textContent=O.done?"\u5DF2\u5B8C\u6210\u7EC3\u4E60":n.title,$("#hint").textContent=O.done?"\u70B9\u51FB\u67E5\u770B\u672C\u6B21\u590D\u76D8\u3002":Fe.demo&&n.kind==="identify"?"\u89C2\u5BDF\u4E24\u6761\u5206\u652F\u4E0E\u65C1\u4FA7\u4E3B\u80C6\u7BA1\u7684\u4F4D\u7F6E\u3002":n.hint,$("#taskMeta span").textContent=Fe.demo?"\u6F14\u793A\u4E2D":O.done?"\u7EC3\u4E60\u7ED3\u675F":"\u5F53\u524D\u4EFB\u52A1",$("#inputHint").hidden=Fe.demo||O.done,!O.done){let t=$("#inputHint"),i=n.path.length>1?"\u6309\u4F4F\u62D6\u52A8":n.hold?n.tool==="suction"?"\u6309\u4F4F\u5438\u5F15":"\u6309\u4F4F\u64CD\u4F5C":"\u5355\u51FB\u64CD\u4F5C";t.replaceChildren(cs(bt.on?"Hand":"Mouse"),bt.on?n.path.length>1?"\u634F\u5408\u62D6\u52A8":"\u634F\u5408\u64CD\u4F5C":i);let r=document.createElement("span");r.textContent="\xB7";let s=document.createElement("kbd");s.textContent="F",Mn.owns(n.side)&&t.replaceChildren(cs("Keyboard"),n.side?"Enter \u64CD\u4F5C \xB7 \u65B9\u5411\u952E\u79FB\u52A8":"\u7A7A\u683C\u64CD\u4F5C \xB7 WASD \u79FB\u52A8"),t.append(r,s,O.searching?"\u663E\u793A\u4F4D\u7F6E":"\u5BF9\u51C6\u76EE\u6807"),O.searching?$("#hint").textContent="\u89C2\u5BDF\u5F02\u5E38\u4FE1\u53F7\uFF0C\u627E\u5230\u6E90\u5934\u5E76\u6309\u4F4F\u3002\u6309 F \u53EF\u8BF7\u6C42\u5B9A\u4F4D\u63D0\u793A\u3002":O.paired&&!O.assisted&&!Fe.demo&&!O.sewing&&($("#hint").textContent="\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\u3002"+n.hint)}$("#live").hidden=!Fe.demo,po("#demo",Fe.demo?"Hand":"CirclePlay",Fe.demo?"\u63A5\u7BA1\u64CD\u4F5C":"\u89C2\u770B\u6F14\u793A"),vo()}function vo(){We.forEach((n,e)=>{let t=$(e?"#right":"#left");t.classList.toggle("chosen",it===e),t.querySelector(".select").setAttribute("aria-pressed",it===e),t.dataset.tool!==n.name&&(t.dataset.tool=n.name,t.querySelector(".thumb").innerHTML=Rm(n.name,e),t.querySelector("strong").textContent=Dm[n.name]);let i=n.closed||n.closure>.65,r=i?n.name==="grasp"?"\u5939\u6301\u4E2D":"\u64CD\u4F5C\u4E2D":n.name==="grasp"||n.name==="clip"||n.name==="scissors"?"\u5F20\u5F00":"\u5C31\u7EEA";!i&&e===it&&!O.done&&ft(n.pos,O.target)<.265&&(r="\u5DF2\u5BF9\u51C6"),e===0&&O.traction&&(r=O.sewing&&O.stitchStage?"\u5939\u4F4F\u7EBF\u5C3E":"\u7275\u5F15\u4E2D"),O.sewing&&O.stitchStage&&e===0&&O.assisted&&!Fe.demo&&(r="\u8F85\u52A9\u5939\u7EBF"),e===1&&O.sewing&&O.held&&(r=["\u6301\u9488\u4E2D","\u7ED5\u7EBF\u4E2D","\u6536\u7D27\u4E2D"][O.stitchStage]),n.name==="stabilizer"&&(i||O.stable>.5)&&(r=O.stable>.5?"\u5C40\u90E8\u7A33\u5B9A":"\u652F\u6491\u4E2D"),n.tracked&&(r+=" \xB7 "+Math.round(n.roll*180/Math.PI)+"\xB0"),n.depth&&(r+=" "+(n.depth>0?"+":"")+Math.round(n.depth*10));let s=O.sewing&&O.stitchStage===2?O.loads.force:e===0&&O.traction?pe(ft(O.shift,[0,0,0])/.4):n.closure,a=Math.round(s*100)+"%";t.style.getPropertyValue("--pressure")!==a&&t.style.setProperty("--pressure",a);let o=t.querySelector("small");o.textContent!==r&&(o.textContent=r)})}function hs(){$("#guide").setAttribute("aria-pressed",Fe.guide),$("#labels").setAttribute("aria-pressed",Fe.labels),document.body.classList.toggle("clean",Fe.hidden),$("#restore").hidden=!Fe.hidden}function Sh(n){Gn(),_o=n,$("#resume").hidden=!n,$("#pause").title=n?"\u7EE7\u7EED (P)":"\u6682\u505C (P)",po("#pause",n?"Play":"Pause")}function yo(n=0,e=!1){Gn(),us(),$("#summary").close(),na=0,$("#toast").hidden=!0,O.reset(n),sn.reset(),Mo(),O.challenge=Ii.get("challenge")==="1",O.practiceLeak=!Je&&Ii.get("incident")==="1",Je&&e&&(O.tracers=!0,$("#flow").setAttribute("aria-pressed","true")),Je&&$("#compareValve").setAttribute("aria-pressed","false"),Fe.demo=e,O.playing=e,go=0,_h=!0,We.forEach((t,i)=>Object.assign(t,{pos:ia[i].slice(),goal:ia[i].slice(),follow:null,wrist:0,name:Je?i?O.topic.right:O.topic.left:i?"hook":"grasp",closure:0})),!Je&&n>0&&n<=3&&(We[0].pos=We[0].goal=[-1.15,.14,1.04]),e&&(O.started=!0),Sh(!1),Um(),hs()}function Li(){Fe.demo&&(Fe.demo=!1,O.playing=!1,Gn(),!O.done&&O.step.path.length>1&&O.fraction>0&&Ot(it,O.target),Ar(),Tr("\u5DF2\u63A5\u7BA1\uFF0C\u5F53\u524D\u8FDB\u5EA6\u5DF2\u4FDD\u7559",!1,1350))}function ay(n){let e=O.step;go+=n;let t=pe(go/(O.sewing?nd[O.stitchStage]:e.seconds)),i=l=>(l=pe(l),l*l*(3-2*l)),r=e.path.length>1?.27:.48,s=i(pe((t-r)/(.95-r)));(e.path.length>1||e.hold)&&(O.fraction=s*(e.tune?e.center:1));let a=We[it];a.closed=t>=r&&t<.96;let o=gt(yh,O.target,i(pe(t/r)));if(O.sewing&&t<r&&(o[2]+=.43*Math.sin(Math.PI*t/r)),Ot(it,o),a.pos=o,O.sewing){let l=Math.sin(Math.PI*t),c=O.supportPoint;O.traction=t>=.2;let f=O.stitchStage?Fr(O.stitchIndex,O.stitchStage===2?O.fraction:0):[c[0]-.23*l,c[1]+.078*l,c[2]+.144*l],p=gt(Mh,f,i(t/.22));t<.22&&(p[2]+=.37*Math.sin(Math.PI*t/.22)),Ot(0,p),We[0].closed=O.traction,We[0].roll=-.44*l,a.roll=.64*Math.sin(Math.PI*O.fraction)}e.kind==="lift"&&Ot(1,gt(ia[1],[1.39,.18,1.55],O.fraction)),t>=1&&(a.closed=!1,O.sewing?fs(O.nextStage()):fs(O.advance(!0)))}function fs(n){if(n.detached&&(hn=null,We[it].closed=!1),n.advanced&&(We.forEach(e=>{e.follow=null,e.closed=!1}),O.traction=!1),(n.transition||n.advanced&&Je==="septum")&&(We.forEach(e=>{e.closed=!1,e.follow=null}),O.traction=!1,hn=null,n.transition)){it=1,go=0,yh=We[1].pos.slice(),Mh=We[0].pos.slice(),!Fe.demo&&Mn.owns(0)&&Ot(0,O.supportPoint),Ar();return}n.advanced?(hn=null,We[it].closure=1,We[it].closed=!1,Um()):n.message&&Tr(n.message,n.risk)}function jc(n,e=!1){if(hi())return;Fe.demo&&Li();let t=We[n];if(t.closed=!0,n===0&&O.canSupport&&t.name===(O.supportTool||"grasp")){!O.gripSupport(t.goal)&&e&&Tr(Je?"\u5DE6\u624B\u5668\u68B0\u9760\u8FD1 L \u6807\u8BB0\u540E\u518D\u634F\u5408":"\u5DE6\u94B3\u9760\u8FD1\u80C6\u56CA\u9888\u540E\u518D\u634F\u5408\uFF0C\u53EF\u6301\u7EED\u7275\u5F15");return}if(hn!==null||e&&n!==it)return;Mn.owns(n)&&n===O.step.side&&(it=n);let i=O.press(t.goal,n,t.name,e);i.holding&&(hn=n),fs(i)}function oy(){let n=Fe.demo;if(Fe.demo=!1,O.playing=!1,Fe.hidden=!1,hs(),Gn(),Ar(),$("#finish").textContent=n?"\u6F14\u793A\u7ED3\u675F":"\u7EC3\u4E60\u590D\u76D8",Je&&!n&&O.start===0&&!O.demoSteps){try{localStorage.setItem("lab-v15-"+Je,"1")}catch{}let r=$("#cards .current em");r&&!r.textContent.includes("\u5DF2\u7EC3")&&(r.textContent+=" \xB7 \u5DF2\u7EC3")}let e=O.events.filter(r=>!r.error&&!r.demo&&!r.hint).length,t=[["\u7528\u65F6",Zc(O.elapsed)],["\u624B\u52A8\u64CD\u4F5C",e],["\u6F14\u793A\u64CD\u4F5C",O.demoSteps],["\u5904\u7406\u5F02\u5E38",O.repairs.length]];$("#stats").innerHTML=t.map(([r,s])=>"<div><strong>"+s+"</strong><small>"+r+"</small></div>").join("");let i=O.repairs.length?"\u5DF2\u590D\u67E5 "+O.repairs.length+" \u5904\u5F02\u5E38":"\u672A\u89E6\u53D1\u5F02\u5E38";$("#report").textContent=i+" \xB7 \u504F\u5DEE "+O.errors+" \u6B21 \xB7 \u5B9A\u4F4D\u63D0\u793A "+O.hints+" \u6B21",$("#log").innerHTML=O.events.map(r=>'<div class="'+(r.error?"error":"")+'"><time>'+Zc(r.time)+"</time>"+(r.demo?"\u6F14\u793A \xB7 ":"")+r.title+"</div>").join(""),na=performance.now()+680}var bt=new qc($("video"),$("#landmarks"),()=>it,cy,(n,e)=>{let t=n==="off";$("#preview").hidden=t,$("#camera").setAttribute("aria-pressed",!t),po("#camera",t?"Video":"VideoOff",t?"\u5F00\u542F\u6444\u50CF\u5934":"\u5173\u95ED\u6444\u50CF\u5934"),$("#camStatus").textContent={starting:"\u7B49\u5F85\u6444\u50CF\u5934\u6388\u6743",loading:"\u6B63\u5728\u52A0\u8F7D\u6A21\u578B",ready:"\u7B49\u5F85\u53CC\u624B"}[n]||"",n==="ready"&&(bt.gestures.locked=$("#dualLock").checked,bt.gestures.gain=Number($("#sensitivity").value),ly()),t&&(Fe.mode==="camera"&&wh(xo),$("#device").hidden=!0,We.forEach(i=>{i.tracked=!1,i.pinched=!1}),Gn(),e&&Tr(e+"\uFF0C\u53EF\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807",!1,4500)),Ar()});async function ly(){let n=bt.generation;try{let e=(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="videoinput");if(n!==bt.generation||e.length<2)return;let t=$("#device");t.replaceChildren(...e.map((i,r)=>new Option(i.label||"\u6444\u50CF\u5934 "+(r+1),i.deviceId))),t.value=bt.stream.getVideoTracks()[0].getSettings().deviceId,t.hidden=!1}catch{}}$("#device").onchange=()=>{let n=$("#device").value;bt.stop(),bt.start(n)};function cy(n){let e=n.filter(Boolean).length;Je&&(!O.held||e===2)&&(O.assisted=!bt.gestures.locked&&e<2);let t=bt.gestures,i=e===2?"\u53CC\u624B\u8FFD\u8E2A\u4E2D":e===1?t.locked?"\u5355\u4FA7\u5165\u955C":"\u5355\u624B\u8FFD\u8E2A\u4E2D":"\u7B49\u5F85\u53CC\u624B";$("#camStatus").textContent!==i&&($("#camStatus").textContent=i);let r=n.map((o,l)=>o?.closed?l?"\u53F3":"\u5DE6":"").join(""),s=O.sewing&&O.stitchStage&&e===2?"\u5DE6\u94B3\u5939\u7262\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u6CBF\u865A\u7EBF\u79FB\u52A8":e===0?"\u624B\u638C\u671D\u5411\u955C\u5934\uFF0C\u5F20\u5F00\u62C7\u6307\u548C\u98DF\u6307":O.traction?Je==="coronary"?"\u5DE6\u624B\u8C03\u8282\u7A33\u5B9A\u5668\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u94B3\u4FDD\u6301\u7275\u5F15\uFF0C\u53F3\u624B\u53EF\u72EC\u7ACB\u64CD\u4F5C":e===2&&O.canSupport?Je==="coronary"?"\u5DE6\u624B\u634F\u5408\u8C03\u6574\u4F4D\u7F6E\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u624B\u634F\u5408\u7275\u5F15\uFF0C\u53F3\u624B\u6267\u884C\u5F53\u524D\u64CD\u4F5C":r?r+"\u4FA7\u5DF2\u634F\u5408 \xB7 \u5F20\u5F00\u624B\u6307\u677E\u5F00":"\u8F6C\u8155\u65CB\u8F6C\u5668\u68B0 \xB7 \u6309 K \u6821\u51C6";if($("#camTip").textContent!==s&&($("#camTip").textContent=s),hi()||Fe.demo||Jt){We.forEach((o,l)=>{o.pinched=!!n[l]?.closed});return}let a=O.step;n.forEach((o,l)=>{if(!o)return;let c=We[l];(o.returning||!c.tracked)&&(wr(l,!1),c.pinched=o.closed),c.tracked=!0,c.seen=performance.now(),c.squeeze=o.squeeze,c.twist=o.roll;let f=l===0&&O.canSupport&&c.name===(O.supportTool||"grasp"),p=f?O.supportPoint:O.target,d=(f||l===it?p[2]:1.36)+o.depth,h=sn.pointFromVideo(o.u,o.v,d),g=ft(h,p);if(f&&!O.traction&&(g<.32||Je==="coronary"))h=p;else if(!f&&l===it&&O.step.kind!=="identify"&&!O.held&&g<.34){let x=pe((.34-g)/.15);h=gt(h,p,x)}Ot(l,h,!0),c.pinched!==o.closed&&(c.pinched=o.closed,o.closed&&a===O.step&&jc(l,!0),o.closed||wr(l))})}function us(){fi(".panel").forEach(n=>n.hidden=!0),$("#scope").classList.remove("on")}function bh(n){let e=!Fm(n);return us(),$(n).hidden=!e,n==="#lens"&&$("#scope").classList.toggle("on",e),Gn(),e}function Nm(n,e,t,i){let r=document.createElement("button");if(r.className="option"+(e?" active":""),i){let s=document.createElement("span");s.textContent=i,r.append(s)}return r.append(n),e&&r.append(cs("Check")),r.onclick=()=>{us(),t()},r}function fy(n){let e=$("#picker");if(Fm("#picker")&&e.dataset.side===String(n)){us();return}us(),bh("#picker"),e.dataset.side=n,e.style.left=n?"auto":"var(--gap)",e.style.right=n?"var(--gap)":"auto",e.innerHTML="<h4>"+(n?"\u53F3":"\u5DE6")+"\u624B\u5668\u68B0</h4>";for(let[t,i]of Object.entries(Dm))e.append(Nm(i,t===We[n].name,()=>{Li(),$c(n),We[n].name=t,vo()},O.step.tool===t&&O.step.side===n?"\u63A8\u8350":"\u2014"))}function Mo(){for(let n of fi("#lens input")){let e=n.dataset.prop,t=sn.options[e];n.value=t,n.previousElementSibling.textContent=e==="roll"?Math.round(t*180/Math.PI)+"\xB0":e==="zoom"?t.toFixed(2)+"\xD7":Math.round(t*100)+"%"}$("#zoomReadout").textContent=sn.options.zoom.toFixed(1)+"\xD7"}$("#phase").onclick=()=>{if(!bh("#phases"))return;let n=$("#phases");n.innerHTML="<h4>\u4ECE\u6240\u9009\u9636\u6BB5\u91CD\u65B0\u7EC3\u4E60</h4>",mo.forEach((e,t)=>n.append(Nm(e,t===O.step.phase,()=>yo(t),ea(t+1))))};var xo=Fe.mode;function wh(n){Fe.mode=xo=n,$("#mode").value=n,Je&&(O.assisted=n==="mouse")}function Th(n){Fe.demo&&Li(),Gn(),bt.on&&n!=="camera"&&bt.stop(),We.forEach(e=>{e.follow=null,e.wrist=0,e.closed=!1}),it=O.step.side,n==="camera"?(Fe.mode="camera",$("#mode").value="camera",bt.on||bt.start()):(wh(n),O.canSupport&&Mn.owns(0)&&Ot(0,O.supportPoint)),Ar(),ui.focus({preventScroll:!0})}wh(Fe.mode);$("#mode").onchange=n=>Th(n.target.value);$("#camera").onclick=()=>Th(bt.on?xo:"camera");$("#calibrate").onclick=()=>Tr(bt.calibrate()?"\u5DF2\u6821\u51C6\uFF0C\u79FB\u52A8\u624B\u638C\u63A7\u5236\u5668\u68B0":"\u8BF7\u5148\u5C06\u624B\u638C\u653E\u5165\u955C\u5934");$("#dualLock").onchange=n=>{bt.gestures&&(bt.gestures.locked=n.target.checked),n.target.blur()};$("#sensitivity").oninput=n=>{let e=Number(n.target.value);bt.gestures&&(bt.gestures.gain=e),$("#gain").textContent=e.toFixed(1)+"\xD7"};$("#sensitivity").onchange=n=>n.target.blur();$("#guide").onclick=()=>{Fe.guide=!Fe.guide,hs()};$("#labels").onclick=()=>{Fe.labels=!Fe.labels,hs()};$("#scope").onclick=()=>{Mo(),bh("#lens")};$("#hide").onclick=$("#restore").onclick=()=>{Fe.hidden=!Fe.hidden,hs()};$("#reset").onclick=$("#restart").onclick=()=>yo();$("#replay").onclick=()=>yo(0,!0);$("#pause").onclick=$("#resume").onclick=()=>{O.done?$("#summary").showModal():Sh(!_o)};$("#demo").onclick=()=>Fe.demo?Li():yo(Ii.has("phase")?O.start:0,!0);$("#take").onclick=Li;$("#help").onclick=()=>{Gn(),$("#manual").showModal()};$("#recenter").onclick=()=>{sn.reset(),Mo()};$("#fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Tr("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")}};document.onfullscreenchange=()=>po("#fullscreen",document.fullscreenElement?"Minimize":"Maximize");fi(".dismiss").forEach(n=>n.onclick=()=>n.closest("dialog").close());fi(".select").forEach((n,e)=>n.onclick=()=>{Li(),$c(e)});fi(".swap").forEach((n,e)=>n.onclick=()=>fy(e));fi("#lens input").forEach(n=>n.oninput=()=>{sn.options[n.dataset.prop]=Number(n.value),Mo()});document.addEventListener("pointerdown",n=>{n.target.closest(".panel,#phase,.swap,#scope,#scenes")||($(".panel:not([hidden])")&&n.target===ui&&(n.stopPropagation(),n.preventDefault()),us())},!0);function Qc(n,e){let t=sn.rect(),i=We[e],r=sn.world(n.clientX-t.left,n.clientY-t.top,(O.step.side===e?O.target[2]:1.1)+i.depth);Ot(e,r,!0)}ui.oncontextmenu=n=>n.preventDefault();ui.onpointerdown=n=>{if(O.done){na=0,$("#summary").showModal();return}if(hi())return;let e=n.button===2||n.altKey;if(ui.setPointerCapture(n.pointerId),!e&&Fe.demo){Li();return}!e&&Mn.owns(it)||(Jt={id:n.pointerId,x:n.clientX,y:n.clientY,i:it,orbit:e},e||(Qc(n,it),jc(it)))};ui.onpointermove=n=>{if(!hi())if(Jt?.orbit){let e=sn.options;e.yaw=pe(e.yaw+(Jt.x-n.clientX)*.003,-.63,.63),e.pitch=pe(e.pitch+(n.clientY-Jt.y)*.003,-.54,.54),Jt.x=n.clientX,Jt.y=n.clientY}else!Fe.demo&&!Mn.owns(it)&&(!We[it].tracked||Jt)&&Qc(n,Jt?.i??it)};function uy(n){!Jt||n.pointerId!==Jt.id||(Jt.orbit||(n.type==="pointerup"&&hn===Jt.i&&(Qc(n,Jt.i),fs(O.move(We[Jt.i].goal,0))),wr(Jt.i,n.type==="pointerup")),Jt=null)}ui.onpointerup=ui.onpointercancel=ui.onlostpointercapture=uy;ui.addEventListener("wheel",n=>{if(n.preventDefault(),hi())return;let e=We[it];n.shiftKey?(e.depth=pe(e.depth-(n.deltaY||n.deltaX)*.002,-.65,1.25),Qc(n,it)):(sn.options.zoom=pe(sn.options.zoom*Math.exp(-n.deltaY*.0016),.82,1.65),Mo())},{passive:!1});var hy={KeyG:"#guide",KeyA:"#labels",KeyB:"#labels",KeyP:"#pause",KeyH:"#hide",KeyR:"#reset",KeyC:"#scope",Slash:"#help"};document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||$("dialog[open]")||["INPUT","SELECT"].includes(n.target.tagName))return;if(n.code==="Space"&&n.preventDefault(),n.repeat){n.code==="Enter"&&Fe.mode==="keyboard"&&n.preventDefault();return}if(n.code==="Escape"){us(),Fe.hidden=!1,hs();return}if(n.code==="KeyM"){Th(gh[(gh.indexOf(Fe.mode)+1)%3]);return}if(!hi()&&(n.code.startsWith("Shift")&&Mn.modifier(n.code,!0),Mn.key(n.code,!0))){n.preventDefault();return}let e=hy[n.code];if(e){$(e).click();return}hi()||(n.code==="Space"&&jc(it),(n.code==="Digit1"||n.code==="Digit2")&&(Li(),$c(n.code==="Digit1"?0:1)),n.code==="KeyF"&&sy(),n.code==="KeyK"&&bt.on&&$("#calibrate").click())});document.addEventListener("keyup",n=>{n.code.startsWith("Shift")&&Mn.modifier(n.code,!1),!Mn.key(n.code,!1)&&n.code==="Space"&&wr(hn??it)});window.addEventListener("blur",()=>{Gn()});window.addEventListener("pagehide",()=>{bt.on&&bt.stop()});document.addEventListener("visibilitychange",()=>{xh=performance.now(),document.hidden&&(Gn(),bt.on&&bt.stop("\u9875\u9762\u5207\u5230\u540E\u53F0\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"),O.started&&!O.done&&!_o&&Sh(!0))});function Om(n){let e=pe((n-xh)*.001,0,.1);if(xh=n,na&&n>=na&&(na=0,O.done&&!$("#summary").open&&$("#summary").showModal()),!hi()){ph+=e,Hh(O,e),Je&&O.stepTime(e),O.started&&(O.elapsed+=e);for(let[i,r]of We.entries())r.tracked&&n-r.seen>255&&(r.tracked=!1,r.pinched=!1,r.twist=0,r.squeeze=0,Jt||wr(i,!1),i===0&&O.canSupport&&Ot(0,O.supportPoint));Fe.demo||Mn.tick(e,hn),Je&&!Fe.demo&&We[it].follow===O.index&&Ot(it,O.target),Fe.demo?ay(e):hn!==null&&fs(O.move(We[hn].goal,e))}We.forEach((i,r)=>{let s=r===0&&i.name===(O.supportTool||"grasp")&&O.canSupport&&!i.tracked&&it!==0&&(!Mn.owns(0)||Fe.demo)&&!(Fe.demo&&O.sewing);s&&!O.traction&&!hi()&&!(Fe.demo&&O.sewing)&&Ot(0,O.sewing&&O.stitchStage===2&&O.assisted?Fr(O.stitchIndex,O.fraction):O.supportPoint),i.pos=gt(i.pos,i.goal,1-Math.exp(-e*(i.tracked?29:42))),i.roll+=((i.tracked?i.twist:i.wrist||0)-i.roll)*(1-Math.exp(-23*e));let a=i.tracked&&!Fe.demo?i.squeeze:0;i.closure+=((i.closed||s?1:a)-i.closure)*(1-Math.exp(-30*e))}),hi()||O.tension(We[0].pos,e,We[1]),sn.frame(O,_o?0:e,ph,We,_h,Fe.demo),_h=!1,ry(O,We,it,Fe,ph),Je&&Bm(),dy();let t=Zc(O.elapsed);$("#timer time").textContent!==t&&($("#timer time").textContent=t),vo(),requestAnimationFrame(Om)}var vh=[...Object.entries(ys).map(([n,e])=>[n,e.name,e.desc,e.group,e.type,pf(n).length]),["biliary","\u8179\u8154\u955C\u80C6\u56CA\u5207\u9664\u672F","\u7275\u62C9\u3001\u5206\u79BB\u4E0E\u5939\u95ED\u3002\u9510\u5668\u89E6\u53CA\u56CA\u58C1\u65F6\u4F1A\u5916\u6EA2\u80C6\u6C41\u3002","\u8179\u8154\u955C","\u809D\u80C6",19]];for(let n of["\u5168\u90E8","\u5FC3\u810F\u5916\u79D1","\u7ECF\u5BFC\u7BA1\u4ECB\u5165","\u8179\u8154\u955C"]){let e=document.createElement("button");e.textContent=n,e.setAttribute("aria-pressed",n==="\u5168\u90E8"),e.onclick=()=>{fi("#filters button").forEach(t=>t.setAttribute("aria-pressed",t===e)),fi("#cards a").forEach(t=>t.parentElement.hidden=n!=="\u5168\u90E8"&&!n.endsWith(t.dataset.group))},$("#filters").append(e)}var Kc=n=>new URL((mh.pathname==="/"?"try/play":"")+"?scene="+n+(xo==="mouse"?"":"&mode="+xo),mh).href;for(let[n,e,t,i,r,s]of vh){let a=document.createElement("a");a.href=Kc(n),a.addEventListener("click",()=>{a.href=Kc(n)});let o=(Je||"biliary")===n;a.dataset.group=i;let l="";try{localStorage.getItem("lab-v15-"+n)==="1"&&(l=" \xB7 \u5DF2\u7EC3")}catch{}a.innerHTML='<img alt="" src="'+mh.pathname+"scenes/"+n+'.jpg?v=15"><em>'+i+" / "+r+" \xB7 "+s+" \u9879"+l+"</em><strong>"+e+(o?" \xB7 \u5F53\u524D":"")+"</strong><span>"+t+"</span>",o&&(a.classList.add("current"),a.onclick=p=>{p.preventDefault(),$("#library").close()});let c=document.createElement("article");c.append(a);let f=document.createElement("button");f.append(cs("CirclePlay"),"\u6F14\u793A"),f.setAttribute("aria-label","\u89C2\u770B"+e+"\u6F14\u793A"),f.onclick=()=>location.assign(Kc(n)+"&demo=1"+(n==="biliary"?"&incident=1":"")),c.append(f),$("#cards").append(c)}$("#scenes").onclick=()=>{Gn(),$("#library").showModal()};if(Je){let n=O.topic.name;Je==="pvi"&&($("#flow").title="\u663E\u793A\u6A21\u62DF\u6FC0\u52A8\u6CE2\u524D"),$("#scenes span").textContent=n,document.title="Laparo Lab \xB7 "+n,$("#field").setAttribute("aria-label","\u5FC3\u810F\u4E09\u7EF4\u6A21\u578B \xB7 "+n),$("#monitor").hidden=!1,$("#slow").onclick=()=>{O.speed=O.speed===1?.25:1,$("#slow").setAttribute("aria-pressed",O.speed!==1),$("#slow").textContent=O.speed===1?"\u6162\u653E \xD7 0.25":"\u6062\u590D\u539F\u901F \xD7 1"},$("#compareValve").onclick=()=>{O.compare=!O.compare,$("#compareValve").setAttribute("aria-pressed",O.compare),Bm()},$("#flow").onclick=()=>{O.tracers=!O.tracers,$("#flow").setAttribute("aria-pressed",String(O.tracers)),O.tracers&&Tr(Je==="pvi"?"\u6FC0\u52A8\u4F20\u64AD\u793A\u610F\uFF0C\u4EC5\u8868\u793A\u73AF\u7EBF\u5185\u5916\u7684\u76F8\u5BF9\u53D8\u5316\u3002":"\u793A\u610F\u6D41\u5411\u4E0E\u76F8\u5BF9\u901F\u5EA6\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6D41\u91CF",!1,2400)},$("#rate").oninput=t=>{O.bpm=Number(t.target.value)},$("#rate").onchange=t=>t.target.blur(),$("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u9760\u8FD1 L \u6807\u8BB0\u540E\u634F\u5408\u53EF\u8C03\u8282\u652F\u6491\uFF0C\u53F3\u624B\u72EC\u7ACB\u64CD\u4F5C\u3002\u53EA\u6709\u4E00\u53EA\u624B\u65F6\u53EF\u4F7F\u7528\u81EA\u52A8\u652F\u6491\u3002\u6A21\u62DF\u5FC3\u7387\u53EF\u5728\u5DE6\u4FA7\u8C03\u8282\u3002",$("#next").hidden=!1;let e=vh[(vh.findIndex(t=>t[0]===Je)+1)%Object.keys(ys).length];$("#next").textContent="\u4E0B\u4E00\u573A\u666F \xB7 "+e[1],$("#next").onclick=()=>location.assign(Kc(e[0]))}var ta=$("#challenge");ta.onclick=()=>{hi()||O.incident||(Je?(Gn(),O.challenge=!O.challenge,Ar(),Tr(O.challenge?"\u8FDB\u9636\u6A21\u5F0F \xB7 \u590D\u67E5\u65F6\u81EA\u884C\u5B9A\u4F4D\u5F02\u5E38\uFF0C\u53CC\u624B\u6A21\u5F0F\u9700\u4FDD\u6301\u5DE6\u4FA7\u652F\u6491\u3002":"\u5DF2\u6062\u590D\u6309\u64CD\u4F5C\u8D28\u91CF\u5224\u5B9A\u3002",!1,3200)):(Gn(),fs(Hn(O))))};function dy(){let n=O.incident,e=O.step,t=e.tune;if(ta.hidden=!!n||O.done||(Je?Fe.demo||!O.steps.slice(O.index).some(r=>r.finding):e.phase>3||O.depleted>.85),Je){let r=O.challenge?"\u8FDB\u9636\u5DF2\u5F00":"\u8FDB\u9636\u7EC3\u4E60";ta.getAttribute("aria-pressed")!==String(O.challenge)&&ta.setAttribute("aria-pressed",O.challenge),ta.textContent!==r&&(ta.textContent=r)}if($("#reaction").hidden=!n&&!t||O.done,!n&&!t||O.done)return;$("#reaction").classList.toggle("alert",!!n),$("#statusLine").textContent=n?n.name+" \xB7 "+(n.stage+1)+" / "+n.tasks.length:t+" \xB7 \u7EFF\u8272\u533A\u95F4\u677E\u5F00";let i=$("#band");i.classList.toggle("target",!!t),t&&i.style.setProperty("--mid",100*e.center+"%"),i.style.setProperty("--value",100*(t?O.fraction:n.level)+"%"),$("#amount").textContent=t?(Fe.demo?"\u8C03\u8282\u793A\u610F":O.fraction<e.center-.105?"\u6309\u4F4F\u589E\u52A0":O.fraction<=e.center+.105?"\u73B0\u5728\u677E\u5F00":"\u8FC7\u91CF")+" \xB7 "+Math.round(O.fraction*100)+"%":n.label+" \xB7 "+(n.level<.005?"\u5DF2\u6D88\u9000":Math.round(100*n.level)+"%")}function Bm(){let n=(t,i)=>{$(t).textContent!==i&&($(t).textContent=i)},e=O.stopped?"\u6682\u505C":Je==="coronary"?O.graft>.8?"\u6865\u8840\u7BA1\u704C\u6CE8":"\u8FDC\u7AEF\u704C\u6CE8\u51CF\u5F31":Je==="mitral"?O.flow<-.01?"\u53CD\u6D41":O.opening<.1?"\u5BF9\u5408":"\u6D41\u5165\u5FC3\u5BA4":Je==="pci"?O.lumen>.8?"\u7BA1\u8154\u6269\u5F20":"\u8840\u6D41\u53D7\u9650":Je==="pvi"?"\u6FC0\u52A8\u6CE2":Je==="aortic"?O.beat>.33?"\u5C04\u8840":"\u74E3\u53E3\u95ED\u5408":O.progress("unroll")>.99?O.residual("gap")?"\u6B8B\u4F59\u5206\u6D41":"\u5DF2\u8986\u76D6":"\u5DE6\u5411\u53F3\u5206\u6D41";if(n("#flow",O.tracers?"\u793A\u610F \xB7 "+e:Je==="pvi"?"\u663E\u793A\u6FC0\u52A8\u6CE2":"\u663E\u793A\u8840\u6D41\u793A\u610F"),$("#sewing").hidden=!O.sewing,O.sewing){let t=O.stitchStage,i=O.fraction,r=t?t+1:i<.5?0:1,s=["\u8FDB\u9488","\u62C9\u7EBF","\u7ED5\u7EBF","\u6536\u7ED3"][r],a=O.loads.force;n("#stitchNote",s+" \xB7 "+Math.round((t?i:r?2*i-1:2*i)*100)+"%"),n("#stitchCount","\u7B2C "+(O.stitchIndex+1)+" / 4 \u9488"),fi("#passes span").forEach((d,h)=>{d.classList.toggle("on",r===h),d.classList.toggle("ok",r>h)}),$("#strain").value=a,n("#load",a<.13?"\u677E\u5F1B":a<.55?"\u53D7\u529B":"\u7EF7\u7D27");let o=!O.assisted&&!Fe.demo,l=Fe.mode==="keyboard"?"\u6309\u4F4F Enter":bt.on?"\u53F3\u624B\u634F\u5408":"\u6309\u4F4F\u5DE6\u952E",c=bt.on?"\u5DE6\u624B\u634F\u5408 L \u7EBF\u5C3E":"\u7A7A\u683C\u5939\u4F4F L \u7EBF\u5C3E",f=o&&t?c+"\uFF0C":"",p=r<2?(o&&O.paired?"\u5DE6\u624B\u5939\u6301 L\uFF0C":"")+l+"\uFF0C\u6CBF\u865A\u7EBF\u7A7F\u8FC7\u8865\u7247\uFF0C\u5411\u5916\u62BD\u7EBF\u3002":r===2?f+l+"\uFF0C\u4ECE\u53F3\u4FA7\u6CBF\u7BAD\u5934\u9006\u65F6\u9488\u7ED5\u4E00\u5708\u3002":f+l+"\uFF0C"+(o?"\u53CC\u624B\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00\u3002":"\u5411\u53F3\u62C9\u7D27\uFF0C\u5DE6\u94B3\u81EA\u52A8\u5BF9\u62C9\u3002");if(Fe.mode==="keyboard"&&!Fe.demo){let d=O.path,h=sn.screen(O.target),g=sn.screen(d[Math.min(d.length-1,Math.floor(O.fraction*(d.length-1))+1)]),x=g[0]-h[0],m=g[1]-h[1],u=Math.abs(x)>Math.abs(m)?x>0?"\u2192":"\u2190":m>0?"\u2193":"\u2191",_=t===2?"A + \u2192 \u5BF9\u62C9":"\u65B9\u5411\u952E "+u;n("#inputHint","F \u5BF9\u51C6  \xB7  "+(Fe.guide?_:"\u81EA\u7531\u79FB\u52A8")+"  \xB7  Shift \u5FAE\u8C03")}n("#hint",Fe.demo?["\u5F27\u9488\u968F\u6301\u9488\u94B3\u8F6C\u52A8\uFF0C\u538B\u5165\u8865\u7247\u8FB9\u7F18\u3002","\u9488\u5C16\u9732\u51FA\uFF0C\u7EBF\u5C3E\u968F\u53F3\u94B3\u5411\u5916\u6ED1\u52A8\u3002","\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u5E26\u7EBF\u6210\u73AF\u3002","\u53CC\u7AEF\u5206\u79BB\uFF0C\u7EBF\u5708\u4E0B\u79FB\uFF0C\u8FB9\u7F18\u9010\u6E10\u805A\u62E2\u3002"][r]:p),n("#taskMeta span",Fe.demo?"\u6F14\u793A\u4E2D":O.needsLeft?"\u7B49\u5F85\u5DE6\u94B3\u5939\u7EBF":O.held?"\u64CD\u4F5C\u4E2D":t&&i===0?"\u677E\u5F00\u540E\u91CD\u65B0\u5939\u6301":"\u5F53\u524D\u4EFB\u52A1")}n("#bpm",O.stopped?"\u6682\u505C":O.bpm+" bpm"),n("#cycle",O.stopped?"\u9759\u6001\u64CD\u4F5C":O.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),n("#phys",Je==="pvi"?"\u9694\u79BB "+[-1,1].filter(t=>O.isolation(t)>.99).length+" / 2":Je==="pci"?O.progress("deploy")?"\u652F\u67B6\u5C55\u5F00":"\u5C40\u90E8\u72ED\u7A84":Je==="aortic"?O.progress("seat")?"\u751F\u7269\u74E3":"\u539F\u751F\u74E3":Je==="coronary"?O.stable>.4?"\u5C40\u90E8\u7A33\u5B9A":"\u81EA\u4E3B\u640F\u52A8":Je==="mitral"?O.correction>.9?"\u5BF9\u5408\u590D\u770B":O.stopped?"\u540E\u53F6\u7275\u5F15":"\u74E3\u53F6\u5F00\u5408":"\u5DF2\u56FA\u5B9A "+[0,1,2,3].filter(t=>O.progress("stitch"+t)>=.99).length+" / 4"),$("#compareValve").hidden=Je!=="mitral"||O.step.kind!=="review"||O.done,$("#compareValve").hidden||n("#compareValve",O.compare?"\u8FD4\u56DE\u8FDE\u63A5\u540E":"\u67E5\u770B\u8FDE\u63A5\u524D"),$("#wave").value=O.stopped?0:O.beat,$("#rate").disabled=$("#slow").disabled=O.stopped}var Jc=Number(Ii.get("phase"))-1;yo(Number.isInteger(Jc)&&Jc>=0&&Jc<mo.length?Jc:0,Ii.get("demo")==="1");Ii.get("library")==="1"&&$("#library").showModal();Je&&Ii.get("flow")==="1"&&(O.tracers=!0,$("#flow").setAttribute("aria-pressed","true"));requestAnimationFrame(Om);})();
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
