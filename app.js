(()=>{var ts=24,ys=20,Bf=ts*(ys+1),vd=Math.PI*2,zr=(n,e)=>3*(n*ts+(e+ts)%ts),{sin:Vr,cos:Qo,exp:Ia,sqrt:G0}=Math;function el(n,e,t,i){let s=Math.max(0,Vr(Math.PI*n)),r=(1-n)**1.48,a=s**(.46-.053*t)*(.8+.18*n-.08*t-.14*t*r),o=.29-.15*s-.54*t*r-.78*i*r-.17*t*s+.045*Vr(5*n+.27)*t-.2*t*n,l=-.85+n*1.87+t*(.5+n*.94)+.3*i*r,c=.64+.22*s+.17*n+.09*t,f=1+.027*Vr(e*3+n*6)+.013*Qo(e*5-n*13);return[o-a*Qo(e)*f,l+.08*Vr(e)*s-.14*Qo(e)*s*i,c+a*Vr(e)*.86*f]}var tl=class{constructor(){let e=()=>new Float32Array(3*Bf);this.ref=e(),this.q=e(),this.vel=e(),this.previous=e(),this.edges=[],this.weights=new Float32Array(Bf);for(let t=0;t<=ys;t++)for(let i=0;i<ts;i++){let s=zr(t,i);this.weights[s/3]=.12+.88*Math.min(1,t/3,(ys-t)/3);for(let[r,a,o]of[[0,1,.57],[1,0,.56],[1,1,.27],[1,-1,.27],[2,0,.14],[0,2,.17],[0,12,.24]])t+r>ys||a===12&&i>=12||this.edges.push(s,zr(t+r,i+a),o,0)}this.edges=Float32Array.from(this.edges),this.goal=new Float32Array(Bf*3),this.tension=0}reset(){this.vel.fill(0),this.q.set(this.ref)}shape(e,t){if(this.lift===e&&this.pull===t)return;this.lift=e,this.pull=t;let i=this.ref;for(let r=0;r<=ys;r++)for(let a=0;a<ts;a++){let o=el(r/ys,a*vd/ts,e,t),l=zr(r,a);for(let c=0;c<3;c++)this.q[l+c]+=o[c]-i[l+c],i[l+c]=o[c]}let s=this.edges;for(let r=0;r<s.length;r+=4){let a=s[r],o=s[r+1];s[r+3]=Math.hypot(i[a]-i[o],i[a+1]-i[o+1],i[a+2]-i[o+2])}}update(e,t,i,s,r=!1){this.shape(e,t),r&&this.reset();let{ref:a,q:o,vel:l,previous:c,goal:f,weights:d,edges:h}=this;if(f.fill(0),this.tension=0,i){let{point:x,strength:m,upper:p,roll:v=0}=i,y=zr(p?15:2,p?3:4),M=x[0]-a[y],T=x[1]-a[y+1],b=x[2]-a[y+2],w=Math.hypot(M,T,b);this.tension=Q(w/1.14)*m;let _=m*Math.min(1,.94/(w+1e-5));for(let S=0;S<o.length;S+=3){let L=a[S]-a[y],E=a[S+1]-a[y+1],U=a[S+2]-a[y+2],C=L*L+E*E+U*U,P=_*(.78*Ia(-C*3.6)+.22*Ia(-C*.94)),I=m*Ia(-C*12),N=.64*v*m*Ia(-C*4.2),B=Qo(N)-1,q=Vr(N);f[S]=P*M-.52*L*I+B*L-q*E,f[S+1]=P*T-.78*E*I+B*E+q*L,f[S+2]=P*b-.54*U*I+.15*L*q}}let u=Math.max(1,Math.ceil(s*100)),g=s/u;if(g!==0)for(let x=0;x<u;x++){c.set(o);let m=Ia(-16*g);for(let p=0;p<o.length;p++){let v=(a[p]+f[p]-o[p])*560;o[p]+=(l[p]+g*v)*m*g,Math.abs(f[p])>5e-4&&(o[p]+=(a[p]+f[p]-o[p])*Math.min(.32,Math.abs(f[p])*.85)*g*100)}for(let p=0;p<3;p++)for(let v=0;v<h.length;v+=4){let y=h[v],M=h[v+1],T=o[y]-o[M],b=o[y+1]-o[M+1],w=o[y+2]-o[M+2],_=G0(T*T+b*b+w*w);if(_<1e-7)continue;let S=d[y/3],L=d[M/3],E=(_-h[v+3])/_*h[v+2]/(S+L),U=E*S,C=E*L;o[y]-=U*T,o[y+1]-=U*b,o[y+2]-=U*w,o[M]+=C*T,o[M+1]+=C*b,o[M+2]+=C*w}for(let p=0;p<o.length;p++)l[p]=Q((o[p]-c[p])/g,-5,5)}}displacement(e,t){let i=Q(e)*ys,s=Math.min(ys-1,Math.floor(i)),r=i-s,a=t*ts/vd,o=Math.floor(a),l=a-o,c=zr(s,o),f=zr(s,o+1),d=3*ts,h=this.ref,u=this.q,g=[0,0,0];for(let x=0;x<3;x++){let m=c+x,p=f+x,v=m+d,y=p+d;g[x]=((u[m]-h[m])*(1-l)+(u[p]-h[p])*l)*(1-r)+((u[v]-h[v])*(1-l)+(u[y]-h[y])*l)*r}return g}point(e,t){let i=el(e,t,this.lift,this.pull),s=this.displacement(e,t);return[i[0]+s[0],i[1]+s[1],i[2]+s[2]]}};var{sin:Da,cos:Gr,PI:si}=Math,di=(n,e=24)=>Array.from({length:e+1},(t,i)=>n(i/e)),kf=(n,e,t,i,s,r,a)=>di(o=>[n+s*Gr(t+(i-t)*o),e+r*Da(t+(i-t)*o),a]),pn=n=>[-2.55+5.1*n,.39*Da(6*n-.4),.41+.08*Da(n*6)],Ks=(n,e,t=1)=>[n*1.05+(.81+.08*Gr(4*si*e))*t*Gr(2*si*e),1.46*t*Da(2*si*e),.64+.06*Gr(6*si*e)],tn=(n,e=1)=>[1.36*e*Gr(n),1.28*e*Da(n),.6+.075*Gr(3*n)],ct=(n,e,t,i,s,r,a,o=3.4,l=0)=>({phase:n,kind:e,tool:t,side:i,title:s,hint:r,path:a,seconds:o,hold:l}),Ms=(n,e,t,i,s,r,a=.67,o=1)=>({...ct(n,e,t,o,i,"\u5BF9\u51C6\u540E\u6309\u4F4F\u8C03\u8282"+r+"\uFF0C\u6307\u9488\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002",[s],3.9,2.65),tune:r,center:a}),ri=(n,e,t,i,s,r=!1)=>({...ct(n,e,"probe",1,t,s,[i],3.45,1.22),finding:r}),La={rest:[[-1.79,-.72,1.18],[1.9,-.43,1.29]],left:"grasp",right:"probe"},Hr={coronary:{name:"\u51A0\u8109\u642D\u6865 \xB7 CABG",group:"\u5916\u79D1",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u640F\u52A8\u7684\u5FC3\u8868\u5B9A\u4F4D\u72ED\u7A84\uFF0C\u5C55\u5F00\u6865\u8840\u7BA1\uFF0C\u5B8C\u6210\u8FDC\u7AEF\u543B\u5408\u4E0E\u704C\u6CE8\u590D\u6838\u3002",phases:["\u5B9A\u4F4D\u72ED\u7A84","\u7A33\u5B9A\u5FC3\u8868","\u8FDC\u7AEF\u543B\u5408","\u6062\u590D\u704C\u6CE8"],views:[[0,.4,10.58],[.18,-.13,7.2],[.36,-.18,6.3],[0,.21,9.18]],rest:[[-2.86,.16,1.55],[1.68,-.68,1.65]],left:"stabilizer",right:"probe"},mitral:{...La,name:"\u4E8C\u5C16\u74E3\u6210\u5F62",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u89C2\u5BDF P2 \u8131\u5782\uFF0C\u8FDE\u63A5\u4E24\u7EC4\u4EBA\u5DE5\u8171\u7D22\uFF0C\u8C03\u6574\u6210\u5F62\u73AF\uFF0C\u590D\u770B\u74E3\u53F6\u5BF9\u5408\u3002",phases:["\u8BC4\u4F30\u8131\u5782","\u8171\u7D22\u4E0E\u6210\u5F62\u73AF","\u590D\u67E5\u53CD\u6D41"],views:[[0,0,8.6],[0,-.18,7.65],[0,0,8.24]]},aortic:{...La,name:"\u4E3B\u52A8\u8109\u74E3\u7F6E\u6362 \xB7 SAVR",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u5206\u533A\u79FB\u9664\u9499\u5316\u74E3\u53F6\uFF0C\u68C0\u67E5\u74E3\u73AF\uFF0C\u843D\u5EA7\u751F\u7269\u74E3\u5E76\u590D\u67E5\u74E3\u5468\u3002",phases:["\u8BC4\u4F30\u72ED\u7A84","\u5904\u7406\u4E09\u74E3\u53F6","\u690D\u5165\u751F\u7269\u74E3","\u74E3\u5468\u590D\u67E5"],views:[[0,0,8.2],[0,0,7.56],[0,0,8.18],[0,0,7.95]]},septum:{...La,name:"\u623F\u95F4\u9694\u7F3A\u635F\u4FEE\u8865",group:"\u5916\u79D1",type:"\u5148\u5FC3\u75C5",desc:"\u6CBF\u7F3A\u635F\u8BC4\u4F30\u8FB9\u7F18\uFF0C\u5C55\u5E73\u8865\u7247\uFF0C\u53CC\u624B\u5B8C\u6210\u56DB\u7EC4\u8FDB\u9488\u3001\u62BD\u7EBF\u548C\u6536\u7ED3\uFF0C\u518D\u67E5\u5206\u6D41\u3002",phases:["\u6D4B\u7ED8\u7F3A\u635F","\u5C55\u5F00\u8865\u7247","\u53CC\u624B\u7F1D\u5408","\u68C0\u67E5\u5206\u6D41"],views:[[0,0,8.12],[0,0,7.78],[.16,.04,7.09],[0,0,7.81]]},pci:{...La,name:"\u51A0\u8109\u652F\u67B6 \xB7 PCI",group:"\u4ECB\u5165",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u8840\u7BA1\u5256\u9762\u8FFD\u8E2A\u5BFC\u4E1D\uFF0C\u89C2\u5BDF\u7403\u56CA\u3001\u652F\u67B6\u7F51\u548C\u6591\u5757\uFF0C\u68C0\u67E5\u8D34\u58C1\u4E0E\u8FDC\u7AEF\u8840\u6D41\u3002",phases:["\u75C5\u53D8\u6D4B\u7ED8","\u5BFC\u4E1D\u4E0E\u9884\u6269","\u652F\u67B6\u91CA\u653E","\u8D34\u58C1\u590D\u67E5"],views:[[0,0,8.5],[0,0,7.6],[.06,0,6.87],[0,0,8.5]],left:"catheter",right:"catheter"},pvi:{...La,name:"\u623F\u98A4\u6D88\u878D \xB7 PVI",group:"\u4ECB\u5165",type:"\u5FC3\u5F8B\u5931\u5E38",desc:"\u6807\u6D4B\u56DB\u4E2A\u80BA\u9759\u8109\u53E3\uFF0C\u5206\u6BB5\u5B8C\u6210\u5DE6\u53F3\u4E24\u5708\uFF0C\u5BFB\u627E\u4F20\u5BFC\u7F3A\u53E3\u5E76\u590D\u6D4B\u9694\u79BB\u3002",phases:["\u5DE6\u623F\u6807\u6D4B","\u5DE6\u4FA7\u73AF\u7EBF","\u53F3\u4FA7\u73AF\u7EBF","\u4F20\u5BFC\u590D\u6D4B"],views:[[0,0,8.55],[-.76,0,8.11],[.76,0,8.11],[0,0,8.55]],left:"catheter",right:"catheter"}},yd=["\u53F3\u51A0\u74E3","\u5DE6\u51A0\u74E3","\u65E0\u51A0\u74E3"],Fa=(n,e)=>"line"+n+"_"+e;function Md(n){if(n==="aortic")return[ct(0,"calc","probe",1,"\u5B9A\u4F4D\u9499\u5316\u7ED3\u8282","\u6CBF\u767D\u57A9\u8272\u75C5\u53D8\u626B\u8FC7\u53D7\u9650\u7684\u6E38\u79BB\u7F18\u3002",kf(0,0,.06,1.91,.84,.79,.88)),ri(0,"orifice","\u89C2\u5BDF\u53D7\u9650\u5F00\u53E3",[.03,.18,.66],"\u6309\u4F4F\u89C2\u5BDF\u74E3\u53E3\u968F\u5FC3\u640F\u53D8\u5316\u3002"),...yd.map((i,s)=>ct(1,"remove"+s,"grasp",0,"\u79FB\u9664\u6A21\u62DF\u74E3\u53F6 \xB7 "+i,"\u6CBF\u74E3\u53F6\u6839\u90E8\u62D6\u52A8\uFF0C\u89C2\u5BDF\u8BE5\u6247\u533A\u6298\u53E0\u9000\u51FA\u3002",di(r=>tn((s+.05+.9*r)*2*si/3,.91)))),ct(1,"size","probe",1,"\u6D4B\u91CF\u74E3\u73AF\u8DE8\u5EA6","\u6CBF\u76F4\u5F84\u626B\u8FC7\uFF0C\u6838\u5BF9\u4E24\u4FA7\u8FB9\u7F18\u3002",[tn(si),[0,0,.71],tn(0)]),...yd.map((i,s)=>ct(2,"anchor"+s,"needle",1,"\u653E\u7F6E\u7275\u5F15\u7EBF \xB7 "+(s+1)+"/3","\u6CBF\u5F15\u5BFC\u7EBF\u5411\u5916\u7275\u51FA\uFF0C\u4FDD\u7559\u5BF9\u5E94\u7684\u7F1D\u7EBF\u3002",[tn((s+.5)*2*si/3),tn((s+.5)*2*si/3,1.31)])),ct(2,"seat","grasp",0,"\u964D\u4E0B\u751F\u7269\u74E3","\u6CBF\u4E09\u7EC4\u7275\u5F15\u7EBF\u5411\u4E2D\u592E\u62D6\u52A8\uFF0C\u89C2\u5BDF\u7F1D\u5408\u73AF\u4E0B\u964D\u3002",[[-1.46,1.22,1.43],[-.81,.51,1.14],[0,0,.73]]),Ms(2,"fasten","needle","\u8C03\u6574\u7F1D\u5408\u73AF\u8D34\u5408\u5EA6",tn(si*1.45),"\u8D34\u5408\u5EA6",.59),ri(3,"avalve","\u89C2\u5BDF\u751F\u7269\u74E3\u5F00\u95ED",[.13,.24,.71],"\u6309\u4F4F\u89C2\u5BDF\u6536\u7F29\u5F00\u653E\u4E0E\u8212\u5F20\u5173\u95ED\u3002",!0),ct(3,"edge","probe",1,"\u590D\u6838\u74E3\u5468\u5BC6\u5C01","\u6CBF\u7F1D\u5408\u73AF\u4E0B\u534A\u5468\u590D\u6838\u6709\u65E0\u6B8B\u4F59\u5C04\u6D41\u3002",kf(0,0,si,2*si,1.42,1.31,.8))];if(n==="pci"){let i=(s,r)=>di(a=>pn(s+a*(r-s)));return[ct(0,"stenosis","probe",1,"\u91CF\u53D6\u72ED\u7A84\u6BB5","\u4ECE\u8FD1\u7AEF\u5411\u8FDC\u7AEF\u626B\u63CF\u6591\u5757\u8986\u76D6\u8303\u56F4\u3002",i(.27,.74)),ri(0,"base","\u5BF9\u7167\u8FDC\u7AEF\u704C\u6CE8",pn(.81),"\u6309\u4F4F\u89C2\u5BDF\u72ED\u7A84\u5904\u7684\u8840\u6D41\u793A\u610F\u3002"),ct(1,"wire","catheter",1,"\u5BFC\u4E1D\u901A\u8FC7\u72ED\u7A84","\u6CBF\u5F2F\u66F2\u7BA1\u8154\u5411\u8FDC\u7AEF\u62D6\u52A8\uFF0C\u907F\u514D\u504F\u5411\u4FA7\u58C1\u3002",i(.07,.91),5),ct(1,"cross","catheter",0,"\u9001\u5165\u9884\u6269\u7403\u56CA","\u5DE6\u4FA7\u6CBF\u5BFC\u4E1D\u5411\u75C5\u53D8\u4E2D\u5FC3\u63A8\u8FDB\u3002",i(.07,.5)),Ms(1,"expand","catheter","\u7403\u56CA\u9884\u6269",pn(.5),"\u7403\u56CA\u5145\u76C8",.57,0),ct(1,"empty","catheter",0,"\u56DE\u7F29\u5E76\u64A4\u56DE\u7403\u56CA","\u6CBF\u5BFC\u4E1D\u53CD\u5411\u62D6\u56DE\uFF0C\u4FDD\u6301\u53F3\u4FA7\u5BFC\u4E1D\u4F4D\u7F6E\u3002",i(.5,.07)),ct(2,"deliver","catheter",0,"\u652F\u67B6\u8DE8\u8FC7\u75C5\u53D8","\u6CBF\u5BFC\u4E1D\u9001\u5165\u6298\u53E0\u652F\u67B6\uFF0C\u5BF9\u9F50\u4E24\u7AEF\u6807\u8BB0\u3002",i(.07,.52)),Ms(2,"deploy","catheter","\u5C55\u5F00\u652F\u67B6\u7F51",pn(.52),"\u6269\u5F20\u5E45\u5EA6",.73,0),ct(2,"withdraw","catheter",0,"\u56DE\u64A4\u8F93\u9001\u7CFB\u7EDF","\u56DE\u64A4\u7403\u56CA\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u7F51\u67B6\u7559\u5728\u539F\u4F4D\u3002",i(.52,.07)),ri(3,"appose","\u68C0\u6D4B\u652F\u67B6\u8D34\u58C1",pn(.61),"\u6309\u4F4F\u6BD4\u5BF9\u652F\u67B6\u5916\u7F18\u4E0E\u7BA1\u58C1\u95F4\u9699\u3002",!0),ct(3,"unlink","catheter",1,"\u64A4\u56DE\u5BFC\u4E1D","\u53F3\u4FA7\u6CBF\u7BA1\u8154\u64A4\u56DE\uFF0C\u89C2\u5BDF\u652F\u67B6\u5F62\u72B6\u3002",i(.91,.07)),ri(3,"patent","\u590D\u6838\u8FDC\u7AEF\u704C\u6CE8",pn(.8),"\u6309\u4F4F\u89C2\u5BDF\u901A\u8FC7\u652F\u67B6\u540E\u7684\u6D41\u5411\u3002")]}let e=[-1,1],t=i=>i<0?"\u5DE6":"\u53F3";return[...e.flatMap(i=>[1,-1].map(s=>ct(0,"map"+i+"_"+s,"catheter",1,"\u6807\u6D4B"+t(i)+(s>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109\u53E3","\u6CBF\u5165\u53E3\u8FB9\u7F18\u626B\u8FC7\uFF0C\u8BC6\u522B\u5411\u5916\u4F20\u64AD\u7684\u6FC0\u52A8\u3002",kf(1.05*i,.65*s,0,1.6*si,.4,.34,.67)))),...e.flatMap((i,s)=>[Ms(s+1,"contact"+i,"catheter",t(i)+"\u4FA7\u5BFC\u7BA1\u8D34\u9760",Ks(i,0),"\u63A5\u89E6",s?.61:.7),...["\u4E0A\u7F18","\u540E\u4E0A\u6BB5","\u540E\u4E0B\u6BB5","\u4E0B\u7F18"].map((r,a)=>ct(s+1,Fa(i,a),"catheter",1,t(i)+"\u4FA7\u73AF\u7EBF \xB7 "+r,"\u6CBF\u5F27\u7EBF\u8FDE\u7EED\u79FB\u52A8\uFF0C\u5B8C\u6210\u540E\u8BE5\u6BB5\u4F20\u5BFC\u51CF\u5F31\u3002",di(o=>Ks(i,(a+o)/4)),3.85))]),ri(3,"entrance","\u68C0\u67E5\u6B8B\u4F59\u4F20\u5BFC",[-1.06,.68,.6],"\u89C2\u5BDF\u73AF\u7EBF\u5185\u5916\u7684\u6FC0\u52A8\u6CE2\uFF0C\u68C0\u67E5\u662F\u5426\u5B58\u5728\u901A\u9053\u3002",!0),ri(3,"exit","\u590D\u6838\u53CC\u4FA7\u9694\u79BB",[1.04,-.65,.6],"\u590D\u67E5\u56DB\u4E2A\u5165\u53E3\uFF0C\u786E\u8BA4\u6A21\u62DF\u6CE2\u524D\u662F\u5426\u8D8A\u8FC7\u73AF\u7EBF\u3002")]}var{sin:$s,cos:Ua,PI:bd}=Math;function Na(n,e,t){let i=el(e,t,n.progress("lift"),n.progress("pull")),s=n.progress("release"),r=n.depleted*$s(bd*e);i[0]+=.24*r*Ua(t)-.9*s*e,i[2]-=r*(.38*$s(t)+.036*$s(t*9+e*13));let a=[i[0]*Ua(.17*s)-i[1]*$s(.17*s)-.57*s,i[1]*Ua(.17*s)+i[0]*$s(.17*s)+.06*s,i[2]+.31*s];return a.uv=[e,t],a}function zf(n,e){if(n.id||n.step.phase>3||n.incident||n.depleted>.85)return;let t=.23,i;for(let s=4;s<=17;s++)for(let r=0;r<=16;r++){let a=Na(n,s/20,r*bd/16),o=at(e.slice(0,2),a.slice(0,2));o<t&&e[2]>a[2]-.89&&e[2]<a[2]+.32&&(t=o,i=a)}return i}var H0={bile:["\u80C6\u56CA\u58C1\u7A7F\u7834","\u80C6\u6C41\u5916\u6EA2","\u5939\u95ED\u6A21\u62DF\u7834\u53E3","clip"],mural:["\u5BFC\u7BA1\u63A5\u89E6\u635F\u4F24","\u5C40\u90E8\u58C1\u9762\u9686\u8D77","\u89E3\u9664\u6A21\u62DF\u58C1\u9762\u8D1F\u8377","catheter"],bleed:["\u7EC4\u7EC7\u635F\u4F24","\u672F\u91CE\u79EF\u8840","\u538B\u5408\u6A21\u62DF\u7834\u53E3","grasp"],seam:["\u543B\u5408\u53E3\u6E17\u6F0F","\u5C40\u90E8\u79EF\u8840","\u8865\u5F3A\u6E17\u6F0F\u70B9","needle"],gap:["\u8865\u7247\u8FB9\u7F18\u6B8B\u4F59\u5206\u6D41","\u5206\u6D41\u4FE1\u53F7","\u8865\u5F3A\u8FB9\u7F18\u7EBF\u7ED3","needle"],valve:["\u74E3\u53F6\u5BF9\u5408\u4E0D\u5168","\u53CD\u6D41\u4FE1\u53F7","\u5FAE\u8C03\u8171\u7D22\u5F20\u529B","needle"],cuff:["\u74E3\u5468\u5BC6\u5C01\u4E0D\u5168","\u74E3\u5468\u5C04\u6D41","\u6821\u6B63\u7F1D\u5408\u73AF","needle"],mesh:["\u652F\u67B6\u5C40\u90E8\u8D34\u58C1\u4E0D\u826F","\u8D34\u58C1\u95F4\u9699","\u4FEE\u6B63\u5C40\u90E8\u5C55\u5F00","catheter"],wave:["\u80BA\u9759\u8109\u6B8B\u4F59\u4F20\u5BFC","\u8D8A\u754C\u6FC0\u52A8","\u8865\u9F50\u73AF\u7EBF\u7F3A\u53E3","catheter"]},W0={coronary:["seam",[.31,-.51,1.38]],mitral:["valve",[.02,-.24,1.08]],septum:["gap",[1.27,.46,.83]],aortic:["cuff",tn(-.73,1.04)],pci:["mesh",pn(.61)],pvi:["wave",Ks(-1,.36)]};function ai(n,e="\u6A21\u62DF\u4E8B\u4EF6",t,i=!1){if(n.done||n.incident||!n.id&&n.step.phase>3)return{};let s=n.topic?.group==="\u4ECB\u5165"?"mural":"bleed",[r,a]=n.id?i?[s,n.target]:W0[n.id]:["bile",Na(n,.48,1.27)],[o,l,c,f]=H0[r],d=(t||a).slice(),h=(t||a).uv,u=n.challenge&&!n.playing,g={angle:.33,side:-1,line:26,cuff:-.73,axial:.61};if(u){let y=Math.floor(Math.random()*4);g.angle=[0,1.43,3.04,4.62][y],g.side=y%2?1:-1,g.line=y<2?26:50,g.cuff=[-.73,-2.22,.89,2.52][y],g.axial=[.41,.46,.56,.61][y];let M=g.angle;r==="gap"&&d.splice(0,3,.17+1.17*(.98*Ua(M)-.16*$s(M)),.03+1.17*(.79*$s(M)+.107*Ua(M)),.83),r==="wave"&&d.splice(0,3,...Ks(g.side,g.line/72)),r==="cuff"&&d.splice(0,3,...tn(g.cuff,1.04)),r==="mesh"&&d.splice(0,3,...pn(g.axial)),r==="valve"&&(d[0]=y%2?.22:-.21)}d[2]+=r==="bile"?.035:r==="cuff"?.35:r==="mesh"?.38:.09;let x=["bile","bleed","seam"].includes(r),m=[d[0]+(d[0]>1.5?-.39:.39),d[1]+(d[1]<-1.1?.54:-.59),d[2]+.08],p=(y,M,T,b,w,_,S)=>({phase:n.step.phase,kind:y,title:M,hint:T,path:[b],tool:w,side:_,seconds:3,hold:S}),v=[p("locate","\u5B9A\u4F4D \xB7 "+o,"\u89C2\u5BDF\u53D8\u5316\uFF0C\u6309\u4F4F\u5F02\u5E38\u6E90\uFF0C\u786E\u8BA4\u9700\u8981\u5904\u7406\u7684\u4F4D\u7F6E\u3002",d,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,.65),p("seal",c,"\u6309\u4F4F\u8C03\u8282\uFF0C\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002\u8FC7\u91CF\u4F1A\u91CD\u65B0\u6269\u5927\u5F02\u5E38\u3002",d,f,f==="grasp"?0:1,2.55),...x?[p("drain","\u5438\u9664"+(r==="bile"?"\u5916\u6EA2\u80C6\u6C41":"\u672F\u91CE\u79EF\u8840"),"\u5DE6\u624B\u6309\u4F4F\u79EF\u6DB2\u533A\u57DF\uFF0C\u89C2\u5BDF\u6DB2\u9762\u9010\u6E10\u4E0B\u964D\u3002",m,"suction",0,1.65)]:[],p("verify","\u590D\u67E5 \xB7 "+l,"\u6301\u7EED\u89C2\u5BDF\u5F02\u5E38\u4F4D\u7F6E\uFF0C\u786E\u8BA4\u4FE1\u53F7\u6D88\u9000\u518D\u8FD4\u56DE\u539F\u4EFB\u52A1\u3002",d,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,1.22)];return Object.assign(v[1],{tune:"\u4FEE\u6B63\u5E45\u5EA6",center:.62}),n.incident={site:g,uv:h,key:r,name:o,label:l,p:d,pool:m,wet:x,tasks:v,stage:0,saved:n.fraction,level:x?.13:.93,source:1,age:0},n.held=!1,n.traction=!1,n.fraction=0,n.started=!0,n.risks++,n.events.push({title:e+" \xB7 "+o,time:n.elapsed,error:!0}),{advanced:!0,interrupted:!0}}function Sd(n,e){let t=n.incident;if(!t)return;t.age+=e;let i=n.step.kind;if(t.source=i==="locate"?1:i==="seal"?1-Q(n.fraction/n.step.center):0,!t.wet){t.level=t.source;return}let s=e*t.source*(t.key==="bile"?.17*(1-n.depleted):.16+.36*n.beat);if(t.key==="bile"&&(n.depleted=Q(n.depleted+s*.68),t.uv)){let r=Na(n,...t.uv);for(let a=0;a<3;a++)t.p[a]=r[a]+(a===2?.035:0)}i==="drain"?t.level=t.beforeDrain*(1-n.fraction):t.level=Q(t.level+s)}function wd(n){let e=n.incident;return n.step.kind==="seal"&&(e.source=0,e.beforeDrain=e.level,e.wet||(e.level=0)),n.step.kind==="drain"&&(e.level=0),n.held=!1,n.fraction=0,++e.stage===e.tasks.length&&(n.repairs.push({key:e.key,p:e.p,uv:e.uv}),n.fraction=e.saved,n.incident=null),{advanced:!0}}function Td(n){let e=n.step,t=n.fraction;if(n.held=!1,n.needsLeft)return n.fraction=0,n.fail("\u5DE6\u4FA7\u652F\u6491\u5DF2\u677E\u5F00\uFF0C\u8BF7\u6062\u590D\u652F\u6491\u518D\u8C03\u8282");if(Math.abs(t-e.center)<=.105){let i=1-Math.abs(t-e.center)/.105;return n.incident||(n.fit=Math.min(n.fit,i)),n.advance()}return n.fraction=0,t<e.center?n.fail(e.tune+"\u4E0D\u8DB3\uFF0C\u5C1A\u672A\u56FA\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282"):n.incident?(n.incident.source=1,n.incident.level=1,n.fail("\u4FEE\u6B63\u8FC7\u91CF\uFF0C\u5F02\u5E38\u518D\u6B21\u6269\u5927\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282",!0)):ai(n,e.tune+"\u8FC7\u91CF",n.target,!0)}var Ad=["\u66B4\u9732\u80C6\u56CA","\u5206\u79BB\u80C6\u56CA\u4E09\u89D2","\u5939\u95ED\u4E0E\u79BB\u65AD","\u5206\u79BB\u809D\u5E8A","\u88C5\u5165\u53D6\u7269\u888B","\u6E05\u7406\u672F\u91CE","\u53D6\u51FA\u6807\u672C"],Oa={grasp:"\u6293\u94B3",hook:"\u7535\u94A9",probe:"\u63A2\u9488",clip:"\u65BD\u5939\u94B3",scissors:"\u526A\u5200",bag:"\u53D6\u7269\u888B",suction:"\u5438\u5F15\u5668"},Q=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),qe=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),at=(n,e)=>Math.hypot(...n.map((t,i)=>t-e[i]));function _t(n,e){let t=Q(e)*(n.length-1),i=Math.min(Math.floor(t),n.length-2);return qe(n[i],n[i+1],t-i)}var Ba=[[1.58,1.36,-.32],[1.48,.6,.08],[1.36,-.11,.28],[1.23,-.91,.4],[1.31,-1.45,.38],[1.65,-2.56,.1]],X0=[[-1.044,.114,.73],[-.68,-.2,.75],[-.26,-.52,.67],[.21,-.78,.59],[.7,-.91,.51],[1.23,-.91,.4]],q0=[[-.89,.28,.65],[-.52,.28,.68],[-.08,.24,.66],[.38,.12,.54],[.76,-.04,.39],[.98,-.22,-.25]],Li=[X0,q0],js=[.29,.66,.81],Qs=.48,ka=[[-.53,.42,.86],[-.33,.73,.75],[-.26,1.14,.64],[-.22,1.47,.59],[-.31,1.82,.58],[-.52,2.06,.5]],Vf=[[-.35,.66,.46],[-.05,1.45,.39],[.61,-.14,.32]],Ed=[[-.45,-.24,1.62],[1.49,-1.46,1.96]],Wr=[];function Di(n,e,t,i,s,r,a={}){Wr.push({phase:n,tool:e,title:t,hint:i,path:s,seconds:r,side:e==="grasp"||e==="suction"?0:1,...a})}Di(0,"grasp","\u5939\u4F4F\u80C6\u56CA\u5E95\u5E76\u5411\u4E0A\u63D0\u8D77","\u6309\u4F4F\u5149\u5708\u5904\uFF0C\u6CBF\u865A\u7EBF\u5411\u4E0A\u62D6\u52A8\u3002",[[-.48,.4,1.53],[-.62,1.13,1.56],[-.9,1.98,1.39]],2.4,{kind:"lift"});Di(0,"grasp","\u5411\u5DE6\u7275\u5F15\u80C6\u56CA\u9888","\u5939\u4F4F\u4E0B\u65B9\u6807\u8BB0\uFF0C\u5411\u5DE6\u4E0B\u65B9\u7275\u62C9\u3002",[[-.37,.29,1.04],[-.78,.16,1.06],[-1.15,.14,1.04]],1.9,{kind:"pull"});Di(1,"hook","\u6253\u5F00\u8986\u76D6\u5C42","\u6309\u4F4F\u7535\u94A9\uFF0C\u6CBF\u6807\u8BB0\u8FDE\u7EED\u626B\u8FC7\u8986\u76D6\u5C42\u3002",[[-.77,-.16,1.06],[-.29,-.17,1.05],[.17,-.28,.98],[.62,-.46,.82],[.92,-.6,.72]],3,{kind:"open"});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())Di(1,"probe","\u8FA8\u8BA4"+e,"\u7528\u63A2\u9488\u70B9\u9009"+e+"\u3002\u9700\u8981\u63D0\u793A\u65F6\u53EF\u5F00\u542F\u6807\u6CE8\u3002",[_t(Li[n],.5)],1.2,{kind:"identify",branch:n});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())for(let[t,i]of js.entries())Di(2,"clip","\u5939\u95ED"+e+" \xB7 "+(t+1)+"/3","\u5BF9\u51C6\u6807\u8BB0\u5408\u62E2\u65BD\u5939\u94B3\uFF0C\u6BCF\u6B21\u5939\u95ED\u540E\u677E\u5F00\u3002",[_t(Li[n],i)],.79,{kind:"clip",branch:n,slot:t});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())Di(2,"scissors","\u79BB\u65AD"+e,"\u5728\u4E24\u4FA7\u91D1\u5C5E\u5939\u4E4B\u95F4\u5408\u62E2\u526A\u5200\u3002",[_t(Li[n],Qs)],1.1,{kind:"cut",branch:n});Di(3,"hook","\u5206\u79BB\u809D\u5E8A","\u6309\u4F4F\u7535\u94A9\uFF0C\u987A\u7740\u9644\u7740\u9762\u7684\u6807\u8BB0\u5411\u4E0A\u79FB\u52A8\u3002",ka,3.6,{kind:"release"});Di(4,"bag","\u5C55\u5F00\u53D6\u7269\u888B","\u4ECE\u4E0B\u65B9\u6258\u8D77\u6807\u672C\uFF0C\u5411\u4E0A\u62D6\u52A8\u4EE5\u6536\u62E2\u888B\u53E3\u3002",[[-1.31,-.83,1.14],[-1.34,.23,1.38],[-1.44,1.27,1.45],[-1.54,1.93,1.3]],2.2,{kind:"bag"});Vf.forEach((n,e)=>Di(5,"suction","\u6E05\u7406\u672F\u91CE \xB7 "+(e+1)+"/3","\u5C06\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\uFF0C\u6309\u4F4F\u76F4\u5230\u5149\u5708\u586B\u6EE1\u3002",[n],.94,{kind:"clean",hold:.35,slot:e}));Di(6,"bag","\u53D6\u51FA\u6807\u672C","\u6309\u4F4F\u888B\u53E3\u7684\u7275\u5F15\u7EBF\uFF0C\u5411\u53F3\u4E0A\u65B9\u62D6\u51FA\u3002",[[-1.43,2.96,1.6],[-.5,2.73,1.8],[.55,2.88,1.95],[1.7,3.38,2.1]],2.6,{kind:"extract"});var Y0=n=>Wr.findIndex(e=>e.phase===n);function pi(n,e){let t=1/0,i=0;for(let s=1;s<e.length;s++){let r=e[s-1],a=e[s],o=a.map((f,d)=>f-r[d]),l=Q(o.reduce((f,d,h)=>f+d*(n[h]-r[h]),0)/(o.reduce((f,d)=>f+d*d,0)||1)),c=at(n,qe(r,a,l));c<t&&(t=c,i=(s-1+l)/(e.length-1))}return{distance:t,t:i}}var bs=class{constructor(){this.reset()}reset(e=0){this.index=Y0(e),this.fraction=0,this.held=!1,this.errors=0,this.risks=0,this.elapsed=0,this.travel=[0,0],this.shift=[0,0,0],this.traction=!1,this.start=e,this.events=[],this.repairs=[],this.depleted=0,this.incident=null,this.fit=1,this.challenge=!1,this.hints=0,this.practiceLeak=!1,this.demoSteps=0,this.started=!1}get done(){return this.index===Wr.length}get step(){return this.interruption||Wr[Math.min(this.index,Wr.length-1)]}get searching(){return!!(this.challenge&&!this.playing&&this.incident?.stage===0&&!this.incident.revealed)}get interruption(){return this.incident?.tasks[this.incident.stage]}get canSupport(){return!this.incident&&this.index>1&&this.step.phase<=3&&!this.done}get supportPoint(){let e=this.progress("release");return[-1.15-.78*e,.14-.14*e,1.04+.55*e]}gripSupport(e){return this.traction=this.canSupport&&at(e,this.supportPoint)<.45,this.traction}tension(e,t){this.canSupport||(this.traction=!1);let i=this.supportPoint,s=at(e,i);s>1.05&&(this.traction=!1);let r=this.traction?Math.min(.72,.4/Math.max(.01,s)):0,a=1-Math.exp(-t*(r?23:12));for(let o=0;o<3;o++){let l=(e[o]-i[o])*r;this.shift[o]+=(l-this.shift[o])*a,Math.abs(this.shift[o])<1e-4&&(this.shift[o]=0)}}branch(e){let t=this.progress("lift"),i=this.progress("pull"),s=1.29-.51*t-.78*i;return Li[e].map((r,a)=>{let o=(1-a/(Li[e].length-1))**1.66;return[r[0]+(this.shift[0]+s)*o,r[1]+(this.shift[1]-.61*(1-t)-.24*(1-i))*o,r[2]+(this.shift[2]-.6*(1-t)-.16*(1-i))*o]})}get path(){let{path:e,kind:t}=this.step;return t!=="open"?e:e.map((i,s)=>{let r=(1-s/(e.length-1))**1.65;return i.map((a,o)=>a+this.shift[o]*r)})}get target(){let{branch:e,kind:t,slot:i}=this.step,s=this.path;return e!==void 0?_t(this.branch(e),t==="clip"?js[i]:t==="cut"?Qs:.5):s.length>1?_t(s,this.fraction):s[0]}progress(e,t,i){let s=Wr.findIndex(r=>r.kind===e&&(t==null||r.branch===t)&&(i==null||r.slot===i));return this.index>s?1:this.index<s?0:this.incident?.saved??this.fraction}fail(e,t=!1){return this.errors++,t&&this.risks++,this.events.push({title:e,time:this.elapsed,error:!0}),{message:e,risk:t}}press(e,t,i,s=!1){if(this.done||this.held)return{};this.started=!0;let r=this.step;if(["hook","scissors"].includes(i)&&(i!==r.tool||at(e,this.target)>.48)){let a=zf(this,e);if(a)return ai(this,"\u9510\u5668\u63A5\u89E6\u56CA\u58C1",a)}if(["clip","cut","identify","open"].includes(r.kind)&&pi(e.slice(0,2),Ba.map(a=>a.slice(0,2))).distance<.245&&e[2]<1.27)return this.fail("\u9760\u8FD1\u4E3B\u80C6\u7BA1\uFF0C\u5DF2\u963B\u6B62\u64CD\u4F5C",!0);if(t!==r.side||i!==r.tool)return this.fail("\u8BF7\u9009\u62E9"+(r.side?"\u53F3":"\u5DE6")+"\u4FA7"+Oa[r.tool]);if(r.kind==="identify"){let a=pi(e,this.branch(r.branch)),o=pi(e,this.branch(1-r.branch));if(o.distance<a.distance&&o.distance<.29)return this.fail("\u8FD9\u662F"+(r.branch?"\u80C6\u56CA\u7BA1":"\u80C6\u56CA\u52A8\u8109")+"\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21");if(a.distance>(s?.34:.24))return this.fail("\u8BF7\u70B9\u9009\u4E00\u6761\u8FDE\u63A5\u80C6\u56CA\u7684\u7ED3\u6784")}else if(at(e,this.target)>(s?.36:.265))return this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u6807\u8BB0\u5904");return r.path.length===1&&!r.hold?this.advance():(this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};let i=this.step;if(!this.incident&&i.tool==="hook"&&pi(e,this.path).distance>.42){let s=zf(this,e);if(s)return ai(this,"\u9510\u5668\u504F\u79BB\u8DEF\u5F84",s)}if(i.hold)at(e,this.target)<.39&&(this.fraction=Q(this.fraction+t/i.hold));else{let s=this.path,r=pi(e,s);r.distance<.46&&(this.fraction=Math.max(this.fraction,r.t)),at(e,s.at(-1))<.16&&(this.fraction=1)}return i.tune?this.fraction>=1?this.up():{}:this.fraction>=.995?this.advance():{}}up(e=!0){if(this.held&&this.step.tune){if(e)return Td(this);this.fraction=0}return this.held=!1,{}}advance(e=!1){if(this.events.push({title:this.step.title,time:this.elapsed,demo:e}),e&&this.demoSteps++,this.incident)return wd(this);let t=this.step.finding,i=this.practiceLeak&&this.step.kind==="pull";return this.index++,this.held=!1,this.fraction=0,i?ai(this,"\u610F\u5916\u7A7F\u7834"):t&&(e||this.challenge||this.fit<.53)?ai(this,"\u529F\u80FD\u590D\u67E5"):{advanced:!0}}};var{sin:Cd,cos:Rd,exp:Gf}=Math,vt=n=>(n=Q(n),n*n*(3-2*n));function Xr(n){return n-=Math.floor(n),vt(n/.18)*(1-vt((n-.26)/.245))+.052*vt((n-.77)/.13)*(1-vt((n-.9)/.1))}function Pd(n,e,t,i,s=e){let[r,a,o]=n,l=r-t[0],c=a-t[1],f=Q(.48-a*.24),d=Q((2.68-a)*.61),h=i*Gf(-1.62*(l*l+c*c)),u=d*(1-.959*h),g=u*(s+(e-s)*f),x=(.205*f-.084)*u*s,m=r-.14+.34*a,p=o+.14,v=1-.089*g,y=i*Gf(-47*(Math.abs(l)-.46)**2-6*c*c);return[r+v*(m*Rd(x)+p*Cd(x))-m+g*.047,a+g*(.115-.079*a-.025*m)+.034*u*(s-e),o+v*(p*Rd(x)-m*Cd(x))-p+g*(.228-.038*a)-.074*y]}var Id=`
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
}`,Ld=`
  vec3 n=normalize(norm)*mat3(viewMatrix);
  vec3 a=normalize(cross(n,abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0)));
  vec3 b=cross(n,a), warped=contract(pos);
  norm=mat3(viewMatrix)*normalize(cross(contract(pos+a*.007)-warped,contract(pos+b*.007)-warped));
  pos=warped;
`;function Dd(n){if(n.stopped)return 0;let e=(t,i)=>Gf(-(((n.cycle-t)/i)**2));return n.id==="coronary"||n.id==="pci"?(.15+.71*e(.535,.154)+.22*(1-n.beat))*(n.id==="pci"?n.lumen:.4+.6*n.graft):n.id==="aortic"?(.41+.59*n.progress("fasten"))*n.beat-.54*n.residual("cuff")*(1-n.beat):n.id==="pvi"?.15+.8*e(.59,.2):n.id==="mitral"?n.opening*(.08+.94*e(.54,.116)+.41*e(.888,.068))-.65*(1-n.correction)*n.beat*(1-n.opening):(.29+.36*e(.36,.2)+.19*e(.81,.12))*(1-vt(n.progress("unroll"))+.38*n.residual("gap"))}var{sin:Fi,cos:ns,PI:Hf,abs:nl,exp:er,hypot:Z0}=Math,Zt=2*Hf,Et=(n,e=0,t=0)=>({u:n,l:e,z:t}),tr=(n,e)=>n.map((t,i)=>t-e[i]),sl=(n,e,t=1)=>n.map((i,s)=>i+t*e[s]),St=(n,e=0,t=0,i=0)=>[n[0]+e,n[1]+t,n[2]+i],Un=(n,e)=>Z0(n[0]-e[0],n[1]-e[1]);var qt=60,J0=()=>({x:[0,0,0],v:[0,0,0],f:[0,0,0],seal:0,stress:0,goalSeal:0,goalStress:0}),Fd=[0,0,0],il=class{constructor(e){this.spec=e,this.loop=e.id==="coronary",this.zones=e.both?2:1,this.rows=Array.from({length:2*this.zones},()=>Array.from({length:qt+1},J0)),this.beat=0,this.late=0,this.open=0,this.pressure=0,this.setTies([])}norm(e){return this.loop?e-Math.floor(e):Q(e)}diff(e,t){let i=e-t;return this.loop?i-Math.round(i):i}index(e){return this.loop?(e+qt)%qt:Q(e,0,qt)}row({l:e,z:t}){return this.rows[2*t+e]}at(e){return this.row(e)[this.index(Math.round(e.u*qt))]}displacement(e){let t=this.norm(e.u)*qt,i=Math.floor(t),s=this.row(e);return qe(s[i].x,s[this.index(i+1)].x,t-i)}setTies(e,t=!1){let{count:i}=this.spec;this.zoneSeal=[];for(let s=0;s<this.zones;s++){let r=0;for(let a=0;a<=qt;a++){let o=0,l=0;for(let c of e){if(c.a.z!==s)continue;let f=this.diff(a/qt,c.u)*i/this.zones,d=er(-2.9*f*f);o+=d*c.quality,l+=d*c.load}for(let c=0;c<2;c++){let f=this.rows[s*2+c][a];f.goalSeal=Q(o),f.goalStress=l,t&&(f.seal=f.goalSeal,f.stress=f.goalStress)}a<qt&&(r+=Q(o))}this.zoneSeal.push(r/qt)}this.seal=this.zoneSeal.reduce((s,r)=>s+r,0)/this.zones}weakest(){let e=1/0,t;for(let i=0;i<this.zones;i++)for(let s=0;s<qt;s++){let r=this.rows[2*i][s],a=r.seal-.012*Fi(Hf*s/qt);a<e&&(e=a,t=Et(s/qt,0,i))}return t}load(e,t,i=3.7){let s=this.row(e),r=Math.round(e.u*qt);for(let a=-12;a<=12;a++){if(!this.loop&&(a+r<0||a+r>qt))continue;let o=s[this.index(a+r)],l=er(-((this.diff((a+r)/qt,e.u)*qt/i)**2));for(let c=0;c<3;c++)o.f[c]+=l*t[c]}}integrate(e){let t=Math.max(1,Math.ceil(e*150)),i=e/t,s=this.spec.frail,r=1-er(-e*12);for(let a of this.rows){for(let o of a)o.seal+=(o.goalSeal-o.seal)*r,o.stress+=(o.goalStress-o.stress)*r;for(let o=0;o<t;o++){for(let l=0;l<(this.loop?qt:qt+1);l++){let c=a[l],f=a[this.index(l-1)].x,d=a[this.index(l+1)].x;for(let h=0;h<3;h++){let u=(1+.45*c.stress)*c.x[h],g=4*(f[h]+d[h]-2*c.x[h]);c.v[h]+=i*(395*(Q(c.f[h]*s,-.45,.45)+g-u)-31*c.v[h])}}for(let l of a)for(let c=0;c<3;c++)l.x[c]=Q(l.x[c]+l.v[c]*i,-.4,.4)}for(let o of a)o.f.fill(0);this.loop&&(a[qt].x=a[0].x)}}vascular(e,t=0){let{width:i,length:s,angle:r,motion:a,slope:o=0,diamond:l,vein:c}=this.spec,f=e.u*Zt,d=e.l?1:-1,h=Fi(f),u=ns(f),{seal:g,stress:x}=this.at(e),m=er(-3*t),p=this.pressure*(1-g),v=.019+.159*(1-g)+.065*p+.022*(c?1:0)*Fi(6*f),y=(l?1/(nl(u)+nl(h)+.04):1)+.019*Fi(3*f)+.009*ns(9*f),M=(y*i+d*(v+t))*u,T=(y*s+d*(v+t))*h,b=a*(this.beat*.68+this.late*.32),w=.75+.087*Fi(f-.25)+o*T+b*(.13+.037*M)+.041*ns(4*f)*m+.048*m*x*ns(26*f)-.061*x*m-.076*d*m*(1-.79*g);return[M*ns(r)-T*Fi(r)+.066*b,M*Fi(r)+T*ns(r)+.096*b,w]}side(e){return this.spec.both?e?1:-1:this.spec.anterior?1:-1}center(e){return this.spec.both?e?-.47:.46:this.spec.center}leaf(e,t,i,s=0){let{span:r,shape:a}=this.spec,o=Math.sqrt(Math.max(1e-4,1-(e/1.89)**2)),l=i===-1,c=i*o*(l?1.38:1.24)-.032,f=0,d=0,h=Fd,u=this.spec.both&&i===1?1:0,g=(e-this.center(u))/(2*r)+.5,x=er(-((Math.max(0,nl(g-.5)-.47)*7)**2));if(a==="chord"?this.side(u)===i:a==="band"?l:!0){let S=a==="chord"?t>.875?0:1:a==="band"?t>.07?0:1:l?0:1,L=Et(Q(g),S,u),E=this.at(L);f=x*(1-E.seal),d=E.stress*x;let U=x*(a==="band"?(1-t)**3:t*t),C=this.displacement(L);if(a==="chord"||a==="band"){let P=this.displacement(Et(L.u,1-S,u)),I=a==="band"?Q(t/.14):Q((t-.74)/.21);h=qe(S?C:P,S?P:C,I).map(N=>N*U)}else h=C.map(P=>P*U)}a==="cleft"&&(f=0,h=Fd,d=0);let p=a==="band"?this.seal:0,v=this.open,y=l?.073*ns(5.1*e+.29):0,M=-.16+.094*Fi(2.8*e)+.041*Fi(8*e)+y*v+i*o*(.12+.29*v+.13*f*(1-v)+.112*this.pressure*f-.106*(1-v)*this.pressure),T=a==="edge"?x-f:0,b=(c+(l?.136*p:0))*(1-t)+(M-i*T*(.108+.29*v))*t,w=(a==="chord"?.33:.12)*f,_=.54+.14*o+.124*Fi(Hf*t)+.042*ns(4*e+3*t)+t*o*(.12-.58*v)+t*t*(w*(1-.49*v)-.107*d)+.047*d*ns(e*34)*t;if(l&&a==="cleft"&&s){let S=Q((t-.29)/.71),L=Et(Q((t-.35)/.65),s<0?0:1),E=this.at(L),U=er(-6*nl(e-this.spec.center)),C=S*(.052+.175*(1-E.seal)+this.pressure*.075*(1-E.seal)),P=this.displacement(L);h=[(s*C+P[0]*S)*U,P[1]*U*S,P[2]*U*S]}return[e+h[0],b+h[1],_+h[2]]}point(e,t=0){if(this.loop)return sl(this.vascular(e,t),this.displacement(e),er(-4*t));let{shape:i,span:s,center:r}=this.spec,{u:a,l:o,z:l}=e,c=this.center(l)+(2*a-1)*s;if(i==="cleft")return this.leaf(r,.35+.65*a,-1,o?1:-1);if(i==="band"){let f=this.leaf(c,o?.018:.195,-1);return o&&(f[2]+=.12+.126*(1-this.at(e).seal)),f}return i==="edge"?this.leaf(c,.988,o?1:-1):this.leaf(c,o?.725:.975,this.side(l))}hit(e,t=()=>!0){let i=1/0,s;for(let r=0;r<this.zones;r++)for(let a=0;a<2;a++)if(t(a,r))for(let o=0;o<=qt;o++){let l=Et(o/qt,a,r),c=Un(e,this.point(l));c<i&&(i=c,s=l)}return{a:s,d:i}}contact(e,t){return at(this.point(e),t)}};var{atan2:Ud,hypot:K0,cos:$0,sin:Wf,abs:nr,exp:za}=Math,j0=["\u81EA\u7531\u9009\u70B9","\u5F27\u9488\u7A7F\u884C","\u5F15\u7EBF\u51FA\u9488","\u53CC\u624B\u7ED5\u7EBF","\u7275\u62C9\u6536\u7ED3","\u8D1F\u8377\u590D\u67E5"],Q0=["\u9009\u62E9\u843D\u9488\u4F4D\u7F6E","\u5E26\u52A8\u5F27\u9488\u8DE8\u8FC7\u8FB9\u7F18","\u62BD\u51FA\u957F\u7EBF","\u7ED5\u8FC7\u5DE6\u94B3","\u4E24\u7AEF\u62C9\u5F00\u540E\u677E\u624B","\u67E5\u770B\u8584\u5F31\u533A"];var rl=class extends bs{constructor(e){super(),this.free=!0,this.spec=e,this.id=e.id,this.topic={name:e.name,phases:j0,rest:[[-1.49,-.24,1.18],[1.52,-.24,1.14]],left:"grasp",right:"needle"},this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(){if(super.reset(),!!this.spec&&(this.m=new il(this.spec),this.stage=0,this.cycle=.43,this.beat=0,this.force=0,this.hand=[null,null],this.travel=[0,0],this.punctures=[],this.ties=[],this.working=null,this.pool=0,this.collect=[.42,-1.13,.87],this.clock=0,this.spill=0,this.drain=0,this.test=0,this.cut=0,this.alert="",this.final=!1,this.demoIndex=0,this.automation=null,this.riskClock=0,this.held=!1,this.traction=!1,this.lastTool="needle",this.focus=null,this.guide=!0,this.tracers=!1,this.spec.revision)){for(let e of[.07,.213,.355,.64,.783])this.ties.push(this.tie(Et(e),Et(e,1),.66,!0));this.m.setTies(this.ties,!0),this.wound(Et(.49,1),.93),this.wound(Et(.927,0),.64)}}get done(){return!!this.final}get canSupport(){return!1}get paired(){return!this.assisted&&this.stage>=3&&this.stage<5}get step(){return{kind:"free",phase:this.stage,side:1,tool:"needle",path:[this.target],title:Q0[this.stage],hint:this.spec.note}}get target(){return[0,0,this.stage===3||this.stage===4?1.16:.86]}get stopped(){return this.id==="mitral"&&this.stage!==5}get leftTail(){let e=this.m.point(this.working.a);return St(e,-.245,-.046,.25)}get pivot(){return this.hand[0]?.kind==="tail"?this.hand[0].p:this.leftTail}get residual(){return Q(1-this.m.seal)}get manual(){return this.ties.filter(e=>!e.pre&&!e.demo)}get poolPoint(){return this.collect.slice()}get strandEnd(){return this.working?.end}get report(){let e=this.ties.filter(i=>!i.pre),t=e.length?e.reduce((i,s)=>i+s.quality,0)/e.length:0;return{count:e.length,quality:t,damage:this.risks,residual:this.residual,flow:this.spill}}stepTime(e){this.clock+=e,this.stopped||(this.cycle=(this.cycle+e*this.bpm*this.speed/60)%1);let t=this.m;t.late=this.stopped?0:Xr(this.cycle-.065),this.beat=t.beat=this.stopped?0:Xr(this.cycle),t.open+=((this.stopped?.19:1-vt(t.beat*1.5))-t.open)*(1-za(-e*20)),t.pressure+=((this.stage===5?1:0)-t.pressure)*(1-za(-e*5)),this.stage===5&&(this.test+=e)}event(e,t=!1){this.events.push({title:e,error:t,demo:this.playing,time:this.elapsed}),t&&this.errors++}warn(e){return this.alert=e,this.event(e,!0),e}wound(e,t){if(this.punctures.length===0&&this.pool<.012){let s=this.m.point(e);this.collect=[Q(s[0]+.18,-.98,.98),Q(s[1]-.68,-1.48,-.67),Q(s[2]+.014,.78,1.02)]}let i=this.punctures.find(s=>s.a.z===e.z&&s.a.l===e.l&&nr(this.m.diff(s.a.u,e.u))<.05);i?(i.size=Q(i.size+t),i.age=0,i.control=0):this.punctures.push({a:e,size:Q(t),age:0,rate:0,control:0})}tear(e,t){return this.wound(e,.75*this.spec.frail),this.risks++,this.pool=Q(this.pool+.056),this.riskClock=this.clock+.78,this.warn(t+" \xB7 \u7EC4\u7EC7\u6E17\u8840\uFF0C\u53EF\u538B\u8FEB\u6216\u5438\u5F15")}tie(e,t,i,s=!1){let r=nr(this.m.diff(e.u,t.u))*this.spec.count/this.m.zones,a=Q(1-1.65*nr(i-.65)-.68*Math.max(0,r-.12));return{a:e,b:t,u:this.m.norm(e.u+this.m.diff(t.u,e.u)/2),load:i,quality:a,pre:s,demo:!!this.playing}}down(e,t,i,s=0,r=0){if(this.done||this.hand[e])return;this.started=!0,this.alert="",this.stage===5&&this.examine(!1);let a={p:t.slice(),start:t.slice(),roll:s,initialRoll:s,depth:r};if(i==="suction"){a.kind="drain",this.hand[e]=a;return}if(!e){if(this.working&&this.stage>=3&&Un(t,this.leftTail)<.48)a.kind="tail";else{let o=this.m.hit(t);if(o.d>.32)return this.warn("\u5DE6\u94B3\u672A\u5939\u5230\u7EC4\u7EC7\uFF0C\u53EF\u6CBF\u8FB9\u7F18\u91CD\u65B0\u5939\u6301");a.kind="support",a.a=o.a,this.traction=!0}this.hand[0]=a;return}if(i!=="needle")return this.warn("\u53F3\u624B\u6362\u56DE\u6301\u9488\u94B3\u540E\u53EF\u7EE7\u7EED\u7F1D\u5408");if(this.stage===0){let{a:o,d:l}=this.m.hit(t);if(l>.24)return this.warn("\u9488\u5C16\u672A\u63A5\u89E6\u53EF\u7F1D\u7EC4\u7EC7\uFF0C\u6CBF\u4EFB\u4E00\u7EC4\u7EC7\u8FB9\u7F18\u843D\u9488");if(r<-.33)return this.tear(o,"\u8FDB\u9488\u8FC7\u6DF1");this.working={a:o,b:null,end:t.slice(),angle:0,take:0,span:0,pass:0,depth:r,twist:s},this.wound(o,.117),this.ties.some(c=>c.a.z===o.z&&nr(this.m.diff(c.u,o.u))<.04)&&this.tear(o,"\u91CD\u590D\u7A7F\u523A"),this.stage=1}else if(this.stage===1){if(Un(t,this.strandEnd)>.51)return this.warn("\u8BF7\u5728\u4E0A\u4E00\u6B21\u8FDB\u9488\u5904\u91CD\u65B0\u5939\u9488\uFF0C\u6216\u7528\u9000\u9488\u64A4\u56DE")}else if(this.stage>=2){if(this.paired&&this.hand[0]?.kind!=="tail")return this.warn("\u5148\u7528\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53EF\u6309 F \u5C06\u4E24\u94B3\u79FB\u81F3\u5404\u81EA\u7EBF\u7AEF");if(Un(t,this.strandEnd)>.58)return this.warn("\u6301\u9488\u94B3\u672A\u5939\u4F4F\u7EBF\uFF0C\u79FB\u5230\u7EBF\u7AEF\u6216\u6309 F \u91CD\u65B0\u5939\u53D6")}a.kind="needle",this.hand[1]=a,this.held=!0,this.working.lastAngle=null,this.motion(e,t,s,r)}motion(e,t,i=0,s=0){let r=this.hand[e];if(!r)return;r.p=t.slice(),r.roll=i,r.depth=s;let a=this.working,o=this.m;if(!(!a||r.kind!=="needle"))if(this.stage===1){let l=a.a,c=o.point(l),f=o.point({...l,l:1-l.l}),d=tr(f,c),h=Math.max(.089,Un(c,f)),u=((t[0]-c[0])*d[0]+(t[1]-c[1])*d[1])/h,g=o.hit(t,(m,p)=>m!==l.l&&p===l.z),x=nr(o.diff(g.a.u,l.u))*this.spec.count/o.zones;a.depth=s,a.twist=i,a.pass=Q(u/h),u>h*.46&&g.d<.172&&x<.94?(a.b=g.a,a.pass=Math.max(.63,a.pass)):(u<h*.28||x>1.1)&&(a.b=null),a.end=t.slice()}else if(this.stage===2){let l=Un(o.point(a.b),t)+.46*Math.max(0,s);a.take=Q(l/.77),a.end=t.slice()}else if(this.stage===3){if(this.paired&&this.hand[0]?.kind!=="tail"){a.lastAngle=null;return}let l=this.pivot,c=Un(t,l),f=Ud(t[1]-l[1],t[0]-l[0]);if(c<.127||c>1.45){a.lastAngle=null;return}if(a.lastAngle!==null){let d=f-a.lastAngle,h=Ud(Wf(d),$0(d));nr(h)<1.18&&(a.angle+=h)}a.lastAngle=f,a.end=t.slice(),nr(a.angle)>Zt-.34&&(a.angle=Math.sign(a.angle)*Zt,this.stage=4,a.span=Un(t,l),a.origin=l.slice(),this.event("\u5B8C\u6210\u7ED5\u7EBF \xB7 "+(a.angle>0?"\u9006\u65F6\u9488":"\u987A\u65F6\u9488")))}else this.stage===4&&(a.end=t.slice())}release(e,t=!0){let i=this.hand[e],s=this.working;if(i){if(this.stage===4&&t&&this.hand[1]?.kind==="needle"&&(this.assisted||this.hand[0]?.kind==="tail")&&(i.kind==="needle"||i.kind==="tail")){if(this.force>=.33&&this.force<=1.02){let r=this.tie(s.a,s.b,this.force);this.ties.push(r),this.m.setTies(this.ties),this.event("\u7EBF\u7ED3 "+this.ties.length+" \xB7 \u5F20\u529B "+Math.round(r.load*100)+"% \xB7 "+(r.quality>.68?"\u8D34\u5408":"\u5C40\u90E8\u504F\u677E\u6216\u504F\u7D27")),this.playing&&this.demoSteps++,this.clearStitch();return}if(this.force>1.02){this.tear(s.b,"\u5BF9\u62C9\u8FC7\u5EA6"),this.clearStitch();return}e===1&&this.warn("\u7EBF\u5708\u672A\u6536\u7D27\uFF0C\u91CD\u65B0\u5939\u4F4F\u4E24\u7AEF\u7EE7\u7EED\u5BF9\u62C9")}if(this.hand[e]=null,!e){this.traction=!1;return}if(this.held=!1,!(i.kind!=="needle"||!s)&&t){if(this.stage===1){if(s.depth<-.32){this.tear(s.a,"\u9488\u5C16\u538B\u5165\u8FC7\u6DF1"),this.clearStitch();return}if(!s.b||s.pass<.5){this.warn("\u672A\u7A7F\u8FC7\u53E6\u4E00\u4FA7\uFF0C\u9488\u5DF2\u9000\u51FA\u3002\u6CBF\u4EFB\u610F\u4F4D\u7F6E\u91CD\u65B0\u843D\u9488"),this.clearStitch();return}this.wound(s.b,.093),this.stage=2,s.end=St(this.m.point(s.b),0,0,.12),this.event("\u9009\u70B9\u7A7F\u884C \xB7 "+Math.round(s.a.u*100)+"% \u2192 "+Math.round(s.b.u*100)+"%")}else if(this.stage===2){if(s.take<.85){this.warn("\u7EBF\u4ECD\u6709\u4F59\u91CF\uFF0C\u7EE7\u7EED\u628A\u53F3\u94B3\u5411\u5916\u62C9\u5F00");return}this.stage=3,s.take=1,this.event("\u62BD\u51FA\u9488\u7EBF"),this.hand[0]=null,this.traction=!1}}}}clearStitch(){this.stage=0,this.working=null,this.hand=[null,null],this.held=!1,this.traction=!1,this.force=0}undo(){if(this.stage===5&&this.examine(!1),this.working){this.event("\u9000\u51FA\u5F53\u524D\u9488"),this.clearStitch();return}let e=this.ties.at(-1);if(!e||e.pre)return"\u6682\u65E0\u53EF\u62C6\u9664\u7684\u81EA\u9009\u9488\u811A";this.wound(e.a,.23),this.wound(e.b,.18),this.ties.pop(),this.m.setTies(this.ties),this.event("\u62C6\u9664\u4E0A\u4E00\u9488\uFF0C\u4FDD\u7559\u9488\u5B54")}examine(e=!0){if(this.working)return"\u8BF7\u5148\u5B8C\u6210\u6216\u64A4\u51FA\u5F53\u524D\u9488";this.hand=[null,null],this.traction=!1,this.stage=e?5:0,this.test=0,e&&this.event("\u8D1F\u8377\u590D\u67E5 \xB7 \u6B8B\u4F59\u4FE1\u53F7 "+Math.round(100*this.residual)+"%")}simulate(e){let t=this.m,i=this.working,s=this.hand[0],r=this.hand[1];if(s?.kind==="support"){let o=tr(s.p,s.start);if(o[2]+=.065*Wf(s.roll-s.initialRoll)-.042,K0(...o)>.87/Math.sqrt(this.spec.frail))this.tear(s.a,"\u5DE6\u94B3\u7275\u62C9\u8FC7\u5EA6"),this.hand[0]=null,this.traction=!1;else{let l=Q(-s.depth*1.8+.17);o[2]-=.11*l,t.load(s.a,o.map(c=>c*.8),4.3),t.load({...s.a,l:1-s.a.l},o.map(c=>c*.26),3.5)}}let a=0;if(i&&r?.kind==="needle"){let o=t.point(i.a);if(this.stage===1)t.load(i.a,[0,0,-.153*Wf(Math.PI*i.pass)-.057+.078*i.depth],3.6),i.b&&t.load(i.b,[0,0,.14*i.pass],2.7);else{let l=t.point(i.b),c=tr(i.end,l);if(this.stage===2)a=.59*i.take,Un(l,i.end)>1.65&&this.clock>this.riskClock&&(this.tear(i.b,"\u957F\u7EBF\u7275\u62C9\u8FC7\u5EA6"),this.clearStitch(),a=0);else if(this.stage===4&&(this.assisted||s?.kind==="tail")){let d=at(i.end,this.pivot),h=Un(this.pivot,i.origin);a=Q((d-.48)/1.03,0,1.4),this.assisted||(a=Math.min(a,.23+h*2.1)),this.force>1.105&&(this.tear(i.b,"\u7EBF\u7ED3\u52D2\u5165\u7EC4\u7EC7"),this.clearStitch(),a=0)}let f=tr(l,o);t.load(i.a,sl(f.map(d=>d*.29*a),[0,0,.072*a]),3.4),t.load(i.b,sl(f.map(d=>-d*.32*a),[c[0]*.09*a,c[1]*.09*a,.13*a]),3.1)}}this.force+=(a-this.force)*(1-za(-e*14)),t.integrate(e),this.fluids(e)}fluids(e){let t=this.m;this.drain=0;let i=this.hand.filter(f=>f?.kind==="drain");i.some(f=>Un(f.p,this.poolPoint)<.74)&&(this.drain=1);let s=0,r=0,a=0,o=0,l=this.hand[0],c=this.id==="coronary"?.54+.46*this.beat:.41+.29*this.beat;for(let f of this.punctures){f.age+=e;let d=t.point(f.a),h=t.at(f.a).seal,u=l?.kind==="support"&&Un(d,l.p)<.29;u&&(f.control=Q(f.control+e*(.23+Q(-l.depth))));let g=f.size<.32?za(-.37*f.age):1;f.rate=f.size*c*g*(1-.97*h)*(1-.93*f.control)*(u?.07:1),s+=f.rate,r+=d[0]*f.rate,a+=d[1]*f.rate,o+=d[2]*f.rate,i.some(x=>Un(x.p,d)<.36)&&(this.drain=1)}if(this.punctures=this.punctures.filter(f=>f.size>.31||f.age<18),this.spill=s,s>.001){let f=[Q(r/s+.18,-.98,.98),Q(a/s-.68,-1.48,-.67),Q(o/s+.037,.8,.98)];this.collect=qe(this.collect,f,1-za(-e*Q(s*2,.12,1.14)))}this.pool=Q(this.pool+e*(s*.176-this.drain*.73-.017*this.pool))}};var qr=(n,e,t,i,s,r,a,o,l,c={})=>({key:n,id:"coronary",name:e,note:t,angle:i,width:s,length:r,motion:a,frail:o,count:l,shape:"mouth",...c}),Yr=(n,e,t,i,s,r,a,o,l={})=>({key:n,id:"mitral",name:e,note:t,shape:i,center:s,span:r,frail:a,count:o,...l}),ir=[qr("lad","\u4E73\u5185\u52A8\u8109 \u2192 \u524D\u964D\u652F","\u5C40\u90E8\u7A33\u5B9A\u4E0B\u7684\u7AEF\u4FA7\u543B\u5408\u3002\u89C2\u5BDF\u7EBF\u5708\u5982\u4F55\u5E26\u52A8\u4E24\u5708\u8840\u7BA1\u58C1\u3002",-.35,.61,1.08,.42,.76,6),qr("diagonal","\u5BF9\u89D2\u652F \xB7 \u7EC6\u5C0F\u9776\u7BA1","\u5206\u652F\u9760\u8FD1\u5F00\u53E3\uFF0C\u7BA1\u5F84\u8F83\u5C0F\u3002\u504F\u659C\u7684\u9488\u811A\u5BB9\u6613\u5E26\u8D77\u8584\u58C1\u3002",.71,.43,.91,.63,1.23,6,{branch:!0}),qr("om","\u9759\u8109\u6865 \u2192 \u949D\u7F18\u652F","\u8F83\u5BBD\u7684\u9759\u8109\u6865\u4E0E\u4FA7\u58C1\u9776\u7BA1\u53E3\u5F84\u4E0D\u5339\u914D\uFF0C\u5C40\u90E8\u5BB9\u6613\u8D77\u8936\u3002",-1.06,.76,1.17,.54,.88,8,{vein:!0,branch:!0}),qr("pda","\u6861\u52A8\u8109 \u2192 \u540E\u964D\u652F","\u6DF1\u90E8\u659C\u89C6\uFF0C\u8FDC\u4FA7\u7EC4\u7EC7\u968F\u5FC3\u640F\u8D77\u4F0F\uFF0C\u652F\u6491\u5BF9\u843D\u70B9\u5F71\u54CD\u66F4\u5927\u3002",.26,.53,1.21,.93,1,7,{slope:.21}),qr("sequential","\u5E8F\u8D2F\u6865 \xB7 \u4FA7\u4FA7\u543B\u5408","\u83F1\u5F62\u5F00\u53E3\uFF0C\u4E24\u4FA7\u5F2F\u6298\u5904\u7684\u9488\u8DDD\u4F1A\u6539\u53D8\u5269\u4F59\u7F1D\u9699\u3002",1.28,.71,1.09,.56,1.1,8,{diamond:!0}),qr("revision","\u543B\u5408\u53E3 \xB7 \u5C40\u90E8\u8865\u7F1D","\u4FDD\u7559\u65E2\u6709\u7F1D\u7EBF\u3002\u5BFB\u627E\u6301\u7EED\u6E17\u8840\u7684\u8584\u5F31\u533A\uFF0C\u53EF\u6309\u538B\u3001\u5438\u5F15\u548C\u8865\u7F1D\u3002",-.58,.62,1.06,.7,1.32,7,{revision:!0}),Yr("p2","\u540E\u53F6 P2 \xB7 \u4EBA\u5DE5\u8171\u7D22","\u540E\u53F6\u4E2D\u592E\u5C40\u7076\u8131\u5782\uFF0C\u7EC3\u4E60\u5728\u540C\u4E00\u74E3\u53F6\u81EA\u7531\u9009\u62E9\u4E24\u4E2A\u7A7F\u523A\u70B9\u3002","chord",0,.48,.88,2),Yr("a2","\u524D\u53F6 A2 \xB7 \u4EBA\u5DE5\u8171\u7D22","\u524D\u53F6\u6E38\u79BB\u7F18\u9686\u8D77\uFF0C\u89C2\u5BDF\u7275\u5F15\u65B9\u5411\u4E0E\u4FEE\u590D\u540E\u5BF9\u5408\u9AD8\u5EA6\u3002","chord",-.12,.62,1.06,3,{anterior:!0}),Yr("bileaflet","\u53CC\u74E3\u53F6 \xB7 \u591A\u6BB5\u8131\u5782","\u524D\u540E\u53F6\u5404\u6709\u4E00\u5904\u5F02\u5E38\u3002\u4E24\u4FA7\u4FEE\u590D\u987A\u5E8F\u53EF\u81EA\u9009\uFF0C\u8D1F\u8377\u5206\u5F00\u8BA1\u7B97\u3002","chord",.49,.45,1.17,4,{both:!0}),Yr("cleft","\u540E\u53F6 P2\u2013P3 \xB7 \u88C2\u9699","\u5C40\u90E8\u7EB5\u5411\u88C2\u9699\u3002\u7275\u5F15\u88C2\u53E3\u4E24\u8FB9\uFF0C\u89C2\u5BDF\u7F1D\u5408\u540E\u7684\u5269\u4F59\u5F00\u53E3\u3002","cleft",.42,.53,1.26,3),Yr("band","\u540E\u74E3\u73AF \xB7 \u6210\u5F62\u5E26","\u6CBF\u540E\u74E3\u73AF\u5F27\u5EA6\u56FA\u5B9A\u9884\u7F6E\u6210\u5F62\u5E26\u3002\u5C40\u90E8\u53D7\u529B\u4E0D\u5747\u4F1A\u4F7F\u5E26\u7F18\u7FD8\u8D77\u3002","band",0,1.42,.94,6),Yr("edge","\u4E2D\u592E\u5BF9\u5408 \xB7 \u7F18\u5BF9\u7F18","\u4E2D\u592E\u5BF9\u5408\u4E0D\u8DB3\uFF0C\u8FDE\u63A5\u76F8\u5BF9\u74E3\u7F18\u3002\u590D\u67E5\u53CC\u5B54\u5F00\u5408\u4E0E\u6B8B\u4F59\u95F4\u9699\u3002","edge",0,.4,1.04,2)],al=Object.fromEntries(ir.map(n=>[n.key,n]));function Nd(n,e){let t=n.get("case");return Object.hasOwn(al,t)?al[t]:n.has("phase")||n.get("guided")==="1"||n.has("challenge")?null:e==="coronary"?al.lad:e==="mitral"?al.p2:null}var Od=(n,e,t=[])=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t.length&&t.forEach(s=>{let r=Od(...s);i.appendChild(r)}),i},Xf=([n,e,t])=>Od(n,e,t);var Ke={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var qf=["svg",Ke,[["path",{d:"M20 6 9 17l-5-5"}]]];var Yf=["svg",Ke,[["path",{d:"m6 9 6 6 6-6"}]]];var Zf=["svg",Ke,[["path",{d:"m18 15-6-6-6 6"}]]];var ol=["svg",Ke,[["circle",{cx:"12",cy:"12",r:"10"}],["polygon",{points:"10 8 16 12 10 16 10 8"}]]];var Jf=["svg",Ke,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var Kf=["svg",Ke,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var $f=["svg",Ke,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var jf=["svg",Ke,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Qf=["svg",Ke,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var eu=["svg",Ke,[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]]];var tu=["svg",Ke,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var nu=["svg",Ke,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var iu=["svg",Ke,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var su=["svg",Ke,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var ru=["svg",Ke,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var au=["svg",Ke,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var ou=["svg",Ke,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var lu=["svg",Ke,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var cu=["svg",Ke,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var fu=["svg",Ke,[["path",{d:"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"}],["path",{d:"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"6.5",cy:"9.5",r:".5",fill:"currentColor"}]]];var uu=["svg",Ke,[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]]];var hu=["svg",Ke,[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]]];var du=["svg",Ke,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];var pu=["svg",Ke,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var eg={ChevronDown:Yf,ChevronUp:Zf,CirclePlay:ol,Video:du,VideoOff:hu,Keyboard:eu,Maximize:nu,Minimize:iu,Timer:uu,Crosshair:Jf,Mouse:su,Scan:lu,Play:au,Pause:ru,RotateCcw:ou,Focus:jf,Tags:fu,SlidersHorizontal:cu,EyeOff:Kf,Eye:$f,X:pu,LockKeyhole:tu,Check:qf,Hand:Qf},is=n=>Xf(eg[n]),X=n=>document.querySelector(n),Nn=n=>Array.from(document.querySelectorAll(n)),Zr=n=>String(n).padStart(2,"0"),Va=n=>Zr(Math.floor(n/60))+":"+Zr(Math.floor(n%60)),Bd=()=>Nn("[data-i]").forEach(n=>n.replaceWith(is(n.dataset.i)));function Ga(n,e,t=""){let i=X(n);if(i.replaceChildren(is(e)),t){let s=document.createElement("span");s.textContent=t,i.append(s)}}function kd(n,e){let t="url(#steel"+e+")",i={grasp:'<path d="M60 18L72 12 95 9Q100 10 96 13L73 17 66 20M60 22L72 28 95 31Q100 30 96 27L73 23 66 20" stroke-width="2.6" stroke="'+t+'"/>',stabilizer:'<path stroke="'+t+'" stroke-width="6" d="M56 20H71M71 8V32M93 8V32M71 10Q81 4 93 10"/><path d="M67 8V32M89 8V32" stroke="#89c8c3" stroke-width="2"/>',needle:'<path d="M58 20L86 15M58 20L86 25" stroke-width="4" stroke="'+t+'"/><path d="M84 16C100 6 103 25 91 28" stroke="#fff"/>',hook:'<path fill="#d6d4c9" d="M46 14L77 18 77 22 46 26Z"/><path d="M77 20H93Q99 20 96 26L92 28" stroke="#eee" stroke-width="2.8"/>',clip:'<path d="M58 20L75 12H95M58 20L75 28H95" stroke="'+t+'" stroke-width="6"/>',scissors:'<path d="M58 20L94 7 91 12 61 22 92 28 97 33Z" fill="#e5e6e8"/>',catheter:'<path d="M55 20H73Q85 20 95 10" stroke="#82d8cd" stroke-width="3"/><path stroke="#ddd" stroke-width="4" d="M90 14L96 10"/>',probe:'<path stroke="#dde3e6" stroke-width="3" d="M61 20H94"/><circle fill="#def" cx="94" cy="20" r="3"/>',bag:'<ellipse cx="80" cy="20" rx="17" ry="12" stroke="#adced9" stroke-width="2" fill="#b6d1de55"/>',suction:'<rect x="53" y="15" width="41" height="10" fill="'+t+'"/>'};return'<svg viewBox="0 0 102 40" fill="none"><defs><linearGradient id="steel'+e+'" x2="0" y2="1"><stop stop-color="#818489"/><stop offset=".34" stop-color="#fffdf8"/><stop offset=".66" stop-color="#666970"/><stop offset="1" stop-color="#c2c5c8"/></linearGradient></defs><path d="M1 14H42V26H1" fill="#545760"/><path d="M1 17H40" stroke="#898d93" stroke-width="2"/><rect x="32" y="14" width="31" height="12" rx="3" fill="'+t+'"/><path d="M35 14V26M56 14V26" stroke="#34363a"/>'+i[n]+"</svg>"}function zd(n){let e=X("#overlay"),t=e.getContext("2d"),i="#66ffdb",s="#a4d5ff";function r(l,c,f,d,h=2,u){t.beginPath(),t.arc(l,c,f,0,Math.PI*2),u&&(t.fillStyle=u,t.fill()),d&&(t.strokeStyle=d,t.lineWidth=h,t.stroke())}function a(l,c,f=1.5){t.beginPath();for(let d of l)t.lineTo(...d);t.strokeStyle=c,t.lineWidth=f,t.stroke()}function o(l,c,f,d,h=i){let[u,g]=n.screen(c),{width:x,height:m}=n.rect(),p=u+f,v=g+d;t.font="500 13px system-ui";let y=t.measureText(l).width+22;p-y/2<0||p+y/2>x||v<16||v>m-16||(a([[u,g],[u+f*.64,v],[p,v]],h,1.2),r(u,g,3,"#fff",1,h),t.beginPath(),t.roundRect(p-y/2,v-14,y,28,7),t.fillStyle="#0b1115ed",t.fill(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=h,t.fillText(l,p,v))}return(l,c,f,d,h)=>{let{width:u,height:g}=n.rect(),x=Math.min(devicePixelRatio,2);if((e.width!==Math.round(u*x)||e.height!==Math.round(g*x))&&(e.width=Math.round(u*x),e.height=Math.round(g*x),t.setTransform(x,0,0,x,0,0)),t.clearRect(0,0,u,g),l.done||d.hidden)return;if(t.lineCap="round",t.lineJoin="round",t.shadowColor="#0009",t.shadowBlur=4,l.free)return Vd(l,c,f,d,n.screen,t,a,o);let{step:m}=l;if(l.id){if(d.labels||d.demo&&m.phase===0)for(let p of l.tags)o(...p)}else(d.labels||d.demo&&m.kind==="identify")&&(o("\u809D\u810F",[-2.23,.48,.24],-84,-49),m.phase<4&&o("\u80C6\u56CA",qe([-.13,.69,1.5],[-1.15,1.2,1.5],l.progress("lift")),-114,-34),l.progress("open")>.84&&(o("\u80C6\u56CA\u7BA1",_t(l.branch(0),.68),-94,61),o("\u80C6\u56CA\u52A8\u8109",_t(l.branch(1),.71),56,-64),o("\u4E3B\u80C6\u7BA1 \xB7 \u4FDD\u62A4",Ba[2],110,42,"#ffb190")));if(d.guide&&!d.demo&&l.canSupport&&c[0].name===(l.supportTool||"grasp")&&(c.every(p=>p.tracked)||d.mode==="keyboard"||d.mode==="hybrid")&&!l.traction){let[p,v]=n.screen(l.supportPoint);r(p,v,16,i,1.5,"#0519176e"),t.save(),t.font="600 12px system-ui",t.textBaseline="middle",t.textAlign="center",t.fillStyle=i,t.fillText("L",p-23,v),t.restore()}if(d.guide&&!d.demo&&!l.searching&&m.kind!=="identify"){let[p,v]=n.screen(l.target),M=at(l.target,c[f].pos)<.29&&m.side===f?i:"#fff";if(l.sewing&&l.stitchStage===2&&!l.assisted){let b=l.supportPoint,[w,_]=n.screen(b),S=n.screen([b[0]-.65,b[1]-.1,b[2]+.08]);t.setLineDash([5,5]),a([[w,_],S],i,2),t.setLineDash([]);let L=Math.atan2(S[1]-_,S[0]-w);t.save(),t.translate(...S),t.rotate(L),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}if(m.path.length>1){let b=l.path,w=[l.target,...b.filter((P,I)=>I/(b.length-1)>l.fraction)].map(n.screen);t.setLineDash([4,7]),t.lineDashOffset=-h*13,a(w,"#cefff5dc",1.8),t.setLineDash([]);let _=l.sewing&&l.stitchStage===1?Math.min(6,w.length-1):w.length-1,[S,L]=w[_],[E,U]=w[_-1]||[p,v],C=Math.atan2(L-U,S-E);t.save(),t.translate(S,L),t.rotate(C),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}let T=2+2*Math.cos(h*4);r(p,v,17+T,i+"90",1.25,"#29b59f28"),r(p,v,12,M,2),r(p,v,2.6,null,0,i),m.hold&&l.fraction&&(t.beginPath(),t.arc(p,v,16,-Math.PI/2,(l.fraction*2-.5)*Math.PI),t.strokeStyle=i,t.lineWidth=4,t.stroke())}c.forEach((p,v)=>{if(!p.tracked&&!(d.guide&&!d.demo&&(d.mode==="keyboard"||d.mode==="hybrid"&&!v)))return;let[y,M]=n.screen(p.pos);r(y,M,p.closed?6:10,v?s:i,2.2,"#080d1466"),r(y,M,2,null,0,"white")})}}var Jr=n=>Math.round(n*100)+"%",on=(n,e)=>{let t=X(n);t.textContent!==e&&(t.textContent=e)};function Gd(n,e,t){let i=n.spec,s=n.stage,r=!n.assisted||e.demo,a=n.working,o=n.topic.phases[s],l=[i.shape==="chord"?"\u5728\u75C5\u53D8\u74E3\u53F6\u7684\u4EFB\u610F\u4F4D\u7F6E\u6309\u4E0B\uFF0C\u8DE8\u8FC7\u4E24\u6761\u8FB9\u7EBF\u540E\u677E\u5F00\u3002":"\u53F3\u94B3\u4EFB\u9009\u8FB9\u7F18\u843D\u9488\uFF0C\u62D6\u8FC7\u4E24\u4FA7\u7EC4\u7EC7\u540E\u677E\u5F00\u3002\u5DE6\u94B3\u53EF\u72EC\u7ACB\u7275\u5F15\u3002","\u6CBF\u81EA\u9009\u65B9\u5411\u8DE8\u5230\u53E6\u4E00\u4FA7\u8FB9\u7F18\u540E\u677E\u5F00\u3002\u8F6C\u8155\u6216\u6539\u53D8\u8FDB\u6DF1\u4F1A\u6539\u53D8\u9488\u7684\u59FF\u6001\u3002","\u91CD\u65B0\u5939\u4F4F\u51FA\u9488\u7AEF\uFF0C\u5411\u5916\u62C9\u5230\u7EBF\u53D8\u76F4\u540E\u677E\u5F00\u3002\u65B9\u5411\u81EA\u9009\u3002",(r?"\u5148\u5939\u4F4F\u5DE6\u4FA7\u77ED\u7EBF\u5C3E\uFF0C":"\u5DE6\u94B3\u8F85\u52A9\u5939\u7EBF\uFF0C")+"\u53F3\u94B3\u5E26\u7740\u957F\u7EBF\u7ED5\u5DE6\u94B3\u4E00\u5468\uFF0C\u65B9\u5411\u4E0D\u9650\u3002",(r?"\u4E24\u94B3\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00":"\u53F3\u94B3\u5411\u5916\u62C9\u5F00")+"\uFF0C\u5F20\u529B\u8FDB\u5165\u7EFF\u8272\u533A\u65F6\u677E\u5F00\u3002\u8FC7\u7D27\u4F1A\u6495\u88C2\u3002",n.m.loop?"\u89C2\u5BDF\u5C40\u90E8\u6E17\u6F0F\u548C\u6B8B\u4F59\u7F1D\u9699\u3002\u53EF\u56DE\u5230\u672F\u91CE\uFF0C\u8865\u7F1D\u6216\u62C6\u9664\u9488\u811A\u3002":"\u89C2\u5BDF\u74E3\u7F18\u968F\u5FC3\u640F\u5F00\u95ED\u548C\u6B8B\u4F59\u5C04\u6D41\u3002\u53EF\u56DE\u5230\u672F\u91CE\u8C03\u6574\u9488\u811A\u3002"],c=[n.ties.length+" \u9488",Jr(a?.pass||0),Jr(a?.take||0),Math.round(Math.abs(a?.angle||0)*360/Zt)+"\xB0",Jr(n.force),Jr(n.residual)][s];on("#phaseId",(n.m.loop?"\u51A0\u8109\u642D\u6865":"\u4E8C\u5C16\u74E3\u6210\u5F62")+"  /  \u81EA\u7531\u64CD\u4F5C"),on("#phaseName",o),on("#taskMeta span",e.demo?"\u53CC\u624B\u6F14\u793A":"\u81EA\u7531\u64CD\u4F5C"),on("#title",n.step.title+" \xB7 "+c);let f=t.some(h=>h.name==="suction");if(on("#hint",f?"\u6309\u4F4F\u79EF\u6DB2\u5904\u5438\u5F15\uFF0CV \u6362\u56DE\u6293\u94B3\u3002\u6301\u7EED\u6E17\u8840\u65F6\u7528\u5DE6\u94B3\u538B\u4F4F\u51FA\u8840\u70B9\u3002":l[s]),!e.demo){let h=e.mode==="keyboard"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 Enter":e.mode==="hybrid"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 \u9F20\u6807":e.mode==="camera"?"\u634F\u5408\u6293\u53D6 \xB7 \u5F20\u5F00\u677E\u624B":"\u6309\u4F4F\u5DE6\u952E \xB7 1 / 2 \u6362\u624B";on("#inputHint",h+(s>=2&&s<5?" \xB7 F \u627E\u7EBF\u7AEF":" \xB7 G \u8FB9\u7EBF"))}if(on("#bpm",n.stopped?"\u9759\u6B62":n.bpm+" bpm"),on("#cycle",n.stopped?"\u9759\u6001\u672F\u91CE":n.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),on("#phys",s===5?"\u8D1F\u8377\u590D\u67E5":n.traction?"\u7EC4\u7EC7\u7275\u5F15":n.m.loop?"\u5C40\u90E8\u7A33\u5B9A":"\u74E3\u53F6\u4FEE\u590D"),on("#flow",n.tracers?"\u9690\u85CF\u6D41\u5411":"\u663E\u793A\u6D41\u5411"),X("#wave").value=n.beat,X("#rate").disabled=X("#slow").disabled=n.stopped,on("#signalLabel",s===5?"\u6B8B\u4F59\u4FE1\u53F7":"\u8FB9\u7F18\u8D34\u5408"),on("#result",Jr(s===5?n.residual:n.m.seal)),on("#score",n.ties.length+" \u9488"),on("#loss",n.spill>.18?"\u6301\u7EED\u6E17\u8840":n.spill>.025?"\u8F7B\u5FAE\u6E17\u8840":n.pool>.06?"\u79EF\u6DB2\u5F85\u6E05":"\u7A33\u5B9A"),X("#loss").classList.toggle("urgent",n.spill>.18),X("#volume").value=n.pool,X("#tensile").style.setProperty("--force",Jr(Q(n.force/1.18))),on("#tension",n.force<.1?"\u677E\u5F1B":n.force<.33?"\u53D7\u529B":n.force<.91?"\u7EF7\u7D27":"\u8FC7\u7D27"),on("#inspect",s===5?"\u8FD4\u56DE\u8865\u7F1D":"\u8D1F\u8377\u590D\u67E5"),X("#inspect").disabled=!!a,X("#remove").disabled=!a&&!n.ties.some(h=>!h.pre),on("#suck",f?"\u6362\u56DE\u6293\u94B3":"\u5438\u5F15\u79EF\u6DB2"),n.final)return;let d=n.alert;if(d)return n.alert="",d}function Vd(n,e,t,i,s,r,a,o){let l=n.spec,c=n.m;if(i.guide&&!i.demo&&n.stage<=1){r.save(),r.shadowBlur=2;for(let f=0;f<c.zones;f++)for(let d of[0,1]){let h=Array.from({length:61},(u,g)=>s(c.point(Et(g/60,d,f))));a(h,d?"#ffd891df":"#64efcde3",1.85)}r.restore()}if(i.labels&&!i.demo&&n.stage===0&&!n.hand[0]){let f={mouth:["\u6865\u8840\u7BA1\u7F18","\u9776\u8840\u7BA1\u7F18"],cleft:["\u88C2\u9699\u5DE6\u7F18","\u88C2\u9699\u53F3\u7F18"],chord:["\u74E3\u53F6\u6E38\u79BB\u7F18","\u8171\u7D22\u56FA\u5B9A\u533A"],edge:["\u540E\u53F6","\u524D\u53F6"],band:["\u540E\u74E3\u73AF","\u6210\u5F62\u5E26"]}[l.shape];l.both?(o("\u524D\u53F6\u8131\u5782",c.point(Et(.52,0,1)),-92,-62),o("\u540E\u53F6\u8131\u5782",c.point(Et(.52,0,0)),95,58)):(o(f[0],c.point(Et(c.loop?.51:.12,0)),-80,-55),o(f[1],c.point(Et(c.loop?.03:.91,1)),79,52,"#ffdeb2"))}if(!i.demo){if(n.stage===5&&i.labels&&n.ties.length&&n.residual>.15){let f=c.weakest(),d=c.point(f),h=c.loop?"\u543B\u5408\u53E3\u8584\u5F31\u533A":l.both?f.z?"\u524D\u53F6\u8584\u5F31\u533A":"\u540E\u53F6\u8584\u5F31\u533A":"\u5C40\u90E8\u8D34\u5408\u4E0D\u8DB3";o(h,d,d[0]>0?74:-74,d[1]>0?-50:50,"#ffd29e")}n.stage>=2&&n.stage<5&&i.guide&&(n.hand[1]||o("\u957F\u7EBF\u7AEF",n.strandEnd,62,-42),!n.assisted&&n.stage>=3&&!n.hand[0]&&o("\u77ED\u7EBF\u5C3E",n.leftTail,-56,42)),n.stage!==5&&e.forEach((f,d)=>{if(!f.tracked&&d!==t&&i.mode==="mouse")return;let[h,u]=s(f.goal),g=d?"#fbe8c6":"#77f8d6";r.save(),r.translate(h,u),r.rotate(f.roll);let x=f.closed?4:7;for(let m of[-1,1])a([[x*m,0],[(x+6)*m,0]],g,1.8),a([[0,x*m],[0,(x+6)*m]],g,1.8);r.restore()})}}function Hd(n,e,t,i){let s=X("#variants"),r=X("#practiceCards");for(let o of ir){let l=document.createElement("article");l.dataset.id=o.id;let c=document.createElement("a"),f=()=>t(o.id)+"&case="+o.key;c.href=f(),c.onclick=()=>{c.href=f()},i?.key===o.key&&c.classList.add("current"),c.innerHTML='<img alt="" src="'+e.pathname+"scenes/free-"+o.key+'.jpg?v=16"><em>'+(o.id==="coronary"?"\u51A0\u8109\u642D\u6865":"\u4E8C\u5C16\u74E3\u6210\u5F62")+" / \u81EA\u7531\u7F1D\u5408</em><strong>"+o.name+"</strong><span>"+o.note+"</span>";let d=document.createElement("button");d.append(is("CirclePlay"),"\u6F14\u793A"),d.setAttribute("aria-label","\u89C2\u770B"+o.name+"\u6F14\u793A"),d.onclick=()=>location.assign(f()+"&demo=1"),l.append(c,d),r.append(l)}let a=o=>{X("#filters").hidden=X("#cards").hidden=o!=="guided",r.hidden=o==="guided",Nn("#practiceCards article").forEach(l=>l.hidden=l.dataset.id!==o),Nn("#variants button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.id===o)),on("#libHint",o==="guided"?"\u6309\u9636\u6BB5\u4E86\u89E3\u5B8C\u6574\u6D41\u7A0B\uFF0C\u9002\u5408\u7B2C\u4E00\u6B21\u4F53\u9A8C\u3002":"\u81EA\u7531\u9009\u62E9\u8FDB\u51FA\u9488\u4F4D\u7F6E\u548C\u987A\u5E8F\uFF0C\u6309\u5B9E\u9645\u624B\u52BF\u8BA1\u7B97\u5F20\u529B\u4E0E\u8D34\u5408\u3002")};for(let[o,l]of[["coronary","\u51A0\u8109\u642D\u6865 \xB7 6"],["mitral","\u4E8C\u5C16\u74E3\u6210\u5F62 \xB7 6"],["guided","\u5168\u7A0B\u5F15\u5BFC \xB7 7"]]){let c=document.createElement("button");c.dataset.id=o,c.textContent=l,c.onclick=()=>a(o),s.append(c)}a(i?.id||"guided")}function Wd(n,e,t){let{spec:i,m:s}=n;if(!n.automation){let w=i.revision?[.49,.927]:Array.from({length:i.count},(_,S)=>(S+.5)/i.count);n.automation={plan:w,t:0,phase:0,from:t.map(_=>_.goal.slice()),retries:0}}let r=n.automation,a=(w,_,S=0,L=0)=>{let E=t[w];E.goal=_,E.wrist=S,E.depth=L,n.motion(w,_,S,L)},o=w=>{let _=t[w];_.closed=!0,n.down(w,_.goal,_.name,_.wrist,_.depth)},l=w=>{n.release(w),t[w].closed=!1},c=(w=r.phase+1)=>{r.t=0,r.phase=w,r.from=t.map(_=>_.goal.slice())},f=r.plan[n.demoIndex],d=i.both&&f>=.5?1:0;if(f==null){!n.test&&n.stage!==5&&n.examine(!0);for(let w=0;w<2;w++)a(w,qe(r.from[w],n.topic.rest[w],vt(n.test/.85)));n.test>4.8&&(n.final=!0);return}let h=i.both?f*2-d:f,u=Et(h-.011,0,d),g=Et(h+.011,1,d),x=s.point(u),m=s.point(g),p=s.point(Et(s.norm(h+(s.loop?.047:.118)),0,d)),v=St(p,-.103,.066,.11),y=[1.2,1.38,.48,1.32,1.18,2.5,1.34,.74,1.47];r.t+=e;let M=Q(r.t/y[r.phase]),T=vt(M),b=()=>{r.retries++,n.clearStitch();for(let w of t)w.closed=!1;r.retries>2&&(n.event("\u6F14\u793A\u672A\u80FD\u7A33\u5B9A\u5939\u6301\uFF0C\u8BF7\u624B\u52A8\u7EE7\u7EED",!0),n.final=!0),c(0)};if(r.phase===0){if(a(0,qe(r.from[0],p,vt(M*1.4)),-.39*T),a(1,St(qe(r.from[1],x,T),0,0,.28*Math.sin(M*Math.PI)),.36*T),M>.76&&!t[0].closed&&o(0),M===1){if(o(1),n.stage!==1)return b();c()}}else if(r.phase===1){a(0,v,-.39+.21*T);let w=qe(x,m,T);if(a(1,St(w,0,0,-.138*Math.sin(Math.PI*T)),.36+1.08*T),M===1){if(l(1),n.stage!==2)return b();c()}}else if(r.phase===2)a(1,qe(r.from[1],n.strandEnd,T),1.44*(1-T)),M===1&&(o(1),c());else if(r.phase===3){if(a(1,St(m,.85*T,.19*T,.32*T),-.42*T),a(0,qe(v,p,T),.63*T),M===1){if(l(1),l(0),n.stage!==3)return b();c()}}else if(r.phase===4){let w=n.leftTail;a(0,qe(r.from[0],w,vt(M*2)),.21*T),M>=.51&&!t[0].closed&&(o(0),o(1)),t[0].closed&&a(1,qe(r.from[1],St(w,.41,0,.04),vt((M-.51)/.49))),M===1&&(r.winding=(n.demoIndex%2?-1:1)*Zt-n.working.angle,c())}else if(r.phase===5){let w=n.leftTail,_=r.winding*T;if(a(0,w,-.22*Math.cos(_)),a(1,St(w,.41*Math.cos(_),.355*Math.sin(_),.074+.078*Math.sin(_)),.72*Math.sin(_)),M===1){if(n.stage!==4)return b();c()}}else if(r.phase===6){let w=n.leftTail;if(a(0,St(w,-.338*T,-.09*T,.068*T),-.22-.43*T),a(1,St(w,.41+.389*T,.073*T,.105*T),.47*T),M===1){let _=n.ties.length;if(l(1),l(0),n.ties.length!==_+1)return b();n.demoIndex++,r.retries=0,n.demoIndex===r.plan.length&&n.pool>.12?(n.demoIndex--,t[0].name="suction",c(8)):c()}}else r.phase===7?(a(0,St(r.from[0],-.16*T,.07*T,.28*T)),a(1,St(r.from[1],.15*T,.14*T,.17*T)),M===1&&c(0)):r.phase===8&&(a(0,qe(r.from[0],n.poolPoint,vt(M*2.8))),M>.32&&!t[0].closed&&o(0),M===1&&(l(0),t[0].name="grasp",n.demoIndex++,c()))}var{sin:Nt,cos:ln,exp:Ss,PI:Ha}=Math,Tn=[.68,2.18,3.9,5.36],An=(n,e=1)=>[.17+e*(.98*ln(n)-.16*Nt(n)),.03+e*(.79*Nt(n)+.107*ln(n)),.45+.042*Nt(3*n)],Xd=n=>vt((n-.53)/.47);function ll(n,e){return n.stitchIndex>e?.8:n.stitchIndex<e?0:n.loads.force}function mu(n){let e=n.progress("unroll"),t=1-e,i=_t(n.steps.find(g=>g.kind==="unroll").path,e),s=Tn.map((g,x)=>ll(n,x)),r=Math.hypot(...n.shift),a=.11*n.recoil+.019*n.drift+.14*(n.mainStep.kind==="pressure"?n.progress("pressure"):0),o=n.residual("gap"),l=n.incident?.site.angle??0,c=n.sewing?Tn[n.stitchIndex]:0,{contact:f,force:d,shear:h}=n.loads,u=n.sewing&&n.stitchStage===0;return(g,x)=>{let m=.029*Nt(3*g+.53)+.016*Nt(5*g-1.4)+.007*ln(12*g),p=An(g,x*(1.22+m*x*x)),v=p[0]-.17,y=p[1]-.03,M=0,T=0,b=0;for(let P=0;P<4;P++){if(!s[P])continue;let I=g-Tn[P],N=s[P]*Ss(32*(ln(I)-1)-11*(x-.94)**2)*x;M+=N,T+=N*.027*ln(35*I-4*x),b+=N*.062}let w=g-c,_=n.sewing?Ss(48*(ln(w)-1)-35*(x-.864)**2)*x:0,S=_*(.071*d-.032*f),L=_*((u?.169:.071)*d-.082*f+.048*d*ln(49*w-8*x)+.086*f*Nt(21*w)),E=Ss(-((v+.77)**2+y*y)*3.45)*Q(1-M),U=t*(.19*ln(v*11+1.6*y)+.08*Nt(7*v))+e*(.018*Nt(5*g+2*x)+.009*ln(19*g+5*x+Nt(8*g)))*x*x,C=.037*_*(d+f)*ln(42*w+7*x+Nt(9*w));return[i[0]+v*(.19+.81*e+b+S)+n.shift[0]*E-h*_*y,i[1]+y*(.63+.37*e+b+S)+n.shift[1]*E+h*_*v,i[2]+.08+o*.26*x**4*Ss(36*(ln(g-l)-1))+U+C+L+(n.sewing?n.sheet.sample(g,x):0)+.027*Nt(4*v+9*y)+a*(1-x*x)-.135*x*x-.069*M+T+.043*Nt(9*g)*x**4*(1-M)+(n.shift[2]+r*(.17+.11*Nt(25*y+7*v)))*E]}}function ws(n,e,t){let i=An(n,e),s=Tn.reduce((f,d,h)=>f+ll(t,h)*Ss(26*(ln(n-d)-1)),0),r=Ss(-9*(e-1.18)**2),a=t.sewing?Ss(50*(ln(n-Tn[t.stitchIndex])-1)-59*(e-1.345)**2):0,{contact:o,force:l,shear:c}=t.loads;return i[2]+=a*(.148*l-.072*o+.04*l*Nt(33*n)+(t.sewing?.47*t.sheet.sample(n,.98):0)),i[0]-=a*c*Nt(n)+.089*s*r*ln(n),i[1]-=.089*s*r*Nt(n)-a*c*ln(n),i[2]+=r*(.042*t.recoil-.045*s+.016*t.drift*Nt(n*3)),i}function qd(n,e){let t=Tn[e],i=mu(n)(t,.855),s=ws(t,1.39,n);s[2]+=.124;let r=[];for(let a=0;a<=6;a++){let o=a/6,l=qe(i,s,o);l[0]-=.055*Nt(Ha*o)*Nt(t),l[1]+=.055*Nt(Ha*o)*ln(t),l[2]+=.052-.181*Nt(Ha*o),r.push(l)}for(let a=1;a<=6;a++){let o=a/6;r.push([s[0]+.68*o*ln(t)-.27*o*o*Nt(t),s[1]+.68*o*Nt(t)+.27*o*o*ln(t),s[2]+.052+.62*o])}return r}var Ui=class{constructor(e=24){this.n=e}solve(e,t,i,s,r=!1){let a=this.n;(!this.p||r||at(e,this.p[0])>.45||at(t,this.p[a])>.55)&&(this.p=Array.from({length:a+1},(d,h)=>{let u=h/a,g=qe(e,t,u);return g[1]-=.56*i*Nt(Ha*u),g[2]+=.46*i*Nt(Ha*u),g}),this.old=this.p.map(d=>d.slice()));let{p:o,old:l}=this,c=(at(e,t)+i)/a,f=Math.max(1,Math.ceil(s*90));for(let d=0;d<f;d++){let h=s/f;for(let u=1;u<a;u++)for(let g=0;g<3;g++){let x=o[u][g];o[u][g]+=(x-l[u][g])*Ss(-7*h)+(g===1?-5.7:g===2?-1.6:0)*h*h,l[u][g]=x}o[0]=e.slice(),o[a]=t.slice();for(let u=0;u<14;u++)for(let g=0;g<a;g++){let x=u%2?a-1-g:g,m=o[x],p=o[x+1],v=Math.hypot(m[0]-p[0],m[1]-p[1],m[2]-p[2])||1e-7,y=(1-c/v)*(x===0||x===a-1?1:.5);for(let M=0;M<3;M++){let T=(p[M]-m[M])*y;x>0&&(m[M]+=T),x+1<a&&(p[M]-=T)}if(x>0){let M=.76-.23*Q(Math.hypot(m[0]-.17,m[1]-.03)-.76);m[2]=Math.max(m[2],Math.min(M,e[2]+x*c*.65,t[2]+(a-x)*c*.65))}}}return o}};var{sin:sr,cos:Jd,PI:Wa,hypot:Kd}=Math,Yd=n=>n.slice(0,2),$d=[3.75,3.95,2.65];function ss(n){let e=An(Tn[n],1.125);return e[2]=1.11,e}function Zd(n,e){let[t,i,s]=ss(n),r=e*2*Wa;return[t+.41*Jd(r),i+.36*sr(r),s+.092*sr(r-.8)+.12*e]}function rr(n,e){let[t,i,s]=ss(n);return[t-.235-.65*e,i-.04-.1*e,s-.07+.08*e]}function jd(n){let e=n.stitchIndex;if(n.stitchStage===0)return qd(n,e);if(n.stitchStage===1)return Array.from({length:41},(r,a)=>Zd(e,a/40));let[t,i,s]=ss(e);return[Zd(e,1),[t+.76,i+.05,s+.12],[t+1.11,i+.12,s+.16]]}function Qd(n,e){let t=n.path.map(Yd),i=Yd(e),s=t.length-1;if(n.stitchStage===1){let[r,a]=ss(n.stitchIndex),o=Math.atan2((i[1]-a)/.36,(i[0]-r)/.41),l=o-(n.orbitAngle??n.fraction*2*Wa);n.orbitAngle=o;let c=Math.atan2(sr(l),Jd(l));if(c<=0||c>.86)return;let f=Math.max(0,Math.floor(n.fraction*s)-2),d=Math.min(s,Math.ceil(n.fraction*s)+6),h=pi(i,t.slice(f,d+1)),u=(f+h.t*(d-f))/s;h.distance<.182&&u-n.fraction<.14&&(n.fraction=Math.max(n.fraction,u)),n.fraction>.94&&at(i,t[s])<.103&&(n.fraction=1)}else{let r=pi(i,t),a=n.stitchStage===2;if(r.distance<(a?.24:.265)&&r.t-n.fraction<.42){let o=Math.max(n.fraction,r.t);o>.78&&at(i,t[s])<.103&&(o=1),a&&!n.assisted&&(o=Math.min(o,n.leftPull)),n.fraction=o}}}var Xa=class{force=0;velocity=0;contact=0;shear=0;pullX=0;pullY=0;lift=0;step(e,t,i,s){let r=e.fraction,a=e.stitchStage,o=e.sewing&&(e.held||e.playing),l=a===0?.53*vt((r-.48)/.52):a===1?.21+.1*sr(Wa*r):.24+.76*vt(r),c=ss(e.stitchIndex),f=s?.pos||e.target,h=a===2&&o&&!e.needsLeft?Q((at(i,f)-.73)/1.14):0,u=a===0?Q((at(f,c)-.51)/.75):h,g=o&&!e.needsLeft?Q(.73*l+.27*u):0,x=f[0]-c[0],m=f[1]-c[1],p=g/Math.max(.35,Kd(x,m)),v=s?.roll||0,y=1-Math.exp(-18*t);this.pullX+=(x*p-this.pullX)*y,this.pullY+=(m*p-this.pullY)*y,this.lift+=(g*Q((f[2]-.73)*1.6)-this.lift)*y;let M=o&&a===0?sr(Wa*Q(r*1.88)):0,T=Math.ceil(t*150);for(let b=0;b<T;b++){let w=t/T;this.velocity+=w*(350*(g-this.force)-25*this.velocity),this.force=Q(this.force+w*this.velocity,0,1.08),this.contact+=(M-this.contact)*(1-Math.exp(-26*w));let _=o?(a===1?sr(r*Wa*2)*.065:0)+.054*sr(v)*(M+g):0;this.shear+=(_-this.shear)*(1-Math.exp(-15*w))}}};function ep(n,e,t){let s=_t(n,e),r=_t(n,Math.min(1,e+.0125)),a=r[0]-s[0],o=r[1]-s[1],l=Kd(a,o);return l<1e-6?null:_t(n,e+Math.min(.05,t*.0125/l))}var gu=[{left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",close:"Space",ccw:"KeyQ",cw:"KeyE",in:"KeyZ",out:"KeyX"},{left:"ArrowLeft",right:"ArrowRight",up:"ArrowUp",down:"ArrowDown",close:"Enter",ccw:"KeyJ",cw:"KeyL",in:"KeyU",out:"KeyI"}];function tp({scope:n,c:e,arms:t,opts:i,setGoal:s,press:r,release:a,takeOver:o}){let l=new Set,c=g=>i.mode==="keyboard"||i.mode==="hybrid"&&g===0,f=new Map(gu.flatMap((g,x)=>Object.values(g).map(m=>[m,x]))),d=(g,x)=>{let m=f.get(g);return m===void 0||!c(m)?!1:(x&&i.demo&&o(),x?l.add(g):l.delete(g),gu[m].close===g&&(x?r(m):a(m)),!0)},h=(g,x)=>Number(l.has(g))-Number(l.has(x));function u(g,x){if(l.size)for(let[m,p]of gu.entries()){if(!c(m))continue;let v=t[m],y=!l.has("ShiftLeft")&&!l.has("ShiftRight"),M=h(p.right,p.left),T=h(p.up,p.down),b=h(p.out,p.in),w=h(p.cw,p.ccw),_=y?1:.37;if(w&&(v.wrist=Q((v.wrist||0)+w*g*2.5*_,-2.8,2.8)),!M&&!T&&!b)continue;let S=Math.min(g,.045)*_,L=Math.hypot(M,T)||1;if(!m&&e.sewing&&e.stitchStage===2&&e.traction&&i.guide){let q=(e.supportPoint[0]-v.goal[0])/.65;s(0,rr(e.stitchIndex,Q(q-M*S*2.5)),!0);continue}let U=!e.free&&x===m&&e.held&&!e.step.hold&&i.guide&&at(v.goal,e.target)<.42&&e.path;if(U&&U.length>1&&!b&&(M||T)){let q=_t(U,Math.min(1,e.fraction+.0125)),[G,W]=n.screen(e.target),[Y,te]=n.screen(q),oe=Math.hypot(Y-G,te-W);if(((Y-G)*M+(W-te)*T)/(oe*L)>.45){let Ee=ep(U,e.fraction,S*(e.sewing?1.41:1.84));Ee&&s(m,Ee,!0)}continue}let[C,P]=n.screen(v.goal),I=n.rect(),N=I.height*.52*S/L;v.depth=Q(v.depth+b*1.4*S,-.67,.93);let B=(e.free?e.target[2]:e.canSupport&&!m?e.supportPoint[2]:m===e.step.side?e.target[2]:1.1)+v.depth;s(m,n.world(Q(C+M*N,13,I.width-13),Q(P-T*N,13,I.height-13),B),!0)}}return{tick:u,owns:c,key:d,clear(){l.clear()},modifier(g,x){x?l.add(g):l.delete(g)}}}var{sin:cl,cos:qa,exp:fl,PI:tg,floor:xu}=Math,Jt=96,Ts=12,ul=Jt*(Ts+1),hl=tg*2,dl=class{h=new Float32Array(ul);speed=new Float32Array(ul);push=new Float32Array(ul);pin=new Float32Array(Jt);constructor(e){this.sites=e,this.basis=e.map(t=>Array.from({length:Jt},(i,s)=>{let r=s*hl/Jt-t;return[fl(38*(qa(r)-1)),cl(r),qa(19*r)]}))}step(e,t,i,s,r){if(!s)return;let{h:a,speed:o,push:l,pin:c,basis:f}=this;for(let u=0;u<Jt;u++){let[g,x,m]=f[e][u],p=u*hl/Jt,v=0;for(let _=0;_<e;_++)v+=f[_][u][0];c[u]=Q(v);let y=t.pullX*qa(p)+t.pullY*cl(p),M=t.pullY*qa(p)-t.pullX*cl(p),T=t.force,b=(r===0?.22:.1)*y+.088*t.lift,w=.055*T*m+M*x*.42;for(let _=1;_<=Ts;_++){let S=_/Ts,L=1.18*S*qa(p),E=.98*S*cl(p),U=fl(-9*((L+.77)**2+E*E)),C=g*fl(-20*(S-.9)**2)*(b+T*.062+w),P=g*t.contact*fl(-80*(S-.84)**2);l[u+_*Jt]=C-.124*P+U*(.31*i[2]-.24*i[0])-.056*c[u]*S**5}}let d=Math.ceil(s*135),h=s/d;for(let u=0;u<d;u++){for(let g=1;g<=Ts;g++)for(let x=0;x<Jt;x++){let m=x+g*Jt,p=a[m],v=a[x===0?m+Jt-1:m-1]+a[x===Jt-1?m-Jt+1:m+1]-2*p,y=a[m-Jt]+(g===Ts?p:a[m+Jt])-2*p,M=g>=Ts-2?c[x]:0,T=525*v+342*y+191*(l[m]-p)-550*M*p;o[m]+=(T-18.5*o[m])*h}for(let g=Jt;g<ul;g++)a[g]=Q(a[g]+o[g]*h,-.18,.21)}}sample(e,t){let i=Jt*(e/hl-xu(e/hl)),s=Q(t)*Ts,r=xu(i),a=Math.min(Ts-1,xu(s)),o=a*Jt+r,l=r===Jt-1?o-Jt+1:o+1,c=i-r,f=s-a,{h:d}=this;return(d[o]*(1-c)+d[l]*c)*(1-f)+(d[o+Jt]*(1-c)+d[l+Jt]*c)*f}};var{sin:Gt,cos:Ni,PI:qn,exp:As,sqrt:ng}=Math;var gi=n=>-.1+.14*Gt(4.7*n)+.036*Gt(14*n)+.013*Gt(32*n);function ar(n,e){let t=Gt(qn*n)**.54*(1.16+.92*n),i=.96-1.57*n+.09*Gt(qn*n),s=-2.34+4.04*n,r=1+.042*Ni(3*e-3*n)+.027*Gt(6*e+4*n)+.011*Ni(15*e+8*n),a=.086*As(-(Gt((e-gi(n))*.5)**2)*178),o=t*(r-a);return[i+o*Gt(e),s+.28*o*Gt(e),-.14+.76*o*Ni(e)]}function mi(n){let e=ar(n,gi(n));return e[2]+=.112,e}var pl=mi(.545),vu=[pl[0]-.47,pl[1],pl[2]+.11],np=[[-1.3,-.35,.95],[-.78,-.32,.98],[-.3,-.16,.97],[.16,.04,.76]];function On(n,e,t,i){let{opening:s,correction:r,tractionAmount:a,shift:o,drift:l=0}=i,c=2*n-1,f=ng(Math.max(0,1-c*c)),d=As(-c*c*10),h=t<0?.088*Ni(3*qn*c)*f:0,u=t>0?1.04*f-.04:-1.24*f-.04+h,g=(1-r)*d*(1-s),m=-.018-.23*f+.119*Gt(4*c)+.034*Gt(11*c+.4)+t*(.65*s+.16*g)*f+(t<0?h*.91*s:0)-.022*t*f*(1-s),p=(t<0?As(-((c+.15)**2)*12):0)*e*e,v=f*l*(.15*t*Gt(qn*e)+.067*Ni(7*c+t)*e),y=.075*p*Math.hypot(...o)*Ni(30*c+4*e);return[1.73*c+.083*f*Gt(qn*e)*Gt(3*c)+p*o[0],u+(m-u)*e+p*(a*.454+o[1]),.54+v+y+.15*Ni(qn*c)*f+.09*Gt(qn*e)*f+e*f*(.24-.93*s)+.041*Gt(16*c+3*e+Gt(6*c))*f*(.25+e)+(t<0?.48*g*e*e:0)+p*(a*.307+o[2])]}var _u=mi(.43),Es=(n,e=1)=>[_u[0]+.162*e*Ni(n),_u[1]+.236*e*Gt(n),_u[2]+.137+.047*Gt(n)],gl=[[-.62,2.27,.36],[-.91,1.73,.88],[-.84,1.14,1.32],[-.64,.36,1.39],[-.33,-.5,1.4],Es(Math.PI,.28)],xl=n=>[1.75*Ni(n),1.15*Gt(n)-.04-.1*Gt(n)**2,.69-.095*Ni(2*n)+.048*Gt(3*n)];function yu(n){return n==="coronary"?[ct(0,"apex","probe",1,"\u8DDF\u968F\u5FC3\u5C16","\u53F3\u4FA7\u63A2\u9488\u70B9\u9009\u5FC3\u5C16\uFF0C\u89C2\u5BDF\u5B83\u968F\u5FC3\u640F\u79FB\u52A8\u3002",[ar(.055,.18)],2.1),ct(0,"lad","probe",1,"\u8FA8\u8BA4\u524D\u964D\u652F","\u627E\u5230\u524D\u5BA4\u95F4\u6C9F\u5185\u7684\u7EA2\u8272\u8840\u7BA1\uFF0C\u70B9\u9009\u5149\u5708\u3002",[mi(.71)],2.25),ri(0,"plaque","\u6BD4\u8F83\u72ED\u7A84\u4E0B\u6E38\u8840\u6D41",mi(.49),"\u5BF9\u7167\u9EC4\u8272\u72ED\u7A84\u533A\u4E0E\u8FDC\u7AEF\u793A\u610F\u6D41\u901F\u3002"),ct(1,"fix","stabilizer",0,"\u653E\u7F6E\u7A33\u5B9A\u5668","\u5DE6\u624B\u5728\u6807\u8BB0\u5904\u6309\u4F4F\uFF0C\u89C2\u5BDF\u5C40\u90E8\u640F\u52A8\u51CF\u5F31\u3002",[vu],2.8,.68),ct(2,"trace","probe",1,"\u6CBF\u524D\u964D\u652F\u79FB\u52A8","\u53F3\u624B\u6309\u4F4F\u5E76\u6CBF\u8840\u7BA1\u62D6\u52A8\u3002\u5DE6\u624B\u53EF\u5FAE\u8C03\u652F\u6491\u4F4D\u7F6E\u3002",Array.from({length:12},(e,t)=>mi(.72-t*.036)),4.4),ct(2,"graft","grasp",1,"\u5F15\u5165\u6865\u8840\u7BA1","\u8FD1\u7AEF\u5DF2\u9884\u7F6E\u3002\u6CBF\u5FC3\u8868\u5C06\u6E38\u79BB\u7AEF\u62D6\u81F3\u72ED\u7A84\u4E0B\u6E38\u3002",gl.slice(2),4.3),...["\u8DDF\u7AEF","\u4FA7\u7F18","\u8DBE\u7AEF","\u5BF9\u4FA7\u7F18"].map((e,t)=>ct(2,"pass"+t,"needle",1,"\u543B\u5408 \xB7 "+e,"\u6CBF\u6865\u8840\u7BA1\u4E0E\u51A0\u8109\u4EA4\u754C\u7684\u5F27\u7EBF\u8FDB\u9488\uFF0C\u5411\u5916\u62BD\u7EBF\u3002",di(i=>Es(t*qn/2-.67+1.34*i,.72+.62*i)),3.32)),Ms(2,"bind","needle","\u6536\u62E2\u543B\u5408\u53E3",Es(.5),"\u7275\u62C9\u5F20\u529B"),ct(3,"free","stabilizer",0,"\u79FB\u5F00\u7A33\u5B9A\u5668","\u5DE6\u624B\u4ECE\u5149\u5708\u5411\u5DE6\u62D6\u52A8\uFF0C\u89C2\u5BDF\u5FC3\u8868\u6062\u590D\u640F\u52A8\u3002",[vu,[-1.1,.17,1.5],[-1.89,.41,1.78]],2.85),ri(3,"perfusion","\u68C0\u67E5\u543B\u5408\u53E3",Es(.34),"\u89C2\u5BDF\u6865\u8840\u7BA1\u5145\u76C8\uFF0C\u68C0\u67E5\u6709\u65E0\u6E17\u6F0F\u3002",!0),ct(3,"runoff","probe",1,"\u590D\u67E5\u8FDC\u7AEF\u704C\u6CE8","\u6CBF\u4E0B\u6E38\u62D6\u52A8\uFF0C\u89C2\u5BDF\u6062\u590D\u640F\u52A8\u540E\u7684\u6D41\u5411\u3002",di(e=>mi(.4-.24*e)))]:n==="mitral"?[ct(0,"anterior","probe",1,"\u8FA8\u8BA4\u524D\u53F6 A2","\u4ECE\u5DE6\u623F\u4FA7\u89C2\u5BDF\u74E3\u53F6\u5F00\u5408\uFF0C\u70B9\u9009\u524D\u53F6\u4E2D\u6BB5\u3002",[[0,.7,.62]],2.8),ct(0,"prolapse","probe",1,"\u89C2\u5BDF\u540E\u53F6 P2","\u70B9\u9009\u540E\u53F6\u4E2D\u6BB5\uFF0C\u89C2\u5BDF\u6536\u7F29\u65F6\u7684\u9686\u8D77\u3002",[[0,-.71,.71]],2.6),ct(0,"scan","probe",1,"\u626B\u63CF\u540E\u53F6\u6247\u533A","\u4ECE\u4E00\u4FA7\u4EA4\u754C\u62D6\u81F3\u53E6\u4E00\u4FA7\uFF0C\u6BD4\u8F83 P1\u3001P2 \u548C P3 \u7684\u6D3B\u52A8\u3002",di(e=>[2.7*e-1.35,-.59-.18*Gt(e*qn),.74])),ct(1,"liftP2","grasp",0,"\u63D0\u8D77\u540E\u53F6\u8FB9\u7F18","\u6A21\u578B\u6682\u65F6\u505C\u640F\u3002\u5DE6\u624B\u6CBF\u6807\u8BB0\u5411\u4E0A\u7275\u5F15\u3002",[[-.27,-.72,.75],[-.27,-.46,.95],[-.28,-.22,1.11]],3.2),...[.47,.55].map((e,t)=>Ms(1,"chord"+t,"needle","\u8C03\u8282\u4EBA\u5DE5\u8171\u7D22 \xB7 "+(t+1)+"/2",[0,0,0],"\u8171\u7D22\u5F20\u529B",t?.58:.72)),ct(1,"ring","grasp",0,"\u653E\u7F6E\u6210\u5F62\u73AF","\u5DE6\u4FA7\u6CBF\u5F15\u5BFC\u7EBF\u5C06\u6210\u5F62\u73AF\u964D\u81F3\u74E3\u73AF\u5E73\u9762\u3002",[[-1.34,1.17,1.38],[-.66,.59,1.12],[0,0,.78]],3.27),...[0,1,2].map(e=>ct(1,"cinch"+e,"needle",1,"\u56FA\u5B9A\u6210\u5F62\u73AF \xB7 "+(e+1)+"/3","\u6CBF\u73AF\u6BB5\u7275\u5F15\u7F1D\u7EBF\uFF0C\u5B8C\u6210\u5206\u533A\u56FA\u5B9A\u3002",di(t=>xl(qn*(e+t)*2/3)),3.48)),ct(2,"review","probe",1,"\u590D\u770B\u74E3\u53F6\u5BF9\u5408","\u5FC3\u640F\u6062\u590D\u3002\u6309\u4F4F\u524D\u53F6\u6807\u8BB0\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F\u3002",[[0,.6,.7]],3.5,.95),ri(2,"leak","\u590D\u6D4B\u6536\u7F29\u671F\u53CD\u6D41",[0,-.21,1],"\u89C2\u5BDF\u74E3\u7F18\u4E4B\u95F4\u662F\u5426\u51FA\u73B0\u9006\u5411\u5C04\u6D41\u3002",!0),ct(2,"final","probe",1,"\u68C0\u67E5\u74E3\u53F6\u6D3B\u52A8","\u6CBF\u5BF9\u5408\u7EBF\u62D6\u52A8\uFF0C\u6BD4\u8F83\u5DE6\u53F3\u4E24\u4FA7\u3002",[[-1.03,-.18,.88],[0,-.23,.97],[1.08,-.14,.78]],3.26)]:n!=="septum"?Md(n):[ct(0,"rim","probe",1,"\u8FA8\u8BA4\u7F3A\u635F\u8FB9\u7F18","\u4ECE\u53F3\u623F\u4FA7\u89C2\u5BDF\uFF0C\u70B9\u9009\u7F3A\u635F\u7684\u4E0A\u7F18\u3002",[An(1.66)],2.15),...[0,1].map(e=>ct(0,"boundary"+e,"probe",1,"\u6D4B\u7ED8\u7F3A\u635F \xB7 "+(e?"\u4E0B\u7F18":"\u4E0A\u7F18"),"\u6CBF\u7F3A\u635F\u8FB9\u7F18\u62D6\u52A8\uFF0C\u6838\u5BF9\u53EF\u8986\u76D6\u7684\u8303\u56F4\u3002",di(t=>An((t+e)*qn,1.1)),3.6)),ct(1,"unroll","grasp",0,"\u5411\u53F3\u5C55\u5F00\u8865\u7247","\u5DE6\u624B\u4ECE\u6298\u53E0\u8FB9\u7F18\u5411\u53F3\u62D6\u52A8\uFF0C\u8986\u76D6\u4E2D\u592E\u7F3A\u635F\u3002",np,3.8),...Tn.map((e,t)=>ct(2,"stitch"+t,"needle",1,"\u56FA\u5B9A\u8865\u7247 \xB7 "+(t+1)+"/4","\u5DE6\u624B\u7275\u5F15\u8865\u7247\uFF0C\u53F3\u624B\u634F\u5408\u6216\u6309\u4F4F\u9F20\u6807\uFF0C\u6CBF\u5F27\u7EBF\u5411\u5916\u62D6\u81F3\u7BAD\u5934\u3002",Array.from({length:13},(i,s)=>An(e,.995+s*.08)),3.75)),Ms(3,"pressure","probe","\u8865\u7247\u8D1F\u8377\u6D4B\u8BD5",An(1.37,1.18),"\u6A21\u62DF\u8D1F\u8377",.65),ri(3,"shunt","\u68C0\u67E5\u6B8B\u4F59\u5206\u6D41",An(.5,1.12),"\u68C0\u67E5\u56FA\u5B9A\u70B9\u4E4B\u95F4\u7684\u6D41\u52A8\u4FE1\u53F7\u3002",!0),ct(3,"margin","probe",1,"\u590D\u67E5\u8865\u7247\u4E0B\u7F18","\u6CBF\u8865\u7247\u8FB9\u7F18\u68C0\u67E5\u8D34\u5408\u60C5\u51B5\u3002",di(e=>An(qn+e*qn,1.23)))]}var ml=class extends bs{constructor(e){super(),this.id=e,this.topic=Hr[e],this.steps=yu(e),this.firstStitch=this.steps.findIndex(t=>t.kind==="stitch0"),this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(e=0){super.reset(),this.id&&(this.start=e,this.index=this.steps.findIndex(t=>t.phase===e),this.stitchStage=0,this.leftPull=0,this.playing=!1,this.loads=new Xa,this.id==="septum"&&(this.sheet=new dl(Tn)),this.cycle=.54,this.compare=!1,this.beat=0,this.late=0,this.flow=0,this.transport=0,this.eddy=0,this.drift=0,this.recoil=0,this.velocity=0,this.shift=[0,0,0],this.stable=this.progress("fix"),this.opening=this.id==="mitral"&&e===1?.42:1)}get done(){return this.index>=this.steps.length}get step(){return this.interruption||this.mainStep}get mainStep(){return this.steps[Math.min(this.index,this.steps.length-1)]}progress(e){let t=this.steps.findIndex(s=>s.kind===e);if(t<0||t>this.index)return 0;if(t<this.index)return 1;let i=this.incident?.saved??this.fraction;return this.mainStep.tune?Q(i/this.mainStep.center):e.startsWith("stitch")?[.5*i,.5+.3*i,.8+.2*i][this.stitchStage]:i}get anchor(){return pl.map((e,t)=>e+this.shift[t])}get stopped(){return this.id==="mitral"&&this.step.phase===1||this.id==="aortic"&&[1,2].includes(this.step.phase)}get correction(){return this.compare&&this.step.kind==="review"?0:(.36*this.progress("chord0")+.36*this.progress("chord1")+.28*this.progress("cinch2"))*(1-.69*this.residual("valve"))}residual(e){return this.incident?.key===e?this.incident.source:0}get graft(){return this.progress("bind")*(1-.73*this.residual("seam"))}get lumen(){return .27+.23*this.progress("expand")+.5*this.progress("deploy")-.23*this.residual("mesh")-.12*this.residual("mural")}isolation(e){let t=e===this.incident?.site.side?.18*this.residual("wave"):0;return[0,1,2,3].reduce((i,s)=>i+this.progress(Fa(e,s)),0)/4-t}get tractionAmount(){return this.stopped?this.progress("liftP2")*(1-this.correction):0}get canSupport(){return!this.incident&&!this.done&&(this.id==="coronary"&&this.step.phase===2||this.step.kind.startsWith("chord")||this.step.kind.startsWith("stitch"))}get stitchIndex(){return this.index-this.firstStitch}get sewing(){return this.step.kind.startsWith("stitch")&&!this.done}get supportTool(){return this.topic.left}get supportPoint(){return this.id==="coronary"?vu:this.id==="mitral"?On(.414,.94,-1,this).map((t,i)=>t-this.shift[i]*.64):this.sewing&&this.stitchStage?rr(this.stitchIndex,0):[-.6,-.02,.8]}tension(e,t,i){this.sewing&&this.stitchStage?(at(e,this.supportPoint)>1.25&&(this.traction=!1),this.leftPull=this.traction?Q((this.supportPoint[0]-e[0])/.54):0,this.shift=this.shift.map(s=>s*As(-t*15))):super.tension(e,t),this.sewing&&(this.loads.step(this,t,e,i),this.sheet.step(this.stitchIndex,this.loads,this.shift,t,this.stitchStage))}get paired(){return this.challenge&&this.canSupport&&(this.step.kind.startsWith("pass")||this.step.kind.startsWith("chord")||this.step.kind==="bind"||this.sewing)}get needsLeft(){return(this.sewing&&this.stitchStage>0||this.paired)&&!this.assisted&&!this.traction}nextStage(){return this.traction=!1,this.leftPull=0,this.held=!1,this.fraction=0,this.stitchStage++,this.stitchStage===3?(this.stitchStage=0,this.loads=new Xa,this.advance(this.playing)):{transition:!0}}stepTime(e){this.sewing&&this.stitchStage===2&&!this.playing&&(!this.held||this.needsLeft)&&(this.fraction*=As(-e*4.2),this.fraction<.01&&(this.fraction=0)),this.stopped||(this.cycle=(this.cycle+this.bpm*e*this.speed/60)%1),this.beat=this.stopped?0:Xr(this.cycle),this.late=this.stopped?0:Xr(this.cycle-.047),this.drift=this.beat-this.late,this.flow=Dd(this)*(1-.58*this.residual("bleed")),this.transport+=e*this.speed*(this.bpm/72)*this.flow,this.stopped||(this.eddy+=e*this.speed*(.13+Math.abs(this.flow)));let t=Math.ceil(e*120);for(let i=0;i<t;i++)this.velocity+=(470*(this.beat-this.recoil)-36*this.velocity)*e/t,this.recoil+=this.velocity*e/t;this.opening+=((this.stopped?.42:1-vt(this.beat*1.62))-this.opening)*(1-As(-e*46)),this.stable=this.progress("fix")*(1-this.progress("free"))}pose(e){return Pd(e,this.beat,this.anchor,this.stable,this.late)}get path(){let{kind:e,path:t}=this.step;if(this.id==="coronary"&&!this.incident&&!["fix","free"].includes(e))return t.map(i=>this.pose(i));if(e==="anterior"||e==="review")return[On(.5,.31,1,this)];if(e==="prolapse")return[On(.5,.63,-1,this)];if(e==="liftP2"){let i=On(.414,.94,-1,{opening:.42,correction:0,tractionAmount:0,shift:[0,0,0]}),s=On(.414,.94,-1,{opening:.42,correction:0,tractionAmount:1,shift:[0,0,0]});return[i,[i[0],(i[1]+s[1])*.5,(i[2]+s[2])*.5],s]}return e==="rim"?[ws(1.66,1.03,this)]:this.sewing?jd(this):e.startsWith("chord")?[On(e==="chord0"?.47:.55,.9,-1,this)]:t}get target(){let e=this.path;return e.length===1?e[0]:_t(e,this.fraction)}press(e,t,i,s=!1){if(this.done||this.held)return{};this.started=!0;let r=at(e,this.target);return!this.incident&&i==="needle"&&r<.69&&e[2]<this.target[2]-.265?ai(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):this.needsLeft?{message:this.sewing&&this.stitchStage?"\u5148\u7528\u5DE6\u94B3\u5939\u4F4F L \u5904\u7684\u77ED\u7EBF\u5C3E\uFF0C\u518D\u5408\u62E2\u53F3\u94B3":"\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\uFF0C\u518D\u64CD\u4F5C\u53F3\u624B"}:t!==this.step.side||i!==this.step.tool?this.fail("\u8BF7\u5207\u6362\u5230\u63A8\u8350\u5668\u68B0\uFF0C\u6309 F \u53EF\u5BF9\u51C6\u76EE\u6807"):at(e,this.target)>(s?.39:.3)?this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u5149\u5708\u5185"):this.step.path.length===1&&!this.step.hold?this.advance():(this.orbitAngle=void 0,this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};if(this.needsLeft)return this.step.tune&&(this.fraction*=As(-t*3)),{};if(this.sewing)return!this.stitchStage&&e[2]<this.target[2]-.49&&at(e,this.target)<.86?ai(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):(Qd(this,e),this.fraction>=.995?this.nextStage():{});if(this.step.hold){if(at(e,this.target)<.48&&(this.fraction=Q(this.fraction+t/this.step.hold)),this.step.tune)return this.fraction>=1?this.up():{}}else{let i=this.path,s=pi(e,i);if(this.step.kind==="wire"){let r=pi(e.slice(0,2),i.map(o=>o.slice(0,2))),a=.64-.31*As(-(((r.t-.52)/.21)**2));if(r.t>0&&r.t<1&&r.distance>a&&r.distance<a+.4)return ai(this,"\u5BFC\u4E1D\u504F\u51FA\u7BA1\u8154",e,!0)}if(this.step.kind.startsWith("line")&&s.distance>.24)return s.distance>.43?(this.fit=Math.min(this.fit,.32),this.held=!1,{...this.fail("\u5BFC\u7BA1\u79BB\u5F00\u8868\u9762\uFF0C\u677E\u5F00\u540E\u4ECE\u65AD\u70B9\u91CD\u65B0\u8D34\u9760"),detached:!0}):{};s.distance<.51&&s.t-this.fraction<(i.length>9?.22:.54)&&(this.fraction=Math.max(this.fraction,s.t)),this.fraction>(i.length>9?.88:.62)&&at(e,i.at(-1))<.13&&(this.fraction=1)}return this.fraction>=.995?this.advance():{}}get tags(){return this.searching?[]:this.incident?[[this.incident.name,this.incident.p,-86,-64]]:this.id==="aortic"?[["\u4E3B\u52A8\u8109\u6839\u90E8",[-1.55,.58,.57],-68,-54],[this.progress("seat")?"\u751F\u7269\u74E3":"\u74E3\u73AF",[1.26,-.41,.78],69,38]]:this.id==="pci"?[["\u8FD1\u7AEF",pn(.19),-63,-52],[this.progress("deploy")?"\u652F\u67B6":"\u6591\u5757",[.25,.39,.56],62,-55],["\u8FDC\u7AEF",pn(.82),49,48]]:this.id==="pvi"?[-1,1].flatMap(e=>[1,-1].map(t=>[(e<0?"\u5DE6":"\u53F3")+(t>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109",[1.05*e,.65*t,.44],e*85,-t*36])):this.id==="coronary"?[["\u5DE6\u524D\u964D\u652F",this.pose(mi(.57)),123,35],["\u5FC3\u5C16",this.pose(ar(.057,.12)),94,4],["\u4E3B\u52A8\u8109",this.pose([-.33,1.99,.08]),-103,-20],["\u53F3\u5FC3\u5BA4",this.pose(ar(.59,-.7)),-93,54]]:this.id==="mitral"?[["\u524D\u53F6 A2",On(.5,.32,1,this),98,-49],["\u540E\u53F6 P2",On(.5,.42,-1,this),-95,44],["\u74E3\u73AF",[1.68,.34,.48],82,-36]]:this.sewing?[]:[["\u623F\u95F4\u9694",[-1.5,1,.38],-84,-40],["\u7F3A\u635F\u8FB9\u7F18",An(.8,1.17),85,-54],[this.progress("unroll")>=1?"\u8865\u7247":"\u6298\u53E0\u8865\u7247",this.progress("unroll")>=1?[.02,-.44,.69]:_t(np,this.progress("unroll")),-84,57]]}};var Ap=0,ih=1,Ep=2;var Ro=1,Cp=2,ga=3,us=0,Ln=1,mn=2,qi=0,dr=1,sh=2,rh=3,ah=4,Rp=5;var Us=100,Pp=101,Ip=102,Lp=103,Dp=104,Fp=200,Up=201,Np=202,Op=203,Hl=204,Wl=205,Bp=206,kp=207,zp=208,Vp=209,Gp=210,Hp=211,Wp=212,Xp=213,qp=214,Xl=0,ql=1,Yl=2,pr=3,Zl=4,Jl=5,Kl=6,$l=7,oh=0,Yp=1,Zp=2,Si=0,lh=1,ch=2,fh=3,uh=4,hh=5,dh=6,ph=7;var mh=300,Vs=301,Tr=302,Ac=303,Ec=304,Po=306,mr=1e3,ki=1001,jl=1002,fn=1003,Jp=1004;var Io=1005;var nn=1006,Cc=1007;var Yi=1008;var jn=1009,gh=1010,xh=1011,xa=1012,Rc=1013,Qn=1014,li=1015,Zi=1016,Pc=1017,Ic=1018,_a=1020,_h=35902,vh=35899,yh=1021,Mh=1022,zn=1023,zi=1026,Gs=1027,Lc=1028,Dc=1029,Ar=1030,Fc=1031;var Uc=1033,Lo=33776,Do=33777,Fo=33778,Uo=33779,Nc=35840,Oc=35841,Bc=35842,kc=35843,zc=36196,Vc=37492,Gc=37496,Hc=37488,Wc=37489,Xc=37490,qc=37491,Yc=37808,Zc=37809,Jc=37810,Kc=37811,$c=37812,jc=37813,Qc=37814,ef=37815,tf=37816,nf=37817,sf=37818,rf=37819,af=37820,of=37821,lf=36492,cf=36494,ff=36495,uf=36283,hf=36284,df=36285,pf=36286;var io=2300,Ql=2301,Gl=2302,Yu=2303,Zu=2400,Ju=2401,Ku=2402;var Kp=3200;var $p=0,jp=1,ps="",Jn="srgb",gr="srgb-linear",so="linear",yt="srgb";var ur=7680;var $u=519,Qp=512,em=513,tm=514,mf=515,nm=516,im=517,gf=518,sm=519,ju=35044;var bh="300 es",yi=2e3,ro=2001;function ig(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rm(){let n=ao("canvas");return n.style.display="block",n}var ip={},fa=null;function Sh(...n){let e="THREE."+n.shift();fa?fa("log",e,...n):console.log(e,...n)}function am(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=am(n);let e="THREE."+n.shift();if(fa)fa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=am(n);let e="THREE."+n.shift();if(fa)fa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function oo(...n){let e=n.join(" ");e in ip||(ip[e]=!0,$e(...n))}function om(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var lm={[Xl]:ql,[Yl]:Kl,[Zl]:$l,[pr]:Jl,[ql]:Xl,[Kl]:Yl,[$l]:Zl,[Jl]:pr},hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mu=Math.PI/180,ec=180/Math.PI;function va(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function rg(n,e){return(n%e+e)%e}function bu(n,e,t){return(1-t)*n+t*e}function Ya(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Te=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],h=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==u||f!==g){let m=l*h+c*u+f*g+d*x;m<0&&(h=-h,u=-u,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,o=Math.sin(o*v)/y,l=l*p+h*o,c=c*p+u*o,f=f*p+g*o,d=d*p+x*o}else{l=l*p+h*o,c=c*p+u*o,f=f*p+g*o,d=d*p+x*o;let v=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=v,c*=v,f*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],h=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+f*d+l*u-c*h,e[t+1]=l*g+f*h+c*d-o*u,e[t+2]=c*g+f*u+o*h-l*d,e[t+3]=f*g-o*d-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),h=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*u*g,this._y=c*u*d-h*f*g,this._z=c*f*g+h*u*d,this._w=c*f*d-h*u*g;break;case"YXZ":this._x=h*f*d+c*u*g,this._y=c*u*d-h*f*g,this._z=c*f*g-h*u*d,this._w=c*f*d+h*u*g;break;case"ZXY":this._x=h*f*d-c*u*g,this._y=c*u*d+h*f*g,this._z=c*f*g+h*u*d,this._w=c*f*d-h*u*g;break;case"ZYX":this._x=h*f*d-c*u*g,this._y=c*u*d+h*f*g,this._z=c*f*g-h*u*d,this._w=c*f*d+h*u*g;break;case"YZX":this._x=h*f*d+c*u*g,this._y=c*u*d+h*f*g,this._z=c*f*g-h*u*d,this._w=c*f*d-h*u*g;break;case"XZY":this._x=h*f*d-c*u*g,this._y=c*u*d-h*f*g,this._z=c*f*g+h*u*d,this._w=c*f*d+h*u*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=i+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Su.copy(this).projectOnVector(e),this.sub(Su)}reflect(e){return this.sub(Su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Su=new k,sp=new Vi,rt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],h=i[2],u=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],M=s[7],T=s[2],b=s[5],w=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*m+o*y+l*b,r[6]=a*p+o*M+l*w,r[1]=c*x+f*v+d*T,r[4]=c*m+f*y+d*b,r[7]=c*p+f*M+d*w,r[2]=h*x+u*v+g*T,r[5]=h*m+u*y+g*b,r[8]=h*p+u*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,h=o*l-f*r,u=c*r-a*l,g=t*d+i*h+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wu.makeScale(e,t)),this}rotate(e){return this.premultiply(wu.makeRotation(-e)),this}translate(e,t){return this.premultiply(wu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wu=new rt,rp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ap=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let n={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gr]:{primaries:e,whitePoint:i,transfer:so,toXYZ:rp,fromXYZ:ap,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:rp,fromXYZ:ap,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),n}var mt=ag();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Kr,tc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Kr===void 0&&(Kr=ao("canvas")),Kr.width=e.width,Kr.height=e.height;let s=Kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Kr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fs(t[i]/255)*255):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},og=0,ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=va(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tu(s[a].image)):r.push(Tu(s[a]))}else r=Tu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var lg=0,Au=new k,En=class n extends hs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ki,s=ki,r=nn,a=Yi,o=zn,l=jn,c=n.DEFAULT_ANISOTROPY,f=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=va(),this.name="",this.source=new ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Au).x}get height(){return this.source.getSize(Au).y}get depth(){return this.source.getSize(Au).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mr:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mr:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=mh;En.DEFAULT_ANISOTROPY=1;var kt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(u+1)/2,T=(p+1)/2,b=(f+h)/4,w=(d+x)/4,_=(g+m)/4;return y>M&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=w/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=_/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=w/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(h-f)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends hs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new En(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ua(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends nc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},lo=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class n{constructor(e,t,i,s,r,a,o,l,c,f,d,h,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,d,h,u,g,x,m)}set(e,t,i,s,r,a,o,l,c,f,d,h,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*f,u=a*d,g=o*f,x=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,u=l*d,g=c*f,x=c*d;t[0]=h+x*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=u*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,u=l*d,g=c*f,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*f,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,u=a*d,g=o*f,x=o*d;t[0]=l*f,t[4]=g*c-u,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=x-h*d,t[8]=g*d+u,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=u*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+x,t[5]=a*f,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*f,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cg,e,fg)}lookAt(e,t,i){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Cs.crossVectors(i,Yn),Cs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Cs.crossVectors(i,Yn)),Cs.normalize(),_l.crossVectors(Yn,Cs),s[0]=Cs.x,s[4]=_l.x,s[8]=Yn.x,s[1]=Cs.y,s[5]=_l.y,s[9]=Yn.y,s[2]=Cs.z,s[6]=_l.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],h=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],y=i[7],M=i[11],T=i[15],b=s[0],w=s[4],_=s[8],S=s[12],L=s[1],E=s[5],U=s[9],C=s[13],P=s[2],I=s[6],N=s[10],B=s[14],q=s[3],G=s[7],W=s[11],Y=s[15];return r[0]=a*b+o*L+l*P+c*q,r[4]=a*w+o*E+l*I+c*G,r[8]=a*_+o*U+l*N+c*W,r[12]=a*S+o*C+l*B+c*Y,r[1]=f*b+d*L+h*P+u*q,r[5]=f*w+d*E+h*I+u*G,r[9]=f*_+d*U+h*N+u*W,r[13]=f*S+d*C+h*B+u*Y,r[2]=g*b+x*L+m*P+p*q,r[6]=g*w+x*E+m*I+p*G,r[10]=g*_+x*U+m*N+p*W,r[14]=g*S+x*C+m*B+p*Y,r[3]=v*b+y*L+M*P+T*q,r[7]=v*w+y*E+M*I+T*G,r[11]=v*_+y*U+M*N+T*W,r[15]=v*S+y*C+M*B+T*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*u-c*h,y=o*u-c*d,M=o*h-l*d,T=a*u-c*f,b=a*h-l*f,w=a*d-o*f;return t*(x*v-m*y+p*M)-i*(g*v-m*T+p*b)+s*(g*y-x*T+p*w)-r*(g*M-x*b+m*w)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*o-i*a,y=t*l-s*a,M=t*c-r*a,T=i*l-s*o,b=i*c-r*o,w=s*c-r*l,_=f*x-d*g,S=f*m-h*g,L=f*p-u*g,E=d*m-h*x,U=d*p-u*x,C=h*p-u*m,P=v*C-y*U+M*E+T*L-b*S+w*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return e[0]=(o*C-l*U+c*E)*I,e[1]=(s*U-i*C-r*E)*I,e[2]=(x*w-m*b+p*T)*I,e[3]=(h*b-d*w-u*T)*I,e[4]=(l*L-a*C-c*S)*I,e[5]=(t*C-s*L+r*S)*I,e[6]=(m*M-g*w-p*y)*I,e[7]=(f*w-h*M+u*y)*I,e[8]=(a*U-o*L+c*_)*I,e[9]=(i*L-t*U-r*_)*I,e[10]=(g*b-x*M+p*v)*I,e[11]=(d*M-f*b-u*v)*I,e[12]=(o*S-a*E-l*_)*I,e[13]=(t*E-i*S+s*_)*I,e[14]=(x*y-g*T-m*v)*I,e[15]=(f*T-d*y+h*v)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,h=r*c,u=r*f,g=r*d,x=a*f,m=a*d,p=o*d,v=l*c,y=l*f,M=l*d,T=i.x,b=i.y,w=i.z;return s[0]=(1-(x+p))*T,s[1]=(u+M)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(h+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+y)*w,s[9]=(m-v)*w,s[10]=(1-(h+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),t.identity(),this;let a=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),l=$r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,f=1/o,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=f,xi.elements[5]*=f,xi.elements[6]*=f,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=yi,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===yi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ro)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=yi,l=!1){let c=this.elements,f=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),u=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===yi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ro)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},$r=new k,xi=new Ct,cg=new k(0,0,0),fg=new k(1,1,1),Cs=new k,_l=new k,Yn=new k,op=new Ct,lp=new Vi,Gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(op,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lp.setFromEuler(this),this.setFromQuaternion(lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ug=0,cp=new k,jr=new Vi,rs=new Ct,vl=new k,Za=new k,hg=new k,dg=new Vi,fp=new k(1,0,0),up=new k(0,1,0),hp=new k(0,0,1),dp={type:"added"},pg={type:"removed"},Qr={type:"childadded",child:null},Eu={type:"childremoved",child:null},un=class n extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Gi,i=new Vi,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new rt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(fp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return cp.copy(e).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vl.copy(e):vl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Za,vl,this.up):rs.lookAt(vl,Za,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(rs),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pg),Eu.child=e,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};un.DEFAULT_UP=new k(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&h>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},yl={h:0,s:0,l:0};function Cu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var pt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=rg(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Cu(a,r,e+1/3),this.g=Cu(a,r,e),this.b=Cu(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jn){function i(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){let i=cm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return mt.workingToColorSpace(Mn.copy(this),e),Math.round(ut(Mn.r*255,0,255))*65536+Math.round(ut(Mn.g*255,0,255))*256+Math.round(ut(Mn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Mn.copy(this),t);let i=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Jn){mt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,i=Mn.g,s=Mn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(yl);let i=bu(Rs.h,yl.h,t),s=bu(Rs.s,yl.s,t),r=bu(Rs.l,yl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new pt;pt.NAMES=cm;var xr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new k,as=new k,Ru=new k,os=new k,ea=new k,ta=new k,pp=new k,Pu=new k,Iu=new k,Lu=new k,Du=new kt,Fu=new kt,Uu=new kt,Fs=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),as.subVectors(i,t),Ru.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(as),l=_i.dot(Ru),c=as.dot(as),f=as.dot(Ru),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,g=(a*f-o*l)*h;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Du.setScalar(0),Fu.setScalar(0),Uu.setScalar(0),Du.fromBufferAttribute(e,t),Fu.fromBufferAttribute(e,i),Uu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Du,r.x),a.addScaledVector(Fu,r.y),a.addScaledVector(Uu,r.z),a}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),as.subVectors(e,t),_i.cross(as).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),as.subVectors(this.a,this.b),_i.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ea.subVectors(s,i),ta.subVectors(r,i),Pu.subVectors(e,i);let l=ea.dot(Pu),c=ta.dot(Pu);if(l<=0&&c<=0)return t.copy(i);Iu.subVectors(e,s);let f=ea.dot(Iu),d=ta.dot(Iu);if(f>=0&&d<=f)return t.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(ea,a);Lu.subVectors(e,r);let u=ea.dot(Lu),g=ta.dot(Lu);if(g>=0&&u<=g)return t.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ta,o);let m=f*g-u*d;if(m<=0&&d-f>=0&&u-g>=0)return pp.subVectors(r,s),o=(d-f)/(d-f+(u-g)),t.copy(s).addScaledVector(pp,o);let p=1/(m+x+h);return a=x*p,o=h*p,t.copy(i).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),bl.subVectors(this.max,Ja),na.subVectors(e.a,Ja),ia.subVectors(e.b,Ja),sa.subVectors(e.c,Ja),Ps.subVectors(ia,na),Is.subVectors(sa,ia),or.subVectors(na,sa);let t=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-or.z,or.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,or.z,0,-or.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-or.y,or.x,0];return!Nu(t,na,ia,sa,bl)||(t=[1,0,0,0,1,0,0,0,1],!Nu(t,na,ia,sa,bl))?!1:(Sl.crossVectors(Ps,Is),t=[Sl.x,Sl.y,Sl.z],Nu(t,na,ia,sa,bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new k,new k,new k,new k,new k,new k,new k,new k],vi=new k,Ml=new Hi,na=new k,ia=new k,sa=new k,Ps=new k,Is=new k,or=new k,Ja=new k,bl=new k,Sl=new k,lr=new k;function Nu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){lr.fromArray(n,r);let o=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),f=i.dot(lr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Kt=new k,wl=new Te,gg=0,kn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ju,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ya(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ya(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ya(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ya(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ya(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array),s=Bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array),s=Bn(s,this.array),r=Bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ju&&(e.usage=this.usage),e}};var fo=class extends kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var uo=class extends kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends kn{constructor(e,t,i){super(new Float32Array(e),t,i)}},xg=new Hi,Ka=new k,Ou=new k,Ns=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);let t=Ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ka,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(Ou)),this.expandByPoint(Ka.copy(e.center).sub(Ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_g=0,oi=new Ct,Bu=new un,ra=new k,Zn=new Hi,$a=new Hi,cn=new k,Rn=class n extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?uo:fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Bu.lookAt(e),Bu.updateMatrix(),this.applyMatrix4(Bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Zn.min,$a.min),Zn.expandByPoint(cn),cn.addVectors(Zn.max,$a.max),Zn.expandByPoint(cn)):(Zn.expandByPoint($a.min),Zn.expandByPoint($a.max))}Zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)cn.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(e,c),cn.add(ra)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new k,l[_]=new k;let c=new k,f=new k,d=new k,h=new Te,u=new Te,g=new Te,x=new k,m=new k;function p(_,S,L){c.fromBufferAttribute(i,_),f.fromBufferAttribute(i,S),d.fromBufferAttribute(i,L),h.fromBufferAttribute(r,_),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,L),f.sub(c),d.sub(c),u.sub(h),g.sub(h);let E=1/(u.x*g.y-g.x*u.y);isFinite(E)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(E),m.copy(d).multiplyScalar(u.x).addScaledVector(f,-g.x).multiplyScalar(E),o[_].add(x),o[S].add(x),o[L].add(x),l[_].add(m),l[S].add(m),l[L].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,S=v.length;_<S;++_){let L=v[_],E=L.start,U=L.count;for(let C=E,P=E+U;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new k,M=new k,T=new k,b=new k;function w(_){T.fromBufferAttribute(s,_),b.copy(T);let S=o[_];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),M.crossVectors(b,S);let E=M.dot(l[_])<0?-1:1;a.setXYZW(_,y.x,y.y,y.z,E)}for(let _=0,S=v.length;_<S;++_){let L=v[_],E=L.start,U=L.count;for(let C=E,P=E+U;C<P;C+=3)w(e.getX(C+0)),w(e.getX(C+1)),w(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,f=new k,d=new k;if(e)for(let h=0,u=e.count;h<u;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*f;for(let p=0;p<f;p++)h[g++]=c[u++]}return new kn(h,f,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=e(h,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vg=0,_r=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=va(),this.name="",this.type="Material",this.blending=dr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Wl,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==us&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wl&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new k,ku=new k,Tl=new k,Ls=new k,zu=new k,Al=new k,Vu=new k,sc=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ku.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub(ku);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Tl),o=Ls.dot(this.direction),l=-Ls.dot(Tl),c=Ls.lengthSq(),f=Math.abs(1-a*a),d,h,u,g;if(f>0)if(d=a*l-o,h=a*o-l,g=r*f,d>=0)if(h>=-g)if(h<=g){let x=1/f;d*=x,h*=x,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ku).addScaledVector(Tl,h),u}intersectSphere(e,t){cs.subVectors(e.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,i,s,r){zu.subVectors(t,e),Al.subVectors(i,e),Vu.crossVectors(zu,Al);let a=this.direction.dot(Vu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ls.subVectors(this.origin,e);let l=o*this.direction.dot(Al.crossVectors(Ls,Al));if(l<0)return null;let c=o*this.direction.dot(zu.cross(Ls));if(c<0||l+c>a)return null;let f=-o*Ls.dot(Vu);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mp=new Ct,cr=new sc,El=new Ns,gp=new k,Cl=new k,Rl=new k,Pl=new k,Gu=new k,Il=new k,xp=new k,Ll=new k,Mt=class extends un{constructor(e=new Rn,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(Gu.fromBufferAttribute(d,e),a?Il.addScaledVector(Gu,f):Il.addScaledVector(Gu.sub(t),f))}t.add(Il)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(El.containsPoint(cr.origin)===!1&&(cr.intersectSphere(El,gp)===null||cr.origin.distanceToSquared(gp)>(e.far-e.near)**2))&&(mp.copy(r).invert(),cr.copy(e.ray).applyMatrix4(mp),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,u.start),y=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,T=y;M<T;M+=3){let b=o.getX(M),w=o.getX(M+1),_=o.getX(M+2);s=Dl(this,p,e,i,c,f,d,b,w,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=Dl(this,a,e,i,c,f,d,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,T=y;M<T;M+=3){let b=M,w=M+1,_=M+2;s=Dl(this,p,e,i,c,f,d,b,w,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,M=m+2;s=Dl(this,a,e,i,c,f,d,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function yg(n,e,t,i,s,r,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===us,o),l===null)return null;Ll.copy(o),Ll.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ll);return c<t.near||c>t.far?null:{distance:c,point:Ll.clone(),object:n}}function Dl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Cl),n.getVertexPosition(l,Rl),n.getVertexPosition(c,Pl);let f=yg(n,e,t,i,Cl,Rl,Pl,xp);if(f){let d=new k;Fs.getBarycoord(xp,Cl,Rl,Pl,d),s&&(f.uv=Fs.getInterpolatedAttribute(s,o,l,c,d,new Te)),r&&(f.uv1=Fs.getInterpolatedAttribute(r,o,l,c,d,new Te)),a&&(f.normal=Fs.getInterpolatedAttribute(a,o,l,c,d,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Fs.getNormal(Cl,Rl,Pl,h.normal),f.face=h,f.barycoord=d}return f}var vr=class extends En{constructor(e=null,t=1,i=1,s,r,a,o,l,c=fn,f=fn,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ho=class extends kn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new Ct,_p=new Ct,Fl=[],vp=new Hi,Mg=new Ct,ja=new Mt,Qa=new Ns,ds=class extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ho(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),vp.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),Qa.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(i),e.ray.intersectsSphere(Qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),_p.multiplyMatrices(i,aa),ja.matrixWorld=_p,ja.raycast(e,Fl);for(let a=0,o=Fl.length;a<o;a++){let l=Fl[a];l.instanceId=r,l.object=this,t.push(l)}Fl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,Lc,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hu=new k,bg=new k,Sg=new rt,Bi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Hu.subVectors(i,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sg.getNormalMatrix(e),s=this.coplanarPoint(Hu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new Ns,wg=new Te(.5,.5),Ul=new k,po=class{constructor(e=new Bi,t=new Bi,i=new Bi,s=new Bi,r=new Bi,a=new Bi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,u-f,p-g,T-v).normalize(),s[1].setComponents(c+a,u+f,p+g,T+v).normalize(),s[2].setComponents(c+o,u+d,p+x,T+y).normalize(),s[3].setComponents(c-o,u-d,p-x,T-y).normalize(),i)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,u-h,p-m,T-M).normalize();else if(s[4].setComponents(c-l,u-h,p-m,T-M).normalize(),t===yi)s[5].setComponents(c+l,u+h,p+m,T+M).normalize();else if(t===ro)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);let t=wg.distanceTo(e.center);return fr.radius=.7071067811865476+t,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mo=class extends En{constructor(e=[],t=Vs,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},go=class extends En{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class extends En{constructor(e,t,i=Qn,s,r,a,o=fn,l=fn,c,f=zi,d=1){if(f!==zi&&f!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rc=class extends Wi{constructor(e,t=Qn,i=Vs,s,r,a=fn,o=fn,l,c=zi){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xo=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xi=class n extends Rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(d,2));function g(x,m,p,v,y,M,T,b,w,_,S){let L=M/w,E=T/_,U=M/2,C=T/2,P=b/2,I=w+1,N=_+1,B=0,q=0,G=new k;for(let W=0;W<N;W++){let Y=W*E-C;for(let te=0;te<I;te++){let oe=te*L-U;G[x]=oe*v,G[m]=Y*y,G[p]=P,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[p]=b>0?1:-1,f.push(G.x,G.y,G.z),d.push(te/w),d.push(1-W/_),B+=1}}for(let W=0;W<_;W++)for(let Y=0;Y<w;Y++){let te=h+Y+I*W,oe=h+Y+I*(W+1),Ie=h+(Y+1)+I*(W+1),Ee=h+(Y+1)+I*W;l.push(te,oe,Ee),l.push(oe,Ie,Ee),q+=6}o.addGroup(u,q,S),u+=q,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yr=class n extends Rn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],g=0,x=[],m=i/2,p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function v(){let M=new k,T=new k,b=0,w=(t-e)/i;for(let _=0;_<=r;_++){let S=[],L=_/r,E=L*(t-e)+e;for(let U=0;U<=s;U++){let C=U/s,P=C*l+o,I=Math.sin(P),N=Math.cos(P);T.x=E*I,T.y=-L*i+m,T.z=E*N,d.push(T.x,T.y,T.z),M.set(I,w,N).normalize(),h.push(M.x,M.y,M.z),u.push(C,1-L),S.push(g++)}x.push(S)}for(let _=0;_<s;_++)for(let S=0;S<r;S++){let L=x[S][_],E=x[S+1][_],U=x[S+1][_+1],C=x[S][_+1];(e>0||S!==0)&&(f.push(L,E,C),b+=3),(t>0||S!==r-1)&&(f.push(E,U,C),b+=3)}c.addGroup(p,b,0),p+=b}function y(M){let T=g,b=new Te,w=new k,_=0,S=M===!0?e:t,L=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*L,0),h.push(0,L,0),u.push(.5,.5),g++;let E=g;for(let U=0;U<=s;U++){let P=U/s*l+o,I=Math.cos(P),N=Math.sin(P);w.x=S*N,w.y=m*L,w.z=S*I,d.push(w.x,w.y,w.z),h.push(0,L,0),b.x=I*.5+.5,b.y=N*.5*L+.5,u.push(b.x,b.y),g++}for(let U=0;U<s;U++){let C=T+U,P=E+U;M===!0?f.push(P,P+1,C):f.push(P+1,P,C),_+=3}c.addGroup(p,_,M===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],h=i[s+1]-f,u=(a-f)/h;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new Ct;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ut(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ut(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},da=class extends Kn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*d+this.aX,c=h*d+u*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ac=class extends da{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,u=(o-a)/f-(l-a)/(f+d)+(l-o)/d;h*=f,u*=f,s(a,o,h,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Nl=new k,Wu=new wh,Xu=new wh,qu=new wh,Os=class extends Kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Nl.subVectors(s[0],s[1]).add(s[0]),c=Nl);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Nl),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Wu.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,g,x,m),Xu.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,g,x,m),qu.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(Wu.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),Xu.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),qu.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return i.set(Wu.calc(l),Xu.calc(l),qu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Tg(n,e){let t=1-n;return t*t*e}function Ag(n,e){return 2*(1-n)*n*e}function Eg(n,e){return n*n*e}function to(n,e,t,i){return Tg(n,e)+Ag(n,t)+Eg(n,i)}function Cg(n,e){let t=1-n;return t*t*t*e}function Rg(n,e){let t=1-n;return 3*t*t*n*e}function Pg(n,e){return 3*(1-n)*n*n*e}function Ig(n,e){return n*n*n*e}function no(n,e,t,i,s){return Cg(n,e)+Rg(n,t)+Pg(n,i)+Ig(n,s)}var _o=class extends Kn{constructor(e=new Te,t=new Te,i=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Te){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(no(e,s.x,r.x,a.x,o.x),no(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends Kn{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(no(e,s.x,r.x,a.x,o.x),no(e,s.y,r.y,a.y,o.y),no(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vo=class extends Kn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Kn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Kn{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(to(e,s.x,r.x,a.x),to(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Kn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(to(e,s.x,r.x,a.x),to(e,s.y,r.y,a.y),to(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(yp(o,l.x,c.x,f.x,d.x),yp(o,l.y,c.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:Os,CubicBezierCurve:_o,CubicBezierCurve3:oc,EllipseCurve:da,LineCurve:vo,LineCurve3:lc,QuadraticBezierCurve:yo,QuadraticBezierCurve3:Mo,SplineCurve:bo}),fc=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new cc[s.type]().fromJSON(s))}return this}},Mr=class extends fc{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new vo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new yo(this.currentPoint.clone(),new Te(e,t),new Te(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new _o(this.currentPoint.clone(),new Te(e,t),new Te(i,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new bo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new da(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pa=class extends Mr{constructor(e){super(e),this.uuid=va(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Mr().fromJSON(s))}return this}};function Lg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=fm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Og(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,d=l;for(let h=t;h<s;h+=t){let u=n[h],g=n[h+1];u<o&&(o=u),g<l&&(l=g),u>f&&(f=u),g>d&&(d=g)}c=Math.max(f-o,d-l),c=c!==0?32767/c:0}return So(r,a,t,o,l,c,0),a}function fm(n,e,t,i,s){let r;if(s===Zg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Mp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Mp(a/i|0,n[a],n[a+1],r);return r&&ma(r,r.next)&&(To(r),r=r.next),r}function br(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ma(t,t.next)||Ht(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function So(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Gg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Fg(n,i,s,r):Dg(n)){e.push(l.i,n.i,c.i),To(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ug(br(n),e),So(n,e,t,i,s,r,2)):a===2&&Ng(n,e,t,i,s,r):So(br(n),e,t,i,s,r,1);break}}}function Dg(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),u=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=h&&g.y>=d&&g.y<=u&&eo(s,o,r,l,a,c,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,h=a.y,u=Math.min(o,l,c),g=Math.min(f,d,h),x=Math.max(o,l,c),m=Math.max(f,d,h),p=Qu(u,g,e,t,i),v=Qu(x,m,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=v;){if(y.x>=u&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&eo(o,f,l,d,c,h,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&eo(o,f,l,d,c,h,M.x,M.y)&&Ht(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=u&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&eo(o,f,l,d,c,h,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&eo(o,f,l,d,c,h,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ug(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ma(i,s)&&hm(i,t,t.next,s)&&wo(i,s)&&wo(s,i)&&(e.push(i.i,t.i,s.i),To(t),To(t.next),t=n=s),t=t.next}while(t!==n);return br(t)}function Ng(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xg(a,o)){let l=dm(a,o);a=br(a,a.next),l=br(l,l.next),So(a,e,t,i,s,r,0),So(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Og(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=fm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Wg(c))}s.sort(Bg);for(let r=0;r<s.length;r++)t=kg(s[r],t);return t}function Bg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function kg(n,e){let t=zg(n,e);if(!t)return e;let i=dm(t,n);return br(i,i.next),br(t,t.next)}function zg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ma(n,t))return t;do{if(ma(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&um(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);wo(t,n)&&(d<f||d===f&&(t.x>a.x||t.x===a.x&&Vg(a,t)))&&(a=t,f=d)}t=t.next}while(t!==o);return a}function Vg(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function Gg(n,e,t,i){let s=n;do s.z===0&&(s.z=Qu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Hg(s)}function Hg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Qu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Wg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function um(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function eo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&um(n,e,t,i,s,r,a,o)}function Xg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!qg(n,e)&&(wo(n,e)&&wo(e,n)&&Yg(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||ma(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ma(n,e){return n.x===e.x&&n.y===e.y}function hm(n,e,t,i){let s=Bl(Ht(n,e,t)),r=Bl(Ht(n,e,i)),a=Bl(Ht(t,i,n)),o=Bl(Ht(t,i,e));return!!(s!==r&&a!==o||s===0&&Ol(n,t,e)||r===0&&Ol(n,i,e)||a===0&&Ol(t,n,i)||o===0&&Ol(t,e,i))}function Ol(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Bl(n){return n>0?1:n<0?-1:0}function qg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&hm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wo(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function Yg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function dm(n,e){let t=eh(n.i,n.x,n.y),i=eh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Mp(n,e,t,i){let s=eh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function To(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var th=class{static triangulate(e,t,i=2){return Lg(e,t,i)}},hr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];bp(e),Sp(i,e);let a=e.length;t.forEach(bp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Sp(i,t[l]);let o=th.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ao=class n extends Rn{constructor(e=new pa([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Jg,y,M=!1,T,b,w,_;if(p){y=p.getSpacedPoints(f),M=!0,h=!1;let le=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(f,le),b=new k,w=new k,_=new k}h||(m=0,u=0,g=0,x=0);let S=o.extractPoints(c),L=S.shape,E=S.holes;if(!hr.isClockWise(L)){L=L.reverse();for(let le=0,ue=E.length;le<ue;le++){let ce=E[le];hr.isClockWise(ce)&&(E[le]=ce.reverse())}}function C(le){let ce=10000000000000001e-36,pe=le[0];for(let O=1;O<=le.length;O++){let ze=O%le.length,he=le[ze],Fe=he.x-pe.x,ge=he.y-pe.y,D=Fe*Fe+ge*ge,A=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(pe.x),Math.abs(pe.y)),z=ce*A*A;if(D<=z){le.splice(ze,1),O--;continue}pe=he}}C(L),E.forEach(C);let P=E.length,I=L;for(let le=0;le<P;le++){let ue=E[le];L=L.concat(ue)}function N(le,ue,ce){return ue||Je("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ue,ce)}let B=L.length;function q(le,ue,ce){let pe,O,ze,he=le.x-ue.x,Fe=le.y-ue.y,ge=ce.x-le.x,D=ce.y-le.y,A=he*he+Fe*Fe,z=he*D-Fe*ge;if(Math.abs(z)>Number.EPSILON){let $=Math.sqrt(A),ae=Math.sqrt(ge*ge+D*D),ee=ue.x-Fe/$,Ue=ue.y+he/$,xe=ce.x-D/ae,Ge=ce.y+ge/ae,ye=((xe-ee)*D-(Ge-Ue)*ge)/(he*D-Fe*ge);pe=ee+he*ye-le.x,O=Ue+Fe*ye-le.y;let fe=pe*pe+O*O;if(fe<=2)return new Te(pe,O);ze=Math.sqrt(fe/2)}else{let $=!1;he>Number.EPSILON?ge>Number.EPSILON&&($=!0):he<-Number.EPSILON?ge<-Number.EPSILON&&($=!0):Math.sign(Fe)===Math.sign(D)&&($=!0),$?(pe=-Fe,O=he,ze=Math.sqrt(A)):(pe=he,O=Fe,ze=Math.sqrt(A/2))}return new Te(pe/ze,O/ze)}let G=[];for(let le=0,ue=I.length,ce=ue-1,pe=le+1;le<ue;le++,ce++,pe++)ce===ue&&(ce=0),pe===ue&&(pe=0),G[le]=q(I[le],I[ce],I[pe]);let W=[],Y,te=G.concat();for(let le=0,ue=P;le<ue;le++){let ce=E[le];Y=[];for(let pe=0,O=ce.length,ze=O-1,he=pe+1;pe<O;pe++,ze++,he++)ze===O&&(ze=0),he===O&&(he=0),Y[pe]=q(ce[pe],ce[ze],ce[he]);W.push(Y),te=te.concat(Y)}let oe;if(m===0)oe=hr.triangulateShape(I,E);else{let le=[],ue=[];for(let ce=0;ce<m;ce++){let pe=ce/m,O=u*Math.cos(pe*Math.PI/2),ze=g*Math.sin(pe*Math.PI/2)+x;for(let he=0,Fe=I.length;he<Fe;he++){let ge=N(I[he],G[he],ze);Se(ge.x,ge.y,-O),pe===0&&le.push(ge)}for(let he=0,Fe=P;he<Fe;he++){let ge=E[he];Y=W[he];let D=[];for(let A=0,z=ge.length;A<z;A++){let $=N(ge[A],Y[A],ze);Se($.x,$.y,-O),pe===0&&D.push($)}pe===0&&ue.push(D)}}oe=hr.triangulateShape(le,ue)}let Ie=oe.length,Ee=g+x;for(let le=0;le<B;le++){let ue=h?N(L[le],te[le],Ee):L[le];M?(w.copy(T.normals[0]).multiplyScalar(ue.x),b.copy(T.binormals[0]).multiplyScalar(ue.y),_.copy(y[0]).add(w).add(b),Se(_.x,_.y,_.z)):Se(ue.x,ue.y,0)}for(let le=1;le<=f;le++)for(let ue=0;ue<B;ue++){let ce=h?N(L[ue],te[ue],Ee):L[ue];M?(w.copy(T.normals[le]).multiplyScalar(ce.x),b.copy(T.binormals[le]).multiplyScalar(ce.y),_.copy(y[le]).add(w).add(b),Se(_.x,_.y,_.z)):Se(ce.x,ce.y,d/f*le)}for(let le=m-1;le>=0;le--){let ue=le/m,ce=u*Math.cos(ue*Math.PI/2),pe=g*Math.sin(ue*Math.PI/2)+x;for(let O=0,ze=I.length;O<ze;O++){let he=N(I[O],G[O],pe);Se(he.x,he.y,d+ce)}for(let O=0,ze=E.length;O<ze;O++){let he=E[O];Y=W[O];for(let Fe=0,ge=he.length;Fe<ge;Fe++){let D=N(he[Fe],Y[Fe],pe);M?Se(D.x,D.y+y[f-1].y,y[f-1].x+ce):Se(D.x,D.y,d+ce)}}}Z(),re();function Z(){let le=s.length/3;if(h){let ue=0,ce=B*ue;for(let pe=0;pe<Ie;pe++){let O=oe[pe];Me(O[2]+ce,O[1]+ce,O[0]+ce)}ue=f+m*2,ce=B*ue;for(let pe=0;pe<Ie;pe++){let O=oe[pe];Me(O[0]+ce,O[1]+ce,O[2]+ce)}}else{for(let ue=0;ue<Ie;ue++){let ce=oe[ue];Me(ce[2],ce[1],ce[0])}for(let ue=0;ue<Ie;ue++){let ce=oe[ue];Me(ce[0]+B*f,ce[1]+B*f,ce[2]+B*f)}}i.addGroup(le,s.length/3-le,0)}function re(){let le=s.length/3,ue=0;ne(I,ue),ue+=I.length;for(let ce=0,pe=E.length;ce<pe;ce++){let O=E[ce];ne(O,ue),ue+=O.length}i.addGroup(le,s.length/3-le,1)}function ne(le,ue){let ce=le.length;for(;--ce>=0;){let pe=ce,O=ce-1;O<0&&(O=le.length-1);for(let ze=0,he=f+m*2;ze<he;ze++){let Fe=B*ze,ge=B*(ze+1),D=ue+pe+Fe,A=ue+O+Fe,z=ue+O+ge,$=ue+pe+ge;de(D,A,z,$)}}}function Se(le,ue,ce){l.push(le),l.push(ue),l.push(ce)}function Me(le,ue,ce){it(le),it(ue),it(ce);let pe=s.length/3,O=v.generateTopUV(i,s,pe-3,pe-2,pe-1);We(O[0]),We(O[1]),We(O[2])}function de(le,ue,ce,pe){it(le),it(ue),it(pe),it(ue),it(ce),it(pe);let O=s.length/3,ze=v.generateSideWallUV(i,s,O-6,O-3,O-2,O-1);We(ze[0]),We(ze[1]),We(ze[3]),We(ze[1]),We(ze[2]),We(ze[3])}function it(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function We(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Kg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cc[s.type]().fromJSON(s)),new n(i,e.options)}},Jg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Te(r,a),new Te(o,l),new Te(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],d=e[i*3+2],h=e[s*3],u=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-d),new Te(h,1-g),new Te(x,1-p)]:[new Te(o,1-l),new Te(f,1-d),new Te(u,1-g),new Te(m,1-p)]}};function Kg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mi=class n extends Rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,h=t/l,u=[],g=[],x=[],m=[];for(let p=0;p<f;p++){let v=p*h-a;for(let y=0;y<c;y++){let M=y*d-r;g.push(M,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,M=v+c*(p+1),T=v+1+c*(p+1),b=v+1+c*p;u.push(y,M,b),u.push(M,T,b)}this.setIndex(u),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var In=class n extends Rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new k,h=new k,u=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],y=p/i,M=0;p===0&&a===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let b=T/t;d.x=-e*Math.cos(s+b*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+b*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(b+M,1-y),v.push(c++)}f.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let y=f[p][v+1],M=f[p][v],T=f[p+1][v],b=f[p+1][v+1];(p!==0||a>0)&&u.push(y,M,b),(p!==i-1||l<Math.PI)&&u.push(M,T,b)}this.setIndex(u),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bi=class n extends Rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],h=new k,u=new k,g=new k;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let p=0;p<=s;p++){let v=p/s*r;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(u,h).normalize(),f.push(g.x,g.y,g.z),d.push(p/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(p,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Sr=class n extends Rn{constructor(e=new Mo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new Te,f=new k,d=[],h=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),p()}function m(y){f=e.getPointAt(y/t,f);let M=a.normals[y],T=a.binormals[y];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,_=Math.sin(w),S=-Math.cos(w);l.x=S*M.x+_*T.x,l.y=S*M.y+_*T.y,l.z=S*M.z+_*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){let T=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),w=(s+1)*y+M,_=(s+1)*(y-1)+M;g.push(T,b,_),g.push(b,w,_)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new cc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=Er(n[t]);for(let s in i)e[s]=i[s]}return e}function $g(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Th(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var pm={clone:Er,merge:Sn},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=$g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},uc=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hc=class extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var Bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ju:r=e,o=2*t-i;break;case Ku:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ju:a=e,l=2*i-t;break;case Ku:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-u)*m+(1.5+u)*x+.5*g,M=u*m-u*x;for(let T=0;T!==o;++T)r[T]=p*a[f+T]+v*a[c+T]+y*a[l+T]+M*a[d+T];return r}},mc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},gc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xc=class extends Bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.settings||this.DefaultSettings_,d=f.inTangents,h=f.outTangents;if(!d||!h){let x=(i-t)/(s-t),m=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*x;return r}let u=o*2,g=e-1;for(let x=0;x!==o;++x){let m=a[c+x],p=a[l+x],v=g*u+x*2,y=h[v],M=h[v+1],T=e*u+x*2,b=d[T],w=d[T+1],_=(i-t)/(s-t),S,L,E,U,C;for(let P=0;P<8;P++){S=_*_,L=S*_,E=1-_,U=E*E,C=U*E;let N=C*t+3*U*_*y+3*E*S*b+L*s-i;if(Math.abs(N)<1e-10)break;let B=3*U*(y-t)+6*E*_*(b-y)+3*S*(s-b);if(Math.abs(B)<1e-10)break;_=_-N/B,_=Math.max(0,Math.min(1,_))}r[x]=C*m+3*U*_*M+3*E*S*w+L*p}return r}},$n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kl(t,this.TimeBufferType),this.values=kl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:kl(e.times,Array),values:kl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case Ql:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break;case Yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return Yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&sg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,u=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let u=0;u!==i;++u)t[h+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Ql;var ks=class extends $n{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=io;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};_c.prototype.ValueTypeName="color";var vc=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};vc.prototype.ValueTypeName="number";var yc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)Vi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Eo=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends $n{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=io;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends $n{constructor(e,t,i,s){super(e,t,i,s)}};Mc.prototype.ValueTypeName="vector";var bc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new bc,Sc=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zl=new k,Vl=new Vi,Oi=new k,Co=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zl,Vl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Vl,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(zl,Vl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Vl,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new k,wp=new Te,Tp=new Te,bn=class extends Co{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ec*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Tp),t.subVectors(Tp,wp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wr=class extends Co{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var oa=-90,la=1,wc=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(oa,la,e,t);s.layers=this.layers,this.add(s);let r=new bn(oa,la,e,t);r.layers=this.layers,this.add(r);let a=new bn(oa,la,e,t);a.layers=this.layers,this.add(a);let o=new bn(oa,la,e,t);o.layers=this.layers,this.add(o);let l=new bn(oa,la,e,t);l.layers=this.layers,this.add(l);let c=new bn(oa,la,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,h,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Tc=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ah="\\[\\]\\.:\\/",ex=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",tx="[^"+Ah.replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",Eh),ix=/(WCOD+)?/.source.replace("WCOD",tx),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),ax=new RegExp("^"+nx+ix+sx+rx+"$"),ox=["material","materials","bones","map"],nh=class{constructor(e,t,i){let s=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ox.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=nh;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kS=new Float32Array(1);function Ch(n,e,t,i){let s=lx(i);switch(t){case yh:return n*e;case Lc:return n*e/s.components*s.byteLength;case Dc:return n*e/s.components*s.byteLength;case Ar:return n*e*2/s.components*s.byteLength;case Fc:return n*e*2/s.components*s.byteLength;case Mh:return n*e*3/s.components*s.byteLength;case zn:return n*e*4/s.components*s.byteLength;case Uc:return n*e*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:case kc:return Math.max(n,16)*Math.max(e,8)/4;case Nc:case Bc:return Math.max(n,8)*Math.max(e,8)/2;case zc:case Vc:case Hc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Xc:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ef:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case tf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case af:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case of:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lf:case cf:case ff:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uf:case hf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case df:case pf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(n){switch(n){case jn:case gh:return{byteLength:1,components:1};case xa:case xh:case Zi:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case Qn:case Rc:case li:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Bm(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fx(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let f=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,f);else{d.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<d.length;u++){let g=d[h],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,Qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,c1=`uniform sampler2D dfgLUT;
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
}`,f1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,x_=`#if DEPTH_PACKING == 3200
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
}`,__=`#define DISTANCE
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
}`,v_=`#define DISTANCE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`uniform float scale;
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#define LAMBERT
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
}`,E_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,P_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,D_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,U_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,O_=`#define TOON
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
}`,B_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,H_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:ux,alphahash_pars_fragment:hx,alphamap_fragment:dx,alphamap_pars_fragment:px,alphatest_fragment:mx,alphatest_pars_fragment:gx,aomap_fragment:xx,aomap_pars_fragment:_x,batching_pars_vertex:vx,batching_vertex:yx,begin_vertex:Mx,beginnormal_vertex:bx,bsdfs:Sx,iridescence_fragment:wx,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Rx,color_fragment:Px,color_pars_fragment:Ix,color_pars_vertex:Lx,color_vertex:Dx,common:Fx,cube_uv_reflection_fragment:Ux,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:kx,emissivemap_pars_fragment:zx,colorspace_fragment:Vx,colorspace_pars_fragment:Gx,envmap_fragment:Hx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:Xx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:i1,envmap_vertex:Yx,fog_vertex:Zx,fog_pars_vertex:Jx,fog_fragment:Kx,fog_pars_fragment:$x,gradientmap_pars_fragment:jx,lightmap_pars_fragment:Qx,lights_lambert_fragment:e1,lights_lambert_pars_fragment:t1,lights_pars_begin:n1,lights_toon_fragment:s1,lights_toon_pars_fragment:r1,lights_phong_fragment:a1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:f1,lights_fragment_maps:u1,lights_fragment_end:h1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:x1,map_pars_fragment:_1,map_particle_fragment:v1,map_particle_pars_fragment:y1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:b1,morphinstance_vertex:S1,morphcolor_vertex:w1,morphnormal_vertex:T1,morphtarget_pars_vertex:A1,morphtarget_vertex:E1,normal_fragment_begin:C1,normal_fragment_maps:R1,normal_pars_fragment:P1,normal_pars_vertex:I1,normal_vertex:L1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:O1,opaque_fragment:B1,packing:k1,premultiplied_alpha_fragment:z1,project_vertex:V1,dithering_fragment:G1,dithering_pars_fragment:H1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:Y1,shadowmap_vertex:Z1,shadowmask_pars_fragment:J1,skinbase_vertex:K1,skinning_pars_vertex:$1,skinning_vertex:j1,skinnormal_vertex:Q1,specularmap_fragment:e_,specularmap_pars_fragment:t_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:s_,transmission_pars_fragment:r_,uv_pars_fragment:a_,uv_pars_vertex:o_,uv_vertex:l_,worldpos_vertex:c_,background_vert:f_,background_frag:u_,backgroundCube_vert:h_,backgroundCube_frag:d_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:x_,distance_vert:__,distance_frag:v_,equirect_vert:y_,equirect_frag:M_,linedashed_vert:b_,linedashed_frag:S_,meshbasic_vert:w_,meshbasic_frag:T_,meshlambert_vert:A_,meshlambert_frag:E_,meshmatcap_vert:C_,meshmatcap_frag:R_,meshnormal_vert:P_,meshnormal_frag:I_,meshphong_vert:L_,meshphong_frag:D_,meshphysical_vert:F_,meshphysical_frag:U_,meshtoon_vert:N_,meshtoon_frag:O_,points_vert:B_,points_frag:k_,shadow_vert:z_,shadow_frag:V_,sprite_vert:G_,sprite_frag:H_},Ae={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ki={basic:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new pt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Sn([Ae.points,Ae.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Sn([Ae.common,Ae.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Sn([Ae.sprite,Ae.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Sn([Ae.lights,Ae.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ki.physical={uniforms:Sn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var xf={r:0,b:0,g:0},Cr=new Gi,W_=new Ct;function X_(n,e,t,i,s,r){let a=new pt(0),o=s===!0?0:1,l,c,f=null,d=0,h=null;function u(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let M=v.backgroundBlurriness>0;y=e.get(y,M)}return y}function g(v){let y=!1,M=u(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){let M=u(y);M&&(M.isCubeTexture||M.mapping===Po)?(c===void 0&&(c=new Mt(new Xi(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Er(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Cr.copy(y.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(Cr)),c.material.toneMapped=mt.getTransfer(M.colorSpace)!==yt,(f!==M||d!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Mt(new Mi(2,2),new $t({name:"BackgroundMaterial",uniforms:Er(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(M.colorSpace)!==yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(xf,Th(n)),t.buffers.color.setClear(xf.r,xf.g,xf.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:x,dispose:p}}function q_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(E,U,C,P,I){let N=!1,B=d(E,P,C,U);r!==B&&(r=B,c(r.object)),N=u(E,P,C,I),N&&g(E,P,C,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(E,U,C,P),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function f(E){return n.deleteVertexArray(E)}function d(E,U,C,P){let I=P.wireframe===!0,N=i[U.id];N===void 0&&(N={},i[U.id]=N);let B=E.isInstancedMesh===!0?E.id:0,q=N[B];q===void 0&&(q={},N[B]=q);let G=q[C.id];G===void 0&&(G={},q[C.id]=G);let W=G[I];return W===void 0&&(W=h(l()),G[I]=W),W}function h(E){let U=[],C=[],P=[];for(let I=0;I<t;I++)U[I]=0,C[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:P,object:E,attributes:{},index:null}}function u(E,U,C,P){let I=r.attributes,N=U.attributes,B=0,q=C.getAttributes();for(let G in q)if(q[G].location>=0){let Y=I[G],te=N[G];if(te===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(te=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(te=E.instanceColor)),Y===void 0||Y.attribute!==te||te&&Y.data!==te.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(E,U,C,P){let I={},N=U.attributes,B=0,q=C.getAttributes();for(let G in q)if(q[G].location>=0){let Y=N[G];Y===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor));let te={};te.attribute=Y,Y&&Y.data&&(te.data=Y.data),I[G]=te,B++}r.attributes=I,r.attributesNum=B,r.index=P}function x(){let E=r.newAttributes;for(let U=0,C=E.length;U<C;U++)E[U]=0}function m(E){p(E,0)}function p(E,U){let C=r.newAttributes,P=r.enabledAttributes,I=r.attributeDivisors;C[E]=1,P[E]===0&&(n.enableVertexAttribArray(E),P[E]=1),I[E]!==U&&(n.vertexAttribDivisor(E,U),I[E]=U)}function v(){let E=r.newAttributes,U=r.enabledAttributes;for(let C=0,P=U.length;C<P;C++)U[C]!==E[C]&&(n.disableVertexAttribArray(C),U[C]=0)}function y(E,U,C,P,I,N,B){B===!0?n.vertexAttribIPointer(E,U,C,I,N):n.vertexAttribPointer(E,U,C,P,I,N)}function M(E,U,C,P){x();let I=P.attributes,N=C.getAttributes(),B=U.defaultAttributeValues;for(let q in N){let G=N[q];if(G.location>=0){let W=I[q];if(W===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let Y=W.normalized,te=W.itemSize,oe=e.get(W);if(oe===void 0)continue;let Ie=oe.buffer,Ee=oe.type,Z=oe.bytesPerElement,re=Ee===n.INT||Ee===n.UNSIGNED_INT||W.gpuType===Rc;if(W.isInterleavedBufferAttribute){let ne=W.data,Se=ne.stride,Me=W.offset;if(ne.isInstancedInterleavedBuffer){for(let de=0;de<G.locationSize;de++)p(G.location+de,ne.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let de=0;de<G.locationSize;de++)m(G.location+de);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let de=0;de<G.locationSize;de++)y(G.location+de,te/G.locationSize,Ee,Y,Se*Z,(Me+te/G.locationSize*de)*Z,re)}else{if(W.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)p(G.location+ne,W.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ne=0;ne<G.locationSize;ne++)m(G.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let ne=0;ne<G.locationSize;ne++)y(G.location+ne,te/G.locationSize,Ee,Y,te*Z,te/G.locationSize*ne*Z,re)}}else if(B!==void 0){let Y=B[q];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(G.location,Y);break;case 3:n.vertexAttrib3fv(G.location,Y);break;case 4:n.vertexAttrib4fv(G.location,Y);break;default:n.vertexAttrib1fv(G.location,Y)}}}}v()}function T(){S();for(let E in i){let U=i[E];for(let C in U){let P=U[C];for(let I in P){let N=P[I];for(let B in N)f(N[B].object),delete N[B];delete P[I]}}delete i[E]}}function b(E){if(i[E.id]===void 0)return;let U=i[E.id];for(let C in U){let P=U[C];for(let I in P){let N=P[I];for(let B in N)f(N[B].object),delete N[B];delete P[I]}}delete i[E.id]}function w(E){for(let U in i){let C=i[U];for(let P in C){let I=C[P];if(I[E.id]===void 0)continue;let N=I[E.id];for(let B in N)f(N[B].object),delete N[B];delete I[E.id]}}}function _(E){for(let U in i){let C=i[U],P=E.isInstancedMesh===!0?E.id:0,I=C[P];if(I!==void 0){for(let N in I){let B=I[N];for(let q in B)f(B[q].object),delete B[q];delete I[N]}delete C[P],Object.keys(C).length===0&&delete i[U]}}}function S(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Y_(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function a(c,f,d){d!==0&&(n.drawArraysInstanced(i,c,f,d),t.update(f,i,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let u=0;for(let g=0;g<d;g++)u+=f[g];t.update(u,i,1)}function l(c,f,d,h){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],f[g],h[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=f[x]*h[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Z_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==zn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let _=w===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==jn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==li&&!_)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&($e("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:b}}function J_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Bi,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||i!==0||s;return s=h,i=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let v=r?0:i,y=v*4,M=p.clippingState||null;l.value=M,M=f(g,h,y,u);for(let T=0;T!==y;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,h,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=u;y!==x;++y,M+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Hs=4,gm=[.125,.215,.35,.446,.526,.582],Pr=20,K_=256,No=new wr,xm=new pt,Rh=null,Ph=0,Ih=0,Lh=!1,$_=new k,vf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=$_}=r;Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rh,Ph,Ih),this._renderer.xr.enabled=Lh,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Zi,format:zn,colorSpace:gr,depthBuffer:!1},s=_m(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=j_(r)),this._blurMaterial=ev(r,e,t),this._ggxMaterial=Q_(r,e,t)}return s}_compileMaterial(e){let t=new Mt(new Rn,e);this._renderer.compile(t,No)}_sceneToCubeUV(e,t,i,s,r){let l=new bn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(xm),d.toneMapping=Si,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Mt(new Xi,new Pn({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,p=!0):(m.color.copy(xm),p=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[y],r.y,r.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[y]));let T=this._cubeSize;ya(s,M*T,y>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(x,l),d.render(e,l)}d.toneMapping=u,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Vs||e.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ya(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,No)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-f*f),h=0+c*1.25,u=d*h,{_lodMax:g}=this,x=this._sizeLods[i],m=3*x*(i>g-Hs?i-g+Hs:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=u,l.mipInt.value=g-t,ya(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(o,No),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,ya(e,m,p,3*x,2*x),s.setRenderTarget(e),s.render(o,No)}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");let f=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Pr-1),x=r/g,m=isFinite(r)?1+Math.floor(f*x):Pr;m>Pr&&$e(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pr}`);let p=[],v=0;for(let w=0;w<Pr;++w){let _=w/x,S=Math.exp(-_*_/2);p.push(S),w===0?v+=S:w<m&&(v+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-i;let M=this._sizeLods[s],T=3*M*(s>y-Hs?s-y+Hs:0),b=4*(this._cubeSize-M);ya(t,T,b,3*M,2*M),l.setRenderTarget(t),l.render(d,No)}};function j_(n){let e=[],t=[],i=[],s=n,r=n-Hs+1+gm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Hs?l=gm[a-n+Hs-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*u),y=new Float32Array(m*g*u),M=new Float32Array(p*g*u);for(let b=0;b<u;b++){let w=b%3*2/3-1,_=b>2?0:-1,S=[w,_,0,w+2/3,_,0,w+2/3,_+1,0,w,_,0,w+2/3,_+1,0,w,_+1,0];v.set(S,x*g*b),y.set(h,m*g*b);let L=[b,b,b,b,b,b];M.set(L,p*g*b)}let T=new Rn;T.setAttribute("position",new kn(v,x)),T.setAttribute("uv",new kn(y,m)),T.setAttribute("faceIndex",new kn(M,p)),i.push(new Mt(T,null)),s>Hs&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function _m(n,e,t){let i=new Cn(n,e,t);return i.texture.mapping=Po,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ya(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Q_(n,e,t){return new $t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:K_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bf(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function ev(n,e,t){let i=new Float32Array(Pr),s=new k(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bf(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function vm(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function ym(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function bf(){return`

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
	`}var yf=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new mo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:qi});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=nn),new wc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function tv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Ac||u===Ec)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new yf(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let u=h.mapping,g=u===Ac||u===Ec,x=u===Vs||u===Tr;if(g||x){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new vf(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new vf(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,u){return u===Ac?h.mapping=Vs:u===Ec&&(h.mapping=Tr),h}function l(h){let u=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&u++;return u===g}function c(h){let u=h.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function nv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&oo("WebGLRenderer: "+i+" extension not supported."),s}}}function iv(n,e,t,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let u=r.get(h);u&&(e.remove(u),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let u in h)e.update(h[u],n.ARRAY_BUFFER)}function c(d){let h=[],u=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(u!==null){let v=u.array;x=u.version;for(let y=0,M=v.length;y<M;y+=3){let T=v[y+0],b=v[y+1],w=v[y+2];h.push(T,b,b,w,w,T)}}else{let v=g.array;x=g.version;for(let y=0,M=v.length/3-1;y<M;y+=3){let T=y+0,b=y+1,w=y+2;h.push(T,b,b,w,w,T)}}let m=new(g.count>=65535?uo:fo)(h,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function f(d){let h=r.get(d);if(h){let u=d.index;u!==null&&h.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function sv(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){n.drawElements(i,u,r,h*a),t.update(u,i,1)}function c(h,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,h*a,g),t.update(u,i,g))}function f(h,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,i,1)}function d(h,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,h,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=u[v]*x[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function rv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function av(n,e,t){let i=new WeakMap,s=new kt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==d){let S=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*T*4*d),w=new lo(b,M,T,d);w.type=li,w.needsUpdate=!0;let _=y*4;for(let L=0;L<d;L++){let E=m[L],U=p[L],C=v[L],P=M*T*4*L;for(let I=0;I<E.count;I++){let N=I*_;u===!0&&(s.fromBufferAttribute(E,I),b[P+N+0]=s.x,b[P+N+1]=s.y,b[P+N+2]=s.z,b[P+N+3]=0),g===!0&&(s.fromBufferAttribute(U,I),b[P+N+4]=s.x,b[P+N+5]=s.y,b[P+N+6]=s.z,b[P+N+7]=0),x===!0&&(s.fromBufferAttribute(C,I),b[P+N+8]=s.x,b[P+N+9]=s.y,b[P+N+10]=s.z,b[P+N+11]=C.itemSize===4?s.w:1)}}h={count:d,texture:w,size:new Te(M,T)},i.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ov(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var lv={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[fh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function cv(n,e,t,i,s){let r=new Cn(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),a=new Cn(e,t,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),o=new Rn;o.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let l=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Mt(o,l),f=new wr(-1,1,1,-1,0,1),d=null,h=null,u=!1,g,x=null,m=[],p=!1;this.setSize=function(v,y){r.setSize(v,y),a.setSize(v,y);for(let M=0;M<m.length;M++){let T=m[M];T.setSize&&T.setSize(v,y)}},this.setEffects=function(v){m=v,p=m.length>0&&m[0].isRenderPass===!0;let y=r.width,M=r.height;for(let T=0;T<m.length;T++){let b=m[T];b.setSize&&b.setSize(y,M)}},this.begin=function(v,y){if(u||v.toneMapping===Si&&m.length===0)return!1;if(x=y,y!==null){let M=y.width,T=y.height;(r.width!==M||r.height!==T)&&this.setSize(M,T)}return p===!1&&v.setRenderTarget(r),g=v.toneMapping,v.toneMapping=Si,!0},this.hasRenderPass=function(){return p},this.end=function(v,y){v.toneMapping=g,u=!0;let M=r,T=a;for(let b=0;b<m.length;b++){let w=m[b];if(w.enabled!==!1&&(w.render(v,T,M,y),w.needsSwap!==!1)){let _=M;M=T,T=_}}if(d!==v.outputColorSpace||h!==v.toneMapping){d=v.outputColorSpace,h=v.toneMapping,l.defines={},mt.getTransfer(d)===yt&&(l.defines.SRGB_TRANSFER="");let b=lv[h];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(x),v.render(c,f),x=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var km=new En,Uh=new Wi(1,1),zm=new lo,Vm=new ic,Gm=new mo,Mm=[],bm=[],Sm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function ba(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Mm[s];if(r===void 0&&(r=new Float32Array(s),Mm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sf(n,e){let t=bm[e];t===void 0&&(t=new Int32Array(e),bm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Tm.set(i),n.uniformMatrix2fv(this.addr,!1,Tm),rn(t,i)}}function mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;wm.set(i),n.uniformMatrix3fv(this.addr,!1,wm),rn(t,i)}}function gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Sm.set(i),n.uniformMatrix4fv(this.addr,!1,Sm),rn(t,i)}}function xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function Mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Uh.compareFunction=t.isReversedDepthBuffer()?gf:mf,r=Uh):r=km,t.setTexture2D(e||r,s)}function Av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vm,s)}function Ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gm,s)}function Cv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zm,s)}function Rv(n){switch(n){case 5126:return fv;case 35664:return uv;case 35665:return hv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return bv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(n,e){n.uniform1fv(this.addr,e)}function Iv(n,e){let t=ba(e,this.size,2);n.uniform2fv(this.addr,t)}function Lv(n,e){let t=ba(e,this.size,3);n.uniform3fv(this.addr,t)}function Dv(n,e){let t=ba(e,this.size,4);n.uniform4fv(this.addr,t)}function Fv(n,e){let t=ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Uv(n,e){let t=ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nv(n,e){let t=ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ov(n,e){n.uniform1iv(this.addr,e)}function Bv(n,e){n.uniform2iv(this.addr,e)}function kv(n,e){n.uniform3iv(this.addr,e)}function zv(n,e){n.uniform4iv(this.addr,e)}function Vv(n,e){n.uniform1uiv(this.addr,e)}function Gv(n,e){n.uniform2uiv(this.addr,e)}function Hv(n,e){n.uniform3uiv(this.addr,e)}function Wv(n,e){n.uniform4uiv(this.addr,e)}function Xv(n,e,t){let i=this.cache,s=e.length,r=Sf(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Uh:a=km;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qv(n,e,t){let i=this.cache,s=e.length,r=Sf(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vm,r[a])}function Yv(n,e,t){let i=this.cache,s=e.length,r=Sf(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Gm,r[a])}function Zv(n,e,t){let i=this.cache,s=e.length,r=Sf(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zm,r[a])}function Jv(n){switch(n){case 5126:return Pv;case 35664:return Iv;case 35665:return Lv;case 35666:return Dv;case 35674:return Fv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Vv;case 36294:return Gv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}var Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}},Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jv(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Am(n,e){n.seq.push(e),n.map[e.id]=e}function Kv(n,e,t){let i=n.name,s=i.length;for(Dh.lastIndex=0;;){let r=Dh.exec(i),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Am(t,c===void 0?new Nh(o,n,e):new Oh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Bh(o),Am(t,d)),t=d}}}var Ma=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Kv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Em(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $v=37297,jv=0;function Qv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Cm=new rt;function ey(n){mt._getMatrix(Cm,mt.workingColorSpace,n);let e=`mat3( ${Cm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case so:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qv(n.getShaderSource(e),o)}else return r}function ty(n,e){let t=ey(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ny={[lh]:"Linear",[ch]:"Reinhard",[fh]:"Cineon",[uh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[hh]:"Custom"};function iy(n,e){let t=ny[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _f=new k;function sy(){mt.getLuminanceCoefficients(_f);let n=_f.x.toFixed(4),e=_f.y.toFixed(4),t=_f.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ry(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function ay(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function oy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Bo(n){return n!==""}function Pm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Im(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(n){return n.replace(ly,fy)}var cy=new Map;function fy(n,e){let t=ot[e];if(t===void 0){let i=cy.get(e);if(i!==void 0)t=ot[i],$e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kh(t)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(n){return n.replace(uy,hy)}function hy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var dy={[Ro]:"SHADOWMAP_TYPE_PCF",[ga]:"SHADOWMAP_TYPE_VSM"};function py(n){return dy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var my={[Vs]:"ENVMAP_TYPE_CUBE",[Tr]:"ENVMAP_TYPE_CUBE",[Po]:"ENVMAP_TYPE_CUBE_UV"};function gy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":my[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var xy={[Tr]:"ENVMAP_MODE_REFRACTION"};function _y(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":xy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vy={[oh]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function yy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vy[n.combine]||"ENVMAP_BLENDING_NONE"}function My(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function by(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=py(t),c=gy(t),f=_y(t),d=yy(t),h=My(t),u=ry(t),g=ay(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bo).join(`
`),p.length>0&&(p+=`
`)):(m=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),p=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ot.tonemapping_pars_fragment:"",t.toneMapping!==Si?iy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,ty("linearToOutputTexel",t.outputColorSpace),sy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),a=kh(a),a=Pm(a,t),a=Im(a,t),o=kh(o),o=Pm(o,t),o=Im(o,t),a=Lm(a),o=Lm(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+a,M=v+p+o,T=Em(s,s.VERTEX_SHADER,y),b=Em(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(E){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(T)||"",P=s.getShaderInfoLog(b)||"",I=U.trim(),N=C.trim(),B=P.trim(),q=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,b);else{let W=Rm(s,T,"vertex"),Y=Rm(s,b,"fragment");Je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+W+`
`+Y)}else I!==""?$e("WebGLProgram: Program Info Log:",I):(N===""||B==="")&&(G=!1);G&&(E.diagnostics={runnable:q,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(T),s.deleteShader(b),_=new Ma(s,x),S=oy(s,x)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,$v)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var Sy=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vh(e),t.set(e,i)),i}},Vh=class{constructor(e){this.id=Sy++,this.code=e,this.usedTimes=0}};function wy(n,e,t,i,s,r){let a=new co,o=new zh,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,h=i.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,S,L,E,U){let C=E.fog,P=U.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||I,N),q=B&&B.mapping===Po?B.image.height:null,G=u[_.type];_.precision!==null&&(h=i.getMaxPrecision(_.precision),h!==_.precision&&$e("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=W!==void 0?W.length:0,te=0;P.morphAttributes.position!==void 0&&(te=1),P.morphAttributes.normal!==void 0&&(te=2),P.morphAttributes.color!==void 0&&(te=3);let oe,Ie,Ee,Z;if(G){let bt=Ki[G];oe=bt.vertexShader,Ie=bt.fragmentShader}else oe=_.vertexShader,Ie=_.fragmentShader,o.update(_),Ee=o.getVertexShaderID(_),Z=o.getFragmentShaderID(_);let re=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),Se=U.isInstancedMesh===!0,Me=U.isBatchedMesh===!0,de=!!_.map,it=!!_.matcap,We=!!B,le=!!_.aoMap,ue=!!_.lightMap,ce=!!_.bumpMap,pe=!!_.normalMap,O=!!_.displacementMap,ze=!!_.emissiveMap,he=!!_.metalnessMap,Fe=!!_.roughnessMap,ge=_.anisotropy>0,D=_.clearcoat>0,A=_.dispersion>0,z=_.iridescence>0,$=_.sheen>0,ae=_.transmission>0,ee=ge&&!!_.anisotropyMap,Ue=D&&!!_.clearcoatMap,xe=D&&!!_.clearcoatNormalMap,Ge=D&&!!_.clearcoatRoughnessMap,ye=z&&!!_.iridescenceMap,fe=z&&!!_.iridescenceThicknessMap,se=$&&!!_.sheenColorMap,be=$&&!!_.sheenRoughnessMap,Le=!!_.specularMap,we=!!_.specularColorMap,Qe=!!_.specularIntensityMap,V=ae&&!!_.transmissionMap,_e=ae&&!!_.thicknessMap,ve=!!_.gradientMap,Oe=!!_.alphaMap,me=_.alphaTest>0,ie=!!_.alphaHash,ke=!!_.extensions,tt=Si;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(tt=n.toneMapping);let Ft={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:Ie,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Me,batchingColor:Me&&U._colorsTexture!==null,instancing:Se,instancingColor:Se&&U.instanceColor!==null,instancingMorph:Se&&U.morphTexture!==null,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:gr,alphaToCoverage:!!_.alphaToCoverage,map:de,matcap:it,envMap:We,envMapMode:We&&B.mapping,envMapCubeUVHeight:q,aoMap:le,lightMap:ue,bumpMap:ce,normalMap:pe,displacementMap:O,emissiveMap:ze,normalMapObjectSpace:pe&&_.normalMapType===jp,normalMapTangentSpace:pe&&_.normalMapType===$p,metalnessMap:he,roughnessMap:Fe,anisotropy:ge,anisotropyMap:ee,clearcoat:D,clearcoatMap:Ue,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ge,dispersion:A,iridescence:z,iridescenceMap:ye,iridescenceThicknessMap:fe,sheen:$,sheenColorMap:se,sheenRoughnessMap:be,specularMap:Le,specularColorMap:we,specularIntensityMap:Qe,transmission:ae,transmissionMap:V,thicknessMap:_e,gradientMap:ve,opaque:_.transparent===!1&&_.blending===dr&&_.alphaToCoverage===!1,alphaMap:Oe,alphaTest:me,alphaHash:ie,combine:_.combine,mapUv:de&&g(_.map.channel),aoMapUv:le&&g(_.aoMap.channel),lightMapUv:ue&&g(_.lightMap.channel),bumpMapUv:ce&&g(_.bumpMap.channel),normalMapUv:pe&&g(_.normalMap.channel),displacementMapUv:O&&g(_.displacementMap.channel),emissiveMapUv:ze&&g(_.emissiveMap.channel),metalnessMapUv:he&&g(_.metalnessMap.channel),roughnessMapUv:Fe&&g(_.roughnessMap.channel),anisotropyMapUv:ee&&g(_.anisotropyMap.channel),clearcoatMapUv:Ue&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(_.sheenRoughnessMap.channel),specularMapUv:Le&&g(_.specularMap.channel),specularColorMapUv:we&&g(_.specularColorMap.channel),specularIntensityMapUv:Qe&&g(_.specularIntensityMap.channel),transmissionMapUv:V&&g(_.transmissionMap.channel),thicknessMapUv:_e&&g(_.thicknessMap.channel),alphaMapUv:Oe&&g(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pe||ge),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(de||Oe),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:U.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:de&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===Ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&_.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(S,_),v(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let S=u[_.type],L;if(S){let E=Ki[S];L=pm.clone(E.uniforms)}else L=_.uniforms;return L}function M(_,S){let L=f.get(S);return L!==void 0?++L.usedTimes:(L=new by(n,S,_,s),c.push(L),f.set(S,L)),L}function T(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:w}}function Ty(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ay(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Um(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,g,x,m,p){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:u,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},n[e]=v):(v.id=h.id,v.object=h,v.geometry=u,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=p),e++,v}function l(h,u,g,x,m,p){let v=o(h,u,g,x,m,p);g.transmission>0?i.push(v):g.transparent===!0?s.push(v):t.push(v)}function c(h,u,g,x,m,p){let v=o(h,u,g,x,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function f(h,u){t.length>1&&t.sort(h||Ay),i.length>1&&i.sort(u||Fm),s.length>1&&s.sort(u||Fm)}function d(){for(let h=e,u=n.length;h<u;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Ey(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Um,n.set(i,[a])):s>=r.length?(a=new Um,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new pt};break;case"SpotLight":t={position:new k,direction:new k,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Ry(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Py=0;function Iy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ly(n){let e=new Cy,t=Ry(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new Ct,a=new Ct;function o(c){let f=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,v=0,y=0,M=0,T=0,b=0,w=0;c.sort(Iy);for(let S=0,L=c.length;S<L;S++){let E=c[S],U=E.color,C=E.intensity,P=E.distance,I=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ar?I=E.shadow.map.texture:I=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)f+=U.r*C,d+=U.g*C,h+=U.b*C;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],C);w++}else if(E.isDirectionalLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,q=t.get(E);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[u]=q,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=E.shadow.matrix,v++}i.directional[u]=N,u++}else if(E.isSpotLight){let N=e.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(U).multiplyScalar(C),N.distance=P,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[x]=N;let B=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,B.updateMatrices(E),E.castShadow&&b++),i.spotLightMatrix[x]=B.matrix,E.castShadow){let q=t.get(E);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=I,M++}x++}else if(E.isRectAreaLight){let N=e.get(E);N.color.copy(U).multiplyScalar(C),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=N,m++}else if(E.isPointLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let B=E.shadow,q=t.get(E);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=E.shadow.matrix,y++}i.point[g]=N,g++}else if(E.isHemisphereLight){let N=e.get(E);N.skyColor.copy(E.color).multiplyScalar(C),N.groundColor.copy(E.groundColor).multiplyScalar(C),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;let _=i.hash;(_.directionalLength!==u||_.pointLength!==g||_.spotLength!==x||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==v||_.numPointShadows!==y||_.numSpotShadows!==M||_.numSpotMaps!==T||_.numLightProbes!==w)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,_.directionalLength=u,_.pointLength=g,_.spotLength=x,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=v,_.numPointShadows=y,_.numSpotShadows=M,_.numSpotMaps=T,_.numLightProbes=w,i.version=Py++)}function l(c,f){let d=0,h=0,u=0,g=0,x=0,m=f.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Nm(n){let e=new Ly(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Dy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Nm(n),e.set(s,[o])):r>=a.length?(o=new Nm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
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
}`,Ny=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Oy=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Om=new Ct,Oo=new k,Fh=new k;function By(n,e,t){let i=new po,s=new Te,r=new Te,a=new kt,o=new hc,l=new dc,c={},f=t.maxTextureSize,d={[us]:Ln,[Ln]:us,[mn]:mn},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Fy,fragmentShader:Uy}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let g=new Rn;g.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let p=this.type;this.render=function(b,w,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Cp&&($e("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ro);let S=n.getRenderTarget(),L=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),U=n.state;U.setBlending(qi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let C=p!==this.type;C&&w.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=b.length;P<I;P++){let N=b[P],B=N.shadow;if(B===void 0){$e("WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||C===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ga){if(N.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Cn(s.x,s.y,{format:Ar,type:Zi,minFilter:nn,magFilter:nn,generateMipmaps:!1}),B.map.texture.name=N.name+".shadowMap",B.map.depthTexture=new Wi(s.x,s.y,li),B.map.depthTexture.name=N.name+".shadowMapDepth",B.map.depthTexture.format=zi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn}else N.isPointLight?(B.map=new yf(s.x),B.map.depthTexture=new rc(s.x,Qn)):(B.map=new Cn(s.x,s.y),B.map.depthTexture=new Wi(s.x,s.y,Qn)),B.map.depthTexture.name=N.name+".shadowMap",B.map.depthTexture.format=zi,this.type===Ro?(B.map.depthTexture.compareFunction=G?gf:mf,B.map.depthTexture.minFilter=nn,B.map.depthTexture.magFilter=nn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn);B.camera.updateProjectionMatrix()}let W=B.map.isWebGLCubeRenderTarget?6:1;for(let Y=0;Y<W;Y++){if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(B.map),n.clear());let te=B.getViewport(Y);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),U.viewport(a)}if(N.isPointLight){let te=B.camera,oe=B.matrix,Ie=N.distance||te.far;Ie!==te.far&&(te.far=Ie,te.updateProjectionMatrix()),Oo.setFromMatrixPosition(N.matrixWorld),te.position.copy(Oo),Fh.copy(te.position),Fh.add(Ny[Y]),te.up.copy(Oy[Y]),te.lookAt(Fh),te.updateMatrixWorld(),oe.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Om.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Om,te.coordinateSystem,te.reversedDepth)}else B.updateMatrices(N);i=B.getFrustum(),M(w,_,B.camera,N,this.type)}B.isPointLightShadow!==!0&&this.type===ga&&v(B,_),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,L,E)};function v(b,w){let _=e.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Cn(s.x,s.y,{format:Ar,type:Zi})),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,_,h,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,_,u,x,null)}function y(b,w,_,S){let L=null,E=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)L=E;else if(L=_.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let U=L.uuid,C=w.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let I=P[C];I===void 0&&(I=L.clone(),P[C]=I,w.addEventListener("dispose",T)),L=I}if(L.visible=w.visible,L.wireframe=w.wireframe,S===ga?L.side=w.shadowSide!==null?w.shadowSide:w.side:L.side=w.shadowSide!==null?w.shadowSide:d[w.side],L.alphaMap=w.alphaMap,L.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,L.map=w.map,L.clipShadows=w.clipShadows,L.clippingPlanes=w.clippingPlanes,L.clipIntersection=w.clipIntersection,L.displacementMap=w.displacementMap,L.displacementScale=w.displacementScale,L.displacementBias=w.displacementBias,L.wireframeLinewidth=w.wireframeLinewidth,L.linewidth=w.linewidth,_.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let U=n.properties.get(L);U.light=_}return L}function M(b,w,_,S,L){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ga)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let C=e.update(b),P=b.material;if(Array.isArray(P)){let I=C.groups;for(let N=0,B=I.length;N<B;N++){let q=I[N],G=P[q.materialIndex];if(G&&G.visible){let W=y(b,G,S,L);b.onBeforeShadow(n,b,w,_,C,W,q),n.renderBufferDirect(_,null,C,W,b,q),b.onAfterShadow(n,b,w,_,C,W,q)}}}else if(P.visible){let I=y(b,P,S,L);b.onBeforeShadow(n,b,w,_,C,I,null),n.renderBufferDirect(_,null,C,I,b,null),b.onAfterShadow(n,b,w,_,C,I,null)}}let U=b.children;for(let C=0,P=U.length;C<P;C++)M(U[C],w,_,S,L)}function T(b){b.target.removeEventListener("dispose",T);for(let _ in c){let S=c[_],L=b.target.uuid;L in S&&(S[L].dispose(),delete S[L])}}}function ky(n,e){function t(){let V=!1,_e=new kt,ve=null,Oe=new kt(0,0,0,0);return{setMask:function(me){ve!==me&&!V&&(n.colorMask(me,me,me,me),ve=me)},setLocked:function(me){V=me},setClear:function(me,ie,ke,tt,Ft){Ft===!0&&(me*=tt,ie*=tt,ke*=tt),_e.set(me,ie,ke,tt),Oe.equals(_e)===!1&&(n.clearColor(me,ie,ke,tt),Oe.copy(_e))},reset:function(){V=!1,ve=null,Oe.set(-1,0,0,0)}}}function i(){let V=!1,_e=!1,ve=null,Oe=null,me=null;return{setReversed:function(ie){if(_e!==ie){let ke=e.get("EXT_clip_control");ie?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),_e=ie;let tt=me;me=null,this.setClear(tt)}},getReversed:function(){return _e},setTest:function(ie){ie?re(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(ie){ve!==ie&&!V&&(n.depthMask(ie),ve=ie)},setFunc:function(ie){if(_e&&(ie=lm[ie]),Oe!==ie){switch(ie){case Xl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case Kl:n.depthFunc(n.GREATER);break;case $l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=ie}},setLocked:function(ie){V=ie},setClear:function(ie){me!==ie&&(me=ie,_e&&(ie=1-ie),n.clearDepth(ie))},reset:function(){V=!1,ve=null,Oe=null,me=null,_e=!1}}}function s(){let V=!1,_e=null,ve=null,Oe=null,me=null,ie=null,ke=null,tt=null,Ft=null;return{setTest:function(bt){V||(bt?re(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(bt){_e!==bt&&!V&&(n.stencilMask(bt),_e=bt)},setFunc:function(bt,Qi,es){(ve!==bt||Oe!==Qi||me!==es)&&(n.stencilFunc(bt,Qi,es),ve=bt,Oe=Qi,me=es)},setOp:function(bt,Qi,es){(ie!==bt||ke!==Qi||tt!==es)&&(n.stencilOp(bt,Qi,es),ie=bt,ke=Qi,tt=es)},setLocked:function(bt){V=bt},setClear:function(bt){Ft!==bt&&(n.clearStencil(bt),Ft=bt)},reset:function(){V=!1,_e=null,ve=null,Oe=null,me=null,ie=null,ke=null,tt=null,Ft=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,u=[],g=null,x=!1,m=null,p=null,v=null,y=null,M=null,T=null,b=null,w=new pt(0,0,0),_=0,S=!1,L=null,E=null,U=null,C=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),N=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),N=B>=2);let G=null,W={},Y=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),oe=new kt().fromArray(Y),Ie=new kt().fromArray(te);function Ee(V,_e,ve,Oe){let me=new Uint8Array(4),ie=n.createTexture();n.bindTexture(V,ie),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ve;ke++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(_e+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ie}let Z={};Z[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(n.DEPTH_TEST),a.setFunc(pr),ce(!1),pe(ih),re(n.CULL_FACE),le(qi);function re(V){f[V]!==!0&&(n.enable(V),f[V]=!0)}function ne(V){f[V]!==!1&&(n.disable(V),f[V]=!1)}function Se(V,_e){return d[V]!==_e?(n.bindFramebuffer(V,_e),d[V]=_e,V===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=_e),V===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function Me(V,_e){let ve=u,Oe=!1;if(V){ve=h.get(_e),ve===void 0&&(ve=[],h.set(_e,ve));let me=V.textures;if(ve.length!==me.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,ke=me.length;ie<ke;ie++)ve[ie]=n.COLOR_ATTACHMENT0+ie;ve.length=me.length,Oe=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(ve)}function de(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let it={[Us]:n.FUNC_ADD,[Pp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};it[Lp]=n.MIN,it[Dp]=n.MAX;let We={[Fp]:n.ZERO,[Up]:n.ONE,[Np]:n.SRC_COLOR,[Hl]:n.SRC_ALPHA,[Gp]:n.SRC_ALPHA_SATURATE,[zp]:n.DST_COLOR,[Bp]:n.DST_ALPHA,[Op]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[Vp]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[Hp]:n.CONSTANT_COLOR,[Wp]:n.ONE_MINUS_CONSTANT_COLOR,[Xp]:n.CONSTANT_ALPHA,[qp]:n.ONE_MINUS_CONSTANT_ALPHA};function le(V,_e,ve,Oe,me,ie,ke,tt,Ft,bt){if(V===qi){x===!0&&(ne(n.BLEND),x=!1);return}if(x===!1&&(re(n.BLEND),x=!0),V!==Rp){if(V!==m||bt!==S){if((p!==Us||M!==Us)&&(n.blendEquation(n.FUNC_ADD),p=Us,M=Us),bt)switch(V){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFunc(n.ONE,n.ONE);break;case rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",V);break}else switch(V){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rh:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",V);break}v=null,y=null,T=null,b=null,w.set(0,0,0),_=0,m=V,S=bt}return}me=me||_e,ie=ie||ve,ke=ke||Oe,(_e!==p||me!==M)&&(n.blendEquationSeparate(it[_e],it[me]),p=_e,M=me),(ve!==v||Oe!==y||ie!==T||ke!==b)&&(n.blendFuncSeparate(We[ve],We[Oe],We[ie],We[ke]),v=ve,y=Oe,T=ie,b=ke),(tt.equals(w)===!1||Ft!==_)&&(n.blendColor(tt.r,tt.g,tt.b,Ft),w.copy(tt),_=Ft),m=V,S=!1}function ue(V,_e){V.side===mn?ne(n.CULL_FACE):re(n.CULL_FACE);let ve=V.side===Ln;_e&&(ve=!ve),ce(ve),V.blending===dr&&V.transparent===!1?le(qi):le(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Oe=V.stencilWrite;o.setTest(Oe),Oe&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ze(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(V){L!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),L=V)}function pe(V){V!==Ap?(re(n.CULL_FACE),V!==E&&(V===ih?n.cullFace(n.BACK):V===Ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),E=V}function O(V){V!==U&&(N&&n.lineWidth(V),U=V)}function ze(V,_e,ve){V?(re(n.POLYGON_OFFSET_FILL),(C!==_e||P!==ve)&&(C=_e,P=ve,a.getReversed()&&(_e=-_e),n.polygonOffset(_e,ve))):ne(n.POLYGON_OFFSET_FILL)}function he(V){V?re(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function Fe(V){V===void 0&&(V=n.TEXTURE0+I-1),G!==V&&(n.activeTexture(V),G=V)}function ge(V,_e,ve){ve===void 0&&(G===null?ve=n.TEXTURE0+I-1:ve=G);let Oe=W[ve];Oe===void 0&&(Oe={type:void 0,texture:void 0},W[ve]=Oe),(Oe.type!==V||Oe.texture!==_e)&&(G!==ve&&(n.activeTexture(ve),G=ve),n.bindTexture(V,_e||Z[V]),Oe.type=V,Oe.texture=_e)}function D(){let V=W[G];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function $(){try{n.texSubImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function ae(){try{n.texSubImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function xe(){try{n.texStorage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function Ge(){try{n.texStorage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function ye(){try{n.texImage2D(...arguments)}catch(V){Je("WebGLState:",V)}}function fe(){try{n.texImage3D(...arguments)}catch(V){Je("WebGLState:",V)}}function se(V){oe.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),oe.copy(V))}function be(V){Ie.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Ie.copy(V))}function Le(V,_e){let ve=c.get(_e);ve===void 0&&(ve=new WeakMap,c.set(_e,ve));let Oe=ve.get(V);Oe===void 0&&(Oe=n.getUniformBlockIndex(_e,V.name),ve.set(V,Oe))}function we(V,_e){let Oe=c.get(_e).get(V);l.get(_e)!==Oe&&(n.uniformBlockBinding(_e,Oe,V.__bindingPointIndex),l.set(_e,Oe))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},G=null,W={},d={},h=new WeakMap,u=[],g=null,x=!1,m=null,p=null,v=null,y=null,M=null,T=null,b=null,w=new pt(0,0,0),_=0,S=!1,L=null,E=null,U=null,C=null,P=null,oe.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:ne,bindFramebuffer:Se,drawBuffers:Me,useProgram:de,setBlending:le,setMaterial:ue,setFlipSided:ce,setCullFace:pe,setLineWidth:O,setPolygonOffset:ze,setScissorTest:he,activeTexture:Fe,bindTexture:ge,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:z,texImage2D:ye,texImage3D:fe,updateUBOMapping:Le,uniformBlockBinding:we,texStorage2D:xe,texStorage3D:Ge,texSubImage2D:$,texSubImage3D:ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ue,scissor:se,viewport:be,reset:Qe}}function zy(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,f=new WeakMap,d,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return u?new OffscreenCanvas(D,A):ao("canvas")}function x(D,A,z){let $=1,ae=ge(D);if((ae.width>z||ae.height>z)&&($=z/Math.max(ae.width,ae.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ee=Math.floor($*ae.width),Ue=Math.floor($*ae.height);d===void 0&&(d=g(ee,Ue));let xe=A?g(ee,Ue):d;return xe.width=ee,xe.height=Ue,xe.getContext("2d").drawImage(D,0,0,ee,Ue),$e("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ue+")."),xe}else return"data"in D&&$e("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,A,z,$,ae=!1){if(D!==null){if(n[D]!==void 0)return n[D];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ee=A;if(A===n.RED&&(z===n.FLOAT&&(ee=n.R32F),z===n.HALF_FLOAT&&(ee=n.R16F),z===n.UNSIGNED_BYTE&&(ee=n.R8)),A===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.R8UI),z===n.UNSIGNED_SHORT&&(ee=n.R16UI),z===n.UNSIGNED_INT&&(ee=n.R32UI),z===n.BYTE&&(ee=n.R8I),z===n.SHORT&&(ee=n.R16I),z===n.INT&&(ee=n.R32I)),A===n.RG&&(z===n.FLOAT&&(ee=n.RG32F),z===n.HALF_FLOAT&&(ee=n.RG16F),z===n.UNSIGNED_BYTE&&(ee=n.RG8)),A===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RG8UI),z===n.UNSIGNED_SHORT&&(ee=n.RG16UI),z===n.UNSIGNED_INT&&(ee=n.RG32UI),z===n.BYTE&&(ee=n.RG8I),z===n.SHORT&&(ee=n.RG16I),z===n.INT&&(ee=n.RG32I)),A===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),z===n.UNSIGNED_INT&&(ee=n.RGB32UI),z===n.BYTE&&(ee=n.RGB8I),z===n.SHORT&&(ee=n.RGB16I),z===n.INT&&(ee=n.RGB32I)),A===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),z===n.UNSIGNED_INT&&(ee=n.RGBA32UI),z===n.BYTE&&(ee=n.RGBA8I),z===n.SHORT&&(ee=n.RGBA16I),z===n.INT&&(ee=n.RGBA32I)),A===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),A===n.RGBA){let Ue=ae?so:mt.getTransfer($);z===n.FLOAT&&(ee=n.RGBA32F),z===n.HALF_FLOAT&&(ee=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ee=Ue===yt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(D,A){let z;return D?A===null||A===Qn||A===_a?z=n.DEPTH24_STENCIL8:A===li?z=n.DEPTH32F_STENCIL8:A===xa&&(z=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qn||A===_a?z=n.DEPTH_COMPONENT24:A===li?z=n.DEPTH_COMPONENT32F:A===xa&&(z=n.DEPTH_COMPONENT16),z}function T(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==fn&&D.minFilter!==nn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function b(D){let A=D.target;A.removeEventListener("dispose",b),_(A),A.isVideoTexture&&f.delete(A)}function w(D){let A=D.target;A.removeEventListener("dispose",w),L(A)}function _(D){let A=i.get(D);if(A.__webglInit===void 0)return;let z=D.source,$=h.get(z);if($){let ae=$[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(D),Object.keys($).length===0&&h.delete(z)}i.remove(D)}function S(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let z=D.source,$=h.get(z);delete $[A.__cacheKey],a.memory.textures--}function L(D){let A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let ae=0;ae<A.__webglFramebuffer[$].length;ae++)n.deleteFramebuffer(A.__webglFramebuffer[$][ae]);else n.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)n.deleteFramebuffer(A.__webglFramebuffer[$]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let z=D.textures;for(let $=0,ae=z.length;$<ae;$++){let ee=i.get(z[$]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(z[$])}i.remove(D)}let E=0;function U(){E=0}function C(){let D=E;return D>=s.maxTextures&&$e("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),E+=1,D}function P(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function I(D,A){let z=i.get(D);if(D.isVideoTexture&&he(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&z.__version!==D.version){let $=D.image;if($===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,D,A);return}}else D.isExternalTexture&&(z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+A)}function N(D,A){let z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){Z(z,D,A);return}else D.isExternalTexture&&(z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+A)}function B(D,A){let z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){Z(z,D,A);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+A)}function q(D,A){let z=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&z.__version!==D.version){re(z,D,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+A)}let G={[mr]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},W={[fn]:n.NEAREST,[Jp]:n.NEAREST_MIPMAP_NEAREST,[Io]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},Y={[Qp]:n.NEVER,[sm]:n.ALWAYS,[em]:n.LESS,[mf]:n.LEQUAL,[tm]:n.EQUAL,[gf]:n.GEQUAL,[nm]:n.GREATER,[im]:n.NOTEQUAL};function te(D,A){if(A.type===li&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===nn||A.magFilter===Cc||A.magFilter===Io||A.magFilter===Yi||A.minFilter===nn||A.minFilter===Cc||A.minFilter===Io||A.minFilter===Yi)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,G[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,G[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,G[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,W[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,W[A.minFilter]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Y[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fn||A.minFilter!==Io&&A.minFilter!==Yi||A.type===li&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function oe(D,A){let z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",b));let $=A.source,ae=h.get($);ae===void 0&&(ae={},h.set($,ae));let ee=P(A);if(ee!==D.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ae[ee].usedTimes++;let Ue=ae[D.__cacheKey];Ue!==void 0&&(ae[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(A)),D.__cacheKey=ee,D.__webglTexture=ae[ee].texture}return z}function Ie(D,A,z){return Math.floor(Math.floor(D/z)/A)}function Ee(D,A,z,$){let ee=D.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,z,$,A.data);else{ee.sort((fe,se)=>fe.start-se.start);let Ue=0;for(let fe=1;fe<ee.length;fe++){let se=ee[Ue],be=ee[fe],Le=se.start+se.count,we=Ie(be.start,A.width,4),Qe=Ie(se.start,A.width,4);be.start<=Le+1&&we===Qe&&Ie(be.start+be.count-1,A.width,4)===we?se.count=Math.max(se.count,be.start+be.count-se.start):(++Ue,ee[Ue]=be)}ee.length=Ue+1;let xe=n.getParameter(n.UNPACK_ROW_LENGTH),Ge=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let fe=0,se=ee.length;fe<se;fe++){let be=ee[fe],Le=Math.floor(be.start/4),we=Math.ceil(be.count/4),Qe=Le%A.width,V=Math.floor(Le/A.width),_e=we,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,Qe,V,_e,ve,z,$,A.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function Z(D,A,z){let $=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=n.TEXTURE_3D);let ae=oe(D,A),ee=A.source;t.bindTexture($,D.__webglTexture,n.TEXTURE0+z);let Ue=i.get(ee);if(ee.version!==Ue.__version||ae===!0){t.activeTexture(n.TEXTURE0+z);let xe=mt.getPrimaries(mt.workingColorSpace),Ge=A.colorSpace===ps?null:mt.getPrimaries(A.colorSpace),ye=A.colorSpace===ps||xe===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let fe=x(A.image,!1,s.maxTextureSize);fe=Fe(A,fe);let se=r.convert(A.format,A.colorSpace),be=r.convert(A.type),Le=y(A.internalFormat,se,be,A.colorSpace,A.isVideoTexture);te($,A);let we,Qe=A.mipmaps,V=A.isVideoTexture!==!0,_e=Ue.__version===void 0||ae===!0,ve=ee.dataReady,Oe=T(A,fe);if(A.isDepthTexture)Le=M(A.format===Gs,A.type),_e&&(V?t.texStorage2D(n.TEXTURE_2D,1,Le,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,Le,fe.width,fe.height,0,se,be,null));else if(A.isDataTexture)if(Qe.length>0){V&&_e&&t.texStorage2D(n.TEXTURE_2D,Oe,Le,Qe[0].width,Qe[0].height);for(let me=0,ie=Qe.length;me<ie;me++)we=Qe[me],V?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,we.width,we.height,se,be,we.data):t.texImage2D(n.TEXTURE_2D,me,Le,we.width,we.height,0,se,be,we.data);A.generateMipmaps=!1}else V?(_e&&t.texStorage2D(n.TEXTURE_2D,Oe,Le,fe.width,fe.height),ve&&Ee(A,fe,se,be)):t.texImage2D(n.TEXTURE_2D,0,Le,fe.width,fe.height,0,se,be,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,Le,Qe[0].width,Qe[0].height,fe.depth);for(let me=0,ie=Qe.length;me<ie;me++)if(we=Qe[me],A.format!==zn)if(se!==null)if(V){if(ve)if(A.layerUpdates.size>0){let ke=Ch(we.width,we.height,A.format,A.type);for(let tt of A.layerUpdates){let Ft=we.data.subarray(tt*ke/we.data.BYTES_PER_ELEMENT,(tt+1)*ke/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,tt,we.width,we.height,1,se,Ft)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,we.width,we.height,fe.depth,se,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Le,we.width,we.height,fe.depth,0,we.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,we.width,we.height,fe.depth,se,be,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Le,we.width,we.height,fe.depth,0,se,be,we.data)}else{V&&_e&&t.texStorage2D(n.TEXTURE_2D,Oe,Le,Qe[0].width,Qe[0].height);for(let me=0,ie=Qe.length;me<ie;me++)we=Qe[me],A.format!==zn?se!==null?V?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,we.width,we.height,se,we.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Le,we.width,we.height,0,we.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,we.width,we.height,se,be,we.data):t.texImage2D(n.TEXTURE_2D,me,Le,we.width,we.height,0,se,be,we.data)}else if(A.isDataArrayTexture)if(V){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,Le,fe.width,fe.height,fe.depth),ve)if(A.layerUpdates.size>0){let me=Ch(fe.width,fe.height,A.format,A.type);for(let ie of A.layerUpdates){let ke=fe.data.subarray(ie*me/fe.data.BYTES_PER_ELEMENT,(ie+1)*me/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,fe.width,fe.height,1,se,be,ke)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,se,be,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,fe.width,fe.height,fe.depth,0,se,be,fe.data);else if(A.isData3DTexture)V?(_e&&t.texStorage3D(n.TEXTURE_3D,Oe,Le,fe.width,fe.height,fe.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,se,be,fe.data)):t.texImage3D(n.TEXTURE_3D,0,Le,fe.width,fe.height,fe.depth,0,se,be,fe.data);else if(A.isFramebufferTexture){if(_e)if(V)t.texStorage2D(n.TEXTURE_2D,Oe,Le,fe.width,fe.height);else{let me=fe.width,ie=fe.height;for(let ke=0;ke<Oe;ke++)t.texImage2D(n.TEXTURE_2D,ke,Le,me,ie,0,se,be,null),me>>=1,ie>>=1}}else if(Qe.length>0){if(V&&_e){let me=ge(Qe[0]);t.texStorage2D(n.TEXTURE_2D,Oe,Le,me.width,me.height)}for(let me=0,ie=Qe.length;me<ie;me++)we=Qe[me],V?ve&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,se,be,we):t.texImage2D(n.TEXTURE_2D,me,Le,se,be,we);A.generateMipmaps=!1}else if(V){if(_e){let me=ge(fe);t.texStorage2D(n.TEXTURE_2D,Oe,Le,me.width,me.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,be,fe)}else t.texImage2D(n.TEXTURE_2D,0,Le,se,be,fe);m(A)&&p($),Ue.__version=ee.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function re(D,A,z){if(A.image.length!==6)return;let $=oe(D,A),ae=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+z);let ee=i.get(ae);if(ae.version!==ee.__version||$===!0){t.activeTexture(n.TEXTURE0+z);let Ue=mt.getPrimaries(mt.workingColorSpace),xe=A.colorSpace===ps?null:mt.getPrimaries(A.colorSpace),Ge=A.colorSpace===ps||Ue===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,se=[];for(let ie=0;ie<6;ie++)!ye&&!fe?se[ie]=x(A.image[ie],!0,s.maxCubemapSize):se[ie]=fe?A.image[ie].image:A.image[ie],se[ie]=Fe(A,se[ie]);let be=se[0],Le=r.convert(A.format,A.colorSpace),we=r.convert(A.type),Qe=y(A.internalFormat,Le,we,A.colorSpace),V=A.isVideoTexture!==!0,_e=ee.__version===void 0||$===!0,ve=ae.dataReady,Oe=T(A,be);te(n.TEXTURE_CUBE_MAP,A);let me;if(ye){V&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,Qe,be.width,be.height);for(let ie=0;ie<6;ie++){me=se[ie].mipmaps;for(let ke=0;ke<me.length;ke++){let tt=me[ke];A.format!==zn?Le!==null?V?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ke,0,0,tt.width,tt.height,Le,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ke,Qe,tt.width,tt.height,0,tt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ke,0,0,tt.width,tt.height,Le,we,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ke,Qe,tt.width,tt.height,0,Le,we,tt.data)}}}else{if(me=A.mipmaps,V&&_e){me.length>0&&Oe++;let ie=ge(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,Qe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(fe){V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,se[ie].width,se[ie].height,Le,we,se[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Qe,se[ie].width,se[ie].height,0,Le,we,se[ie].data);for(let ke=0;ke<me.length;ke++){let Ft=me[ke].image[ie].image;V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ke+1,0,0,Ft.width,Ft.height,Le,we,Ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ke+1,Qe,Ft.width,Ft.height,0,Le,we,Ft.data)}}else{V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Le,we,se[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Qe,Le,we,se[ie]);for(let ke=0;ke<me.length;ke++){let tt=me[ke];V?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ke+1,0,0,Le,we,tt.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ke+1,Qe,Le,we,tt.image[ie])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),ee.__version=ae.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ne(D,A,z,$,ae,ee){let Ue=r.convert(z.format,z.colorSpace),xe=r.convert(z.type),Ge=y(z.internalFormat,Ue,xe,z.colorSpace),ye=i.get(A),fe=i.get(z);if(fe.__renderTarget=A,!ye.__hasExternalTextures){let se=Math.max(1,A.width>>ee),be=Math.max(1,A.height>>ee);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,Ge,se,be,A.depth,0,Ue,xe,null):t.texImage2D(ae,ee,Ge,se,be,0,Ue,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),ze(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,ae,fe.__webglTexture,0,O(A)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,ae,fe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(D,A,z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let $=A.depthTexture,ae=$&&$.isDepthTexture?$.type:null,ee=M(A.stencilBuffer,ae),Ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ze(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(A),ee,A.width,A.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(A),ee,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ee,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,D)}else{let $=A.textures;for(let ae=0;ae<$.length;ae++){let ee=$[ae],Ue=r.convert(ee.format,ee.colorSpace),xe=r.convert(ee.type),Ge=y(ee.internalFormat,Ue,xe,ee.colorSpace);ze(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(A),Ge,A.width,A.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(A),Ge,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ge,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(D,A,z){let $=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(A.depthTexture);if(ae.__renderTarget=A,(!ae.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),$){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,A.depthTexture.addEventListener("dispose",b)),ae.__webglTexture===void 0){ae.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),te(n.TEXTURE_CUBE_MAP,A.depthTexture);let ye=r.convert(A.depthTexture.format),fe=r.convert(A.depthTexture.type),se;A.depthTexture.format===zi?se=n.DEPTH_COMPONENT24:A.depthTexture.format===Gs&&(se=n.DEPTH24_STENCIL8);for(let be=0;be<6;be++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,se,A.width,A.height,0,ye,fe,null)}}else I(A.depthTexture,0);let ee=ae.__webglTexture,Ue=O(A),xe=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,Ge=A.depthTexture.format===Gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===zi)ze(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ge,xe,ee,0,Ue):n.framebufferTexture2D(n.FRAMEBUFFER,Ge,xe,ee,0);else if(A.depthTexture.format===Gs)ze(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ge,xe,ee,0,Ue):n.framebufferTexture2D(n.FRAMEBUFFER,Ge,xe,ee,0);else throw new Error("Unknown depthTexture format")}function de(D){let A=i.get(D),z=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let $=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",ae)};$.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=$}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(z)for(let $=0;$<6;$++)Me(A.__webglFramebuffer[$],D,$);else{let $=D.texture.mipmaps;$&&$.length>0?Me(A.__webglFramebuffer[0],D,0):Me(A.__webglFramebuffer,D,0)}else if(z){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=n.createRenderbuffer(),Se(A.__webglDepthbuffer[$],D,!1);else{let ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ee)}}else{let $=D.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Se(A.__webglDepthbuffer,D,!1);else{let ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(D,A,z){let $=i.get(D);A!==void 0&&ne($.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&de(D)}function We(D){let A=D.texture,z=i.get(D),$=i.get(A);D.addEventListener("dispose",w);let ae=D.textures,ee=D.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=A.version,a.memory.textures++),ee){z.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[xe]=[];for(let Ge=0;Ge<A.mipmaps.length;Ge++)z.__webglFramebuffer[xe][Ge]=n.createFramebuffer()}else z.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let xe=0;xe<A.mipmaps.length;xe++)z.__webglFramebuffer[xe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let xe=0,Ge=ae.length;xe<Ge;xe++){let ye=i.get(ae[xe]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&ze(D)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let xe=0;xe<ae.length;xe++){let Ge=ae[xe];z.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[xe]);let ye=r.convert(Ge.format,Ge.colorSpace),fe=r.convert(Ge.type),se=y(Ge.internalFormat,ye,fe,Ge.colorSpace,D.isXRRenderTarget===!0),be=O(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,be,se,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,z.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),te(n.TEXTURE_CUBE_MAP,A);for(let xe=0;xe<6;xe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ge=0;Ge<A.mipmaps.length;Ge++)ne(z.__webglFramebuffer[xe][Ge],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge);else ne(z.__webglFramebuffer[xe],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let xe=0,Ge=ae.length;xe<Ge;xe++){let ye=ae[xe],fe=i.get(ye),se=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,fe.__webglTexture),te(se,ye),ne(z.__webglFramebuffer,D,ye,n.COLOR_ATTACHMENT0+xe,se,0),m(ye)&&p(se)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,$.__webglTexture),te(xe,A),A.mipmaps&&A.mipmaps.length>0)for(let Ge=0;Ge<A.mipmaps.length;Ge++)ne(z.__webglFramebuffer[Ge],D,A,n.COLOR_ATTACHMENT0,xe,Ge);else ne(z.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,xe,0);m(A)&&p(xe),t.unbindTexture()}D.depthBuffer&&de(D)}function le(D){let A=D.textures;for(let z=0,$=A.length;z<$;z++){let ae=A[z];if(m(ae)){let ee=v(D),Ue=i.get(ae).__webglTexture;t.bindTexture(ee,Ue),p(ee),t.unbindTexture()}}}let ue=[],ce=[];function pe(D){if(D.samples>0){if(ze(D)===!1){let A=D.textures,z=D.width,$=D.height,ae=n.COLOR_BUFFER_BIT,ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(D),xe=A.length>1;if(xe)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ge=D.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[ye]);let fe=i.get(A[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,ae,n.NEAREST),l===!0&&(ue.length=0,ce.length=0,ue.push(n.COLOR_ATTACHMENT0+ye),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ue.push(ee),ce.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ce)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[ye]);let fe=i.get(A[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function O(D){return Math.min(s.maxSamples,D.samples)}function ze(D){let A=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function he(D){let A=a.render.frame;f.get(D)!==A&&(f.set(D,A),D.update())}function Fe(D,A){let z=D.colorSpace,$=D.format,ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||z!==gr&&z!==ps&&(mt.getTransfer(z)===yt?($!==zn||ae!==jn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",z)),A}function ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=U,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=q,this.rebindTextures=it,this.setupRenderTarget=We,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Vy(n,e){function t(i,s=ps){let r,a=mt.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===Pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gh)return n.BYTE;if(i===xh)return n.SHORT;if(i===xa)return n.UNSIGNED_SHORT;if(i===Rc)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Zi)return n.HALF_FLOAT;if(i===yh)return n.ALPHA;if(i===Mh)return n.RGB;if(i===zn)return n.RGBA;if(i===zi)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===Ar)return n.RG;if(i===Fc)return n.RG_INTEGER;if(i===Uc)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===Fo||i===Uo)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Oc||i===Bc||i===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Vc||i===Gc||i===Hc||i===Wc||i===Xc||i===qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zc||i===Vc)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return r.COMPRESSED_R11_EAC;if(i===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xc)return r.COMPRESSED_RG11_EAC;if(i===qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yc||i===Zc||i===Jc||i===Kc||i===$c||i===jc||i===Qc||i===ef||i===tf||i===nf||i===sf||i===rf||i===af||i===of)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ef)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tf)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nf)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sf)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rf)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===af)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===of)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lf||i===cf||i===ff)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lf)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ff)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uf||i===hf||i===df||i===pf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===df)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_a?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:Gy,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends hs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gh,p={},v=t.getContextAttributes(),y=null,M=null,T=[],b=[],w=new Te,_=null,S=new bn;S.viewport=new kt;let L=new bn;L.viewport=new kt;let E=[S,L],U=new Tc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=T[Z];return re===void 0&&(re=new ha,T[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=T[Z];return re===void 0&&(re=new ha,T[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=T[Z];return re===void 0&&(re=new ha,T[Z]=re),re.getHandSpace()};function I(Z){let re=b.indexOf(Z.inputSource);if(re===-1)return;let ne=T[re];ne!==void 0&&(ne.update(Z.inputSource,Z.frame,c||a),ne.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<T.length;Z++){let re=b[Z];re!==null&&(b[Z]=null,T[Z].disconnect(re))}C=null,P=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(y),u=null,h=null,d=null,s=null,M=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Se=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?Gs:zi,Se=v.stencil?_a:Qn);let de={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(de),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Cn(h.textureWidth,h.textureHeight,{format:zn,type:jn,depthTexture:new Wi(h.textureWidth,h.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Cn(u.framebufferWidth,u.framebufferHeight,{format:zn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Z){for(let re=0;re<Z.removed.length;re++){let ne=Z.removed[re],Se=b.indexOf(ne);Se>=0&&(b[Se]=null,T[Se].disconnect(ne))}for(let re=0;re<Z.added.length;re++){let ne=Z.added[re],Se=b.indexOf(ne);if(Se===-1){for(let de=0;de<T.length;de++)if(de>=b.length){b.push(ne),Se=de;break}else if(b[de]===null){b[de]=ne,Se=de;break}if(Se===-1)break}let Me=T[Se];Me&&Me.connect(ne)}}let q=new k,G=new k;function W(Z,re,ne){q.setFromMatrixPosition(re.matrixWorld),G.setFromMatrixPosition(ne.matrixWorld);let Se=q.distanceTo(G),Me=re.projectionMatrix.elements,de=ne.projectionMatrix.elements,it=Me[14]/(Me[10]-1),We=Me[14]/(Me[10]+1),le=(Me[9]+1)/Me[5],ue=(Me[9]-1)/Me[5],ce=(Me[8]-1)/Me[0],pe=(de[8]+1)/de[0],O=it*ce,ze=it*pe,he=Se/(-ce+pe),Fe=he*-ce;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Fe),Z.translateZ(he),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Me[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let ge=it+he,D=We+he,A=O-Fe,z=ze+(Se-Fe),$=le*We/D*ge,ae=ue*We/D*ge;Z.projectionMatrix.makePerspective(A,z,$,ae,ge,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Y(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let re=Z.near,ne=Z.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),U.near=L.near=S.near=re,U.far=L.far=S.far=ne,(C!==U.near||P!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,P=U.far),U.layers.mask=Z.layers.mask|6,S.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Se=Z.parent,Me=U.cameras;Y(U,Se);for(let de=0;de<Me.length;de++)Y(Me[de],Se);Me.length===2?W(U,S,L):U.projectionMatrix.copy(S.projectionMatrix),te(Z,U,Se)};function te(Z,re,ne){ne===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(ne.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ec*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let oe=null;function Ie(Z,re){if(f=re.getViewerPose(c||a),g=re,f!==null){let ne=f.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Se=!1;ne.length!==U.cameras.length&&(U.cameras.length=0,Se=!0);for(let We=0;We<ne.length;We++){let le=ne[We],ue=null;if(u!==null)ue=u.getViewport(le);else{let pe=d.getViewSubImage(h,le);ue=pe.viewport,We===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let ce=E[We];ce===void 0&&(ce=new bn,ce.layers.enable(We),ce.viewport=new kt,E[We]=ce),ce.matrix.fromArray(le.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(le.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ue.x,ue.y,ue.width,ue.height),We===0&&(U.matrix.copy(ce.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Se===!0&&U.cameras.push(ce)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let We=d.getDepthInformation(ne[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let We=0;We<ne.length;We++){let le=ne[We].camera;if(le){let ue=p[le];ue||(ue=new xo,p[le]=ue);let ce=d.getCameraImage(le);ue.sourceTexture=ce}}}}for(let ne=0;ne<T.length;ne++){let Se=b[ne],Me=T[ne];Se!==null&&Me!==void 0&&Me.update(Se,re,c||a)}oe&&oe(Z,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let Ee=new Bm;Ee.setAnimationLoop(Ie),this.setAnimationLoop=function(Z){oe=Z},this.dispose=function(){}}},Rr=new Gi,Wy=new Ct;function Xy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Th(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,M){p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&u(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,Rr.copy(M),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),m.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(Rr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qy(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let M=y.program;i.uniformBlockBinding(v,M)}function c(v,y){let M=s[v.id];M===void 0&&(g(v),M=f(v),s[v.id]=M,v.addEventListener("dispose",m));let T=y.program;i.updateUBOMapping(v,T);let b=e.render.frame;r[v.id]!==b&&(h(v),r[v.id]=b)}function f(v){let y=d();v.__bindingPointIndex=y;let M=n.createBuffer(),T=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let y=s[v.id],M=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,w=M.length;b<w;b++){let _=Array.isArray(M[b])?M[b]:[M[b]];for(let S=0,L=_.length;S<L;S++){let E=_[S];if(u(E,b,S,T)===!0){let U=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],P=0;for(let I=0;I<C.length;I++){let N=C[I],B=x(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,U+P,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,P),P+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,M,T){let b=v.value,w=y+"_"+M;if(T[w]===void 0)return typeof b=="number"||typeof b=="boolean"?T[w]=b:T[w]=b.clone(),!0;{let _=T[w];if(typeof b=="number"||typeof b=="boolean"){if(_!==b)return T[w]=b,!0}else if(_.equals(b)===!1)return _.copy(b),!0}return!1}function g(v){let y=v.uniforms,M=0,T=16;for(let w=0,_=y.length;w<_;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let L=0,E=S.length;L<E;L++){let U=S[L],C=Array.isArray(U.value)?U.value:[U.value];for(let P=0,I=C.length;P<I;P++){let N=C[P],B=x(N),q=M%T,G=q%B.boundary,W=q+G;M+=G,W!==0&&T-W<B.storage&&(M+=T-W),U.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=B.storage}}}let b=M%T;return b>0&&(M+=T-b),v.__size=M,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$e("WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Zy(){return Ji===null&&(Ji=new vr(Yy,16,16,Ar,Zi),Ji.name="DFG_LUT",Ji.minFilter=nn,Ji.magFilter=nn,Ji.wrapS=ki,Ji.wrapT=ki,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Mf=class{constructor(e={}){let{canvas:t=rm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=jn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=u,m=new Set([Uc,Fc,Dc]),p=new Set([jn,Qn,xa,_a,Pc,Ic]),v=new Uint32Array(4),y=new Int32Array(4),M=null,T=null,b=[],w=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1;this._outputColorSpace=Jn;let E=0,U=0,C=null,P=-1,I=null,N=new kt,B=new kt,q=null,G=new pt(0),W=0,Y=t.width,te=t.height,oe=1,Ie=null,Ee=null,Z=new kt(0,0,Y,te),re=new kt(0,0,Y,te),ne=!1,Se=new po,Me=!1,de=!1,it=new Ct,We=new k,le=new kt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function pe(){return C===null?oe:1}let O=i;function ze(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ft,!1),O===null){let H="webgl2";if(O=ze(H,R),O===null)throw ze(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Je("WebGLRenderer: "+R.message),R}let he,Fe,ge,D,A,z,$,ae,ee,Ue,xe,Ge,ye,fe,se,be,Le,we,Qe,V,_e,ve,Oe;function me(){he=new nv(O),he.init(),_e=new Vy(O,he),Fe=new Z_(O,he,e,_e),ge=new ky(O,he),Fe.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),D=new rv(O),A=new Ty,z=new zy(O,he,ge,A,Fe,_e,D),$=new tv(S),ae=new fx(O),ve=new q_(O,ae),ee=new iv(O,ae,D,ve),Ue=new ov(O,ee,ae,ve,D),we=new av(O,Fe,z),se=new J_(A),xe=new wy(S,$,he,Fe,ve,se),Ge=new Xy(S,A),ye=new Ey,fe=new Dy(he),Le=new X_(S,$,ge,Ue,g,l),be=new By(S,Ue,Fe),Oe=new qy(O,D,Fe,ge),Qe=new Y_(O,he,D),V=new sv(O,he,D),D.programs=xe.programs,S.capabilities=Fe,S.extensions=he,S.properties=A,S.renderLists=ye,S.shadowMap=be,S.state=ge,S.info=D}me(),x!==jn&&(_=new cv(x,t.width,t.height,s,r));let ie=new Hh(S,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=he.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=he.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(R){R!==void 0&&(oe=R,this.setSize(Y,te,!1))},this.getSize=function(R){return R.set(Y,te)},this.setSize=function(R,H,j=!0){if(ie.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,te=H,t.width=Math.floor(R*oe),t.height=Math.floor(H*oe),j===!0&&(t.style.width=R+"px",t.style.height=H+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(Y*oe,te*oe).floor()},this.setDrawingBufferSize=function(R,H,j){Y=R,te=H,oe=j,t.width=Math.floor(R*j),t.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(x===jn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,H,j,K){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,H,j,K),ge.viewport(N.copy(Z).multiplyScalar(oe).round())},this.getScissor=function(R){return R.copy(re)},this.setScissor=function(R,H,j,K){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,H,j,K),ge.scissor(B.copy(re).multiplyScalar(oe).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(R){ge.setScissorTest(ne=R)},this.setOpaqueSort=function(R){Ie=R},this.setTransparentSort=function(R){Ee=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,j=!0){let K=0;if(R){let J=!1;if(C!==null){let Ce=C.texture.format;J=m.has(Ce)}if(J){let Ce=C.texture.type,Ne=p.has(Ce),Re=Le.getClearColor(),Ve=Le.getClearAlpha(),Xe=Re.r,st=Re.g,lt=Re.b;Ne?(v[0]=Xe,v[1]=st,v[2]=lt,v[3]=Ve,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Xe,y[1]=st,y[2]=lt,y[3]=Ve,O.clearBufferiv(O.COLOR,0,y))}else K|=O.COLOR_BUFFER_BIT}H&&(K|=O.DEPTH_BUFFER_BIT),j&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ft,!1),Le.dispose(),ye.dispose(),fe.dispose(),A.dispose(),$.dispose(),Ue.dispose(),ve.dispose(),Oe.dispose(),xe.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ud),ie.removeEventListener("sessionend",hd),Zs.stop()};function ke(R){R.preventDefault(),Sh("WebGLRenderer: Context Lost."),L=!0}function tt(){Sh("WebGLRenderer: Context Restored."),L=!1;let R=D.autoReset,H=be.enabled,j=be.autoUpdate,K=be.needsUpdate,J=be.type;me(),D.autoReset=R,be.enabled=H,be.autoUpdate=j,be.needsUpdate=K,be.type=J}function Ft(R){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function bt(R){let H=R.target;H.removeEventListener("dispose",bt),Qi(H)}function Qi(R){es(R),A.remove(R)}function es(R){let H=A.get(R).programs;H!==void 0&&(H.forEach(function(j){xe.releaseProgram(j)}),R.isShaderMaterial&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,K,J,Ce){H===null&&(H=ue);let Ne=J.isMesh&&J.matrixWorld.determinant()<0,Re=N0(R,H,j,K,J);ge.setMaterial(K,Ne);let Ve=j.index,Xe=1;if(K.wireframe===!0){if(Ve=ee.getWireframeAttribute(j),Ve===void 0)return;Xe=2}let st=j.drawRange,lt=j.attributes.position,Ye=st.start*Xe,Tt=(st.start+st.count)*Xe;Ce!==null&&(Ye=Math.max(Ye,Ce.start*Xe),Tt=Math.min(Tt,(Ce.start+Ce.count)*Xe)),Ve!==null?(Ye=Math.max(Ye,0),Tt=Math.min(Tt,Ve.count)):lt!=null&&(Ye=Math.max(Ye,0),Tt=Math.min(Tt,lt.count));let Yt=Tt-Ye;if(Yt<0||Yt===1/0)return;ve.setup(J,K,Re,j,Ve);let Xt,At=Qe;if(Ve!==null&&(Xt=ae.get(Ve),At=V,At.setIndex(Xt)),J.isMesh)K.wireframe===!0?(ge.setLineWidth(K.wireframeLinewidth*pe()),At.setMode(O.LINES)):At.setMode(O.TRIANGLES);else if(J.isLine){let vn=K.linewidth;vn===void 0&&(vn=1),ge.setLineWidth(vn*pe()),J.isLineSegments?At.setMode(O.LINES):J.isLineLoop?At.setMode(O.LINE_LOOP):At.setMode(O.LINE_STRIP)}else J.isPoints?At.setMode(O.POINTS):J.isSprite&&At.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)oo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))At.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let vn=J._multiDrawStarts,He=J._multiDrawCounts,Xn=J._multiDrawCount,xt=Ve?ae.get(Ve).bytesPerElement:1,hi=A.get(K).currentProgram.getUniforms();for(let Ii=0;Ii<Xn;Ii++)hi.setValue(O,"_gl_DrawID",Ii),At.render(vn[Ii]/xt,He[Ii])}else if(J.isInstancedMesh)At.renderInstances(Ye,Yt,J.count);else if(j.isInstancedBufferGeometry){let vn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,He=Math.min(j.instanceCount,vn);At.renderInstances(Ye,Yt,He)}else At.render(Ye,Yt)};function fd(R,H,j){R.transparent===!0&&R.side===mn&&R.forceSinglePass===!1?(R.side=Ln,R.needsUpdate=!0,jo(R,H,j),R.side=us,R.needsUpdate=!0,jo(R,H,j),R.side=mn):jo(R,H,j)}this.compile=function(R,H,j=null){j===null&&(j=R),T=fe.get(j),T.init(H),w.push(T),j.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),R!==j&&R.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights();let K=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ce=J.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){let Re=Ce[Ne];fd(Re,j,J),K.add(Re)}else fd(Ce,j,J),K.add(Ce)}),T=w.pop(),K},this.compileAsync=function(R,H,j=null){let K=this.compile(R,H,j);return new Promise(J=>{function Ce(){if(K.forEach(function(Ne){A.get(Ne).currentProgram.isReady()&&K.delete(Ne)}),K.size===0){J(R);return}setTimeout(Ce,10)}he.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Nf=null;function U0(R){Nf&&Nf(R)}function ud(){Zs.stop()}function hd(){Zs.start()}let Zs=new Bm;Zs.setAnimationLoop(U0),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(R){Nf=R,ie.setAnimationLoop(R),R===null?Zs.stop():Zs.start()},ie.addEventListener("sessionstart",ud),ie.addEventListener("sessionend",hd),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;let j=ie.enabled===!0&&ie.isPresenting===!0,K=_!==null&&(C===null||j)&&_.begin(S,C);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(H),H=ie.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,H,C),T=fe.get(R,w.length),T.init(H),w.push(T),it.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Se.setFromProjectionMatrix(it,yi,H.reversedDepth),de=this.localClippingEnabled,Me=se.init(this.clippingPlanes,de),M=ye.get(R,b.length),M.init(),b.push(M),ie.enabled===!0&&ie.isPresenting===!0){let Ne=S.xr.getDepthSensingMesh();Ne!==null&&Of(Ne,H,-1/0,S.sortObjects)}Of(R,H,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(Ie,Ee),ce=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ce&&Le.addToRenderList(M,R),this.info.render.frame++,Me===!0&&se.beginShadows();let J=T.state.shadowsArray;if(be.render(J,R,H),Me===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset(),(K&&_.hasRenderPass())===!1){let Ne=M.opaque,Re=M.transmissive;if(T.setupLights(),H.isArrayCamera){let Ve=H.cameras;if(Re.length>0)for(let Xe=0,st=Ve.length;Xe<st;Xe++){let lt=Ve[Xe];pd(Ne,Re,R,lt)}ce&&Le.render(R);for(let Xe=0,st=Ve.length;Xe<st;Xe++){let lt=Ve[Xe];dd(M,R,lt,lt.viewport)}}else Re.length>0&&pd(Ne,Re,R,H),ce&&Le.render(R),dd(M,R,H)}C!==null&&U===0&&(z.updateMultisampleRenderTarget(C),z.updateRenderTargetMipmap(C)),K&&_.end(S),R.isScene===!0&&R.onAfterRender(S,R,H),ve.resetDefaultState(),P=-1,I=null,w.pop(),w.length>0?(T=w[w.length-1],Me===!0&&se.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?M=b[b.length-1]:M=null};function Of(R,H,j,K){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Se.intersectsSprite(R)){K&&le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);let Ne=Ue.update(R),Re=R.material;Re.visible&&M.push(R,Ne,Re,j,le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Se.intersectsObject(R))){let Ne=Ue.update(R),Re=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),le.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),le.copy(Ne.boundingSphere.center)),le.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(Re)){let Ve=Ne.groups;for(let Xe=0,st=Ve.length;Xe<st;Xe++){let lt=Ve[Xe],Ye=Re[lt.materialIndex];Ye&&Ye.visible&&M.push(R,Ne,Ye,j,le.z,lt)}}else Re.visible&&M.push(R,Ne,Re,j,le.z,null)}}let Ce=R.children;for(let Ne=0,Re=Ce.length;Ne<Re;Ne++)Of(Ce[Ne],H,j,K)}function dd(R,H,j,K){let{opaque:J,transmissive:Ce,transparent:Ne}=R;T.setupLightsView(j),Me===!0&&se.setGlobalState(S.clippingPlanes,j),K&&ge.viewport(N.copy(K)),J.length>0&&$o(J,H,j),Ce.length>0&&$o(Ce,H,j),Ne.length>0&&$o(Ne,H,j),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function pd(R,H,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let Ye=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new Cn(1,1,{generateMipmaps:!0,type:Ye?Zi:jn,minFilter:Yi,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Ce=T.state.transmissionRenderTarget[K.id],Ne=K.viewport||N;Ce.setSize(Ne.z*S.transmissionResolutionScale,Ne.w*S.transmissionResolutionScale);let Re=S.getRenderTarget(),Ve=S.getActiveCubeFace(),Xe=S.getActiveMipmapLevel();S.setRenderTarget(Ce),S.getClearColor(G),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear(),ce&&Le.render(j);let st=S.toneMapping;S.toneMapping=Si;let lt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),Me===!0&&se.setGlobalState(S.clippingPlanes,K),$o(R,j,K),z.updateMultisampleRenderTarget(Ce),z.updateRenderTargetMipmap(Ce),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Tt=0,Yt=H.length;Tt<Yt;Tt++){let Xt=H[Tt],{object:At,geometry:vn,material:He,group:Xn}=Xt;if(He.side===mn&&At.layers.test(K.layers)){let xt=He.side;He.side=Ln,He.needsUpdate=!0,md(At,j,K,vn,He,Xn),He.side=xt,He.needsUpdate=!0,Ye=!0}}Ye===!0&&(z.updateMultisampleRenderTarget(Ce),z.updateRenderTargetMipmap(Ce))}S.setRenderTarget(Re,Ve,Xe),S.setClearColor(G,W),lt!==void 0&&(K.viewport=lt),S.toneMapping=st}function $o(R,H,j){let K=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Ce=R.length;J<Ce;J++){let Ne=R[J],{object:Re,geometry:Ve,group:Xe}=Ne,st=Ne.material;st.allowOverride===!0&&K!==null&&(st=K),Re.layers.test(j.layers)&&md(Re,H,j,Ve,st,Xe)}}function md(R,H,j,K,J,Ce){R.onBeforeRender(S,H,j,K,J,Ce),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(S,H,j,K,R,Ce),J.transparent===!0&&J.side===mn&&J.forceSinglePass===!1?(J.side=Ln,J.needsUpdate=!0,S.renderBufferDirect(j,H,K,J,R,Ce),J.side=us,J.needsUpdate=!0,S.renderBufferDirect(j,H,K,J,R,Ce),J.side=mn):S.renderBufferDirect(j,H,K,J,R,Ce),R.onAfterRender(S,H,j,K,J,Ce)}function jo(R,H,j){H.isScene!==!0&&(H=ue);let K=A.get(R),J=T.state.lights,Ce=T.state.shadowsArray,Ne=J.state.version,Re=xe.getParameters(R,J.state,Ce,H,j),Ve=xe.getProgramCacheKey(Re),Xe=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let st=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=$.get(R.envMap||K.environment,st),K.envMapRotation=K.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",bt),Xe=new Map,K.programs=Xe);let lt=Xe.get(Ve);if(lt!==void 0){if(K.currentProgram===lt&&K.lightsStateVersion===Ne)return xd(R,Re),lt}else Re.uniforms=xe.getUniforms(R),R.onBeforeCompile(Re,S),lt=xe.acquireProgram(Re,Ve),Xe.set(Ve,lt),K.uniforms=Re.uniforms;let Ye=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=se.uniform),xd(R,Re),K.needsLights=B0(R),K.lightsStateVersion=Ne,K.needsLights&&(Ye.ambientLightColor.value=J.state.ambient,Ye.lightProbe.value=J.state.probe,Ye.directionalLights.value=J.state.directional,Ye.directionalLightShadows.value=J.state.directionalShadow,Ye.spotLights.value=J.state.spot,Ye.spotLightShadows.value=J.state.spotShadow,Ye.rectAreaLights.value=J.state.rectArea,Ye.ltc_1.value=J.state.rectAreaLTC1,Ye.ltc_2.value=J.state.rectAreaLTC2,Ye.pointLights.value=J.state.point,Ye.pointLightShadows.value=J.state.pointShadow,Ye.hemisphereLights.value=J.state.hemi,Ye.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ye.spotLightMatrix.value=J.state.spotLightMatrix,Ye.spotLightMap.value=J.state.spotLightMap,Ye.pointShadowMatrix.value=J.state.pointShadowMatrix),K.currentProgram=lt,K.uniformsList=null,lt}function gd(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Ma.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function xd(R,H){let j=A.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function N0(R,H,j,K,J){H.isScene!==!0&&(H=ue),z.resetTextureUnits();let Ce=H.fog,Ne=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Re=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:gr,Ve=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Xe=$.get(K.envMap||Ne,Ve),st=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,lt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ye=!!j.morphAttributes.position,Tt=!!j.morphAttributes.normal,Yt=!!j.morphAttributes.color,Xt=Si;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Xt=S.toneMapping);let At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vn=At!==void 0?At.length:0,He=A.get(K),Xn=T.state.lights;if(Me===!0&&(de===!0||R!==I)){let an=R===I&&K.id===P;se.setState(K,R,an)}let xt=!1;K.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Xn.state.version||He.outputColorSpace!==Re||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==Xe||K.fog===!0&&He.fog!==Ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==se.numPlanes||He.numIntersection!==se.numIntersection)||He.vertexAlphas!==st||He.vertexTangents!==lt||He.morphTargets!==Ye||He.morphNormals!==Tt||He.morphColors!==Yt||He.toneMapping!==Xt||He.morphTargetsCount!==vn)&&(xt=!0):(xt=!0,He.__version=K.version);let hi=He.currentProgram;xt===!0&&(hi=jo(K,H,J));let Ii=!1,Js=!1,Br=!1,Lt=hi.getUniforms(),dn=He.uniforms;if(ge.useProgram(hi.program)&&(Ii=!0,Js=!0,Br=!0),K.id!==P&&(P=K.id,Js=!0),Ii||I!==R){ge.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(O,"projectionMatrix",R.projectionMatrix),Lt.setValue(O,"viewMatrix",R.matrixWorldInverse);let vs=Lt.map.cameraPosition;vs!==void 0&&vs.setValue(O,We.setFromMatrixPosition(R.matrixWorld)),Fe.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,Js=!0,Br=!0)}if(He.needsLights&&(Xn.state.directionalShadowMap.length>0&&Lt.setValue(O,"directionalShadowMap",Xn.state.directionalShadowMap,z),Xn.state.spotShadowMap.length>0&&Lt.setValue(O,"spotShadowMap",Xn.state.spotShadowMap,z),Xn.state.pointShadowMap.length>0&&Lt.setValue(O,"pointShadowMap",Xn.state.pointShadowMap,z)),J.isSkinnedMesh){Lt.setOptional(O,J,"bindMatrix"),Lt.setOptional(O,J,"bindMatrixInverse");let an=J.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Lt.setValue(O,"boneTexture",an.boneTexture,z))}J.isBatchedMesh&&(Lt.setOptional(O,J,"batchingTexture"),Lt.setValue(O,"batchingTexture",J._matricesTexture,z),Lt.setOptional(O,J,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",J._indirectTexture,z),Lt.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",J._colorsTexture,z));let _s=j.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&we.update(J,j,hi),(Js||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,Lt.setValue(O,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(dn.envMapIntensity.value=H.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Zy()),Js&&(Lt.setValue(O,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&O0(dn,Br),Ce&&K.fog===!0&&Ge.refreshFogUniforms(dn,Ce),Ge.refreshMaterialUniforms(dn,K,oe,te,T.state.transmissionRenderTarget[R.id]),Ma.upload(O,gd(He),dn,z)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ma.upload(O,gd(He),dn,z),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Lt.setValue(O,"center",J.center),Lt.setValue(O,"modelViewMatrix",J.modelViewMatrix),Lt.setValue(O,"normalMatrix",J.normalMatrix),Lt.setValue(O,"modelMatrix",J.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let an=K.uniformsGroups;for(let vs=0,kr=an.length;vs<kr;vs++){let _d=an[vs];Oe.update(_d,hi),Oe.bind(_d,hi)}}return hi}function O0(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function B0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,j){let K=A.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),A.get(R.texture).__webglTexture=H,A.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let j=A.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let k0=O.createFramebuffer();this.setRenderTarget=function(R,H=0,j=0){C=R,E=H,U=j;let K=null,J=!1,Ce=!1;if(R){let Re=A.get(R);if(Re.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,Re.__webglFramebuffer),N.copy(R.viewport),B.copy(R.scissor),q=R.scissorTest,ge.viewport(N),ge.scissor(B),ge.setScissorTest(q),P=-1;return}else if(Re.__webglFramebuffer===void 0)z.setupRenderTarget(R);else if(Re.__hasExternalTextures)z.rebindTextures(R,A.get(R.texture).__webglTexture,A.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let st=R.depthTexture;if(Re.__boundDepthTexture!==st){if(st!==null&&A.has(st)&&(R.width!==st.image.width||R.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);let Xe=A.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[H])?K=Xe[H][j]:K=Xe[H],J=!0):R.samples>0&&z.useMultisampledRTT(R)===!1?K=A.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[j]:K=Xe,N.copy(R.viewport),B.copy(R.scissor),q=R.scissorTest}else N.copy(Z).multiplyScalar(oe).floor(),B.copy(re).multiplyScalar(oe).floor(),q=ne;if(j!==0&&(K=k0),ge.bindFramebuffer(O.FRAMEBUFFER,K)&&ge.drawBuffers(R,K),ge.viewport(N),ge.scissor(B),ge.setScissorTest(q),J){let Re=A.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Re.__webglTexture,j)}else if(Ce){let Re=H;for(let Ve=0;Ve<R.textures.length;Ve++){let Xe=A.get(R.textures[Ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ve,Xe.__webglTexture,j,Re)}}else if(R!==null&&j!==0){let Re=A.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Re.__webglTexture,j)}P=-1},this.readRenderTargetPixels=function(R,H,j,K,J,Ce,Ne,Re=0){if(!(R&&R.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=A.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ve=Ve[Ne]),Ve){ge.bindFramebuffer(O.FRAMEBUFFER,Ve);try{let Xe=R.textures[Re],st=Xe.format,lt=Xe.type;if(R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Re),!Fe.textureFormatReadable(st)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(lt)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-K&&j>=0&&j<=R.height-J&&O.readPixels(H,j,K,J,_e.convert(st),_e.convert(lt),Ce)}finally{let Xe=C!==null?A.get(C).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,K,J,Ce,Ne,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=A.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ve=Ve[Ne]),Ve)if(H>=0&&H<=R.width-K&&j>=0&&j<=R.height-J){ge.bindFramebuffer(O.FRAMEBUFFER,Ve);let Xe=R.textures[Re],st=Xe.format,lt=Xe.type;if(R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Re),!Fe.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.bufferData(O.PIXEL_PACK_BUFFER,Ce.byteLength,O.STREAM_READ),O.readPixels(H,j,K,J,_e.convert(st),_e.convert(lt),0);let Tt=C!==null?A.get(C).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Tt);let Yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await om(O,Yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ce),O.deleteBuffer(Ye),O.deleteSync(Yt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,j=0){let K=Math.pow(2,-j),J=Math.floor(R.image.width*K),Ce=Math.floor(R.image.height*K),Ne=H!==null?H.x:0,Re=H!==null?H.y:0;z.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Ne,Re,J,Ce),ge.unbindTexture()};let z0=O.createFramebuffer(),V0=O.createFramebuffer();this.copyTextureToTexture=function(R,H,j=null,K=null,J=0,Ce=0){let Ne,Re,Ve,Xe,st,lt,Ye,Tt,Yt,Xt=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(j!==null)Ne=j.max.x-j.min.x,Re=j.max.y-j.min.y,Ve=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,st=j.min.y,lt=j.isBox3?j.min.z:0;else{let dn=Math.pow(2,-J);Ne=Math.floor(Xt.width*dn),Re=Math.floor(Xt.height*dn),R.isDataArrayTexture?Ve=Xt.depth:R.isData3DTexture?Ve=Math.floor(Xt.depth*dn):Ve=1,Xe=0,st=0,lt=0}K!==null?(Ye=K.x,Tt=K.y,Yt=K.z):(Ye=0,Tt=0,Yt=0);let At=_e.convert(H.format),vn=_e.convert(H.type),He;H.isData3DTexture?(z.setTexture3D(H,0),He=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(z.setTexture2DArray(H,0),He=O.TEXTURE_2D_ARRAY):(z.setTexture2D(H,0),He=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let Xn=O.getParameter(O.UNPACK_ROW_LENGTH),xt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),hi=O.getParameter(O.UNPACK_SKIP_PIXELS),Ii=O.getParameter(O.UNPACK_SKIP_ROWS),Js=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Xt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Xt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Xe),O.pixelStorei(O.UNPACK_SKIP_ROWS,st),O.pixelStorei(O.UNPACK_SKIP_IMAGES,lt);let Br=R.isDataArrayTexture||R.isData3DTexture,Lt=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let dn=A.get(R),_s=A.get(H),an=A.get(dn.__renderTarget),vs=A.get(_s.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,an.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,vs.__webglFramebuffer);for(let kr=0;kr<Ve;kr++)Br&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,A.get(R).__webglTexture,J,lt+kr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,A.get(H).__webglTexture,Ce,Yt+kr)),O.blitFramebuffer(Xe,st,Ne,Re,Ye,Tt,Ne,Re,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||A.has(R)){let dn=A.get(R),_s=A.get(H);ge.bindFramebuffer(O.READ_FRAMEBUFFER,z0),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,V0);for(let an=0;an<Ve;an++)Br?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,J,lt+an):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,J),Lt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_s.__webglTexture,Ce,Yt+an):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_s.__webglTexture,Ce),J!==0?O.blitFramebuffer(Xe,st,Ne,Re,Ye,Tt,Ne,Re,O.COLOR_BUFFER_BIT,O.NEAREST):Lt?O.copyTexSubImage3D(He,Ce,Ye,Tt,Yt+an,Xe,st,Ne,Re):O.copyTexSubImage2D(He,Ce,Ye,Tt,Xe,st,Ne,Re);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Lt?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(He,Ce,Ye,Tt,Yt,Ne,Re,Ve,At,vn,Xt.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(He,Ce,Ye,Tt,Yt,Ne,Re,Ve,At,Xt.data):O.texSubImage3D(He,Ce,Ye,Tt,Yt,Ne,Re,Ve,At,vn,Xt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ce,Ye,Tt,Ne,Re,At,vn,Xt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ce,Ye,Tt,Xt.width,Xt.height,At,Xt.data):O.texSubImage2D(O.TEXTURE_2D,Ce,Ye,Tt,Ne,Re,At,vn,Xt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Xn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,hi),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ii),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Js),Ce===0&&H.generateMipmaps&&O.generateMipmap(He),ge.unbindTexture()},this.initRenderTarget=function(R){A.get(R).__webglFramebuffer===void 0&&z.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?z.setTextureCube(R,0):R.isData3DTexture?z.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?z.setTexture2DArray(R,0):z.setTexture2D(R,0),ge.unbindTexture()},this.resetState=function(){E=0,U=0,C=null,ge.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var{sin:ms,cos:Hm,PI:Sa,exp:Wh}=Math,ko=(n,e)=>_t(n,Q(e));function Wm(n,e,t,i,s,r){let a=i?t.skin("#a5373e",.55,.68,.4,.89,1,5):t.skin("#d09f99",.62,.84,.53,.92,1,5),o=i?.068:.113,l=46,c=22;function f(T){let b=new Mi(1,1,c,l),w=new Mt(b,a);return w.frustumCulled=!1,T.add(w),w}let d=[f(n),f(e),f(n)],h=new k,u=new k,g=new k,x=new Ct,m=[0,0,0],p=0;function v(T,b){h.fromArray(ko(T,b+.033)).sub(new k(...ko(T,b-.033))).normalize(),u.set(-h.y,h.x,0).normalize(),g.crossVectors(h,u)}function y(T,b,w,_,S){let L=T.geometry,E=L.attributes.position,U=0;for(let C=0;C<=l;C++){let P=w+(_-w)*C/l,I=ko(b,P);v(b,P);let N=Wh(-((P-Qs)**2)*92),B=ms(P*Sa)*ms(P*Sa*2.1+i)*.033+S*.027*p*N,q=0;for(let W=0;W<3;W++)q+=m[W]*Wh(-((P-js[W])**2)*1550);let G=o*(1+.29*Hm(Sa*P*2)+.043*ms(31*P+i)+.037*ms(49*P));for(let W=0;W<=c;W++){let Y=W*Sa*2/c,te=G*(1+.035*ms(3*Y+P*19)+.014*ms(7*Y+39*P)),oe=Hm(Y)*te*(1+.23*q)+B,Ie=ms(Y)*te*(1-.57*q);E.setXYZ(U++,I[0]+oe*u.x+Ie*g.x,I[1]+oe*u.y+Ie*g.y,I[2]+Ie*g.z)}}E.needsUpdate=!0,L.computeVertexNormals()}let M="";return(T,b,w)=>{let _=T.branch(i),S=T.progress("cut",i)>0,L=w?1:1-Wh(-b*21);p+=(Number(S)-p)*L;for(let C=0;C<3;C++)m[C]+=(+(T.progress("clip",i,C)>0)-m[C])*L;let E=_[0].concat(m,p,Number(S)).map(C=>C.toFixed(3)).join();if(E===M&&!w)return;M=E,d[0].visible=!S,d[1].visible=d[2].visible=S,S||y(d[0],_,0,1,0);let U=.006+.061*p;S&&(y(d[1],_,0,Qs-U,-1),y(d[2],_,Qs+U,1,1)),s.forEach((C,P)=>{if(C.visible=S,!S)return;let I=Qs+(P?U:-U);C.position.fromArray(ko(_,I)),v(_,I),C.quaternion.setFromRotationMatrix(x.makeBasis(h,u,g)),C.scale.set(.018,o*.71,o*.7)}),r.forEach((C,P)=>{let I=js[P];C.visible=m[P]>.015,C.visible&&(v(_,I),C.position.fromArray(ko(_,I)).addScaledVector(u,ms(I*Sa)*ms(I*Sa*2.1+i)*.033),C.quaternion.setFromRotationMatrix(x.makeBasis(h,u,g)),C.scale.z=1.15-.54*m[P])})}}function gs(n=74){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var ei=gs();function Jy(){let e=new Uint8Array(4194304);for(let i=0;i<4;i++){let s=[12,55,210,740][i],r=Float32Array.from({length:s*s},ei),a=o=>o*o*(3-2*o);for(let o=0;o<1024;o++){let l=o*s/1024,c=l|0,f=a(l-c),d=c*s,h=(c+1)%s*s;for(let u=0;u<1024;u++){let g=u*s/1024,x=g|0,m=(x+1)%s,p=a(g-x);e[(o*1024+u)*4+i]=255*((r[d+x]*(1-p)+r[d+m]*p)*(1-f)+(r[h+x]*(1-p)+r[h+m]*p)*f)}}}let t=new vr(e,1024,1024,zn);return t.wrapS=t.wrapT=mr,t.generateMipmaps=!0,t.magFilter=nn,t.minFilter=Yi,t.needsUpdate=!0,t}function Ky(){let n=document.createElement("canvas"),e=2048;n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="white",t.fillRect(0,0,e,e),t.lineCap="round";function i(r,a,o,l,c,f){let d=Math.ceil(c/10),h=0;for(let u=0;u<d;u++){let g=l*(1-u/d*.84);h=h*.61+(ei()-.5)*.19,o+=h+(ei()-.5)*.24;let x=r+Math.cos(o)*10,m=a+Math.sin(o)*10;t.beginPath(),t.moveTo(r,a),t.lineTo(x,m),t.lineWidth=g*2.7,t.strokeStyle="rgba(80,20,10,.095)",t.stroke(),t.lineWidth=g,t.strokeStyle="rgba(40,0,0,.48)",t.stroke(),r=x,a=m,f&&u>2&&ei()<.1&&i(r,a,o+(ei()<.5?1:-1)*(.46+ei()*.82),g*.67,(.2+.55*ei())*c,f-1)}}for(let r=0;r<95;r++)i(ei()*e,ei()*e,ei()*6.28,1.7+ei()*7.2,170+390*ei(),3);let s=new go(n);return s.wrapS=s.wrapT=mr,s.anisotropy=4,s}var qm=`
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
}`,$y=qm.replace("void main()",`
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
  gl_Position=`),jy=`varying vec3 pos, norm;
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
`,Qy=`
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
}`,Xm=n=>new pt(n).convertLinearToSRGB();function Ym(){let n=Jy(),e=Ky(),t=new k,i=new k,s=new k,r={value:1};function a(l,c=1,f=1,d=.4,h=1,u=1,g=0){let x={strength:r};for(let[m,p]of Object.entries({noiseTex:n,veins:e,tint:Xm(l),style:new kt(c,f,d,h),seed:ei(),mid:t,markA:i,markB:s,alpha:u,tissue:g,film:u<1?1:0}))x[m]={value:p};return new $t({vertexShader:$y,fragmentShader:jy,uniforms:x,side:mn,transparent:u<1,depthWrite:u===1})}function o(l="#ecedf1",c=.97){return new $t({vertexShader:qm,fragmentShader:Qy,uniforms:{tint:{value:Xm(l)},polish:{value:c}},side:mn})}return{skin:a,steel:o,mid:t,markA:i,markB:s,power:r}}var{sin:ft,cos:Ws,PI:ti,exp:wa}=Math,zo=n=>(n=Q(n),n*n*(3-2*n)),ni=gs(83);function Be(n,e,t,i){let s=new Mi(1,1,t,i),r=new Mt(s,e);return r.frustumCulled=!1,n.add(r),r.setShape=a=>{let o=s.attributes.position,l=0;for(let c=0;c<=i;c++)for(let f=0;f<=t;f++)o.setXYZ(l++,...a(f/t,1-c/i));o.needsUpdate=!0,s.computeVertexNormals()},r}function Jm(n,e){let t=Be(n,e,224,90),i=Array.from({length:65},()=>[ni()*8-4,ni()*2.4,.055+.28*ni(),.04+.07*ni()]);return t.setShape((s,r)=>{let a=-4.15+8.48*s,o=(r-.59)*ti*1.48,l=Math.sin(o),c=Math.cos(o),f=.045*ft(6*a+3*c)+.065*Ws(4*a+l*2)+.036*ft(14*a+c*2+l),d=1+.023*ft(a*9+ft(l*6))+.02*Ws(13*a+2*l)*ft(22*l+7*a)+.024*ft(24*a+3*l+ft(l*7)),h=0;for(let[g,x,m,p]of i)h+=p*wa(-((g-a)**2+(x-o)**2)/(m*m));let u=d+h;return[a+.065*ft(o*3+a*1.6),-2.56-.116*a+.9*u*l+f,.74+.84*u*c]}),t}function Zm(n,e,t){let i=_t(n,e),s=(1-e)**1.65;return i.map((r,a)=>r+s*t[a])}function Km(n,e){let t=e.skin("#d99683",1.28,.46,1.11,1.12,1,4),i=e.skin("#e9af86",1.1,.53,.87,1.06,1,4),s=e.skin("#f9ccb2",1.1,.53,.85,.93,.38,4),r=e.skin("#efb178",1.1,.74,.42,.7,1,2),a=[i,t].map(p=>[Be(n,p,84,23),Be(n,s,80,6)]),o=new ds(new In(1,10,8),r,106),l=new un,c=Array.from({length:o.count},()=>[ni(),ni(),ni()*.031+.012,ni()>.48?1:0]);o.frustumCulled=!1,n.add(o);let f=Array.from({length:20},(p,v)=>({t:.08+.84*(v+.3*ni())/20,width:.002+ni()*.006,mesh:Be(n,s,2,7)})),d=(p,v,y,M=0)=>{let T=Q(p*.995),b=Zm(Li[0],T,h),w=Zm(Li[1],T,h),_=y?1:-1,S=ft(ti*T)**.46,L=zo((u*1.32-T+.075)/.29)*zo((T-.03)*12)*zo((.974-T)*10),E=.018*ft(21*p+2*v)*Ws(15*v+34*p)+.011*ft(49*p+13*v)+.013*ft(67*p-5*v),U=L*(.57+.038*ft(13*p)+E),C=.5+_*(U+v*(.59-.29*L)+M*.032),P=qe(b,w,C),I=.15*wa(-((p-u)**2)*90)*ft(u*ti),N=wa(-150*(p-.09)**2)+wa(-70*(p-.86)**2),B=(1-L)*S*(.42+.06*Ws(T*18))+.27*N;P[0]+=-.11+p*.18+_*(.12*v+.044*L)*S+E*.73,P[1]+=_*((.68-.39*y)*v+L*(-.014+.021*N+.011*ft(29*p)))*S,P[2]+=(B+.14+I)*(1-v)-v*v*.44+E*S*.87+.017*ft(14*v+7*T)+.014*M,P[2]+=.31*v*(1-y)+.087*v*y,P[0]+=(1-y)*v*.64,P[1]-=.29*v*(1-y),P[2]-=.15*L*y*zo((p-.7)*6),P[1]-=(1-x)*(.44+.23*p),P[0]+=(1-g)*.82*(1-p),P[2]-=(1-x)*.68;let q=m*(1-zo(p));return P[0]+=1.19*q,P[1]-=q*(.68+.31*y),P[2]-=q*.53+L*(.24+.12*y)*ft(ti*p),P[0]+=.075*L*ft(ti*p)*ft(7*p+v),P[1]+=L*S*(.048*ft(32*p+y)+.038*Ws(13*p+v)),P},h=[0,0,0],u=0,g=0,x=0,m=0;return(p,v)=>{h=v,u=p.progress("open"),g=p.progress("pull"),x=p.progress("lift"),m=p.progress("release");let y=1-m;for(let M=0;M<2;M++){let[T,b]=a[M];T.setShape((w,_)=>d(w,_,M)),b.visible=u>.015,b.visible&&b.setShape((w,_)=>d(w,-.22*(1-_)*ft(ti*w),M,1));for(let w of[T,b])w.position.y=-(1-y)*.46,w.position.z=-(1-y)*.19}for(let{t:M,width:T,mesh:b}of f)b.visible=u>.018&&u<.978&&M<u+.09&&M>u-.17,b.visible&&b.setShape((w,_)=>{let S=qe(d(M,-.02,0),d(M+.021,-.02,1),_);return S[0]+=(w-.5)*T*2+.018*ft(ti*_),S[2]+=.055*ft(ti*_),S});c.forEach(([M,T,b,w],_)=>{let S=d(M,.13+.47*T,w);l.position.set(S[0],S[1]-(1-y)*.46,S[2]-(1-y)*.19),l.scale.set(b*1.72,b,b*.62),l.rotation.z=5*M+8*T,l.updateMatrix(),o.setMatrixAt(_,l.matrix)}),o.instanceMatrix.needsUpdate=!0}}function $m(n,e){let t=e.skin("#b76b61",.67,.63,.72,1.22,1,4),i=e.skin("#ffd6b6",.57,.7,.3,1.02,.54,4),s=e.skin("#981d23",.5,.31,.54,1.2,1,5),r=Be(n,t,54,28),a=Array.from({length:38},(c,f)=>({t:(f+.5)/38,width:ni()*.05+.01,mesh:Be(n,i,10,3)})),o=(c,f)=>{let d=_t(ka,c),h=ft(ti*c)**.54*(.325+.046*ft(41*c));return d[0]+=(f*2-1)*h+.026*ft(12*f+28*c),d[1]+=.04*ft(9*f+32*c),d[2]=.34+.09*ft(c*ti)+.024*ft(37*c+8*f)+.018*Ws(31*f-15*c),d},l=Array.from({length:10},(c,f)=>{let d=.04+.092*f,h=.19+ni()*.6,u=Be(n,s,9,10),g=.036+ni()*.048;return u.setShape((x,m)=>{let p=2*ti*x,v=(1+.15*ft(p*4+.38))*g*m,y=o(d,h);return[y[0]+Ws(p)*v,y[1]+ft(p)*v*1.28,y[2]+.032*(1-m*m)+.006]}),{blood:u,t:d}});return c=>{r.visible=c>0,r.visible&&r.setShape((f,d)=>o(f*c,d)),l.forEach(({blood:f,t:d})=>f.visible=c>d);for(let{t:f,width:d,mesh:h}of a)h.visible=c>0&&f>c-.125&&f<c+.14&&c<.995,h.visible&&h.setShape((u,g)=>{let x=o(f,g*.16+.41);return x[0]-=(.25+.81*c)*u,x[1]+=(g-.5)*d*2+.075*ft(4*u+f*6),x[2]+=.51*u+.12*ft(ti*u),x})}}function jm(n,e){let t=e.skin("#ac6f59",.78,.96,.68,1.02,.62,4),i=Be(n,t,36,72);return i.setShape((s,r)=>{let a=-1.37+2.25*r,o=s*2-1,l=.33+.092*Ws(5*r)+.14*r,c=wa(-((r-.72)**2)*26),f=.94+.06*ft(29*s+11*r)+.038*ft(41*r-s*15);return[1.21+.32*r+o*l+.036*ft(a*9+s*2),a+.041*ft(s*15+r*7)+.13*o*o,-.065+(.57-.49*r+.28*c)*f*wa(-o*o*2.65)+.11*ft(ti*r)-.46*o*o-.26*r**15]}),i}var{sin:zt,cos:wi,PI:Ir,sqrt:eM,pow:e0,exp:Qm}=Math,xA=gs(592),Vo=(n,e,t)=>{let i=new Mt(e,t);return n.add(i),i},t0=n=>new k(...n);function Xs(n,e,t,i,s=28){let r=new Os(e.map(t0));return Vo(n,new Sr(r,s,t,14,!1),i)}function wf(n,e,t=72,i=48){let s=new In(1,t,i),r=Vo(n,s,e);r.frustumCulled=!1;let a=s.attributes.position;return r.reshape=o=>{let l=0;for(let f=0;f<=i;f++)for(let d=0;d<=t;d++)a.setXYZ(l++,...o(1-f/i,d/t*2*Ir));a.needsUpdate=!0,s.computeVertexNormals();let c=s.attributes.normal;for(let f=0;f<=i;f++){let d=f*(t+1),h=d+t;for(let u=0;u<3;u++){let g=(c.array[3*d+u]+c.array[3*h+u])*.5;c.array[3*d+u]=c.array[3*h+u]=g}}},r}function n0(n,e,t){return .4*zt(5*n+2*zt(e*5)+t*2)*wi(5*t-e*3)+.32*zt(e*10+n*7)*zt(n*4+t*12)+.19*wi(e*15+t*17)*zt(21*n+e*8)+.09*zt(41*n+24*t)*wi(37*e-t*11)}function Ze(n,e,t,i,s=.06,r=1,a=80){let o=wf(n,e,a,Math.round(a*.66));return o.reshape((l,c)=>{let f=-wi(Ir*l),d=-zt(Ir*l)*wi(c),h=zt(Ir*l)*zt(c),u=1+s*n0(d,f,h),g=x=>Math.sign(x)*e0(Math.abs(x),r)*u;return[g(d),g(f),g(h)]}),o.position.set(...t),o.scale.set(...i),o}function i0(n,e){let{skin:t,steel:i}=e,s=t("#763c43",3.9,1.88,.4,.85,1,1),r=t("#6c3540",3.2,1.78,.46,.83,1,1),a=t("#ca8073",1,1,.82,1.21),o=t("#ffbf69",1.6,.89,.82,.96,1,2),l=t("#e4a278",.83,.59,.7,1.37),c=t("#61352e",2.1,1.67,.64,.7),f=t("#9d7560",.65,.42,.64,1.09,1,5),d=t("#cec1bf",1.21,.64,1.08,.95,1,3),h=t("#cb9993",.7,.46,.48,.88,1,5),u=t("#8b111c",.56,.43,.4,.97),g=t("#942831",.82,.32,.47,.97,1,5),x=t("#c9d6df",1,.7,.03,1.23,.31),m=i("#f2f1e9"),p=i("#c4eeee",.1),v=new Bt;n.add(v),Ze(v,c,[0,.1,-5],[13,9,3.08],.12,.86,148),Ze(v,c,[-5.25,-.4,-1.92],[2.73,5,2.7],.1,.86,132).rotation.z=.28,Ze(v,a,[5.6,-.9,-2.3],[2.22,5.7,3.33],.08,.89,140).rotation.z=-.29;let y=Ze(n,s,[-.74,1.84,-1.01],[2.78,3.34,1.33],.036,.735,158);y.rotation.z=-.32;let M=Ze(n,r,[2.14,1.31,-.95],[1.72,3.64,1.22],.072,.76,146);M.rotation.z=-.46;let T=Ze(n,s,[1.05,2.22,.91],[.72,2.59,.81],.049,.88,112);T.rotation.z=-.115;let b=Ze(n,r,[-1.69,-.15,-.62],[1.92,1.22,1],.056,.8,140);b.rotation.z=.5,Ze(v,a,[2.31,-1.68,-1.03],[2.39,1.31,1.38],.079,.84,120).rotation.z=.7,Ze(v,l,[3.87,1.76,.06],[1.32,2.7,1.47],.094,.79,110).rotation.z=.57,Ze(v,o,[3.67,2.64,.44],[.91,3.29,1.51],.05,.87,116).rotation.z=.42,Ze(v,a,[-.63,-3.19,-.83],[3.89,1.71,1.48],.08,.89,108).rotation.z=-.16,Jm(v,o);let w=Km(n,e),_=$m(n,e),S=new tl;Ze(v,l,[1.35,-1.65,-.12],[1.46,.76,.84],.12,.9,98).rotation.z=-.43,Xs(n,Ba,.131,f,56);let L=Ze(n,r,[1.57,.64,-.07],[.42,.86,.42],.09,.91,56);L.rotation.z=-.19,jm(n,e);let E=Ze(n,l,[1.62,-1.71,.19],[1.41,.86,.61],.12,.94,92);E.rotation.z=-.16;let U=new Bt;n.add(U);let C=wf(U,d,100,72),P=wf(U,x,72,54);P.renderOrder=3;let I=Vo(U,new bi(1,.023,10,84),p),N=Vo(n,new yr(.036,.029,1,16),m),B=new k,q=new k,G=new k(0,1,0);function W(de){N.visible=I.visible&&de.name==="bag"&&I.scale.x>.21,N.visible&&(q.fromArray(de.pos),B.copy(q),I.worldToLocal(B),B.z=0,B.normalize(),I.localToWorld(B),N.position.copy(q).lerp(B,.5),B.sub(q),N.scale.y=B.length(),N.quaternion.setFromUnitVectors(G,B.normalize()))}let Y=Xs(U,[[0,0,0],[.14,.18,.19],[.57,.2,.47]],.017,p),te=wf(n,h,44,34),oe=Li.map((de,it)=>{let We=it?.068:.109,le=[U,n].map(ce=>Ze(ce,u,[0,0,0],[1,1,1],.09,1,24)),ue=js.map((ce,pe)=>{let O=_t(de,ce),ze=_t(de,ce-.04),he=new Bt;he.position.set(...O),he.rotation.z=Math.atan2(O[1]-ze[1],O[0]-ze[0]),he.rotation.y=.24;let Fe=We*1.46;Xs(he,[[0,-Fe,We],[0,Fe,We],[0,Fe,-We],[0,-Fe,-We]],.027,m,20);let ge=Vo(he,new Xi(.046,Fe*2,.04),m);return ge.position.z=We+.018,(pe===0?U:n).add(he),he});return Wm(n,U,e,it,le,ue)}),Ie=Vf.map(([de,it,We])=>Ze(n,u,[de,it,We],[.22,.152,.052],.21,.89,50)),Ee="",Z="",re=-1,ne=0,Se=-1;function Me(de,it,We,le,ue,ce){let pe=de.progress("lift"),O=de.progress("pull"),ze=de.progress("open"),he=de.progress("release"),Fe=de.progress("bag"),ge=de.progress("extract"),D=.024*zt(1.5*it);v.position.y=D,y.position.y=2.88-pe*.66+D,y.position.x=-.2-.54*pe,M.position.y=1.31+pe*.21+D,b.position.y=1.39-pe*1.09+D,b.position.x=-.09-pe*1.6,T.position.y=1.68+pe*3.24+D,T.position.x=1.02+.89*pe,T.position.z=.98-.96*pe,oe.forEach(ye=>ye(de,le,ue));let A=We[0],z=A.name==="grasp"&&de.step.phase<=3&&A.closure>.018&&(de.step.phase===0&&(de.held||ce&&A.closed)||de.traction||de.index>1&&!A.tracked&&A.pos[0]<-.7&&A.pos[0]>-2.1);(Se!==de.index||z&&A.tracked)&&(ne=.68),Se=de.index;let $=[de.index,de.depleted.toFixed(3),de.fraction.toFixed(4),...de.shift.map(ye=>ye.toFixed(3)),...z?A.pos.concat(A.closure,A.roll).map(ye=>ye.toFixed(3)):[]].join("/");if($===Ee&&ne<=0&&!ue){W(We[1]);return}Ee=$,ne-=le;let ae=null;if(z){let ye=A.pos.slice();if(he){let fe=ye[0]+.57*he,se=ye[1]-.06*he,be=.17*he;ye[0]=fe*wi(be)+se*zt(be),ye[1]=se*wi(be)-fe*zt(be),ye[2]-=.31*he}ae={point:ye,strength:A.closure,upper:de.index===0,roll:A.roll}}S.update(pe,O,ae,le,ue),A.tension=S.tension;let ee=[-.57*he,.06*he,.31*he];U.rotation.z=.17*he-.94*ge;let Ue=Q((ge-.68)/.32),xe=1-Ue*Ue*.965;if(U.scale.setScalar(xe),de.step.kind==="extract"){let ye=new k(-.35,3,1.29).applyEuler(U.rotation).multiplyScalar(xe);t0(de.target).sub(ye).toArray(ee)}U.position.set(...ee),U.visible=ge<.99,e.mid.set(.15-pe*.58+ee[0],.04+pe*.99+ee[1],.82+ee[2]),C.reshape((ye,fe)=>{let se=S.point(ye,fe);if(de.depleted){let be=de.depleted*zt(Ir*ye);se[0]+=.24*be*wi(fe),se[2]-=be*(.38*zt(fe)+.036*zt(fe*9+ye*13))}if(se[0]-=.9*he*ye,O>0&&he<.7){let be=(se[0]+.6)**2+(se[1]-2)**2+(se[2]-1.35)**2,Le=Qm(-be*10)*O*(1-he/.7);se[0]-=.11*Le,se[2]-=.076*Le}if(ae){let[be,Le,we]=ae.point,Qe=[se[0]-be,se[1]-Le,se[2]-we],V=Qe[0]**2+Qe[1]**2+Qe[2]**2,_e=Qm(-V*9.7)*ae.strength;se[0]-=.68*_e*Qe[0],se[1]-=.73*_e*Qe[1],se[2]-=.098*_e+.66*_e*Qe[2]}return se});let Ge=[pe,O,ze,he,...de.shift].map(ye=>ye.toFixed(4)).join();if(Ge!==Z&&(w(de,de.shift),Z=Ge),he!==re&&(_(he),re=he),te.visible=pe>.68&&he<1,te.visible&&te.reshape((ye,fe)=>{let[se,be,Le]=_t(ka,he+ye*(1-he)),we=zt(Ir*ye)**.48;return[se+.28*we*wi(fe)-.08+.037*zt(17*ye+4*fe)*we,be,Le-.22+.21*we*zt(fe)]}),Ie.forEach((ye,fe)=>{let se=1-de.progress("clean",void 0,fe);ye.visible=he>.7&&se>0,ye.scale.set(.22*se,.152*se,.052*se)}),P.visible=I.visible=Fe>0,Y.visible=Fe>=.98,Fe>0){let ye=-.65+Fe*3.45,fe=1.32-1.13*Q((Fe-.82)/.18);P.reshape((se,be)=>{let Le=1+zt(Ir*se)**.5*(.042*zt(be*13+4*se)+.027*zt(be*19-6*se)+.057*n0(wi(be),zt(be),se)+.027*zt(33*se+4*be)),we=Math.min(1,eM(se*6))*(1.32-(1.32-fe)*e0(se,10))*Le;return[-.92+.39*(1-se)-we*wi(be),-1.07+(ye+1.07)*se,.82+we*zt(be)*1.04]}),I.position.set(-.92,ye,.82),I.rotation.x=1.48,I.scale.set(fe,fe,1),Y.position.set(-.92,ye,.82)}W(We[1])}return Me}var tM=n=>new k(...n),et=2*Math.PI,{sin:ii,cos:Ta}=Math;function Rt(n,e,t,i,s=i,r=32,a=16){let o=new Os(t.map(tM)),l=new Sr(o,r,1,a,!1),c=l.attributes.position;for(let d=0;d<=r;d++){let h=d/r,u=o.getPointAt(h),g=(i+(s-i)*h)*(1+.023*ii(17*h)+.012*ii(44*h));for(let x=0;x<=a;x++){let m=d*(a+1)+x;c.setXYZ(m,u.x+g*(c.getX(m)-u.x),u.y+g*(c.getY(m)-u.y),u.z+g*(c.getZ(m)-u.z))}}l.computeVertexNormals();let f=new Mt(l,e);return n.add(f),f}function Ti(n,e,t=!1){let i=e.skin("#391422",2.8,1.55,.37,.78,1,6),s=e.skin(t?"#793739":"#833639",2.5,1.6,.46,1,1,6),r=e.skin(t?"#c98379":"#aa5551",1.1,1.6,.76,1.12,1,4),a=e.skin("#a26d76",1.85,1.46,.6,1.17,1,4);Ze(n,i,[0,0,-6],[12,10,3.25],.13,.9,100);let o=t?1.17:1;Be(n,s,170,64).setShape((c,f)=>{let d=et*c,h=(1.38+f*2.94+.071*Ta(13*d+f*3)+.075*ii(9*d-5*f)+.032*ii(39*d+8*f))*o;return[Ta(d)*h*1.14+.21*ii(f*7),ii(d)*h,-2.25+4.13*f+.36*Ta(d*3+2*f)-(t?1.42*Math.max(0,ii(d))**3:0)+.14*ii(d*11+13*f)]});for(let c=0;c<10;c++){let f=et*c/10,d=(3.88+.48*ii(c*19))*o,h=Ze(n,c%3?r:a,[Ta(f)*d*1.26,ii(f)*d,.33+.82*ii(c*23)],[1.05+.2*ii(c),2.05,1.26],.13,.88,72);h.rotation.z=f+.26*Ta(c*7)}}function Pt(n,e,t,i=20){let s=Be(n,e,6,i),r=new k,a=new k,o=new k,l=new k,c=new k(.46,.79,.39);return(f,d,h=[0,0,0],u=1)=>{if(s.visible=u>.001,!s.visible)return;let g=s.geometry.attributes.position,x=0;for(let m=0;m<=i;m++){let p=u*m/i,v=p*(1-p)*4;for(let y=0;y<3;y++)l.setComponent(y,f[y]*(1-p)+d[y]*p+v*h[y]),o.setComponent(y,d[y]-f[y]+(4-8*p)*h[y]);r.crossVectors(o,c).normalize().multiplyScalar(t),a.crossVectors(o,r).normalize().multiplyScalar(t);for(let y=0;y<=6;y++){let M=Ta(y*et/6),T=ii(y*et/6);g.setXYZ(x++,l.x+r.x*M+a.x*T,l.y+r.y*M+a.y*T,l.z+r.z*M+a.z*T)}}g.needsUpdate=!0,s.geometry.computeVertexNormals()}}var{sin:Aa,cos:Ea}=Math;function Ai(n,e,t,i){let s=Be(n,e,8,t),r=new k,a=new k,o=new k,l=new k;return c=>{if(s.visible=!!c,!c)return;let f=s.geometry.attributes.position;r.set(0,0,1);for(let d=0;d<=t;d++){o.fromArray(c[Math.min(d+1,t)]).sub(l.fromArray(c[Math.max(0,d-1)])).normalize(),Math.abs(o.dot(r))>.997&&r.set(0,1,0),a.crossVectors(o,r).normalize(),r.crossVectors(a,o).normalize();let h=i(d/t);for(let u=0;u<=8;u++)l.fromArray(c[d]).addScaledVector(r,h*Ea(et*u/8)).addScaledVector(a,h*Aa(et*u/8)),f.setXYZ(d*9+u,l.x,l.y,l.z)}f.needsUpdate=!0,s.geometry.computeVertexNormals()}}function s0(n,e,t){let i=new Ui(28),s=Ai(n,e.steel("#f1e5de",1),30,x=>.014*(.075+.925*vt(x*4))),r=Ai(n,t,i.n,()=>.0095),a=Pt(n,t,.009,28),o=Ai(n,t,64,()=>.012),l=Ai(n,t,24,()=>.011),c=Ai(n,t,18,()=>.009),f=new Ui(24),d=new Ui(18),h=-1,u=-1;function g(){o(null),l(null),c(null)}return(x,m,p,v,y,M)=>{let T=m[1];if(!x.sewing||T.name!=="needle"){g(),s(null),r(null),a([0,0,0],[0,0,0],[],0),h=-1;return}let b=x.stitchIndex,w=x.fraction,_=Tn[b],S=Xd(w),L=p(_,.855),E=ws(_,1.39,x);E[2]+=.079;let U=x.target,C=y||h!==b||u!==x.stitchStage;if(h=b,u=x.stitchStage,x.stitchStage){s(null);let ne=x.stitchStage===2,Se=ne?1:w,Me=ne?vt(w):0,de=qe(L,E,.44);de[2]=Math.max(L[2],E[2])+.048;let it=ss(b),We=m[0],ue=x.traction||M||x.assisted?We.pos:x.supportPoint,ce=x.held||M?T.pos:U,pe=qe(it,de,Me);pe[0]+=.16*(ue[0]-x.supportPoint[0])*(1-Me),pe[1]+=.16*(ue[1]-x.supportPoint[1])*(1-Me);let O=Array.from({length:65},(ge,D)=>{let A=D/64,z=Se*A,$=z*et,ae=.275*(1-Me)+.038,ee=.058*Math.sin(2*$)+.087*(A-.5);return[pe[0]+ae*Math.cos($),pe[1]+ae*.89*Math.sin($),pe[2]+ee*(1-.68*Me)+.067*Math.sin($+T.roll)*(1-Me)]});o(Se>.004?O:null);let ze=O[0],he=O.at(-1),Fe=1-Me;l(f.solve(de,ue,.018+.12*Fe,v,C)),c(d.solve(E,ze,.01+.081*Fe,v,C)),r(i.solve(he,ce,.009+.18*Fe,v,C)),a(L,de,[-.012,.012,.06*(1-Me)+.018]);return}g();let P=x.held&&at(T.goal,U)<.48,I=w>.015&&!x.held&&!M,N=P||I?U:T.pos,B=_+.58*T.roll+.12,q=1.06-1.86*vt(w*2)+1.23*S,G=.254,W=Array.from({length:31},(ne,Se)=>{let Me=2.59*Se/30,de=G*(Aa(q)-Aa(q+Me)),it=.093*Aa(Me)*Ea(T.roll);return[N[0]+de*Ea(B)-it*Aa(B),N[1]+de*Aa(B)+it*Ea(B),N[2]+G*(Ea(q)-Ea(q+Me))]});s(W);let Y=W.at(-1),te=W[21],oe=p(_-.37,.81);oe[2]+=.025;let Ie=vt((w-.17)/.35),Ee=qe(oe,L,Ie),Z=Y,re=qe(Ee,E,vt((w-.51)/.11));if(a(L,E,[0,0,-.185],vt((w-.13)/.42)),v||C){let ne=i.solve(re,Z,.61*(1-S)+.006,v,C);r(ne)}if(!I)return{handle:te,roll:T.roll+q*.67}}}var{sin:ht,cos:jt,PI:Ei,exp:nM,abs:iM}=Math,hn=(n,e,t=4,i=1)=>n.skin(e,i,i*.81,.62,.87,1,t),r0=(n,e=40)=>Array.from({length:e+1},(t,i)=>n(i/e));function a0(n,e,t){Ti(n,e,!0);let i=gs(1719),{width:s,length:r,angle:a}=t,o=hn(e,"#b85753",6,1.45),l=hn(e,"#d99581"),c=hn(e,"#59141e",8,.7),f=hn(e,t.vein?"#955265":"#cf796c",4,.91),d=hn(e,"#e6a48e",5,.71),h=hn(e,"#98403c",9,2.3),u=hn(e,"#e4ab84",2,.82),g=hn(e,"#6c3440",6,.61),x=hn(e,"#9f2332",5,.46),m=new Bt;n.add(m),m.rotation.z=a,Be(m,h,138,106).setShape((C,P)=>{let I=10*(C-.5),N=9*(P-.5),B=-.33+.13*jt(2*N+I)+.11*ht(4*I+3*N)+.047*jt(15*N-3*I)+.029*ht(33*I+7*N);return[I,N,B-.14*nM(-I*I)]});for(let C of[-1,1]){for(let I=0;I<81;I++){let N=C*(s+.46+i()*1.41),B=(i()-.5)*6,q=.16+i()*.25,G=Ze(m,u,[N,B,-.196+.115*i()],[q,.78*q+.15*i(),q*.76],.107,.85,23);G.rotation.z=i()}let P=I=>[C*(s+.69+.27*ht(I*5+C)),(I-.5)*6,.229+.039*ht(19*I)];Rt(m,C===1?g:x,r0(P),.076,.041);for(let I=0;I<9;I++){let N=P(.09+I*.1);Rt(m,I%2?x:g,r0(B=>St(N,C*B*1.48,.52*B+.067*ht(8*B),.024*ht(B*11)),12),.026,.002,19,7)}}t.branch&&Rt(m,o,[[s*.33,.87,.28],[s+.35,1.24,.28],[1.83,1.56,.29],[2.16,2.69,.14]],.226,.089);let v=e.steel("#b9c1bb"),y=e.steel("#537999");for(let C of[-1,1]){let P=C*(s+1.08);Rt(m,v,[[P,-1.34,.38],[P-.037*C,0,.44],[P,1.37,.38]],.068,.072),Rt(m,y,[[P,1.37,.38],[P*.91,1.67,.42],[P*.46,1.94,.51],[0,1.99,.55]],.091,.087);for(let I=0;I<7;I++)Ze(m,v,[P,-1.24+.39*I,.41],[.096,.085,.091],.023,1,13)}let M=Be(n,c,120,13),T=Be(n,o,120,22),b=Be(n,f,120,22),w=Be(n,l,120,8),_=Be(n,d,120,8),S=Be(n,f,76,30),L=e.skin("#61141c",.67,.67,.02,.29,1,5),E=Be(n,L,120,14),U=Be(n,hn(e,t.vein?"#aa6b7e":"#c56d64",6,.75),72,36);return C=>{let P=C.m,I=(G,W)=>P.point(Et(G,W)),N=(G,W,Y)=>[G*jt(a)-W*ht(a),G*ht(a)+W*jt(a),Y],B=P.late*t.motion;m.position.set(.029*B,.042*B,.079*B),M.setShape((G,W)=>{let Y=qe(I(G,0),I(G,1),W);return Y[2]-=.051+.126*ht(W*Ei)-.093*P.at(Et(G)).seal,Y}),T.setShape((G,W)=>{let Y=Zt*G,te=I(G,1),oe=(s+.69)*jt(Y),Ie=4.21*ht(Y),Ee=N(oe,Ie,-.18+.61*ht(Y)**2+.07*B),Z=qe(te,Ee,W);return Z[2]+=.146*ht(Ei*W)+W*(.042*ht(12*Y+W*9)+.036*jt(43*Y+3*W)),Z}),w.setShape((G,W)=>{let Y=P.point(Et(G,1),.095*W);return Y[2]+=.009+.056*ht(W*Ei)+.01*jt(89*G),Y}),b.setShape((G,W)=>{let Y=I(G,0),te=G*Zt,oe=N(.17*jt(te)-.074,.38*ht(te)+.13,-.87),Ie=qe(Y,oe,W);return Ie[2]+=.043*ht(W*Ei)+.007*ht(9*te+W*6),Ie}),_.setShape((G,W)=>{let Y=P.point(Et(G,0),.088*W);return Y[2]+=.014+.046*ht(W*Ei)+.014*jt(21*Zt*G),Y}),E.setShape((G,W)=>{let Y=Zt*G,te=I(G,0),oe=C.clock;return[te[0]*W,te[1]*W,.467+.034*P.beat+.006*ht(9*te[1]*W+3*te[0]*W-3*oe)+.003*jt(17*te[0]*W+3*oe+2*ht(te[1]*W*8))+.009*W*ht(Y*5+4*oe)]});function q(G,W,Y){let te=I(.074+.352*G,0),oe=(G-.5)*Ei,Ie=-.55*ht(oe)-1.99*W+.173*ht(Ei*W),Ee=r*.73+3.46*W-.54*iM(ht(oe))*(1-W),Z=N(Ie,Ee,.81+.144*B+.24*W+(Y?-.37:.43)*jt(oe)),re=Q(W*2.72),ne=qe(te,Z,re*(2-re));return ne[2]+=.018*ht(17*G+W*3)+.027*jt(6*G+21*W),ne}S.setShape((G,W)=>q(G,W,!1)),U.setShape((G,W)=>q(G,W,!0))}}function o0(n,e,t){Ti(n,e);let i=hn(e,"#ab554e",6,1.89),s=hn(e,"#da9d87",4,1.4),r=hn(e,"#efbb9e",5,.89),a=hn(e,"#edcfb1",5,.372),o=hn(e,"#922e35",6,.81),l=hn(e,"#c97769",4,1.32),c=hn(e,"#521520",8,1.73);Ze(n,c,[0,0,-2.08],[2.5,2.17,1.03],.16,.96,50);for(let u of[-1,1]){let g=u*.81,x=Ze(n,o,[g,-.29,-1.07],[.39,.48,.7],.12,.88,43);x.rotation.y=u*.32;for(let m=0;m<6;m++)Rt(n,o,[[g,-.32,-.81],[g+.089*m,-.56,-1.24],[g+u*.53,-1.05,-1.98]],.065,.14,17,9)}Be(n,i,154,46).setShape((u,g)=>{let x=Zt*u,m=.974+1.46*g;return[1.89*jt(x)*m,1.32*ht(x)*m-.094,.52+1.03*g*g+.168*ht(Ei*g)+g*(.113*ht(x*12+g*9)+.075*jt(23*x-g*6)+.056*ht(43*x))]}),Be(n,l,132,15).setShape((u,g)=>{let x=Zt*u,m=.988+.23*g;return[1.89*jt(x)*m,1.32*ht(x)*m-.091,.53+.113*ht(Ei*g)+.032*ht(14*x+3*g)+.031*jt(26*x+3*g)]});let d=[];for(let u of[-1,1]){let g=t.shape==="cleft"&&u===-1;for(let x of g?[-1,1]:[0]){let m=x===1?t.center:-1.89,p=x===-1?t.center:1.89,v=Be(n,s,x?59:118,32),y=Be(n,r,x?54:108,6),M=Array.from({length:x?9:18},(T,b)=>({stem:Pt(n,a,.011,13),fork:Pt(n,a,.007,8)}));d.push(T=>{let b=(w,_)=>T.leaf(m+w*(p-m),_,u,x);v.setShape((w,_)=>{let S=b(w,_);return S[2]+=.013*ht(59*w+_*7+ht(13*w))+.014*jt(29*w+5*_)*ht(Ei*_),S}),y.setShape((w,_)=>St(b(w,.946+.054*_),0,0,.013+.018*ht(Ei*_))),M.forEach(({stem:w,fork:_},S)=>{let L=(S+.55)/M.length,E=b(L,1),U=[(E[0]<0?-.79:.79)+.083*jt(S*17),-.26+.13*u,-.57],C=qe(U,E,.59);w(U,E,[.083*jt(S*31),.126*u,.09*T.open]),_(C,b(Q(L+.04),.974),[0,.04*u,.02])})})}}let h=t.shape==="band"&&Be(n,hn(e,"#83b5b6",7,.78),100,12);return u=>{d.forEach(g=>g(u.m)),h&&h.setShape((g,x)=>St(u.m.point(Et(g,1)),0,.083*jt(Zt*x),.059*ht(Zt*x)))}}var{PI:Ef,sin:wt,cos:Vn,abs:Xh,atan2:Tf,exp:l0,sqrt:Af}=Math,c0=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),$i=(n,e=.04)=>St(n,0,0,e);function sM(n,e,t){let i=e.skin(t.id==="coronary"?"#283751":"#d3e3de",.35,.45,.16,.64,1,5),s=e.skin(t.id==="coronary"?"#425773":"#b2cdc8",.37,.34,.2,.69,1,5),r=e.steel("#f3eee5"),a=Ai(n,r,36,y=>.017*(.045+.955*vt(y*4.3))),o=Ai(n,i,28,()=>.0095),l=Ai(n,i,68,()=>.011),c=Ai(n,i,20,()=>.011),f=Ai(n,i,16,()=>.011),d=Pt(n,i,.011,19),h=new Ui(16),u=new Ui(28),g=new Ui(20),x=[];function m(){return{thread:Pt(n,i,.012,18),loop:Pt(n,s,.01,16),pair:[0,1].map(()=>Pt(n,i,.009,17)),knot:Ze(n,s,[0,0,0],[.048,.032,.026],.19,.75,14),tips:[0,1].map(()=>Pt(n,i,.01,9))}}let p,v;return(y,M,T)=>{let b=y.m,w=y.working,_=M[1],S=p!==w||v!==y.stage;for(p=w,v=y.stage;x.length<y.ties.length;)x.push(m());x.forEach((Y,te)=>{let oe=y.ties[te];if(Y.knot.visible=!!oe,!oe){for(let ne of[Y.thread,Y.loop,...Y.pair,...Y.tips])ne(null,null,[],0);return}let Ie=$i(b.point(oe.a)),Ee=$i(b.point(oe.b)),Z=$i(qe(Ie,Ee,.52),.079-.055*oe.load),re=tr(Ie,Ee);Y.thread(Ie,Z,[.01,-.017,.041-.036*oe.load]),Y.loop(Z,Ee,[-.01,.022,.035-.029*oe.load]),Y.knot.position.fromArray(Z),Y.knot.rotation.z=Tf(re[1],re[0]),Y.tips.forEach((ne,Se)=>ne(Z,St(Z,(Se?1:-1)*.085,.067*Vn(4*te+Se),.045),[0,.012,.029])),Y.pair.forEach((ne,Se)=>{let Me=Se?Ee:Ie;if(t.shape==="chord")ne(Me,[(Me[0]<0?-.76:.76)+Se*.037,-.19,-.51],[0,-.054,.16*(1-oe.load)]);else if(t.id==="coronary"&&Se===0&&te){let de=y.ties[te-1],it=b.diff(oe.u,de.u);Xh(it)<.29?ne($i(b.point(de.b)),Ie,[0,0,.185*Xh(it)+.065]):ne(null,null,[],0)}else ne(null,null,[],0)})});let L=w&&$i(b.point(w.a),.033),E=w?.b&&$i(b.point(w.b),.025),U=y.stage===3||y.stage===4,C=_.name==="needle"&&!U&&y.stage!==5,P=w?.pass||0,I,N;if(C){let Y=_.pos.slice(),te=.81,oe=.38+_.roll;if(w&&y.stage===1){let Ee=E||b.point({...w.a,l:1-w.a.l});oe=Tf(Ee[1]-L[1],Ee[0]-L[0])+.2*_.roll,Y=qe(L,Ee,P),Y[2]+=-.164*wt(Ef*P)+w.depth*.27+.05,te=1.09-2.02*P}y.stage===2&&(Y=w.end,oe=Tf(Y[1]-E[1],Y[0]-E[0])+.25*_.roll,te=-.94+1.67*w.take);let Ie=c0(36,Ee=>{let Z=2.74*Ee,re=.235,ne=re*(wt(te)-wt(te+Z)),Se=.09*wt(Z)*wt(_.roll+.41);return St(Y,ne*Vn(oe)-Se*wt(oe),ne*wt(oe)+Se*Vn(oe),re*(Vn(te)-Vn(te+Z)))});a(Ie),I={handle:Ie[24],roll:_.roll+te*.47},N=Ie.at(-1)}else a(null);if(!w)return d(null,null,[],0),f(null),c(null),l(null),o(N?u.solve(St(N,-.98,.19,-.16),N,.38,T,S):null),I;let B=y.stage===4?Q(y.force*1.6):0,q=E||L,G=y.pivot,W=U?G:y.leftTail;if(f(h.solve(L,W,.014+.086*(1-B),T,S)),d(L,q,[0,0,-.128],E?1:0),U){let Y=w.angle,te=.2*(1-B)+.029,oe=$i(qe(L,E,.5),.085),Ie=qe(G,oe,B),Ee=c0(68,Z=>{let re=(Z-1)*Y+Tf(w.end[1]-G[1],w.end[0]-G[0]);return St(Ie,Vn(re)*te,wt(re)*te,(.15-.25*Z)*(1-.8*B)+.028*wt(re))});Xh(Y)>.075?l(Ee):l(null),c(g.solve(q,Ee[0],.012+.118*(1-B),T,S)),o(u.solve(Ee.at(-1),w.end,.015+.215*(1-B),T,S))}else{l(null),c(null);let Y=N||w.end;o(u.solve(y.stage===1?L:q,Y,.023+.31*(1-w.take),T,S))}return y.held?I:void 0}}function rM(n,e,t){let i=e.skin("#861326",.56,.64,.12,.32,1,5),s=e.skin("#68101e",.52,.36,.13,.57,1,5),r=e.skin("#751620",.45,.54,.03,.33,.92,5);r.fragmentShader=r.fragmentShader.replace("gl_FragColor=vec4(col,alpha+","col=mix(col,col*vec3(.73,.65,.67),smoothstep(.52,.98,tex.y));gl_FragColor=vec4(col,alpha*(1.-smoothstep(.76,1.,tex.y))+");let a=Be(n,r,84,23);a.renderOrder=2;let o=Array.from({length:18},()=>({pore:Ze(n,s,[0,0,0],[1,1,1],.14,.82,13),track:Pt(n,i,.016,17),bead:Ze(n,i,[0,0,0],[1,1,1],.087,.92,16)})),l=Array.from({length:46},()=>Ze(n,i,[0,0,0],[1,1,1],.076,.91,10)),c=Be(n,new Pn({color:16740428,transparent:!0,opacity:.64,side:mn,depthWrite:!1}),18,24),f=Pt(n,i,.041,24),d=[...Array(6)].map(()=>Pt(n,i,.022,21)),h=new Pn({color:16639909,transparent:!0,opacity:.86}),u=Array.from({length:24},()=>Ze(n,h,[0,0,0],[.016,.022,.016],0,1,9));return g=>{let x=g.m,m=g.clock,p=g.poolPoint,v=g.pool;a.visible=v>.006,a.visible&&a.setShape((_,S)=>{let L=_*Zt,E=(1+.044*Vn(8*L)+.108*wt(3*L+m*.18)+.036*wt(15*L-.27*m))*Af(v)*S;return St(p,1.31*E*Vn(L),.11*E*Vn(L)+.67*E*wt(L),.009+Af(v)*(.038*(1-S**6)+.005*wt(16*S+2*wt(L)*S-m*6)+.006*S*Vn(L*7+S*6)-g.drain*.061*l0(-10*S*S)))});let y=g.punctures.slice().sort((_,S)=>S.rate-_.rate);o.forEach(({pore:_,track:S,bead:L},E)=>{let U=y[E];if(_.visible=!!U,L.visible=!!U&&U.rate>.004,!U){S(null,null,[],0);return}let C=$i(x.point(U.a),.046),P=(.024+.071*U.size)*(.61+.39*l0(-U.age));_.position.fromArray(C),_.scale.set(P,P*.62,.016),L.position.fromArray(C);let I=.017+Af(U.rate)*.122;L.scale.set(I,I*1.27,I*.71);let N=St(p,.21*wt(28*U.a.u)*Af(v),.037,.027);S(C,N,[.093*wt(E*7+m*1.1),.045,.072+.028*g.beat],U.rate>.14?Q(U.age*1.45):0)}),l.forEach((_,S)=>{let L=y[S%Math.max(1,Math.min(3,y.length))];if(_.visible=!!L&&L.rate>.06,!_.visible)return;let E=x.point(L.a),U=(L.age*1.7+S*.613)%1,C=qe(E,p,U);C[0]+=(.081*wt(m*2)+.039*wt(S*13))*wt(Ef*U),C[1]+=.037*wt(S*8),C[2]+=.107*wt(Ef*U)+.05,_.position.fromArray(C),_.scale.setScalar((.011+.03*L.rate)*wt(Ef*U))});let M=g.stage===5,T=x.weakest(),b=$i(x.point(T),.1),w=M?Q(g.residual*1.55):0;c.visible=!x.loop&&w>.055,c.visible&&(c.material.opacity=(.085+.67*g.beat)*w,c.setShape((_,S)=>{let L=(.018+.19*S)*(.78+.22*Vn(29*S-8*m))*w;return St(b,.33*S+Vn(_*Zt)*L,(b[1]>.7?-.91:1.09)*S+wt(_*Zt)*L,.99*S)})),f(b,St(b,.28,-.55,.19),[.021,.027,.28],x.loop&&w>.1?w:0),d.forEach((_,S)=>{let L=Et((S+.5)/6,1),E=x.loop&&M?Q((.81-x.at(L).seal)*1.35):0,U=$i(x.point(L));_(U,St(U,.08*wt(S*7),-.53,.18),[0,0,.064+.093*g.beat],E)}),u.forEach((_,S)=>{if(_.visible=g.tracers||M,!_.visible)return;let L=(.57*m+S/24)%1,E=(1-2*L)*t.length,U=.093*wt(37*S);_.position.fromArray(x.loop?[U*Vn(t.angle)-E*wt(t.angle),U*wt(t.angle)+E*Vn(t.angle),1.05+.07*g.beat]:[.61*wt(11*S),.052+.068*wt(43*S),.24+1.04*L])})}}function f0(n,e,t){let i=t.m.loop?a0(n,e,t.spec):o0(n,e,t.spec),s=sM(n,e,t.spec),r=rM(n,e,t.spec);return(a,o,l,c)=>(i(a),r(a),s(a,l,c))}var{PI:Ci,sin:Vt,cos:Wt,exp:Cf,abs:u0}=Math;function gn(n,e,t=4,i=1.12){return n.skin(e,i,i*.85,.53,.83,1,t)}function qs(n,e,t,i){return Ze(n,e,t,i,.08,.93,34)}function h0(n,e,t=22){let i=e.steel("#ffe5bf",.45),s=Array.from({length:t},()=>Ze(n,i,[0,0,0],[.031,.026,.032],0,1,9));return(r,a)=>s.forEach((o,l)=>{o.visible=!!r.tracers&&!r.stopped,o.visible&&o.position.fromArray(a((l/t+r.transport*.57+80)%1,l))})}function d0(n,e){Ti(n,e);let t=gn(e,"#b65c50"),i=gn(e,"#e6ac90"),s=gn(e,"#dbaf8c"),r=gn(e,"#f2d4aa",5,.65),a=e.steel("#bac8bc"),o=gn(e,"#4b1320"),l=gn(e,"#64b5bc",5,.38),c=gn(e,"#acc7bc",7,.42),f=gn(e,"#ecc5ac");Ze(n,o,[0,0,-1.8],[2.03,2,1.42],.15,1,70),Be(n,t,196,52).setShape((m,p)=>{let v=m*et,y=1+p*2+.13*Vt(Ci*p)*Wt(3*v)+.043*Vt(v*16+6*p)*p,M=tn(v,y);return M[2]+=.38*Vt(Ci*p)+.92*p*p+.096*Vt(17*v+3*p)*p+.07*Vt(7*v-11*p)+.03*Wt(31*v+7*p),M}),Be(n,i,132,16).setShape((m,p)=>{let v=tn(m*et,.925+.25*p);return v[2]+=.077*Vt(Ci*p)+.032*Wt(24*et*m+6*p),v});for(let m of[.99,2.97]){let p=tn(m,1.31);p[2]+=.295,qs(n,i,p,[.188,.151,.073]),p[2]+=.052,qs(n,o,p,[.123,.103,.056])}let d=new Bt;n.add(d);let h=Be(d,c,152,12),u=[];for(let m=0;m<3;m++){let p=et*m/3,v=tn(p,.91),y=[v[0],v[1],v[2]+.47];Rt(d,a,[v,y],.061,.046),qs(d,c,y,[.086,.081,.064]),u.push(Pt(n,l,.017))}let g=Array.from({length:6},(m,p)=>{let v=p>=3,y=p%3,M=Be(v?d:n,v?f:s,53,21),T=v?[]:Array.from({length:14},(b,w)=>qs(n,r,[0,0,0],[.069+.034*Vt(13*w+y),.068+.034*Vt(23*w),.031+.022*Wt(7*w)]));return b=>{let w=v?0:b.progress("remove"+y);M.visible=w<.996;let _=v?b.beat*.88:.15+.24*b.beat;function S(L,E){let U=et*(y+L)/3,C=Vt(L*Ci),P=tn(U,v?.91:.988),I=tn(et*(y+(L>.5?1:0))/3,u0(2*L-1)*(v?.9:.99)),N=qe(I,P,_*(.85+.12*C)),B=qe(P,N,E*(1-w));return B[2]=P[2]+(v?.41:.12)*E+.12*Vt(E*Ci)*C+.025*Wt(27*L+E*5)*C+.13*w,B}M.visible&&M.setShape(S),T.forEach((L,E)=>{L.visible=w<.79,L.visible&&(L.position.fromArray(S(.11+.78*E/13,.69+.19*Vt(E*11+y))),L.position.z+=.013)})}}),x=h0(n,e);return m=>{let p=m.progress("seat"),v=m.residual("cuff");d.visible=p>.002,d.visible&&(d.position.set(-1.46*(1-p),1.22*(1-p),.79*(1-p)),d.rotation.y=.42*(1-p),h.setShape((y,M)=>{let T=et*y,b=tn(T,1+.093*Wt(et*M));return b[2]+=.14+.104*Vt(et*M)+.23*v*Cf(21*(Wt(T-(m.incident?.site.cuff??0))-1))+.1*(1-m.progress("fasten")),b})),g.forEach(y=>y(m)),u.forEach((y,M)=>{let T=et*(M+.5)/3,b=tn(T),w=tn(T,1.31-.21*m.progress("fasten"));w[2]+=.14+.6*(1-m.progress("fasten")),y(b,w,[.06,.035,.13],m.progress("anchor"+M))}),x(m,(y,M)=>[.29*Wt(M*9),.29*Vt(M*9),.9+1.12*y])}}function p0(n,e){Ti(n,e);let t=gn(e,"#b75e57",6),i=gn(e,"#952635"),s=gn(e,"#efb57b",5),r=gn(e,"#db8580"),a=e.steel("#d7e1e6",.22),o=e.steel("#ffe2a0"),l=e.skin("#9ad7d7",.62,.53,.15,.56,.65,5);Be(n,t,148,64).setShape((y,M)=>[9*(y-.5),7*(M-.5),-.93+.2*Vt(12*M+4*y)+.072*Wt(73*M-11*y)+.07*Vt(11*y+8*M)]);let f=(y,M,T)=>{let b=pn(y);return[b[0],b[1]+T*Wt(M),b[2]+T*Vt(M)]},d=(y,M=98)=>Array.from({length:M+1},(T,b)=>y(b/M));Be(n,i,158,34).setShape((y,M)=>f(1.57*y-.285,-Ci*M,.713+.031*Wt(45*y+4*M)));let u=[];for(let y of[-1,1]){Rt(n,r,d(T=>f(T*1.57-.285,y>0?0:Ci,.786)),.12,.14,122),Rt(n,t,d(T=>f(T*1.57-.285,y>0?0:Ci,1)),.14,.18,140);let M=Be(n,s,112,18);u.push((T,b)=>M.setShape((w,_)=>{let S=.13+.76*w,L=pn(S),E=Cf(-(((S-.5)/.163)**2)),U=E*(.51*(1-T)/.73+.064)*(1+.047*Wt(31*w+9*_)+.04*Vt(w*73));return L[1]+=y*(.735-U*Vt(_*Ci)-.044*b*E),L[2]+=.28*Wt(Ci*_)-.035,L}))}let g=Rt(n,o,d(y=>{let M=pn(.07+.84*y);return M[2]+=.13,M}),.026,.016,120),x=Be(n,l,44,48),m=Array.from({length:12},(y,M)=>Be(n,a,5,82)),p=[-1,1].map(()=>qs(n,o,[0,0,0],[.038,.109,.111])),v=h0(n,e,29);return y=>{let M=I=>y.progress(I),T=M("wire")*(1-M("unlink"));g.visible=T>.001,g.geometry.setDrawRange(0,Math.ceil(120*T)*16*6),u.forEach(I=>I(y.lumen,y.beat));let b=M("deliver"),w=M("deploy"),_=M("withdraw"),S=M("cross")*(1-M("empty")),L=.07+(b?.45*b:.43*S),E=.096+.495*w,U=y.residual("mesh"),C=(I,N)=>E-.153*U*Cf(-(((I-(y.incident?.site.axial??0))/.058)**2)+4*(Wt(N)-1));m.forEach((I,N)=>{I.visible=b>.001,I.visible&&I.setShape((B,q)=>{let G=L+(q-.5)*.413,W=et*(N%6)/6+(N<6?1:-1)*q*5.5,Y=f(G+.003*Wt(et*B),W,C(G,W)+.015*Vt(et*B));return Y[2]+=.025,Y})});let P=b?.45*b*(1-_):.43*S;if(x.visible=P>.001,x.visible){let I=.062+(b?.49*w*(1-Q(_*6)):.24*M("expand")*(1-Q(M("empty")*6)));x.setShape((N,B)=>f(.07+P+.375*(B-.5),et*N,I*Vt(Ci*B)**.26))}p.forEach((I,N)=>{I.visible=x.visible,I.visible&&I.position.fromArray(pn(.07+P+.175*(2*N-1)))}),v(y,(I,N)=>f(I,1.5+.91*Wt(7*N),.6+.055*Wt(N)))}}function m0(n,e){Ti(n,e);let t=gn(e,"#aa4f49"),i=gn(e,"#e59584"),s=gn(e,"#561522",6),r=gn(e,"#d69772",5,.41),a=gn(e,"#863c34",5,.53),o=Be(n,t,148,91),l=(h,u)=>.31+.023*Wt(8*h+5*u)+.043*Vt(8*u+3*h)+.024*Vt(15*h-21*u)+.009*Wt(32*u+4*h)+.05*(h*h+u*u);o.setShape((h,u)=>{let g=7*(h-.5),x=5.7*(u-.5),m=0;for(let p of[-1,1])for(let v of[-1,1])m+=Cf(-5*((g-1.05*p)**2+(x-.65*v)**2));return[g,x,l(g,x)-.61*m]});let c=[],f=[],d=[];for(let h of[-1,1]){for(let u of[-1,1]){let g=1.05*h,x=u*.65;Be(n,i,80,22).setShape((v,y)=>{let M=et*v,T=.236+.35*y+.016*Wt(9*M);return[g+1.09*T*Wt(M),x+T*.88*Vt(M),-.29+1.03*y-.241*y**8+.036*Wt(5*M+3*y)]}),qs(n,s,[g,x,.03],[.36,.31,.22]);let p=qs(n,r,[g,x,.27],[.069,.066,.04]);d.push({focus:p,s:h,v:u});for(let v=0;v<3;v++){let y=new Pn({color:16767382,transparent:!0,depthWrite:!1}),M=new Mt(new bi(1,.013,5,64),y);n.add(M),M.position.set(g,x,.72),f.push({ring:M,s:h,v:u,j:v})}}for(let u=0;u<72;u++){let g=Ks(h,u/72);g[2]=l(g[0],g[1])+.043;let x=qs(n,u%4?r:a,g,[.088,.087,.043]);c.push({s:h,j:u,o:x})}}return h=>{d.forEach(({focus:u,s:g,v:x})=>{let m=h.progress("map"+g+"_"+x);u.visible=m>.5,u.scale.setScalar(.078+.021*Vt(h.eddy*17))}),f.forEach(({ring:u,s:g,v:x,j:m})=>{let p=(h.eddy*1.32+m/3+(x+g)*.12+1)%1,v=h.isolation(g);u.visible=!!h.tracers||h.step.phase===3,u.scale.setScalar(.14+p*(v>.99?.21:1.08)),u.material.opacity=.85*(1-p)*(v>.99?.31:1)}),c.forEach(({s:u,j:g,o:x})=>{let m=u===h.incident?.site.side&&u0(g-h.incident.site.line)<2,p=h.progress(Fa(u,Math.floor(g/18)));x.visible=p>g%18/18&&!(m&&h.residual("wave")>.25);let v=1+.14*Wt(g*63);x.scale.set(.077*v,.103*v,.024*v),x.rotation.z=et*g/72})}}var{sin:Gn,cos:Lr,sqrt:qh}=Math;function g0(n,e,t){let i=e.skin(t?"#960b23":"#a4a02c",.44,.67,.09,.38,1,5),s=e.skin(t?"#4a0813":"#564310",.4,.72,.08,.31,1,5),r=e.steel("#c4d6cd"),a=new Bt;n.add(a);let o=Ze(a,s,[0,0,0],[1,1,1],.16,.86,28),l=Be(a,i,77,19),c=Pt(a,i,.045),f=Array.from({length:29},()=>Ze(a,i,[0,0,0],[1,1,1],.087,1,13)),d=Ze(n,r,[0,0,0],[.096,.027,.032],.05,.42,20),h=new Pn({color:16746584,transparent:!0,opacity:.65,depthWrite:!1}),u=Be(a,h,16,20),g=new Pn({color:16760195,transparent:!0}),x=new Mt(new bi(.172,.014,8,44),g);return a.add(x),m=>{let p=m.incident,v=m.repairs.at(-1),y=p?["drain","verify"].includes(m.step.kind):v,M=p||v;if(d.visible=!!y&&["bile","bleed","seam","gap","cuff","valve"].includes(M.key)&&(t||m.step.phase<=3),d.visible&&(d.position.fromArray(M.uv?Na(m,...M.uv):M.p),d.position.z+=.052,d.rotation.z=.89),a.visible=!!p,!p)return;let{age:T,p:b,key:w,level:_,source:S}=p,L=S>.005,E=["mesh","wave"].includes(w),U=t?w==="cuff"?1-m.beat:m.beat:.45,C=S*(.58+.42*U)*(w==="bile"?1-.93*m.depleted:1),P=["gap","valve","cuff"].includes(w),I=(w==="gap"?.59+.41*U:U)*S;if(u.visible=P&&I>.015,u.visible){let B=b[1]>.81?-1:1;h.opacity=.56*I,u.setShape((q,G)=>{let W=et*q,Y=(.018+.106*G)*(.85+.15*Gn(31*G-T*11))*I;return[b[0]-.31*G+.021*Gn(T*7+G*12)+Lr(W)*Y,b[1]+B*(.69*G+Gn(W)*Y),b[2]+.87*G+Gn(W)*Y]})}o.visible=L&&!E,o.position.fromArray(b),o.scale.set(.132*C,.049*S,.032),o.rotation.z=-.41,w==="mural"&&o.scale.set(.21*S,.135*S,.15*S),x.visible=L&&E,x.position.fromArray(b),x.position.z+=.16,x.scale.setScalar(1.1+.24*Gn(T*7)),g.opacity=C,l.visible=p.wet&&_>.001,l.position.fromArray(p.pool),l.visible&&l.setShape((B,q)=>{let G=B*et,W=q*(1+(.082*Lr(5*G)+.061*Lr(9*G+.27*T)+.08*Gn(4*G)+.038*Gn(16*G-T*.35))*q);return[W*Lr(G),W*Gn(G),.095*(1-q**5)+.005*Lr(28*q-T*9)+.009*Gn(24*q+Lr(G*5)+T*4)+.02*Math.exp(-440*(q-.94)**2)]}),l.scale.set(.65*qh(_),.43*qh(_),qh(_)),l.rotation.z=.24+.04*Gn(T*4);let N=Q(T*2.6);c(b,p.pool,[-.048,.03,.085],p.wet&&L&&C>.093?N:0),f.forEach((B,q)=>{if(B.visible=L&&!E&&w!=="mural",!B.visible)return;let W=(T*(t?1.54:1.04)+q*.618)%1*N,Y=p.wet?qe(b,p.pool,W):[b[0]-.38*W,b[1]+(b[1]>.81?-.69:.69)*W,b[2]+.88*W];Y[0]+=.118*W*Gn(43*q)+(p.wet?-.06:0)*Gn(Math.PI*W),Y[1]+=.074*W*Lr(q*19),Y[2]+=.101*Gn(Math.PI*W)+.033,B.position.fromArray(Y);let te=(P?I:C)*(.018+.022*Gn(q*33)**2);B.scale.set(te,te*1.3,te*1.6)})}}function aM(n,e,t){let i={value:0},s={value:0},r={value:0},a={value:0},o=new $t({uniforms:{clock:i,phase:s,speed:r,pressure:a,light:e.power},vertexShader:`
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
    }`,side:mn});return Be(n,o,96,48).setShape((c,f)=>[(t?.17:0)+(t?1.23:1.86)*Math.cos(et*c)*f,(t?.03:-.1)+(t?1.14:1.35)*Math.sin(et*c)*f,t?-.59:-1.19]),c=>{i.value=c.eddy,s.value=c.transport,r.value=c.flow,a.value=c.recoil}}function x0(n,e,t){let i=t==="coronary",s=t==="septum",r=!i&&aM(n,e,s),a=new Pn({color:16766646,transparent:!0,opacity:.83,depthWrite:!1}),o=new ds(new In(1,8,6),a,i?11:38);o.frustumCulled=!1,n.add(o);let l=new un,c=new k(0,0,1),f=new k;return d=>{if(r&&r(d),o.visible=!!d.tracers&&!d.stopped&&(!s||d.progress("unroll")<.99),!o.visible)return;let h=d.flow<0;a.color.set(h?16741205:16769973),a.opacity=i?.85:Q(Math.abs(d.flow)*2.9,.08,.9);for(let u=0;u<o.count;u++){let g=u*13/o.count+d.transport*(i?.48:1.05),x=g-Math.floor(g),m=u*2.4+.32*Math.sin(x*4+u),p=.19+.81*(u*29%41)/41,v,y;if(i){let T=b=>{let w=d.pose(mi(.849-.75*b));return w[2]+=.104,w};v=T(x),y=T(x+.019)}else{let T=b=>{let w=s?.68*(.39+.61*b):.75*(.44+.56*b)*(.18+.82*d.opening);return[(s?.17:0)+Math.cos(m)*w*p,(s?.03:-.17)+Math.sin(m)*w*p*.68,s?-.39+b*1.58:1.48-b*2.4]};v=T(x),y=T(x+.035)}l.position.fromArray(v),f.fromArray(y).sub(l.position).normalize(),l.quaternion.setFromUnitVectors(c,f);let M=.018*Q(Math.min(x,1-x)*12);l.scale.set(M,M,M*(1.5+Math.abs(d.flow)*3.2)),l.updateMatrix(),o.setMatrixAt(u,l.matrix)}o.instanceMatrix.needsUpdate=!0}}var{cos:Yh,sin:Qt}=Math;function _0(n,e){Ti(n,e,!0);let t=gs(1478),i={value:0},s={value:0},r={value:0},a={value:new Te},o=new Bt;n.add(o);let l=(...C)=>{let P=e.skin(...C);return Object.assign(P.uniforms,{pulse:i,late:s,stability:r,anchor:a}),P.vertexShader=Id+P.vertexShader.replace("  if(tissue==1.",Ld+"  if(tissue==1."),P},c=l("#a94f54",2.05,1.41,.67,1.09,1,9),f=l("#8b3840",1.47,1.29,.7,1.05,1,6),d=l("#983239",.57,.65,.51,.64,1,5),h=l("#c07767",1.4,.93,.68,.84,1,5),u=l("#623e53",.7,.64,.46,.68,1,5),g=l("#955966",1.1,.72,.78,.84,1,5),x=l("#d19372",1.06,.89,.72,1.09,1,2),m=l("#e5ad88",1.06,.89,.55,.97,1,2),p=l("#f7c7b2",1.28,.57,.69,.89,.18,4);Be(o,c,184,118).setShape((C,P)=>ar(P,et*C)),Rt(o,h,[[-.33,1.08,-.35],[-.45,1.91,-.16],[-.34,2.5,-.28],[.16,2.83,-.42],[.78,2.59,-.84],[.91,1.42,-1.47]],.495,.36,76,40);for(let C=0;C<3;C++){let P=-.32+.31*C;Rt(o,h,[[P,2.66,-.38],[P+.02,3.11,-.45],[P+.14*(C-1),3.62,-.54],[P+.24*(C-1),4.5,-1.4]],.153,.098,28,18)}Rt(o,g,[[-.5,.64,.24],[-.19,1.19,.5],[.18,1.64,.36],[.58,2.07,-.18],[1.47,2.3,-.93],[2.74,2.38,-1.78]],.4,.263,54,34),Rt(o,g,[[.49,1.9,-.06],[.27,2.01,-.73],[-1.49,2.05,-.8],[-2.14,2.23,-1.37]],.26,.22,38),Rt(o,u,[[-1.54,-1.14,-1.08],[-1.54,.98,-.54],[-1.4,2.1,-.38],[-1.52,3.6,-.88]],.35,.27,40,28),Ze(o,f,[-1.66,.86,-.21],[.85,1.13,.87],.065,.87,92).rotation.z=-.27,Ze(o,f,[.96,1.25,-.48],[.92,.71,.93],.094,.91,85).rotation.z=.16,Ze(o,f,[-1.13,1.42,.39],[.71,.45,.37],.13,.74,70).rotation.z=-.25,Ze(o,f,[.89,1.33,.31],[.51,.33,.38],.17,.83,64).rotation.z=.44;let y=(C,P,I)=>{let N=ar(C,P);return N[2]+=I,N},M=(C,P)=>Array.from({length:C},(I,N)=>P(N/(C-1))),T=M(54,C=>{let P=.9-.862*C;return y(P,gi(P),.103-.045*C)});T.unshift([.27,1.48,.12],[.05,1.39,.56]),Rt(o,d,T,.085,.026,132,19);let b=C=>gi(C)-.145+.024*Qt(C*17);Rt(o,u,M(58,C=>{let P=.09+C*.79;return y(P,b(P),.044)}),.022,.074,97,14);for(let C=0;C<14;C++){let W=function(oe,Ie){let Ee=(t()-.5)*.38;return M(26,Z=>{let re=oe+(1-oe)*Z,ne=N*(1-re*B)-.024*Qt(re*5+C)*re-.01*Qt(11*re+C),Se=Y(ne+Ie*Z+.008*Qt(8*Z)),Me=(P?gi(N):b(N))+I*(.24+N*q)*re+.056*Qt(10*re+C)*re+Ee*Z+.025*Qt(6*Z)*Z;return y(Se,Me,.052-.034*re)})},P=C%2===0,I=P?1:-1,N=.815-.05*C+.026*(t()-.5),B=.15+t()*.26,q=.57+.41*t(),G=(oe,Ie=0)=>{let Ee=N*(1-oe*B)-.024*Qt(oe*5+C)*oe-.01*Qt(11*oe+C),Z=(P?gi(N):b(N))+I*(.24+N*q)*oe+.056*Qt(10*oe+C)*oe+Ie;return y(Ee,Z,.051-.038*oe)},Y=oe=>Math.max(.03,Math.min(.875,oe)),te=P?d:u;Rt(o,te,M(29,oe=>G(oe)),.042,.004,39,10);for(let oe=1;oe<4;oe++)Rt(o,te,W(.17*oe,(oe%2?1:-1)*(.05+t()*.09)),.018,.002,22,7)}for(let C of[-1,1])Rt(o,C<0?d:u,M(29,P=>y(.838+.027*Qt(4*P),C*P*1.9,.056)),.079,.041,56,14),C<0&&Rt(o,d,M(27,P=>y(.832-P*.583,-1.25+.51*P,.048)),.052,.014,48,10);let w=new un;for(let C of[x,m]){let P=new ds(new In(1,11,8),C,490);P.frustumCulled=!1;for(let I=0;I<P.count;I++){let N=I<184,B=t()<.5?-1:1,q=N?.817+t()*.093:.14+.712*t()**.64,G=N?(t()-.5)*2.86:gi(q)+B*(.056+.165*t()**2),W=N?.04+.065*t():(.015+.053*t())*(.49+q),Y=y(q,G,.012+t()*.016);w.position.set(...Y),w.rotation.set(.18*t(),G,t()*3),w.scale.set(W*1.82,W*1.21,W*.31),w.updateMatrix(),P.setMatrixAt(I,w.matrix)}o.add(P)}Be(o,p,26,87).setShape((C,P)=>{let I=.19+.64*P;return y(I,gi(I)+.45*(C-.54),.062+.13*Qt(C*Math.PI)**2+.012*Qt(31*C+76*P))});for(let C of[-1,1])Be(o,m,34,125).setShape((P,I)=>{let N=.104+.745*I,B=gi(N)+C*(.039+P*(.182+.045*Qt(N*28)+.046*Yh(N*36)));return y(N,B,.029+.018*Qt(65*I+4*P)+.017*Yh(29*P+146*I)-.094*P**5-.013*(P-.49)**2)});for(let C of[-1,1])Be(o,p,33,105).setShape((P,I)=>{let N=.19+.654*I,B=gi(N)+C*(.073+P*(.56+.061*Qt(N*28)));return y(N,B,.024+.086*(1-P)**2+.009*Qt(I*71+4*P))});for(let C of[-1,1])Be(n,e.skin("#b68890",1.34,1.82,.88,1.2,1,4),46,100).setShape((I,N)=>{let B=(N-.5)*8;return[C*(2.89+.18*B+.28*Qt(N*5)+.069*Qt(29*N)+1.49*I),B,-.57+I*2.35+.07*Yh(15*I+5*N)+.029*Qt(51*I+21*N)]});let _=l("#e4b36d",.44,.56,.44,.7,1,5);for(let C=0;C<6;C++){let P=mi(.583+C*.012);P[2]+=.051,Ze(o,_,P,[.076+.026*Qt(C*.75),.085,.048],.22,.88,19)}let S=Rt(o,l("#ce6763",.82,.95,.46,.81,1,5),gl,.127,.106,86),L=l("#80ccd3",.4,.57,.11,.8,1,5),E=Array.from({length:12},(C,P)=>{let I=P*Math.PI/6-.45;return{s:Pt(o,L,.012),a:I,knot:Ze(o,L,Es(I,1.21),[.029,.024,.038],.085,1,14)}}),U=Array.from({length:11},()=>Ze(n,e.steel("#ffddac"),[0,0,0],[.029,.034,.029],0,1,10));return C=>{let P=C.progress("graft");if(S.visible=!!P||C.step.kind==="graft",S.visible){let I=S.geometry.index.count/3;S.geometry.setDrawRange(0,Math.ceil(I*(.35+.65*P))*3)}E.forEach(({s:I,a:N,knot:B},q)=>{let G=Q(C.progress("pass"+Math.floor(q/3))*3-q%3),W=Es(N,.59),Y=Es(N,1.27-.22*C.progress("bind"));W[2]+=.045,Y[2]+=.062,I(W,Y,[0,0,.123-.076*C.progress("bind")],G),B.visible=G>.9,B.position.fromArray(Y)}),U.forEach((I,N)=>{if(I.visible=!!C.tracers&&C.graft>.12,!I.visible)return;let B=_t(gl,(N/11+C.transport*.54)%1);B[2]+=.132,I.position.fromArray(C.pose(B))}),i.value=C.beat,s.value=C.late,a.value.fromArray(C.anchor),r.value=C.stable}}var{sin:dt,cos:Hn,exp:d3,PI:xs}=Math;function v0(n){let{position:e,uv:t}=n.geometry.attributes;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getY(i);t.setXY(i,.5+.123*s+.018*dt(r*3+s),.5+.136*r+.024*dt(s*3+r))}t.needsUpdate=!0}function y0(n,e){Ti(n,e);let t=e.skin("#651e27",1.6,.82,.41,.92,1,6),i=e.skin("#9e4139",1.3,.89,.53,1.13,1,6),s=e.skin("#9b4b40",.7,.9,.75,.93,1,6),r=e.skin("#ce806c",1.4,.95,.68,1.04,1,4),a=e.skin("#eacfb1",.35,.84,.42,.67,1,5);for(let o=0;o<25;o++){let l=et*o/25,c=Ze(n,o%3?t:i,[1.05*Hn(l),1.47*dt(l),-2.04+.24*dt(31*l)],[.24,.67,.42],.15,.79,40);c.rotation.z=l-1.48}return{deep:t,muscle:i,tissue:r,cords:a,ridges:s}}function M0(n,e){let{deep:t,muscle:i,tissue:s,cords:r}=y0(n,e),a=e.skin("#360f18",1.4,1.3,.91,1.17,1,8);Ze(n,a,[0,0,-2.55],[1.22,1.2,.88],.19,.95,70);let o=e.skin("#e4b499",1.45,.61,.51,.97,1,4),l=e.skin("#edc4a3",.33,.28,.25,.85,1,5),c=e.skin("#81d4d1",.46,.32,.1,.82,1,5),f=(m,p)=>[1.73*Hn(m)*p,1.14*dt(m)*p-.04-.1*dt(m)**2,.51-.095*Hn(2*m)+.048*dt(3*m)],d=Be(n,i,168,56);d.setShape((m,p)=>{let v=et*m,y=f(v,.962+1.68*p);return y[2]+=.21*dt(xs*p)+.87*p*p+.14*dt(10*v+4*p)*p+.076*dt(7*p+5*v)+.047*dt(19*p+8*v)*p+.1*Hn(19*p+2*dt(7*v)+v)*p,y}),v0(d),Be(n,s,140,29).setShape((m,p)=>{let v=et*m,y=f(v,.928+.31*p);return y[2]+=.118*dt(p*xs)-.032+.03*dt(15*v+3*p)+.015*Hn(42*v+9*p)+.035*Hn(5*v+3*p),y});for(let m of[-1,1]){let p=Ze(n,i,[m*.86,-.21,-1.39],[.41,.47,.81],.09,.9,65);p.rotation.y=m*.39,Ze(n,t,[m*1.46,.04,-.52],[.68,1.26,.77],.15,.78,64);for(let v=0;v<6;v++){let y=m*.76+.034*v;Rt(n,i,[[y,.05*v-.45,-.81],[y*1.12,.03*v-.54,-1.24],[y*1.46,-.85,-2.21]],.072,.13)}}let h=[-1,1].map(m=>{let p=Be(n,o,106,35),v=Be(n,l,92,7),y=Array.from({length:16},(M,T)=>({u:.078+.846*T/15,cord:Pt(n,r,.008+.005*(T%3)/2),fork:Pt(n,r,.007,11)}));return M=>{p.setShape((T,b)=>{let w=On(T,b,m,M);return w[2]+=.016*dt(33*T+b*5+Hn(17*T))*dt(b*xs)+.007*dt(91*T+b*5)*dt(b*xs),w}),v.setShape((T,b)=>{let w=On(T,.947+.053*b,m,M);return w[2]+=.027*dt(xs*b),w}),y.forEach(({u:T,cord:b,fork:w},_)=>{let L=[(T<.5?-1:1)*(.79+.087*Hn(_*7)),-.23+.16*m+.071*dt(11*_),-.76+.06*Hn(_*3)],E=On(T,1,m,M),U=[.077*dt(_*31),.13*m,.11*M.opening];b(L,E,U),w(E.map((C,P)=>C*.59+L[P]*.41+.968*U[P]),On(T+.044,.97,m,M),[0,.04*m,.016])})}}),u=Be(n,e.skin("#91bcbe",.85,.72,.14,.73,1,7),128,10),g=Array.from({length:18},(m,p)=>{let v=xl(p*et/18),y=Ze(n,c,v,[.037,.044,.082],.05,1,16);return y.position.z+=.05,y}),x=[.47,.55].map(m=>({u:m,draw:Pt(n,c,.019,22),knot:Ze(n,c,[0,0,0],[.048,.034,.03],.045,1,18)}));return m=>{h.forEach(y=>y(m));let p=m.compare&&m.step.kind==="review",v=p?0:m.progress("ring");u.visible=v>.001,u.visible&&u.setShape((y,M)=>{let T=et*y,b=xl(T),w=1+.044*Hn(M*et);return[b[0]*w-1.34*(1-v),b[1]*w+1.17*(1-v),b[2]+.071*dt(et*M)+.63*(1-v)]}),g.forEach((y,M)=>y.visible=!!v&&m.progress("cinch"+Math.floor(M/6))>M%6/6),x.forEach(({u:y,draw:M,knot:T},b)=>{let w=p?0:m.progress("chord"+b),_=On(y,.902,-1,m);T.position.fromArray(_),T.position.z+=.033,T.visible=w>.6,M([y>.5?.72:-.72,-.31,-.68],_,[.04,-.046,m.opening*.11+.24*(1-w)],w)})}}function b0(n,e){let{deep:t,muscle:i,tissue:s,ridges:r}=y0(n,e),a=e.skin("#d6b4a3",1.72,1.47,.05,1.23,1,7),o=e.skin("#244458",.23,.63,.16,.74,1,5),l=e.skin("#dfc0b4",.28,.44,.15,.8,1,7),c=e.skin("#a5524e",2.12,1.41,.92,1.15,1,4),f=Ze(n,t,[.21,.07,-2.62],[2.02,2.06,1.06],.062,.87,92),d=Be(n,s,176,44),h=b=>d.setShape((w,_)=>{let S=et*w,L=ws(S,.926+.59*_*_+.045*dt(5*S+.4)+.026*dt(9*S+1.1),b);return L[2]+=.088*dt(_*xs)-.89*(1-_)**8+.023*dt(21*S+4*_)+.014*dt(17*_-42*S)+.04*dt(5*S-2*_),L}),u=Be(n,c,174,72);u.setShape((b,w)=>{let _=et*b,S=An(_,1.13+3.9*w);return S[2]+=-.037+.16*dt(7*_+7*w)*w+.047*Hn(16*w+5*_)+.071*dt(19*_+7*w)*dt(w*xs)+.068*Hn(3*_+7*w)+1.19*w*w+.19*dt(xs*w),S}),v0(u);for(let b=0;b<11;b++){let w=2.18+.115*b,_=2.23+.37*dt(2*b),S=Array.from({length:14},(L,E)=>{let U=w+E*.088,C=An(U,_+.071*dt(U*11+b*.48)+.044*E);return C[2]+=.1+.16*Hn(2*U+.3*b)+.03*E-.55*((E-6.5)/6.5)**6,C});Rt(n,b%3?r:i,S,.091,.046,20,11)}let g=Be(n,a,144,60),x=g.geometry.attributes.uv;for(let b=0;b<x.count;b++){let w=et*x.getX(b),_=.5*x.getY(b);x.setXY(b,.5+_*Hn(w),.5+_*dt(w))}x.needsUpdate=!0;let m=Be(n,l,112,6),p=Tn,v=s0(n,e,o),y=p.map((b,w)=>({a:b,stitch:Pt(n,o,.012),loop:Pt(n,o,.009),knot:Ze(n,o,[0,0,0],[.042,.032,.027],.11,1,22),tails:[Pt(n,o,.011,12),Pt(n,o,.011,12)]})),M=e.skin("#811322",.57,.57,.23,.34,1,5),T=p.map(()=>Ze(n,M,[0,0,0],[1,1,1],.09,1,23));return(b,w,_,S,L,E)=>{f.position.z=-2.65+.14*b.beat;let U=mu(b);return h(b),g.setShape((C,P)=>U(et*C,P)),m.setShape((C,P)=>{let I=U(et*C,.946+.054*P);return I[2]+=.012+.018*dt(xs*P),I}),y.forEach(({a:C,stitch:P,loop:I,knot:N,tails:B},q)=>{let G=b.progress("stitch"+q),W=ll(b,q),Y=U(C,.855),te=ws(C,1.39,b);Y[2]+=.017,te[2]+=.076;let oe=.113+.097*(1-W),Ie=b.stitchIndex>q,Ee=Y.map((Se,Me)=>Se*.56+te[Me]*.44);Ee[2]=Math.max(Y[2],te[2])+.048;let Z=Ie?1:Q((G-.9)*10);P(Y,Ee,[.007,.009,.35*oe],Z),I(te,Ee,[-.013,.014,oe*.47],Z),N.visible=Ie,N.position.fromArray(Ee),B.forEach((Se,Me)=>{let de=Me===0?-1:1;Se(Ee,[Ee[0]+.133*de,Ee[1]+.056*de+.024*Math.cos(C),Ee[2]+.062],[0,.025*de,.033],Ie?1:0)});let re=T[q],ne=Q((G-.35)*4)*(.061-.039*W)*(.81+.19*b.recoil);re.visible=ne>0,re.position.fromArray(te),re.scale.set(ne,ne*1.39,ne*.63)}),v(b,_,U,S,L,E)}}function S0(n,e){let t=new Cn(2,2,{depthTexture:new Wi(2,2,Qn),samples:0}),i=new Te,s=new xr,r=new wr(-1,1,1,-1,0,2),a=new $t({uniforms:{rgb:{value:t.texture},depth:{value:t.depthTexture},size:{value:i},nearFar:{value:new Te(e.near,e.far)}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`});return s.add(new Mt(new Mi(2,2),a)),o=>{n.getDrawingBufferSize(i),(t.width!==i.x||t.height!==i.y)&&t.setSize(i.x,i.y),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),n.render(s,r)}}var Go=new k;function ci(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Go.copy(e),Go[i]=0,Go.normalize();let c=.5*a/(a+o),f=1-Go.angleTo(n)/l;return Math.sign(Go[t])===1?f*c:o/(a+o)+c+c*(1-f)}var Rf=class n extends Xi{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,f=new k(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,x=new k,m=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=f.x*Math.sign(l.x)+c.x*r,d[p+1]=f.y*Math.sign(l.y)+c.y*r,d[p+2]=f.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[v+0]=ci(x,c,"z","y",r,i),u[v+1]=1-ci(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),u[v+0]=1-ci(x,c,"z","y",r,i),u[v+1]=1-ci(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),u[v+0]=1-ci(x,c,"x","z",r,e),u[v+1]=ci(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[v+0]=1-ci(x,c,"x","z",r,e),u[v+1]=1-ci(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[v+0]=1-ci(x,c,"x","y",r,e),u[v+1]=1-ci(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),u[v+0]=ci(x,c,"x","y",r,e),u[v+1]=1-ci(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function w0(n,e,t,i,s=!1){let r=e.steel("#d8d0c9"),a=e.steel("#524859",.21),o=e.steel("#8b8c91"),l=e.steel("#fff6df",.12),c=e.steel("#252530",.26),f=new Bt;n.add(f);let d={};function h(T,b,w,_,S,L){let E=new Mt(b,w);return E.position.set(_,S,L),T.add(E),E}function u(T,b,w,_,S,L){let E=new yr(S,_,w-b,36);return E.rotateX(Math.PI/2),h(T,E,L,0,0,(b+w)/2)}function g(T,b,w,_,S,L,E,U=r){return h(T,new Rf(b,w,_,2,.012),U,S,L,E)}let x=new Bt;if(i){let T=e.steel("#84cdca",.18);for(let b of[0,.92]){g(x,.16,.94,.086,b,0,-.032,T),g(x,.118,.93,.074,b,0,.038);for(let w=0;w<6;w++){let _=u(x,.072,.087,.034,.034,o);_.position.x=b,_.position.y=-.357+w*.143}}Xs(x,[[0,.36,.045],[.086,.565,.128],[.54,.595,.16],[.87,.545,.12],[.92,.36,.045]],.041,r,36),n.add(x)}for(let T of i?["grasp","probe","needle","stabilizer","suction","catheter"]:Object.keys(Oa)){let b=new Bt,w=[];if(f.add(b),d[T]={part:b,jaws:w},T==="catheter"){u(b,.04,12,.034,.047,e.steel("#338c92")),u(b,0,.124,.054,.054,r),h(b,new In(.054,20,12),l,0,0,0);for(let _=0;_<5;_++)u(b,.18+_*.125,.224+_*.125,.041,.041,r)}else if(T==="stabilizer"){u(b,.06,11,.066,.113,r),u(b,.53,10,.095,.122,a),h(b,new In(.104,22,16),o,0,0,.03);for(let _=0;_<4;_++)u(b,.25+_*.06,.28+_*.06,.072,.072,o)}else if(T==="hook"||T==="probe")u(b,.79,13,.109,.135,a),u(b,.78,.82,.115,.115,c),u(b,.27,.79,.039,.106,l),u(b,.14,.3,.029,.029,r),T==="hook"?Xs(b,[[0,0,.17],[0,0,.055],[.024,0,.005],[.095,0,-.025],[.125,0,.06]],.028,r,26):(u(b,0,.18,.018,.028,r),h(b,new In(.044,18,12),r,0,0,0));else if(T==="suction"||T==="bag"){u(b,.04,12,.092,.108,r),u(b,0,.06,.099,.099,o),u(b,-.002,.001,.078,.078,c);for(let _=0;_<4;_++)u(b,.21+.047*_,.231+.047*_,.095,.095,o);if(T==="bag"){let _=h(b,new bi(.41,.021,12,54),l,0,0,-.35);_.scale.x=1.2,_.rotation.x=1.35}}else{u(b,1.15,12,.107,.136,a),u(b,.52,1.17,.098,.11,r),u(b,.42,.56,.075,.097,o);for(let L of[.52,.58,1.1,1.17])u(b,L,L+.018,.11,.11,o);let _=u(b,-.088,.088,.067,.067,r);_.position.z=.46,_.rotation.x=Math.PI/2;let S=u(b,-.092,.092,.032,.032,c);S.position.z=.46,S.rotation.x=Math.PI/2;for(let L of[-1,1]){let E=new Bt;if(b.add(E),w.push(E),E.position.set(.017*L,0,.46),T==="grasp"){let U=new pa;U.moveTo(-.06,0),U.lineTo(-.065,.399),U.quadraticCurveTo(-.063,.47,0,.47),U.quadraticCurveTo(.063,.47,.065,.399),U.lineTo(.06,0),U.closePath();let C=new Mr;C.moveTo(-.031,.11),C.lineTo(.031,.11),C.lineTo(.031,.389),C.quadraticCurveTo(0,.455,-.031,.389),C.closePath(),U.holes.push(C);let P=new Ao(U,{depth:.024,bevelEnabled:!0,bevelSegments:3,bevelSize:.008,bevelThickness:.006});h(E,P,r,.012,0,0).rotation.set(-Math.PI/2,0,Math.PI/2,"ZXY");for(let N=0;N<10;N++)g(E,.014,.022,.014,-L*.016,.047,-.105-N*.031,o)}else T==="needle"?(g(E,.05,.087,.465,.006*L,0,-.224),g(E,.035,.064,.22,-.014*L,0,-.353,o),L>0&&!s&&i!=="septum"&&Xs(E,[[0,0,-.45],[-.04,.146,-.49],[-.13,.189,-.52],[-.23,.12,-.53],[-.257,.025,-.525]],.013,r,22)):T==="scissors"?(g(E,.061,.04,.55,0,L*.023,-.22),g(E,.018,.042,.45,-L*.029,L*.023,-.267,l)):(g(E,.075,.122,.485,.03*L,0,-.19),g(E,.07,.116,.13,.016*L,0,-.449),g(E,.017,.085,.227,-.024*L,0,-.373,o))}}}let m=new k,p=new k,v=new k,y=new k,M=new Ct;return(T,b,w,_,S=0,L=0,E=0)=>{if(f.visible=!!T,x.visible=!!T&&b==="stabilizer",x.visible&&(x.position.fromArray(T),x.rotation.z=.13*S,x.rotation.y=.18),!T)return;let U=b==="hook"||b==="probe",C=U?1.73:b==="grasp"?1.36:1.27;f.scale.set(C,C,U?1.66:b==="grasp"?1.89:1.36),t===2?y.set(-6,.5,3.12):t?y.set(1.55-L*.59,5.6,3.95):y.set(-6+L*2.29-3.26*E,.78+L*3.46-1.15*E,3.26+2.46*E),i&&(y.set(t?5.8:-5.8,t?2.68:1.48,5.1),f.scale.multiplyScalar(s?.64:i==="coronary"?.72:.79)),f.position.fromArray(T);for(let I in d)d[I].part.visible=I===b;if(b==="bag"){let I=d.bag.part.children.at(-1);I.visible=!_}m.copy(y).sub(f.position).normalize(),p.set(-m.y,m.x,0).normalize(),v.crossVectors(m,p).normalize(),f.quaternion.setFromRotationMatrix(M.makeBasis(p,v,m)),f.rotateZ((b==="grasp"?.69:.13)+S);let P=(1-w)*(b==="needle"?.16:b==="clip"?.33:.51)+.018;d[b].jaws.forEach((I,N)=>I.rotation.y=(N===0?1:-1)*P),t!==2&&(t?e.markB:e.markA).fromArray(T)}}var T0=[[0,.03,9.54],[-.12,-.25,5.94],[-.06,-.31,5.84],[-.64,1.19,7.15],[-.74,.69,9.35],[.19,.59,7.71],[0,1.28,10.38]];function A0(n,e,t){let i=new Mf({canvas:n,antialias:!0,powerPreference:"high-performance"}),s=new xr,r=new bn(36,1,.08,50);s.background=new pt("#260d15");let a=S0(i,r),o=Ym(),l=t?f0(s,o,t):(e?{coronary:_0,mitral:M0,septum:b0,aortic:d0,pci:p0,pvi:m0}[e]:i0)(s,o),c=!t&&g0(s,o,e),f=!t&&["coronary","mitral","septum"].includes(e)&&x0(s,o,e),d=[0,1,2].map(w=>w0(s,o,w,e,!!t)),h=0,u=0,g={yaw:0,pitch:0,roll:0,zoom:1,light:1},x,m=T0[0];function p(){x=n.getBoundingClientRect(),i.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2048/x.width)),i.setSize(x.width,x.height,!1),r.aspect=x.width/x.height,r.updateProjectionMatrix()}p(),new ResizeObserver(p).observe(n);let v=new k;function y(w){return v.fromArray(w).project(r),[(v.x+1)*.5*x.width,(1-v.y)*.5*x.height]}function M(w,_,S){return v.set(w/x.width*2-1,1-2*_/x.height,.5).unproject(r),v.sub(r.position),v.multiplyScalar((S-r.position.z)/v.z).add(r.position).toArray()}function T(w,_,S){let L=Math.min(x.width*.94,x.height*1.52);return M(x.width*.5+(w-.5)*L,x.height*_,S)}function b(w,_,S,L,E=!1,U=!1){let C=T0[w.step.phase];if(!t&&w.index===1&&(C=[-.33,.63,8.68]),!t&&w.step.phase===0&&w.index===0&&(C=qe(C,[-.24,.52,9.82],w.fraction)),t?C=[0,w.spec.shape==="band"?-.39:0,w.stage===5?8.36:w.id==="coronary"?7.65:7.71]:e&&(C=w.topic.views[w.step.phase]),U&&w.sewing){let[ne,Se]=ss(w.stitchIndex);C=[.14+.59*ne,.63*Se,5.64]}let P=E?1:1-Math.exp(-4.85*_);m=qe(m,C,P);let[I,N,B]=m;u+=(Number(U)-u)*P;let q=(B-.52)*(1+u*.018*Math.sin(S*1.13))/g.zoom/Math.min(1,r.aspect/1.24),G=Math.PI/6,W=Q(g.yaw+u*.052*Math.sin(S*.84)+Math.atan2(Math.sin(g.roll)*Math.sin(G),Math.cos(G)),-.89,.89),Y=Q(g.pitch+u*.033*Math.sin(S*1.53)+Math.asin(.5*Math.cos(g.roll))-G,-.74,.74);r.position.set(I+q*Math.sin(W)*Math.cos(Y),N+q*Math.sin(Y),.52+q*Math.cos(W)*Math.cos(Y)),r.lookAt(I,N,.52),r.rotateZ(g.roll),r.updateMatrixWorld(),o.power.value=g.light,c&&c(w);let te=l(w,S,L,_,E,U);if(e){f&&f(w),L.forEach((ne,Se)=>{let Me=Se===1&&te;d[Se](Me?Me.handle:ne.pos,ne.name,ne.closure,!1,Me?Me.roll:ne.roll)}),d[2](null),a(s);return}h+=(+(w.index>0&&w.step.phase<5)-h)*P,L.forEach((ne,Se)=>d[Se](ne.pos,ne.name,ne.closure,w.step.phase>4||w.progress("bag")>.001,ne.roll||0,h,w.progress("release")));let oe=w.progress("lift"),Ie=Q(w.progress("release")*3),Ee=Q((oe-.52)/.48),Z=Ee*Ee*(3-2*Ee)*(1-Ie*Ie),re=Q((Ee-.83)*6)*(1-Q(Ie*6));d[2](Z>.001?qe([-5.05,.9,2.05],[-.57,2,1.32],Z):null,"grasp",re,!1,-.37,0),a(s)}return{frame:b,screen:y,world:M,pointFromVideo:T,options:g,rect:()=>x,reset(){Object.assign(g,{yaw:0,pitch:0,roll:0,zoom:1,light:1})}}}var oM=typeof document<"u"&&new URL("tracker.js",document.currentScript?.src||location.href),lM=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]],Zh=()=>({x:.5,y:.5,closed:!1,last:-1/0,armed:!1,streak:0,scale:0,angle:0,rawX:0,rawY:0,vx:0,vy:0,label:0}),Jh=n=>Math.atan2(Math.sin(n),Math.cos(n)),Pf=(n,e)=>1-Math.exp(-Math.PI*2*n*e);function cM(n,e,t){let i=(c,f)=>Math.hypot((n[c].x-n[f].x)*e,n[c].y-n[f].y),s=c=>n[5][c]*.37+n[9][c]*.33+n[13][c]*.2+n[17][c]*.1,r=Math.max(.03,i(0,9),i(5,17),.94*i(0,5),.98*i(0,13)),a=Math.atan2((n[0].x-n[9].x)*e,n[0].y-n[9].y),o=t?.[0],l=o?(o.categoryName==="Left"?-1:1)*Q((o.score-.54)/.36):0;return{x:1-s("x"),y:s("y"),angle:a,scale:r,ratio:i(4,8)/r,points:n,label:l}}var Kh=class{constructor(){this.states=[Zh(),Zh()],this.dual=-1/0,this.zero=[null,null],this.singleZero=null,this.locked=!1,this.gain=1,this.mode="single"}calibrate(e){let t=this.states.filter(s=>e-s.last<220);if(!t.length)return!1;let i=s=>({x:s.x,y:s.y,scale:s.scale,angle:s.angle});if(t.length===2)this.zero=this.states.map(i);else{if(this.locked)return!1;this.singleZero=i(t[0])}return!0}read(e,t,i,s,r=[]){let a=e.map((h,u)=>cM(h,t,r[u])).sort((h,u)=>h.x-u.x),o=(h,u)=>{let g=this.states[u],x=i-g.last;if(x>850)return Math.abs(h.x-(u?.69:.31))+.075;let m=Math.min(.095,x*.001),p=Math.hypot(h.x-g.rawX-g.vx*m,h.y-g.rawY-g.vy*m),v=Math.max(0,-g.label*h.label),y=Math.min(1,Math.abs(Math.log(h.scale/g.scale)));return p+.19*v+.032*y+.027*Math.abs(Jh(h.angle-g.angle))};a.length===2&&(this.dual=i,o(a[0],1)+o(a[1],0)<o(a[0],0)+o(a[1],1)&&a.reverse());let l=this.locked||i-this.dual<650,c=l?"dual":"single",f=c!==this.mode;this.mode=c;let d=[null,null];for(let[h,u]of a.entries()){let g=a.length===2?h:l?+(o(u,1)<o(u,0)):s,x=this.states[g],m=Q((i-x.last)/1e3,.008,.095),p=i-x.last>260||f;p&&Object.assign(x,Zh(),{x:u.x,y:u.y,rawX:u.x,rawY:u.y,scale:u.scale,angle:u.angle,label:u.label,initial:{x:u.x,y:u.y,angle:u.angle,scale:u.scale}});let v=Pf(4,m);x.vx+=v*(Q((u.x-x.rawX)/m,-3,3)-x.vx),x.vy+=v*(Q((u.y-x.rawY)/m,-3,3)-x.vy);let y=Math.hypot(x.vx,x.vy),M=Pf(1.07+Math.min(12,14*y),m);x.x+=(u.x-x.x)*M,x.y+=(u.y-x.y)*M,x.rawX=u.x,x.rawY=u.y,x.angle+=Pf(3.3,m)*Jh(u.angle-x.angle),x.scale+=Pf(2.35,m)*(u.scale-x.scale),u.label&&(x.label+=v*(u.label-x.label)),x.last=i,u.ratio>.47&&(x.armed=!0);let T=x.armed&&u.ratio<(x.closed?.46:.285);x.streak=T!==x.closed?x.streak+1:0,x.streak>=2&&(x.closed=T,x.streak=0);let b=(l?this.zero[g]:this.singleZero)||{...x.initial,x:l?g?.67:.33:.5,y:.52},w=Q((l?g?.57:.43:.5)+(x.x-b.x)*(l?1.48:1.27)*this.gain,.04,.96),_=Q(.5+(x.y-b.y)*1.59*this.gain,.045,.955),S=Q(Math.log(x.scale/b.scale)*1.26,-.29,.34),L=Q(Jh(x.angle-b.angle)*1.45,-1.38,1.38),E=x.armed?Q((.86-u.ratio)/.62,0,x.closed?1:.86):0;d[g]={u:w,v:_,depth:S,roll:L,squeeze:E,closed:x.closed,points:u.points,ratio:u.ratio,returning:p}}return d}};function E0(n,e){let t=n.getContext("2d"),i=n.width,s=n.height;t.clearRect(0,0,i,s),e.forEach((r,a)=>{if(!r)return;let o=f=>[(1-r.points[f].x)*i,r.points[f].y*s];t.strokeStyle=a?"#a1ceff":"#69ffe4",t.shadowBlur=6,t.shadowColor="#060914",t.lineWidth=4.5;for(let f of lM)t.beginPath(),f.forEach(d=>t.lineTo(...o(d))),t.stroke();let[l,c]=o(0);t.fillStyle=t.strokeStyle,t.textAlign="center",t.font="bold 31px system-ui",t.fillText(a?"R":"L",Q(l,19,i-19),Q(c+37,32,s-4)),t.fillStyle=r.closed?"#ffbc74":"#fff",r.points.forEach((f,d)=>{t.beginPath(),t.arc(...o(d),d===4||d===8?7:3,0,Math.PI*2),t.fill()})})}var If=class{constructor(e,t,i,s,r){Object.assign(this,{video:e,canvas:t,active:i,receive:s,status:r}),this.generation=0}calibrate(){return this.gestures?.calibrate(performance.now())}async start(e){if(this.on)return;let t=++this.generation;this.gestures=new Kh,this.on=!0,this.status("starting");let i=a=>{t===this.generation&&this.stop(a)},{video:s,canvas:r}=this;try{if(!navigator.mediaDevices?.getUserMedia){i("\u8BF7\u901A\u8FC7\u672C\u673A\u5730\u5740\u7528 Chrome \u6253\u5F00");return}let a=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:720},height:{ideal:480},frameRate:{ideal:30},...e?{deviceId:{exact:e}}:{facingMode:"user"}}});if(t!==this.generation){a.getTracks().forEach(h=>h.stop());return}if(this.stream=a,a.getVideoTracks()[0].onended=()=>i("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00"),s.srcObject=a,await s.play(),t!==this.generation)return;r.width=s.videoWidth,r.height=s.videoHeight,this.status("loading");let o=this.worker=new Worker(oM);o.onerror=()=>i("\u8FFD\u8E2A\u7EBF\u7A0B\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u7528\u65B0\u7248 Chrome \u91CD\u8BD5");let l=!1,c=-1,f=0,d=async h=>{if(t===this.generation&&(this.frame=requestAnimationFrame(d),!(l||s.readyState<2||c===s.currentTime||h-f<32||document.hidden))){l=!0,c=s.currentTime,f=h;try{let u=await createImageBitmap(s);if(t!==this.generation){u.close();return}o.postMessage({image:u,stamp:h},[u])}catch{i("\u6444\u50CF\u5934\u753B\u9762\u8BFB\u53D6\u5931\u8D25")}}};o.onmessage=({data:h})=>{if(t!==this.generation)return;if(h.error){console.error(h.error),i("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5728\u672C\u673A Chrome \u91CD\u8BD5");return}if(h.ready){this.status("ready"),this.frame=requestAnimationFrame(d);return}if(performance.now()-h.stamp>340){l=!1;return}let u=this.gestures.read(h.hands,r.width/r.height,h.stamp,this.active(),h.classes);E0(r,u),this.receive(u,h.stamp),l=!1},o.postMessage({init:!0})}catch(a){i({NotAllowedError:"\u672A\u83B7\u6444\u50CF\u5934\u6743\u9650\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u5141\u8BB8\u540E\u91CD\u8BD5",NotFoundError:"\u6CA1\u6709\u53EF\u7528\u7684\u6444\u50CF\u5934",NotReadableError:"\u6444\u50CF\u5934\u53EF\u80FD\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528"}[a.name]||"\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u6743\u9650")}}stop(e){++this.generation,this.on=!1,this.worker?.terminate(),cancelAnimationFrame(this.frame),this.stream?.getTracks().forEach(t=>t.stop()),this.video.srcObject=null,E0(this.canvas,[]),this.status("off",e)}};var Df=new URL(".",document.currentScript.src),Pi=new URLSearchParams(location.search),jh=Pi.get("scene")||document.documentElement.dataset.defaultScene,Yo=Nd(Pi,jh),gt=!!Yo,je=Yo?.id||(Object.hasOwn(Hr,jh)?jh:null),F=gt?new rl(Yo):je?new ml(je):new bs,Ho=F.topic?.phases||Ad,Fr=F.topic?.rest||Ed,R0=gt?{grasp:"\u6293\u94B3",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668"}:je?{probe:"\u63A2\u9488",grasp:"\u6293\u94B3",stabilizer:"\u7A33\u5B9A\u5668",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668",catheter:"\u5BFC\u7BA1"}:Oa;Bd();var Ri=X("#field"),_n;try{_n=A0(Ri,je,gt?F:null)}catch(n){throw X("#fault").showModal(),n}var fM=zd(_n),De=Fr.map((n,e)=>({pos:n.slice(),goal:n.slice(),name:e?"hook":"grasp",closed:!1,closure:0,tracked:!1,seen:0,depth:0,roll:0,twist:0,squeeze:0})),Qh=["mouse","keyboard","hybrid"],Pe={guide:!0,labels:!!je,hidden:!1,demo:!1,mode:Qh.includes(Pi.get("mode"))?Pi.get("mode"):"mouse"},Fn=tp({c:F,scope:_n,arms:De,opts:Pe,setGoal:Dt,press:Uf,release:ji,takeOver:Wn}),nt=0,wn=null,Zo=!1,en=null,C0,Wo=0,id,sd,ed=performance.now(),$h=0,td=!0,Dr=0,P0=n=>!X(n).hidden,fi=()=>Zo||F.done||!!X("dialog[open]")||!!X(".panel:not([hidden])");function ui(n,e=!1,t=2100){let i=X("#toast");i.textContent=n,i.hidden=!1,i.classList.toggle("risk",e),clearTimeout(C0),C0=setTimeout(()=>i.hidden=!0,t)}function ji(n=wn,e=!0){if(gt&&n!=null){F.release(n,e),De[n].closed=!1;return}n===0&&(F.traction=!1),n===wn&&wn!==null&&(wn=null,Ur(F.up(e))),n!=null&&(De[n].closed=!1)}function xn(){Fn.clear(),gt&&(ji(0,!1),ji(1,!1)),ji(wn,!1),F.traction=!1,De.forEach(n=>{n.closed=!1,n.depth=0,n.squeeze=0,n.twist=0}),en=null}function Ff(n){n!==nt&&(ji(wn,!1),nt=n),Pa()}function Dt(n,e,t=!1){let i=De[n];t&&(i.follow=null),t&&F.started&&!Pe.demo&&(F.travel[n]+=at(e,i.goal)),i.goal=e}function uM(){if(!F.done){if(Pe.demo&&Wn(),gt){if(!F.working){ui("\u843D\u70B9\u7531\u4F60\u51B3\u5B9A\u3002\u6CBF\u4EFB\u4E00\u8FB9\u7F18\u6309\u4F4F\uFF0C\u62D6\u5230\u53E6\u4E00\u8FB9\u540E\u677E\u5F00\u3002");return}F.hand[1]||(nt=1,De[1].depth=0,De[1].name="needle",Dt(1,F.strandEnd.slice())),F.stage>=3&&!F.hand[0]&&(De[0].name="grasp",De[0].depth=0,Dt(0,F.leftTail));return}F.searching&&(F.incident.revealed=!0,F.hints++,F.events.push({title:"\u4F7F\u7528\u5B9A\u4F4D\u63D0\u793A",time:F.elapsed,hint:!0}),Ys()),F.step.kind==="identify"&&!Pe.labels&&(Pe.labels=!0,Or()),Ff(F.step.side),De[nt].name=F.step.tool,De[nt].depth=0,Dt(nt,F.target),je&&(De[nt].follow=F.index),F.canSupport&&Fn.owns(0)&&!F.traction&&(De[0].depth=0,De[0].name=F.supportTool||"grasp",Dt(0,F.supportPoint)),Pa()}}function I0(){if(F.done){ad();return}let{step:n}=F;F.canSupport&&(De[0].name=F.supportTool||"grasp"),je&&["review","avalve","entrance","cinch0","appose"].includes(n.kind)&&!De[0].tracked&&Dt(0,Fr[0]),je&&n.kind==="liftP2"&&!De[1].tracked&&Dt(1,Fr[1]),nt=n.side,De[nt].name=n.tool,De[nt].depth=0,!je&&!F.incident&&F.index===1&&(De[0].tracked||Dt(0,[-.45,.46,1.22]),De[1].tracked||Dt(1,[1.39,.18,1.55])),n.kind==="open"&&!De[0].tracked&&Dt(0,F.supportPoint),n.kind==="bag"&&Dt(0,[-2.68,.35,1.47]),n.kind==="clean"&&Dt(1,[1.69,.51,1.03]),n.kind==="extract"&&Dt(0,[-2.64,-.12,1.52]),Pe.demo&&(Wo=0,id=De[nt].pos.slice(),sd=De[0].pos.slice()),Ys()}function Ys(){let n=F.step,e=Fn.owns(0);if(X("#keyGuide").hidden=!e||Pe.demo||F.done,X("#rightKeys").hidden=Pe.mode!=="keyboard",X("#phaseId").textContent="\u9636\u6BB5 "+Zr(n.phase+1)+" / "+Zr(Ho.length),X("#phaseName").textContent=Ho[n.phase],X("#segments").innerHTML=Ho.map((t,i)=>'<span class="'+(i<=n.phase?"filled":"")+'"></span>').join(""),X("#title").textContent=F.done?"\u5DF2\u5B8C\u6210\u7EC3\u4E60":n.title,X("#hint").textContent=F.done?"\u70B9\u51FB\u67E5\u770B\u672C\u6B21\u590D\u76D8\u3002":Pe.demo&&n.kind==="identify"?"\u89C2\u5BDF\u4E24\u6761\u5206\u652F\u4E0E\u65C1\u4FA7\u4E3B\u80C6\u7BA1\u7684\u4F4D\u7F6E\u3002":n.hint,X("#taskMeta span").textContent=Pe.demo?"\u6F14\u793A\u4E2D":F.done?"\u7EC3\u4E60\u7ED3\u675F":"\u5F53\u524D\u4EFB\u52A1",X("#inputHint").hidden=Pe.demo||F.done,!F.done){let t=X("#inputHint"),i=n.path.length>1?"\u6309\u4F4F\u62D6\u52A8":n.hold?n.tool==="suction"?"\u6309\u4F4F\u5438\u5F15":"\u6309\u4F4F\u64CD\u4F5C":"\u5355\u51FB\u64CD\u4F5C";t.replaceChildren(is(It.on?"Hand":"Mouse"),It.on?n.path.length>1?"\u634F\u5408\u62D6\u52A8":"\u634F\u5408\u64CD\u4F5C":i);let s=document.createElement("span");s.textContent="\xB7";let r=document.createElement("kbd");r.textContent="F",Fn.owns(n.side)&&t.replaceChildren(is("Keyboard"),n.side?"Enter \u64CD\u4F5C \xB7 \u65B9\u5411\u952E\u79FB\u52A8":"\u7A7A\u683C\u64CD\u4F5C \xB7 WASD \u79FB\u52A8"),t.append(s,r,F.searching?"\u663E\u793A\u4F4D\u7F6E":"\u5BF9\u51C6\u76EE\u6807"),F.searching?X("#hint").textContent="\u89C2\u5BDF\u5F02\u5E38\u4FE1\u53F7\uFF0C\u627E\u5230\u6E90\u5934\u5E76\u6309\u4F4F\u3002\u6309 F \u53EF\u8BF7\u6C42\u5B9A\u4F4D\u63D0\u793A\u3002":F.paired&&!F.assisted&&!Pe.demo&&!F.sewing&&(X("#hint").textContent="\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\u3002"+n.hint)}X("#live").hidden=!Pe.demo,Ga("#demo",Pe.demo?"Hand":"CirclePlay",Pe.demo?"\u63A5\u7BA1\u64CD\u4F5C":"\u89C2\u770B\u6F14\u793A"),Pa()}function Pa(){De.forEach((n,e)=>{let t=X(e?"#right":"#left");t.classList.toggle("chosen",nt===e),t.querySelector(".select").setAttribute("aria-pressed",nt===e),t.dataset.tool!==n.name&&(t.dataset.tool=n.name,t.querySelector(".thumb").innerHTML=kd(n.name,e),t.querySelector("strong").textContent=R0[n.name]);let i=n.closed||n.closure>.65,s=i?n.name==="grasp"?"\u5939\u6301\u4E2D":"\u64CD\u4F5C\u4E2D":n.name==="grasp"||n.name==="clip"||n.name==="scissors"?"\u5F20\u5F00":"\u5C31\u7EEA";!gt&&!i&&e===nt&&!F.done&&at(n.pos,F.target)<.265&&(s="\u5DF2\u5BF9\u51C6"),e===0&&F.traction&&(s=F.sewing&&F.stitchStage?"\u5939\u4F4F\u7EBF\u5C3E":"\u7275\u5F15\u4E2D"),F.sewing&&F.stitchStage&&e===0&&F.assisted&&!Pe.demo&&(s="\u8F85\u52A9\u5939\u7EBF"),e===1&&F.sewing&&F.held&&(s=["\u6301\u9488\u4E2D","\u7ED5\u7EBF\u4E2D","\u6536\u7D27\u4E2D"][F.stitchStage]),n.name==="stabilizer"&&(i||F.stable>.5)&&(s=F.stable>.5?"\u5C40\u90E8\u7A33\u5B9A":"\u652F\u6491\u4E2D"),gt&&F.hand[e]&&(s={support:"\u7EC4\u7EC7\u7275\u5F15",tail:"\u5939\u4F4F\u7EBF\u5C3E",needle:"\u6301\u9488\u5F15\u7EBF",drain:"\u5438\u5F15\u4E2D"}[F.hand[e].kind]),gt&&e===0&&F.assisted&&[3,4].includes(F.stage)&&!F.hand[0]&&(s="\u8F85\u52A9\u5939\u7EBF"),n.tracked&&(s+=" \xB7 "+Math.round(n.roll*180/Math.PI)+"\xB0"),n.depth&&(s+=" "+(n.depth>0?"+":"")+Math.round(n.depth*10));let r=gt&&F.stage===4?Q(F.force/1.18):gt&&F.hand[e]?.kind==="support"?Q(at(F.hand[e].start,F.hand[e].p)/.87):F.sewing&&F.stitchStage===2?F.loads.force:e===0&&F.traction?Q(at(F.shift,[0,0,0])/.4):n.closure,a=Math.round(r*100)+"%";t.style.getPropertyValue("--pressure")!==a&&t.style.setProperty("--pressure",a);let o=t.querySelector("small");o.textContent!==s&&(o.textContent=s)})}function Or(){X("#guide").setAttribute("aria-pressed",Pe.guide),X("#labels").setAttribute("aria-pressed",Pe.labels),document.body.classList.toggle("clean",Pe.hidden),X("#restore").hidden=!Pe.hidden}function rd(n){xn(),Zo=n,X("#resume").hidden=!n,X("#pause").title=n?"\u7EE7\u7EED (P)":"\u6682\u505C (P)",Ga("#pause",n?"Play":"Pause")}function Jo(n=0,e=!1){xn(),Nr(),X("#summary").close(),Dr=0,X("#toast").hidden=!0,F.reset(n),_n.reset(),Ko(),F.challenge=Pi.get("challenge")==="1",F.practiceLeak=!je&&Pi.get("incident")==="1",je&&e&&!gt&&(F.tracers=!0,X("#flow").setAttribute("aria-pressed","true")),gt&&X("#flow").setAttribute("aria-pressed","false"),je&&X("#compareValve").setAttribute("aria-pressed","false"),Pe.demo=e,F.playing=e,Wo=0,td=!0,De.forEach((t,i)=>Object.assign(t,{pos:Fr[i].slice(),goal:Fr[i].slice(),follow:null,wrist:0,name:je?i?F.topic.right:F.topic.left:i?"hook":"grasp",closure:0})),!je&&n>0&&n<=3&&(De[0].pos=De[0].goal=[-1.15,.14,1.04]),e&&(F.started=!0),rd(!1),I0(),Or()}function Wn(){Pe.demo&&(Pe.demo=!1,F.playing=!1,xn(),gt?(nt=1,F.working&&Dt(1,F.strandEnd.slice())):!F.done&&F.step.path.length>1&&F.fraction>0&&Dt(nt,F.target),Ys(),ui("\u5DF2\u63A5\u7BA1\uFF0C\u5F53\u524D\u8FDB\u5EA6\u5DF2\u4FDD\u7559",!1,1350))}function hM(n){let e=F.step;Wo+=n;let t=Q(Wo/(F.sewing?$d[F.stitchStage]:e.seconds)),i=l=>(l=Q(l),l*l*(3-2*l)),s=e.path.length>1?.27:.48,r=i(Q((t-s)/(.95-s)));(e.path.length>1||e.hold)&&(F.fraction=r*(e.tune?e.center:1));let a=De[nt];a.closed=t>=s&&t<.96;let o=qe(id,F.target,i(Q(t/s)));if(F.sewing&&t<s&&(o[2]+=.43*Math.sin(Math.PI*t/s)),Dt(nt,o),a.pos=o,F.sewing){let l=Math.sin(Math.PI*t),c=F.supportPoint;F.traction=t>=.2;let f=F.stitchStage?rr(F.stitchIndex,F.stitchStage===2?F.fraction:0):[c[0]-.23*l,c[1]+.078*l,c[2]+.144*l],d=qe(sd,f,i(t/.22));t<.22&&(d[2]+=.37*Math.sin(Math.PI*t/.22)),Dt(0,d),De[0].closed=F.traction,De[0].roll=-.44*l,a.roll=.64*Math.sin(Math.PI*F.fraction)}e.kind==="lift"&&Dt(1,qe(Fr[1],[1.39,.18,1.55],F.fraction)),t>=1&&(a.closed=!1,F.sewing?Ur(F.nextStage()):Ur(F.advance(!0)))}function Ur(n){if(n.detached&&(wn=null,De[nt].closed=!1),n.advanced&&(De.forEach(e=>{e.follow=null,e.closed=!1}),F.traction=!1),(n.transition||n.advanced&&je==="septum")&&(De.forEach(e=>{e.closed=!1,e.follow=null}),F.traction=!1,wn=null,n.transition)){nt=1,Wo=0,id=De[1].pos.slice(),sd=De[0].pos.slice(),!Pe.demo&&Fn.owns(0)&&Dt(0,F.supportPoint),Ys();return}n.advanced?(wn=null,De[nt].closure=1,De[nt].closed=!1,I0()):n.message&&ui(n.message,n.risk)}function Uf(n,e=!1){if(fi())return;Pe.demo&&Wn();let t=De[n];if(t.closed=!0,gt){F.down(n,t.goal,t.name,t.roll,e?t.gestureDepth||0:t.depth),F.hand[n]||(t.closed=!1);return}if(n===0&&F.canSupport&&t.name===(F.supportTool||"grasp")){!F.gripSupport(t.goal)&&e&&ui(je?"\u5DE6\u624B\u5668\u68B0\u9760\u8FD1 L \u6807\u8BB0\u540E\u518D\u634F\u5408":"\u5DE6\u94B3\u9760\u8FD1\u80C6\u56CA\u9888\u540E\u518D\u634F\u5408\uFF0C\u53EF\u6301\u7EED\u7275\u5F15");return}if(wn!==null||e&&n!==nt)return;Fn.owns(n)&&n===F.step.side&&(nt=n);let i=F.press(t.goal,n,t.name,e);i.holding&&(wn=n),Ur(i)}function ad(){let n=Pe.demo;if(Pe.demo=!1,F.playing=!1,Pe.hidden=!1,Or(),xn(),Ys(),X("#finish").textContent=n?"\u6F14\u793A\u7ED3\u675F":"\u7EC3\u4E60\u590D\u76D8",!gt&&je&&!n&&F.start===0&&!F.demoSteps){try{localStorage.setItem("lab-v15-"+je,"1")}catch{}let s=X("#cards .current em");s&&!s.textContent.includes("\u5DF2\u7EC3")&&(s.textContent+=" \xB7 \u5DF2\u7EC3")}let e=F.events.filter(s=>!s.error&&!s.demo&&!s.hint).length,t=gt?[["\u7528\u65F6",Va(F.elapsed)],["\u81EA\u9009\u9488\u811A",F.manual.length],["\u6F14\u793A\u9488\u811A",F.demoSteps],["\u635F\u4F24",F.risks]]:[["\u7528\u65F6",Va(F.elapsed)],["\u624B\u52A8\u64CD\u4F5C",e],["\u6F14\u793A\u64CD\u4F5C",F.demoSteps],["\u5904\u7406\u5F02\u5E38",F.repairs.length]];X("#stats").innerHTML=t.map(([s,r])=>"<div><strong>"+r+"</strong><small>"+s+"</small></div>").join("");let i=F.repairs.length?"\u5DF2\u590D\u67E5 "+F.repairs.length+" \u5904\u5F02\u5E38":"\u672A\u89E6\u53D1\u5F02\u5E38";if(X("#report").textContent=i+" \xB7 \u504F\u5DEE "+F.errors+" \u6B21 \xB7 \u5B9A\u4F4D\u63D0\u793A "+F.hints+" \u6B21",gt){let s=F.m.zoneSeal.map(o=>Math.round(o*100)+"%"),r=F.spec.both?"\u540E\u53F6\u8D34\u5408 "+s[0]+" \xB7 \u524D\u53F6\u8D34\u5408 "+s[1]:"\u8D34\u5408 "+s[0],a=F.report.count?" \xB7 \u5E73\u5747\u9488\u811A\u8D28\u91CF "+Math.round(F.report.quality*100)+"%":"";X("#report").textContent=r+a+" \xB7 \u6B8B\u4F59\u4FE1\u53F7 "+Math.round(F.residual*100)+"% \xB7 \u4EC5\u4E3A\u6A21\u578B\u53CD\u9988"}X("#log").innerHTML=F.events.map(s=>'<div class="'+(s.error?"error":"")+'"><time>'+Va(s.time)+"</time>"+(s.demo?"\u6F14\u793A \xB7 ":"")+s.title+"</div>").join(""),Dr=performance.now()+680}var It=new If(X("video"),X("#landmarks"),()=>nt,pM,(n,e)=>{let t=n==="off";X("#preview").hidden=t,X("#camera").setAttribute("aria-pressed",!t),Ga("#camera",t?"Video":"VideoOff",t?"\u5F00\u542F\u6444\u50CF\u5934":"\u5173\u95ED\u6444\u50CF\u5934"),X("#camStatus").textContent={starting:"\u7B49\u5F85\u6444\u50CF\u5934\u6388\u6743",loading:"\u6B63\u5728\u52A0\u8F7D\u6A21\u578B",ready:"\u7B49\u5F85\u53CC\u624B"}[n]||"",n==="ready"&&(It.gestures.locked=X("#dualLock").checked,It.gestures.gain=Number(X("#sensitivity").value),dM()),t&&(Pe.mode==="camera"&&ld(Xo),X("#device").hidden=!0,De.forEach(i=>{i.tracked=!1,i.pinched=!1}),xn(),e&&ui(e+"\uFF0C\u53EF\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807",!1,4500)),Ys()});async function dM(){let n=It.generation;try{let e=(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="videoinput");if(n!==It.generation||e.length<2)return;let t=X("#device");t.replaceChildren(...e.map((i,s)=>new Option(i.label||"\u6444\u50CF\u5934 "+(s+1),i.deviceId))),t.value=It.stream.getVideoTracks()[0].getSettings().deviceId,t.hidden=!1}catch{}}X("#device").onchange=()=>{let n=X("#device").value;It.stop(),It.start(n)};function pM(n){let e=n.filter(Boolean).length;je&&(!F.held||e===2)&&(F.assisted=!It.gestures.locked&&e<2);let t=It.gestures,i=e===2?"\u53CC\u624B\u8FFD\u8E2A\u4E2D":e===1?t.locked?"\u5355\u4FA7\u5165\u955C":"\u5355\u624B\u8FFD\u8E2A\u4E2D":"\u7B49\u5F85\u53CC\u624B";X("#camStatus").textContent!==i&&(X("#camStatus").textContent=i);let s=n.map((o,l)=>o?.closed?l?"\u53F3":"\u5DE6":"").join(""),r=gt&&e?F.stage>=3?"\u5DE6\u624B\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u624B\u7ED5\u7EBF\u548C\u5BF9\u62C9":"\u5DE6\u624B\u53EF\u4EFB\u610F\u5939\u6301\u8FB9\u7F18\uFF0C\u53F3\u624B\u634F\u5408\u5E26\u52A8\u5F27\u9488":F.sewing&&F.stitchStage&&e===2?"\u5DE6\u94B3\u5939\u7262\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u6CBF\u865A\u7EBF\u79FB\u52A8":e===0?"\u624B\u638C\u671D\u5411\u955C\u5934\uFF0C\u5F20\u5F00\u62C7\u6307\u548C\u98DF\u6307":F.traction?je==="coronary"?"\u5DE6\u624B\u8C03\u8282\u7A33\u5B9A\u5668\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u94B3\u4FDD\u6301\u7275\u5F15\uFF0C\u53F3\u624B\u53EF\u72EC\u7ACB\u64CD\u4F5C":e===2&&F.canSupport?je==="coronary"?"\u5DE6\u624B\u634F\u5408\u8C03\u6574\u4F4D\u7F6E\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u624B\u634F\u5408\u7275\u5F15\uFF0C\u53F3\u624B\u6267\u884C\u5F53\u524D\u64CD\u4F5C":s?s+"\u4FA7\u5DF2\u634F\u5408 \xB7 \u5F20\u5F00\u624B\u6307\u677E\u5F00":"\u8F6C\u8155\u65CB\u8F6C\u5668\u68B0 \xB7 \u6309 K \u6821\u51C6";if(X("#camTip").textContent!==r&&(X("#camTip").textContent=r),fi()||Pe.demo||en){De.forEach((o,l)=>{o.pinched=!!n[l]?.closed});return}let a=F.step;n.forEach((o,l)=>{if(!o)return;let c=De[l];(o.returning||!c.tracked)&&(ji(l,!1),c.pinched=o.closed),c.tracked=!0,c.seen=performance.now(),c.squeeze=o.squeeze,c.twist=o.roll;let f=l===0&&F.canSupport&&c.name===(F.supportTool||"grasp"),d=f?F.supportPoint:F.target;c.gestureDepth=o.depth;let h=(gt||f||l===nt?d[2]:1.36)+o.depth,u=_n.pointFromVideo(o.u,o.v,h),g=at(u,d);if(f&&!F.traction&&(g<.32||je==="coronary"))u=d;else if(!gt&&!f&&l===nt&&F.step.kind!=="identify"&&!F.held&&g<.34){let x=Q((.34-g)/.15);u=qe(u,d,x)}Dt(l,u,!0),c.pinched!==o.closed&&(c.pinched=o.closed,o.closed&&(gt||a===F.step)&&Uf(l,!0),o.closed||ji(l))})}function Nr(){Nn(".panel").forEach(n=>n.hidden=!0),X("#scope").classList.remove("on")}function od(n){let e=!P0(n);return Nr(),X(n).hidden=!e,n==="#lens"&&X("#scope").classList.toggle("on",e),xn(),e}function L0(n,e,t,i){let s=document.createElement("button");if(s.className="option"+(e?" active":""),i){let r=document.createElement("span");r.textContent=i,s.append(r)}return s.append(n),e&&s.append(is("Check")),s.onclick=()=>{Nr(),t()},s}function mM(n){let e=X("#picker");if(P0("#picker")&&e.dataset.side===String(n)){Nr();return}Nr(),od("#picker"),e.dataset.side=n,e.style.left=n?"auto":"var(--gap)",e.style.right=n?"var(--gap)":"auto",e.innerHTML="<h4>"+(n?"\u53F3":"\u5DE6")+"\u624B\u5668\u68B0</h4>";for(let[t,i]of Object.entries(R0))gt&&(n===0?t==="needle":t!=="needle")||e.append(L0(i,t===De[n].name,()=>{Wn(),Ff(n),De[n].name=t,Pa()},F.step.tool===t&&F.step.side===n?"\u63A8\u8350":"\u2014"))}function Ko(){for(let n of Nn("#lens input")){let e=n.dataset.prop,t=_n.options[e];n.value=t,n.previousElementSibling.textContent=e==="roll"?Math.round(t*180/Math.PI)+"\xB0":e==="zoom"?t.toFixed(2)+"\xD7":Math.round(t*100)+"%"}X("#zoomReadout").textContent=_n.options.zoom.toFixed(1)+"\xD7"}X("#phase").onclick=()=>{if(gt){X("#scenes").click();return}if(!od("#phases"))return;let n=X("#phases");n.innerHTML="<h4>\u4ECE\u6240\u9009\u9636\u6BB5\u91CD\u65B0\u7EC3\u4E60</h4>",Ho.forEach((e,t)=>n.append(L0(e,t===F.step.phase,()=>Jo(t),Zr(t+1))))};var Xo=Pe.mode;function ld(n){Pe.mode=Xo=n,X("#mode").value=n,je&&(F.assisted=n==="mouse")}function cd(n){Pe.demo&&Wn(),xn(),It.on&&n!=="camera"&&It.stop(),De.forEach(e=>{e.follow=null,e.wrist=0,e.closed=!1}),nt=F.step.side,n==="camera"?(Pe.mode="camera",X("#mode").value="camera",It.on||It.start()):(ld(n),F.canSupport&&Fn.owns(0)&&Dt(0,F.supportPoint)),Ys(),Ri.focus({preventScroll:!0})}ld(Pe.mode);X("#mode").onchange=n=>cd(n.target.value);X("#camera").onclick=()=>cd(It.on?Xo:"camera");X("#calibrate").onclick=()=>ui(It.calibrate()?"\u5DF2\u6821\u51C6\uFF0C\u79FB\u52A8\u624B\u638C\u63A7\u5236\u5668\u68B0":"\u8BF7\u5148\u5C06\u624B\u638C\u653E\u5165\u955C\u5934");X("#dualLock").onchange=n=>{It.gestures&&(It.gestures.locked=n.target.checked),n.target.blur()};X("#sensitivity").oninput=n=>{let e=Number(n.target.value);It.gestures&&(It.gestures.gain=e),X("#gain").textContent=e.toFixed(1)+"\xD7"};X("#sensitivity").onchange=n=>n.target.blur();X("#guide").onclick=()=>{Pe.guide=!Pe.guide,Or()};X("#labels").onclick=()=>{Pe.labels=!Pe.labels,Or()};X("#scope").onclick=()=>{Ko(),od("#lens")};X("#hide").onclick=X("#restore").onclick=()=>{Pe.hidden=!Pe.hidden,Or()};X("#reset").onclick=X("#restart").onclick=()=>Jo();X("#replay").onclick=()=>Jo(0,!0);X("#pause").onclick=X("#resume").onclick=()=>{F.done?X("#summary").showModal():rd(!Zo)};X("#demo").onclick=()=>Pe.demo?Wn():Jo(Pi.has("phase")?F.start:0,!0);X("#take").onclick=Wn;X("#help").onclick=()=>{xn(),X("#manual").showModal()};X("#recenter").onclick=()=>{_n.reset(),Ko()};X("#fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ui("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")}};document.onfullscreenchange=()=>Ga("#fullscreen",document.fullscreenElement?"Minimize":"Maximize");Nn(".dismiss").forEach(n=>n.onclick=()=>n.closest("dialog").close());Nn(".select").forEach((n,e)=>n.onclick=()=>{Wn(),Ff(e)});Nn(".swap").forEach((n,e)=>n.onclick=()=>mM(e));Nn("#lens input").forEach(n=>n.oninput=()=>{_n.options[n.dataset.prop]=Number(n.value),Ko()});document.addEventListener("pointerdown",n=>{n.target.closest(".panel,#phase,.swap,#scope,#scenes")||(X(".panel:not([hidden])")&&n.target===Ri&&(n.stopPropagation(),n.preventDefault()),Nr())},!0);function qo(n,e){let t=_n.rect(),i=De[e],s=_n.world(n.clientX-t.left,n.clientY-t.top,(gt||F.step.side===e?F.target[2]:1.1)+i.depth);Dt(e,s,!0),gt&&F.hand[e]&&F.motion(e,s,i.roll,i.depth)}Ri.oncontextmenu=n=>n.preventDefault();Ri.onpointerdown=n=>{if(F.done){Dr=0,X("#summary").showModal();return}if(fi())return;let e=n.button===2||n.altKey;if(Ri.setPointerCapture(n.pointerId),!e&&Pe.demo){Wn();return}!e&&Fn.owns(nt)||(en={id:n.pointerId,x:n.clientX,y:n.clientY,i:nt,orbit:e},e||(qo(n,nt),Uf(nt)))};Ri.onpointermove=n=>{if(!fi())if(en?.orbit){let e=_n.options;e.yaw=Q(e.yaw+(en.x-n.clientX)*.003,-.63,.63),e.pitch=Q(e.pitch+(n.clientY-en.y)*.003,-.54,.54),en.x=n.clientX,en.y=n.clientY}else!Pe.demo&&!Fn.owns(nt)&&(!De[nt].tracked||en)&&qo(n,en?.i??nt)};function gM(n){!en||n.pointerId!==en.id||(en.orbit||(gt&&n.type==="pointerup"&&qo(n,en.i),n.type==="pointerup"&&wn===en.i&&(qo(n,en.i),Ur(F.move(De[en.i].goal,0))),ji(en.i,n.type==="pointerup")),en=null)}Ri.onpointerup=Ri.onpointercancel=Ri.onlostpointercapture=gM;Ri.addEventListener("wheel",n=>{if(n.preventDefault(),fi())return;let e=De[nt];n.shiftKey?(e.depth=Q(e.depth-(n.deltaY||n.deltaX)*.002,-.65,1.25),qo(n,nt)):(_n.options.zoom=Q(_n.options.zoom*Math.exp(-n.deltaY*.0016),.82,1.65),Ko())},{passive:!1});var xM={KeyG:"#guide",KeyA:"#labels",KeyB:"#labels",KeyP:"#pause",KeyH:"#hide",KeyR:"#reset",KeyC:"#scope",Slash:"#help"};document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||X("dialog[open]")||["INPUT","SELECT"].includes(n.target.tagName))return;if(n.code==="Space"&&n.preventDefault(),n.repeat){n.code==="Enter"&&Pe.mode==="keyboard"&&n.preventDefault();return}if(n.code==="Escape"){Nr(),Pe.hidden=!1,Or();return}if(gt&&!fi()&&["KeyT","KeyV","Backspace"].includes(n.code)){n.preventDefault(),X(n.code==="KeyT"?"#inspect":n.code==="KeyV"?"#suck":"#remove").click();return}if(n.code==="KeyM"){cd(Qh[(Qh.indexOf(Pe.mode)+1)%3]);return}if(!fi()&&(n.code.startsWith("Shift")&&Fn.modifier(n.code,!0),Fn.key(n.code,!0))){n.preventDefault();return}let e=xM[n.code];if(e){X(e).click();return}fi()||(n.code==="Space"&&Uf(nt),(n.code==="Digit1"||n.code==="Digit2")&&(Wn(),Ff(n.code==="Digit1"?0:1)),n.code==="KeyF"&&uM(),n.code==="KeyK"&&It.on&&X("#calibrate").click())});document.addEventListener("keyup",n=>{n.code.startsWith("Shift")&&Fn.modifier(n.code,!1),!Fn.key(n.code,!1)&&n.code==="Space"&&ji(wn??nt)});window.addEventListener("blur",()=>{xn()});window.addEventListener("pagehide",()=>{It.on&&It.stop()});document.addEventListener("visibilitychange",()=>{ed=performance.now(),document.hidden&&(xn(),It.on&&It.stop("\u9875\u9762\u5207\u5230\u540E\u53F0\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"),F.started&&!F.done&&!Zo&&rd(!0))});function D0(n){let e=Q((n-ed)*.001,0,.1);if(ed=n,Dr&&n>=Dr&&(Dr=0,F.done&&!X("#summary").open&&X("#summary").showModal()),!fi()){$h+=e,Sd(F,e),je&&F.stepTime(e),F.started&&(F.elapsed+=e);for(let[i,s]of De.entries())s.tracked&&n-s.seen>255&&(s.tracked=!1,s.pinched=!1,s.twist=0,s.squeeze=0,en||ji(i,!1),i===0&&F.canSupport&&Dt(0,F.supportPoint));Pe.demo||Fn.tick(e,wn),!gt&&je&&!Pe.demo&&De[nt].follow===F.index&&Dt(nt,F.target),gt?(Pe.demo?Wd(F,e,De):De.forEach((i,s)=>F.motion(s,i.goal,i.roll,i.tracked?i.gestureDepth:i.depth)),F.simulate(e),F.stage>=3&&F.stage<=4&&F.assisted&&!F.hand[0]&&!Pe.demo&&De[0].name==="grasp"?(De[0].goal=F.leftTail,De[0].closed=!0):!Pe.demo&&!F.hand[0]&&(De[0].closed=!1),!Pe.demo&&!F.hand[1]&&(De[1].closed=!1),F.done&&ad()):Pe.demo?hM(e):wn!==null&&Ur(F.move(De[wn].goal,e))}if(De.forEach((i,s)=>{let r=s===0&&i.name===(F.supportTool||"grasp")&&F.canSupport&&!i.tracked&&nt!==0&&(!Fn.owns(0)||Pe.demo)&&!(Pe.demo&&F.sewing);r&&!F.traction&&!fi()&&!(Pe.demo&&F.sewing)&&Dt(0,F.sewing&&F.stitchStage===2&&F.assisted?rr(F.stitchIndex,F.fraction):F.supportPoint),i.pos=qe(i.pos,i.goal,1-Math.exp(-e*(i.tracked?29:42))),i.roll+=((i.tracked?i.twist:i.wrist||0)-i.roll)*(1-Math.exp(-23*e));let a=i.tracked&&!Pe.demo?i.squeeze:0;i.closure+=((i.closed||r?1:a)-i.closure)*(1-Math.exp(-30*e))}),!gt&&!fi()&&F.tension(De[0].pos,e,De[1]),_n.frame(F,Zo?0:e,$h,De,td,Pe.demo),td=!1,fM(F,De,nt,Pe,$h),gt){let i=Gd(F,Pe,De);i&&!Pe.demo&&ui(i,!0,1900)}else je&&F0(),_M();let t=Va(F.elapsed);X("#timer time").textContent!==t&&(X("#timer time").textContent=t),Pa(),requestAnimationFrame(D0)}var nd=[...Object.entries(Hr).map(([n,e])=>[n,e.name,e.desc,e.group,e.type,yu(n).length]),["biliary","\u8179\u8154\u955C\u80C6\u56CA\u5207\u9664\u672F","\u7275\u62C9\u3001\u5206\u79BB\u4E0E\u5939\u95ED\u3002\u9510\u5668\u89E6\u53CA\u56CA\u58C1\u65F6\u4F1A\u5916\u6EA2\u80C6\u6C41\u3002","\u8179\u8154\u955C","\u809D\u80C6",19]];for(let n of["\u5168\u90E8","\u5FC3\u810F\u5916\u79D1","\u7ECF\u5BFC\u7BA1\u4ECB\u5165","\u8179\u8154\u955C"]){let e=document.createElement("button");e.textContent=n,e.setAttribute("aria-pressed",n==="\u5168\u90E8"),e.onclick=()=>{Nn("#filters button").forEach(t=>t.setAttribute("aria-pressed",t===e)),Nn("#cards a").forEach(t=>t.parentElement.hidden=n!=="\u5168\u90E8"&&!n.endsWith(t.dataset.group))},X("#filters").append(e)}var Ra=(n,e=!0)=>new URL((Df.pathname==="/"?"try/play":"")+"?scene="+n+(e&&["coronary","mitral"].includes(n)?"&guided=1":"")+(Xo==="mouse"?"":"&mode="+Xo),Df).href;for(let[n,e,t,i,s,r]of nd){let a=document.createElement("a");a.href=Ra(n),a.addEventListener("click",()=>{a.href=Ra(n)});let o=!gt&&(je||"biliary")===n;a.dataset.group=i;let l="";try{localStorage.getItem("lab-v15-"+n)==="1"&&(l=" \xB7 \u5DF2\u7EC3")}catch{}a.innerHTML='<img alt="" src="'+Df.pathname+"scenes/"+n+'.jpg?v=15"><em>'+i+" / "+s+" \xB7 "+r+" \u9879"+l+"</em><strong>"+e+(o?" \xB7 \u5F53\u524D":"")+"</strong><span>"+t+"</span>",o&&(a.classList.add("current"),a.onclick=d=>{d.preventDefault(),X("#library").close()});let c=document.createElement("article");c.append(a);let f=document.createElement("button");f.append(is("CirclePlay"),"\u6F14\u793A"),f.setAttribute("aria-label","\u89C2\u770B"+e+"\u6F14\u793A"),f.onclick=()=>location.assign(Ra(n)+"&demo=1"+(n==="biliary"?"&incident=1":"")),c.append(f),X("#cards").append(c)}Hd(F,Df,n=>Ra(n,!1),Yo);X("#scenes").onclick=()=>{xn(),X("#library").showModal()};if(je){let n=F.topic.name;je==="pvi"&&(X("#flow").title="\u663E\u793A\u6A21\u62DF\u6FC0\u52A8\u6CE2\u524D"),X("#scenes span").textContent=n,document.title="Laparo Lab \xB7 "+n,X("#field").setAttribute("aria-label","\u5FC3\u810F\u4E09\u7EF4\u6A21\u578B \xB7 "+n),X("#monitor").hidden=!1,X("#slow").onclick=()=>{F.speed=F.speed===1?.25:1,X("#slow").setAttribute("aria-pressed",F.speed!==1),X("#slow").textContent=F.speed===1?"\u6162\u653E \xD7 0.25":"\u6062\u590D\u539F\u901F \xD7 1"},X("#compareValve").onclick=()=>{F.compare=!F.compare,X("#compareValve").setAttribute("aria-pressed",F.compare),F0()},X("#flow").onclick=()=>{F.tracers=!F.tracers,X("#flow").setAttribute("aria-pressed",String(F.tracers)),F.tracers&&ui(je==="pvi"?"\u6FC0\u52A8\u4F20\u64AD\u793A\u610F\uFF0C\u4EC5\u8868\u793A\u73AF\u7EBF\u5185\u5916\u7684\u76F8\u5BF9\u53D8\u5316\u3002":"\u793A\u610F\u6D41\u5411\u4E0E\u76F8\u5BF9\u901F\u5EA6\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6D41\u91CF",!1,2400)},X("#rate").oninput=t=>{F.bpm=Number(t.target.value)},X("#rate").onchange=t=>t.target.blur(),X("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u9760\u8FD1 L \u6807\u8BB0\u540E\u634F\u5408\u53EF\u8C03\u8282\u652F\u6491\uFF0C\u53F3\u624B\u72EC\u7ACB\u64CD\u4F5C\u3002\u53EA\u6709\u4E00\u53EA\u624B\u65F6\u53EF\u4F7F\u7528\u81EA\u52A8\u652F\u6491\u3002\u6A21\u62DF\u5FC3\u7387\u53EF\u5728\u5DE6\u4FA7\u8C03\u8282\u3002",X("#next").hidden=!1;let e=nd[(nd.findIndex(t=>t[0]===je)+1)%Object.keys(Hr).length];X("#next").textContent="\u4E0B\u4E00\u573A\u666F \xB7 "+e[1],X("#next").onclick=()=>location.assign(Ra(e[0]))}if(gt){document.body.classList.add("practice"),X("#freeHelp").hidden=X("#workshop").hidden=!1,X("#compareValve").hidden=X("#challenge").hidden=X("#segments").hidden=!0,X("#phase").title="\u6253\u5F00\u75C5\u4F8B\u5E93",X("#guide").title="\u663E\u793A\u53EF\u64CD\u4F5C\u7EC4\u7EC7\u8FB9\u7F18 (G)",X("#guide span").textContent="\u8FB9\u7EBF";let n=X("#manual p:nth-of-type(1)");n.textContent=n.textContent.replace("F \u5BF9\u51C6\u5F53\u524D\u76EE\u6807","F \u627E\u56DE\u4E0A\u6B21\u653E\u5F00\u7684\u7EBF\u7AEF"),X("#manual .keys span:nth-of-type(6)").textContent="\u91CD\u65B0\u627E\u5230\u7EBF\u7AEF",X("#manual p:last-of-type").textContent="\u70B9\u51FB\u5DE6\u4E0A\u89D2\u53EF\u8FDB\u5165\u75C5\u4F8B\u5E93\u3002\u6F14\u793A\u4E2D\u70B9\u51FB\u300C\u63A5\u7BA1\u64CD\u4F5C\u300D\u4F1A\u4FDD\u7559\u8FDB\u5EA6\u3002\u7EC3\u4E60\u540E\u70B9\u300C\u7EC3\u4E60\u590D\u76D8\u300D\u67E5\u770B\u9488\u811A\u3001\u635F\u4F24\u548C\u6B8B\u4F59\u4FE1\u53F7\u3002",X("#manual p:nth-of-type(2)").textContent="\u81EA\u7531\u7F1D\u5408\u5141\u8BB8\u81EA\u9009\u843D\u70B9\u4E0E\u7ED5\u7EBF\u65B9\u5411\uFF0C\u7EBF\u7AEF\u7531\u4F60\u4E0A\u4E00\u6BB5\u52A8\u4F5C\u7684\u4F4D\u7F6E\u51B3\u5B9A\u3002",X("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u6309\u4F4F\u7EC4\u7EC7\u8FB9\u7F18\u53EF\u7275\u5F15\u6216\u538B\u8FEB\u3002\u53F3\u624B\u634F\u5408\u5E26\u52A8\u6301\u9488\u94B3\u3002\u4E24\u624B\u5206\u522B\u6293\u4F4F\u7EBF\u5C3E\u540E\u5BF9\u62C9\u3002",X("#remove").onclick=()=>{Wn();let t=F.undo();xn(),t&&ui(t)},X("#inspect").onclick=()=>{Wn(),xn();let t=F.examine(F.stage!==5);t&&ui(t),F.stage===5&&De.forEach((i,s)=>Dt(s,Fr[s]))},X("#suck").onclick=()=>{Wn(),xn();let t=De[0].name!=="suction";De[0].name=t?"suction":"grasp",nt=t?0:1,t&&Dt(0,F.poolPoint),Pa()},X("#review").onclick=()=>{Wn(),xn(),F.final=!0,ad(),Dr=0,X("#summary").showModal()};let e=ir[(ir.indexOf(Yo)+1)%ir.length];X("#next").textContent="\u4E0B\u4E00\u75C5\u4F8B \xB7 "+e.name,X("#next").onclick=()=>location.assign(Ra(e.id,!1)+"&case="+e.key)}var Ca=X("#challenge");Ca.onclick=()=>{fi()||F.incident||(je?(xn(),F.challenge=!F.challenge,Ys(),ui(F.challenge?"\u8FDB\u9636\u6A21\u5F0F \xB7 \u590D\u67E5\u65F6\u81EA\u884C\u5B9A\u4F4D\u5F02\u5E38\uFF0C\u53CC\u624B\u6A21\u5F0F\u9700\u4FDD\u6301\u5DE6\u4FA7\u652F\u6491\u3002":"\u5DF2\u6062\u590D\u6309\u64CD\u4F5C\u8D28\u91CF\u5224\u5B9A\u3002",!1,3200)):(xn(),Ur(ai(F))))};function _M(){let n=F.incident,e=F.step,t=e.tune;if(Ca.hidden=!!n||F.done||(je?Pe.demo||!F.steps.slice(F.index).some(s=>s.finding):e.phase>3||F.depleted>.85),je){let s=F.challenge?"\u8FDB\u9636\u5DF2\u5F00":"\u8FDB\u9636\u7EC3\u4E60";Ca.getAttribute("aria-pressed")!==String(F.challenge)&&Ca.setAttribute("aria-pressed",F.challenge),Ca.textContent!==s&&(Ca.textContent=s)}if(X("#reaction").hidden=!n&&!t||F.done,!n&&!t||F.done)return;X("#reaction").classList.toggle("alert",!!n),X("#statusLine").textContent=n?n.name+" \xB7 "+(n.stage+1)+" / "+n.tasks.length:t+" \xB7 \u7EFF\u8272\u533A\u95F4\u677E\u5F00";let i=X("#band");i.classList.toggle("target",!!t),t&&i.style.setProperty("--mid",100*e.center+"%"),i.style.setProperty("--value",100*(t?F.fraction:n.level)+"%"),X("#amount").textContent=t?(Pe.demo?"\u8C03\u8282\u793A\u610F":F.fraction<e.center-.105?"\u6309\u4F4F\u589E\u52A0":F.fraction<=e.center+.105?"\u73B0\u5728\u677E\u5F00":"\u8FC7\u91CF")+" \xB7 "+Math.round(F.fraction*100)+"%":n.label+" \xB7 "+(n.level<.005?"\u5DF2\u6D88\u9000":Math.round(100*n.level)+"%")}function F0(){let n=(t,i)=>{X(t).textContent!==i&&(X(t).textContent=i)},e=F.stopped?"\u6682\u505C":je==="coronary"?F.graft>.8?"\u6865\u8840\u7BA1\u704C\u6CE8":"\u8FDC\u7AEF\u704C\u6CE8\u51CF\u5F31":je==="mitral"?F.flow<-.01?"\u53CD\u6D41":F.opening<.1?"\u5BF9\u5408":"\u6D41\u5165\u5FC3\u5BA4":je==="pci"?F.lumen>.8?"\u7BA1\u8154\u6269\u5F20":"\u8840\u6D41\u53D7\u9650":je==="pvi"?"\u6FC0\u52A8\u6CE2":je==="aortic"?F.beat>.33?"\u5C04\u8840":"\u74E3\u53E3\u95ED\u5408":F.progress("unroll")>.99?F.residual("gap")?"\u6B8B\u4F59\u5206\u6D41":"\u5DF2\u8986\u76D6":"\u5DE6\u5411\u53F3\u5206\u6D41";if(n("#flow",F.tracers?"\u793A\u610F \xB7 "+e:je==="pvi"?"\u663E\u793A\u6FC0\u52A8\u6CE2":"\u663E\u793A\u8840\u6D41\u793A\u610F"),X("#sewing").hidden=!F.sewing,F.sewing){let t=F.stitchStage,i=F.fraction,s=t?t+1:i<.5?0:1,r=["\u8FDB\u9488","\u62C9\u7EBF","\u7ED5\u7EBF","\u6536\u7ED3"][s],a=F.loads.force;n("#stitchNote",r+" \xB7 "+Math.round((t?i:s?2*i-1:2*i)*100)+"%"),n("#stitchCount","\u7B2C "+(F.stitchIndex+1)+" / 4 \u9488"),Nn("#passes span").forEach((h,u)=>{h.classList.toggle("on",s===u),h.classList.toggle("ok",s>u)}),X("#strain").value=a,n("#load",a<.13?"\u677E\u5F1B":a<.55?"\u53D7\u529B":"\u7EF7\u7D27");let o=!F.assisted&&!Pe.demo,l=Pe.mode==="keyboard"?"\u6309\u4F4F Enter":It.on?"\u53F3\u624B\u634F\u5408":"\u6309\u4F4F\u5DE6\u952E",c=It.on?"\u5DE6\u624B\u634F\u5408 L \u7EBF\u5C3E":"\u7A7A\u683C\u5939\u4F4F L \u7EBF\u5C3E",f=o&&t?c+"\uFF0C":"",d=s<2?(o&&F.paired?"\u5DE6\u624B\u5939\u6301 L\uFF0C":"")+l+"\uFF0C\u6CBF\u865A\u7EBF\u7A7F\u8FC7\u8865\u7247\uFF0C\u5411\u5916\u62BD\u7EBF\u3002":s===2?f+l+"\uFF0C\u4ECE\u53F3\u4FA7\u6CBF\u7BAD\u5934\u9006\u65F6\u9488\u7ED5\u4E00\u5708\u3002":f+l+"\uFF0C"+(o?"\u53CC\u624B\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00\u3002":"\u5411\u53F3\u62C9\u7D27\uFF0C\u5DE6\u94B3\u81EA\u52A8\u5BF9\u62C9\u3002");if(Pe.mode==="keyboard"&&!Pe.demo){let h=F.path,u=_n.screen(F.target),g=_n.screen(h[Math.min(h.length-1,Math.floor(F.fraction*(h.length-1))+1)]),x=g[0]-u[0],m=g[1]-u[1],p=Math.abs(x)>Math.abs(m)?x>0?"\u2192":"\u2190":m>0?"\u2193":"\u2191",v=t===2?"A + \u2192 \u5BF9\u62C9":"\u65B9\u5411\u952E "+p;n("#inputHint","F \u5BF9\u51C6  \xB7  "+(Pe.guide?v:"\u81EA\u7531\u79FB\u52A8")+"  \xB7  Shift \u5FAE\u8C03")}n("#hint",Pe.demo?["\u5F27\u9488\u968F\u6301\u9488\u94B3\u8F6C\u52A8\uFF0C\u538B\u5165\u8865\u7247\u8FB9\u7F18\u3002","\u9488\u5C16\u9732\u51FA\uFF0C\u7EBF\u5C3E\u968F\u53F3\u94B3\u5411\u5916\u6ED1\u52A8\u3002","\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u5E26\u7EBF\u6210\u73AF\u3002","\u53CC\u7AEF\u5206\u79BB\uFF0C\u7EBF\u5708\u4E0B\u79FB\uFF0C\u8FB9\u7F18\u9010\u6E10\u805A\u62E2\u3002"][s]:d),n("#taskMeta span",Pe.demo?"\u6F14\u793A\u4E2D":F.needsLeft?"\u7B49\u5F85\u5DE6\u94B3\u5939\u7EBF":F.held?"\u64CD\u4F5C\u4E2D":t&&i===0?"\u677E\u5F00\u540E\u91CD\u65B0\u5939\u6301":"\u5F53\u524D\u4EFB\u52A1")}n("#bpm",F.stopped?"\u6682\u505C":F.bpm+" bpm"),n("#cycle",F.stopped?"\u9759\u6001\u64CD\u4F5C":F.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),n("#phys",je==="pvi"?"\u9694\u79BB "+[-1,1].filter(t=>F.isolation(t)>.99).length+" / 2":je==="pci"?F.progress("deploy")?"\u652F\u67B6\u5C55\u5F00":"\u5C40\u90E8\u72ED\u7A84":je==="aortic"?F.progress("seat")?"\u751F\u7269\u74E3":"\u539F\u751F\u74E3":je==="coronary"?F.stable>.4?"\u5C40\u90E8\u7A33\u5B9A":"\u81EA\u4E3B\u640F\u52A8":je==="mitral"?F.correction>.9?"\u5BF9\u5408\u590D\u770B":F.stopped?"\u540E\u53F6\u7275\u5F15":"\u74E3\u53F6\u5F00\u5408":"\u5DF2\u56FA\u5B9A "+[0,1,2,3].filter(t=>F.progress("stitch"+t)>=.99).length+" / 4"),X("#compareValve").hidden=je!=="mitral"||F.step.kind!=="review"||F.done,X("#compareValve").hidden||n("#compareValve",F.compare?"\u8FD4\u56DE\u8FDE\u63A5\u540E":"\u67E5\u770B\u8FDE\u63A5\u524D"),X("#wave").value=F.stopped?0:F.beat,X("#rate").disabled=X("#slow").disabled=F.stopped}var Lf=Number(Pi.get("phase"))-1;Jo(Number.isInteger(Lf)&&Lf>=0&&Lf<Ho.length?Lf:0,Pi.get("demo")==="1");Pi.get("library")==="1"&&X("#library").showModal();je&&Pi.get("flow")==="1"&&(F.tracers=!0,X("#flow").setAttribute("aria-pressed","true"));requestAnimationFrame(D0);})();
/*! Bundled license information:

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

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
