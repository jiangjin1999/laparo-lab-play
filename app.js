(()=>{var xs=24,Os=20,bu=xs*(Os+1),mp=Math.PI*2,ua=(n,e)=>3*(n*xs+(e+xs)%xs),{sin:ha,cos:Cl,exp:ao,sqrt:dx}=Math;function Rl(n,e,t,i){let s=Math.max(0,ha(Math.PI*n)),r=(1-n)**1.48,a=s**(.46-.053*t)*(.8+.18*n-.08*t-.14*t*r),o=.29-.15*s-.54*t*r-.78*i*r-.17*t*s+.045*ha(5*n+.27)*t-.2*t*n,l=-.85+n*1.87+t*(.5+n*.94)+.3*i*r,c=.64+.22*s+.17*n+.09*t,f=1+.027*ha(e*3+n*6)+.013*Cl(e*5-n*13);return[o-a*Cl(e)*f,l+.08*ha(e)*s-.14*Cl(e)*s*i,c+a*ha(e)*.86*f]}var Pl=class{constructor(){let e=()=>new Float32Array(3*bu);this.ref=e(),this.q=e(),this.vel=e(),this.previous=e(),this.edges=[],this.weights=new Float32Array(bu);for(let t=0;t<=Os;t++)for(let i=0;i<xs;i++){let s=ua(t,i);this.weights[s/3]=.12+.88*Math.min(1,t/3,(Os-t)/3);for(let[r,a,o]of[[0,1,.57],[1,0,.56],[1,1,.27],[1,-1,.27],[2,0,.14],[0,2,.17],[0,12,.24]])t+r>Os||a===12&&i>=12||this.edges.push(s,ua(t+r,i+a),o,0)}this.edges=Float32Array.from(this.edges),this.goal=new Float32Array(bu*3),this.tension=0}reset(){this.vel.fill(0),this.q.set(this.ref)}shape(e,t){if(this.lift===e&&this.pull===t)return;this.lift=e,this.pull=t;let i=this.ref;for(let r=0;r<=Os;r++)for(let a=0;a<xs;a++){let o=Rl(r/Os,a*mp/xs,e,t),l=ua(r,a);for(let c=0;c<3;c++)this.q[l+c]+=o[c]-i[l+c],i[l+c]=o[c]}let s=this.edges;for(let r=0;r<s.length;r+=4){let a=s[r],o=s[r+1];s[r+3]=Math.hypot(i[a]-i[o],i[a+1]-i[o+1],i[a+2]-i[o+2])}}update(e,t,i,s,r=!1){this.shape(e,t),r&&this.reset();let{ref:a,q:o,vel:l,previous:c,goal:f,weights:u,edges:d}=this;if(f.fill(0),this.tension=0,i){let{point:x,strength:g,upper:p,roll:_=0}=i,y=ua(p?15:2,p?3:4),b=x[0]-a[y],S=x[1]-a[y+1],M=x[2]-a[y+2],T=Math.hypot(b,S,M);this.tension=Y(T/1.14)*g;let v=g*Math.min(1,.94/(T+1e-5));for(let A=0;A<o.length;A+=3){let C=a[A]-a[y],w=a[A+1]-a[y+1],R=a[A+2]-a[y+2],P=C*C+w*w+R*R,L=v*(.78*ao(-P*3.6)+.22*ao(-P*.94)),D=g*ao(-P*12),k=.64*_*g*ao(-P*4.2),O=Cl(k)-1,Z=ha(k);f[A]=L*b-.52*C*D+O*C-Z*w,f[A+1]=L*S-.78*w*D+O*w+Z*C,f[A+2]=L*M-.54*R*D+.15*C*Z}}let h=Math.max(1,Math.ceil(s*100)),m=s/h;if(m!==0)for(let x=0;x<h;x++){c.set(o);let g=ao(-16*m);for(let p=0;p<o.length;p++){let _=(a[p]+f[p]-o[p])*560;o[p]+=(l[p]+m*_)*g*m,Math.abs(f[p])>5e-4&&(o[p]+=(a[p]+f[p]-o[p])*Math.min(.32,Math.abs(f[p])*.85)*m*100)}for(let p=0;p<3;p++)for(let _=0;_<d.length;_+=4){let y=d[_],b=d[_+1],S=o[y]-o[b],M=o[y+1]-o[b+1],T=o[y+2]-o[b+2],v=dx(S*S+M*M+T*T);if(v<1e-7)continue;let A=u[y/3],C=u[b/3],w=(v-d[_+3])/v*d[_+2]/(A+C),R=w*A,P=w*C;o[y]-=R*S,o[y+1]-=R*M,o[y+2]-=R*T,o[b]+=P*S,o[b+1]+=P*M,o[b+2]+=P*T}for(let p=0;p<o.length;p++)l[p]=Y((o[p]-c[p])/m,-5,5)}}displacement(e,t){let i=Y(e)*Os,s=Math.min(Os-1,Math.floor(i)),r=i-s,a=t*xs/mp,o=Math.floor(a),l=a-o,c=ua(s,o),f=ua(s,o+1),u=3*xs,d=this.ref,h=this.q,m=[0,0,0];for(let x=0;x<3;x++){let g=c+x,p=f+x,_=g+u,y=p+u;m[x]=((h[g]-d[g])*(1-l)+(h[p]-d[p])*l)*(1-r)+((h[_]-d[_])*(1-l)+(h[y]-d[y])*l)*r}return m}point(e,t){let i=Rl(e,t,this.lift,this.pull),s=this.displacement(e,t);return[i[0]+s[0],i[1]+s[1],i[2]+s[2]]}};var{sin:lo,cos:da,PI:xi}=Math,Ci=(n,e=24)=>Array.from({length:e+1},(t,i)=>n(i/e)),Mu=(n,e,t,i,s,r,a)=>Ci(o=>[n+s*da(t+(i-t)*o),e+r*lo(t+(i-t)*o),a]),wn=n=>[-2.55+5.1*n,.39*lo(6*n-.4),.41+.08*lo(n*6)],vr=(n,e,t=1)=>[n*1.05+(.81+.08*da(4*xi*e))*t*da(2*xi*e),1.46*t*lo(2*xi*e),.64+.06*da(6*xi*e)],cn=(n,e=1)=>[1.36*e*da(n),1.28*e*lo(n),.6+.075*da(3*n)],mt=(n,e,t,i,s,r,a,o=3.4,l=0)=>({phase:n,kind:e,tool:t,side:i,title:s,hint:r,path:a,seconds:o,hold:l}),Bs=(n,e,t,i,s,r,a=.67,o=1)=>({...mt(n,e,t,o,i,"\u5BF9\u51C6\u540E\u6309\u4F4F\u8C03\u8282"+r+"\uFF0C\u6307\u9488\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002",[s],3.9,2.65),tune:r,center:a}),vi=(n,e,t,i,s,r=!1)=>({...mt(n,e,"probe",1,t,s,[i],3.45,1.22),finding:r}),oo={rest:[[-1.79,-.72,1.18],[1.9,-.43,1.29]],left:"grasp",right:"probe"},pa={coronary:{name:"\u51A0\u8109\u642D\u6865 \xB7 CABG",group:"\u5916\u79D1",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u640F\u52A8\u7684\u5FC3\u8868\u5B9A\u4F4D\u72ED\u7A84\uFF0C\u5C55\u5F00\u6865\u8840\u7BA1\uFF0C\u5B8C\u6210\u8FDC\u7AEF\u543B\u5408\u4E0E\u704C\u6CE8\u590D\u6838\u3002",phases:["\u5B9A\u4F4D\u72ED\u7A84","\u7A33\u5B9A\u5FC3\u8868","\u8FDC\u7AEF\u543B\u5408","\u6062\u590D\u704C\u6CE8"],views:[[0,.4,10.58],[.18,-.13,7.2],[.36,-.18,6.3],[0,.21,9.18]],rest:[[-2.86,.16,1.55],[1.68,-.68,1.65]],left:"stabilizer",right:"probe"},mitral:{...oo,name:"\u4E8C\u5C16\u74E3\u6210\u5F62",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u89C2\u5BDF P2 \u8131\u5782\uFF0C\u8FDE\u63A5\u4E24\u7EC4\u4EBA\u5DE5\u8171\u7D22\uFF0C\u8C03\u6574\u6210\u5F62\u73AF\uFF0C\u590D\u770B\u74E3\u53F6\u5BF9\u5408\u3002",phases:["\u8BC4\u4F30\u8131\u5782","\u8171\u7D22\u4E0E\u6210\u5F62\u73AF","\u590D\u67E5\u53CD\u6D41"],views:[[0,0,8.6],[0,-.18,7.65],[0,0,8.24]]},aortic:{...oo,name:"\u4E3B\u52A8\u8109\u74E3\u7F6E\u6362 \xB7 SAVR",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u5206\u533A\u79FB\u9664\u9499\u5316\u74E3\u53F6\uFF0C\u68C0\u67E5\u74E3\u73AF\uFF0C\u843D\u5EA7\u751F\u7269\u74E3\u5E76\u590D\u67E5\u74E3\u5468\u3002",phases:["\u8BC4\u4F30\u72ED\u7A84","\u5904\u7406\u4E09\u74E3\u53F6","\u690D\u5165\u751F\u7269\u74E3","\u74E3\u5468\u590D\u67E5"],views:[[0,0,8.2],[0,0,7.56],[0,0,8.18],[0,0,7.95]]},septum:{...oo,name:"\u623F\u95F4\u9694\u7F3A\u635F\u4FEE\u8865",group:"\u5916\u79D1",type:"\u5148\u5FC3\u75C5",desc:"\u6CBF\u7F3A\u635F\u8BC4\u4F30\u8FB9\u7F18\uFF0C\u5C55\u5E73\u8865\u7247\uFF0C\u53CC\u624B\u5B8C\u6210\u56DB\u7EC4\u8FDB\u9488\u3001\u62BD\u7EBF\u548C\u6536\u7ED3\uFF0C\u518D\u67E5\u5206\u6D41\u3002",phases:["\u6D4B\u7ED8\u7F3A\u635F","\u5C55\u5F00\u8865\u7247","\u53CC\u624B\u7F1D\u5408","\u68C0\u67E5\u5206\u6D41"],views:[[0,0,8.12],[0,0,7.78],[.16,.04,7.09],[0,0,7.81]]},pci:{...oo,name:"\u51A0\u8109\u652F\u67B6 \xB7 PCI",group:"\u4ECB\u5165",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u8840\u7BA1\u5256\u9762\u8FFD\u8E2A\u5BFC\u4E1D\uFF0C\u89C2\u5BDF\u7403\u56CA\u3001\u652F\u67B6\u7F51\u548C\u6591\u5757\uFF0C\u68C0\u67E5\u8D34\u58C1\u4E0E\u8FDC\u7AEF\u8840\u6D41\u3002",phases:["\u75C5\u53D8\u6D4B\u7ED8","\u5BFC\u4E1D\u4E0E\u9884\u6269","\u652F\u67B6\u91CA\u653E","\u8D34\u58C1\u590D\u67E5"],views:[[0,0,8.5],[0,0,7.6],[.06,0,6.87],[0,0,8.5]],left:"catheter",right:"catheter"},pvi:{...oo,name:"\u623F\u98A4\u6D88\u878D \xB7 PVI",group:"\u4ECB\u5165",type:"\u5FC3\u5F8B\u5931\u5E38",desc:"\u6807\u6D4B\u56DB\u4E2A\u80BA\u9759\u8109\u53E3\uFF0C\u5206\u6BB5\u5B8C\u6210\u5DE6\u53F3\u4E24\u5708\uFF0C\u5BFB\u627E\u4F20\u5BFC\u7F3A\u53E3\u5E76\u590D\u6D4B\u9694\u79BB\u3002",phases:["\u5DE6\u623F\u6807\u6D4B","\u5DE6\u4FA7\u73AF\u7EBF","\u53F3\u4FA7\u73AF\u7EBF","\u4F20\u5BFC\u590D\u6D4B"],views:[[0,0,8.55],[-.76,0,8.11],[.76,0,8.11],[0,0,8.55]],left:"catheter",right:"catheter"}},gp=["\u53F3\u51A0\u74E3","\u5DE6\u51A0\u74E3","\u65E0\u51A0\u74E3"],co=(n,e)=>"line"+n+"_"+e;function xp(n){if(n==="aortic")return[mt(0,"calc","probe",1,"\u5B9A\u4F4D\u9499\u5316\u7ED3\u8282","\u6CBF\u767D\u57A9\u8272\u75C5\u53D8\u626B\u8FC7\u53D7\u9650\u7684\u6E38\u79BB\u7F18\u3002",Mu(0,0,.06,1.91,.84,.79,.88)),vi(0,"orifice","\u89C2\u5BDF\u53D7\u9650\u5F00\u53E3",[.03,.18,.66],"\u6309\u4F4F\u89C2\u5BDF\u74E3\u53E3\u968F\u5FC3\u640F\u53D8\u5316\u3002"),...gp.map((i,s)=>mt(1,"remove"+s,"grasp",0,"\u79FB\u9664\u6A21\u62DF\u74E3\u53F6 \xB7 "+i,"\u6CBF\u74E3\u53F6\u6839\u90E8\u62D6\u52A8\uFF0C\u89C2\u5BDF\u8BE5\u6247\u533A\u6298\u53E0\u9000\u51FA\u3002",Ci(r=>cn((s+.05+.9*r)*2*xi/3,.91)))),mt(1,"size","probe",1,"\u6D4B\u91CF\u74E3\u73AF\u8DE8\u5EA6","\u6CBF\u76F4\u5F84\u626B\u8FC7\uFF0C\u6838\u5BF9\u4E24\u4FA7\u8FB9\u7F18\u3002",[cn(xi),[0,0,.71],cn(0)]),...gp.map((i,s)=>mt(2,"anchor"+s,"needle",1,"\u653E\u7F6E\u7275\u5F15\u7EBF \xB7 "+(s+1)+"/3","\u6CBF\u5F15\u5BFC\u7EBF\u5411\u5916\u7275\u51FA\uFF0C\u4FDD\u7559\u5BF9\u5E94\u7684\u7F1D\u7EBF\u3002",[cn((s+.5)*2*xi/3),cn((s+.5)*2*xi/3,1.31)])),mt(2,"seat","grasp",0,"\u964D\u4E0B\u751F\u7269\u74E3","\u6CBF\u4E09\u7EC4\u7275\u5F15\u7EBF\u5411\u4E2D\u592E\u62D6\u52A8\uFF0C\u89C2\u5BDF\u7F1D\u5408\u73AF\u4E0B\u964D\u3002",[[-1.46,1.22,1.43],[-.81,.51,1.14],[0,0,.73]]),Bs(2,"fasten","needle","\u8C03\u6574\u7F1D\u5408\u73AF\u8D34\u5408\u5EA6",cn(xi*1.45),"\u8D34\u5408\u5EA6",.59),vi(3,"avalve","\u89C2\u5BDF\u751F\u7269\u74E3\u5F00\u95ED",[.13,.24,.71],"\u6309\u4F4F\u89C2\u5BDF\u6536\u7F29\u5F00\u653E\u4E0E\u8212\u5F20\u5173\u95ED\u3002",!0),mt(3,"edge","probe",1,"\u590D\u6838\u74E3\u5468\u5BC6\u5C01","\u6CBF\u7F1D\u5408\u73AF\u4E0B\u534A\u5468\u590D\u6838\u6709\u65E0\u6B8B\u4F59\u5C04\u6D41\u3002",Mu(0,0,xi,2*xi,1.42,1.31,.8))];if(n==="pci"){let i=(s,r)=>Ci(a=>wn(s+a*(r-s)));return[mt(0,"stenosis","probe",1,"\u91CF\u53D6\u72ED\u7A84\u6BB5","\u4ECE\u8FD1\u7AEF\u5411\u8FDC\u7AEF\u626B\u63CF\u6591\u5757\u8986\u76D6\u8303\u56F4\u3002",i(.27,.74)),vi(0,"base","\u5BF9\u7167\u8FDC\u7AEF\u704C\u6CE8",wn(.81),"\u6309\u4F4F\u89C2\u5BDF\u72ED\u7A84\u5904\u7684\u8840\u6D41\u793A\u610F\u3002"),mt(1,"wire","catheter",1,"\u5BFC\u4E1D\u901A\u8FC7\u72ED\u7A84","\u6CBF\u5F2F\u66F2\u7BA1\u8154\u5411\u8FDC\u7AEF\u62D6\u52A8\uFF0C\u907F\u514D\u504F\u5411\u4FA7\u58C1\u3002",i(.07,.91),5),mt(1,"cross","catheter",0,"\u9001\u5165\u9884\u6269\u7403\u56CA","\u5DE6\u4FA7\u6CBF\u5BFC\u4E1D\u5411\u75C5\u53D8\u4E2D\u5FC3\u63A8\u8FDB\u3002",i(.07,.5)),Bs(1,"expand","catheter","\u7403\u56CA\u9884\u6269",wn(.5),"\u7403\u56CA\u5145\u76C8",.57,0),mt(1,"empty","catheter",0,"\u56DE\u7F29\u5E76\u64A4\u56DE\u7403\u56CA","\u6CBF\u5BFC\u4E1D\u53CD\u5411\u62D6\u56DE\uFF0C\u4FDD\u6301\u53F3\u4FA7\u5BFC\u4E1D\u4F4D\u7F6E\u3002",i(.5,.07)),mt(2,"deliver","catheter",0,"\u652F\u67B6\u8DE8\u8FC7\u75C5\u53D8","\u6CBF\u5BFC\u4E1D\u9001\u5165\u6298\u53E0\u652F\u67B6\uFF0C\u5BF9\u9F50\u4E24\u7AEF\u6807\u8BB0\u3002",i(.07,.52)),Bs(2,"deploy","catheter","\u5C55\u5F00\u652F\u67B6\u7F51",wn(.52),"\u6269\u5F20\u5E45\u5EA6",.73,0),mt(2,"withdraw","catheter",0,"\u56DE\u64A4\u8F93\u9001\u7CFB\u7EDF","\u56DE\u64A4\u7403\u56CA\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u7F51\u67B6\u7559\u5728\u539F\u4F4D\u3002",i(.52,.07)),vi(3,"appose","\u68C0\u6D4B\u652F\u67B6\u8D34\u58C1",wn(.61),"\u6309\u4F4F\u6BD4\u5BF9\u652F\u67B6\u5916\u7F18\u4E0E\u7BA1\u58C1\u95F4\u9699\u3002",!0),mt(3,"unlink","catheter",1,"\u64A4\u56DE\u5BFC\u4E1D","\u53F3\u4FA7\u6CBF\u7BA1\u8154\u64A4\u56DE\uFF0C\u89C2\u5BDF\u652F\u67B6\u5F62\u72B6\u3002",i(.91,.07)),vi(3,"patent","\u590D\u6838\u8FDC\u7AEF\u704C\u6CE8",wn(.8),"\u6309\u4F4F\u89C2\u5BDF\u901A\u8FC7\u652F\u67B6\u540E\u7684\u6D41\u5411\u3002")]}let e=[-1,1],t=i=>i<0?"\u5DE6":"\u53F3";return[...e.flatMap(i=>[1,-1].map(s=>mt(0,"map"+i+"_"+s,"catheter",1,"\u6807\u6D4B"+t(i)+(s>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109\u53E3","\u6CBF\u5165\u53E3\u8FB9\u7F18\u626B\u8FC7\uFF0C\u8BC6\u522B\u5411\u5916\u4F20\u64AD\u7684\u6FC0\u52A8\u3002",Mu(1.05*i,.65*s,0,1.6*xi,.4,.34,.67)))),...e.flatMap((i,s)=>[Bs(s+1,"contact"+i,"catheter",t(i)+"\u4FA7\u5BFC\u7BA1\u8D34\u9760",vr(i,0),"\u63A5\u89E6",s?.61:.7),...["\u4E0A\u7F18","\u540E\u4E0A\u6BB5","\u540E\u4E0B\u6BB5","\u4E0B\u7F18"].map((r,a)=>mt(s+1,co(i,a),"catheter",1,t(i)+"\u4FA7\u73AF\u7EBF \xB7 "+r,"\u6CBF\u5F27\u7EBF\u8FDE\u7EED\u79FB\u52A8\uFF0C\u5B8C\u6210\u540E\u8BE5\u6BB5\u4F20\u5BFC\u51CF\u5F31\u3002",Ci(o=>vr(i,(a+o)/4)),3.85))]),vi(3,"entrance","\u68C0\u67E5\u6B8B\u4F59\u4F20\u5BFC",[-1.06,.68,.6],"\u89C2\u5BDF\u73AF\u7EBF\u5185\u5916\u7684\u6FC0\u52A8\u6CE2\uFF0C\u68C0\u67E5\u662F\u5426\u5B58\u5728\u901A\u9053\u3002",!0),vi(3,"exit","\u590D\u6838\u53CC\u4FA7\u9694\u79BB",[1.04,-.65,.6],"\u590D\u67E5\u56DB\u4E2A\u5165\u53E3\uFF0C\u786E\u8BA4\u6A21\u62DF\u6CE2\u524D\u662F\u5426\u8D8A\u8FC7\u73AF\u7EBF\u3002")]}var{sin:_r,cos:fo,PI:vp}=Math;function uo(n,e,t){let i=Rl(e,t,n.progress("lift"),n.progress("pull")),s=n.progress("release"),r=n.depleted*_r(vp*e);i[0]+=.24*r*fo(t)-.9*s*e,i[2]-=r*(.38*_r(t)+.036*_r(t*9+e*13));let a=[i[0]*fo(.17*s)-i[1]*_r(.17*s)-.57*s,i[1]*fo(.17*s)+i[0]*_r(.17*s)+.06*s,i[2]+.31*s];return a.uv=[e,t],a}function Su(n,e){if(n.id||n.step.phase>3||n.incident||n.depleted>.85)return;let t=.23,i;for(let s=4;s<=17;s++)for(let r=0;r<=16;r++){let a=uo(n,s/20,r*vp/16),o=ut(e.slice(0,2),a.slice(0,2));o<t&&e[2]>a[2]-.89&&e[2]<a[2]+.32&&(t=o,i=a)}return i}var px={bile:["\u80C6\u56CA\u58C1\u7A7F\u7834","\u80C6\u6C41\u5916\u6EA2","\u5939\u95ED\u6A21\u62DF\u7834\u53E3","clip"],mural:["\u5BFC\u7BA1\u63A5\u89E6\u635F\u4F24","\u5C40\u90E8\u58C1\u9762\u9686\u8D77","\u89E3\u9664\u6A21\u62DF\u58C1\u9762\u8D1F\u8377","catheter"],bleed:["\u7EC4\u7EC7\u635F\u4F24","\u672F\u91CE\u79EF\u8840","\u538B\u5408\u6A21\u62DF\u7834\u53E3","grasp"],seam:["\u543B\u5408\u53E3\u6E17\u6F0F","\u5C40\u90E8\u79EF\u8840","\u8865\u5F3A\u6E17\u6F0F\u70B9","needle"],gap:["\u8865\u7247\u8FB9\u7F18\u6B8B\u4F59\u5206\u6D41","\u5206\u6D41\u4FE1\u53F7","\u8865\u5F3A\u8FB9\u7F18\u7EBF\u7ED3","needle"],valve:["\u74E3\u53F6\u5BF9\u5408\u4E0D\u5168","\u53CD\u6D41\u4FE1\u53F7","\u5FAE\u8C03\u8171\u7D22\u5F20\u529B","needle"],cuff:["\u74E3\u5468\u5BC6\u5C01\u4E0D\u5168","\u74E3\u5468\u5C04\u6D41","\u6821\u6B63\u7F1D\u5408\u73AF","needle"],mesh:["\u652F\u67B6\u5C40\u90E8\u8D34\u58C1\u4E0D\u826F","\u8D34\u58C1\u95F4\u9699","\u4FEE\u6B63\u5C40\u90E8\u5C55\u5F00","catheter"],wave:["\u80BA\u9759\u8109\u6B8B\u4F59\u4F20\u5BFC","\u8D8A\u754C\u6FC0\u52A8","\u8865\u9F50\u73AF\u7EBF\u7F3A\u53E3","catheter"]},mx={coronary:["seam",[.31,-.51,1.38]],mitral:["valve",[.02,-.24,1.08]],septum:["gap",[1.27,.46,.83]],aortic:["cuff",cn(-.73,1.04)],pci:["mesh",wn(.61)],pvi:["wave",vr(-1,.36)]};function _i(n,e="\u6A21\u62DF\u4E8B\u4EF6",t,i=!1){if(n.done||n.incident||!n.id&&n.step.phase>3)return{};let s=n.topic?.group==="\u4ECB\u5165"?"mural":"bleed",[r,a]=n.id?i?[s,n.target]:mx[n.id]:["bile",uo(n,.48,1.27)],[o,l,c,f]=px[r],u=(t||a).slice(),d=(t||a).uv,h=n.challenge&&!n.playing,m={angle:.33,side:-1,line:26,cuff:-.73,axial:.61};if(h){let y=Math.floor(Math.random()*4);m.angle=[0,1.43,3.04,4.62][y],m.side=y%2?1:-1,m.line=y<2?26:50,m.cuff=[-.73,-2.22,.89,2.52][y],m.axial=[.41,.46,.56,.61][y];let b=m.angle;r==="gap"&&u.splice(0,3,.17+1.17*(.98*fo(b)-.16*_r(b)),.03+1.17*(.79*_r(b)+.107*fo(b)),.83),r==="wave"&&u.splice(0,3,...vr(m.side,m.line/72)),r==="cuff"&&u.splice(0,3,...cn(m.cuff,1.04)),r==="mesh"&&u.splice(0,3,...wn(m.axial)),r==="valve"&&(u[0]=y%2?.22:-.21)}u[2]+=r==="bile"?.035:r==="cuff"?.35:r==="mesh"?.38:.09;let x=["bile","bleed","seam"].includes(r),g=[u[0]+(u[0]>1.5?-.39:.39),u[1]+(u[1]<-1.1?.54:-.59),u[2]+.08],p=(y,b,S,M,T,v,A)=>({phase:n.step.phase,kind:y,title:b,hint:S,path:[M],tool:T,side:v,seconds:3,hold:A}),_=[p("locate","\u5B9A\u4F4D \xB7 "+o,"\u89C2\u5BDF\u53D8\u5316\uFF0C\u6309\u4F4F\u5F02\u5E38\u6E90\uFF0C\u786E\u8BA4\u9700\u8981\u5904\u7406\u7684\u4F4D\u7F6E\u3002",u,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,.65),p("seal",c,"\u6309\u4F4F\u8C03\u8282\uFF0C\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002\u8FC7\u91CF\u4F1A\u91CD\u65B0\u6269\u5927\u5F02\u5E38\u3002",u,f,f==="grasp"?0:1,2.55),...x?[p("drain","\u5438\u9664"+(r==="bile"?"\u5916\u6EA2\u80C6\u6C41":"\u672F\u91CE\u79EF\u8840"),"\u5DE6\u624B\u6309\u4F4F\u79EF\u6DB2\u533A\u57DF\uFF0C\u89C2\u5BDF\u6DB2\u9762\u9010\u6E10\u4E0B\u964D\u3002",g,"suction",0,1.65)]:[],p("verify","\u590D\u67E5 \xB7 "+l,"\u6301\u7EED\u89C2\u5BDF\u5F02\u5E38\u4F4D\u7F6E\uFF0C\u786E\u8BA4\u4FE1\u53F7\u6D88\u9000\u518D\u8FD4\u56DE\u539F\u4EFB\u52A1\u3002",u,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,1.22)];return Object.assign(_[1],{tune:"\u4FEE\u6B63\u5E45\u5EA6",center:.62}),n.incident={site:m,uv:d,key:r,name:o,label:l,p:u,pool:g,wet:x,tasks:_,stage:0,saved:n.fraction,level:x?.13:.93,source:1,age:0},n.held=!1,n.traction=!1,n.fraction=0,n.started=!0,n.risks++,n.events.push({title:e+" \xB7 "+o,time:n.elapsed,error:!0}),{advanced:!0,interrupted:!0}}function _p(n,e){let t=n.incident;if(!t)return;t.age+=e;let i=n.step.kind;if(t.source=i==="locate"?1:i==="seal"?1-Y(n.fraction/n.step.center):0,!t.wet){t.level=t.source;return}let s=e*t.source*(t.key==="bile"?.17*(1-n.depleted):.16+.36*n.beat);if(t.key==="bile"&&(n.depleted=Y(n.depleted+s*.68),t.uv)){let r=uo(n,...t.uv);for(let a=0;a<3;a++)t.p[a]=r[a]+(a===2?.035:0)}i==="drain"?t.level=t.beforeDrain*(1-n.fraction):t.level=Y(t.level+s)}function yp(n){let e=n.incident;return n.step.kind==="seal"&&(e.source=0,e.beforeDrain=e.level,e.wet||(e.level=0)),n.step.kind==="drain"&&(e.level=0),n.held=!1,n.fraction=0,++e.stage===e.tasks.length&&(n.repairs.push({key:e.key,p:e.p,uv:e.uv}),n.fraction=e.saved,n.incident=null),{advanced:!0}}function bp(n){let e=n.step,t=n.fraction;if(n.held=!1,n.needsLeft)return n.fraction=0,n.fail("\u5DE6\u4FA7\u652F\u6491\u5DF2\u677E\u5F00\uFF0C\u8BF7\u6062\u590D\u652F\u6491\u518D\u8C03\u8282");if(Math.abs(t-e.center)<=.105){let i=1-Math.abs(t-e.center)/.105;return n.incident||(n.fit=Math.min(n.fit,i)),n.advance()}return n.fraction=0,t<e.center?n.fail(e.tune+"\u4E0D\u8DB3\uFF0C\u5C1A\u672A\u56FA\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282"):n.incident?(n.incident.source=1,n.incident.level=1,n.fail("\u4FEE\u6B63\u8FC7\u91CF\uFF0C\u5F02\u5E38\u518D\u6B21\u6269\u5927\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282",!0)):_i(n,e.tune+"\u8FC7\u91CF",n.target,!0)}var Mp=["\u66B4\u9732\u80C6\u56CA","\u5206\u79BB\u80C6\u56CA\u4E09\u89D2","\u5939\u95ED\u4E0E\u79BB\u65AD","\u5206\u79BB\u809D\u5E8A","\u88C5\u5165\u53D6\u7269\u888B","\u6E05\u7406\u672F\u91CE","\u53D6\u51FA\u6807\u672C"],ho={grasp:"\u6293\u94B3",hook:"\u7535\u94A9",probe:"\u63A2\u9488",clip:"\u65BD\u5939\u94B3",scissors:"\u526A\u5200",bag:"\u53D6\u7269\u888B",suction:"\u5438\u5F15\u5668"},Y=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),ke=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),ut=(n,e)=>Math.hypot(...n.map((t,i)=>t-e[i]));function Pt(n,e){let t=Y(e)*(n.length-1),i=Math.min(Math.floor(t),n.length-2);return ke(n[i],n[i+1],t-i)}var po=[[1.58,1.36,-.32],[1.48,.6,.08],[1.36,-.11,.28],[1.23,-.91,.4],[1.31,-1.45,.38],[1.65,-2.56,.1]],gx=[[-1.044,.114,.73],[-.68,-.2,.75],[-.26,-.52,.67],[.21,-.78,.59],[.7,-.91,.51],[1.23,-.91,.4]],xx=[[-.89,.28,.65],[-.52,.28,.68],[-.08,.24,.66],[.38,.12,.54],[.76,-.04,.39],[.98,-.22,-.25]],Yi=[gx,xx],yr=[.29,.66,.81],br=.48,mo=[[-.53,.42,.86],[-.33,.73,.75],[-.26,1.14,.64],[-.22,1.47,.59],[-.31,1.82,.58],[-.52,2.06,.5]],wu=[[-.35,.66,.46],[-.05,1.45,.39],[.61,-.14,.32]],Sp=[[-.45,-.24,1.62],[1.49,-1.46,1.96]],ma=[];function Zi(n,e,t,i,s,r,a={}){ma.push({phase:n,tool:e,title:t,hint:i,path:s,seconds:r,side:e==="grasp"||e==="suction"?0:1,...a})}Zi(0,"grasp","\u5939\u4F4F\u80C6\u56CA\u5E95\u5E76\u5411\u4E0A\u63D0\u8D77","\u6309\u4F4F\u5149\u5708\u5904\uFF0C\u6CBF\u865A\u7EBF\u5411\u4E0A\u62D6\u52A8\u3002",[[-.48,.4,1.53],[-.62,1.13,1.56],[-.9,1.98,1.39]],2.4,{kind:"lift"});Zi(0,"grasp","\u5411\u5DE6\u7275\u5F15\u80C6\u56CA\u9888","\u5939\u4F4F\u4E0B\u65B9\u6807\u8BB0\uFF0C\u5411\u5DE6\u4E0B\u65B9\u7275\u62C9\u3002",[[-.37,.29,1.04],[-.78,.16,1.06],[-1.15,.14,1.04]],1.9,{kind:"pull"});Zi(1,"hook","\u6253\u5F00\u8986\u76D6\u5C42","\u6309\u4F4F\u7535\u94A9\uFF0C\u6CBF\u6807\u8BB0\u8FDE\u7EED\u626B\u8FC7\u8986\u76D6\u5C42\u3002",[[-.77,-.16,1.06],[-.29,-.17,1.05],[.17,-.28,.98],[.62,-.46,.82],[.92,-.6,.72]],3,{kind:"open"});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())Zi(1,"probe","\u8FA8\u8BA4"+e,"\u7528\u63A2\u9488\u70B9\u9009"+e+"\u3002\u9700\u8981\u63D0\u793A\u65F6\u53EF\u5F00\u542F\u6807\u6CE8\u3002",[Pt(Yi[n],.5)],1.2,{kind:"identify",branch:n});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())for(let[t,i]of yr.entries())Zi(2,"clip","\u5939\u95ED"+e+" \xB7 "+(t+1)+"/3","\u5BF9\u51C6\u6807\u8BB0\u5408\u62E2\u65BD\u5939\u94B3\uFF0C\u6BCF\u6B21\u5939\u95ED\u540E\u677E\u5F00\u3002",[Pt(Yi[n],i)],.79,{kind:"clip",branch:n,slot:t});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())Zi(2,"scissors","\u79BB\u65AD"+e,"\u5728\u4E24\u4FA7\u91D1\u5C5E\u5939\u4E4B\u95F4\u5408\u62E2\u526A\u5200\u3002",[Pt(Yi[n],br)],1.1,{kind:"cut",branch:n});Zi(3,"hook","\u5206\u79BB\u809D\u5E8A","\u6309\u4F4F\u7535\u94A9\uFF0C\u987A\u7740\u9644\u7740\u9762\u7684\u6807\u8BB0\u5411\u4E0A\u79FB\u52A8\u3002",mo,3.6,{kind:"release"});Zi(4,"bag","\u5C55\u5F00\u53D6\u7269\u888B","\u4ECE\u4E0B\u65B9\u6258\u8D77\u6807\u672C\uFF0C\u5411\u4E0A\u62D6\u52A8\u4EE5\u6536\u62E2\u888B\u53E3\u3002",[[-1.31,-.83,1.14],[-1.34,.23,1.38],[-1.44,1.27,1.45],[-1.54,1.93,1.3]],2.2,{kind:"bag"});wu.forEach((n,e)=>Zi(5,"suction","\u6E05\u7406\u672F\u91CE \xB7 "+(e+1)+"/3","\u5C06\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\uFF0C\u6309\u4F4F\u76F4\u5230\u5149\u5708\u586B\u6EE1\u3002",[n],.94,{kind:"clean",hold:.35,slot:e}));Zi(6,"bag","\u53D6\u51FA\u6807\u672C","\u6309\u4F4F\u888B\u53E3\u7684\u7275\u5F15\u7EBF\uFF0C\u5411\u53F3\u4E0A\u65B9\u62D6\u51FA\u3002",[[-1.43,2.96,1.6],[-.5,2.73,1.8],[.55,2.88,1.95],[1.7,3.38,2.1]],2.6,{kind:"extract"});var vx=n=>ma.findIndex(e=>e.phase===n);function Ri(n,e){let t=1/0,i=0;for(let s=1;s<e.length;s++){let r=e[s-1],a=e[s],o=a.map((f,u)=>f-r[u]),l=Y(o.reduce((f,u,d)=>f+u*(n[d]-r[d]),0)/(o.reduce((f,u)=>f+u*u,0)||1)),c=ut(n,ke(r,a,l));c<t&&(t=c,i=(s-1+l)/(e.length-1))}return{distance:t,t:i}}var zs=class{constructor(){this.reset()}reset(e=0){this.index=vx(e),this.fraction=0,this.held=!1,this.errors=0,this.risks=0,this.elapsed=0,this.travel=[0,0],this.shift=[0,0,0],this.traction=!1,this.start=e,this.events=[],this.repairs=[],this.depleted=0,this.incident=null,this.fit=1,this.challenge=!1,this.hints=0,this.practiceLeak=!1,this.demoSteps=0,this.started=!1}get done(){return this.index===ma.length}get step(){return this.interruption||ma[Math.min(this.index,ma.length-1)]}get searching(){return!!(this.challenge&&!this.playing&&this.incident?.stage===0&&!this.incident.revealed)}get interruption(){return this.incident?.tasks[this.incident.stage]}get canSupport(){return!this.incident&&this.index>1&&this.step.phase<=3&&!this.done}get supportPoint(){let e=this.progress("release");return[-1.15-.78*e,.14-.14*e,1.04+.55*e]}gripSupport(e){return this.traction=this.canSupport&&ut(e,this.supportPoint)<.45,this.traction}tension(e,t){this.canSupport||(this.traction=!1);let i=this.supportPoint,s=ut(e,i);s>1.05&&(this.traction=!1);let r=this.traction?Math.min(.72,.4/Math.max(.01,s)):0,a=1-Math.exp(-t*(r?23:12));for(let o=0;o<3;o++){let l=(e[o]-i[o])*r;this.shift[o]+=(l-this.shift[o])*a,Math.abs(this.shift[o])<1e-4&&(this.shift[o]=0)}}branch(e){let t=this.progress("lift"),i=this.progress("pull"),s=1.29-.51*t-.78*i;return Yi[e].map((r,a)=>{let o=(1-a/(Yi[e].length-1))**1.66;return[r[0]+(this.shift[0]+s)*o,r[1]+(this.shift[1]-.61*(1-t)-.24*(1-i))*o,r[2]+(this.shift[2]-.6*(1-t)-.16*(1-i))*o]})}get path(){let{path:e,kind:t}=this.step;return t!=="open"?e:e.map((i,s)=>{let r=(1-s/(e.length-1))**1.65;return i.map((a,o)=>a+this.shift[o]*r)})}get target(){let{branch:e,kind:t,slot:i}=this.step,s=this.path;return e!==void 0?Pt(this.branch(e),t==="clip"?yr[i]:t==="cut"?br:.5):s.length>1?Pt(s,this.fraction):s[0]}progress(e,t,i){let s=ma.findIndex(r=>r.kind===e&&(t==null||r.branch===t)&&(i==null||r.slot===i));return this.index>s?1:this.index<s?0:this.incident?.saved??this.fraction}fail(e,t=!1){return this.errors++,t&&this.risks++,this.events.push({title:e,time:this.elapsed,error:!0}),{message:e,risk:t}}press(e,t,i,s=!1){if(this.done||this.held)return{};this.started=!0;let r=this.step;if(["hook","scissors"].includes(i)&&(i!==r.tool||ut(e,this.target)>.48)){let a=Su(this,e);if(a)return _i(this,"\u9510\u5668\u63A5\u89E6\u56CA\u58C1",a)}if(["clip","cut","identify","open"].includes(r.kind)&&Ri(e.slice(0,2),po.map(a=>a.slice(0,2))).distance<.245&&e[2]<1.27)return this.fail("\u9760\u8FD1\u4E3B\u80C6\u7BA1\uFF0C\u5DF2\u963B\u6B62\u64CD\u4F5C",!0);if(t!==r.side||i!==r.tool)return this.fail("\u8BF7\u9009\u62E9"+(r.side?"\u53F3":"\u5DE6")+"\u4FA7"+ho[r.tool]);if(r.kind==="identify"){let a=Ri(e,this.branch(r.branch)),o=Ri(e,this.branch(1-r.branch));if(o.distance<a.distance&&o.distance<.29)return this.fail("\u8FD9\u662F"+(r.branch?"\u80C6\u56CA\u7BA1":"\u80C6\u56CA\u52A8\u8109")+"\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21");if(a.distance>(s?.34:.24))return this.fail("\u8BF7\u70B9\u9009\u4E00\u6761\u8FDE\u63A5\u80C6\u56CA\u7684\u7ED3\u6784")}else if(ut(e,this.target)>(s?.36:.265))return this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u6807\u8BB0\u5904");return r.path.length===1&&!r.hold?this.advance():(this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};let i=this.step;if(!this.incident&&i.tool==="hook"&&Ri(e,this.path).distance>.42){let s=Su(this,e);if(s)return _i(this,"\u9510\u5668\u504F\u79BB\u8DEF\u5F84",s)}if(i.hold)ut(e,this.target)<.39&&(this.fraction=Y(this.fraction+t/i.hold));else{let s=this.path,r=Ri(e,s);r.distance<.46&&(this.fraction=Math.max(this.fraction,r.t)),ut(e,s.at(-1))<.16&&(this.fraction=1)}return i.tune?this.fraction>=1?this.up():{}:this.fraction>=.995?this.advance():{}}up(e=!0){if(this.held&&this.step.tune){if(e)return bp(this);this.fraction=0}return this.held=!1,{}}advance(e=!1){if(this.events.push({title:this.step.title,time:this.elapsed,demo:e}),e&&this.demoSteps++,this.incident)return yp(this);let t=this.step.finding,i=this.practiceLeak&&this.step.kind==="pull";return this.index++,this.held=!1,this.fraction=0,i?_i(this,"\u610F\u5916\u7A7F\u7834"):t&&(e||this.challenge||this.fit<.53)?_i(this,"\u529F\u80FD\u590D\u67E5"):{advanced:!0}}};function wp(n,e){let t=n.pump,i=n.state,s=(m,x)=>Math.exp(-(((n.cycle-m)/x)**2)),r=.14+.62*s(.57,.145)+.21*(1-n.beat),a=.12+.52*s(.54,.123)+.37*s(.895,.078),o=n.residual,l=n.testing?n.head:0,c=t.rhythm*(1-t.cross),f=n.cor?r*c:a*c*(1-n.beat),u=n.cor?0:n.beat*.92,d=n.cor?.31*f:f-.81*u,h=n.cor?(1-o)*(.92*f+.55*l):f-o*(u+.74*l);for(t.forward=n.cor?Y(h):f,t.regurgitation=o*(u+.74*l),t.sample+=e;t.sample>=.04;)t.sample-=.04,t.traces.push([t.flow,t.output*(.12+.83*n.beat),d,h]),t.traces.length>100&&t.traces.shift()}function Tp(n,e,t){let i=n.pump,s=n.testing||["review","removeV","reverse","removeA","hemostasis","drains","close"].includes(n.phase),r=s?(n.cor?"\u6865\u8840\u7BA1\u704C\u6CE8":"\u74E3\u53E3\u6D41\u5411")+" \xB7 \u7070\u7EBF\u4E3A\u57FA\u7EBF":"\u6CF5\u56DE\u8F93\u4E0E\u81EA\u4E3B\u640F\u52A8";t.textContent!==r&&(t.textContent=r);let a=e.getContext("2d"),o=s?54:86;a.clearRect(0,0,360,96),a.lineWidth=1,a.strokeStyle="#59707866",a.beginPath();for(let c=0;c<360;c+=45)a.moveTo(c,0),a.lineTo(c,96);for(let c of[o,o-34,o+34])a.moveTo(0,c),a.lineTo(360,c);a.stroke();let l=i.traces;for(let c=0;c<2;c++){a.lineWidth=c?3:2.4,a.strokeStyle=s?c?"#65e9c6":"#92a2ad":c?"#f78a7c":"#61cbea",a.beginPath();for(let f=0;f<l.length;f++){let u=(100-l.length+f)*3.6,d=o-(s?47:72)*l[f][c+(s?2:0)];f?a.lineTo(u,d):a.moveTo(u,d)}a.stroke()}}var{sin:Ji,cos:vs,PI:Tu,abs:go,exp:Vs,hypot:_x}=Math,Qe=2*Tu,at=(n,e=0,t=0)=>({u:n,l:e,z:t}),Pi=(n,e)=>n.map((t,i)=>t-e[i]),Gs=(n,e,t=1)=>n.map((i,s)=>i+t*e[s]),Be=(n,e=0,t=0,i=0)=>[n[0]+e,n[1]+t,n[2]+i],gt=(n,e)=>_x(n[0]-e[0],n[1]-e[1]);var jt=60,yx=()=>({x:[0,0,0],v:[0,0,0],f:[0,0,0],seal:0,stress:0,goalSeal:0,goalStress:0}),Ap=[0,0,0],_s=class{constructor(e){this.spec=e,this.loop=e.id==="coronary",this.zones=e.both?2:1,this.rows=Array.from({length:2*this.zones},()=>Array.from({length:jt+1},yx)),this.beat=0,this.late=0,this.open=0,this.pressure=0,this.setTies([])}norm(e){return this.loop?e-Math.floor(e):Y(e)}diff(e,t){let i=e-t;return this.loop?i-Math.round(i):i}index(e){return this.loop?(e+jt)%jt:Y(e,0,jt)}row({l:e,z:t}){return this.rows[2*t+e]}at(e){return this.row(e)[this.index(Math.round(e.u*jt))]}displacement(e){let t=this.norm(e.u)*jt,i=Math.floor(t),s=this.row(e);return ke(s[i].x,s[this.index(i+1)].x,t-i)}setTies(e,t=!1){let{count:i}=this.spec;this.zoneSeal=[];for(let s=0;s<this.zones;s++){let r=0;for(let a=0;a<=jt;a++){let o=0,l=0;for(let c of e){if(c.a.z!==s)continue;let f=this.diff(a/jt,c.u)*i/this.zones,u=Vs(-2.9*f*f);o+=u*c.quality,l+=u*c.load}for(let c=0;c<2;c++){let f=this.rows[s*2+c][a];f.goalSeal=Y(o),f.goalStress=l,t&&(f.seal=f.goalSeal,f.stress=f.goalStress)}a<jt&&(r+=Y(o))}this.zoneSeal.push(r/jt)}this.seal=this.zoneSeal.reduce((s,r)=>s+r,0)/this.zones}weakest(){let e=1/0,t;for(let i=0;i<this.zones;i++)for(let s=0;s<jt;s++){let r=this.rows[2*i][s],a=r.seal-.012*Ji(Tu*s/jt);a<e&&(e=a,t=at(s/jt,0,i))}return t}load(e,t,i=3.7){let s=this.row(e),r=Math.round(e.u*jt);for(let a=-12;a<=12;a++){if(!this.loop&&(a+r<0||a+r>jt))continue;let o=s[this.index(a+r)],l=Vs(-((this.diff((a+r)/jt,e.u)*jt/i)**2));for(let c=0;c<3;c++)o.f[c]+=l*t[c]}}integrate(e){let t=Math.max(1,Math.ceil(e*150)),i=e/t,s=this.spec.frail,r=1-Vs(-e*12);for(let a of this.rows){for(let o of a)o.seal+=(o.goalSeal-o.seal)*r,o.stress+=(o.goalStress-o.stress)*r;for(let o=0;o<t;o++){for(let l=0;l<(this.loop?jt:jt+1);l++){let c=a[l],f=a[this.index(l-1)].x,u=a[this.index(l+1)].x;for(let d=0;d<3;d++){let h=(1+.45*c.stress)*c.x[d],m=4*(f[d]+u[d]-2*c.x[d]);c.v[d]+=i*(395*(Y(c.f[d]*s,-.45,.45)+m-h)-31*c.v[d])}}for(let l of a)for(let c=0;c<3;c++)l.x[c]=Y(l.x[c]+l.v[c]*i,-.4,.4)}for(let o of a)o.f.fill(0);this.loop&&(a[jt].x=a[0].x)}}vascular(e,t=0){let{width:i,length:s,motion:r,slope:a=0,diamond:o,vein:l}=this.spec,c=this.spec.angle+(this.workingAngle||0),f=e.u*Qe,u=e.l?1:-1,d=Ji(f),h=vs(f),{seal:m,stress:x}=this.at(e),g=Vs(-3*t),p=this.pressure*(1-m),_=.019+.159*(1-m)+.065*p+.022*(l?1:0)*Ji(6*f),y=(o?1/(go(h)+go(d)+.04):1)+.019*Ji(3*f)+.009*vs(9*f),b=(y*i+u*(_+t))*h,S=(y*s+u*(_+t))*d,M=r*(this.mobility??1)*(this.beat*.68+this.late*.32),T=.75+.087*Ji(f-.25)+a*S+M*(.13+.037*b)+.041*vs(4*f)*g+.048*g*x*vs(26*f)-.061*x*g-.076*u*g*(1-.79*m);return[b*vs(c)-S*Ji(c)+.066*M+(this.skew||0)*.2*g*(e.l?0:1),b*Ji(c)+S*vs(c)+.096*M,T]}side(e){return this.spec.both?e?1:-1:this.spec.anterior?1:-1}center(e){return this.spec.both?e?-.47:.46:this.spec.center}leaf(e,t,i,s=0){let{span:r,shape:a}=this.spec,o=Math.sqrt(Math.max(1e-4,1-(e/1.89)**2)),l=i===-1,c=i*o*(l?1.38:1.24)-.032,f=0,u=0,d=Ap,h=this.spec.both&&i===1?1:0,m=(e-this.center(h))/(2*r)+.5,x=Vs(-((Math.max(0,go(m-.5)-.47)*7)**2));if(a==="chord"?this.side(h)===i:a==="band"?l:!0){let C=a==="chord"?t>.875?0:1:a==="band"?t>.07?0:1:l?0:1,w=at(Y(m),C,h),R=this.at(w);f=x*(1-R.seal),u=R.stress*x;let P=x*(a==="band"?(1-t)**3:t*t),L=this.displacement(w);if(a==="chord"||a==="band"){let D=this.displacement(at(w.u,1-C,h)),k=a==="band"?Y(t/.14):Y((t-.74)/.21);d=ke(C?L:D,C?D:L,k).map(O=>O*P)}else d=L.map(D=>D*P)}a==="cleft"&&(f=0,d=Ap,u=0);let p=a==="band"?this.seal:this.band?.seal||0;if(l&&this.band){let C=this.band,w=Y(e/(2*C.spec.span)+.5),R=C.displacement(at(w,t>.08?0:1));d=Gs(d,R,(1-t)**3)}let _=this.open,y=l?.073*vs(5.1*e+.29):0,b=-.16+.094*Ji(2.8*e)+.041*Ji(8*e)+y*_+i*o*(.12+.29*_+.13*f*(1-_)+.112*this.pressure*f-.106*(1-_)*this.pressure),S=a==="edge"?x-f:0,M=(c+(l?.136*p:0))*(1-t)+(b-i*S*(.108+.29*_))*t,T=(a==="chord"?.33:.12)*f,v=l?.085*Vs(-(((go(e)-.74)/.12)**2))*t**4:0,A=.54-(this.lengthBias||0)*.31*t*t*u+.14*o+.124*Ji(Tu*t)+.042*vs(4*e+3*t)+t*o*(.12-.58*_)+t*t*(T*(1-.49*_)-.107*u)+.047*u*vs(e*34)*t;if(l&&a==="cleft"&&s){let C=Y((t-.29)/.71),w=at(Y((t-.35)/.65),s<0?0:1),R=this.at(w),P=Vs(-6*go(e-this.spec.center)),L=C*(.052+.175*(1-R.seal)+this.pressure*.075*(1-R.seal)),D=this.displacement(w);d=[(s*L+D[0]*C)*P,D[1]*P*C,D[2]*P*C]}return[e+d[0],M+d[1]-v,A+d[2]-.47*v]}point(e,t=0){if(this.loop)return Gs(this.vascular(e,t),this.displacement(e),Vs(-4*t));let{shape:i,span:s,center:r}=this.spec,{u:a,l:o,z:l}=e,c=this.center(l)+(2*a-1)*s;if(i==="cleft")return this.leaf(r,.35+.65*a,-1,o?1:-1);if(i==="band"){let f=(this.leaflet||this).leaf(c,o?.018:.195,-1);return o&&(f[2]+=.12+.126*(1-this.at(e).seal)),f}return i==="edge"?this.leaf(c,.988,o?1:-1):this.leaf(c,o?.725:.975,this.side(l))}hit(e,t=()=>!0){let i=1/0,s;for(let r=0;r<this.zones;r++)for(let a=0;a<2;a++)if(t(a,r))for(let o=0;o<=jt;o++){let l=at(o/jt,a,r),c=gt(e,this.point(l));c<i&&(i=c,s=l)}return{a:s,d:i}}contact(e,t){return ut(this.point(e),t)}};var Au=["skin","divide","saw","spread"],Ll=["sac","expose","check","purse","arterial","venous","root","pump","clamp","arrest"],Eu=["air","unclamp","recover","wean","review","removeV","reverse","removeA","hemostasis","drains","close","wires","twist","fascia","dermis","dressing"],Hs={skin:["\u76AE\u80A4\u5207\u5F00","\u6CBF\u80F8\u9AA8\u4E2D\u7EBF\u5411\u4E0B\u5212\u5F00\u3002\u5DE6\u94B3\u53EF\u5728\u4EFB\u610F\u4F4D\u7F6E\u63D0\u8D77\u76AE\u80A4\uFF0C\u62C9\u504F\u6216\u8FDB\u6DF1\u8FC7\u5927\u4F1A\u9020\u6210\u6E17\u8840\u3002"],divide:["\u9010\u5C42\u5206\u79BB","\u53F3\u624B\u81EA\u4E0A\u800C\u4E0B\u5206\u5F00\u76AE\u4E0B\u7EC4\u7EC7\u4E0E\u7B4B\u819C\uFF0C\u5DE6\u624B\u53EF\u5728\u5207\u7F18\u4EFB\u610F\u4F4D\u7F6E\u63D0\u4F9B\u53CD\u7275\u5F15\u3002"],saw:["\u6B63\u4E2D\u5288\u80F8\u9AA8","\u6CBF\u663E\u9732\u7684\u80F8\u9AA8\u5411\u4E0B\u63A8\u8FDB\u80F8\u9AA8\u952F\uFF0C\u89C2\u5BDF\u4E24\u4FA7\u9AA8\u7F18\u3002\u504F\u79BB\u4E2D\u7EBF\u4F1A\u589E\u52A0\u6E17\u8840\u3002"],spread:["\u6491\u5F00\u80F8\u9AA8","\u5939\u4F4F\u4E24\u4FA7\u6491\u5F00\u5668\u5411\u5916\u7275\u5F00\u3002\u53EF\u5206\u6B21\u8C03\u6574\uFF0C\u907F\u514D\u5DE6\u53F3\u8F7D\u8377\u76F8\u5DEE\u8FC7\u5927\u3002"],harvest:["\u4E73\u5185\u52A8\u8109\u5206\u652F","\u4ECE\u80F8\u58C1\u4FA7\u5939\u95ED\u4E09\u5904\u4FA7\u652F\uFF0C\u5404\u5939\u5411\u8840\u7BA1\u65B9\u5411\u6ED1\u52A8\u3002\u987A\u5E8F\u81EA\u9009\uFF0C\u5DE6\u94B3\u53EF\u6258\u4F4F\u5468\u56F4\u7EC4\u7EC7\u3002"],mobilize:["\u6E38\u79BB\u4E73\u5185\u52A8\u8109","\u6CBF\u8840\u7BA1\u4ECE\u4E0B\u5411\u4E0A\u677E\u89E3\uFF0C\u4FDD\u7559\u8FD1\u7AEF\u8FDE\u63A5\u3002\u5DE6\u94B3\u53EF\u63D0\u8D77\u5468\u56F4\u7B4B\u819C\u3002"],divideLima:["\u51C6\u5907\u6865\u8840\u7BA1","\u5411\u4E0B\u79FB\u5F00\u5DF2\u5939\u95ED\u7684\u8FDC\u7AEF\uFF0C\u677E\u5F00\u540E\u89C2\u5BDF\u6865\u6BB5\u56DE\u7F29\u3002"],sac:["\u6253\u5F00\u5FC3\u5305","\u53F3\u526A\u4ECE\u4E0B\u5411\u4E0A\u5206\u5F00\u5FC3\u5305\uFF0C\u53E6\u4E00\u94B3\u53EF\u63D0\u8D77\u819C\u9762\u3002"],check:["\u8F6C\u6D41\u524D\u6838\u5BF9","\u4F9D\u6B21\u6216\u540C\u65F6\u62C9\u4E0B\u6838\u5BF9\u67C4\uFF0C\u786E\u8BA4\u6A21\u62DF\u6297\u51DD\u8FBE\u6807\u3001\u56DE\u8DEF\u9884\u5145\u548C\u6392\u6C14\u3002\u7531\u56E2\u961F\u5B8C\u6210\u7684\u68C0\u67E5\u5728\u6B64\u5408\u5E76\u3002"],purse:["\u63D2\u7BA1\u8377\u5305","\u4ECE\u5404\u5904\u7EBF\u5934\u8D77\uFF0C\u56F4\u7ED5\u8840\u7BA1\u63D2\u7BA1\u70B9\u753B\u5B8C\u6574\u4E00\u5708\u3002\u4E24\u624B\u53EF\u5206\u522B\u7ED5\u7EBF\uFF0C\u53CD\u5411\u79FB\u52A8\u4F1A\u9000\u5708\u3002"],arterial:["\u4E3B\u52A8\u8109\u63D2\u7BA1","\u5C06\u7EA2\u8272\u52A8\u8109\u7BA1\u5411\u5DE6\u4E0B\u9001\u5165\u5347\u4E3B\u52A8\u8109\u8377\u5305\u3002\u504F\u79BB\u5F00\u53E3\u4F1A\u9000\u56DE\uFF0C\u91CD\u65B0\u5BF9\u4F4D\u5373\u53EF\u3002"],venous:["\u9759\u8109\u5F15\u6D41\u63D2\u7BA1","\u5C06\u84DD\u8272\u5F15\u6D41\u7BA1\u4ECE\u5DE6\u4FA7\u9001\u5165\u5BF9\u5E94\u7684\u8377\u5305\u3002\u68C0\u67E5\u6BCF\u4E00\u8DEF\u7684\u8FDE\u63A5\u3002"],root:["\u6839\u90E8\u704C\u6CE8\u7BA1","\u628A\u7EC6\u7BA1\u5411\u5DE6\u9001\u81F3\u4E3B\u52A8\u8109\u6839\u90E8\uFF0C\u51C6\u5907\u4FDD\u62A4\u6027\u704C\u6CE8\u4E0E\u6392\u6C14\u3002"],pump:["\u5EFA\u7ACB\u4F53\u5916\u5FAA\u73AF","\u4E24\u4FA7\u63A8\u67C4\u5411\u4E0A\u8C03\u8282\u9759\u8109\u5F15\u6D41\u4E0E\u6CF5\u56DE\u8F93\u3002\u53EF\u4EA4\u66FF\u64CD\u4F5C\uFF0C\u89C2\u5BDF\u50A8\u8840\u91CF\uFF0C\u7B49\u6709\u6548\u8F6C\u6D41\u7A33\u5B9A\u518D\u677E\u624B\u3002"],clamp:["\u4E3B\u52A8\u8109\u963B\u65AD","\u5C06\u963B\u65AD\u94B3\u4ECE\u53F3\u5411\u5DE6\u63A8\u81F3\u5347\u4E3B\u52A8\u8109\u3002\u963B\u65AD\u540E\u4F53\u5FAA\u73AF\u4ECD\u7531\u6CF5\u7EF4\u6301\u3002"],arrest:["\u5FC3\u808C\u4FDD\u62A4","\u6309\u4F4F\u6839\u90E8\u704C\u6CE8\u53E3\uFF0C\u89C2\u5BDF\u5FC3\u640F\u9010\u6E10\u505C\u6B62\u3002\u4FDD\u6301\u81F3\u4FDD\u62A4\u5B8C\u6210\u540E\u677E\u5F00\u3002"],atriotomy:["\u5DE6\u623F\u5207\u5F00","\u6CBF\u5DE6\u623F\u6C9F\u5411\u4E0B\u5207\u5F00\uFF0C\u53E6\u4E00\u624B\u53EF\u8F7B\u63D0\u5207\u7F18\u3002"],air:["\u5145\u76C8\u4E0E\u6392\u6C14","\u5206\u522B\u4E0A\u63A8\u590D\u6E29\u3001\u901A\u6C14\u4E0E\u5145\u76C8\u63A7\u5236\uFF0C\u6309\u4F4F\u6839\u90E8\u6392\u6C14\u53E3\uFF0C\u5F85\u6C14\u6CE1\u6D88\u9000\u540E\u677E\u5F00\u3002"],unclamp:["\u89E3\u9664\u963B\u65AD","\u5411\u53F3\u9000\u51FA\u963B\u65AD\u94B3\uFF0C\u89C2\u5BDF\u518D\u704C\u6CE8\u3002\u6B64\u65F6\u4FDD\u7559\u4F53\u5916\u5FAA\u73AF\u652F\u6301\u3002"],recover:["\u590D\u8DF3\u4E0E\u6392\u6C14\u590D\u6838","\u6309\u4F4F\u6839\u90E8\u6392\u6C14\u53E3\uFF0C\u89C2\u5BDF\u5FC3\u640F\u6062\u590D\u3002\u6301\u7EED\u81F3\u4F59\u6C14\u6D88\u9000\u3001\u8282\u5F8B\u7A33\u5B9A\u540E\u677E\u5F00\u3002"],wean:["\u9010\u6B65\u8131\u79BB\u8F6C\u6D41","\u5411\u4E0B\u8C03\u4F4E\u5F15\u6D41\u4E0E\u6CF5\u56DE\u8F93\u3002\u89C2\u5BDF\u5FC3\u810F\u5145\u76C8\u548C\u81EA\u4E3B\u8F93\u51FA\uFF0C\u5FC5\u8981\u65F6\u56DE\u63A8\u589E\u52A0\u652F\u6301\uFF0C\u7A33\u5B9A\u540E\u677E\u5F00\u3002"],removeV:["\u64A4\u79BB\u9759\u8109\u7BA1","\u5C06\u9759\u8109\u7BA1\u5411\u5DE6\u64A4\u51FA\uFF0C\u89C2\u5BDF\u5404\u63D2\u7BA1\u53E3\u8377\u5305\u6536\u7D27\u3002"],reverse:["\u6297\u51DD\u9006\u8F6C\u6838\u5BF9","\u4E0B\u62C9\u56E2\u961F\u6838\u5BF9\u67C4\uFF0C\u786E\u8BA4\u6A21\u62DF\u9006\u8F6C\u4E0E\u6B62\u8840\u8BC4\u4F30\u3002"],removeA:["\u64A4\u79BB\u52A8\u8109\u7BA1","\u5411\u53F3\u4E0A\u64A4\u51FA\u52A8\u8109\u7BA1\u53CA\u6839\u90E8\u7EC6\u7BA1\u3002\u89C2\u5BDF\u63D2\u7BA1\u90E8\u4F4D\u7684\u6E17\u8840\u3002"],hemostasis:["\u590D\u67E5\u4E0E\u6B62\u8840","\u53F3\u94B3\u5BF9\u51FA\u8840\u70B9\u6301\u7EED\u538B\u8FEB\uFF0C\u5DE6\u624B\u5438\u9664\u4E0B\u65B9\u79EF\u8840\u3002\u53EF\u5206\u522B\u5904\u7406\uFF0C\u5C40\u90E8\u4ECD\u6709\u6E17\u8840\u65F6\u9700\u8981\u7EE7\u7EED\u538B\u8FEB\u3002"],drains:["\u653E\u7F6E\u5F15\u6D41","\u5C06\u4E0B\u65B9\u5F15\u6D41\u7BA1\u5411\u4E0A\u9001\u5165\u7EB5\u9694\uFF0C\u68C0\u67E5\u7BA1\u8DEF\u4E0E\u5FC3\u8868\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002"],wires:["\u80F8\u9AA8\u7A7F\u94A2\u4E1D","\u4ECE\u4E00\u4FA7\u7A7F\u5411\u5BF9\u4FA7\uFF0C\u4F9D\u6B21\u5E03\u7F6E\u5404\u7EC4\u94A2\u4E1D\u3002\u4E0A\u4E2D\u4E0B\u987A\u5E8F\u81EA\u9009\uFF0C\u5DE6\u53F3\u624B\u5747\u53EF\u7A7F\u5F15\u3002"],twist:["\u5BF9\u5408\u4E0E\u62E7\u7D27","\u5939\u4F4F\u7EBF\u5C3E\u7ED5\u5404\u81EA\u4E2D\u70B9\u4E00\u5708\u3002\u5206\u533A\u89C2\u5BDF\u9AA8\u7F18\u9760\u62E2\uFF0C\u53CD\u5411\u53EF\u4EE5\u56DE\u677E\u3002"],fascia:["\u5206\u5C42\u5BF9\u5408","\u5939\u4F4F\u4E24\u4FA7\u7B4B\u819C\u5411\u4E2D\u95F4\u62E2\u5408\uFF0C\u68C0\u67E5\u94A2\u4E1D\u4E0A\u65B9\u7684\u8F6F\u7EC4\u7EC7\u8986\u76D6\u3002"],dressing:["\u5207\u53E3\u590D\u6838","\u6CBF\u95ED\u5408\u7EBF\u4ECE\u4E0A\u5411\u4E0B\u68C0\u67E5\u8D34\u5408\u548C\u6E17\u8840\uFF0C\u5B8C\u6210\u8986\u76D6\u540E\u677E\u5F00\uFF0C\u8FDB\u5165\u590D\u76D8\u3002"]},Ep=["skin","divide","saw","spread","harvest","mobilize","sac","wires","twist","fascia","dermis","dressing"],Il=[1.6,.8,0,-.8,-1.6],Cu=n=>[["A","\u5347\u4E3B\u52A8\u8109",[-.36,2.04,.79],[1.42,2.22,1.44]],...n.cor?[["V","\u53F3\u623F\u4E8C\u7EA7\u7BA1",[-1.53,.8,1],[-2.66,.49,1.57]]]:[["S","\u4E0A\u8154\u9759\u8109",[-1.34,1.48,1],[-2.54,1.95,1.54]],["I","\u4E0B\u8154\u9759\u8109",[-1.52,-.32,.91],[-2.62,-.87,1.44]]],["R","\u6839\u90E8",[-.48,1.24,1.06],[1.34,1.5,1.29]]];function Cp(n){n.pump={traces:[],sample:0,return:0,drain:0,level:.55,output:1,flow:0,stable:0,air:0,rhythm:1,transit:0,graftTransit:0,low:0,loss:0,peak:0,seconds:0,blocked:0},n.wounds=[],n.contacts=[0,1].map(()=>({p:[0,0,0],d:[0,0,0],v:[0,0,0]}));let e={};for(let t of Object.keys(Hs))for(let i of ys(n,t))e[i.id]=0;Object.assign(n.state,e)}function ys(n,e=n.phase){let t=n.state,i=[];function s(l,c,f,u,d,h,m="grasp",x="slide",g={}){let p=t[l]||0,_=g.z||1.23,y=[f,u,_],b=[d,h,0],S=Be(y,p*d,p*h);if(x==="circle"){let M=t[l+"Turn"]||0;S=Be(y,d*Math.cos(M),d*Math.sin(M))}i.push({id:l,label:c,base:y,delta:b,value:p,point:S,tool:m,kind:x,tolerance:.37,...g})}let r=l=>{for(let c of[-1,1])l(c,c<0?"L":"R")},a=(l,c,f,u,d,h="scissors",m=0)=>s(l,c,f,u,m,d,h,"cut"),o=(l,c,f,u,d)=>s(l,c,f,u,0,0,d,"hold");switch(e){case"skin":a("skin","\u5207\u53E3\u4E0A\u7AEF",0,2.02,-4.04,"blade");break;case"divide":a("divide","\u7B4B\u819C",0,2.02,-4.04);break;case"saw":a("saw","\u80F8\u9AA8\u67C4",0,2.02,-4.04,"saw");break;case"spread":r((l,c)=>s("rack"+c,"\u6491\u5F00\u5668",l*.31,0,l*1.66,0));break;case"harvest":for(let l=0;l<3;l++)s("clip"+l,"\u4FA7\u652F "+(l+1),1.48,1.09-l*1.09,-.65,0,"clip","seat");break;case"mobilize":a("freeL","\u4E73\u5185\u52A8\u8109",.67,-1.75,3.53);break;case"divideLima":s("divideL","\u52A8\u8109\u8FDC\u7AEF",1.55,-1.08,-.5,-.87,"scissors","seat");break;case"sac":a("sac","\u5FC3\u5305",0,-1.87,3.76);break;case"atriotomy":a("atrialCut","\u5DE6\u623F\u6C9F",.96,1.35,-1.03,"scissors",.45);break;case"check":r((l,c)=>s("check"+c,l<0?"\u6297\u51DD\u6838\u5BF9":"\u9884\u5145\u6392\u6C14",l*2.27,.54,0,-1.12));break;case"pump":case"wean":r((l,c)=>s(e+c,l<0?"\u9759\u8109\u5F15\u6D41":"\u6CF5\u56DE\u8F93",l*2.36,e==="pump"?-.83:.83,0,e==="pump"?1.66:-1.66,"grasp","dial"));break;case"clamp":s("cross","\u963B\u65AD\u94B3",1.42,1.74,-1.85,0,"grasp","seat");break;case"unclamp":s("uncross","\u963B\u65AD\u94B3",-.43,1.74,1.85,0);break;case"arrest":o("protect","\u4FDD\u62A4\u704C\u6CE8",-.48,1.24,"catheter");break;case"air":s("warm","\u590D\u6E29\u4E0E\u901A\u6C14",-2.31,-.68,0,1.32),o("vent","\u6392\u6C14\u53E3",-.48,1.24,"suction");break;case"recover":o("verify","\u4F59\u6C14\u590D\u6838",-.48,1.24,"suction");break;case"reverse":s("neutral","\u9006\u8F6C\u6838\u5BF9",2.3,.5,0,-1.2);break;case"hemostasis":o("evac","\u79EF\u8840",.15,-1.59,"suction"),o("pack","\u63D2\u7BA1\u53E3",-.36,2.04,"grasp");break;case"drains":r((l,c)=>s("tube"+c,"\u5F15\u6D41\u7BA1",l*.67,-2.19,l*.44,1.15,"catheter","seat"));break;case"wires":Il.forEach((l,c)=>s("wire"+c,"\u94A2\u4E1D "+(c+1),-.89,l,1.78,0,"needle","seat"));break;case"twist":Il.forEach((l,c)=>s("twist"+c,"\u7EBF\u5C3E "+(c+1),0,l,.31,0,"grasp","circle"));break;case"fascia":r((l,c)=>s("fascia"+c,"\u7B4B\u819C",l*.87,0,-l*.81,0));break;case"dressing":a("dress","\u68C0\u67E5\u5207\u53E3",0,1.78,-3.56,"probe");break;default:for(let[l,c,f,u]of Cu(n)){e==="purse"&&l!=="R"&&s("purse"+l,c,f[0],f[1],.32,0,"needle","circle");let d=!["R","A"].includes(l),h=e===(d?"removeV":"removeA");if(!h&&e!==(d?"venous":l==="R"?"root":"arterial"))continue;let[m,x]=h?[f,u]:[u,f];s((h?"out":"in")+l,c,m[0],m[1],x[0]-m[0],x[1]-m[1],h?"grasp":"catheter","seat")}}return i}var si=n=>n.value>=(n.kind==="circle"?.948:n.kind==="hold"||n.kind==="dial"?.97:.88);function Ru(n){let e=ys(n),t=e[0];return n.phase==="hemostasis"?["suction","grasp"]:n.phase==="air"?["grasp","suction"]:t.kind==="cut"||n.phase==="mobilize"||n.phase==="harvest"?["grasp",t.tool]:[t.tool,t.tool]}function Dl(n){return ys(n).every(si)?["pump","wean"].includes(n.phase)?n.pump.stable>.35:n.phase==="hemostasis"?n.pool<.07&&n.spill<.04:n.phase==="recover"?n.pump.rhythm>.94&&n.pump.air<.03:!0:!1}function Rp(n,e,t,i,s,r){let a=ys(n).filter(l=>l.tool===i&&!n.hand.some(c=>c?.grip?.id===l.id)).sort((l,c)=>gt(l.point,t)-gt(c.point,t)).find(l=>gt(l.point,t)<l.tolerance),o={p:t.slice(),start:t.slice(),depth:r,roll:s,initialRoll:s};if(a){n.hand[e]={...o,kind:"device",grip:a,angle:Math.atan2(t[1]-a.base[1],t[0]-a.base[0])};return}if(i==="grasp"&&Math.abs(t[0])<2.45&&Math.abs(t[1])<2.39)return Pu(n,e,o);n.warn("\u672A\u5939\u4F4F\u76EE\u6807\u3002F \u53EF\u5B9A\u4F4D\u5F53\u524D\u5668\u68B0\uFF0C\u5939\u6301\u540E\u62D6\u52A8\u3002")}function Pu(n,e,t){n.hand[e]={...t,kind:"brace"},n.contacts[e].p=t.p.slice(),n.contacts[e].d.fill(0),n.contacts[e].v.fill(0)}function xo(n,e,t){e.torn||(e.torn=!0,n.risks++,n.wounds.push({p:t.slice(),size:.44,age:0}),n.pool=Y(n.pool+.063),n.warn("\u5C40\u90E8\u53D7\u529B\u8FC7\u5927 \xB7 \u5207\u7F18\u6E17\u8840\u589E\u52A0"))}function Pp(n,e,t,i){let s=e.grip,r=n.state,a=s.id;if(s.kind==="hold")return;let[o,l]=s.delta,c=t[0]-e.start[0],f=t[1]-e.start[1];if(s.kind==="circle"){let h=Math.atan2(t[1]-s.base[1],t[0]-s.base[0]),m=gt(t,s.base),x=Math.atan2(Math.sin(h-e.angle),Math.cos(h-e.angle));if(e.angle=h,m<.12||m>.61||Math.abs(x)>1.2)return;r[a+"Turn"]=Y((r[a+"Turn"]||0)+x,-Qe,Qe),r[a]=Math.abs(r[a+"Turn"])/Qe;return}let u=s.value+(c*o+f*l)/(o*o+l*l),d=Math.abs(c*l-f*o)/Math.hypot(o,l);if(s.kind==="cut"){if((d>.33||i<-.36)&&a!=="dress"&&xo(n,e,t),d>.36)return;r[a]=Math.max(r[a],Y(u))}else s.kind==="seat"?(e.skew=d,(d>.38||i<-.45)&&xo(n,e,t),r[a]=Y(u)):(n.phase==="spread"&&(u>1.19||i<-.4)&&xo(n,e,t),r[a]=Y(u))}function Iu(n,e){let t=e.grip,i=n.state;if(t?.kind==="seat"&&e.skew>.26)return i[t.id]*=.55,n.warn("\u5668\u68B0\u504F\u79BB\u5BF9\u5408\u5904\uFF0C\u91CD\u65B0\u8C03\u6574\u65B9\u5411");if(!n.hand.some(Boolean)){if(!Dl(n)){n.phase==="hemostasis"&&n.pool>=.07&&(i.evac=Math.min(.88,i.evac)),["pump","wean"].includes(n.phase)&&ys(n).every(si)&&n.warn("\u63A7\u5236\u67C4\u5DF2\u5C31\u4F4D\uFF0C\u6B63\u5728\u7B49\u5F85\u5FAA\u73AF\u6062\u590D\u5E73\u8861");return}for(let s of ys(n))i[s.id]=1;n.phase==="dressing"?(n.event("\u9010\u5C42\u5173\u95ED\u5B8C\u6210 \xB7 \u590D\u76D8"),n.final=!0):n.advance()}}function Ip(n,e){let t=n.state,i=n.pump,s=n.phase,r=(h,m,x)=>h+(m-h)*(1-Math.exp(-e*x));for(let h=0;h<2;h++){let m=n.hand[h],x=n.contacts[h],g=m?.grip;m?.kind==="brace"&&gt(m.start,m.p)>.84&&xo(n,m,m.start);for(let p=0;p<3;p++){let _=m?.kind==="brace"?Y(m.p[p]-m.start[p]+(p===2?.16:0),-.54,.54):0;for(let y=0;y<4;y++)x.v[p]+=e*.25*(171*(_-x.d[p])-22*x.v[p]),x.d[p]+=e*.25*x.v[p]}if(!(g?.kind!=="hold"||gt(g.point,m.p)>.48)&&!(g.id==="vent"&&t.warm<.45)){if(g.id==="pack"&&m.depth<-.54){xo(n,m,m.p);continue}g.id==="evac"?(n.pool=Y(n.pool-.82*e),t.evac=Y(t.evac+e*1.12)):t[g.id]=Y(t[g.id]+e*(g.id==="protect"?.49:g.id==="verify"?.54:.72))}}let a=t.inA>.92&&(n.cor?t.inV>.92:Math.min(t.inI,t.inS)>.92)&&t.outA<.1&&!t.outI&&!t.outV&&!t.outS,o=a?t.pumpL*(1-t.weanL):0,l=a?t.pumpR*(1-t.weanR):0;i.drain=r(i.drain,o,5),i.return=r(i.return,l,5);let c=i.drain-i.return;i.level=Y(i.level+e*(.38*c+(.55-i.level)*.45)),i.flow=i.return*Y(i.level*5)*(.17+.83*i.drain),i.transit+=e*i.flow,i.flow>.05&&(i.seconds+=e),i.cross=Y(t.cross-t.uncross),i.cross>.8&&(i.blocked+=e),i.air=s==="air"||s==="unclamp"||s==="recover"?Y((1-t.vent)*.81+.19*(1-t.verify)):0,i.rhythm=r(i.rhythm,1-t.protect*(1-t.uncross),t.uncross>.2?1.65:5),i.output=Y(i.rhythm*(1-i.cross)*(1-i.drain)),n.cor&&(i.graftTransit+=e*n.head*(1-n.residual)*(.15+.79*(1-n.beat))),i.delivery=Y(i.output+i.flow),i.peak=Math.max(i.peak,Math.abs(c)),i.delivery<.5?(i.low+=e,i.deficit=(i.deficit||0)+e,!i.alarm&&i.deficit>.7&&(i.alarm=!0,n.event("\u5FAA\u73AF\u652F\u6301\u504F\u4F4E \xB7 \u8C03\u8282\u5F15\u6D41\u4E0E\u56DE\u8F93\u5E73\u8861",!0))):(i.alarm&&n.event("\u5FAA\u73AF\u652F\u6301\u6062\u590D"),i.alarm=!1,i.deficit=0);let f=s==="pump"?i.flow>.89:s==="wean"?i.output>.88&&i.flow<.07:!1;if(i.stable=f&&i.level>.2&&i.level<.9?i.stable+e:0,(s==="wean"||s==="pump")&&!n.hand.some(Boolean)&&Dl(n)&&Iu(n,{}),!n.overview&&!n.skinSeam)return;for(let h of n.wounds)h.age+=e;let u=n.wounds.reduce((h,m)=>h+m.size*Math.exp(-m.age*.38),0),d=["skin","divide","saw","sac","atriotomy"].includes(s)&&n.hand.some(h=>h?.grip?.kind==="cut");n.spill=(u+(d?.077:0)+t.outA*.31*(1-t.pack))*(.46+.69*n.beat+.15*i.flow),!n.skinSeam&&(i.loss+=e*n.spill,n.pool=Y(n.pool+e*(n.spill*.22-n.pool*(t.tubeL>.7?.49:.021))))}function Lu(n){let e=n.state,t=n.pump,i=n.phase;if(i==="pump"||i==="wean"){if(ys(n).every(si))return t.stable>.35?"\u5FAA\u73AF\u5DF2\u7A33\u5B9A\uFF0C\u677E\u5F00\u63A7\u5236\u67C4\u7EE7\u7EED\u3002":"\u63A7\u5236\u67C4\u5DF2\u5230\u4F4D\u3002\u7B49\u50A8\u8840\u91CF\u4E0E\u5FAA\u73AF\u6062\u590D\u5E73\u8861\u3002";if(t.level<.2)return"\u50A8\u8840\u91CF\u8FC7\u4F4E\u3002\u56DE\u8F93\u5FEB\u4E8E\u5F15\u6D41\uFF0C\u8C03\u9AD8\u5DE6\u67C4\u6216\u56DE\u8C03\u53F3\u67C4\uFF0C\u518D\u89C2\u5BDF\u50A8\u8840\u91CF\u3002";if(t.level>.88)return"\u50A8\u8840\u91CF\u8FC7\u9AD8\u3002\u8C03\u4F4E\u5F15\u6D41\u6216\u589E\u52A0\u56DE\u8F93\uFF0C\u5F85\u4E24\u8DEF\u5E73\u8861\u518D\u7EE7\u7EED\u3002"}return i==="purse"&&n.cor?"\u5939\u4F4F\u7EBF\u5934\uFF0C\u5206\u522B\u7ED5\u5347\u4E3B\u52A8\u8109\u4E0E\u53F3\u623F\u63D2\u7BA1\u70B9\u5404\u4E00\u5708\u3002\u53EF\u53CC\u624B\u540C\u65F6\u64CD\u4F5C\u3002":i==="hemostasis"&&n.pool<.07&&e.pack<.95?"\u79EF\u6DB2\u5DF2\u7ECF\u5438\u9664\u3002\u4ECD\u9700\u538B\u8FEB\u63D2\u7BA1\u53E3\uFF0C\u677E\u5F00\u540E\u89C2\u5BDF\u662F\u5426\u518D\u6B21\u6E17\u8840\u3002":i==="venous"&&n.cor?"\u4ECE\u5DE6\u4FA7\u5C06\u84DD\u7BA1\u9001\u5165\u53F3\u623F\u8377\u5305\u3002\u6B64\u4F8B\u91C7\u7528\u5355\u6839\u4E8C\u7EA7\u9759\u8109\u5F15\u6D41\u7BA1\u3002":i==="hemostasis"&&e.pack>.94?"\u63D2\u7BA1\u53E3\u5DF2\u538B\u8FEB\u3002\u6309 F \u5B9A\u4F4D\u5438\u5F15\u5668\uFF0C\u5BF9\u51C6\u5FC3\u5C16\u4E0B\u65B9\u79EF\u8840\u6301\u7EED\u5438\u5F15\u540E\u677E\u5F00\u3002":i==="air"&&e.warm>.45?"\u6839\u90E8\u6392\u6C14\u53E3\u6301\u7EED\u5438\u5F15\u81F3\u6C14\u6CE1\u6D88\u9000\u3002\u6309 F \u5B9A\u4F4D\u5438\u5F15\u5668\u3002":Hs[i][1]}var{sin:ga,cos:Lp,exp:Dp,PI:Du}=Math,Fl=class extends _s{constructor(){super({id:"mitral",shape:"incision",count:4,frail:1.02})}point(e,t=0){let{u:i,l:s}=e,r=s?1:-1,a=this.at(e),o=Dp(-3*t),l=ga(i*Du),c=.017+(.115+.229*l)*(1-a.seal)*Math.min(1,17*i,17*(1-i)),f=(i-.5)*2.89,u=.19*f+.052*ga(6*i)+r*(c+t),d=.88+.089*l+.048*ga(16*i)-.08*a.stress*o+.028*o*Lp(i*49)+.049*this.beat;return Gs([f,u,d],this.displacement(e),o)}},Ul=class extends _s{constructor(){super({id:"skin",shape:"skin",count:5,frail:1.05})}point(e,t=0){let{u:i,l:s}=e,r=this.at(e),a=Dp(-t*2.8),o=s?1:-1,l=.045+(.17+.094*ga(i*Du))*(1-r.seal);return Gs([o*(l+t)+.023*ga(12*i),1.76-3.52*i,.93+.055*ga(i*Du)-.052*r.stress*a+.017*Lp(39*i)*a],this.displacement(e),a)}};var{sin:Fp,cos:Up,exp:Fu}=Math,lt=n=>(n=Y(n),n*n*(3-2*n));function bs(n){return n-=Math.floor(n),lt(n/.18)*(1-lt((n-.26)/.245))+.052*lt((n-.77)/.13)*(1-lt((n-.9)/.1))}function kl(n,e,t,i,s=e){let[r,a,o]=n,l=r-t[0],c=a-t[1],f=Y(.48-a*.24),u=Y((2.68-a)*.61),d=i*Fu(-1.62*(l*l+c*c)),h=u*(1-.959*d),m=h*(s+(e-s)*f),x=(.205*f-.084)*h*s,g=r-.14+.34*a,p=o+.14,_=1-.089*m,y=i*Fu(-47*(Math.abs(l)-.46)**2-6*c*c);return[r+_*(g*Up(x)+p*Fp(x))-g+m*.047,a+m*(.115-.079*a-.025*g)+.034*h*(s-e),o+_*(p*Up(x)-g*Fp(x))-p+m*(.228-.038*a)-.074*y]}var kp=`
uniform float pulse,late,stability;
uniform vec2 anchor;
uniform float unload;
uniform vec3 contactA,contactB,tugA,tugB;
vec3 contract(vec3 p){
  vec2 d=p.xy-anchor;
  float apex=clamp(.48-p.y*.24,0.,1.);
  float k=clamp((2.68-p.y)*.61,0.,1.)*(1.-.959*stability*exp(-1.62*dot(d,d)));
  float s=k*mix(late,pulse,apex), angle=(.205*apex-.084)*k*late;
  vec2 q=vec2(p.x-.14+.34*p.y,p.z+.14);
  float dx=abs(d.x)-.46;
  float pad=stability*exp(-47.*dx*dx-6.*d.y*d.y);
  vec2 offset=(1.-.089*s)*mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q-q;
  vec2 da=p.xy-contactA.xy,db=p.xy-contactB.xy;
  vec3 drag=exp(-4.2*dot(da,da))*tugA+exp(-4.2*dot(db,db))*tugB;
  vec3 empty=.104*unload*clamp((1.93-p.y)*.71,0.,1.)*vec3(q.x,.78*p.y,p.z+.56);
  return p+drag-empty+vec3(offset.x+s*.047,s*(.115-.079*p.y-.025*q.x)+.034*k*(late-pulse),offset.y+s*(.228-.038*p.y)-.074*pad);
}`,Np=`
  vec3 n=normalize(norm)*mat3(viewMatrix);
  vec3 a=normalize(cross(n,abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0)));
  vec3 b=cross(n,a), warped=contract(pos);
  norm=mat3(viewMatrix)*normalize(cross(contract(pos+a*.007)-warped,contract(pos+b*.007)-warped));
  pos=warped;
`;function Op(n){if(n.stopped)return 0;let e=(t,i)=>Fu(-(((n.cycle-t)/i)**2));return n.id==="coronary"||n.id==="pci"?(.15+.71*e(.535,.154)+.22*(1-n.beat))*(n.id==="pci"?n.lumen:.4+.6*n.graft):n.id==="aortic"?(.41+.59*n.progress("fasten"))*n.beat-.54*n.residual("cuff")*(1-n.beat):n.id==="pvi"?.15+.8*e(.59,.2):n.id==="mitral"?n.opening*(.08+.94*e(.54,.116)+.41*e(.888,.068))-.65*(1-n.correction)*n.beat*(1-n.opening):(.29+.36*e(.36,.2)+.19*e(.81,.12))*(1-lt(n.progress("unroll"))+.38*n.residual("gap"))}var{atan2:Bp,hypot:bx,cos:Mx,sin:Uu,abs:Mr,exp:vo}=Math,Sx=["\u81EA\u7531\u9009\u70B9","\u5F27\u9488\u7A7F\u884C","\u5F15\u7EBF\u51FA\u9488","\u53CC\u624B\u7ED5\u7EBF","\u7275\u62C9\u6536\u7ED3","\u8D1F\u8377\u590D\u67E5"],wx=["\u9009\u62E9\u843D\u9488\u4F4D\u7F6E","\u5E26\u52A8\u5F27\u9488\u8DE8\u8FC7\u8FB9\u7F18","\u62BD\u51FA\u957F\u7EBF","\u7ED5\u8FC7\u5DE6\u94B3","\u4E24\u7AEF\u62C9\u5F00\u540E\u677E\u624B","\u67E5\u770B\u8584\u5F31\u533A"];var xa=class extends zs{constructor(e){super(),this.free=!0,this.spec=e,this.id=e.id,this.topic={name:e.name,phases:Sx,rest:[[-1.49,-.24,1.18],[1.52,-.24,1.14]],left:"grasp",right:"needle"},this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(){if(super.reset(),!!this.spec&&(this.m=new _s(this.spec),this.stage=0,this.cycle=.43,this.beat=0,this.force=0,this.hand=[null,null],this.travel=[0,0],this.punctures=[],this.ties=[],this.working=null,this.pool=0,this.collect=[.42,-1.13,.87],this.clock=0,this.spill=0,this.drain=0,this.test=0,this.cut=0,this.alert="",this.final=!1,this.demoIndex=0,this.automation=null,this.riskClock=0,this.held=!1,this.traction=!1,this.lastTool="needle",this.focus=null,this.guide=!0,this.tracers=!1,this.spec.revision)){for(let e of[.07,.213,.355,.64,.783])this.ties.push(this.tie(at(e),at(e,1),.66,!0));this.m.setTies(this.ties,!0),this.wound(at(.49,1),.93),this.wound(at(.927,0),.64)}}get done(){return!!this.final}get canSupport(){return!1}get paired(){return!this.assisted&&this.stage>=3&&this.stage<5}get step(){return{kind:"free",phase:this.stage,side:1,tool:"needle",path:[this.target],title:wx[this.stage],hint:this.spec.note}}get target(){return[0,0,this.stage===3||this.stage===4?1.16:.86]}get stopped(){return this.id==="mitral"&&this.stage!==5}get leftTail(){let e=this.m.point(this.working.a);return Be(e,-.245,-.046,.25)}get pivot(){return this.hand[0]?.kind==="tail"?this.hand[0].p:this.leftTail}get residual(){return Y(1-this.m.seal)}get manual(){return this.ties.filter(e=>!e.pre&&!e.demo)}get poolPoint(){return this.collect.slice()}get strandEnd(){return this.working?.end}get report(){let e=this.ties.filter(i=>!i.pre),t=e.length?e.reduce((i,s)=>i+s.quality,0)/e.length:0;return{count:e.length,quality:t,damage:this.risks,residual:this.residual,flow:this.spill}}stepTime(e){this.clock+=e,this.stopped||(this.cycle=(this.cycle+e*this.bpm*this.speed/60)%1);let t=this.m;t.late=this.stopped?0:bs(this.cycle-.065),this.beat=t.beat=this.stopped?0:bs(this.cycle),t.open+=((this.stopped?.19:1-lt(t.beat*1.5))-t.open)*(1-vo(-e*20)),t.pressure+=((this.stage===5?1:0)-t.pressure)*(1-vo(-e*5)),this.stage===5&&(this.test+=e)}event(e,t=!1){this.events.push({title:e,error:t,demo:this.playing,time:this.elapsed}),t&&this.errors++}warn(e){return this.alert=e,this.event(e,!0),e}wound(e,t){if(this.punctures.length===0&&this.pool<.012){let s=this.m.point(e);this.collect=[Y(s[0]+.18,-.98,.98),Y(s[1]-.68,-1.48,-.67),Y(s[2]+.014,.78,1.02)]}let i=this.punctures.find(s=>s.a.z===e.z&&s.a.l===e.l&&Mr(this.m.diff(s.a.u,e.u))<.05);i?(i.size=Y(i.size+t),i.age=0,i.control=0):this.punctures.push({a:e,size:Y(t),age:0,rate:0,control:0})}tear(e,t){return this.wound(e,.75*this.spec.frail),this.risks++,this.pool=Y(this.pool+.056),this.riskClock=this.clock+.78,this.warn(t+" \xB7 \u7EC4\u7EC7\u6E17\u8840\uFF0C\u53EF\u538B\u8FEB\u6216\u5438\u5F15")}tie(e,t,i,s=!1){let r=Mr(this.m.diff(e.u,t.u))*this.m.spec.count/this.m.zones,a=Y(1-1.65*Mr(i-.65)-.68*Math.max(0,r-.12));return{a:e,b:t,u:this.m.norm(e.u+this.m.diff(t.u,e.u)/2),load:i,quality:a,pre:s,demo:!!this.playing}}down(e,t,i,s=0,r=0){if(this.done||this.hand[e])return;this.started=!0,this.alert="",this.stage===5&&this.examine(!1);let a={p:t.slice(),start:t.slice(),roll:s,initialRoll:s,depth:r};if(i==="suction"){a.kind="drain",this.hand[e]=a;return}if(!e){if(this.working&&this.stage>=3&&gt(t,this.leftTail)<.48)a.kind="tail";else{let o=this.m.hit(t);if(o.d>.32)return this.warn("\u5DE6\u94B3\u672A\u5939\u5230\u7EC4\u7EC7\uFF0C\u53EF\u6CBF\u8FB9\u7F18\u91CD\u65B0\u5939\u6301");a.kind="support",a.a=o.a,this.traction=!0}this.hand[0]=a;return}if(i!=="needle")return this.warn("\u53F3\u624B\u6362\u56DE\u6301\u9488\u94B3\u540E\u53EF\u7EE7\u7EED\u7F1D\u5408");if(this.stage===0){let{a:o,d:l}=this.m.hit(t);if(l>.24)return this.warn("\u9488\u5C16\u672A\u63A5\u89E6\u53EF\u7F1D\u7EC4\u7EC7\uFF0C\u6CBF\u4EFB\u4E00\u7EC4\u7EC7\u8FB9\u7F18\u843D\u9488");if(r<-.33)return this.tear(o,"\u8FDB\u9488\u8FC7\u6DF1");this.working={a:o,b:null,end:t.slice(),angle:0,take:0,span:0,pass:0,depth:r,twist:s},this.wound(o,.117),this.ties.some(c=>c.a.z===o.z&&Mr(this.m.diff(c.u,o.u))<.04)&&this.tear(o,"\u91CD\u590D\u7A7F\u523A"),this.stage=1}else if(this.stage===1){if(gt(t,this.strandEnd)>.51)return this.warn("\u8BF7\u5728\u4E0A\u4E00\u6B21\u8FDB\u9488\u5904\u91CD\u65B0\u5939\u9488\uFF0C\u6216\u7528\u9000\u9488\u64A4\u56DE")}else if(this.stage>=2){if(this.paired&&this.hand[0]?.kind!=="tail")return this.warn("\u5148\u7528\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53EF\u6309 F \u5C06\u4E24\u94B3\u79FB\u81F3\u5404\u81EA\u7EBF\u7AEF");if(gt(t,this.strandEnd)>.58)return this.warn("\u6301\u9488\u94B3\u672A\u5939\u4F4F\u7EBF\uFF0C\u79FB\u5230\u7EBF\u7AEF\u6216\u6309 F \u91CD\u65B0\u5939\u53D6")}a.kind="needle",this.hand[1]=a,this.held=!0,this.working.lastAngle=null,this.motion(e,t,s,r)}motion(e,t,i=0,s=0){let r=this.hand[e];if(!r)return;r.p=t.slice(),r.roll=i,r.depth=s;let a=this.working,o=this.m;if(!(!a||r.kind!=="needle"))if(this.stage===1){let l=a.a,c=o.point(l),f=o.point({...l,l:1-l.l}),u=Pi(f,c),d=Math.max(.089,gt(c,f)),h=((t[0]-c[0])*u[0]+(t[1]-c[1])*u[1])/d,m=o.hit(t,(g,p)=>g!==l.l&&p===l.z),x=Mr(o.diff(m.a.u,l.u))*this.spec.count/o.zones;a.depth=s,a.twist=i,a.pass=Y(h/d),h>d*.46&&m.d<.172&&x<.94?(a.b=m.a,a.pass=Math.max(.63,a.pass)):(h<d*.28||x>1.1)&&(a.b=null),a.end=t.slice()}else if(this.stage===2){let l=gt(o.point(a.b),t)+.46*Math.max(0,s);a.take=Y(l/.77),a.end=t.slice()}else if(this.stage===3){if(this.paired&&this.hand[0]?.kind!=="tail"){a.lastAngle=null;return}let l=this.pivot,c=gt(t,l),f=Bp(t[1]-l[1],t[0]-l[0]);if(c<.127||c>1.45){a.lastAngle=null;return}if(a.lastAngle!==null){let u=f-a.lastAngle,d=Bp(Uu(u),Mx(u));Mr(d)<1.18&&(a.angle+=d)}a.lastAngle=f,a.end=t.slice(),Mr(a.angle)>Qe-.34&&(a.angle=Math.sign(a.angle)*Qe,this.stage=4,a.span=gt(t,l),a.origin=l.slice(),this.event("\u5B8C\u6210\u7ED5\u7EBF \xB7 "+(a.angle>0?"\u9006\u65F6\u9488":"\u987A\u65F6\u9488")))}else this.stage===4&&(a.end=t.slice())}release(e,t=!0){let i=this.hand[e],s=this.working;if(i){if(this.stage===4&&t&&this.hand[1]?.kind==="needle"&&(this.assisted||this.hand[0]?.kind==="tail")&&(i.kind==="needle"||i.kind==="tail")){if(this.force>=.33&&this.force<=1.02){let r=this.tie(s.a,s.b,this.force);this.ties.push(r),this.m.setTies(this.ties),this.event("\u7EBF\u7ED3 "+this.ties.length+" \xB7 \u5F20\u529B "+Math.round(r.load*100)+"% \xB7 "+(r.quality>.68?"\u8D34\u5408":"\u5C40\u90E8\u504F\u677E\u6216\u504F\u7D27")),this.playing&&this.demoSteps++,this.clearStitch();return}if(this.force>1.02){this.tear(s.b,"\u5BF9\u62C9\u8FC7\u5EA6"),this.clearStitch();return}e===1&&this.warn("\u7EBF\u5708\u672A\u6536\u7D27\uFF0C\u91CD\u65B0\u5939\u4F4F\u4E24\u7AEF\u7EE7\u7EED\u5BF9\u62C9")}if(this.hand[e]=null,!e){this.traction=!1;return}if(this.held=!1,!(i.kind!=="needle"||!s)&&t){if(this.stage===1){if(s.depth<-.32){this.tear(s.a,"\u9488\u5C16\u538B\u5165\u8FC7\u6DF1"),this.clearStitch();return}if(!s.b||s.pass<.5){this.warn("\u672A\u7A7F\u8FC7\u53E6\u4E00\u4FA7\uFF0C\u9488\u5DF2\u9000\u51FA\u3002\u6CBF\u4EFB\u610F\u4F4D\u7F6E\u91CD\u65B0\u843D\u9488"),this.clearStitch();return}this.wound(s.b,.093),this.stage=2,s.end=Be(this.m.point(s.b),0,0,.12),this.event("\u9009\u70B9\u7A7F\u884C \xB7 "+Math.round(s.a.u*100)+"% \u2192 "+Math.round(s.b.u*100)+"%")}else if(this.stage===2){if(s.take<.85){this.warn("\u7EBF\u4ECD\u6709\u4F59\u91CF\uFF0C\u7EE7\u7EED\u628A\u53F3\u94B3\u5411\u5916\u62C9\u5F00");return}this.stage=3,s.take=1,this.event("\u62BD\u51FA\u9488\u7EBF"),this.hand[0]=null,this.traction=!1}}}}clearStitch(){this.stage=0,this.working=null,this.hand=[null,null],this.held=!1,this.traction=!1,this.force=0}undo(){if(this.stage===5&&this.examine(!1),this.working){this.event("\u9000\u51FA\u5F53\u524D\u9488"),this.clearStitch();return}let e=this.ties.at(-1);if(!e||e.pre)return"\u6682\u65E0\u53EF\u62C6\u9664\u7684\u81EA\u9009\u9488\u811A";this.wound(e.a,.23),this.wound(e.b,.18),this.ties.pop(),this.m.setTies(this.ties),this.event("\u62C6\u9664\u4E0A\u4E00\u9488\uFF0C\u4FDD\u7559\u9488\u5B54")}examine(e=!0){if(this.working)return"\u8BF7\u5148\u5B8C\u6210\u6216\u64A4\u51FA\u5F53\u524D\u9488";this.hand=[null,null],this.traction=!1,this.stage=e?5:0,this.test=0,e&&this.event("\u8D1F\u8377\u590D\u67E5 \xB7 \u6B8B\u4F59\u4FE1\u53F7 "+Math.round(100*this.residual)+"%")}simulate(e){let t=this.m,i=this.working,s=this.hand[this.support??0],r=this.hand[this.driver??1];if(s?.kind==="support"){let o=Pi(s.p,s.start);if(o[2]+=.065*Uu(s.roll-s.initialRoll)-.042,bx(...o)>.87/Math.sqrt(this.spec.frail))this.tear(s.a,"\u7275\u62C9\u8FC7\u5EA6"),this.hand[this.support??0]=null,this.traction=!1;else{let l=Y(-s.depth*1.8+.17);o[2]-=.11*l,t.load(s.a,o.map(c=>c*.8),4.3),t.load({...s.a,l:1-s.a.l},o.map(c=>c*.26),3.5)}}let a=0;if(i&&r?.kind==="needle"){let o=t.point(i.a);if(this.stage===1)t.load(i.a,[0,0,-.153*Uu(Math.PI*i.pass)-.057+.078*i.depth],3.6),i.b&&t.load(i.b,[0,0,.14*i.pass],2.7);else{let l=t.point(i.b),c=Pi(i.end,l);if(this.stage===2)a=.59*i.take,gt(l,i.end)>1.65&&this.clock>this.riskClock&&(this.tear(i.b,"\u957F\u7EBF\u7275\u62C9\u8FC7\u5EA6"),this.clearStitch(),a=0);else if(this.stage===4&&(this.assisted||s?.kind==="tail")){let u=ut(i.end,this.pivot),d=gt(this.pivot,i.origin);a=Y((u-.48)/1.03,0,1.4),this.assisted||(a=Math.min(a,.23+d*2.1)),this.force>1.105&&(this.tear(i.b,"\u7EBF\u7ED3\u52D2\u5165\u7EC4\u7EC7"),this.clearStitch(),a=0)}let f=Pi(l,o);t.load(i.a,Gs(f.map(u=>u*.29*a),[0,0,.072*a]),3.4),t.load(i.b,Gs(f.map(u=>-u*.32*a),[c[0]*.09*a,c[1]*.09*a,.13*a]),3.1)}}this.force+=(a-this.force)*(1-vo(-e*14)),t.integrate(e),this.fluids(e)}fluids(e){let t=this.m;this.drain=0;let i=this.hand.filter(f=>f?.kind==="drain");i.some(f=>gt(f.p,this.poolPoint)<.74)&&(this.drain=1);let s=0,r=0,a=0,o=0,l=this.hand[0],c=this.id==="coronary"?.54+.46*this.beat:.41+.29*this.beat;for(let f of this.punctures){f.age+=e;let u=t.point(f.a),d=t.at(f.a).seal,h=l?.kind==="support"&&gt(u,l.p)<.29;h&&(f.control=Y(f.control+e*(.23+Y(-l.depth))));let m=f.size<.32?vo(-.37*f.age):1;f.rate=f.size*c*m*(1-.97*d)*(1-.93*f.control)*(h?.07:1),s+=f.rate,r+=u[0]*f.rate,a+=u[1]*f.rate,o+=u[2]*f.rate,i.some(x=>gt(x.p,u)<.36)&&(this.drain=1)}if(this.punctures=this.punctures.filter(f=>f.size>.31||f.age<18),this.spill=s,s>.001){let f=[Y(r/s+.18,-.98,.98),Y(a/s-.68,-1.48,-.67),Y(o/s+.037,.8,.98)];this.collect=ke(this.collect,f,1-vo(-e*Y(s*2,.12,1.14)))}this.pool=Y(this.pool+e*(s*.176-this.drain*.73-.017*this.pool))}};var va=(n,e,t,i,s,r,a,o,l,c={})=>({key:n,id:"coronary",name:e,note:t,angle:i,width:s,length:r,motion:a,frail:o,count:l,shape:"mouth",...c}),_a=(n,e,t,i,s,r,a,o,l={})=>({key:n,id:"mitral",name:e,note:t,shape:i,center:s,span:r,frail:a,count:o,...l}),Sr=[va("lad","\u4E73\u5185\u52A8\u8109 \u2192 \u524D\u964D\u652F","\u5C40\u90E8\u7A33\u5B9A\u4E0B\u7684\u7AEF\u4FA7\u543B\u5408\u3002\u89C2\u5BDF\u7EBF\u5708\u5982\u4F55\u5E26\u52A8\u4E24\u5708\u8840\u7BA1\u58C1\u3002",-.35,.61,1.08,.42,.76,6),va("diagonal","\u5BF9\u89D2\u652F \xB7 \u7EC6\u5C0F\u9776\u7BA1","\u5206\u652F\u9760\u8FD1\u5F00\u53E3\uFF0C\u7BA1\u5F84\u8F83\u5C0F\u3002\u504F\u659C\u7684\u9488\u811A\u5BB9\u6613\u5E26\u8D77\u8584\u58C1\u3002",.71,.43,.91,.63,1.23,6,{branch:!0}),va("om","\u9759\u8109\u6865 \u2192 \u949D\u7F18\u652F","\u8F83\u5BBD\u7684\u9759\u8109\u6865\u4E0E\u4FA7\u58C1\u9776\u7BA1\u53E3\u5F84\u4E0D\u5339\u914D\uFF0C\u5C40\u90E8\u5BB9\u6613\u8D77\u8936\u3002",-1.06,.76,1.17,.54,.88,8,{vein:!0,branch:!0}),va("pda","\u6861\u52A8\u8109 \u2192 \u540E\u964D\u652F","\u6DF1\u90E8\u659C\u89C6\uFF0C\u8FDC\u4FA7\u7EC4\u7EC7\u968F\u5FC3\u640F\u8D77\u4F0F\uFF0C\u652F\u6491\u5BF9\u843D\u70B9\u5F71\u54CD\u66F4\u5927\u3002",.26,.53,1.21,.93,1,7,{slope:.21}),va("sequential","\u5E8F\u8D2F\u6865 \xB7 \u4FA7\u4FA7\u543B\u5408","\u83F1\u5F62\u5F00\u53E3\uFF0C\u4E24\u4FA7\u5F2F\u6298\u5904\u7684\u9488\u8DDD\u4F1A\u6539\u53D8\u5269\u4F59\u7F1D\u9699\u3002",1.28,.71,1.09,.56,1.1,8,{diamond:!0}),va("revision","\u543B\u5408\u53E3 \xB7 \u5C40\u90E8\u8865\u7F1D","\u4FDD\u7559\u65E2\u6709\u7F1D\u7EBF\u3002\u5BFB\u627E\u6301\u7EED\u6E17\u8840\u7684\u8584\u5F31\u533A\uFF0C\u53EF\u6309\u538B\u3001\u5438\u5F15\u548C\u8865\u7F1D\u3002",-.58,.62,1.06,.7,1.32,7,{revision:!0}),_a("p2","\u540E\u53F6 P2 \xB7 \u4EBA\u5DE5\u8171\u7D22","\u540E\u53F6\u4E2D\u592E\u5C40\u7076\u8131\u5782\uFF0C\u7EC3\u4E60\u5728\u540C\u4E00\u74E3\u53F6\u81EA\u7531\u9009\u62E9\u4E24\u4E2A\u7A7F\u523A\u70B9\u3002","chord",0,.48,.88,2),_a("a2","\u524D\u53F6 A2 \xB7 \u4EBA\u5DE5\u8171\u7D22","\u524D\u53F6\u6E38\u79BB\u7F18\u9686\u8D77\uFF0C\u89C2\u5BDF\u7275\u5F15\u65B9\u5411\u4E0E\u4FEE\u590D\u540E\u5BF9\u5408\u9AD8\u5EA6\u3002","chord",-.12,.62,1.06,3,{anterior:!0}),_a("bileaflet","\u53CC\u74E3\u53F6 \xB7 \u591A\u6BB5\u8131\u5782","\u524D\u540E\u53F6\u5404\u6709\u4E00\u5904\u5F02\u5E38\u3002\u4E24\u4FA7\u4FEE\u590D\u987A\u5E8F\u53EF\u81EA\u9009\uFF0C\u8D1F\u8377\u5206\u5F00\u8BA1\u7B97\u3002","chord",.49,.45,1.17,4,{both:!0}),_a("cleft","\u540E\u53F6 P2\u2013P3 \xB7 \u88C2\u9699","\u5C40\u90E8\u7EB5\u5411\u88C2\u9699\u3002\u7275\u5F15\u88C2\u53E3\u4E24\u8FB9\uFF0C\u89C2\u5BDF\u7F1D\u5408\u540E\u7684\u5269\u4F59\u5F00\u53E3\u3002","cleft",.42,.53,1.26,3),_a("band","\u540E\u74E3\u73AF \xB7 \u6210\u5F62\u5E26","\u6CBF\u540E\u74E3\u73AF\u5F27\u5EA6\u56FA\u5B9A\u9884\u7F6E\u6210\u5F62\u5E26\u3002\u5C40\u90E8\u53D7\u529B\u4E0D\u5747\u4F1A\u4F7F\u5E26\u7F18\u7FD8\u8D77\u3002","band",0,1.42,.94,6),_a("edge","\u4E2D\u592E\u5BF9\u5408 \xB7 \u7F18\u5BF9\u7F18","\u4E2D\u592E\u5BF9\u5408\u4E0D\u8DB3\uFF0C\u8FDE\u63A5\u76F8\u5BF9\u74E3\u7F18\u3002\u590D\u67E5\u53CC\u5B54\u5F00\u5408\u4E0E\u6B8B\u4F59\u95F4\u9699\u3002","edge",0,.4,1.04,2)],Ki=Object.fromEntries(Sr.map(n=>[n.key,n]));function zp(n,e){let t=n.get("case");return Object.hasOwn(Ki,t)?Ki[t]:n.has("phase")||n.get("guided")==="1"||n.has("challenge")?null:e==="coronary"?Ki.lad:e==="mitral"?Ki.p2:null}var $i={...Object.fromEntries(Object.entries(Hs).map(([n,e])=>[n,e[0]])),dermis:"\u76AE\u80A4\u8FDE\u7EED\u7F1D\u5408",expose:"\u7275\u5F00\u672F\u91CE",locate:"\u9009\u62E9\u642D\u6865\u9776\u533A",access:"\u663E\u9732\u623F\u5185\u672F\u91CE",closure:"\u7F1D\u95ED\u5FC3\u623F\u5207\u53E3",dry:"\u5207\u53E3\u6B62\u8840\u590D\u67E5",review:"\u5168\u5FC3\u590D\u67E5",stabilize:"\u6574\u7406\u6865\u6BB5\u4E0E\u7275\u5F15",open:"\u5207\u5F00\u9776\u7BA1",seat:"\u6865\u7AEF\u5BF9\u4F4D",seam:"\u543B\u5408\u53E3\u7F1D\u5408",survey:"\u53CC\u53F6\u63A2\u67E5",anchor:"\u8171\u7D22\u5B9A\u4F4D",leaf:"\u74E3\u53F6\u4FEE\u590D",adjust:"\u8C03\u8282\u8171\u7D22",band:"\u56FA\u5B9A\u6210\u5F62\u5E26",flow:"\u543B\u5408\u53E3\u8BD5\u6D41",saline:"\u6CE8\u6C34\u8BD5\u9A8C",clear:"\u6B62\u8840\u4E0E\u6E05\u573A",close:"\u64A4\u9664\u7275\u5F00"},Vp={coronary:[...Au,"harvest","mobilize",...Ll.slice(0,3),"divideLima",...Ll.slice(3),"locate","stabilize","open","seat","seam","flow","clear",...Eu],mitral:[...Au,...Ll,"atriotomy","access","survey","anchor","leaf","adjust","band","saline","clear","closure","dry",...Eu]},Gp=n=>["seam","leaf","band","closure","dermis"].includes(n),_o=(n,e,t)=>Be(n,e[0]*t,e[1]*t,(e[2]||0)*t);function Nl(n){if(n.device)return ys(n);let e=n.state,t=n.m.loop,i=[],s=(a,o,l,c,f="grasp",u=.35)=>{let d=e[a]||0;i.push({id:a,label:o,base:l,delta:c,tool:f,tolerance:u,value:d,point:_o(l,c,d)})},r=a=>{for(let o of[-1,1])a(o,o<0?"L":"R")};if(n.phase==="expose"||n.phase==="close")r((a,o)=>s("flap"+o,a<0?"\u5DE6\u7275\u5F00\u7F18":"\u53F3\u7275\u5F00\u7F18",[a*.56,.03,1.23],[a*1.49,0,.04],"grasp",.57));else if(n.phase==="locate")s("mapping","\u524D\u964D\u652F",[.04,-.02,1.18],[.45,-1.06,-.28],"probe",.48);else if(n.phase==="access")s("atrium","\u5FC3\u623F\u7275\u5F15\u7EBF",[.94,1.09,.99],[.88,.45,.16],"grasp",.48);else if(n.phase==="review")s("review",t?"\u6865\u8840\u7BA1":"\u5FC3\u8868\u640F\u52A8",t?[1.29,.86,1.34]:[-.36,.72,1.27],t?[-.89,-1.49,.06]:[.78,-1.74,-.14],"probe",.49);else if(n.phase==="stabilize")s("foot","\u7A33\u5B9A\u81C2",[-1.96,.61,1.07],[.6,-.49,-.22]),s("bridge","\u6865\u6BB5\u7CFB\u5E26",[1.14,1.42,1.15],[-.91,-.24,.06]);else if(n.phase==="open"){let a=n.spec.angle+n.m.workingAngle,o=[-Math.sin(a),Math.cos(a),0];s("slit","\u8840\u7BA1\u957F\u8F74",_o([0,0,.91],o,-.91),o.map(l=>l*1.82),"scissors")}else n.phase==="seat"?s("seat","\u6865\u7AEF",[.23,1.18,1.21],[-.23,-1.18,-.26]):n.phase==="survey"?r((a,o)=>s("lift"+o,a===1?"\u524D\u53F6":"\u540E\u53F6",n.m.leaf(.19*a,.94,a),[a*.14,a*.48,.17],"probe",.44)):n.phase==="anchor"?s("anchor","\u9884\u7F6E\u8171\u7D22",[-.76,.05,.96],[.76,-.52,.07]):n.phase==="adjust"?r((a,o)=>s("cord"+o,"\u8C03\u8282\u7EBF\u5C3E",[a*.27,-.62,1.12],[a*.9,-.24,.13])):n.phase==="flow"?(s("distal","\u9776\u7BA1\u963B\u65AD\u5E26",[-1.21,-1.07,1.03],[-.63,-.35,.12]),s("proximal","\u6865\u6BB5\u963B\u65AD\u5E26",[.46,1.36,1.21],[.78,.19,.14])):n.phase==="saline"?s("fill","\u6CE8\u6C34\u53E3",[.06,.13,.87],[0,0,0],"catheter",.59):n.draining&&s("drained",t?"\u672F\u91CE\u79EF\u6DB2":"\u6B8B\u4F59\u6DB2\u4F53",n.poolPoint,[0,0,0],"suction",.74);return i}function Hp(n){return n.device?n.swapped?Ru(n).reverse():Ru(n):n.drainMode||n.draining?["suction",n.inSeam?"needle":"grasp"]:n.inSeam?["needle","needle"]:n.phase==="open"?["grasp","scissors"]:n.phase==="saline"?["grasp","catheter"]:["survey","review","locate"].includes(n.phase)?["probe","probe"]:["grasp","grasp"]}function Wp(n){let e=Nl(n),t=n.state;return n.inSeam?n.m.seal:n.draining?t.drained?1:0:n.phase==="close"?1-(t.flapL+t.flapR)/2:n.phase==="adjust"?Y(1-(Math.abs(t.cordL-.62)+Math.abs(t.cordR-.62))/.94):e.reduce((i,s)=>i+s.value,0)/e.length}function qp(n,e,t,i,s,r){let o=Nl(n).sort((l,c)=>gt(l.point,t)-gt(c.point,t)).find(l=>!n.hand.some(c=>c?.grip?.id===l.id)&&l.tool===i&&gt(l.point,t)<l.tolerance);if(!o)return n.overview&&i==="grasp"&&Math.abs(t[0])<2.2?Pu(n,e,{p:t.slice(),start:t.slice(),roll:s,depth:r}):i==="grasp"&&n.phase==="open"?n.supportAt(e,t,s,r):n.warn("\u672A\u89E6\u5230\u53EF\u64CD\u4F5C\u7684\u7EC4\u7EC7\u6216\u5668\u68B0\uFF0C\u9760\u8FD1\u6807\u6CE8\u540E\u91CD\u65B0\u5939\u6301");if(o.id==="proximal"&&n.state.distal<.78)return n.warn("\u5148\u677E\u5F00\u9776\u7BA1\u4FA7\uFF0C\u89C2\u5BDF\u5C40\u90E8\u56DE\u6D41");n.hand[e]={kind:"control",p:t.slice(),start:t.slice(),grip:o,roll:s,depth:r,initialRoll:s}}function Xp(n,e,t,i){let s=e.grip;if(e.p=t.slice(),s.id==="fill")return;let[r,a]=s.delta,o=t[0]-e.start[0],l=t[1]-e.start[1],c=(o*r+l*a)/(r*r+a*a);if(s.id==="mapping"||s.id==="review")Math.abs(o*a-l*r)/Math.hypot(r,a)<.41&&(n.state[s.id]=Y(s.value+c));else if(s.id==="slit"){let f=Math.abs(o*a-l*r)/Math.hypot(r,a);if((f>.36||i<-.32)&&!e.torn&&(n.tear(at(.75+s.value*.4,1),"\u5207\u7F18\u53D7\u635F"),e.torn=!0),f>.47)return;n.state.slit=Math.max(n.state.slit,Y(s.value+c))}else{let f=s.value+c;(f>1.27||f<-.49||i<-.48)&&!e.torn&&n.phase!=="close"&&(n.tear(n.m.hit(s.point).a,"\u7EC4\u7EC7\u8FC7\u5EA6\u7275\u5F15"),e.torn=!0),n.state[s.id]=Y(f),(s.id==="seat"||s.id==="anchor")&&(n.state.skew=Y((o*a-l*r)/Math.hypot(r,a),-.56,.56))}}function yi(n){let e=n.state;if(n.device)return Dl(n);switch(n.phase){case"locate":return e.mapping>.46;case"access":return e.atrium>.74;case"review":return e.review>.74;case"expose":return Math.min(e.flapL,e.flapR)>.81;case"stabilize":return Math.min(e.foot,e.bridge)>.8;case"open":return e.slit>.81;case"seat":return e.seat>.85&&Math.abs(e.skew)<.28;case"survey":return Math.min(e.liftL,e.liftR)>.63;case"anchor":return e.anchor>.85&&Math.abs(e.skew)<.28;case"adjust":return[e.cordL,e.cordR].every(t=>t>.35&&t<.92);case"flow":return Math.min(e.distal,e.proximal)>.8;case"saline":return e.fill>.91;case"dry":case"clear":return e.drained&&n.pool<.09&&n.spill<.25;case"close":return Math.max(e.flapL,e.flapR)<.15;default:return!n.working&&!n.pending.length&&!!n.ties.length}}function Yp(n,e){let t=n.state;["seat","anchor"].includes(e.grip.id)&&Math.abs(t.skew)>=.28&&(t[e.grip.id]*=.55,n.warn("\u4E24\u4FA7\u9519\u4F4D\uFF0C\u8F7B\u62C9\u56DE\u5BF9\u5408\u9762\u540E\u91CD\u8BD5")),n.phase==="adjust"&&t[e.grip.id]>.91&&n.tear(n.m.hit(e.grip.point).a,"\u7EBF\u5C3E\u8FC7\u7D27"),!(n.hand.some(i=>i?.kind==="control")||!yi(n))&&(n.testing||n.advance())}function Zp(n,e){let t=n.state;for(let s of n.hand){if(s?.kind!=="control")continue;let r=s.grip;if(r.id==="fill"&&gt(r.base,s.p)<.6&&(t.fill=Y(t.fill+e*.55)),r.id.startsWith("lift")){let a=n.m.hit(r.base).a;n.m.load(a,[.05*r.delta[0],r.delta[1]*t[r.id]*.46,.25*t[r.id]],6)}}let i=n.phase==="close"?Math.max(t.flapL,t.flapR):Math.min(t.flapL,t.flapR);n.exposure+=(i-n.exposure)*(1-Math.exp(-e*10)),n.head=n.skinSeam?0:n.m.loop?.48*t.distal+.52*t.proximal:t.fill,n.testing&&yi(n)&&(n.test+=e),n.draining&&n.drain&&n.pool<.07&&(t.drained=1);for(let s of n.sites){let r=s.m;r.beat=n.m.beat,r.late=n.m.late,r.open=n.m.open,r.pressure+=(n.head-r.pressure)*(1-Math.exp(-e*7)),r.lengthBias=n.sites.length>=2?(t.cordL+t.cordR)*.5-.62:0,r!==n.m&&r.integrate(e)}if(n.skinSeam&&(n.m.pressure=0),n.inSeam&&n.working){let s=n.working,r=n.hand[n.driver],a=n.m;if(r?.kind==="needle"&&s.b&&n.stage===2){let o=a.point(s.b),l=r.p.map((f,u)=>f-o[u]),c=.13*s.take/Math.max(.26,Math.hypot(...l));a.load(s.b,l.map(f=>f*c),3.6),a.load(s.a,l.map(f=>f*c*.36),4.9)}if(n.stage===4&&n.hand[n.support]?.kind==="tail"){let o=n.leftTail,l=n.hand[n.support].p.map((c,f)=>c-o[f]);a.load(s.a,l.map(c=>c*.21*n.force),4)}}if(n.inSeam&&n.pending.length){let s=n.m,r=n.working,a=r?.a,o=r?.1+.4*(n.force||0)+.12*r.take:.055;for(let l=n.pending.length-1;l>=0;l--){let c=n.pending[l].a,f=n.pending[l].b,u=s.point(c),d=s.point(f);if(a){let m=s.point(a),x=o*.25/Math.max(.64,Math.hypot(m[0]-d[0],m[1]-d[1])),g=m.map((p,_)=>(p-d[_])*x);s.load(f,g,3.4),s.load(a,g.map(p=>-p),3.4)}let h=d.map((m,x)=>(m-u[x])*o*.37);if(s.load(c,h),s.load(f,h.map(m=>-m)),o*=.68,a=c,o<.008)break}}}var{abs:Ms,sin:ku,cos:Tx,exp:Ol,atan2:Jp,hypot:U2}=Math;function Kp(n,e){return n.has("case")||n.has("phase")||n.has("challenge")||n.get("guided")==="1"?null:n.has("op")?n.get("op")==="mitral"?Ki.p2:Ki.lad:e==="coronary"?Ki.lad:e==="mitral"?Ki.p2:null}var Bl=n=>({m:n,ties:[],punctures:[]}),zl=class extends xa{reset(){if(super.reset(),!!this.spec){if(this.fromChapter=null,this.operation=!0,this.aborted=!1,this.interrupted=!1,this.route=Vp[this.id],this.topic.name=this.m.loop?"\u51A0\u8109\u642D\u6865 \xB7 \u5168\u7A0B\u81EA\u7531":"\u4E8C\u5C16\u74E3\u6210\u5F62 \xB7 \u5168\u7A0B\u81EA\u7531",this.topic.phases=this.route.map(e=>$i[e]),this.state=Object.fromEntries("flapL flapR mapping atrium review foot bridge slit seat skew liftL liftR anchor cordL cordR distal proximal fill drained".split(" ").map(e=>[e,0])),this.sites=[Bl(this.m)],!this.m.loop){let e=new _s(Ki.band);this.sites.push(Bl(e),Bl(new Fl)),this.m.band=e,e.leaflet=this.m}this.pending=[],this.history=[],this.driver=1,this.exposure=0,this.head=0,this.handoffs=0,this.knots=0,this.turns=0,this.revisions=0,this.dropCount=0,this.chain=0,this.bandVisible=!1,this.returnToTest=!1,this.sources=[],this.drainMode=!1,this.serial=0,this.skin=Bl(new Ul),Cp(this),this.change(this.route[0])}}get support(){return 1-this.driver}get cor(){return this.id==="coronary"}get inSeam(){return Gp(this.phase)}get testing(){return this.phase==="flow"||this.phase==="saline"}get skinSeam(){return this.phase==="dermis"}get chest(){return Ep.includes(this.phase)}get device(){return!!Hs[this.phase]}get overview(){return this.device||["expose","locate","access","review","close"].includes(this.phase)}get closing(){return this.phase==="closure"||this.phase==="dry"}get draining(){return this.phase==="clear"||this.phase==="dry"}get stopped(){return this.pump?.rhythm<.04}get paired(){return!this.assisted&&this.stage>=2&&this.stage<5}get handles(){return Nl(this)}get instructions(){return Hp(this)}get measure(){return Wp(this)}get target(){return[0,0,this.inSeam?this.stage>=3?1.16:.86:1.05]}get step(){return{kind:"free",phase:this.route.indexOf(this.phase),side:this.preferred,tool:this.instructions[this.preferred],path:[this.target],title:$i[this.phase],hint:""}}get preferred(){if(this.device){let e=this.handles.find(t=>!si(t));if(e&&this.instructions[1]!==e.tool)return 0}return this.drainMode||this.draining?0:this.phase==="open"||this.phase==="saline"?1:this.inSeam?this.driver:1}get leftTail(){let e=this.working.a,t=this.m.point(e);return Be(t,this.driver?-.246:.246,-.04,.24)}get pivot(){return this.hand[this.support]?.kind==="tail"?this.hand[this.support].p:this.leftTail}get all(){return[...this.sites.flatMap(e=>e.ties),...this.skin.ties]}get manual(){return this.all.filter(e=>!e.demo)}get residual(){if(!this.sites)return 1;let e=this.state,t=.21*Ms(e.skew);if(this.cor)return Y(1-this.sites[0].m.seal+t+.18*(1-e.slit)+.09*(1-e.foot));let[i,s]=this.sites;return Y(1-.56*i.m.seal-.44*s.m.seal+t+.39*(Ms(e.cordL-.62)+Ms(e.cordR-.62)))}get sealed(){return this.residual<.31&&this.sites.slice(0,2).every(e=>e.m.seal>.57)&&this.spill<.3}get mayContinue(){return this.skinSeam?yi(this)&&this.m.seal>=.68&&this.spill<.29:this.inSeam?yi(this)&&(this.phase!=="closure"||this.m.seal>=.68&&this.spill<.29):this.testing&&yi(this)&&this.test>1.3&&this.sealed}get finalReport(){let e=this.cor?"\u543B\u5408\u53E3 "+Math.round(this.sites[0].m.seal*100)+"%":"\u74E3\u53F6 "+Math.round(this.sites[0].m.seal*100)+"% \xB7 \u6210\u5F62\u5E26 "+Math.round(this.sites[1].m.seal*100)+"% \xB7 \u5207\u53E3 "+Math.round(this.sites[2].m.seal*100)+"%";return(this.fromChapter?"\u63A5\u7EED\u300C"+$i[this.fromChapter]+"\u300D\xB7 \u7D2F\u8BA1\u542B\u9884\u6F14 \xB7 ":"")+e+" \xB7 \u76AE\u80A4 "+Math.round(this.skin.m.seal*100)+"% \xB7 \u63A5\u9488 "+this.handoffs+" \u6B21 \xB7 "+this.knots+" \u7EC4\u7ED3 / "+this.turns+" \u5708 \xB7 \u8FD4\u4FEE "+this.revisions+" \u6B21 \xB7 \u6A21\u62DF\u6B8B\u4F59 "+Math.round(this.residual*100)+"% \xB7 \u8F6C\u6D41 "+Math.round(this.pump.seconds)+" s \xB7 \u963B\u65AD "+Math.round(this.pump.blocked)+" s \xB7 \u4F4E\u652F\u6301 "+Math.round(this.pump.low)+" s"}change(e){this.phase=e,this.serial++,this.swapped=!1,this.hand=[null,null],this.drainMode=!1,this.traction=!1,this.held=!1,this.force=0,this.stage=this.testing?5:0,this.test=0;let t=e==="band"?1:this.closing?2:0,i=this.skinSeam||e==="dressing"?this.skin:this.sites[t];this.pump.stable=0,e==="hemostasis"&&(this.pool=Y(this.pool+.22)),e==="dressing"&&(this.pool=0,this.sources=[],this.skin.m.setTies(this.skin.ties,!0)),e==="dermis"&&(this.driver=1),this.m=i.m,this.ties=i.ties,this.punctures=i.punctures,e==="closure"&&(this.state.fill=0),e==="band"&&(this.bandVisible=!0),e==="dry"&&(this.state.drained=0),e==="clear"&&(this.state.drained=0,this.pool=Y(this.pool+.11)),e==="open"&&(this.state.slit=0),this.history.push(e),this.event($i[e])}advance(){this.change(this.route[this.route.indexOf(this.phase)+1])}proceed(){if(this.inSeam){if(this.skinSeam&&!this.mayContinue)return this.warn("\u68C0\u67E5\u76AE\u80A4\u8D34\u5408\uFF0C\u8865\u7F1D\u672A\u95ED\u5408\u7684\u5207\u7F18");if(this.phase==="closure"&&!this.mayContinue)return this.warn("\u68C0\u67E5\u5FC3\u623F\u5207\u53E3\u7684\u8D34\u5408\u4E0E\u6E17\u8840");if(this.working||this.pending.length)return this.warn("\u5F53\u524D\u7EBF\u6BB5\u8FD8\u672A\u9501\u7ED3\uFF0C\u8BF7\u5B8C\u6210\u6216\u62C6\u9664\u540E\u518D\u7EE7\u7EED");if(!this.ties.length)return this.warn("\u5C1A\u65E0\u56FA\u5B9A\u9488\u811A");this.returnToTest?(this.returnToTest=!1,this.change(this.cor?"flow":"saline")):this.advance()}else if(this.testing){if(!yi(this)||this.test<1.3)return this.warn("\u5B8C\u6210\u8D1F\u8377\u64CD\u4F5C\u540E\u518D\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F");if(!this.sealed)return this.warn("\u8D1F\u8377\u4E0B\u4ECD\u6709\u660E\u663E\u8584\u5F31\u533A\uFF0C\u9009\u62E9\u8FD4\u4FEE\u540E\u518D\u590D\u67E5");this.event("\u590D\u67E5\u901A\u8FC7 \xB7 \u6A21\u62DF\u6B8B\u4F59 "+Math.round(100*this.residual)+"%"),this.advance()}}revise(e){if(this.phase==="dry"){this.revisions++,this.change("closure");return}if(!this.testing&&this.phase!=="clear")return;this.revisions++,this.returnToTest=!0,this.state.distal=this.state.proximal=this.state.fill=0;let[t,i]=this.sites,s=this.cor?"seam":e||(t.m.seal<=i.m.seal?"leaf":"band");s==="adjust"&&(this.returnToTest=!1),this.change(s),this.event("\u8FD4\u56DE\u4FEE\u590D\uFF0C\u4FDD\u7559\u5DF2\u5B8C\u6210\u7684\u7EBF\u6BB5")}swapHands(){if(this.hand.some(Boolean))return this.warn("\u8BF7\u5148\u677E\u5F00\u4E24\u4FA7\u5668\u68B0");if(this.device&&this.instructions[0]!==this.instructions[1])this.swapped=!this.swapped;else if(this.inSeam&&!this.working&&!this.drainMode)this.driver=1-this.driver;else return this.warn("\u4E24\u94B3\u53EF\u5404\u81EA\u64CD\u4F5C\u3002\u6709\u9488\u5728\u7EC4\u7EC7\u4E2D\u65F6\u8BF7\u5B8C\u6210\u63A5\u9488");this.serial++}stepTime(e){this.clock+=e,Ip(this,e),this.stopped||(this.cycle=(this.cycle+e*this.bpm*this.speed/60)%1);let t=this.m;t.late=this.stopped?0:this.pump.rhythm*(1-.46*this.pump.drain)*bs(this.cycle-.065),this.beat=t.beat=this.stopped?0:this.pump.rhythm*(1-.46*this.pump.drain)*bs(this.cycle),t.open+=((this.stopped?.19-.17*this.state.fill:1-lt(t.beat*1.5))-t.open)*(1-Ol(-e*20)),this.cor&&!this.chest&&(t.workingAngle=.37*(1-this.state.mapping),t.mobility=.87+.17*this.state.mapping+(1-this.state.foot)*1.36,t.skew=this.state.skew),Zp(this,e),wp(this,e)}supportAt(e,t,i,s){let r=this.m.hit(t);if(r.d>.38)return this.warn("\u672A\u5939\u5230\u7EC4\u7EC7\u8FB9\u7F18");this.hand[e]={kind:"support",a:r.a,start:t.slice(),p:t.slice(),roll:i,initialRoll:i,depth:s},this.traction=!0}down(e,t,i,s=0,r=0){if(this.final||this.hand[e])return;this.started=!0,this.alert="";let a={p:t.slice(),start:t.slice(),roll:s,depth:r,initialRoll:s};if(this.device)return Rp(this,e,t,i,s,r);if(i==="suction"){this.hand[e]={...a,kind:"drain"};return}if(this.draining&&e===1)return this.supportAt(e,t,s,r);if(!this.inSeam)return qp(this,e,t,i,s,r);if(this.drainMode&&e===1)return this.supportAt(e,t,s,r);if(i!=="needle")return this.warn("\u5207\u6362\u56DE\u6301\u9488\u94B3");let o=this.working;if(e===this.support){if(this.stage===1&&o.b&&gt(t,this.catchPoint)<.32){this.hand[e]={...a,kind:"receive"};return}if(this.stage>=3&&gt(t,this.leftTail)<.4){this.hand[e]={...a,kind:"tail"};return}return this.supportAt(e,t,s,r)}if(this.stage===0){let{a:l,d:c}=this.m.hit(t);if(c>.218)return this.warn("\u5728\u53EF\u7F1D\u7684\u7EC4\u7EC7\u8FB9\u7F18\u4EFB\u9009\u4E00\u70B9\u843D\u9488");if(r<-.33)return this.tear(l,"\u8FDB\u9488\u8FC7\u6DF1");this.working={a:l,b:null,end:t.slice(),pass:0,depth:r,twist:s,angle:0,take:0,throws:[],lastAngle:null},this.wound(l,.116),[...this.ties,...this.pending].some(f=>Ms(this.m.diff(f.u,l.u))<.036)&&this.tear(l,"\u91CD\u590D\u7A7F\u523A"),this.stage=1}else{if(gt(t,o.end)>.43)return this.warn("\u9760\u8FD1\u9488\u6216\u957F\u7EBF\u7AEF\u540E\u518D\u5939\u53D6\uFF0C\u53EF\u6309 F \u627E\u56DE\u7EBF\u7AEF");if(this.stage>=3&&!this.assisted&&this.hand[this.support]?.kind!=="tail")return this.warn("\u53E6\u4E00\u628A\u94B3\u987B\u5148\u5939\u4F4F\u77ED\u7EBF\u5C3E")}this.hand[e]={...a,kind:"needle"},this.held=!0,this.working.lastAngle=null,this.motion(e,t,s,r)}get catchPoint(){let e=this.working;return e?.b?Be(this.m.point(e.b),0,0,.09):e?.end}motion(e,t,i=0,s=0){let r=this.hand[e],a=this.working;if(!r)return;if(r.p=t.slice(),r.roll=i,r.depth=s,r.kind==="device")return Pp(this,r,t,s);if(r.kind==="control"){Xp(this,r,t,s);return}if(r.kind==="receive"&&gt(t,this.catchPoint)>.44){this.hand[e]=null,this.warn("\u63A5\u9488\u94B3\u6ED1\u8131\uFF0C\u91CD\u65B0\u5939\u6301\u9732\u51FA\u7684\u5F27\u9488");return}if(r.kind!=="needle"||!a)return;let o=this.m;if(this.stage===1){if(this.hand[this.support]?.kind==="receive")return;let l=a.a,c=o.point(l),f=o.point({...l,l:1-l.l}),u=Pi(f,c),d=Math.max(.072,gt(f,c)),h=((t[0]-c[0])*u[0]+(t[1]-c[1])*u[1])/(d*d),m=o.hit(t,x=>x!==l.l);a.pass=Y(h),a.depth=s,a.twist=i,a.end=t.slice(),m.d<.168&&h>.49&&Ms(o.diff(m.a.u,l.u))*this.m.spec.count<.93?(a.b=m.a,a.pass=Math.max(.68,a.pass)):(h<.32||m.d>.29)&&(a.b=null)}else if(this.stage===2){let l=o.point(a.b);a.take=Y((gt(l,t)+.39*Math.max(0,s))/.76),a.end=t.slice()}else if(this.stage===3){if(!this.assisted&&this.hand[this.support]?.kind!=="tail"){a.lastAngle=null;return}let l=this.pivot,c=gt(t,l),f=Jp(t[1]-l[1],t[0]-l[0]);if(c<.126||c>1.55){a.lastAngle=null;return}if(a.lastAngle!=null){let d=Jp(ku(f-a.lastAngle),Tx(f-a.lastAngle));Ms(d)<1.25&&(a.angle+=d)}a.lastAngle=f,a.end=t.slice();let u=a.throws.length?1:2;if(Ms(a.angle)>u*Qe-.29){let d=Math.sign(a.angle);if(a.throws.length&&d===a.throws[0].sign){a.angle=0,this.warn("\u540C\u5411\u5708\u6ED1\u5F00\uFF0C\u53CD\u5411\u7ED5\u4E00\u5708\u518D\u6536\u7D27");return}a.angle=d*u*Qe,a.origin=l.slice(),this.stage=4,this.event((d===1?"\u9006\u65F6\u9488":"\u987A\u65F6\u9488")+"\u7ED5\u7EBF "+u+" \u5708")}}else this.stage===4&&(a.end=t.slice())}handover(){let e=this.working;this.wound(e.b,.107),this.driver=this.support,this.stage=2,this.handoffs++,this.traction=!1;let t=this.hand[this.driver];this.hand=[null,null],this.held=!1,e.end=this.catchPoint.slice(),t?.kind==="receive"&&(this.hand[this.driver]={...t,kind:"needle"},this.held=!0),this.event((this.driver?"\u53F3":"\u5DE6")+"\u94B3\u63A5\u9488")}release(e,t=!0){let i=this.hand[e],s=this.working;if(i){if(t&&this.stage===4&&this.held&&(i.kind==="needle"||i.kind==="tail")&&(this.assisted||this.hand[this.support]?.kind==="tail")){if(this.force>1.02){this.tear(s.b,"\u7EBF\u7ED3\u8FC7\u7D27"),this.clearStitch();return}if(this.force>=.33){this.seatThrow();return}this.warn("\u8FD8\u672A\u6536\u7D27\uFF0C\u91CD\u65B0\u5939\u6301\u4E24\u7AEF\u540E\u5BF9\u62C9")}if(this.hand[e]=null,i.kind==="support"&&(this.traction=!1),i.kind==="needle"&&(this.held=!1),!!t){if(this.device)return Iu(this,i);if(i.kind==="brace"&&yi(this)&&!this.hand.some(Boolean))return this.advance();if(i.kind==="control"){Yp(this,i);return}if(i.kind==="drain"&&this.draining){yi(this)?this.advance():this.warn(this.spill>=.25?"\u4ECD\u6709\u6D3B\u52A8\u6027\u6F0F\u70B9\uFF0C\u8FD4\u56DE\u4FEE\u590D":"\u9760\u8FD1\u79EF\u6DB2\u4E2D\u5FC3\u6301\u7EED\u5438\u5F15\u540E\u677E\u5F00");return}if(!(i.kind!=="needle"||!s)){if(this.stage===1){if(s.depth<-.32){this.tear(s.a,"\u8FDB\u9488\u8FC7\u6DF1"),this.clearStitch();return}if(!s.b){this.warn("\u5F27\u9488\u5C1A\u672A\u7A7F\u51FA\uFF0C\u5DF2\u9000\u9488"),this.clearStitch();return}this.hand[this.support]?.kind==="receive"||this.assisted?this.handover():(this.dropCount++,this.warn("\u539F\u94B3\u63D0\u524D\u677E\u5F00\uFF0C\u9488\u7559\u5728\u7EC4\u7EC7\u4E2D\u3002\u6309 F\uFF0C\u539F\u94B3\u91CD\u65B0\u5939\u9488\uFF0C\u53E6\u4E00\u94B3\u63A5\u4F4F\u518D\u653E\u624B"))}else if(this.stage===2){if(s.take<.85)return this.warn("\u7EBF\u8FD8\u677E\u5F1B\uFF0C\u5939\u4F4F\u9488\u7AEF\u5411\u5916\u7275\u62C9");s.take=1,this.stage=3,this.hand=[null,null],this.traction=!1,this.event("\u5F15\u7EBF\u5B8C\u6210")}}}}}more(){let e=this.working;if(this.stage!==3||e.throws.length||Ms(e.angle)>.45||this.hand.some(Boolean))return this.warn("\u5728\u5F15\u7EBF\u5B8C\u6210\u3001\u672A\u5F00\u59CB\u7ED5\u5708\u65F6\u677E\u5F00\u4E24\u94B3\uFF0C\u518D\u9009\u62E9\u7EED\u9488");let t=this.tie(e.a,e.b,Y(.56+.12*this.force,.54,.74));t.running=!0,t.chain=this.chain,t.pending=!0,this.pending.push(t),this.clearStitch(),this.reseat(),this.event("\u4FDD\u7559\u8FDE\u7EED\u7EBF \xB7 "+this.pending.length+" \u6BB5")}seatThrow(){let e=this.working;if(e.throws.push({sign:Math.sign(e.angle),load:this.force}),this.turns+=e.throws.length===1?2:1,e.throws.length===1){this.stage=3,e.angle=0,e.lastAngle=null,e.end=Be(this.leftTail,this.driver?.49:-.49,0,.055),this.force=0,this.hand=[null,null],this.held=!1,this.event("\u53CC\u5708\u5DF2\u5750\u7A33 \xB7 \u7B49\u5F85\u53CD\u5411\u9501\u7ED3");return}let t=(e.throws[0].load+this.force)*.5,i=this.tie(e.a,e.b,t),s=[...this.pending,i];s.forEach((r,a)=>{let o=t*(.94+.06*Ol(-.28*(s.length-a-1))),l=this.tie(r.a,r.b,o);if(Object.assign(l,{chain:this.chain,running:a!==s.length-1,terminal:a===s.length-1}),a){let c=Ms(this.m.diff(r.u,s[a-1].u))*this.m.spec.count;l.quality*=Y(1-.25*Math.max(0,c-1.4),.45,1)}this.ties.push(l)}),this.playing&&(this.demoSteps+=s.length),this.knots++,this.chain++,this.pending=[],this.reseat(),this.event("\u5B8C\u6210\u53CD\u5411\u9501\u7ED3 \xB7 "+s.length+" \u9488 \xB7 \u7275\u62C9 "+Math.round(t*100)+"%"),this.clearStitch()}reseat(){this.m.setTies([...this.ties,...this.pending.map(e=>({...e,quality:e.quality*.55}))])}undo(){if(this.inSeam){if(this.working){this.clearStitch(),this.event("\u9000\u9488 \xB7 \u9488\u5B54\u4FDD\u7559");return}if(this.pending.length){let e=this.pending.pop();this.wound(e.b,.21),this.event("\u64A4\u56DE\u8FDE\u7EED\u7EBF\u672B\u9488")}else if(this.ties.length){let e=this.ties.at(-1).chain;for(;this.ties.at(-1)?.chain===e;){let t=this.ties.pop();this.wound(t.b,.17),this.wound(t.a,.12)}this.event("\u62C6\u9664\u4E0A\u4E00\u6574\u7EC4\u7EBF\uFF0C\u4FDD\u7559\u9488\u5B54")}else return"\u5F53\u524D\u65E0\u53EF\u64A4\u9488\u811A";this.reseat()}}simulate(e){if(this.inSeam){if(this.drainMode){let s=this.hand[1];s?.kind==="support"&&this.m.load(s.a,[0,0,-.136],3.2)}let t=this.working,i=this.hand[this.driver];if(t&&this.stage===1&&i&&i.kind==="needle"){let s=ku(i.roll-i.initialRoll)*.064,r=this.m.point(t.a),a=this.m.point({...t.a,l:1-t.a.l}),o=Math.max(.094,gt(r,a)),l=[s*(a[1]-r[1])/o,s*(r[0]-a[0])/o,0];this.m.load(t.a,l,2.7),t.b&&this.m.load(t.b,l.map(c=>-c),2.7)}super.simulate(e)}else{let t=this.hand.find(i=>i?.kind==="support");t&&this.m.load(t.a,Pi(t.p,t.start).map(i=>Y(i,-.25,.25)),3.1),this.m.integrate(e),this.overview||this.fluids(e)}}fluids(e){let t=this.hand.find(f=>f?.kind==="support"),i=this.hand.filter(f=>f?.kind==="drain");this.drain=+i.some(f=>gt(f.p,this.poolPoint)<.75);let s=this.state,r=this.skinSeam?.33:this.cor?.28+.37*this.head+.39*this.beat:.22+.34*this.head+.15*this.beat,a=[],o=0,l=[0,0,0],c=(f,u)=>{let d=f.point(u.a);i.some(g=>gt(d,g.p)<.32)&&(this.drain=1);let h=t&&gt(d,t.p)<.31;h?u.control=Y(u.control+e*(.35+Y(-t.depth))):u.size>=.32&&(u.control=Math.max(0,u.control-e*(.028+.041*this.head)));let m=f.at(u.a).seal,x=u.size<.32?Ol(-u.age*.31):1;u.rate=u.size*r*x*(1-.98*m)*(1-.96*u.control)*(h?.065:1),o+=u.rate,l=l.map((g,p)=>g+u.rate*d[p]),a.push({...u,point:d})};for(let f of this.skinSeam?[this.skin]:this.sites)if(!(!this.cor&&this.closing&&f.m!==this.m)){for(let u of f.punctures)u.age+=e,c(f.m,u);for(let u=f.punctures.length-1;u>=0;u--){let d=f.punctures[u];d.size<.32&&d.age>21&&f.punctures.splice(u,1)}}if(this.closing)for(let f of[.14,.37,.64,.86])c(this.m,{a:at(f,1),size:.153,age:.19,control:0,edge:!0});if(!this.skinSeam&&this.cor&&s.slit>.05)for(let f of[.08,.25,.415,.59,.76,.91])ku(f*Qe)<s.slit*2-1+.18&&c(this.m,{a:at(f,1),size:.044+.36*this.head,age:Math.max(.3,this.test),control:0,edge:!0});if(this.sources=a,this.spill=o,this.pump.loss+=o*e,o>.002){let f=l.map(u=>u/o);this.collect=ke(this.collect,[Y(f[0]+.14,-1,1),Y(f[1]-.8,-1.43,-.64),Y(f[2]+.06,.85,1.06)],1-Ol(-e*2))}this.pool=Y(this.pool+e*(.196*o-this.drain*.8-.014*this.pool))}};function*Ax(n,e){function t(c,f,u=0,d=0){let h=e[c];h.goal=f,h.wrist=u,h.depth=d,n.motion(c,f,u,d)}function i(c){let f=e[c];f.closed=!0,n.down(c,f.goal,n.instructions[c],f.wrist||0,f.depth||0)}function s(c){n.release(c),e[c].closed=!1}function*r(c,f=()=>{}){let u=0;for(;u<c;)u+=yield,f(lt(Y(u/c)))}function*a(c,f){let u=e.map(d=>d.goal.slice());yield*r(c,d=>f.forEach((h,m)=>{h&&t(m,ke(u[m],typeof h=="function"?h():h,d))}))}let o=(c,f,u)=>c?[u,f]:[f,u],l=c=>{if(!c)throw Error(n.phase+" / "+n.stage+" / "+n.alert)};yield*r(.46);for(let c=0;c<n.route.length+3&&!n.final;c++){let f=n.phase;if(n.device){let h=n.handles,m=h.length>1&&!["harvest","removeA"].includes(f);for(let x=0;x<h.length;x+=m?2:1){let g=h[x],p=n.instructions[1]===g.tool?1:0,_=m?[g,h[x+1]]:o(p,g,null),y=g.kind==="cut"&&f!=="dressing",b=_.map((M,T)=>M?.point||(y?[-.39,g.base[1]*.5,1.26]:n.topic.rest[T]));yield*a(.61,b),y&&i(0),_.forEach((M,T)=>{M&&i(T)});let S={pump:2.6,wean:2.6,arrest:2.72,air:3.51,recover:2.75,hemostasis:2.42}[f]||(g.kind==="circle"?1.96:g.kind==="cut"?2.16:1.29);yield*r(S,M=>_.forEach((T,v)=>{if(!T){y&&t(0,Be(b[0],-.29*wr(M*Ou),-.08,.16*wr(M*Ou)));return}let A=v?1:-1,C=T.kind==="dial"||f==="air"?Y(1.86*M):M,w=T.kind==="circle"?Be(T.base,T.delta[0]*Nu(A*Qe*M),T.delta[0]*wr(A*Qe*M)):_o(T.base,T.delta,C);t(v,w,A*(T.kind==="circle"?M*2.2:.39*wr(Ou*M)))})),_.forEach((M,T)=>{M&&s(T)}),y&&s(0)}l(n.final||n.phase!==f);continue}if(!n.inSeam){let h=n.handles,m=h.length===2&&f!=="flow";for(let x=0;x<h.length;x+=m?2:1){let g=m?h:o(n.instructions[0]===h[x].tool&&(!x||n.draining)?0:1,h[x],null);yield*a(.68,g.map((_,y)=>_?.point||n.topic.rest[y])),g.forEach((_,y)=>{_&&i(y)});let p=f==="saline"?2.18:n.draining?1.7:f==="open"?1.78:1.24;yield*r(p,_=>g.forEach((y,b)=>{if(!y)return;let S=f==="adjust"?.62:f==="close"?0:1,M=n.draining?n.poolPoint:_o(y.base,y.delta,y.value*(1-_)+S*_);t(b,M,(b?1:-1)*.39*Math.sin(_*Math.PI))})),g.forEach((_,y)=>{_&&s(y)})}n.testing&&(yield*a(.77,n.topic.rest),yield*r(2.48),n.proceed()),l(n.final||n.phase!==f);continue}let u=n.m,d=u.spec.count;for(let h=0;h<d;h++){let m=n.driver,x=1-m,g=m?1:-1,p=(h+.5)/d,_=h%2,y=at(p-.008,_),b=at(p+.008,1-_),S=()=>u.point(y),M=()=>u.point(b),T=()=>u.point(at(u.norm(p+(u.loop?.048:.15)),_));yield*a(.79,o(m,S,T)),i(x);let v=Be(T(),-.091*g,.052,.071);yield*r(.29,w=>{t(m,S()),t(x,ke(T(),v,w),-.25*g)}),i(m),yield*r(.88,w=>{t(m,Be(ke(S(),M(),w),0,0,-.125*Math.sin(Math.PI*w)),g*(.18+1.18*w)),t(x,v,-.23*g)}),l(n.working?.b),s(x);let A=e[x].goal.slice();yield*r(.46,w=>t(x,ke(A,n.catchPoint,w),-.42*g*w)),i(x),l(n.hand[x]?.kind==="receive"),yield*r(.29),s(m),l(n.driver===x&&n.stage===2);let C=e[m].goal.slice();if(yield*r(.98,w=>{t(x,Be(M(),-g*.79*w,.13*w,.12+.22*w),-g*(.42-.88*w)),t(m,ke(C,Be(S(),g*.46,.23,.34),w),g*(1-w))}),s(x),l(n.stage===3),yield*r(.29),h!==d-1){n.more(),l(!n.working);continue}for(let w of[1,-1]){let R=n.driver,P=1-R,L=R?1:-1;yield*a(.56,o(R,()=>n.strandEnd,()=>n.leftTail)),i(P),i(R),l(n.held);let D=e[R].goal.slice();yield*r(.42,O=>{t(P,n.leftTail,-.22),t(R,ke(D,Be(n.pivot,L*.405,0,.07),O))});let k=(w===1?2:-1)*Qe-n.working.angle;yield*r(w===1?3.4:1.9,O=>{let Z=k*O;t(P,n.leftTail,-.23*Nu(Z)),t(R,Be(n.pivot,L*.405*Nu(Z),L*.35*wr(Z),.08+.08*wr(Z)),L*.65*wr(Z))}),l(n.stage===4),yield*r(1.09,O=>{let Z=n.leftTail;t(P,Be(Z,-L*.34*O,-.073*O,.056*O),-.36*O),t(R,Be(Z,L*(.405+.387*O),.08*O,.084*O),.39*O)}),s(R),s(P),yield*r(.36)}l(!n.working&&n.ties.length>=d)}yield*a(.56,n.topic.rest),n.proceed(),l(n.phase!==f)}l(n.final)}var{sin:wr,cos:Nu,PI:Ou}=Math;function Bu(n,e,t){n.automation||(n.automation=Ax(n,t));try{n.automation.next(e)}catch(i){n.warn("\u6F14\u793A\u4E2D\u65AD\uFF0C\u53EF\u624B\u52A8\u63A5\u7BA1 \xB7 "+i.message),n.interrupted=!0}}function $p(n,e,t){if(!n.route.includes(e)||n.phase===e)return;let i=n.playing,s=n.assisted;n.playing=!0,n.assisted=!1;let r=n.topic.rest.map(a=>({goal:a.slice()}));for(let a=0;a<5500&&n.phase!==e&&!n.final&&!n.interrupted;a++)n.stepTime(.08),Bu(n,.08,r),n.simulate(.08);if(n.phase!==e)throw Error("Chapter "+e+" stopped at "+n.phase+" "+n.alert);t.forEach((a,o)=>Object.assign(a,{goal:r[o].goal.slice(),pos:r[o].goal.slice(),closed:!1})),n.playing=i,n.assisted=s,n.automation=null,n.elapsed=0,n.started=i,n.events=[],n.fromChapter=e,n.event("\u4ECE\u6F14\u793A\u72B6\u6001\u63A5\u7EED \xB7 "+n.step.title)}var ya=n=>Math.round(n*100)+"%",gn=(n,e)=>{let t=G(n);t.textContent!==e&&(t.textContent=e)};function jp(n,e,t){let i=n.spec,s=n.stage,r=!n.assisted||e.demo,a=n.working,o=t.some(c=>c.name==="suction");if(!n.operation){let c=n.topic.phases[s],f=[i.shape==="chord"?"\u5728\u75C5\u53D8\u74E3\u53F6\u7684\u4EFB\u610F\u4F4D\u7F6E\u6309\u4E0B\uFF0C\u8DE8\u8FC7\u4E24\u6761\u8FB9\u7EBF\u540E\u677E\u5F00\u3002":"\u53F3\u94B3\u4EFB\u9009\u8FB9\u7F18\u843D\u9488\uFF0C\u62D6\u8FC7\u4E24\u4FA7\u7EC4\u7EC7\u540E\u677E\u5F00\u3002\u5DE6\u94B3\u53EF\u72EC\u7ACB\u7275\u5F15\u3002","\u6CBF\u81EA\u9009\u65B9\u5411\u8DE8\u5230\u53E6\u4E00\u4FA7\u8FB9\u7F18\u540E\u677E\u5F00\u3002\u8F6C\u8155\u6216\u6539\u53D8\u8FDB\u6DF1\u4F1A\u6539\u53D8\u9488\u7684\u59FF\u6001\u3002","\u91CD\u65B0\u5939\u4F4F\u51FA\u9488\u7AEF\uFF0C\u5411\u5916\u62C9\u5230\u7EBF\u53D8\u76F4\u540E\u677E\u5F00\u3002\u65B9\u5411\u81EA\u9009\u3002",(r?"\u5148\u5939\u4F4F\u5DE6\u4FA7\u77ED\u7EBF\u5C3E\uFF0C":"\u5DE6\u94B3\u8F85\u52A9\u5939\u7EBF\uFF0C")+"\u53F3\u94B3\u5E26\u7740\u957F\u7EBF\u7ED5\u5DE6\u94B3\u4E00\u5468\uFF0C\u65B9\u5411\u4E0D\u9650\u3002",(r?"\u4E24\u94B3\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00":"\u53F3\u94B3\u5411\u5916\u62C9\u5F00")+"\uFF0C\u5F20\u529B\u8FDB\u5165\u7EFF\u8272\u533A\u65F6\u677E\u5F00\u3002\u8FC7\u7D27\u4F1A\u6495\u88C2\u3002",n.m.loop?"\u89C2\u5BDF\u5C40\u90E8\u6E17\u6F0F\u548C\u6B8B\u4F59\u7F1D\u9699\u3002\u53EF\u56DE\u5230\u672F\u91CE\uFF0C\u8865\u7F1D\u6216\u62C6\u9664\u9488\u811A\u3002":"\u89C2\u5BDF\u74E3\u7F18\u968F\u5FC3\u640F\u5F00\u95ED\u548C\u6B8B\u4F59\u5C04\u6D41\u3002\u53EF\u56DE\u5230\u672F\u91CE\u8C03\u6574\u9488\u811A\u3002"],u=[n.ties.length+" \u9488",ya(a?.pass||0),ya(a?.take||0),Math.round(Math.abs(a?.angle||0)*360/Qe)+"\xB0",ya(n.force),ya(n.residual)][s];if(gn("#phaseId",(n.m.loop?"\u51A0\u8109\u642D\u6865":"\u4E8C\u5C16\u74E3\u6210\u5F62")+"  /  \u81EA\u7531\u64CD\u4F5C"),gn("#phaseName",c),gn("#taskMeta span",e.demo?"\u53CC\u624B\u6F14\u793A":"\u81EA\u7531\u64CD\u4F5C"),gn("#title",n.step.title+" \xB7 "+u),gn("#hint",o?"\u6309\u4F4F\u79EF\u6DB2\u5904\u5438\u5F15\uFF0CV \u6362\u56DE\u6293\u94B3\u3002\u6301\u7EED\u6E17\u8840\u65F6\u7528\u5DE6\u94B3\u538B\u4F4F\u51FA\u8840\u70B9\u3002":f[s]),!e.demo){let d=e.mode==="keyboard"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 Enter":e.mode==="hybrid"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 \u9F20\u6807":e.mode==="camera"?"\u634F\u5408\u6293\u53D6 \xB7 \u5F20\u5F00\u677E\u624B":"\u6309\u4F4F\u5DE6\u952E \xB7 1 / 2 \u6362\u624B";gn("#inputHint",d+(s>=2&&s<5?" \xB7 F \u627E\u7EBF\u7AEF":" \xB7 G \u8FB9\u7EBF"))}}if(gn("#bpm",n.stopped?"\u9759\u6B62":n.bpm+" bpm"),gn("#cycle",n.stopped?"\u9759\u6001\u672F\u91CE":n.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),gn("#phys",s===5?"\u8D1F\u8377\u590D\u67E5":n.traction?"\u7EC4\u7EC7\u7275\u5F15":n.m.loop?"\u5C40\u90E8\u7A33\u5B9A":"\u74E3\u53F6\u4FEE\u590D"),gn("#flow",n.tracers?"\u9690\u85CF\u6D41\u5411":"\u663E\u793A\u6D41\u5411"),G("#wave").value=n.beat,G("#rate").disabled=G("#slow").disabled=n.stopped,n.operation||(gn("#signalLabel",s===5?"\u6B8B\u4F59\u4FE1\u53F7":"\u8FB9\u7F18\u8D34\u5408"),gn("#result",ya(s===5?n.residual:n.m.seal)),gn("#score",n.ties.length+" \u9488")),gn("#loss",n.spill>.18?"\u6301\u7EED\u6E17\u8840":n.spill>.025?"\u8F7B\u5FAE\u6E17\u8840":n.pool>.06?"\u79EF\u6DB2\u5F85\u6E05":"\u7A33\u5B9A"),G("#loss").classList.toggle("urgent",n.spill>.18),G("#volume").value=n.pool,G("#tensile").style.setProperty("--force",ya(Y(n.force/1.18))),gn("#tension",n.force<.1?"\u677E\u5F1B":n.force<.33?"\u53D7\u529B":n.force<.91?"\u7EF7\u7D27":"\u8FC7\u7D27"),n.operation?tm(n,e):(gn("#inspect",s===5?"\u8FD4\u56DE\u8865\u7F1D":"\u8D1F\u8377\u590D\u67E5"),G("#inspect").disabled=!!a,G("#remove").disabled=!a&&!n.ties.some(c=>!c.pre),gn("#suck",o?"\u6362\u56DE\u6293\u94B3":"\u5438\u5F15\u79EF\u6DB2")),n.final)return;let l=n.alert;if(l)return n.alert="",l}function Qp(n,e,t,i,s,r,a,o){let l=n.spec,c=n.m;if(n.operation&&nm(n,i,o),n.device&&i.guide&&!i.demo)for(let f of n.handles){if(f.kind!=="circle")continue;let u=s(f.base),d=s(f.point);r.save(),r.strokeStyle="#fff9",r.lineWidth=1.25,r.beginPath(),r.moveTo(u[0]-3,u[1]),r.lineTo(u[0]+3,u[1]),r.moveTo(u[0],u[1]-3),r.lineTo(u[0],u[1]+3),r.stroke(),r.setLineDash([2,5]),a([u,d],"#e5f1f391",1),r.restore()}if((!n.operation||n.inSeam)&&i.guide&&!i.demo&&n.stage<=1){r.save(),r.shadowBlur=2;for(let f=0;f<c.zones;f++)for(let u of[0,1]){let d=Array.from({length:61},(h,m)=>s(c.point(at(m/60,u,f))));a(d,u?"#ffd891df":"#64efcde3",1.85)}r.restore()}if(!n.operation&&i.labels&&!i.demo&&n.stage===0&&!n.hand[0]){let f={mouth:["\u6865\u8840\u7BA1\u7F18","\u9776\u8840\u7BA1\u7F18"],cleft:["\u88C2\u9699\u5DE6\u7F18","\u88C2\u9699\u53F3\u7F18"],chord:["\u74E3\u53F6\u6E38\u79BB\u7F18","\u8171\u7D22\u56FA\u5B9A\u533A"],edge:["\u540E\u53F6","\u524D\u53F6"],band:["\u540E\u74E3\u73AF","\u6210\u5F62\u5E26"]}[l.shape];l.both?(o("\u524D\u53F6\u8131\u5782",c.point(at(.52,0,1)),-92,-62),o("\u540E\u53F6\u8131\u5782",c.point(at(.52,0,0)),95,58)):(o(f[0],c.point(at(c.loop?.51:.12,0)),-80,-55),o(f[1],c.point(at(c.loop?.03:.91,1)),79,52,"#ffdeb2"))}if(!i.demo){if(!n.operation&&n.stage===5&&i.labels&&n.ties.length&&n.residual>.15){let f=c.weakest(),u=c.point(f),d=c.loop?"\u543B\u5408\u53E3\u8584\u5F31\u533A":l.both?f.z?"\u524D\u53F6\u8584\u5F31\u533A":"\u540E\u53F6\u8584\u5F31\u533A":"\u5C40\u90E8\u8D34\u5408\u4E0D\u8DB3";o(d,u,u[0]>0?74:-74,u[1]>0?-50:50,"#ffd29e")}n.stage>=2&&n.stage<5&&i.guide&&(n.hand[n.driver??1]||o("\u957F\u7EBF\u7AEF",n.strandEnd,n.driver===0?-62:62,-42),!n.assisted&&n.stage>=3&&!n.hand[n.support??0]&&o("\u77ED\u7EBF\u5C3E",n.leftTail,n.driver===0?56:-56,42)),!(n.stage===5&&!n.operation||n.operation&&n.hand.some(f=>f?.kind==="receive"))&&e.forEach((f,u)=>{if(!f.tracked&&u!==t&&i.mode==="mouse")return;let[d,h]=s(f.goal),m=u?"#fbe8c6":"#77f8d6";r.save(),r.translate(d,h),r.rotate(f.roll);let x=f.closed?4:7;for(let g of[-1,1])a([[x*g,0],[(x+6)*g,0]],m,1.8),a([[0,x*g],[0,(x+6)*g]],m,1.8);r.restore()})}}function em(n,e,t,i){let s=G("#variants"),r=G("#practiceCards");for(let[o,l,c,f]of[["coronary","cabg","\u51A0\u8109\u642D\u6865","40 \u9636\u6BB5 \xB7 \u5F00\u80F8\u3001\u8F6C\u6D41\u3001\u4E73\u5185\u52A8\u8109\u642D\u6865\u4E0E\u5173\u80F8"],["mitral","mitral","\u4E8C\u5C16\u74E3\u6210\u5F62","41 \u9636\u6BB5 \xB7 \u53CC\u8154\u5F15\u6D41\u3001P2 \u4FEE\u590D\u4E0E\u9010\u5C42\u5173\u95ED"]]){let u=document.createElement("div"),d=document.createElement("a"),h=document.createElement("button"),m=()=>t(o)+"&op="+l;d.href=m(),d.onclick=()=>{d.href=m()},d.innerHTML="<small>\u5168\u7A0B\u81EA\u7531</small><strong>"+c+" \u2197</strong><span>"+f+"</span>",h.append(ji("CirclePlay"),"\u6F14\u793A"),h.setAttribute("aria-label","\u5168\u7A0B\u6F14\u793A \xB7 "+c),h.onclick=()=>location.assign(m()+"&demo=1"),u.append(d,h),G("#fullOps").append(u)}for(let o of Sr){let l=document.createElement("article");l.dataset.id=o.id;let c=document.createElement("a"),f=()=>t(o.id)+"&case="+o.key;c.href=f(),c.onclick=()=>{c.href=f()},!n.operation&&i?.key===o.key&&c.classList.add("current"),c.innerHTML='<img alt="" src="'+e.pathname+"scenes/free-"+o.key+'.jpg?v=16"><em>'+(o.id==="coronary"?"\u51A0\u8109\u642D\u6865":"\u4E8C\u5C16\u74E3\u6210\u5F62")+" / \u81EA\u7531\u7F1D\u5408</em><strong>"+o.name+"</strong><span>"+o.note+"</span>";let u=document.createElement("button");u.append(ji("CirclePlay"),"\u6F14\u793A"),u.setAttribute("aria-label","\u89C2\u770B"+o.name+"\u6F14\u793A"),u.onclick=()=>location.assign(f()+"&demo=1"),l.append(c,u),r.append(l)}let a=o=>{G("#filters").hidden=G("#cards").hidden=o!=="guided",r.hidden=o==="guided",Tn("#practiceCards article").forEach(l=>l.hidden=l.dataset.id!==o),Tn("#variants button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.id===o)),gn("#libHint",o==="guided"?"\u6309\u9636\u6BB5\u4E86\u89E3\u5B8C\u6574\u6D41\u7A0B\uFF0C\u9002\u5408\u7B2C\u4E00\u6B21\u4F53\u9A8C\u3002":"\u81EA\u7531\u9009\u62E9\u8FDB\u51FA\u9488\u4F4D\u7F6E\u548C\u987A\u5E8F\uFF0C\u6309\u5B9E\u9645\u624B\u52BF\u8BA1\u7B97\u5F20\u529B\u4E0E\u8D34\u5408\u3002")};for(let[o,l]of[["coronary","\u51A0\u8109\u642D\u6865 \xB7 6"],["mitral","\u4E8C\u5C16\u74E3\u6210\u5F62 \xB7 6"],["guided","\u5168\u7A0B\u5F15\u5BFC \xB7 7"]]){let c=document.createElement("button");c.dataset.id=o,c.textContent=l,c.onclick=()=>a(o),s.append(c)}a(n.operation?n.id:i?.id||"guided")}var im=(n,e,t=[])=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t.length&&t.forEach(s=>{let r=im(...s);i.appendChild(r)}),i},zu=([n,e,t])=>im(n,e,t);var tt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Vu=["svg",tt,[["path",{d:"M20 6 9 17l-5-5"}]]];var Gu=["svg",tt,[["path",{d:"m6 9 6 6 6-6"}]]];var Hu=["svg",tt,[["path",{d:"m18 15-6-6-6 6"}]]];var Vl=["svg",tt,[["circle",{cx:"12",cy:"12",r:"10"}],["polygon",{points:"10 8 16 12 10 16 10 8"}]]];var Wu=["svg",tt,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var qu=["svg",tt,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var Xu=["svg",tt,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Yu=["svg",tt,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Zu=["svg",tt,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var Ju=["svg",tt,[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]]];var Ku=["svg",tt,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var $u=["svg",tt,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var ju=["svg",tt,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var Qu=["svg",tt,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var eh=["svg",tt,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var th=["svg",tt,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var nh=["svg",tt,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var ih=["svg",tt,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var sh=["svg",tt,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var rh=["svg",tt,[["path",{d:"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"}],["path",{d:"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"6.5",cy:"9.5",r:".5",fill:"currentColor"}]]];var ah=["svg",tt,[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]]];var oh=["svg",tt,[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]]];var lh=["svg",tt,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];var ch=["svg",tt,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var Ex={ChevronDown:Gu,ChevronUp:Hu,CirclePlay:Vl,Video:lh,VideoOff:oh,Keyboard:Ju,Maximize:$u,Minimize:ju,Timer:ah,Crosshair:Wu,Mouse:Qu,Scan:ih,Play:th,Pause:eh,RotateCcw:nh,Focus:Yu,Tags:rh,SlidersHorizontal:sh,EyeOff:qu,Eye:Xu,X:ch,LockKeyhole:Ku,Check:Vu,Hand:Zu},ji=n=>zu(Ex[n]),G=n=>document.querySelector(n),Tn=n=>Array.from(document.querySelectorAll(n)),Tr=n=>String(n).padStart(2,"0"),yo=n=>Tr(Math.floor(n/60))+":"+Tr(Math.floor(n%60)),sm=()=>Tn("[data-i]").forEach(n=>n.replaceWith(ji(n.dataset.i)));function bo(n,e,t=""){let i=G(n);if(i.replaceChildren(ji(e)),t){let s=document.createElement("span");s.textContent=t,i.append(s)}}function rm(n,e){let t="url(#steel"+e+")",i={blade:'<path fill="#ddd" d="M56 15H77L98 27Q76 30 61 23Z"/>',saw:'<path fill="#cad7dc" d="M56 9H78L82 15H97V18H92V34H86V18H61Z"/>',grasp:'<path d="M60 18L72 12 95 9Q100 10 96 13L73 17 66 20M60 22L72 28 95 31Q100 30 96 27L73 23 66 20" stroke-width="2.6" stroke="'+t+'"/>',stabilizer:'<path stroke="'+t+'" stroke-width="6" d="M56 20H71M71 8V32M93 8V32M71 10Q81 4 93 10"/><path d="M67 8V32M89 8V32" stroke="#89c8c3" stroke-width="2"/>',needle:'<path d="M58 20L86 15M58 20L86 25" stroke-width="4" stroke="'+t+'"/><path d="M84 16C100 6 103 25 91 28" stroke="#fff"/>',hook:'<path fill="#d6d4c9" d="M46 14L77 18 77 22 46 26Z"/><path d="M77 20H93Q99 20 96 26L92 28" stroke="#eee" stroke-width="2.8"/>',clip:'<path d="M58 20L75 12H95M58 20L75 28H95" stroke="'+t+'" stroke-width="6"/>',scissors:'<path d="M58 20L94 7 91 12 61 22 92 28 97 33Z" fill="#e5e6e8"/>',catheter:'<path d="M55 20H73Q85 20 95 10" stroke="#82d8cd" stroke-width="3"/><path stroke="#ddd" stroke-width="4" d="M90 14L96 10"/>',probe:'<path stroke="#dde3e6" stroke-width="3" d="M61 20H94"/><circle fill="#def" cx="94" cy="20" r="3"/>',bag:'<ellipse cx="80" cy="20" rx="17" ry="12" stroke="#adced9" stroke-width="2" fill="#b6d1de55"/>',suction:'<rect x="53" y="15" width="41" height="10" fill="'+t+'"/>'};return'<svg viewBox="0 0 102 40" fill="none"><defs><linearGradient id="steel'+e+'" x2="0" y2="1"><stop stop-color="#818489"/><stop offset=".34" stop-color="#fffdf8"/><stop offset=".66" stop-color="#666970"/><stop offset="1" stop-color="#c2c5c8"/></linearGradient></defs><path d="M1 14H42V26H1" fill="#545760"/><path d="M1 17H40" stroke="#898d93" stroke-width="2"/><rect x="32" y="14" width="31" height="12" rx="3" fill="'+t+'"/><path d="M35 14V26M56 14V26" stroke="#34363a"/>'+i[n]+"</svg>"}function am(n){let e=G("#overlay"),t=e.getContext("2d"),i="#66ffdb",s="#a4d5ff";function r(l,c,f,u,d=2,h){t.beginPath(),t.arc(l,c,f,0,Math.PI*2),h&&(t.fillStyle=h,t.fill()),u&&(t.strokeStyle=u,t.lineWidth=d,t.stroke())}function a(l,c,f=1.5){t.beginPath();for(let u of l)t.lineTo(...u);t.strokeStyle=c,t.lineWidth=f,t.stroke()}function o(l,c,f,u,d=i){let[h,m]=n.screen(c),{width:x,height:g}=n.rect(),p=h+f,_=m+u;t.font="500 13px system-ui";let y=t.measureText(l).width+22;p-y/2<0||p+y/2>x||_<16||_>g-16||(a([[h,m],[h+f*.64,_],[p,_]],d,1.2),r(h,m,3,"#fff",1,d),t.beginPath(),t.roundRect(p-y/2,_-14,y,28,7),t.fillStyle="#0b1115ed",t.fill(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=d,t.fillText(l,p,_))}return(l,c,f,u,d)=>{let{width:h,height:m}=n.rect(),x=Math.min(devicePixelRatio,2);if((e.width!==Math.round(h*x)||e.height!==Math.round(m*x))&&(e.width=Math.round(h*x),e.height=Math.round(m*x),t.setTransform(x,0,0,x,0,0)),t.clearRect(0,0,h,m),l.done||u.hidden)return;if(t.lineCap="round",t.lineJoin="round",t.shadowColor="#0009",t.shadowBlur=4,l.free)return Qp(l,c,f,u,n.screen,t,a,o);let{step:g}=l;if(l.id){if(u.labels||u.demo&&g.phase===0)for(let p of l.tags)o(...p)}else(u.labels||u.demo&&g.kind==="identify")&&(o("\u809D\u810F",[-2.23,.48,.24],-84,-49),g.phase<4&&o("\u80C6\u56CA",ke([-.13,.69,1.5],[-1.15,1.2,1.5],l.progress("lift")),-114,-34),l.progress("open")>.84&&(o("\u80C6\u56CA\u7BA1",Pt(l.branch(0),.68),-94,61),o("\u80C6\u56CA\u52A8\u8109",Pt(l.branch(1),.71),56,-64),o("\u4E3B\u80C6\u7BA1 \xB7 \u4FDD\u62A4",po[2],110,42,"#ffb190")));if(u.guide&&!u.demo&&l.canSupport&&c[0].name===(l.supportTool||"grasp")&&(c.every(p=>p.tracked)||u.mode==="keyboard"||u.mode==="hybrid")&&!l.traction){let[p,_]=n.screen(l.supportPoint);r(p,_,16,i,1.5,"#0519176e"),t.save(),t.font="600 12px system-ui",t.textBaseline="middle",t.textAlign="center",t.fillStyle=i,t.fillText("L",p-23,_),t.restore()}if(u.guide&&!u.demo&&!l.searching&&g.kind!=="identify"){let[p,_]=n.screen(l.target),b=ut(l.target,c[f].pos)<.29&&g.side===f?i:"#fff";if(l.sewing&&l.stitchStage===2&&!l.assisted){let M=l.supportPoint,[T,v]=n.screen(M),A=n.screen([M[0]-.65,M[1]-.1,M[2]+.08]);t.setLineDash([5,5]),a([[T,v],A],i,2),t.setLineDash([]);let C=Math.atan2(A[1]-v,A[0]-T);t.save(),t.translate(...A),t.rotate(C),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}if(g.path.length>1){let M=l.path,T=[l.target,...M.filter((L,D)=>D/(M.length-1)>l.fraction)].map(n.screen);t.setLineDash([4,7]),t.lineDashOffset=-d*13,a(T,"#cefff5dc",1.8),t.setLineDash([]);let v=l.sewing&&l.stitchStage===1?Math.min(6,T.length-1):T.length-1,[A,C]=T[v],[w,R]=T[v-1]||[p,_],P=Math.atan2(C-R,A-w);t.save(),t.translate(A,C),t.rotate(P),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}let S=2+2*Math.cos(d*4);r(p,_,17+S,i+"90",1.25,"#29b59f28"),r(p,_,12,b,2),r(p,_,2.6,null,0,i),g.hold&&l.fraction&&(t.beginPath(),t.arc(p,_,16,-Math.PI/2,(l.fraction*2-.5)*Math.PI),t.strokeStyle=i,t.lineWidth=4,t.stroke())}c.forEach((p,_)=>{if(!p.tracked&&!(u.guide&&!u.demo&&(u.mode==="keyboard"||u.mode==="hybrid"&&!_)))return;let[y,b]=n.screen(p.pos);r(y,b,p.closed?6:10,_?s:i,2.2,"#080d1466"),r(y,b,2,null,0,"white")})}}var tn=n=>Math.round(100*n)+"%",Mo=n=>n?"\u53F3":"\u5DE6",Ht=(n,e)=>{let t=G(n);t.textContent!==e&&(t.textContent=e)},Cx={locate:["\u6CBF\u524D\u964D\u652F\u9009\u9776\u533A","\u6CBF\u5FC3\u8868\u8840\u7BA1\u5411\u5FC3\u5C16\u6ED1\u52A8\u63A2\u9488\u3002\u8D8A\u8FC7\u4E2D\u6BB5\u540E\u81EA\u9009\u677E\u624B\u4F4D\u7F6E\uFF0C\u5F71\u54CD\u5DE5\u4F5C\u89D2\u5EA6\u4E0E\u5C40\u90E8\u640F\u52A8\u3002"],access:["\u7275\u5F00\u5DE6\u623F\u5207\u53E3","\u5939\u4F4F\u5DF2\u5207\u5F00\u5DE6\u623F\u7684\u7275\u5F15\u7EBF\u5411\u53F3\u4E0A\u62C9\u5F00\uFF0C\u5207\u6362\u5230\u623F\u5185\u9759\u6001\u672F\u91CE\u3002"],review:["\u89C2\u5BDF\u590D\u8DF3\u4E0E\u704C\u6CE8","\u63A2\u9488\u4ECE\u6807\u6CE8\u5904\u5411\u5FC3\u5C16\u65B9\u5411\u626B\u8FC7\uFF0C\u89C2\u5BDF\u5FC3\u8868\u8FD0\u52A8\u548C\u4FEE\u590D\u533A\u57DF\u3002"],dry:["\u6E05\u7406\u5FC3\u623F\u5207\u7F18","\u5DE6\u624B\u5438\u9664\u5207\u53E3\u9644\u8FD1\u7684\u79EF\u6DB2\uFF0C\u6DB2\u9762\u56DE\u843D\u540E\u677E\u5F00\uFF0C\u518D\u51C6\u5907\u6392\u6C14\u3002"],expose:["\u7275\u5F00\u4E24\u4FA7\u7EC4\u7EC7","\u5206\u522B\u5939\u4F4F\u5DE6\u53F3\u4E24\u4FA7\u7684\u7EC4\u7EC7\u8FB9\u7F18\u5411\u5916\u62C9\u5F00\u3002\u4E24\u624B\u53EF\u540C\u65F6\u7275\u5F00\uFF0C\u4E5F\u53EF\u4EE5\u5148\u540E\u64CD\u4F5C\u3002"],stabilize:["\u653E\u7A33\u652F\u67B6\uFF0C\u6E38\u79BB\u6865\u6BB5","\u5C06\u5DE6\u4FA7\u7A33\u5B9A\u81C2\u5411\u53F3\u4E0B\u653E\u7A33\u3002\u5939\u4F4F\u6865\u6BB5\u7CFB\u5E26\u5411\u5DE6\u4E0B\u7275\u5F15\uFF0C\u89C2\u5BDF\u5C40\u90E8\u89D2\u5EA6\u3002"],open:["\u6CBF\u9776\u7BA1\u6253\u5F00\u5207\u53E3","\u53F3\u624B\u5939\u4F4F\u8840\u7BA1\u4E0B\u7AEF\u7684\u6697\u7EBF\uFF0C\u6CBF\u957F\u8F74\u5411\u53F3\u4E0A\u62D6\u5F00\u3002\u5DE6\u94B3\u53EF\u7275\u5F15\u652F\u6491\uFF0C\u504F\u79BB\u7BA1\u58C1\u4F1A\u51FA\u8840\u3002"],seat:["\u5C06\u6865\u6BB5\u79FB\u81F3\u5F00\u53E3","\u5939\u4F4F\u6865\u7AEF\u5411\u4E0B\u62D6\u5230\u5F00\u53E3\u4E2D\u592E\uFF0C\u6CE8\u610F\u4E24\u4FA7\u9519\u4F4D\u3002"],survey:["\u5206\u522B\u7275\u8D77\u524D\u540E\u53F6","\u7528\u63A2\u9488\u5939\u4F4F\u524D\u540E\u53F6\u6E38\u79BB\u7F18\uFF0C\u5206\u522B\u5411\u4E0A\u548C\u5411\u4E0B\u7275\u8D77\uFF0C\u89C2\u5BDF\u5C40\u90E8\u9686\u8D77\u3002"],anchor:["\u7275\u51FA\u9884\u7F6E\u7EBF\u73AF","\u5C06\u8171\u7D22\u7EBF\u73AF\u4ECE\u5DE6\u4E0B\u65B9\u7684\u56FA\u5B9A\u7AEF\u62C9\u5411\u540E\u53F6\u4E2D\u592E\u3002"],adjust:["\u8C03\u8282\u4E24\u6839\u7EBF\u5C3E","\u5206\u522B\u5939\u4F4F\u4E24\u6839\u7EBF\u5C3E\u5411\u5916\u62C9\u5F00\uFF0C\u4FDD\u6301\u4E24\u4FA7\u8BFB\u6570\u63A5\u8FD1\uFF0C\u7EA6\u5728\u6761\u5E26\u4E2D\u90E8\u677E\u5F00\u3002"],flow:["\u4F9D\u6B21\u677E\u5F00\u4E24\u6761\u963B\u65AD\u5E26","\u5148\u5C06\u9776\u7BA1\u4FA7\u7684\u84DD\u5E26\u5411\u5DE6\u4E0B\u62C9\uFF0C\u518D\u5411\u53F3\u4E0A\u677E\u5F00\u6865\u6BB5\u4FA7\u3002\u89C2\u5BDF\u543B\u5408\u53E3\u6E17\u6F0F\u3002"],saline:["\u5411\u74E3\u53E3\u6CE8\u6C34","\u53F3\u624B\u5C06\u6CE8\u6C34\u7BA1\u79FB\u5230\u74E3\u53E3\uFF0C\u6301\u7EED\u6309\u4F4F\u81F3\u6DB2\u9762\u5347\u8D77\u3002\u677E\u5F00\u540E\u89C2\u5BDF\u6B8B\u4F59\u95F4\u9699\u3002"],clear:["\u6E05\u9664\u6B8B\u4F59\u79EF\u6DB2","\u5DE6\u4FA7\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\u6301\u7EED\u6309\u4F4F\uFF0C\u6DB2\u9762\u56DE\u843D\u540E\u677E\u5F00\u3002\u4ECD\u6709\u6E17\u6F0F\u53EF\u8FD4\u56DE\u8865\u7F1D\u3002"],close:["\u677E\u5F00\u4E24\u4FA7\u7275\u5F00\u7F18","\u5939\u4F4F\u4E24\u4FA7\u7275\u5F00\u7F18\uFF0C\u5206\u522B\u5F80\u4E2D\u95F4\u9001\u56DE\uFF0C\u677E\u5F00\u540E\u8F6C\u5165\u80F8\u9AA8\u56FA\u5B9A\u3002"]};function Rx(n,e){if(n.device){let r=n.handles.find(a=>!si(a));return[r?r.label+" \xB7 "+({hold:"\u6301\u7EED\u6309\u4F4F",cut:"\u6CBF\u7EC4\u7EC7\u79FB\u52A8",circle:"\u7ED5\u884C\u4E00\u5708",seat:"\u5BF9\u4F4D",dial:"\u8C03\u8282\u6D41\u91CF"}[r.kind]||"\u5939\u6301\u62D6\u52A8"):Hs[n.phase][0],n.swapped?Lu(n).replace(/[左右](?=手|钳|剪)/g,a=>a==="\u5DE6"?"\u53F3":"\u5DE6"):Lu(n)]}if(n.drainMode)return["\u5438\u5F15\u4E0E\u538B\u8FEB","\u5DE6\u624B\u6309\u4F4F\u79EF\u6DB2\uFF0C\u53F3\u624B\u53EF\u5939\u4F4F\u51FA\u8840\u5904\u3002V \u6362\u56DE\u6301\u9488\u94B3\u3002"];if(n.testing&&yi(n))return n.test<1.3?["\u8D1F\u8377\u89C2\u5BDF","\u7B49\u5F85\u8BD5\u9A8C\u8D1F\u8377\u7A33\u5B9A\uFF0C\u89C2\u5BDF\u5C40\u90E8\u6E17\u6F0F\u548C\u5BF9\u5408\u3002"]:n.sealed?["\u590D\u67E5\u901A\u8FC7","\u6309 T \u6E05\u573A\uFF0C\u6216\u8FD4\u56DE\u4FEE\u590D\u533A\u8C03\u6574\u3002\u7ED3\u679C\u53EA\u53CD\u6620\u6A21\u62DF\u72B6\u6001\u3002"]:["\u4ECD\u6709\u8584\u5F31\u533A","\u6309\u53F3\u4E0B\u65B9\u8FD4\u4FEE\u952E\uFF0C\u539F\u6709\u9488\u811A\u4F1A\u4FDD\u7559\u3002\u590D\u67E5\u65F6\u53EF\u89C2\u5BDF\u6B8B\u4F59\u4FE1\u53F7\u3002"];if(!n.inSeam)return Cx[n.phase]||[$i[n.phase],"\u89C2\u5BDF\u5F53\u524D\u672F\u91CE"];let t=Mo(n.driver),i=Mo(n.support),s=n.working;if(n.skinSeam&&n.stage===0&&n.ties.length&&!n.mayContinue)return["\u68C0\u67E5\u5207\u7F18","\u7EE7\u7EED\u8865\u7F1D\u76AE\u80A4\u7A7A\u9699\uFF0C\u5F85\u8D34\u5408\u5145\u5206\u540E\u6309 T \u590D\u6838\u3002"];if(n.phase==="closure"&&n.stage===0&&n.ties.length&&!n.mayContinue)return["\u7EE7\u7EED\u8865\u7F1D","\u5207\u53E3\u4ECD\u6709\u8584\u5F31\u533A\u57DF\u3002\u6CBF\u95F4\u9699\u8865\u7F1D\uFF0C\u6216\u7528 V \u5207\u6362\u5668\u68B0\u538B\u8FEB\u548C\u5438\u5F15\u3002"];if(n.stage===0)return[t+"\u94B3"+(n.pending.length?"\u7EED\u9488":"\u9009\u70B9\u8FDB\u9488"),(n.ties.length&&!n.pending.length?"\u53EF\u7EE7\u7EED\u8865\u7F1D\uFF0C\u6309 T \u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5\u3002":"")+"\u6309\u4F4F"+t+"\u94B3\uFF0C\u4EFB\u9009\u4E00\u4FA7\u8FB9\u7F18\u8DE8\u5411\u53E6\u4E00\u4FA7\u3002"+(e?"\u7A7F\u51FA\u540E\u5148\u4E0D\u8981\u677E\u5F00\u3002":"\u677E\u5F00\u7531\u53E6\u4E00\u94B3\u63A5\u9488\u3002")];if(n.stage===1)return s.b?n.hand[n.support]?.kind==="receive"?["\u4E24\u94B3\u5171\u540C\u6301\u9488","\u4FDD\u6301"+i+"\u94B3\u5939\u6301\uFF0C\u677E\u5F00"+t+"\u94B3\u3002"]:[i+"\u94B3\u63A5\u9488",e?"\u4FDD\u6301"+t+"\u94B3\u5939\u6301\uFF0C"+i+"\u94B3\u5728\u51FA\u9488\u5904\u5939\u4F4F\u540C\u4E00\u6839\u9488\uFF0C\u518D\u677E\u5F00"+t+"\u94B3\u3002F \u53EF\u627E\u56DE\u9732\u51FA\u7684\u9488\u7AEF\u3002":"\u677E\u5F00"+t+"\u94B3\uFF0C\u8F85\u52A9\u94B3\u4F1A\u63A5\u9488\u3002"]:["\u5F27\u9488\u7A7F\u884C","\u4FDD\u6301\u5939\u6301\uFF0C\u8D8A\u8FC7\u5BF9\u4FA7\u7EC4\u7EC7\u8FB9\u7F18\uFF0C\u7B49\u5F85\u9488\u5C16\u9732\u51FA\u3002"];if(n.stage===2)return[t+"\u94B3\u5411\u5916\u62BD\u7EBF","\u7528"+t+"\u94B3\u5939\u6301\u9488\u7AEF\u5411\u5916\u62C9\uFF0C\u62BD\u51FA\u957F\u7EBF\u540E\u677E\u624B\u3002\u53EF\u6309 N \u8FDE\u7EED\u7F1D\u4E0B\u4E00\u9488\u3002"];if(n.stage===3){let r=s.throws[0],a=r?(r.sign>0?"\u987A\u65F6\u9488":"\u9006\u65F6\u9488")+"\u4E00\u5708":"\u4E24\u5708";return[r?"\u53CD\u5411\u9501\u7ED3 \xB7 "+a:"\u8FDE\u7EED\u7F1D\u5408\u6216\u7ED5\u4E24\u5708",(r?"":"N \u7EED\u9488\u3002")+(e?"\u5148\u7528"+i+"\u94B3\u5939\u4F4F\u77ED\u5C3E\uFF0C":"\u77ED\u5C3E\u81EA\u52A8\u5939\u6301\uFF0C")+"\u7528"+t+"\u94B3\u5E26\u957F\u7EBF\u7ED5"+i+"\u94B3"+a+"\u3002"]}return["\u53CC\u7AEF\u5BF9\u62C9 \xB7 "+tn(n.force),(e?"\u4E24\u624B\u540C\u65F6\u5411\u4E24\u4FA7\u62C9\u5F00":"\u6301\u7EBF\u94B3\u5411\u5916\u62C9\u5F00")+"\uFF0C\u5F20\u529B\u8FDB\u5165\u7EFF\u8272\u533A\u57DF\u540E\u677E\u624B\u3002\u8FC7\u5EA6\u7275\u62C9\u4F1A\u635F\u4F24\u7EC4\u7EC7\u3002"]}function tm(n,e){let[t,i]=Rx(n,e.demo||!n.assisted),s=n.working,r=n.state,a=n.route.indexOf(n.phase);Ht("#phaseId","\u5168\u7A0B\u81EA\u7531  /  "+String(a+1).padStart(2,"0")+"  /  "+n.route.length),Ht("#phaseName",$i[n.phase]),G("#segments").dataset.key!==n.phase&&(G("#segments").dataset.key=n.phase,G("#segments").innerHTML=n.route.map((d,h)=>'<span title="'+$i[d]+'" class="'+(h<=a?"filled":"")+'"></span>').join("")),Ht("#title",t),Ht("#hint",i),Ht("#taskMeta span",(e.demo?"\u53CC\u624B\u6F14\u793A":"\u81EA\u7531\u64CD\u4F5C")+" \xB7 "+(n.inSeam?Mo(n.driver)+"\u624B\u4E3B\u63A7":tn(n.measure))),Ht("#inputHint",e.mode==="keyboard"?"\u7A7A\u683C / Enter \u5939\u6301 \xB7 F \u627E\u56DE\u5668\u68B0":e.mode==="camera"?"\u634F\u5408\u5939\u6301 \xB7 K \u6821\u51C6":e.mode==="hybrid"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 \u9F20\u6807 \xB7 F \u5B9A\u4F4D":"\u6309\u4F4F\u62D6\u52A8 \xB7 1 / 2 \u6362\u624B \xB7 F \u5B9A\u4F4D");let o=G("#exchange");o.hidden=!(n.inSeam&&!n.working&&!n.drainMode||n.device&&n.instructions[0]!==n.instructions[1]),o.disabled=n.hand.some(Boolean),Ht("#score",n.all.length+n.pending.length+" \u9488"),Ht("#signalLabel",n.testing?"\u6B8B\u4F59\u4FE1\u53F7":n.inSeam?"\u5C40\u90E8\u8D34\u5408":"\u64CD\u4F5C\u8FDB\u5EA6"),Ht("#result",tn(n.testing?n.residual:n.measure));let l="\u63A5\u9488 "+n.handoffs+" \u6B21\u3000\xB7\u3000\u7EBF\u7ED3 "+n.knots+" \u7EC4";n.phase==="adjust"?l="\u5DE6\u5C3E "+tn(r.cordL)+"\u3000\xB7\u3000\u53F3\u5C3E "+tn(r.cordR):n.phase==="flow"?l="\u9776\u7BA1 "+tn(r.distal)+"\u3000\xB7\u3000\u6865\u6BB5 "+tn(r.proximal):n.phase==="saline"?l="\u74E3\u53F6 "+tn(n.sites[0].m.seal)+"\u3000\xB7\u3000\u6210\u5F62\u5E26 "+tn(n.sites[1].m.seal):n.stage===3||n.stage===4?l="\u7ED5\u7EBF "+(Math.abs(s.angle)/Qe).toFixed(1)+" / "+(s.throws.length?1:2)+" \u5708\u3000\xB7\u3000"+(s.throws.length?"\u9501\u7ED3":"\u9996\u7ED3"):n.stage===2?l=Mo(n.driver)+"\u94B3\u63A5\u9488\u3000\xB7\u3000\u62BD\u7EBF "+tn(s.take):n.pending.length&&(l="\u8FDE\u7EED\u7EBF "+n.pending.length+" \u9488\u3000\xB7\u3000\u5F85\u9501\u7ED3");let c=n.pump;if(n.device){let d=n.handles;l="\u5DF2\u5B8C\u6210 "+d.filter(si).length+" / "+d.length+"\u3000\xB7\u3000\u635F\u4F24 "+n.risks+" \u6B21",["pump","wean"].includes(n.phase)&&(l="\u5F15\u6D41 "+tn(c.drain)+" \xB7 \u56DE\u8F93 "+tn(c.return)),(n.phase==="air"||n.phase==="recover")&&(l="\u6B8B\u4F59\u6C14\u6CE1 "+tn(c.air)+" \xB7 \u8282\u5F8B "+tn(c.rhythm))}Ht("#opDetail",l),Tp(n,G("#flowHistory"),G("#flowCaption")),Ht("#circuitMode",c.alarm?"\u5FAA\u73AF\u652F\u6301\u504F\u4F4E":c.cross>.85?n.stopped?"\u963B\u65AD \xB7 \u505C\u640F\u4FDD\u62A4":"\u4E3B\u52A8\u8109\u963B\u65AD":c.flow>.02?"\u4F53\u5916\u5FAA\u73AF":"\u81EA\u4E3B\u5FAA\u73AF"),Ht("#circuitStatus","\u6CF5 "+tn(c.flow)+"  /  \u5FC3 "+tn(c.output)),Ht("#reservoir","\u50A8\u8840 "+tn(c.level)),G("#perfusion").classList.toggle("low",c.delivery<.56||c.level<.15||c.level>.9),G("#perfusion").style.setProperty("--pump",tn(c.flow)),G("#perfusion").style.setProperty("--native",tn(c.output)),G("#perfusion").style.setProperty("--level",tn(c.level)),G("#continueLine").hidden=!n.inSeam,G("#continueLine").disabled=n.stage!==3||s.throws.length>0||Math.abs(s.angle)>.45,G("#remove").hidden=!n.inSeam,G("#remove").disabled=!s&&!n.pending.length&&!n.ties.length,Ht("#remove",s?"\u9000\u9488":n.pending.length?"\u64A4\u56DE\u672B\u9488":"\u62C6\u4E00\u7EC4\u7EBF"),G("#inspect").hidden=!(n.inSeam||n.testing),G("#inspect").disabled=!n.mayContinue,Ht("#inspect",{dermis:"\u5207\u53E3\u590D\u6838",closure:"\u5168\u5FC3\u590D\u67E5",leaf:"\u8C03\u8282\u8171\u7D22",seam:"\u5206\u6BB5\u8BD5\u6D41",band:"\u6CE8\u6C34\u590D\u67E5"}[n.phase]&&!n.returnToTest?$i[n.route[a+1]]+" \xB7 T":n.testing?"\u6E05\u573A \xB7 T":"\u518D\u6B21\u590D\u67E5 \xB7 T"),G("#suck").hidden=!n.inSeam,Ht("#suck",n.drainMode?"\u6362\u56DE\u6301\u9488\u94B3":"\u5438\u5F15 \xB7 V");let f=n.testing||n.phase==="clear";G("#rework").hidden=!f&&n.phase!=="dry",Ht("#rework",n.phase==="dry"?"\u8FD4\u4FEE\u5207\u53E3":n.cor?"\u8FD4\u4FEE\u543B\u5408\u53E3":"\u8FD4\u4FEE\u74E3\u53F6"),G("#reband").hidden=G("#readjust").hidden=n.cor||!f,G("#tensile").hidden=G("#forceBox").hidden=!n.inSeam;let u=G("#workshop");u.dataset.phase!==n.phase&&(u.dataset.phase=n.phase),Ht("#phys",n.cor?r.foot>.78?"\u5C40\u90E8\u7A33\u5B9A":"\u5FC3\u8868\u640F\u52A8":n.stopped?n.closing?"\u5FC3\u623F\u5207\u7F18":"\u74E3\u53F6\u4FEE\u590D":"\u5FC3\u8868\u640F\u52A8"),n.stopped&&Ht("#phys","\u505C\u640F\u4FDD\u62A4"),n.phase==="review"&&Ht("#phys",n.cor?"\u6865\u8840\u7BA1\u8BD5\u6D41":"\u5BF9\u5408\u590D\u67E5"),n.chest&&Ht("#phys",n.skinSeam?"\u76AE\u80A4\u7F1D\u5408":"\u80F8\u58C1"),n.closing&&Ht("#phys","\u5FC3\u623F\u5207\u7F18"),n.phase==="adjust"&&Ht("#phys","\u4E24\u4FA7\u7EBF\u5C3E"),e.mode==="camera"&&Ht("#camTip",t+" \xB7 \u5F20\u624B\u677E\u5F00\uFF0C\u634F\u5408\u5939\u6301")}function nm(n,e,t){if(!(e.demo||!e.labels)){if(n.inSeam){n.stage===1&&n.working.b&&n.hand[n.support]?.kind!=="receive"&&t(Mo(n.support)+"\u94B3\u63A5\u9488",n.catchPoint,n.support?83:-83,-53,"#ffd796"),n.stage===0&&!n.hand.some(Boolean)&&t({seam:"\u543B\u5408\u53E3",leaf:"\u540E\u53F6 P2",band:"\u6210\u5F62\u5E26",dermis:"\u76AE\u80A4\u5207\u7F18",closure:"\u5FC3\u623F\u5207\u7F18"}[n.phase],n.m.point({u:.25,l:0,z:0}),-78,-55);return}if(n.testing&&yi(n)&&!n.sealed){let i=n.sites.slice().sort((s,r)=>s.m.seal-r.m.seal)[0].m;t("\u8584\u5F31\u533A",i.point(i.weakest()),68,-41,"#ffd796");return}for(let i of n.handles){if(n.hand.some(a=>a?.grip?.id===i.id))continue;let s=i.point[0]<0?-71:71,r=n.device?si(i):n.phase==="close"?i.value<.15:i.value>.8;t(i.label,i.point,s,i.point[1]>.77?44:-44,r?"#8db5aa":"#9cffdf")}}}function om(n,e,t){document.body.classList.add("operation"),G("#segments").hidden=!1,G("#perfusion").hidden=!1,G("#review").hidden=!1,G("#review").textContent="\u4E2D\u6B62\u590D\u76D8",G("#opDetail").hidden=!1,G("#guide span").textContent="\u8FB9\u7EBF",G("#freeHelp").innerHTML='<h3>\u5168\u7A0B\u81EA\u7531\u64CD\u4F5C</h3><div class="intro">\u6B63\u4E2D\u5F00\u80F8\u3001\u4F53\u5916\u5FAA\u73AF\u3001\u505C\u640F\u4FEE\u590D\u3001\u590D\u8DF3\u64A4\u673A\uFF0C\u76F4\u81F3\u5206\u5C42\u5173\u80F8\u3002\u70B9\u51FB\u5DE6\u4E0A\u89D2\u9636\u6BB5\u7F16\u53F7\u53EF\u4ECE\u6F14\u793A\u72B6\u6001\u91CD\u5F00\u4EFB\u610F\u4E00\u6BB5\u3002\u8F6C\u6D41\u63A8\u67C4\u5411\u4E0A\u589E\u52A0\u652F\u6301\u3001\u5411\u4E0B\u51CF\u91CF\u3002\u8377\u5305\u548C\u94A2\u4E1D\u5939\u4F4F\u7EBF\u5C3E\u7ED5\u4E2D\u70B9\u4E00\u5708\uFF0C\u5141\u8BB8\u53CD\u5411\u56DE\u677E\u3002Y \u4EA4\u6362\u5DE6\u53F3\u5668\u68B0\u6216\u66F4\u6362\u8D77\u9488\u624B\u3002\u80F8\u58C1\u53EF\u7528\u7A7A\u95F2\u6293\u94B3\u5728\u7EC4\u7EC7\u4E0A\u4EFB\u610F\u7275\u62C9\u3002\u5404\u73AF\u8282\u4E3A\u6559\u5B66\u7B80\u5316\uFF0C\u672A\u7ECF\u4E34\u5E8A\u9A8C\u8BC1\u3002\u5168\u7A0B\u64CD\u4F5C\u4E2D\uFF0C\u524D\u4E00\u9636\u6BB5\u7684\u9488\u811A\u3001\u7EC4\u7EC7\u53D7\u529B\u548C\u635F\u4F24\u4F1A\u4FDD\u7559\u3002\u5939\u4F4F\u6807\u6CE8\u7684\u7ED3\u6784\uFF0C\u6CBF\u7EC4\u7EC7\u65B9\u5411\u62D6\u52A8\u540E\u677E\u5F00\u3002F \u53EF\u5B9A\u4F4D\u975E\u7F1D\u5408\u5668\u68B0\u6216\u627E\u56DE\u9488\u7AEF\uFF0C\u843D\u9488\u70B9\u81EA\u884C\u51B3\u5B9A\u3002B \u9690\u85CF\u6807\u6CE8\uFF0CG \u9690\u85CF\u8FB9\u7EBF\u3002</div><div class="intro">\u53CC\u624B\u6A21\u5F0F\u4E0B\uFF0C\u4E00\u94B3\u7A7F\u8FC7\u7EC4\u7EC7\u5E76\u4FDD\u6301\u5939\u6301\uFF0C\u53E6\u4E00\u94B3\u5939\u4F4F\u9732\u51FA\u7684\u5F27\u9488\u3002\u539F\u94B3\u677E\u5F00\uFF0C\u7531\u63A5\u9488\u94B3\u5411\u5916\u62C9\u7EBF\u540E\u677E\u5F00\u3002\u9F20\u6807\u6A21\u5F0F\u81EA\u52A8\u63A5\u9488\u3001\u6362\u624B\u548C\u4EE3\u6301\u77ED\u5C3E\u3002N \u4FDD\u7559\u957F\u7EBF\u7EE7\u7EED\u4E0B\u4E00\u9488\u3002\u7ED3\u675F\u4E00\u7EC4\u65F6\uFF0C\u77ED\u5C3E\u94B3\u5939\u4F4F\u4E0D\u653E\uFF0C\u957F\u7EBF\u94B3\u7ED5\u4E24\u5708\uFF0C\u5BF9\u62C9\u81F3\u7EFF\u8272\u677E\u5F00\u3002\u518D\u53CD\u5411\u7ED5\u4E00\u5708\u3001\u5BF9\u62C9\u6536\u7D27\u3002Backspace \u9000\u9488\u6216\u62C6\u7EBF\u3002T \u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5\uFF0CV \u5207\u6362\u5438\u5F15\u3002\u6570\u503C\u5747\u4E3A\u6A21\u62DF\u53CD\u9988\u3002</div>',G("#manual p:nth-of-type(2)").textContent="\u53CC\u624B\u952E\u76D8\u53EF\u4EE5\u5728\u4E3B\u94B3\u4FDD\u6301\u5939\u6301\u65F6\u6309 F\uFF0C\u8BA9\u7A7A\u95F2\u94B3\u79FB\u5230\u9732\u51FA\u7684\u9488\u7AEF\u3002\u6309\u4F4F\u7A7A\u95F2\u94B3\u7684\u5939\u6301\u952E\uFF0C\u518D\u653E\u5F00\u539F\u94B3\u3002",G("#manual p:nth-of-type(5)").textContent="\u4E24\u624B\u634F\u5408\u3001\u677E\u5F00\u53EF\u4EE5\u5148\u540E\u8FDB\u884C\uFF0C\u63A8\u8350\u5F00\u542F\u9501\u5B9A\u5DE6\u53F3\u624B\u3002\u5355\u624B\u6A21\u5F0F\u53EF\u8F85\u52A9\u63A5\u9488\u3002",G("#manual p:nth-of-type(7)").textContent="\u89C2\u770B\u6F14\u793A\u65F6\u53EF\u968F\u65F6\u63A5\u7BA1\u3002\u4E2D\u6B62\u590D\u76D8\u4F1A\u63D0\u524D\u7ED3\u675F\u672C\u6B21\u7EC3\u4E60\u3002",Tn("#manual h3").slice(-1)[0].hidden=!0,Tn("#manual > p").slice(-2).forEach(s=>s.hidden=!0);let i=(s,r)=>G(s).onclick=()=>{n(),r(),e()};i("#exchange",()=>t.swapHands()),i("#continueLine",()=>t.more()),i("#inspect",()=>t.proceed()),i("#rework",()=>t.revise("leaf")),i("#reband",()=>t.revise("band")),i("#readjust",()=>t.revise("adjust")),i("#suck",()=>{t.drainMode=!t.drainMode}),i("#remove",()=>t.undo())}function lm(n,e,t){let{spec:i,m:s}=n;if(!n.automation){let T=i.revision?[.49,.927]:Array.from({length:i.count},(v,A)=>(A+.5)/i.count);n.automation={plan:T,t:0,phase:0,from:t.map(v=>v.goal.slice()),retries:0}}let r=n.automation,a=(T,v,A=0,C=0)=>{let w=t[T];w.goal=v,w.wrist=A,w.depth=C,n.motion(T,v,A,C)},o=T=>{let v=t[T];v.closed=!0,n.down(T,v.goal,v.name,v.wrist,v.depth)},l=T=>{n.release(T),t[T].closed=!1},c=(T=r.phase+1)=>{r.t=0,r.phase=T,r.from=t.map(v=>v.goal.slice())},f=r.plan[n.demoIndex],u=i.both&&f>=.5?1:0;if(f==null){!n.test&&n.stage!==5&&n.examine(!0);for(let T=0;T<2;T++)a(T,ke(r.from[T],n.topic.rest[T],lt(n.test/.85)));n.test>4.8&&(n.final=!0);return}let d=i.both?f*2-u:f,h=at(d-.011,0,u),m=at(d+.011,1,u),x=s.point(h),g=s.point(m),p=s.point(at(s.norm(d+(s.loop?.047:.118)),0,u)),_=Be(p,-.103,.066,.11),y=[1.2,1.38,.48,1.32,1.18,2.5,1.34,.74,1.47];r.t+=e;let b=Y(r.t/y[r.phase]),S=lt(b),M=()=>{r.retries++,n.clearStitch();for(let T of t)T.closed=!1;r.retries>2&&(n.event("\u6F14\u793A\u672A\u80FD\u7A33\u5B9A\u5939\u6301\uFF0C\u8BF7\u624B\u52A8\u7EE7\u7EED",!0),n.final=!0),c(0)};if(r.phase===0){if(a(0,ke(r.from[0],p,lt(b*1.4)),-.39*S),a(1,Be(ke(r.from[1],x,S),0,0,.28*Math.sin(b*Math.PI)),.36*S),b>.76&&!t[0].closed&&o(0),b===1){if(o(1),n.stage!==1)return M();c()}}else if(r.phase===1){a(0,_,-.39+.21*S);let T=ke(x,g,S);if(a(1,Be(T,0,0,-.138*Math.sin(Math.PI*S)),.36+1.08*S),b===1){if(l(1),n.stage!==2)return M();c()}}else if(r.phase===2)a(1,ke(r.from[1],n.strandEnd,S),1.44*(1-S)),b===1&&(o(1),c());else if(r.phase===3){if(a(1,Be(g,.85*S,.19*S,.32*S),-.42*S),a(0,ke(_,p,S),.63*S),b===1){if(l(1),l(0),n.stage!==3)return M();c()}}else if(r.phase===4){let T=n.leftTail;a(0,ke(r.from[0],T,lt(b*2)),.21*S),b>=.51&&!t[0].closed&&(o(0),o(1)),t[0].closed&&a(1,ke(r.from[1],Be(T,.41,0,.04),lt((b-.51)/.49))),b===1&&(r.winding=(n.demoIndex%2?-1:1)*Qe-n.working.angle,c())}else if(r.phase===5){let T=n.leftTail,v=r.winding*S;if(a(0,T,-.22*Math.cos(v)),a(1,Be(T,.41*Math.cos(v),.355*Math.sin(v),.074+.078*Math.sin(v)),.72*Math.sin(v)),b===1){if(n.stage!==4)return M();c()}}else if(r.phase===6){let T=n.leftTail;if(a(0,Be(T,-.338*S,-.09*S,.068*S),-.22-.43*S),a(1,Be(T,.41+.389*S,.073*S,.105*S),.47*S),b===1){let v=n.ties.length;if(l(1),l(0),n.ties.length!==v+1)return M();n.demoIndex++,r.retries=0,n.demoIndex===r.plan.length&&n.pool>.12?(n.demoIndex--,t[0].name="suction",c(8)):c()}}else r.phase===7?(a(0,Be(r.from[0],-.16*S,.07*S,.28*S)),a(1,Be(r.from[1],.15*S,.14*S,.17*S)),b===1&&c(0)):r.phase===8&&(a(0,ke(r.from[0],n.poolPoint,lt(b*2.8))),b>.32&&!t[0].closed&&o(0),b===1&&(l(0),t[0].name="grasp",n.demoIndex++,c()))}var{sin:Vt,cos:xn,exp:Ws,PI:So}=Math,On=[.68,2.18,3.9,5.36],Bn=(n,e=1)=>[.17+e*(.98*xn(n)-.16*Vt(n)),.03+e*(.79*Vt(n)+.107*xn(n)),.45+.042*Vt(3*n)],cm=n=>lt((n-.53)/.47);function Gl(n,e){return n.stitchIndex>e?.8:n.stitchIndex<e?0:n.loads.force}function fh(n){let e=n.progress("unroll"),t=1-e,i=Pt(n.steps.find(m=>m.kind==="unroll").path,e),s=On.map((m,x)=>Gl(n,x)),r=Math.hypot(...n.shift),a=.11*n.recoil+.019*n.drift+.14*(n.mainStep.kind==="pressure"?n.progress("pressure"):0),o=n.residual("gap"),l=n.incident?.site.angle??0,c=n.sewing?On[n.stitchIndex]:0,{contact:f,force:u,shear:d}=n.loads,h=n.sewing&&n.stitchStage===0;return(m,x)=>{let g=.029*Vt(3*m+.53)+.016*Vt(5*m-1.4)+.007*xn(12*m),p=Bn(m,x*(1.22+g*x*x)),_=p[0]-.17,y=p[1]-.03,b=0,S=0,M=0;for(let L=0;L<4;L++){if(!s[L])continue;let D=m-On[L],k=s[L]*Ws(32*(xn(D)-1)-11*(x-.94)**2)*x;b+=k,S+=k*.027*xn(35*D-4*x),M+=k*.062}let T=m-c,v=n.sewing?Ws(48*(xn(T)-1)-35*(x-.864)**2)*x:0,A=v*(.071*u-.032*f),C=v*((h?.169:.071)*u-.082*f+.048*u*xn(49*T-8*x)+.086*f*Vt(21*T)),w=Ws(-((_+.77)**2+y*y)*3.45)*Y(1-b),R=t*(.19*xn(_*11+1.6*y)+.08*Vt(7*_))+e*(.018*Vt(5*m+2*x)+.009*xn(19*m+5*x+Vt(8*m)))*x*x,P=.037*v*(u+f)*xn(42*T+7*x+Vt(9*T));return[i[0]+_*(.19+.81*e+M+A)+n.shift[0]*w-d*v*y,i[1]+y*(.63+.37*e+M+A)+n.shift[1]*w+d*v*_,i[2]+.08+o*.26*x**4*Ws(36*(xn(m-l)-1))+R+P+C+(n.sewing?n.sheet.sample(m,x):0)+.027*Vt(4*_+9*y)+a*(1-x*x)-.135*x*x-.069*b+S+.043*Vt(9*m)*x**4*(1-b)+(n.shift[2]+r*(.17+.11*Vt(25*y+7*_)))*w]}}function qs(n,e,t){let i=Bn(n,e),s=On.reduce((f,u,d)=>f+Gl(t,d)*Ws(26*(xn(n-u)-1)),0),r=Ws(-9*(e-1.18)**2),a=t.sewing?Ws(50*(xn(n-On[t.stitchIndex])-1)-59*(e-1.345)**2):0,{contact:o,force:l,shear:c}=t.loads;return i[2]+=a*(.148*l-.072*o+.04*l*Vt(33*n)+(t.sewing?.47*t.sheet.sample(n,.98):0)),i[0]-=a*c*Vt(n)+.089*s*r*xn(n),i[1]-=.089*s*r*Vt(n)-a*c*xn(n),i[2]+=r*(.042*t.recoil-.045*s+.016*t.drift*Vt(n*3)),i}function fm(n,e){let t=On[e],i=fh(n)(t,.855),s=qs(t,1.39,n);s[2]+=.124;let r=[];for(let a=0;a<=6;a++){let o=a/6,l=ke(i,s,o);l[0]-=.055*Vt(So*o)*Vt(t),l[1]+=.055*Vt(So*o)*xn(t),l[2]+=.052-.181*Vt(So*o),r.push(l)}for(let a=1;a<=6;a++){let o=a/6;r.push([s[0]+.68*o*xn(t)-.27*o*o*Vt(t),s[1]+.68*o*Vt(t)+.27*o*o*xn(t),s[2]+.052+.62*o])}return r}var Qi=class{constructor(e=24){this.n=e}solve(e,t,i,s,r=!1){let a=this.n;(!this.p||r||ut(e,this.p[0])>.45||ut(t,this.p[a])>.55)&&(this.p=Array.from({length:a+1},(u,d)=>{let h=d/a,m=ke(e,t,h);return m[1]-=.56*i*Vt(So*h),m[2]+=.46*i*Vt(So*h),m}),this.old=this.p.map(u=>u.slice()));let{p:o,old:l}=this,c=(ut(e,t)+i)/a,f=Math.max(1,Math.ceil(s*90));for(let u=0;u<f;u++){let d=s/f;for(let h=1;h<a;h++)for(let m=0;m<3;m++){let x=o[h][m];o[h][m]+=(x-l[h][m])*Ws(-7*d)+(m===1?-5.7:m===2?-1.6:0)*d*d,l[h][m]=x}o[0]=e.slice(),o[a]=t.slice();for(let h=0;h<14;h++)for(let m=0;m<a;m++){let x=h%2?a-1-m:m,g=o[x],p=o[x+1],_=Math.hypot(g[0]-p[0],g[1]-p[1],g[2]-p[2])||1e-7,y=(1-c/_)*(x===0||x===a-1?1:.5);for(let b=0;b<3;b++){let S=(p[b]-g[b])*y;x>0&&(g[b]+=S),x+1<a&&(p[b]-=S)}if(x>0){let b=.76-.23*Y(Math.hypot(g[0]-.17,g[1]-.03)-.76);g[2]=Math.max(g[2],Math.min(b,e[2]+x*c*.65,t[2]+(a-x)*c*.65))}}}return o}};var{sin:Ar,cos:dm,PI:wo,hypot:pm}=Math,um=n=>n.slice(0,2),mm=[3.75,3.95,2.65];function Ss(n){let e=Bn(On[n],1.125);return e[2]=1.11,e}function hm(n,e){let[t,i,s]=Ss(n),r=e*2*wo;return[t+.41*dm(r),i+.36*Ar(r),s+.092*Ar(r-.8)+.12*e]}function Er(n,e){let[t,i,s]=Ss(n);return[t-.235-.65*e,i-.04-.1*e,s-.07+.08*e]}function gm(n){let e=n.stitchIndex;if(n.stitchStage===0)return fm(n,e);if(n.stitchStage===1)return Array.from({length:41},(r,a)=>hm(e,a/40));let[t,i,s]=Ss(e);return[hm(e,1),[t+.76,i+.05,s+.12],[t+1.11,i+.12,s+.16]]}function xm(n,e){let t=n.path.map(um),i=um(e),s=t.length-1;if(n.stitchStage===1){let[r,a]=Ss(n.stitchIndex),o=Math.atan2((i[1]-a)/.36,(i[0]-r)/.41),l=o-(n.orbitAngle??n.fraction*2*wo);n.orbitAngle=o;let c=Math.atan2(Ar(l),dm(l));if(c<=0||c>.86)return;let f=Math.max(0,Math.floor(n.fraction*s)-2),u=Math.min(s,Math.ceil(n.fraction*s)+6),d=Ri(i,t.slice(f,u+1)),h=(f+d.t*(u-f))/s;d.distance<.182&&h-n.fraction<.14&&(n.fraction=Math.max(n.fraction,h)),n.fraction>.94&&ut(i,t[s])<.103&&(n.fraction=1)}else{let r=Ri(i,t),a=n.stitchStage===2;if(r.distance<(a?.24:.265)&&r.t-n.fraction<.42){let o=Math.max(n.fraction,r.t);o>.78&&ut(i,t[s])<.103&&(o=1),a&&!n.assisted&&(o=Math.min(o,n.leftPull)),n.fraction=o}}}var To=class{force=0;velocity=0;contact=0;shear=0;pullX=0;pullY=0;lift=0;step(e,t,i,s){let r=e.fraction,a=e.stitchStage,o=e.sewing&&(e.held||e.playing),l=a===0?.53*lt((r-.48)/.52):a===1?.21+.1*Ar(wo*r):.24+.76*lt(r),c=Ss(e.stitchIndex),f=s?.pos||e.target,d=a===2&&o&&!e.needsLeft?Y((ut(i,f)-.73)/1.14):0,h=a===0?Y((ut(f,c)-.51)/.75):d,m=o&&!e.needsLeft?Y(.73*l+.27*h):0,x=f[0]-c[0],g=f[1]-c[1],p=m/Math.max(.35,pm(x,g)),_=s?.roll||0,y=1-Math.exp(-18*t);this.pullX+=(x*p-this.pullX)*y,this.pullY+=(g*p-this.pullY)*y,this.lift+=(m*Y((f[2]-.73)*1.6)-this.lift)*y;let b=o&&a===0?Ar(wo*Y(r*1.88)):0,S=Math.ceil(t*150);for(let M=0;M<S;M++){let T=t/S;this.velocity+=T*(350*(m-this.force)-25*this.velocity),this.force=Y(this.force+T*this.velocity,0,1.08),this.contact+=(b-this.contact)*(1-Math.exp(-26*T));let v=o?(a===1?Ar(r*wo*2)*.065:0)+.054*Ar(_)*(b+m):0;this.shear+=(v-this.shear)*(1-Math.exp(-15*T))}}};function vm(n,e,t){let s=Pt(n,e),r=Pt(n,Math.min(1,e+.0125)),a=r[0]-s[0],o=r[1]-s[1],l=pm(a,o);return l<1e-6?null:Pt(n,e+Math.min(.05,t*.0125/l))}var uh=[{left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",close:"Space",ccw:"KeyQ",cw:"KeyE",in:"KeyZ",out:"KeyX"},{left:"ArrowLeft",right:"ArrowRight",up:"ArrowUp",down:"ArrowDown",close:"Enter",ccw:"KeyJ",cw:"KeyL",in:"KeyU",out:"KeyI"}];function _m({scope:n,c:e,arms:t,opts:i,setGoal:s,press:r,release:a,takeOver:o}){let l=new Set,c=m=>i.mode==="keyboard"||i.mode==="hybrid"&&m===0,f=new Map(uh.flatMap((m,x)=>Object.values(m).map(g=>[g,x]))),u=(m,x)=>{let g=f.get(m);return g===void 0||!c(g)?!1:(x&&i.demo&&o(),x?l.add(m):l.delete(m),uh[g].close===m&&(x?r(g):a(g)),!0)},d=(m,x)=>Number(l.has(m))-Number(l.has(x));function h(m,x){if(l.size)for(let[g,p]of uh.entries()){if(!c(g))continue;let _=t[g],y=!l.has("ShiftLeft")&&!l.has("ShiftRight"),b=d(p.right,p.left),S=d(p.up,p.down),M=d(p.out,p.in),T=d(p.cw,p.ccw),v=y?1:.37;if(T&&(_.wrist=Y((_.wrist||0)+T*m*2.5*v,-2.8,2.8)),!b&&!S&&!M)continue;let A=Math.min(m,.045)*v,C=Math.hypot(b,S)||1;if(!g&&e.sewing&&e.stitchStage===2&&e.traction&&i.guide){let Z=(e.supportPoint[0]-_.goal[0])/.65;s(0,Er(e.stitchIndex,Y(Z-b*A*2.5)),!0);continue}let R=!e.free&&x===g&&e.held&&!e.step.hold&&i.guide&&ut(_.goal,e.target)<.42&&e.path;if(R&&R.length>1&&!M&&(b||S)){let Z=Pt(R,Math.min(1,e.fraction+.0125)),[j,X]=n.screen(e.target),[B,V]=n.screen(Z),ce=Math.hypot(B-j,V-X);if(((B-j)*b+(X-V)*S)/(ce*C)>.45){let _e=vm(R,e.fraction,A*(e.sewing?1.41:1.84));_e&&s(g,_e,!0)}continue}let[P,L]=n.screen(_.goal),D=n.rect(),k=D.height*.52*A/C;_.depth=Y(_.depth+M*1.4*A,-.67,.93);let O=(e.free?e.target[2]:e.canSupport&&!g?e.supportPoint[2]:g===e.step.side?e.target[2]:1.1)+_.depth;s(g,n.world(Y(P+b*k,13,D.width-13),Y(L-S*k,13,D.height-13),O),!0)}}return{tick:h,owns:c,key:u,clear(){l.clear()},modifier(m,x){x?l.add(m):l.delete(m)}}}var{sin:Hl,cos:Ao,exp:Wl,PI:Px,floor:hh}=Math,en=96,Xs=12,ql=en*(Xs+1),Xl=Px*2,Yl=class{h=new Float32Array(ql);speed=new Float32Array(ql);push=new Float32Array(ql);pin=new Float32Array(en);constructor(e){this.sites=e,this.basis=e.map(t=>Array.from({length:en},(i,s)=>{let r=s*Xl/en-t;return[Wl(38*(Ao(r)-1)),Hl(r),Ao(19*r)]}))}step(e,t,i,s,r){if(!s)return;let{h:a,speed:o,push:l,pin:c,basis:f}=this;for(let h=0;h<en;h++){let[m,x,g]=f[e][h],p=h*Xl/en,_=0;for(let v=0;v<e;v++)_+=f[v][h][0];c[h]=Y(_);let y=t.pullX*Ao(p)+t.pullY*Hl(p),b=t.pullY*Ao(p)-t.pullX*Hl(p),S=t.force,M=(r===0?.22:.1)*y+.088*t.lift,T=.055*S*g+b*x*.42;for(let v=1;v<=Xs;v++){let A=v/Xs,C=1.18*A*Ao(p),w=.98*A*Hl(p),R=Wl(-9*((C+.77)**2+w*w)),P=m*Wl(-20*(A-.9)**2)*(M+S*.062+T),L=m*t.contact*Wl(-80*(A-.84)**2);l[h+v*en]=P-.124*L+R*(.31*i[2]-.24*i[0])-.056*c[h]*A**5}}let u=Math.ceil(s*135),d=s/u;for(let h=0;h<u;h++){for(let m=1;m<=Xs;m++)for(let x=0;x<en;x++){let g=x+m*en,p=a[g],_=a[x===0?g+en-1:g-1]+a[x===en-1?g-en+1:g+1]-2*p,y=a[g-en]+(m===Xs?p:a[g+en])-2*p,b=m>=Xs-2?c[x]:0,S=525*_+342*y+191*(l[g]-p)-550*b*p;o[g]+=(S-18.5*o[g])*d}for(let m=en;m<ql;m++)a[m]=Y(a[m]+o[m]*d,-.18,.21)}}sample(e,t){let i=en*(e/Xl-hh(e/Xl)),s=Y(t)*Xs,r=hh(i),a=Math.min(Xs-1,hh(s)),o=a*en+r,l=r===en-1?o-en+1:o+1,c=i-r,f=s-a,{h:u}=this;return(u[o]*(1-c)+u[l]*c)*(1-f)+(u[o+en]*(1-c)+u[l+en]*c)*f}};var{sin:Yt,cos:es,PI:ri,exp:Ys,sqrt:Ix}=Math;var Li=n=>-.1+.14*Yt(4.7*n)+.036*Yt(14*n)+.013*Yt(32*n);function Cr(n,e){let t=Yt(ri*n)**.54*(1.16+.92*n),i=.96-1.57*n+.09*Yt(ri*n),s=-2.34+4.04*n,r=1+.042*es(3*e-3*n)+.027*Yt(6*e+4*n)+.011*es(15*e+8*n),a=.086*Ys(-(Yt((e-Li(n))*.5)**2)*178),o=t*(r-a);return[i+o*Yt(e),s+.28*o*Yt(e),-.14+.76*o*es(e)]}function Ii(n){let e=Cr(n,Li(n));return e[2]+=.112,e}var Zl=Ii(.545),ph=[Zl[0]-.47,Zl[1],Zl[2]+.11],ym=[[-1.3,-.35,.95],[-.78,-.32,.98],[-.3,-.16,.97],[.16,.04,.76]];function Yn(n,e,t,i){let{opening:s,correction:r,tractionAmount:a,shift:o,drift:l=0}=i,c=2*n-1,f=Ix(Math.max(0,1-c*c)),u=Ys(-c*c*10),d=t<0?.088*es(3*ri*c)*f:0,h=t>0?1.04*f-.04:-1.24*f-.04+d,m=(1-r)*u*(1-s),g=-.018-.23*f+.119*Yt(4*c)+.034*Yt(11*c+.4)+t*(.65*s+.16*m)*f+(t<0?d*.91*s:0)-.022*t*f*(1-s),p=(t<0?Ys(-((c+.15)**2)*12):0)*e*e,_=f*l*(.15*t*Yt(ri*e)+.067*es(7*c+t)*e),y=.075*p*Math.hypot(...o)*es(30*c+4*e);return[1.73*c+.083*f*Yt(ri*e)*Yt(3*c)+p*o[0],h+(g-h)*e+p*(a*.454+o[1]),.54+_+y+.15*es(ri*c)*f+.09*Yt(ri*e)*f+e*f*(.24-.93*s)+.041*Yt(16*c+3*e+Yt(6*c))*f*(.25+e)+(t<0?.48*m*e*e:0)+p*(a*.307+o[2])]}var dh=Ii(.43),Zs=(n,e=1)=>[dh[0]+.162*e*es(n),dh[1]+.236*e*Yt(n),dh[2]+.137+.047*Yt(n)],Kl=[[-.62,2.27,.36],[-.91,1.73,.88],[-.84,1.14,1.32],[-.64,.36,1.39],[-.33,-.5,1.4],Zs(Math.PI,.28)],$l=n=>[1.75*es(n),1.15*Yt(n)-.04-.1*Yt(n)**2,.69-.095*es(2*n)+.048*Yt(3*n)];function mh(n){return n==="coronary"?[mt(0,"apex","probe",1,"\u8DDF\u968F\u5FC3\u5C16","\u53F3\u4FA7\u63A2\u9488\u70B9\u9009\u5FC3\u5C16\uFF0C\u89C2\u5BDF\u5B83\u968F\u5FC3\u640F\u79FB\u52A8\u3002",[Cr(.055,.18)],2.1),mt(0,"lad","probe",1,"\u8FA8\u8BA4\u524D\u964D\u652F","\u627E\u5230\u524D\u5BA4\u95F4\u6C9F\u5185\u7684\u7EA2\u8272\u8840\u7BA1\uFF0C\u70B9\u9009\u5149\u5708\u3002",[Ii(.71)],2.25),vi(0,"plaque","\u6BD4\u8F83\u72ED\u7A84\u4E0B\u6E38\u8840\u6D41",Ii(.49),"\u5BF9\u7167\u9EC4\u8272\u72ED\u7A84\u533A\u4E0E\u8FDC\u7AEF\u793A\u610F\u6D41\u901F\u3002"),mt(1,"fix","stabilizer",0,"\u653E\u7F6E\u7A33\u5B9A\u5668","\u5DE6\u624B\u5728\u6807\u8BB0\u5904\u6309\u4F4F\uFF0C\u89C2\u5BDF\u5C40\u90E8\u640F\u52A8\u51CF\u5F31\u3002",[ph],2.8,.68),mt(2,"trace","probe",1,"\u6CBF\u524D\u964D\u652F\u79FB\u52A8","\u53F3\u624B\u6309\u4F4F\u5E76\u6CBF\u8840\u7BA1\u62D6\u52A8\u3002\u5DE6\u624B\u53EF\u5FAE\u8C03\u652F\u6491\u4F4D\u7F6E\u3002",Array.from({length:12},(e,t)=>Ii(.72-t*.036)),4.4),mt(2,"graft","grasp",1,"\u5F15\u5165\u6865\u8840\u7BA1","\u8FD1\u7AEF\u5DF2\u9884\u7F6E\u3002\u6CBF\u5FC3\u8868\u5C06\u6E38\u79BB\u7AEF\u62D6\u81F3\u72ED\u7A84\u4E0B\u6E38\u3002",Kl.slice(2),4.3),...["\u8DDF\u7AEF","\u4FA7\u7F18","\u8DBE\u7AEF","\u5BF9\u4FA7\u7F18"].map((e,t)=>mt(2,"pass"+t,"needle",1,"\u543B\u5408 \xB7 "+e,"\u6CBF\u6865\u8840\u7BA1\u4E0E\u51A0\u8109\u4EA4\u754C\u7684\u5F27\u7EBF\u8FDB\u9488\uFF0C\u5411\u5916\u62BD\u7EBF\u3002",Ci(i=>Zs(t*ri/2-.67+1.34*i,.72+.62*i)),3.32)),Bs(2,"bind","needle","\u6536\u62E2\u543B\u5408\u53E3",Zs(.5),"\u7275\u62C9\u5F20\u529B"),mt(3,"free","stabilizer",0,"\u79FB\u5F00\u7A33\u5B9A\u5668","\u5DE6\u624B\u4ECE\u5149\u5708\u5411\u5DE6\u62D6\u52A8\uFF0C\u89C2\u5BDF\u5FC3\u8868\u6062\u590D\u640F\u52A8\u3002",[ph,[-1.1,.17,1.5],[-1.89,.41,1.78]],2.85),vi(3,"perfusion","\u68C0\u67E5\u543B\u5408\u53E3",Zs(.34),"\u89C2\u5BDF\u6865\u8840\u7BA1\u5145\u76C8\uFF0C\u68C0\u67E5\u6709\u65E0\u6E17\u6F0F\u3002",!0),mt(3,"runoff","probe",1,"\u590D\u67E5\u8FDC\u7AEF\u704C\u6CE8","\u6CBF\u4E0B\u6E38\u62D6\u52A8\uFF0C\u89C2\u5BDF\u6062\u590D\u640F\u52A8\u540E\u7684\u6D41\u5411\u3002",Ci(e=>Ii(.4-.24*e)))]:n==="mitral"?[mt(0,"anterior","probe",1,"\u8FA8\u8BA4\u524D\u53F6 A2","\u4ECE\u5DE6\u623F\u4FA7\u89C2\u5BDF\u74E3\u53F6\u5F00\u5408\uFF0C\u70B9\u9009\u524D\u53F6\u4E2D\u6BB5\u3002",[[0,.7,.62]],2.8),mt(0,"prolapse","probe",1,"\u89C2\u5BDF\u540E\u53F6 P2","\u70B9\u9009\u540E\u53F6\u4E2D\u6BB5\uFF0C\u89C2\u5BDF\u6536\u7F29\u65F6\u7684\u9686\u8D77\u3002",[[0,-.71,.71]],2.6),mt(0,"scan","probe",1,"\u626B\u63CF\u540E\u53F6\u6247\u533A","\u4ECE\u4E00\u4FA7\u4EA4\u754C\u62D6\u81F3\u53E6\u4E00\u4FA7\uFF0C\u6BD4\u8F83 P1\u3001P2 \u548C P3 \u7684\u6D3B\u52A8\u3002",Ci(e=>[2.7*e-1.35,-.59-.18*Yt(e*ri),.74])),mt(1,"liftP2","grasp",0,"\u63D0\u8D77\u540E\u53F6\u8FB9\u7F18","\u6A21\u578B\u6682\u65F6\u505C\u640F\u3002\u5DE6\u624B\u6CBF\u6807\u8BB0\u5411\u4E0A\u7275\u5F15\u3002",[[-.27,-.72,.75],[-.27,-.46,.95],[-.28,-.22,1.11]],3.2),...[.47,.55].map((e,t)=>Bs(1,"chord"+t,"needle","\u8C03\u8282\u4EBA\u5DE5\u8171\u7D22 \xB7 "+(t+1)+"/2",[0,0,0],"\u8171\u7D22\u5F20\u529B",t?.58:.72)),mt(1,"ring","grasp",0,"\u653E\u7F6E\u6210\u5F62\u73AF","\u5DE6\u4FA7\u6CBF\u5F15\u5BFC\u7EBF\u5C06\u6210\u5F62\u73AF\u964D\u81F3\u74E3\u73AF\u5E73\u9762\u3002",[[-1.34,1.17,1.38],[-.66,.59,1.12],[0,0,.78]],3.27),...[0,1,2].map(e=>mt(1,"cinch"+e,"needle",1,"\u56FA\u5B9A\u6210\u5F62\u73AF \xB7 "+(e+1)+"/3","\u6CBF\u73AF\u6BB5\u7275\u5F15\u7F1D\u7EBF\uFF0C\u5B8C\u6210\u5206\u533A\u56FA\u5B9A\u3002",Ci(t=>$l(ri*(e+t)*2/3)),3.48)),mt(2,"review","probe",1,"\u590D\u770B\u74E3\u53F6\u5BF9\u5408","\u5FC3\u640F\u6062\u590D\u3002\u6309\u4F4F\u524D\u53F6\u6807\u8BB0\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F\u3002",[[0,.6,.7]],3.5,.95),vi(2,"leak","\u590D\u6D4B\u6536\u7F29\u671F\u53CD\u6D41",[0,-.21,1],"\u89C2\u5BDF\u74E3\u7F18\u4E4B\u95F4\u662F\u5426\u51FA\u73B0\u9006\u5411\u5C04\u6D41\u3002",!0),mt(2,"final","probe",1,"\u68C0\u67E5\u74E3\u53F6\u6D3B\u52A8","\u6CBF\u5BF9\u5408\u7EBF\u62D6\u52A8\uFF0C\u6BD4\u8F83\u5DE6\u53F3\u4E24\u4FA7\u3002",[[-1.03,-.18,.88],[0,-.23,.97],[1.08,-.14,.78]],3.26)]:n!=="septum"?xp(n):[mt(0,"rim","probe",1,"\u8FA8\u8BA4\u7F3A\u635F\u8FB9\u7F18","\u4ECE\u53F3\u623F\u4FA7\u89C2\u5BDF\uFF0C\u70B9\u9009\u7F3A\u635F\u7684\u4E0A\u7F18\u3002",[Bn(1.66)],2.15),...[0,1].map(e=>mt(0,"boundary"+e,"probe",1,"\u6D4B\u7ED8\u7F3A\u635F \xB7 "+(e?"\u4E0B\u7F18":"\u4E0A\u7F18"),"\u6CBF\u7F3A\u635F\u8FB9\u7F18\u62D6\u52A8\uFF0C\u6838\u5BF9\u53EF\u8986\u76D6\u7684\u8303\u56F4\u3002",Ci(t=>Bn((t+e)*ri,1.1)),3.6)),mt(1,"unroll","grasp",0,"\u5411\u53F3\u5C55\u5F00\u8865\u7247","\u5DE6\u624B\u4ECE\u6298\u53E0\u8FB9\u7F18\u5411\u53F3\u62D6\u52A8\uFF0C\u8986\u76D6\u4E2D\u592E\u7F3A\u635F\u3002",ym,3.8),...On.map((e,t)=>mt(2,"stitch"+t,"needle",1,"\u56FA\u5B9A\u8865\u7247 \xB7 "+(t+1)+"/4","\u5DE6\u624B\u7275\u5F15\u8865\u7247\uFF0C\u53F3\u624B\u634F\u5408\u6216\u6309\u4F4F\u9F20\u6807\uFF0C\u6CBF\u5F27\u7EBF\u5411\u5916\u62D6\u81F3\u7BAD\u5934\u3002",Array.from({length:13},(i,s)=>Bn(e,.995+s*.08)),3.75)),Bs(3,"pressure","probe","\u8865\u7247\u8D1F\u8377\u6D4B\u8BD5",Bn(1.37,1.18),"\u6A21\u62DF\u8D1F\u8377",.65),vi(3,"shunt","\u68C0\u67E5\u6B8B\u4F59\u5206\u6D41",Bn(.5,1.12),"\u68C0\u67E5\u56FA\u5B9A\u70B9\u4E4B\u95F4\u7684\u6D41\u52A8\u4FE1\u53F7\u3002",!0),mt(3,"margin","probe",1,"\u590D\u67E5\u8865\u7247\u4E0B\u7F18","\u6CBF\u8865\u7247\u8FB9\u7F18\u68C0\u67E5\u8D34\u5408\u60C5\u51B5\u3002",Ci(e=>Bn(ri+e*ri,1.23)))]}var Jl=class extends zs{constructor(e){super(),this.id=e,this.topic=pa[e],this.steps=mh(e),this.firstStitch=this.steps.findIndex(t=>t.kind==="stitch0"),this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(e=0){super.reset(),this.id&&(this.start=e,this.index=this.steps.findIndex(t=>t.phase===e),this.stitchStage=0,this.leftPull=0,this.playing=!1,this.loads=new To,this.id==="septum"&&(this.sheet=new Yl(On)),this.cycle=.54,this.compare=!1,this.beat=0,this.late=0,this.flow=0,this.transport=0,this.eddy=0,this.drift=0,this.recoil=0,this.velocity=0,this.shift=[0,0,0],this.stable=this.progress("fix"),this.opening=this.id==="mitral"&&e===1?.42:1)}get done(){return this.index>=this.steps.length}get step(){return this.interruption||this.mainStep}get mainStep(){return this.steps[Math.min(this.index,this.steps.length-1)]}progress(e){let t=this.steps.findIndex(s=>s.kind===e);if(t<0||t>this.index)return 0;if(t<this.index)return 1;let i=this.incident?.saved??this.fraction;return this.mainStep.tune?Y(i/this.mainStep.center):e.startsWith("stitch")?[.5*i,.5+.3*i,.8+.2*i][this.stitchStage]:i}get anchor(){return Zl.map((e,t)=>e+this.shift[t])}get stopped(){return this.id==="mitral"&&this.step.phase===1||this.id==="aortic"&&[1,2].includes(this.step.phase)}get correction(){return this.compare&&this.step.kind==="review"?0:(.36*this.progress("chord0")+.36*this.progress("chord1")+.28*this.progress("cinch2"))*(1-.69*this.residual("valve"))}residual(e){return this.incident?.key===e?this.incident.source:0}get graft(){return this.progress("bind")*(1-.73*this.residual("seam"))}get lumen(){return .27+.23*this.progress("expand")+.5*this.progress("deploy")-.23*this.residual("mesh")-.12*this.residual("mural")}isolation(e){let t=e===this.incident?.site.side?.18*this.residual("wave"):0;return[0,1,2,3].reduce((i,s)=>i+this.progress(co(e,s)),0)/4-t}get tractionAmount(){return this.stopped?this.progress("liftP2")*(1-this.correction):0}get canSupport(){return!this.incident&&!this.done&&(this.id==="coronary"&&this.step.phase===2||this.step.kind.startsWith("chord")||this.step.kind.startsWith("stitch"))}get stitchIndex(){return this.index-this.firstStitch}get sewing(){return this.step.kind.startsWith("stitch")&&!this.done}get supportTool(){return this.topic.left}get supportPoint(){return this.id==="coronary"?ph:this.id==="mitral"?Yn(.414,.94,-1,this).map((t,i)=>t-this.shift[i]*.64):this.sewing&&this.stitchStage?Er(this.stitchIndex,0):[-.6,-.02,.8]}tension(e,t,i){this.sewing&&this.stitchStage?(ut(e,this.supportPoint)>1.25&&(this.traction=!1),this.leftPull=this.traction?Y((this.supportPoint[0]-e[0])/.54):0,this.shift=this.shift.map(s=>s*Ys(-t*15))):super.tension(e,t),this.sewing&&(this.loads.step(this,t,e,i),this.sheet.step(this.stitchIndex,this.loads,this.shift,t,this.stitchStage))}get paired(){return this.challenge&&this.canSupport&&(this.step.kind.startsWith("pass")||this.step.kind.startsWith("chord")||this.step.kind==="bind"||this.sewing)}get needsLeft(){return(this.sewing&&this.stitchStage>0||this.paired)&&!this.assisted&&!this.traction}nextStage(){return this.traction=!1,this.leftPull=0,this.held=!1,this.fraction=0,this.stitchStage++,this.stitchStage===3?(this.stitchStage=0,this.loads=new To,this.advance(this.playing)):{transition:!0}}stepTime(e){this.sewing&&this.stitchStage===2&&!this.playing&&(!this.held||this.needsLeft)&&(this.fraction*=Ys(-e*4.2),this.fraction<.01&&(this.fraction=0)),this.stopped||(this.cycle=(this.cycle+this.bpm*e*this.speed/60)%1),this.beat=this.stopped?0:bs(this.cycle),this.late=this.stopped?0:bs(this.cycle-.047),this.drift=this.beat-this.late,this.flow=Op(this)*(1-.58*this.residual("bleed")),this.transport+=e*this.speed*(this.bpm/72)*this.flow,this.stopped||(this.eddy+=e*this.speed*(.13+Math.abs(this.flow)));let t=Math.ceil(e*120);for(let i=0;i<t;i++)this.velocity+=(470*(this.beat-this.recoil)-36*this.velocity)*e/t,this.recoil+=this.velocity*e/t;this.opening+=((this.stopped?.42:1-lt(this.beat*1.62))-this.opening)*(1-Ys(-e*46)),this.stable=this.progress("fix")*(1-this.progress("free"))}pose(e){return kl(e,this.beat,this.anchor,this.stable,this.late)}get path(){let{kind:e,path:t}=this.step;if(this.id==="coronary"&&!this.incident&&!["fix","free"].includes(e))return t.map(i=>this.pose(i));if(e==="anterior"||e==="review")return[Yn(.5,.31,1,this)];if(e==="prolapse")return[Yn(.5,.63,-1,this)];if(e==="liftP2"){let i=Yn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:0,shift:[0,0,0]}),s=Yn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:1,shift:[0,0,0]});return[i,[i[0],(i[1]+s[1])*.5,(i[2]+s[2])*.5],s]}return e==="rim"?[qs(1.66,1.03,this)]:this.sewing?gm(this):e.startsWith("chord")?[Yn(e==="chord0"?.47:.55,.9,-1,this)]:t}get target(){let e=this.path;return e.length===1?e[0]:Pt(e,this.fraction)}press(e,t,i,s=!1){if(this.done||this.held)return{};this.started=!0;let r=ut(e,this.target);return!this.incident&&i==="needle"&&r<.69&&e[2]<this.target[2]-.265?_i(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):this.needsLeft?{message:this.sewing&&this.stitchStage?"\u5148\u7528\u5DE6\u94B3\u5939\u4F4F L \u5904\u7684\u77ED\u7EBF\u5C3E\uFF0C\u518D\u5408\u62E2\u53F3\u94B3":"\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\uFF0C\u518D\u64CD\u4F5C\u53F3\u624B"}:t!==this.step.side||i!==this.step.tool?this.fail("\u8BF7\u5207\u6362\u5230\u63A8\u8350\u5668\u68B0\uFF0C\u6309 F \u53EF\u5BF9\u51C6\u76EE\u6807"):ut(e,this.target)>(s?.39:.3)?this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u5149\u5708\u5185"):this.step.path.length===1&&!this.step.hold?this.advance():(this.orbitAngle=void 0,this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};if(this.needsLeft)return this.step.tune&&(this.fraction*=Ys(-t*3)),{};if(this.sewing)return!this.stitchStage&&e[2]<this.target[2]-.49&&ut(e,this.target)<.86?_i(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):(xm(this,e),this.fraction>=.995?this.nextStage():{});if(this.step.hold){if(ut(e,this.target)<.48&&(this.fraction=Y(this.fraction+t/this.step.hold)),this.step.tune)return this.fraction>=1?this.up():{}}else{let i=this.path,s=Ri(e,i);if(this.step.kind==="wire"){let r=Ri(e.slice(0,2),i.map(o=>o.slice(0,2))),a=.64-.31*Ys(-(((r.t-.52)/.21)**2));if(r.t>0&&r.t<1&&r.distance>a&&r.distance<a+.4)return _i(this,"\u5BFC\u4E1D\u504F\u51FA\u7BA1\u8154",e,!0)}if(this.step.kind.startsWith("line")&&s.distance>.24)return s.distance>.43?(this.fit=Math.min(this.fit,.32),this.held=!1,{...this.fail("\u5BFC\u7BA1\u79BB\u5F00\u8868\u9762\uFF0C\u677E\u5F00\u540E\u4ECE\u65AD\u70B9\u91CD\u65B0\u8D34\u9760"),detached:!0}):{};s.distance<.51&&s.t-this.fraction<(i.length>9?.22:.54)&&(this.fraction=Math.max(this.fraction,s.t)),this.fraction>(i.length>9?.88:.62)&&ut(e,i.at(-1))<.13&&(this.fraction=1)}return this.fraction>=.995?this.advance():{}}get tags(){return this.searching?[]:this.incident?[[this.incident.name,this.incident.p,-86,-64]]:this.id==="aortic"?[["\u4E3B\u52A8\u8109\u6839\u90E8",[-1.55,.58,.57],-68,-54],[this.progress("seat")?"\u751F\u7269\u74E3":"\u74E3\u73AF",[1.26,-.41,.78],69,38]]:this.id==="pci"?[["\u8FD1\u7AEF",wn(.19),-63,-52],[this.progress("deploy")?"\u652F\u67B6":"\u6591\u5757",[.25,.39,.56],62,-55],["\u8FDC\u7AEF",wn(.82),49,48]]:this.id==="pvi"?[-1,1].flatMap(e=>[1,-1].map(t=>[(e<0?"\u5DE6":"\u53F3")+(t>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109",[1.05*e,.65*t,.44],e*85,-t*36])):this.id==="coronary"?[["\u5DE6\u524D\u964D\u652F",this.pose(Ii(.57)),123,35],["\u5FC3\u5C16",this.pose(Cr(.057,.12)),94,4],["\u4E3B\u52A8\u8109",this.pose([-.33,1.99,.08]),-103,-20],["\u53F3\u5FC3\u5BA4",this.pose(Cr(.59,-.7)),-93,54]]:this.id==="mitral"?[["\u524D\u53F6 A2",Yn(.5,.32,1,this),98,-49],["\u540E\u53F6 P2",Yn(.5,.42,-1,this),-95,44],["\u74E3\u73AF",[1.68,.34,.48],82,-36]]:this.sewing?[]:[["\u623F\u95F4\u9694",[-1.5,1,.38],-84,-40],["\u7F3A\u635F\u8FB9\u7F18",Bn(.8,1.17),85,-54],[this.progress("unroll")>=1?"\u8865\u7247":"\u6298\u53E0\u8865\u7247",this.progress("unroll")>=1?[.02,-.44,.69]:Pt(ym,this.progress("unroll")),-84,57]]}};var Wm=0,jh=1,qm=2;var ol=1,Xm=2,Va=3,Ps=0,Hn=1,hn=2,cs=0,Ur=1,Qh=2,ed=3,td=4,Ym=5;var nr=100,Zm=101,Jm=102,Km=103,$m=104,jm=200,Qm=201,e0=202,t0=203,Sc=204,wc=205,n0=206,i0=207,s0=208,r0=209,a0=210,o0=211,l0=212,c0=213,f0=214,Tc=0,Ac=1,Ec=2,kr=3,Cc=4,Rc=5,Pc=6,Ic=7,nd=0,u0=1,h0=2,zi=0,id=1,sd=2,rd=3,ad=4,od=5,ld=6,cd=7;var fd=300,lr=301,Zr=302,of=303,lf=304,ll=306,Nr=1e3,is=1001,Lc=1002,_n=1003,d0=1004;var cl=1005;var fn=1006,cf=1007;var fs=1008;var ui=1009,ud=1010,hd=1011,Ga=1012,ff=1013,hi=1014,Si=1015,us=1016,uf=1017,hf=1018,Ha=1020,dd=35902,pd=35899,md=1021,gd=1022,Kn=1023,ss=1026,cr=1027,df=1028,pf=1029,Jr=1030,mf=1031;var gf=1033,fl=33776,ul=33777,hl=33778,dl=33779,xf=35840,vf=35841,_f=35842,yf=35843,bf=36196,Mf=37492,Sf=37496,wf=37488,Tf=37489,Af=37490,Ef=37491,Cf=37808,Rf=37809,Pf=37810,If=37811,Lf=37812,Df=37813,Ff=37814,Uf=37815,kf=37816,Nf=37817,Of=37818,Bf=37819,zf=37820,Vf=37821,Gf=36492,Hf=36494,Wf=36495,qf=36283,Xf=36284,Yf=36285,Zf=36286;var No=2300,Dc=2301,Mc=2302,Gh=2303,Hh=2400,Wh=2401,qh=2402;var p0=3200;var m0=0,g0=1,Ls="",li="srgb",Or="srgb-linear",Oo="linear",It="srgb";var Dr=7680;var Xh=519,x0=512,v0=513,_0=514,Jf=515,y0=516,b0=517,Kf=518,M0=519,Yh=35044;var xd="300 es",ki=2e3,Bo=2001;function Lx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S0(){let n=zo("canvas");return n.style.display="block",n}var bm={},Ua=null;function vd(...n){let e="THREE."+n.shift();Ua?Ua("log",e,...n):console.log(e,...n)}function w0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=w0(n);let e="THREE."+n.shift();if(Ua)Ua("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=w0(n);let e="THREE."+n.shift();if(Ua)Ua("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vo(...n){let e=n.join(" ");e in bm||(bm[e]=!0,nt(...n))}function T0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var A0={[Tc]:Ac,[Ec]:Pc,[Cc]:Ic,[kr]:Rc,[Ac]:Tc,[Pc]:Ec,[Ic]:Cc,[Rc]:kr},Is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,Fc=180/Math.PI;function Wa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Fx(n,e){return(n%e+e)%e}function xh(n,e,t){return(1-t)*n+t*e}function Eo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rs=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3],d=r[a+0],h=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==h||f!==m){let g=l*d+c*h+f*m+u*x;g<0&&(d=-d,h=-h,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);p=Math.sin(p*_)/y,o=Math.sin(o*_)/y,l=l*p+d*o,c=c*p+h*o,f=f*p+m*o,u=u*p+x*o}else{l=l*p+d*o,c=c*p+h*o,f=f*p+m*o,u=u*p+x*o;let _=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=_,c*=_,f*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[a],d=r[a+1],h=r[a+2],m=r[a+3];return e[t]=o*m+f*u+l*h-c*d,e[t+1]=l*m+f*d+c*u-o*h,e[t+2]=c*m+f*h+o*d-l*u,e[t+3]=f*m-o*u-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),u=o(r/2),d=l(i/2),h=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*f*u+c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u-d*h*m;break;case"YXZ":this._x=d*f*u+c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u+d*h*m;break;case"ZXY":this._x=d*f*u-c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u-d*h*m;break;case"ZYX":this._x=d*f*u-c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u+d*h*m;break;case"YZX":this._x=d*f*u+c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u-d*h*m;break;case"XZY":this._x=d*f*u-c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u+d*h*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=i+o+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>u){let h=2*Math.sqrt(1+i-o-u);this._w=(f-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>u){let h=2*Math.sqrt(1+o-i-u);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+u-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*f,this.y=i+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vh.copy(this).projectOnVector(e),this.sub(vh)}reflect(e){return this.sub(vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new z,Mm=new rs,ft=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],h=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],b=s[7],S=s[2],M=s[5],T=s[8];return r[0]=a*x+o*_+l*S,r[3]=a*g+o*y+l*M,r[6]=a*p+o*b+l*T,r[1]=c*x+f*_+u*S,r[4]=c*g+f*y+u*M,r[7]=c*p+f*b+u*T,r[2]=d*x+h*_+m*S,r[5]=d*g+h*y+m*M,r[8]=d*p+h*b+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,d=o*l-f*r,h=c*r-a*l,m=t*u+i*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_h.makeScale(e,t)),this}rotate(e){return this.premultiply(_h.makeRotation(-e)),this}translate(e,t){return this.premultiply(_h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_h=new ft,Sm=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wm=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){let n={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=Fa(s.r),s.g=Fa(s.g),s.b=Fa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Or]:{primaries:e,whitePoint:i,transfer:Oo,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:e,whitePoint:i,transfer:It,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),n}var bt=Ux();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ba,Uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ba===void 0&&(ba=zo("canvas")),ba.width=e.width,ba.height=e.height;let s=ba.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ba}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rs(t[i]/255)*255):t[i]=Rs(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kx=0,ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Wa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yh(s[a].image)):r.push(yh(s[a]))}else r=yh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Nx=0,bh=new z,zn=class n extends Is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=is,s=is,r=fn,a=fs,o=Kn,l=ui,c=n.DEFAULT_ANISOTROPY,f=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Wa(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=fd;zn.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],h=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(h+1)/2,S=(p+1)/2,M=(f+d)/4,T=(u+x)/4,v=(m+g)/4;return y>b&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=T/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=v/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=v/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-f)/_,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new zn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ka(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Go=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kt=class n{constructor(e,t,i,s,r,a,o,l,c,f,u,d,h,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,u,d,h,m,x,g)}set(e,t,i,s,r,a,o,l,c,f,u,d,h,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=d,p[3]=h,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ma.setFromMatrixColumn(e,0).length(),r=1/Ma.setFromMatrixColumn(e,1).length(),a=1/Ma.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*f,h=a*u,m=o*f,x=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=h+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,h=l*u,m=c*f,x=c*u;t[0]=d+x*o,t[4]=m*o-h,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=h*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,h=l*u,m=c*f,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*f,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,h=a*u,m=o*f,x=o*u;t[0]=l*f,t[4]=m*c-h,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,m=o*l,x=o*c;t[0]=l*f,t[4]=x-d*u,t[8]=m*u+h,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,h=a*c,m=o*l,x=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+x,t[5]=a*f,t[9]=h*u-m,t[2]=m*u-h,t[6]=o*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ox,e,Bx)}lookAt(e,t,i){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Js.crossVectors(i,ai),Js.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Js.crossVectors(i,ai)),Js.normalize(),jl.crossVectors(ai,Js),s[0]=Js.x,s[4]=jl.x,s[8]=ai.x,s[1]=Js.y,s[5]=jl.y,s[9]=ai.y,s[2]=Js.z,s[6]=jl.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],h=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],b=i[11],S=i[15],M=s[0],T=s[4],v=s[8],A=s[12],C=s[1],w=s[5],R=s[9],P=s[13],L=s[2],D=s[6],k=s[10],O=s[14],Z=s[3],j=s[7],X=s[11],B=s[15];return r[0]=a*M+o*C+l*L+c*Z,r[4]=a*T+o*w+l*D+c*j,r[8]=a*v+o*R+l*k+c*X,r[12]=a*A+o*P+l*O+c*B,r[1]=f*M+u*C+d*L+h*Z,r[5]=f*T+u*w+d*D+h*j,r[9]=f*v+u*R+d*k+h*X,r[13]=f*A+u*P+d*O+h*B,r[2]=m*M+x*C+g*L+p*Z,r[6]=m*T+x*w+g*D+p*j,r[10]=m*v+x*R+g*k+p*X,r[14]=m*A+x*P+g*O+p*B,r[3]=_*M+y*C+b*L+S*Z,r[7]=_*T+y*w+b*D+S*j,r[11]=_*v+y*R+b*k+S*X,r[15]=_*A+y*P+b*O+S*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],h=e[14],m=e[3],x=e[7],g=e[11],p=e[15],_=l*h-c*d,y=o*h-c*u,b=o*d-l*u,S=a*h-c*f,M=a*d-l*f,T=a*u-o*f;return t*(x*_-g*y+p*b)-i*(m*_-g*S+p*M)+s*(m*y-x*S+p*T)-r*(m*b-x*M+g*T)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],h=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=t*o-i*a,y=t*l-s*a,b=t*c-r*a,S=i*l-s*o,M=i*c-r*o,T=s*c-r*l,v=f*x-u*m,A=f*g-d*m,C=f*p-h*m,w=u*g-d*x,R=u*p-h*x,P=d*p-h*g,L=_*P-y*R+b*w+S*C-M*A+T*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=(o*P-l*R+c*w)*D,e[1]=(s*R-i*P-r*w)*D,e[2]=(x*T-g*M+p*S)*D,e[3]=(d*M-u*T-h*S)*D,e[4]=(l*C-a*P-c*A)*D,e[5]=(t*P-s*C+r*A)*D,e[6]=(g*b-m*T-p*y)*D,e[7]=(f*T-d*b+h*y)*D,e[8]=(a*R-o*C+c*v)*D,e[9]=(i*C-t*R-r*v)*D,e[10]=(m*M-x*b+p*_)*D,e[11]=(u*b-f*M-h*_)*D,e[12]=(o*A-a*w-l*v)*D,e[13]=(t*w-i*A+s*v)*D,e[14]=(x*y-m*S-g*_)*D,e[15]=(f*S-u*y+d*_)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,u=o+o,d=r*c,h=r*f,m=r*u,x=a*f,g=a*u,p=o*u,_=l*c,y=l*f,b=l*u,S=i.x,M=i.y,T=i.z;return s[0]=(1-(x+p))*S,s[1]=(h+b)*S,s[2]=(m-y)*S,s[3]=0,s[4]=(h-b)*M,s[5]=(1-(d+p))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(m+y)*T,s[9]=(g-_)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ma.set(s[0],s[1],s[2]).length(),o=Ma.set(s[4],s[5],s[6]).length(),l=Ma.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,f=1/o,u=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=f,Di.elements[5]*=f,Di.elements[6]*=f,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,t.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ki,l=!1){let c=this.elements,f=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===ki)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Bo)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ki,l=!1){let c=this.elements,f=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===ki)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Bo)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ma=new z,Di=new kt,Ox=new z(0,0,0),Bx=new z(1,1,1),Js=new z,jl=new z,ai=new z,Tm=new kt,Am=new rs,as=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Am.setFromEuler(this),this.setFromQuaternion(Am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zx=0,Em=new z,Sa=new rs,ws=new kt,Ql=new z,Co=new z,Vx=new z,Gx=new rs,Cm=new z(1,0,0),Rm=new z(0,1,0),Pm=new z(0,0,1),Im={type:"added"},Hx={type:"removed"},wa={type:"childadded",child:null},Mh={type:"childremoved",child:null},sn=class n extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new as,i=new rs,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new ft}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.multiply(Sa),this}rotateOnWorldAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.premultiply(Sa),this}rotateX(e){return this.rotateOnAxis(Cm,e)}rotateY(e){return this.rotateOnAxis(Rm,e)}rotateZ(e){return this.rotateOnAxis(Pm,e)}translateOnAxis(e,t){return Em.copy(e).applyQuaternion(this.quaternion),this.position.add(Em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cm,e)}translateY(e){return this.translateOnAxis(Rm,e)}translateZ(e){return this.translateOnAxis(Pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ql.copy(e):Ql.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(Co,Ql,this.up):ws.lookAt(Ql,Co,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),Sa.setFromRotationMatrix(ws),this.quaternion.premultiply(Sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Im),wa.child=e,this.dispatchEvent(wa),wa.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hx),Mh.child=e,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Im),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,Vx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,Gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new z(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var At=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},ec={h:0,s:0,l:0};function Sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var yt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=Fx(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sh(a,r,e+1/3),this.g=Sh(a,r,e),this.b=Sh(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=li){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){let i=E0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=Fa(e.r),this.g=Fa(e.g),this.b=Fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return bt.workingToColorSpace(Dn.copy(this),e),Math.round(vt(Dn.r*255,0,255))*65536+Math.round(vt(Dn.g*255,0,255))*256+Math.round(vt(Dn.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=li){bt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==li?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(ec);let i=xh(Ks.h,ec.h,t),s=xh(Ks.s,ec.s,t),r=xh(Ks.l,ec.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new yt;yt.NAMES=E0;var Br=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new z,Ts=new z,wh=new z,As=new z,Ta=new z,Aa=new z,Lm=new z,Th=new z,Ah=new z,Eh=new z,Ch=new Wt,Rh=new Wt,Ph=new Wt,tr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fi.subVectors(s,t),Ts.subVectors(i,t),wh.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(Ts),l=Fi.dot(wh),c=Ts.dot(Ts),f=Ts.dot(wh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,h=(c*l-o*f)*d,m=(a*f-o*l)*d;return r.set(1-h-m,m,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(a,As.y),l.addScaledVector(o,As.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ch.setScalar(0),Rh.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,i),Ph.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Rh,r.y),a.addScaledVector(Ph,r.z),a}static isFrontFacing(e,t,i,s){return Fi.subVectors(i,t),Ts.subVectors(e,t),Fi.cross(Ts).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Fi.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ta.subVectors(s,i),Aa.subVectors(r,i),Th.subVectors(e,i);let l=Ta.dot(Th),c=Aa.dot(Th);if(l<=0&&c<=0)return t.copy(i);Ah.subVectors(e,s);let f=Ta.dot(Ah),u=Aa.dot(Ah);if(f>=0&&u<=f)return t.copy(s);let d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Ta,a);Eh.subVectors(e,r);let h=Ta.dot(Eh),m=Aa.dot(Eh);if(m>=0&&h<=m)return t.copy(r);let x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Aa,o);let g=f*m-h*u;if(g<=0&&u-f>=0&&h-m>=0)return Lm.subVectors(r,s),o=(u-f)/(u-f+(h-m)),t.copy(s).addScaledVector(Lm,o);let p=1/(g+x+d);return a=x*p,o=d*p,t.copy(i).addScaledVector(Ta,a).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},os=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tc.copy(i.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),nc.subVectors(this.max,Ro),Ea.subVectors(e.a,Ro),Ca.subVectors(e.b,Ro),Ra.subVectors(e.c,Ro),$s.subVectors(Ca,Ea),js.subVectors(Ra,Ca),Rr.subVectors(Ea,Ra);let t=[0,-$s.z,$s.y,0,-js.z,js.y,0,-Rr.z,Rr.y,$s.z,0,-$s.x,js.z,0,-js.x,Rr.z,0,-Rr.x,-$s.y,$s.x,0,-js.y,js.x,0,-Rr.y,Rr.x,0];return!Ih(t,Ea,Ca,Ra,nc)||(t=[1,0,0,0,1,0,0,0,1],!Ih(t,Ea,Ca,Ra,nc))?!1:(ic.crossVectors($s,js),t=[ic.x,ic.y,ic.z],Ih(t,Ea,Ca,Ra,nc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new z,new z,new z,new z,new z,new z,new z,new z],Ui=new z,tc=new os,Ea=new z,Ca=new z,Ra=new z,$s=new z,js=new z,Rr=new z,Ro=new z,nc=new z,ic=new z,Pr=new z;function Ih(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Pr.fromArray(n,r);let o=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),l=e.dot(Pr),c=t.dot(Pr),f=i.dot(Pr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var nn=new z,sc=new Ie,qx=0,Jn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yh,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Eo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),i=Zn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),i=Zn(i,this.array),s=Zn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Zn(t,this.array),i=Zn(i,this.array),s=Zn(s,this.array),r=Zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yh&&(e.usage=this.usage),e}};var Wo=class extends Jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qo=class extends Jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zt=class extends Jn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xx=new os,Po=new z,Lh=new z,ir=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Xx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(Lh)),this.expandByPoint(Po.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yx=0,bi=new kt,Dh=new sn,Pa=new z,oi=new os,Io=new os,vn=new z,Gn=class n extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lx(e)?qo:Wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ft().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pa).negate(),this.translate(Pa.x,Pa.y,Pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Io.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(oi.min,Io.min),oi.expandByPoint(vn),vn.addVectors(oi.max,Io.max),oi.expandByPoint(vn)):(oi.expandByPoint(Io.min),oi.expandByPoint(Io.max))}oi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)vn.fromBufferAttribute(o,c),l&&(Pa.fromBufferAttribute(e,c),vn.add(Pa)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<i.count;v++)o[v]=new z,l[v]=new z;let c=new z,f=new z,u=new z,d=new Ie,h=new Ie,m=new Ie,x=new z,g=new z;function p(v,A,C){c.fromBufferAttribute(i,v),f.fromBufferAttribute(i,A),u.fromBufferAttribute(i,C),d.fromBufferAttribute(r,v),h.fromBufferAttribute(r,A),m.fromBufferAttribute(r,C),f.sub(c),u.sub(c),h.sub(d),m.sub(d);let w=1/(h.x*m.y-m.x*h.y);isFinite(w)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(u,-h.y).multiplyScalar(w),g.copy(u).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(w),o[v].add(x),o[A].add(x),o[C].add(x),l[v].add(g),l[A].add(g),l[C].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let v=0,A=_.length;v<A;++v){let C=_[v],w=C.start,R=C.count;for(let P=w,L=w+R;P<L;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new z,b=new z,S=new z,M=new z;function T(v){S.fromBufferAttribute(s,v),M.copy(S);let A=o[v];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),b.crossVectors(M,A);let w=b.dot(l[v])<0?-1:1;a.setXYZW(v,y.x,y.y,y.z,w)}for(let v=0,A=_.length;v<A;++v){let C=_[v],w=C.start,R=C.count;for(let P=w,L=w+R;P<L;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,f=new z,u=new z;if(e)for(let d=0,h=e.count;d<h;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f),h=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*f;for(let p=0;p<f;p++)d[m++]=c[h++]}return new Jn(d,f,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let d=c[f],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){let h=c[u];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],u=r[c];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zx=0,zr=class extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Wa(),this.name="",this.type="Material",this.blending=Ur,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=wc,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==Ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sc&&(i.blendSrc=this.blendSrc),this.blendDst!==wc&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Cs=new z,Fh=new z,rc=new z,Qs=new z,Uh=new z,ac=new z,kh=new z,Oc=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cs.copy(this.origin).addScaledVector(this.direction,t),Cs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fh.copy(e).add(t).multiplyScalar(.5),rc.copy(t).sub(e).normalize(),Qs.copy(this.origin).sub(Fh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rc),o=Qs.dot(this.direction),l=-Qs.dot(rc),c=Qs.lengthSq(),f=Math.abs(1-a*a),u,d,h,m;if(f>0)if(u=a*l-o,d=a*o-l,m=r*f,u>=0)if(d>=-m)if(d<=m){let x=1/f;u*=x,d*=x,h=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),h=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),h=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fh).addScaledVector(rc,d),h}intersectSphere(e,t){Cs.subVectors(e.center,this.origin);let i=Cs.dot(this.direction),s=Cs.dot(Cs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Cs)!==null}intersectTriangle(e,t,i,s,r){Uh.subVectors(t,e),ac.subVectors(i,e),kh.crossVectors(Uh,ac);let a=this.direction.dot(kh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qs.subVectors(this.origin,e);let l=o*this.direction.dot(ac.crossVectors(Qs,ac));if(l<0)return null;let c=o*this.direction.dot(Uh.cross(Qs));if(c<0||l+c>a)return null;let f=-o*Qs.dot(kh);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dm=new kt,Ir=new Oc,oc=new ir,Fm=new z,lc=new z,cc=new z,fc=new z,Nh=new z,uc=new z,Um=new z,hc=new z,Et=class extends sn{constructor(e=new Gn,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){uc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],u=r[l];f!==0&&(Nh.fromBufferAttribute(u,e),a?uc.addScaledVector(Nh,f):uc.addScaledVector(Nh.sub(t),f))}t.add(uc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),Ir.copy(e.ray).recast(e.near),!(oc.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(oc,Fm)===null||Ir.origin.distanceToSquared(Fm)>(e.far-e.near)**2))&&(Dm.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(Dm),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,h.start),y=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let b=_,S=y;b<S;b+=3){let M=o.getX(b),T=o.getX(b+1),v=o.getX(b+2);s=dc(this,p,e,i,c,f,u,M,T,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);s=dc(this,a,e,i,c,f,u,_,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,h.start),y=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let b=_,S=y;b<S;b+=3){let M=b,T=b+1,v=b+2;s=dc(this,p,e,i,c,f,u,M,T,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,b=g+2;s=dc(this,a,e,i,c,f,u,_,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Jx(n,e,t,i,s,r,a,o){let l;if(e.side===Hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ps,o),l===null)return null;hc.copy(o),hc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hc);return c<t.near||c>t.far?null:{distance:c,point:hc.clone(),object:n}}function dc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,lc),n.getVertexPosition(l,cc),n.getVertexPosition(c,fc);let f=Jx(n,e,t,i,lc,cc,fc,Um);if(f){let u=new z;tr.getBarycoord(Um,lc,cc,fc,u),s&&(f.uv=tr.getInterpolatedAttribute(s,o,l,c,u,new Ie)),r&&(f.uv1=tr.getInterpolatedAttribute(r,o,l,c,u,new Ie)),a&&(f.normal=tr.getInterpolatedAttribute(a,o,l,c,u,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};tr.getNormal(lc,cc,fc,d.normal),f.face=d,f.barycoord=u}return f}var Vr=class extends zn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=_n,f=_n,u,d){super(null,a,o,l,c,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends Jn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ia=new kt,km=new kt,pc=[],Nm=new os,Kx=new kt,Lo=new Et,Do=new ir,Ni=class extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Kx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ia),Nm.copy(e.boundingBox).applyMatrix4(Ia),this.boundingBox.union(Nm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ia),Do.copy(e.boundingSphere).applyMatrix4(Ia),this.boundingSphere.union(Do)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),e.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ia),km.multiplyMatrices(i,Ia),Lo.matrixWorld=km,Lo.raycast(e,pc);for(let a=0,o=pc.length;a<o;a++){let l=pc[a];l.instanceId=r,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,df,Si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oh=new z,$x=new z,jx=new ft,ns=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Oh.subVectors(i,t).cross($x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Oh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jx.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new ir,Qx=new Ie(.5,.5),mc=new z,Yo=class{constructor(e=new ns,t=new ns,i=new ns,s=new ns,r=new ns,a=new ns){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ki,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],d=r[6],h=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],y=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-a,h-f,p-m,S-_).normalize(),s[1].setComponents(c+a,h+f,p+m,S+_).normalize(),s[2].setComponents(c+o,h+u,p+x,S+y).normalize(),s[3].setComponents(c-o,h-u,p-x,S-y).normalize(),i)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,h-d,p-g,S-b).normalize();else if(s[4].setComponents(c-l,h-d,p-g,S-b).normalize(),t===ki)s[5].setComponents(c+l,h+d,p+g,S+b).normalize();else if(t===Bo)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);let t=Qx.distanceTo(e.center);return Lr.radius=.7071067811865476+t,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zo=class extends zn{constructor(e=[],t=lr,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends zn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ls=class extends zn{constructor(e,t,i=hi,s,r,a,o=_n,l=_n,c,f=ss,u=1){if(f!==ss&&f!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ka(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bc=class extends ls{constructor(e,t=hi,i=lr,s,r,a=_n,o=_n,l,c=ss){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ko=class extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class n extends Gn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],d=0,h=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(u,2));function m(x,g,p,_,y,b,S,M,T,v,A){let C=b/T,w=S/v,R=b/2,P=S/2,L=M/2,D=T+1,k=v+1,O=0,Z=0,j=new z;for(let X=0;X<k;X++){let B=X*w-P;for(let V=0;V<D;V++){let ce=V*C-R;j[x]=ce*_,j[g]=B*y,j[p]=L,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=M>0?1:-1,f.push(j.x,j.y,j.z),u.push(V/T),u.push(1-X/v),O+=1}}for(let X=0;X<v;X++)for(let B=0;B<T;B++){let V=d+B+D*X,ce=d+B+D*(X+1),ge=d+(B+1)+D*(X+1),_e=d+(B+1)+D*X;l.push(V,ce,_e),l.push(ce,ge,_e),Z+=6}o.addGroup(h,Z,A),h+=Z,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gr=class n extends Gn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],h=[],m=0,x=[],g=i/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(h,2));function _(){let b=new z,S=new z,M=0,T=(t-e)/i;for(let v=0;v<=r;v++){let A=[],C=v/r,w=C*(t-e)+e;for(let R=0;R<=s;R++){let P=R/s,L=P*l+o,D=Math.sin(L),k=Math.cos(L);S.x=w*D,S.y=-C*i+g,S.z=w*k,u.push(S.x,S.y,S.z),b.set(D,T,k).normalize(),d.push(b.x,b.y,b.z),h.push(P,1-C),A.push(m++)}x.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let C=x[A][v],w=x[A+1][v],R=x[A+1][v+1],P=x[A][v+1];(e>0||A!==0)&&(f.push(C,w,P),M+=3),(t>0||A!==r-1)&&(f.push(w,R,P),M+=3)}c.addGroup(p,M,0),p+=M}function y(b){let S=m,M=new Ie,T=new z,v=0,A=b===!0?e:t,C=b===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*C,0),d.push(0,C,0),h.push(.5,.5),m++;let w=m;for(let R=0;R<=s;R++){let L=R/s*l+o,D=Math.cos(L),k=Math.sin(L);T.x=A*k,T.y=g*C,T.z=A*D,u.push(T.x,T.y,T.z),d.push(0,C,0),M.x=D*.5+.5,M.y=k*.5*C+.5,h.push(M.x,M.y),m++}for(let R=0;R<s;R++){let P=S+R,L=w+R;b===!0?f.push(L,L+1,P):f.push(L+1,L,P),v+=3}c.addGroup(p,v,b===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,h=(a-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ie:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new kt;for(let h=0;h<=e;h++){let m=h/e;s[h]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(vt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,m))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(vt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],h*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oa=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ie){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*u+this.aX,c=d*u+h*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends Oa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _d(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,u){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+u)+(l-o)/u;d*=f,h*=f,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var gc=new z,Bh=new _d,zh=new _d,Vh=new _d,sr=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(gc.subVectors(s[0],s[1]).add(s[0]),c=gc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=gc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Bh.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,m,x,g),zh.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,m,x,g),Vh.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),zh.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),Vh.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return i.set(Bh.calc(l),zh.calc(l),Vh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Om(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function e1(n,e){let t=1-n;return t*t*e}function t1(n,e){return 2*(1-n)*n*e}function n1(n,e){return n*n*e}function Uo(n,e,t,i){return e1(n,e)+t1(n,t)+n1(n,i)}function i1(n,e){let t=1-n;return t*t*t*e}function s1(n,e){let t=1-n;return 3*t*t*n*e}function r1(n,e){return 3*(1-n)*n*n*e}function a1(n,e){return n*n*n*e}function ko(n,e,t,i,s){return i1(n,e)+s1(n,t)+r1(n,i)+a1(n,s)}var $o=class extends ci{constructor(e=new Ie,t=new Ie,i=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends ci{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y),ko(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends ci{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends ci{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends ci{constructor(e=new Ie,t=new Ie,i=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Uo(e,s.x,r.x,a.x),Uo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends ci{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Uo(e,s.x,r.x,a.x),Uo(e,s.y,r.y,a.y),Uo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Om(o,l.x,c.x,f.x,u.x),Om(o,l.y,c.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:sr,CubicBezierCurve:$o,CubicBezierCurve3:Vc,EllipseCurve:Oa,LineCurve:jo,LineCurve3:Gc,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:el,SplineCurve:tl}),Wc=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Hc[s.type]().fromJSON(s))}return this}},Hr=class extends Wc{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new jo(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Qo(this.currentPoint.clone(),new Ie(e,t),new Ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new $o(this.currentPoint.clone(),new Ie(e,t),new Ie(i,s),new Ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new tl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Oa(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wr=class extends Hr{constructor(e){super(e),this.uuid=Wa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Hr().fromJSON(s))}return this}};function o1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=C0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=h1(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,u=l;for(let d=t;d<s;d+=t){let h=n[d],m=n[d+1];h<o&&(o=h),m<l&&(l=m),h>f&&(f=h),m>u&&(u=m)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return nl(r,a,t,o,l,c,0),a}function C0(n,e,t,i,s){let r;if(s===S1(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Bm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Bm(a/i|0,n[a],n[a+1],r);return r&&Ba(r,r.next)&&(sl(r),r=r.next),r}function qr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ba(t,t.next)||Zt(t.prev,t,t.next)===0)){if(sl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function nl(n,e,t,i,s,r,a){if(!n)return;!a&&r&&x1(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?c1(n,i,s,r):l1(n)){e.push(l.i,n.i,c.i),sl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=f1(qr(n),e),nl(n,e,t,i,s,r,2)):a===2&&u1(n,e,t,i,s,r):nl(qr(n),e,t,i,s,r,1);break}}}function l1(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=d&&m.y>=u&&m.y<=h&&Fo(s,o,r,l,a,c,m.x,m.y)&&Zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function c1(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,d=a.y,h=Math.min(o,l,c),m=Math.min(f,u,d),x=Math.max(o,l,c),g=Math.max(f,u,d),p=Zh(h,m,e,t,i),_=Zh(x,g,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=p&&b&&b.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Fo(o,f,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=h&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Fo(o,f,l,u,c,d,b.x,b.y)&&Zt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Fo(o,f,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=h&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Fo(o,f,l,u,c,d,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function f1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ba(i,s)&&P0(i,t,t.next,s)&&il(i,s)&&il(s,i)&&(e.push(i.i,t.i,s.i),sl(t),sl(t.next),t=n=s),t=t.next}while(t!==n);return qr(t)}function u1(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y1(a,o)){let l=I0(a,o);a=qr(a,a.next),l=qr(l,l.next),nl(a,e,t,i,s,r,0),nl(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function h1(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=C0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(_1(c))}s.sort(d1);for(let r=0;r<s.length;r++)t=p1(s[r],t);return t}function d1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function p1(n,e){let t=m1(n,e);if(!t)return e;let i=I0(t,n);return qr(i,i.next),qr(t,t.next)}function m1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ba(n,t))return t;do{if(Ba(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&R0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);il(t,n)&&(u<f||u===f&&(t.x>a.x||t.x===a.x&&g1(a,t)))&&(a=t,f=u)}t=t.next}while(t!==o);return a}function g1(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function x1(n,e,t,i){let s=n;do s.z===0&&(s.z=Zh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,v1(s)}function v1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Zh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function _1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function R0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Fo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&R0(n,e,t,i,s,r,a,o)}function y1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!b1(n,e)&&(il(n,e)&&il(e,n)&&M1(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||Ba(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ba(n,e){return n.x===e.x&&n.y===e.y}function P0(n,e,t,i){let s=vc(Zt(n,e,t)),r=vc(Zt(n,e,i)),a=vc(Zt(t,i,n)),o=vc(Zt(t,i,e));return!!(s!==r&&a!==o||s===0&&xc(n,t,e)||r===0&&xc(n,i,e)||a===0&&xc(t,n,i)||o===0&&xc(t,e,i))}function xc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function vc(n){return n>0?1:n<0?-1:0}function b1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&P0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function il(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function M1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function I0(n,e){let t=Jh(n.i,n.x,n.y),i=Jh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bm(n,e,t,i){let s=Jh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S1(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Kh=class{static triangulate(e,t,i=2){return o1(e,t,i)}},Fr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];zm(e),Vm(i,e);let a=e.length;t.forEach(zm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vm(i,t[l]);let o=Kh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var za=class n extends Gn{constructor(e=new Wr([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:w1,y,b=!1,S,M,T,v;if(p){y=p.getSpacedPoints(f),b=!0,d=!1;let ie=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(f,ie),M=new z,T=new z,v=new z}d||(g=0,h=0,m=0,x=0);let A=o.extractPoints(c),C=A.shape,w=A.holes;if(!Fr.isClockWise(C)){C=C.reverse();for(let ie=0,re=w.length;ie<re;ie++){let oe=w[ie];Fr.isClockWise(oe)&&(w[ie]=oe.reverse())}}function P(ie){let oe=10000000000000001e-36,he=ie[0];for(let N=1;N<=ie.length;N++){let Ce=N%ie.length,pe=ie[Ce],Le=pe.x-he.x,ve=pe.y-he.y,U=Le*Le+ve*ve,E=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(he.x),Math.abs(he.y)),W=oe*E*E;if(U<=W){ie.splice(Ce,1),N--;continue}he=pe}}P(C),w.forEach(P);let L=w.length,D=C;for(let ie=0;ie<L;ie++){let re=w[ie];C=C.concat(re)}function k(ie,re,oe){return re||et("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(re,oe)}let O=C.length;function Z(ie,re,oe){let he,N,Ce,pe=ie.x-re.x,Le=ie.y-re.y,ve=oe.x-ie.x,U=oe.y-ie.y,E=pe*pe+Le*Le,W=pe*U-Le*ve;if(Math.abs(W)>Number.EPSILON){let ne=Math.sqrt(E),me=Math.sqrt(ve*ve+U*U),ae=re.x-Le/ne,Ve=re.y+pe/ne,Se=oe.x-U/me,Ye=oe.y+ve/me,Ae=((Se-ae)*U-(Ye-Ve)*ve)/(pe*U-Le*ve);he=ae+pe*Ae-ie.x,N=Ve+Le*Ae-ie.y;let xe=he*he+N*N;if(xe<=2)return new Ie(he,N);Ce=Math.sqrt(xe/2)}else{let ne=!1;pe>Number.EPSILON?ve>Number.EPSILON&&(ne=!0):pe<-Number.EPSILON?ve<-Number.EPSILON&&(ne=!0):Math.sign(Le)===Math.sign(U)&&(ne=!0),ne?(he=-Le,N=pe,Ce=Math.sqrt(E)):(he=pe,N=Le,Ce=Math.sqrt(E/2))}return new Ie(he/Ce,N/Ce)}let j=[];for(let ie=0,re=D.length,oe=re-1,he=ie+1;ie<re;ie++,oe++,he++)oe===re&&(oe=0),he===re&&(he=0),j[ie]=Z(D[ie],D[oe],D[he]);let X=[],B,V=j.concat();for(let ie=0,re=L;ie<re;ie++){let oe=w[ie];B=[];for(let he=0,N=oe.length,Ce=N-1,pe=he+1;he<N;he++,Ce++,pe++)Ce===N&&(Ce=0),pe===N&&(pe=0),B[he]=Z(oe[he],oe[Ce],oe[pe]);X.push(B),V=V.concat(B)}let ce;if(g===0)ce=Fr.triangulateShape(D,w);else{let ie=[],re=[];for(let oe=0;oe<g;oe++){let he=oe/g,N=h*Math.cos(he*Math.PI/2),Ce=m*Math.sin(he*Math.PI/2)+x;for(let pe=0,Le=D.length;pe<Le;pe++){let ve=k(D[pe],j[pe],Ce);le(ve.x,ve.y,-N),he===0&&ie.push(ve)}for(let pe=0,Le=L;pe<Le;pe++){let ve=w[pe];B=X[pe];let U=[];for(let E=0,W=ve.length;E<W;E++){let ne=k(ve[E],B[E],Ce);le(ne.x,ne.y,-N),he===0&&U.push(ne)}he===0&&re.push(U)}}ce=Fr.triangulateShape(ie,re)}let ge=ce.length,_e=m+x;for(let ie=0;ie<O;ie++){let re=d?k(C[ie],V[ie],_e):C[ie];b?(T.copy(S.normals[0]).multiplyScalar(re.x),M.copy(S.binormals[0]).multiplyScalar(re.y),v.copy(y[0]).add(T).add(M),le(v.x,v.y,v.z)):le(re.x,re.y,0)}for(let ie=1;ie<=f;ie++)for(let re=0;re<O;re++){let oe=d?k(C[re],V[re],_e):C[re];b?(T.copy(S.normals[ie]).multiplyScalar(oe.x),M.copy(S.binormals[ie]).multiplyScalar(oe.y),v.copy(y[ie]).add(T).add(M),le(v.x,v.y,v.z)):le(oe.x,oe.y,u/f*ie)}for(let ie=g-1;ie>=0;ie--){let re=ie/g,oe=h*Math.cos(re*Math.PI/2),he=m*Math.sin(re*Math.PI/2)+x;for(let N=0,Ce=D.length;N<Ce;N++){let pe=k(D[N],j[N],he);le(pe.x,pe.y,u+oe)}for(let N=0,Ce=w.length;N<Ce;N++){let pe=w[N];B=X[N];for(let Le=0,ve=pe.length;Le<ve;Le++){let U=k(pe[Le],B[Le],he);b?le(U.x,U.y+y[f-1].y,y[f-1].x+oe):le(U.x,U.y,u+oe)}}}Q(),J();function Q(){let ie=s.length/3;if(d){let re=0,oe=O*re;for(let he=0;he<ge;he++){let N=ce[he];fe(N[2]+oe,N[1]+oe,N[0]+oe)}re=f+g*2,oe=O*re;for(let he=0;he<ge;he++){let N=ce[he];fe(N[0]+oe,N[1]+oe,N[2]+oe)}}else{for(let re=0;re<ge;re++){let oe=ce[re];fe(oe[2],oe[1],oe[0])}for(let re=0;re<ge;re++){let oe=ce[re];fe(oe[0]+O*f,oe[1]+O*f,oe[2]+O*f)}}i.addGroup(ie,s.length/3-ie,0)}function J(){let ie=s.length/3,re=0;H(D,re),re+=D.length;for(let oe=0,he=w.length;oe<he;oe++){let N=w[oe];H(N,re),re+=N.length}i.addGroup(ie,s.length/3-ie,1)}function H(ie,re){let oe=ie.length;for(;--oe>=0;){let he=oe,N=oe-1;N<0&&(N=ie.length-1);for(let Ce=0,pe=f+g*2;Ce<pe;Ce++){let Le=O*Ce,ve=O*(Ce+1),U=re+he+Le,E=re+N+Le,W=re+N+ve,ne=re+he+ve;$(U,E,W,ne)}}}function le(ie,re,oe){l.push(ie),l.push(re),l.push(oe)}function fe(ie,re,oe){Ue(ie),Ue(re),Ue(oe);let he=s.length/3,N=_.generateTopUV(i,s,he-3,he-2,he-1);ye(N[0]),ye(N[1]),ye(N[2])}function $(ie,re,oe,he){Ue(ie),Ue(re),Ue(he),Ue(re),Ue(oe),Ue(he);let N=s.length/3,Ce=_.generateSideWallUV(i,s,N-6,N-3,N-2,N-1);ye(Ce[0]),ye(Ce[1]),ye(Ce[3]),ye(Ce[1]),ye(Ce[2]),ye(Ce[3])}function Ue(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function ye(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return T1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hc[s.type]().fromJSON(s)),new n(i,e.options)}},w1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Ie(r,a),new Ie(o,l),new Ie(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],u=e[i*3+2],d=e[s*3],h=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Ie(a,1-l),new Ie(c,1-u),new Ie(d,1-m),new Ie(x,1-p)]:[new Ie(o,1-l),new Ie(f,1-u),new Ie(h,1-m),new Ie(g,1-p)]}};function T1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oi=class n extends Gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,u=e/o,d=t/l,h=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let _=p*d-a;for(let y=0;y<c;y++){let b=y*u-r;m.push(b,-_,0),x.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+c*p,b=_+c*(p+1),S=_+1+c*(p+1),M=_+1+c*p;h.push(y,b,M),h.push(b,S,M)}this.setIndex(h),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var An=class n extends Gn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new z,d=new z,h=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],y=p/i,b=0;p===0&&a===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let M=S/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+M*r)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(M+b,1-y),_.push(c++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=f[p][_+1],b=f[p][_],S=f[p+1][_],M=f[p+1][_+1];(p!==0||a>0)&&h.push(y,b,M),(p!==i-1||l<Math.PI)&&h.push(b,S,M)}this.setIndex(h),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bi=class n extends Gn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],u=[],d=new z,h=new z,m=new z;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let p=0;p<=s;p++){let _=p/s*r;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),c.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(h,d).normalize(),f.push(m.x,m.y,m.z),u.push(p/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,y=(s+1)*(x-1)+g,b=(s+1)*x+g;l.push(p,_,b),l.push(_,y,b)}this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xr=class n extends Gn{constructor(e=new el(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Ie,f=new z,u=[],d=[],h=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(h,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){f=e.getPointAt(y/t,f);let b=a.normals[y],S=a.binormals[y];for(let M=0;M<=s;M++){let T=M/s*Math.PI*2,v=Math.sin(T),A=-Math.cos(T);l.x=A*b.x+v*S.x,l.y=A*b.y+v*S.y,l.z=A*b.z+v*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let b=1;b<=s;b++){let S=(s+1)*(y-1)+(b-1),M=(s+1)*y+(b-1),T=(s+1)*y+b,v=(s+1)*(y-1)+b;m.push(S,M,v),m.push(M,T,v)}}function _(){for(let y=0;y<=t;y++)for(let b=0;b<=s;b++)c.x=y/t,c.y=b/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Hc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Kr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=Kr(n[t]);for(let s in i)e[s]=i[s]}return e}function A1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var L0={clone:Kr,merge:Un},E1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=A1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},qc=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xc=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yc=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _c(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var rr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zc=class extends rr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wh:r=e,o=2*t-i;break;case qh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wh:a=e,l=2*i-t;break;case qh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-h)*g+(1.5+h)*x+.5*m,b=h*g-h*x;for(let S=0;S!==o;++S)r[S]=p*a[f+S]+_*a[c+S]+y*a[l+S]+b*a[u+S];return r}},Jc=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),u=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*f;return r}},Kc=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$c=class extends rr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.settings||this.DefaultSettings_,u=f.inTangents,d=f.outTangents;if(!u||!d){let x=(i-t)/(s-t),g=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*x;return r}let h=o*2,m=e-1;for(let x=0;x!==o;++x){let g=a[c+x],p=a[l+x],_=m*h+x*2,y=d[_],b=d[_+1],S=e*h+x*2,M=u[S],T=u[S+1],v=(i-t)/(s-t),A,C,w,R,P;for(let L=0;L<8;L++){A=v*v,C=A*v,w=1-v,R=w*w,P=R*w;let k=P*t+3*R*v*y+3*w*A*M+C*s-i;if(Math.abs(k)<1e-10)break;let O=3*R*(y-t)+6*w*v*(M-y)+3*A*(s-M);if(Math.abs(O)<1e-10)break;v=v-k/O,v=Math.max(0,Math.min(1,v))}r[x]=P*g+3*R*v*b+3*w*A*T+C*p}return r}},fi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_c(t,this.TimeBufferType),this.values=_c(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_c(e.times,Array),values:_c(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $c(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case Dc:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break;case Gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return Mc;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,h=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[h+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[u+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Dc;var ar=class extends fi{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=No;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};jc.prototype.ValueTypeName="color";var Qc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Qc.prototype.ValueTypeName="number";var ef=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)rs.slerpFlat(r,0,a,c-o,a,c,l);return r}},rl=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends fi{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=No;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var tf=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};tf.prototype.ValueTypeName="vector";var nf=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){let h=c[u],m=c[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new nf,sf=class{constructor(e){this.manager=e!==void 0?e:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sf.DEFAULT_MATERIAL_NAME="__DEFAULT";var yc=new z,bc=new rs,ts=new z,al=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,bc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,bc,ts.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(yc,bc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,bc,ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},er=new z,Gm=new Ie,Hm=new Ie,Fn=class extends al{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Gm,Hm),t.subVectors(Hm,Gm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yr=class extends al{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var La=-90,Da=1,rf=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(La,Da,e,t);s.layers=this.layers,this.add(s);let r=new Fn(La,Da,e,t);r.layers=this.layers,this.add(r);let a=new Fn(La,Da,e,t);a.layers=this.layers,this.add(a);let o=new Fn(La,Da,e,t);o.layers=this.layers,this.add(o);let l=new Fn(La,Da,e,t);l.layers=this.layers,this.add(l);let c=new Fn(La,Da,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},af=class extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bd="\\[\\]\\.:\\/",R1=new RegExp("["+bd+"]","g"),Md="[^"+bd+"]",P1="[^"+bd.replace("\\.","")+"]",I1=/((?:WC+[\/:])*)/.source.replace("WC",Md),L1=/(WCOD+)?/.source.replace("WCOD",P1),D1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Md),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Md),U1=new RegExp("^"+I1+L1+D1+F1+"$"),k1=["material","materials","bones","map"],$h=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R1,"")}static parseTrackName(e){let t=U1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);k1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=$h;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $w=new Float32Array(1);function Sd(n,e,t,i){let s=N1(i);switch(t){case md:return n*e;case df:return n*e/s.components*s.byteLength;case pf:return n*e/s.components*s.byteLength;case Jr:return n*e*2/s.components*s.byteLength;case mf:return n*e*2/s.components*s.byteLength;case gd:return n*e*3/s.components*s.byteLength;case Kn:return n*e*4/s.components*s.byteLength;case gf:return n*e*4/s.components*s.byteLength;case fl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vf:case yf:return Math.max(n,16)*Math.max(e,8)/4;case xf:case _f:return Math.max(n,8)*Math.max(e,8)/2;case bf:case Mf:case wf:case Tf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sf:case Af:case Ef:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case If:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Df:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Of:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gf:case Hf:case Wf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qf:case Xf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yf:case Zf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N1(n){switch(n){case ui:case ud:return{byteLength:1,components:1};case Ga:case hd:case us:return{byteLength:2,components:1};case uf:case hf:return{byteLength:2,components:4};case hi:case ff:case Si:return{byteLength:4,components:1};case dd:case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function ng(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function B1(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let f=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,f);else{u.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<u.length;h++){let m=u[d],x=u[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let h=0,m=u.length;h<m;h++){let x=u[h];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V1=`#ifdef USE_ALPHAHASH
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
#endif`,G1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X1=`#ifdef USE_AOMAP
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
#endif`,Y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z1=`#ifdef USE_BATCHING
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
#endif`,J1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q1=`#ifdef USE_IRIDESCENCE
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
#endif`,ev=`#ifdef USE_BUMPMAP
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cv=`#define PI 3.141592653589793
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
} // validated`,fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uv=`vec3 transformedNormal = objectNormal;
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
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ev=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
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
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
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
#endif`,Ov=`uniform sampler2D dfgLUT;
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
}`,Bv=`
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
#endif`,zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jv=`#if defined( USE_POINTS_UV )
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
#endif`,Kv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,n_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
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
}`,X_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,Z_=`#define DISTANCE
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,oy=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,cy=`#define STANDARD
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
}`,fy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,hy=`#define TOON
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
}`,dy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,xy=`uniform float rotation;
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
}`,vy=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:z1,alphahash_pars_fragment:V1,alphamap_fragment:G1,alphamap_pars_fragment:H1,alphatest_fragment:W1,alphatest_pars_fragment:q1,aomap_fragment:X1,aomap_pars_fragment:Y1,batching_pars_vertex:Z1,batching_vertex:J1,begin_vertex:K1,beginnormal_vertex:$1,bsdfs:j1,iridescence_fragment:Q1,bumpmap_pars_fragment:ev,clipping_planes_fragment:tv,clipping_planes_pars_fragment:nv,clipping_planes_pars_vertex:iv,clipping_planes_vertex:sv,color_fragment:rv,color_pars_fragment:av,color_pars_vertex:ov,color_vertex:lv,common:cv,cube_uv_reflection_fragment:fv,defaultnormal_vertex:uv,displacementmap_pars_vertex:hv,displacementmap_vertex:dv,emissivemap_fragment:pv,emissivemap_pars_fragment:mv,colorspace_fragment:gv,colorspace_pars_fragment:xv,envmap_fragment:vv,envmap_common_pars_fragment:_v,envmap_pars_fragment:yv,envmap_pars_vertex:bv,envmap_physical_pars_fragment:Lv,envmap_vertex:Mv,fog_vertex:Sv,fog_pars_vertex:wv,fog_fragment:Tv,fog_pars_fragment:Av,gradientmap_pars_fragment:Ev,lightmap_pars_fragment:Cv,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Pv,lights_pars_begin:Iv,lights_toon_fragment:Dv,lights_toon_pars_fragment:Fv,lights_phong_fragment:Uv,lights_phong_pars_fragment:kv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Ov,lights_fragment_begin:Bv,lights_fragment_maps:zv,lights_fragment_end:Vv,logdepthbuf_fragment:Gv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:qv,map_fragment:Xv,map_pars_fragment:Yv,map_particle_fragment:Zv,map_particle_pars_fragment:Jv,metalnessmap_fragment:Kv,metalnessmap_pars_fragment:$v,morphinstance_vertex:jv,morphcolor_vertex:Qv,morphnormal_vertex:e_,morphtarget_pars_vertex:t_,morphtarget_vertex:n_,normal_fragment_begin:i_,normal_fragment_maps:s_,normal_pars_fragment:r_,normal_pars_vertex:a_,normal_vertex:o_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:u_,iridescence_pars_fragment:h_,opaque_fragment:d_,packing:p_,premultiplied_alpha_fragment:m_,project_vertex:g_,dithering_fragment:x_,dithering_pars_fragment:v_,roughnessmap_fragment:__,roughnessmap_pars_fragment:y_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:M_,shadowmap_vertex:S_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:E_,skinnormal_vertex:C_,specularmap_fragment:R_,specularmap_pars_fragment:P_,tonemapping_fragment:I_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:F_,uv_pars_fragment:U_,uv_pars_vertex:k_,uv_vertex:N_,worldpos_vertex:O_,background_vert:B_,background_frag:z_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:H_,cube_frag:W_,depth_vert:q_,depth_frag:X_,distance_vert:Y_,distance_frag:Z_,equirect_vert:J_,equirect_frag:K_,linedashed_vert:$_,linedashed_frag:j_,meshbasic_vert:Q_,meshbasic_frag:ey,meshlambert_vert:ty,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:ay,meshphong_vert:oy,meshphong_frag:ly,meshphysical_vert:cy,meshphysical_frag:fy,meshtoon_vert:uy,meshtoon_frag:hy,points_vert:dy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:xy,sprite_frag:vy},Fe={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},ds={basic:{uniforms:Un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Un([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Un([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new yt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Un([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Un([Fe.points,Fe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Un([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Un([Fe.common,Fe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Un([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Un([Fe.sprite,Fe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Un([Fe.common,Fe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Un([Fe.lights,Fe.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};ds.physical={uniforms:Un([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var $f={r:0,b:0,g:0},$r=new as,_y=new kt;function yy(n,e,t,i,s,r){let a=new yt(0),o=s===!0?0:1,l,c,f=null,u=0,d=null;function h(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let b=_.backgroundBlurriness>0;y=e.get(y,b)}return y}function m(_){let y=!1,b=h(_);b===null?g(a,o):b&&b.isColor&&(g(b,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,y){let b=h(y);b&&(b.isCubeTexture||b.mapping===ll)?(c===void 0&&(c=new Et(new Mi(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Kr(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),$r.copy(y.backgroundRotation),$r.x*=-1,$r.y*=-1,$r.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler($r)),c.material.toneMapped=bt.getTransfer(b.colorSpace)!==It,(f!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Et(new Oi(2,2),new rn({name:"BackgroundMaterial",uniforms:Kr(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=bt.getTransfer(b.colorSpace)!==It,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,y){_.getRGB($f,yd(n)),t.buffers.color.setClear($f.r,$f.g,$f.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:x,dispose:p}}function by(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(w,R,P,L,D){let k=!1,O=u(w,L,P,R);r!==O&&(r=O,c(r.object)),k=h(w,L,P,D),k&&m(w,L,P,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,b(w,R,P,L),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function f(w){return n.deleteVertexArray(w)}function u(w,R,P,L){let D=L.wireframe===!0,k=i[R.id];k===void 0&&(k={},i[R.id]=k);let O=w.isInstancedMesh===!0?w.id:0,Z=k[O];Z===void 0&&(Z={},k[O]=Z);let j=Z[P.id];j===void 0&&(j={},Z[P.id]=j);let X=j[D];return X===void 0&&(X=d(l()),j[D]=X),X}function d(w){let R=[],P=[],L=[];for(let D=0;D<t;D++)R[D]=0,P[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:L,object:w,attributes:{},index:null}}function h(w,R,P,L){let D=r.attributes,k=R.attributes,O=0,Z=P.getAttributes();for(let j in Z)if(Z[j].location>=0){let B=D[j],V=k[j];if(V===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),B===void 0||B.attribute!==V||V&&B.data!==V.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function m(w,R,P,L){let D={},k=R.attributes,O=0,Z=P.getAttributes();for(let j in Z)if(Z[j].location>=0){let B=k[j];B===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));let V={};V.attribute=B,B&&B.data&&(V.data=B.data),D[j]=V,O++}r.attributes=D,r.attributesNum=O,r.index=L}function x(){let w=r.newAttributes;for(let R=0,P=w.length;R<P;R++)w[R]=0}function g(w){p(w,0)}function p(w,R){let P=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;P[w]=1,L[w]===0&&(n.enableVertexAttribArray(w),L[w]=1),D[w]!==R&&(n.vertexAttribDivisor(w,R),D[w]=R)}function _(){let w=r.newAttributes,R=r.enabledAttributes;for(let P=0,L=R.length;P<L;P++)R[P]!==w[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function y(w,R,P,L,D,k,O){O===!0?n.vertexAttribIPointer(w,R,P,D,k):n.vertexAttribPointer(w,R,P,L,D,k)}function b(w,R,P,L){x();let D=L.attributes,k=P.getAttributes(),O=R.defaultAttributeValues;for(let Z in k){let j=k[Z];if(j.location>=0){let X=D[Z];if(X===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){let B=X.normalized,V=X.itemSize,ce=e.get(X);if(ce===void 0)continue;let ge=ce.buffer,_e=ce.type,Q=ce.bytesPerElement,J=_e===n.INT||_e===n.UNSIGNED_INT||X.gpuType===ff;if(X.isInterleavedBufferAttribute){let H=X.data,le=H.stride,fe=X.offset;if(H.isInstancedInterleavedBuffer){for(let $=0;$<j.locationSize;$++)p(j.location+$,H.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let $=0;$<j.locationSize;$++)g(j.location+$);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let $=0;$<j.locationSize;$++)y(j.location+$,V/j.locationSize,_e,B,le*Q,(fe+V/j.locationSize*$)*Q,J)}else{if(X.isInstancedBufferAttribute){for(let H=0;H<j.locationSize;H++)p(j.location+H,X.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let H=0;H<j.locationSize;H++)g(j.location+H);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let H=0;H<j.locationSize;H++)y(j.location+H,V/j.locationSize,_e,B,V*Q,V/j.locationSize*H*Q,J)}}else if(O!==void 0){let B=O[Z];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(j.location,B);break;case 3:n.vertexAttrib3fv(j.location,B);break;case 4:n.vertexAttrib4fv(j.location,B);break;default:n.vertexAttrib1fv(j.location,B)}}}}_()}function S(){A();for(let w in i){let R=i[w];for(let P in R){let L=R[P];for(let D in L){let k=L[D];for(let O in k)f(k[O].object),delete k[O];delete L[D]}}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let P in R){let L=R[P];for(let D in L){let k=L[D];for(let O in k)f(k[O].object),delete k[O];delete L[D]}}delete i[w.id]}function T(w){for(let R in i){let P=i[R];for(let L in P){let D=P[L];if(D[w.id]===void 0)continue;let k=D[w.id];for(let O in k)f(k[O].object),delete k[O];delete D[w.id]}}}function v(w){for(let R in i){let P=i[R],L=w.isInstancedMesh===!0?w.id:0,D=P[L];if(D!==void 0){for(let k in D){let O=D[k];for(let Z in O)f(O[Z].object),delete O[Z];delete D[k]}delete P[L],Object.keys(P).length===0&&delete i[R]}}}function A(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function My(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function a(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),t.update(f,i,u))}function o(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let h=0;for(let m=0;m<u;m++)h+=f[m];t.update(h,i,1)}function l(c,f,u,d){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)a(c[m],f[m],d[m]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=f[x]*d[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Sy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Kn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let v=T===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ui&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Si&&!v)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(nt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:M}}function wy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ns,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||i!==0||s;return s=d,i=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let _=r?0:i,y=_*4,b=p.clippingState||null;l.value=b,b=f(m,d,y,h);for(let S=0;S!==y;++S)b[S]=t[S];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,h,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=h+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,b=h;y!==x;++y,b+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var fr=4,F0=[.125,.215,.35,.446,.526,.582],Qr=20,Ty=256,pl=new Yr,U0=new yt,wd=null,Td=0,Ad=0,Ed=!1,Ay=new z,Qf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ay}=r;wd=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(wd,Td,Ad),this._renderer.xr.enabled=Ed,e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wd=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:us,format:Kn,colorSpace:Or,depthBuffer:!1},s=k0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=k0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ey(r)),this._blurMaterial=Ry(r,e,t),this._ggxMaterial=Cy(r,e,t)}return s}_compileMaterial(e){let t=new Et(new Gn,e);this._renderer.compile(t,pl)}_sceneToCubeUV(e,t,i,s,r){let l=new Fn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(U0),u.toneMapping=zi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Et(new Mi,new un({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,p=!0):(g.color.copy(U0),p=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[y],r.y,r.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[y]));let S=this._cubeSize;qa(s,b*S,y>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(x,l),u.render(e,l)}u.toneMapping=h,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===lr||e.mapping===Zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=N0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,pl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),d=0+c*1.25,h=u*d,{_lodMax:m}=this,x=this._sizeLods[i],g=3*x*(i>m-fr?i-m+fr:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=m-t,qa(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,pl),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-i,qa(e,g,p,3*x,2*x),s.setRenderTarget(e),s.render(o,pl)}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");let f=3,u=this._lodMeshes[s];u.material=c;let d=c.uniforms,h=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Qr-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):Qr;g>Qr&&nt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qr}`);let p=[],_=0;for(let T=0;T<Qr;++T){let v=T/x,A=Math.exp(-v*v/2);p.push(A),T===0?_+=A:T<g&&(_+=2*A)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let b=this._sizeLods[s],S=3*b*(s>y-fr?s-y+fr:0),M=4*(this._cubeSize-b);qa(t,S,M,3*b,2*b),l.setRenderTarget(t),l.render(u,pl)}};function Ey(n){let e=[],t=[],i=[],s=n,r=n-fr+1+F0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-fr?l=F0[a-n+fr-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*h),y=new Float32Array(g*m*h),b=new Float32Array(p*m*h);for(let M=0;M<h;M++){let T=M%3*2/3-1,v=M>2?0:-1,A=[T,v,0,T+2/3,v,0,T+2/3,v+1,0,T,v,0,T+2/3,v+1,0,T,v+1,0];_.set(A,x*m*M),y.set(d,g*m*M);let C=[M,M,M,M,M,M];b.set(C,p*m*M)}let S=new Gn;S.setAttribute("position",new Jn(_,x)),S.setAttribute("uv",new Jn(y,g)),S.setAttribute("faceIndex",new Jn(b,p)),i.push(new Et(S,null)),s>fr&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function k0(n,e,t){let i=new Vn(n,e,t);return i.texture.mapping=ll,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Cy(n,e,t){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ty,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Ry(n,e,t){let i=new Float32Array(Qr),s=new z(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function N0(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function O0(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function nu(){return`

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
	`}var eu=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:cs});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===fs&&(t.minFilter=fn),new rf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function Py(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===of||h===lf)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new eu(m.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,m=h===of||h===lf,x=h===lr||h===Zr;if(m||x){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Qf(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Qf(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,h){return h===of?d.mapping=lr:h===lf&&(d.mapping=Zr),d}function l(d){let h=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function c(d){let h=d.target;h.removeEventListener("dispose",c);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Iy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vo("WebGLRenderer: "+i+" extension not supported."),s}}}function Ly(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function c(u){let d=[],h=u.index,m=u.attributes.position,x=0;if(m===void 0)return;if(h!==null){let _=h.array;x=h.version;for(let y=0,b=_.length;y<b;y+=3){let S=_[y+0],M=_[y+1],T=_[y+2];d.push(S,M,M,T,T,S)}}else{let _=m.array;x=m.version;for(let y=0,b=_.length/3-1;y<b;y+=3){let S=y+0,M=y+1,T=y+2;d.push(S,M,M,T,T,S)}}let g=new(m.count>=65535?qo:Wo)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function f(u){let d=r.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function Dy(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,d*a,m),t.update(h,i,m))}function f(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,i,1)}function u(d,h,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,h[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=h[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Fy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Uy(n,e,t){let i=new WeakMap,s=new Wt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;h===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*S*4*u),T=new Go(M,b,S,u);T.type=Si,T.needsUpdate=!0;let v=y*4;for(let C=0;C<u;C++){let w=g[C],R=p[C],P=_[C],L=b*S*4*C;for(let D=0;D<w.count;D++){let k=D*v;h===!0&&(s.fromBufferAttribute(w,D),M[L+k+0]=s.x,M[L+k+1]=s.y,M[L+k+2]=s.z,M[L+k+3]=0),m===!0&&(s.fromBufferAttribute(R,D),M[L+k+4]=s.x,M[L+k+5]=s.y,M[L+k+6]=s.z,M[L+k+7]=0),x===!0&&(s.fromBufferAttribute(P,D),M[L+k+8]=s.x,M[L+k+9]=s.y,M[L+k+10]=s.z,M[L+k+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Ie(b,S)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ky(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Ny={[id]:"LINEAR_TONE_MAPPING",[sd]:"REINHARD_TONE_MAPPING",[rd]:"CINEON_TONE_MAPPING",[ad]:"ACES_FILMIC_TONE_MAPPING",[ld]:"AGX_TONE_MAPPING",[cd]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function Oy(n,e,t,i,s){let r=new Vn(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),a=new Vn(e,t,{type:us,depthBuffer:!1,stencilBuffer:!1}),o=new Gn;o.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new zt([0,2,0,0,2,0],2));let l=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Et(o,l),f=new Yr(-1,1,1,-1,0,1),u=null,d=null,h=!1,m,x=null,g=[],p=!1;this.setSize=function(_,y){r.setSize(_,y),a.setSize(_,y);for(let b=0;b<g.length;b++){let S=g[b];S.setSize&&S.setSize(_,y)}},this.setEffects=function(_){g=_,p=g.length>0&&g[0].isRenderPass===!0;let y=r.width,b=r.height;for(let S=0;S<g.length;S++){let M=g[S];M.setSize&&M.setSize(y,b)}},this.begin=function(_,y){if(h||_.toneMapping===zi&&g.length===0)return!1;if(x=y,y!==null){let b=y.width,S=y.height;(r.width!==b||r.height!==S)&&this.setSize(b,S)}return p===!1&&_.setRenderTarget(r),m=_.toneMapping,_.toneMapping=zi,!0},this.hasRenderPass=function(){return p},this.end=function(_,y){_.toneMapping=m,h=!0;let b=r,S=a;for(let M=0;M<g.length;M++){let T=g[M];if(T.enabled!==!1&&(T.render(_,S,b,y),T.needsSwap!==!1)){let v=b;b=S,S=v}}if(u!==_.outputColorSpace||d!==_.toneMapping){u=_.outputColorSpace,d=_.toneMapping,l.defines={},bt.getTransfer(u)===It&&(l.defines.SRGB_TRANSFER="");let M=Ny[d];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(x),_.render(c,f),x=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var ig=new zn,Pd=new ls(1,1),sg=new Go,rg=new Nc,ag=new Zo,B0=[],z0=[],V0=new Float32Array(16),G0=new Float32Array(9),H0=new Float32Array(4);function Ya(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=B0[s];if(r===void 0&&(r=new Float32Array(s),B0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function iu(n,e){let t=z0[e];t===void 0&&(t=new Int32Array(e),z0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function Hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;H0.set(i),n.uniformMatrix2fv(this.addr,!1,H0),pn(t,i)}}function Wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;G0.set(i),n.uniformMatrix3fv(this.addr,!1,G0),pn(t,i)}}function qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;V0.set(i),n.uniformMatrix4fv(this.addr,!1,V0),pn(t,i)}}function Xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function Ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function eb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pd.compareFunction=t.isReversedDepthBuffer()?Kf:Jf,r=Pd):r=ig,t.setTexture2D(e||r,s)}function tb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||rg,s)}function nb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ag,s)}function ib(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||sg,s)}function sb(n){switch(n){case 5126:return By;case 35664:return zy;case 35665:return Vy;case 35666:return Gy;case 35674:return Hy;case 35675:return Wy;case 35676:return qy;case 5124:case 35670:return Xy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return Jy;case 5125:return Ky;case 36294:return $y;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function rb(n,e){n.uniform1fv(this.addr,e)}function ab(n,e){let t=Ya(e,this.size,2);n.uniform2fv(this.addr,t)}function ob(n,e){let t=Ya(e,this.size,3);n.uniform3fv(this.addr,t)}function lb(n,e){let t=Ya(e,this.size,4);n.uniform4fv(this.addr,t)}function cb(n,e){let t=Ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fb(n,e){let t=Ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ub(n,e){let t=Ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hb(n,e){n.uniform1iv(this.addr,e)}function db(n,e){n.uniform2iv(this.addr,e)}function pb(n,e){n.uniform3iv(this.addr,e)}function mb(n,e){n.uniform4iv(this.addr,e)}function gb(n,e){n.uniform1uiv(this.addr,e)}function xb(n,e){n.uniform2uiv(this.addr,e)}function vb(n,e){n.uniform3uiv(this.addr,e)}function _b(n,e){n.uniform4uiv(this.addr,e)}function yb(n,e,t){let i=this.cache,s=e.length,r=iu(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Pd:a=ig;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function bb(n,e,t){let i=this.cache,s=e.length,r=iu(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rg,r[a])}function Mb(n,e,t){let i=this.cache,s=e.length,r=iu(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ag,r[a])}function Sb(n,e,t){let i=this.cache,s=e.length,r=iu(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sg,r[a])}function wb(n){switch(n){case 5126:return rb;case 35664:return ab;case 35665:return ob;case 35666:return lb;case 35674:return cb;case 35675:return fb;case 35676:return ub;case 5124:case 35670:return hb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return xb;case 36295:return vb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}var Id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sb(t.type)}},Ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wb(t.type)}},Dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Cd=/(\w+)(\])?(\[|\.)?/g;function W0(n,e){n.seq.push(e),n.map[e.id]=e}function Tb(n,e,t){let i=n.name,s=i.length;for(Cd.lastIndex=0;;){let r=Cd.exec(i),a=Cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){W0(t,c===void 0?new Id(o,n,e):new Ld(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Dd(o),W0(t,u)),t=u}}}var Xa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Tb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function q0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ab=37297,Eb=0;function Cb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var X0=new ft;function Rb(n){bt._getMatrix(X0,bt.workingColorSpace,n);let e=`mat3( ${X0.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case Oo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Y0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cb(n.getShaderSource(e),o)}else return r}function Pb(n,e){let t=Rb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Ib={[id]:"Linear",[sd]:"Reinhard",[rd]:"Cineon",[ad]:"ACESFilmic",[ld]:"AgX",[cd]:"Neutral",[od]:"Custom"};function Lb(n,e){let t=Ib[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jf=new z;function Db(){bt.getLuminanceCoefficients(jf);let n=jf.x.toFixed(4),e=jf.y.toFixed(4),t=jf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function Ub(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function gl(n){return n!==""}function Z0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function J0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fd(n){return n.replace(Nb,Bb)}var Ob=new Map;function Bb(n,e){let t=ht[e];if(t===void 0){let i=Ob.get(e);if(i!==void 0)t=ht[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fd(t)}var zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(n){return n.replace(zb,Vb)}function Vb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Gb={[ol]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function Hb(n){return Gb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wb={[lr]:"ENVMAP_TYPE_CUBE",[Zr]:"ENVMAP_TYPE_CUBE",[ll]:"ENVMAP_TYPE_CUBE_UV"};function qb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Wb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Xb={[Zr]:"ENVMAP_MODE_REFRACTION"};function Yb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zb={[nd]:"ENVMAP_BLENDING_MULTIPLY",[u0]:"ENVMAP_BLENDING_MIX",[h0]:"ENVMAP_BLENDING_ADD"};function Jb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Zb[n.combine]||"ENVMAP_BLENDING_NONE"}function Kb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $b(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Hb(t),c=qb(t),f=Yb(t),u=Jb(t),d=Kb(t),h=Fb(t),m=Ub(r),x=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gl).join(`
`),p.length>0&&(p+=`
`)):(g=[$0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),p=[$0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?ht.tonemapping_pars_fragment:"",t.toneMapping!==zi?Lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Pb("linearToOutputTexel",t.outputColorSpace),Db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),a=Fd(a),a=Z0(a,t),a=J0(a,t),o=Fd(o),o=Z0(o,t),o=J0(o,t),a=K0(a),o=K0(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+a,b=_+p+o,S=q0(s,s.VERTEX_SHADER,y),M=q0(s,s.FRAGMENT_SHADER,b);s.attachShader(x,S),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(w){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(M)||"",D=R.trim(),k=P.trim(),O=L.trim(),Z=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,M);else{let X=Y0(s,S,"vertex"),B=Y0(s,M,"fragment");et("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+X+`
`+B)}else D!==""?nt("WebGLProgram: Program Info Log:",D):(k===""||O==="")&&(j=!1);j&&(w.diagnostics={runnable:Z,programLog:D,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(S),s.deleteShader(M),v=new Xa(s,x),A=kb(s,x)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,Ab)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var jb=0,Ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kd(e),t.set(e,i)),i}},kd=class{constructor(e){this.id=jb++,this.code=e,this.usedTimes=0}};function Qb(n,e,t,i,s,r){let a=new Ho,o=new Ud,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,d=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,A,C,w,R){let P=w.fog,L=R.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||D,k),Z=O&&O.mapping===ll?O.image.height:null,j=h[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&nt("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,B=X!==void 0?X.length:0,V=0;L.morphAttributes.position!==void 0&&(V=1),L.morphAttributes.normal!==void 0&&(V=2),L.morphAttributes.color!==void 0&&(V=3);let ce,ge,_e,Q;if(j){let Lt=ds[j];ce=Lt.vertexShader,ge=Lt.fragmentShader}else ce=v.vertexShader,ge=v.fragmentShader,o.update(v),_e=o.getVertexShaderID(v),Q=o.getFragmentShaderID(v);let J=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),le=R.isInstancedMesh===!0,fe=R.isBatchedMesh===!0,$=!!v.map,Ue=!!v.matcap,ye=!!O,ie=!!v.aoMap,re=!!v.lightMap,oe=!!v.bumpMap,he=!!v.normalMap,N=!!v.displacementMap,Ce=!!v.emissiveMap,pe=!!v.metalnessMap,Le=!!v.roughnessMap,ve=v.anisotropy>0,U=v.clearcoat>0,E=v.dispersion>0,W=v.iridescence>0,ne=v.sheen>0,me=v.transmission>0,ae=ve&&!!v.anisotropyMap,Ve=U&&!!v.clearcoatMap,Se=U&&!!v.clearcoatNormalMap,Ye=U&&!!v.clearcoatRoughnessMap,Ae=W&&!!v.iridescenceMap,xe=W&&!!v.iridescenceThicknessMap,de=ne&&!!v.sheenColorMap,Ee=ne&&!!v.sheenRoughnessMap,ze=!!v.specularMap,Pe=!!v.specularColorMap,st=!!v.specularIntensityMap,q=me&&!!v.transmissionMap,we=me&&!!v.thicknessMap,Te=!!v.gradientMap,He=!!v.alphaMap,be=v.alphaTest>0,ue=!!v.alphaHash,qe=!!v.extensions,ot=zi;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Bt={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:ce,fragmentShader:ge,defines:v.defines,customVertexShaderID:_e,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:fe,batchingColor:fe&&R._colorsTexture!==null,instancing:le,instancingColor:le&&R.instanceColor!==null,instancingMorph:le&&R.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Or,alphaToCoverage:!!v.alphaToCoverage,map:$,matcap:Ue,envMap:ye,envMapMode:ye&&O.mapping,envMapCubeUVHeight:Z,aoMap:ie,lightMap:re,bumpMap:oe,normalMap:he,displacementMap:N,emissiveMap:Ce,normalMapObjectSpace:he&&v.normalMapType===g0,normalMapTangentSpace:he&&v.normalMapType===m0,metalnessMap:pe,roughnessMap:Le,anisotropy:ve,anisotropyMap:ae,clearcoat:U,clearcoatMap:Ve,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ye,dispersion:E,iridescence:W,iridescenceMap:Ae,iridescenceThicknessMap:xe,sheen:ne,sheenColorMap:de,sheenRoughnessMap:Ee,specularMap:ze,specularColorMap:Pe,specularIntensityMap:st,transmission:me,transmissionMap:q,thicknessMap:we,gradientMap:Te,opaque:v.transparent===!1&&v.blending===Ur&&v.alphaToCoverage===!1,alphaMap:He,alphaTest:be,alphaHash:ue,combine:v.combine,mapUv:$&&m(v.map.channel),aoMapUv:ie&&m(v.aoMap.channel),lightMapUv:re&&m(v.lightMap.channel),bumpMapUv:oe&&m(v.bumpMap.channel),normalMapUv:he&&m(v.normalMap.channel),displacementMapUv:N&&m(v.displacementMap.channel),emissiveMapUv:Ce&&m(v.emissiveMap.channel),metalnessMapUv:pe&&m(v.metalnessMap.channel),roughnessMapUv:Le&&m(v.roughnessMap.channel),anisotropyMapUv:ae&&m(v.anisotropyMap.channel),clearcoatMapUv:Ve&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(v.sheenRoughnessMap.channel),specularMapUv:ze&&m(v.specularMap.channel),specularColorMapUv:Pe&&m(v.specularColorMap.channel),specularIntensityMapUv:st&&m(v.specularIntensityMap.channel),transmissionMapUv:q&&m(v.transmissionMap.channel),thicknessMapUv:we&&m(v.thicknessMap.channel),alphaMapUv:He&&m(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(he||ve),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&($||He),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:V,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:$&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===It,decodeVideoTextureEmissive:Ce&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===It,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hn,flipSided:v.side===Hn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function g(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)A.push(C),A.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(A,v),_(A,v),A.push(n.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function p(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function _(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let A=h[v.type],C;if(A){let w=ds[A];C=L0.clone(w.uniforms)}else C=v.uniforms;return C}function b(v,A){let C=f.get(A);return C!==void 0?++C.usedTimes:(C=new $b(n,A,v,s),c.push(C),f.set(A,C)),C}function S(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:T}}function eM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function tM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function j0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Q0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,m,x,g,p){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},n[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=m,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function l(d,h,m,x,g,p){let _=o(d,h,m,x,g,p);m.transmission>0?i.push(_):m.transparent===!0?s.push(_):t.push(_)}function c(d,h,m,x,g,p){let _=o(d,h,m,x,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function f(d,h){t.length>1&&t.sort(d||tM),i.length>1&&i.sort(h||j0),s.length>1&&s.sort(h||j0)}function u(){for(let d=e,h=n.length;d<h;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function nM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Q0,n.set(i,[a])):s>=r.length?(a=new Q0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function iM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new yt};break;case"SpotLight":t={position:new z,direction:new z,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function sM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rM=0;function aM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function oM(n){let e=new iM,t=sM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new kt,a=new kt;function o(c){let f=0,u=0,d=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let h=0,m=0,x=0,g=0,p=0,_=0,y=0,b=0,S=0,M=0,T=0;c.sort(aM);for(let A=0,C=c.length;A<C;A++){let w=c[A],R=w.color,P=w.intensity,L=w.distance,D=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Jr?D=w.shadow.map.texture:D=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)f+=R.r*P,u+=R.g*P,d+=R.b*P;else if(w.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(w.sh.coefficients[k],P);T++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let O=w.shadow,Z=t.get(w);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,i.directionalShadow[h]=Z,i.directionalShadowMap[h]=D,i.directionalShadowMatrix[h]=w.shadow.matrix,_++}i.directional[h]=k,h++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(R).multiplyScalar(P),k.distance=L,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,i.spot[x]=k;let O=w.shadow;if(w.map&&(i.spotLightMap[S]=w.map,S++,O.updateMatrices(w),w.castShadow&&M++),i.spotLightMatrix[x]=O.matrix,w.castShadow){let Z=t.get(w);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=D,b++}x++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(R).multiplyScalar(P),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=k,g++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let O=w.shadow,Z=t.get(w);Z.shadowIntensity=O.intensity,Z.shadowBias=O.bias,Z.shadowNormalBias=O.normalBias,Z.shadowRadius=O.radius,Z.shadowMapSize=O.mapSize,Z.shadowCameraNear=O.camera.near,Z.shadowCameraFar=O.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=w.shadow.matrix,y++}i.point[m]=k,m++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(P),k.groundColor.copy(w.groundColor).multiplyScalar(P),i.hemi[p]=k,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let v=i.hash;(v.directionalLength!==h||v.pointLength!==m||v.spotLength!==x||v.rectAreaLength!==g||v.hemiLength!==p||v.numDirectionalShadows!==_||v.numPointShadows!==y||v.numSpotShadows!==b||v.numSpotMaps!==S||v.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=b+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,v.directionalLength=h,v.pointLength=m,v.spotLength=x,v.rectAreaLength=g,v.hemiLength=p,v.numDirectionalShadows=_,v.numPointShadows=y,v.numSpotShadows=b,v.numSpotMaps=S,v.numLightProbes=T,i.version=rM++)}function l(c,f){let u=0,d=0,h=0,m=0,x=0,g=f.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(y.isSpotLight){let b=i.spot[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(y.isRectAreaLight){let b=i.rectArea[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function eg(n){let e=new oM(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function lM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new eg(n),e.set(s,[o])):r>=a.length?(o=new eg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var cM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,uM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],hM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],tg=new kt,ml=new z,Rd=new z;function dM(n,e,t){let i=new Yo,s=new Ie,r=new Ie,a=new Wt,o=new Xc,l=new Yc,c={},f=t.maxTextureSize,u={[Ps]:Hn,[Hn]:Ps,[hn]:hn},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:cM,fragmentShader:fM}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new Gn;m.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Et(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let p=this.type;this.render=function(M,T,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Xm&&(nt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ol);let A=n.getRenderTarget(),C=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),R=n.state;R.setBlending(cs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=p!==this.type;P&&T.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=M.length;L<D;L++){let k=M[L],O=k.shadow;if(O===void 0){nt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();s.multiply(Z),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=j,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Va){if(k.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vn(s.x,s.y,{format:Jr,type:us,minFilter:fn,magFilter:fn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new ls(s.x,s.y,Si),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=ss,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=_n,O.map.depthTexture.magFilter=_n}else k.isPointLight?(O.map=new eu(s.x),O.map.depthTexture=new Bc(s.x,hi)):(O.map=new Vn(s.x,s.y),O.map.depthTexture=new ls(s.x,s.y,hi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=ss,this.type===ol?(O.map.depthTexture.compareFunction=j?Kf:Jf,O.map.depthTexture.minFilter=fn,O.map.depthTexture.magFilter=fn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=_n,O.map.depthTexture.magFilter=_n);O.camera.updateProjectionMatrix()}let X=O.map.isWebGLCubeRenderTarget?6:1;for(let B=0;B<X;B++){if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,B),n.clear();else{B===0&&(n.setRenderTarget(O.map),n.clear());let V=O.getViewport(B);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),R.viewport(a)}if(k.isPointLight){let V=O.camera,ce=O.matrix,ge=k.distance||V.far;ge!==V.far&&(V.far=ge,V.updateProjectionMatrix()),ml.setFromMatrixPosition(k.matrixWorld),V.position.copy(ml),Rd.copy(V.position),Rd.add(uM[B]),V.up.copy(hM[B]),V.lookAt(Rd),V.updateMatrixWorld(),ce.makeTranslation(-ml.x,-ml.y,-ml.z),tg.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O._frustum.setFromProjectionMatrix(tg,V.coordinateSystem,V.reversedDepth)}else O.updateMatrices(k);i=O.getFrustum(),b(T,v,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===Va&&_(O,v),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(A,C,w)};function _(M,T){let v=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Vn(s.x,s.y,{format:Jr,type:us})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,v,d,x,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,v,h,x,null)}function y(M,T,v,A){let C=null,w=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)C=w;else if(C=v.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=C.uuid,P=T.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let D=L[P];D===void 0&&(D=C.clone(),L[P]=D,T.addEventListener("dispose",S)),C=D}if(C.visible=T.visible,C.wireframe=T.wireframe,A===Va?C.side=T.shadowSide!==null?T.shadowSide:T.side:C.side=T.shadowSide!==null?T.shadowSide:u[T.side],C.alphaMap=T.alphaMap,C.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,C.map=T.map,C.clipShadows=T.clipShadows,C.clippingPlanes=T.clippingPlanes,C.clipIntersection=T.clipIntersection,C.displacementMap=T.displacementMap,C.displacementScale=T.displacementScale,C.displacementBias=T.displacementBias,C.wireframeLinewidth=T.wireframeLinewidth,C.linewidth=T.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let R=n.properties.get(C);R.light=v}return C}function b(M,T,v,A,C){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Va)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let P=e.update(M),L=M.material;if(Array.isArray(L)){let D=P.groups;for(let k=0,O=D.length;k<O;k++){let Z=D[k],j=L[Z.materialIndex];if(j&&j.visible){let X=y(M,j,A,C);M.onBeforeShadow(n,M,T,v,P,X,Z),n.renderBufferDirect(v,null,P,X,M,Z),M.onAfterShadow(n,M,T,v,P,X,Z)}}}else if(L.visible){let D=y(M,L,A,C);M.onBeforeShadow(n,M,T,v,P,D,null),n.renderBufferDirect(v,null,P,D,M,null),M.onAfterShadow(n,M,T,v,P,D,null)}}let R=M.children;for(let P=0,L=R.length;P<L;P++)b(R[P],T,v,A,C)}function S(M){M.target.removeEventListener("dispose",S);for(let v in c){let A=c[v],C=M.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function pM(n,e){function t(){let q=!1,we=new Wt,Te=null,He=new Wt(0,0,0,0);return{setMask:function(be){Te!==be&&!q&&(n.colorMask(be,be,be,be),Te=be)},setLocked:function(be){q=be},setClear:function(be,ue,qe,ot,Bt){Bt===!0&&(be*=ot,ue*=ot,qe*=ot),we.set(be,ue,qe,ot),He.equals(we)===!1&&(n.clearColor(be,ue,qe,ot),He.copy(we))},reset:function(){q=!1,Te=null,He.set(-1,0,0,0)}}}function i(){let q=!1,we=!1,Te=null,He=null,be=null;return{setReversed:function(ue){if(we!==ue){let qe=e.get("EXT_clip_control");ue?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),we=ue;let ot=be;be=null,this.setClear(ot)}},getReversed:function(){return we},setTest:function(ue){ue?J(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(ue){Te!==ue&&!q&&(n.depthMask(ue),Te=ue)},setFunc:function(ue){if(we&&(ue=A0[ue]),He!==ue){switch(ue){case Tc:n.depthFunc(n.NEVER);break;case Ac:n.depthFunc(n.ALWAYS);break;case Ec:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case Cc:n.depthFunc(n.EQUAL);break;case Rc:n.depthFunc(n.GEQUAL);break;case Pc:n.depthFunc(n.GREATER);break;case Ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}He=ue}},setLocked:function(ue){q=ue},setClear:function(ue){be!==ue&&(be=ue,we&&(ue=1-ue),n.clearDepth(ue))},reset:function(){q=!1,Te=null,He=null,be=null,we=!1}}}function s(){let q=!1,we=null,Te=null,He=null,be=null,ue=null,qe=null,ot=null,Bt=null;return{setTest:function(Lt){q||(Lt?J(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Lt){we!==Lt&&!q&&(n.stencilMask(Lt),we=Lt)},setFunc:function(Lt,ms,gs){(Te!==Lt||He!==ms||be!==gs)&&(n.stencilFunc(Lt,ms,gs),Te=Lt,He=ms,be=gs)},setOp:function(Lt,ms,gs){(ue!==Lt||qe!==ms||ot!==gs)&&(n.stencilOp(Lt,ms,gs),ue=Lt,qe=ms,ot=gs)},setLocked:function(Lt){q=Lt},setClear:function(Lt){Bt!==Lt&&(n.clearStencil(Lt),Bt=Lt)},reset:function(){q=!1,we=null,Te=null,He=null,be=null,ue=null,qe=null,ot=null,Bt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},u={},d=new WeakMap,h=[],m=null,x=!1,g=null,p=null,_=null,y=null,b=null,S=null,M=null,T=new yt(0,0,0),v=0,A=!1,C=null,w=null,R=null,P=null,L=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=O>=1):Z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=O>=2);let j=null,X={},B=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),ce=new Wt().fromArray(B),ge=new Wt().fromArray(V);function _e(q,we,Te,He){let be=new Uint8Array(4),ue=n.createTexture();n.bindTexture(q,ue),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<Te;qe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,He,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(we+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return ue}let Q={};Q[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(kr),oe(!1),he(jh),J(n.CULL_FACE),ie(cs);function J(q){f[q]!==!0&&(n.enable(q),f[q]=!0)}function H(q){f[q]!==!1&&(n.disable(q),f[q]=!1)}function le(q,we){return u[q]!==we?(n.bindFramebuffer(q,we),u[q]=we,q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=we),q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=we),!0):!1}function fe(q,we){let Te=h,He=!1;if(q){Te=d.get(we),Te===void 0&&(Te=[],d.set(we,Te));let be=q.textures;if(Te.length!==be.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,qe=be.length;ue<qe;ue++)Te[ue]=n.COLOR_ATTACHMENT0+ue;Te.length=be.length,He=!0}}else Te[0]!==n.BACK&&(Te[0]=n.BACK,He=!0);He&&n.drawBuffers(Te)}function $(q){return m!==q?(n.useProgram(q),m=q,!0):!1}let Ue={[nr]:n.FUNC_ADD,[Zm]:n.FUNC_SUBTRACT,[Jm]:n.FUNC_REVERSE_SUBTRACT};Ue[Km]=n.MIN,Ue[$m]=n.MAX;let ye={[jm]:n.ZERO,[Qm]:n.ONE,[e0]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[a0]:n.SRC_ALPHA_SATURATE,[s0]:n.DST_COLOR,[n0]:n.DST_ALPHA,[t0]:n.ONE_MINUS_SRC_COLOR,[wc]:n.ONE_MINUS_SRC_ALPHA,[r0]:n.ONE_MINUS_DST_COLOR,[i0]:n.ONE_MINUS_DST_ALPHA,[o0]:n.CONSTANT_COLOR,[l0]:n.ONE_MINUS_CONSTANT_COLOR,[c0]:n.CONSTANT_ALPHA,[f0]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(q,we,Te,He,be,ue,qe,ot,Bt,Lt){if(q===cs){x===!0&&(H(n.BLEND),x=!1);return}if(x===!1&&(J(n.BLEND),x=!0),q!==Ym){if(q!==g||Lt!==A){if((p!==nr||b!==nr)&&(n.blendEquation(n.FUNC_ADD),p=nr,b=nr),Lt)switch(q){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qh:n.blendFunc(n.ONE,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case td:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",q);break}else switch(q){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ed:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",q);break}_=null,y=null,S=null,M=null,T.set(0,0,0),v=0,g=q,A=Lt}return}be=be||we,ue=ue||Te,qe=qe||He,(we!==p||be!==b)&&(n.blendEquationSeparate(Ue[we],Ue[be]),p=we,b=be),(Te!==_||He!==y||ue!==S||qe!==M)&&(n.blendFuncSeparate(ye[Te],ye[He],ye[ue],ye[qe]),_=Te,y=He,S=ue,M=qe),(ot.equals(T)===!1||Bt!==v)&&(n.blendColor(ot.r,ot.g,ot.b,Bt),T.copy(ot),v=Bt),g=q,A=!1}function re(q,we){q.side===hn?H(n.CULL_FACE):J(n.CULL_FACE);let Te=q.side===Hn;we&&(Te=!Te),oe(Te),q.blending===Ur&&q.transparent===!1?ie(cs):ie(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let He=q.stencilWrite;o.setTest(He),He&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ce(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(q){C!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),C=q)}function he(q){q!==Wm?(J(n.CULL_FACE),q!==w&&(q===jh?n.cullFace(n.BACK):q===qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),w=q}function N(q){q!==R&&(k&&n.lineWidth(q),R=q)}function Ce(q,we,Te){q?(J(n.POLYGON_OFFSET_FILL),(P!==we||L!==Te)&&(P=we,L=Te,a.getReversed()&&(we=-we),n.polygonOffset(we,Te))):H(n.POLYGON_OFFSET_FILL)}function pe(q){q?J(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function Le(q){q===void 0&&(q=n.TEXTURE0+D-1),j!==q&&(n.activeTexture(q),j=q)}function ve(q,we,Te){Te===void 0&&(j===null?Te=n.TEXTURE0+D-1:Te=j);let He=X[Te];He===void 0&&(He={type:void 0,texture:void 0},X[Te]=He),(He.type!==q||He.texture!==we)&&(j!==Te&&(n.activeTexture(Te),j=Te),n.bindTexture(q,we||Q[q]),He.type=q,He.texture=we)}function U(){let q=X[j];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(q){et("WebGLState:",q)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(q){et("WebGLState:",q)}}function ne(){try{n.texSubImage2D(...arguments)}catch(q){et("WebGLState:",q)}}function me(){try{n.texSubImage3D(...arguments)}catch(q){et("WebGLState:",q)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(q){et("WebGLState:",q)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(q){et("WebGLState:",q)}}function Se(){try{n.texStorage2D(...arguments)}catch(q){et("WebGLState:",q)}}function Ye(){try{n.texStorage3D(...arguments)}catch(q){et("WebGLState:",q)}}function Ae(){try{n.texImage2D(...arguments)}catch(q){et("WebGLState:",q)}}function xe(){try{n.texImage3D(...arguments)}catch(q){et("WebGLState:",q)}}function de(q){ce.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),ce.copy(q))}function Ee(q){ge.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),ge.copy(q))}function ze(q,we){let Te=c.get(we);Te===void 0&&(Te=new WeakMap,c.set(we,Te));let He=Te.get(q);He===void 0&&(He=n.getUniformBlockIndex(we,q.name),Te.set(q,He))}function Pe(q,we){let He=c.get(we).get(q);l.get(we)!==He&&(n.uniformBlockBinding(we,He,q.__bindingPointIndex),l.set(we,He))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},j=null,X={},u={},d=new WeakMap,h=[],m=null,x=!1,g=null,p=null,_=null,y=null,b=null,S=null,M=null,T=new yt(0,0,0),v=0,A=!1,C=null,w=null,R=null,P=null,L=null,ce.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:H,bindFramebuffer:le,drawBuffers:fe,useProgram:$,setBlending:ie,setMaterial:re,setFlipSided:oe,setCullFace:he,setLineWidth:N,setPolygonOffset:Ce,setScissorTest:pe,activeTexture:Le,bindTexture:ve,unbindTexture:U,compressedTexImage2D:E,compressedTexImage3D:W,texImage2D:Ae,texImage3D:xe,updateUBOMapping:ze,uniformBlockBinding:Pe,texStorage2D:Se,texStorage3D:Ye,texSubImage2D:ne,texSubImage3D:me,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ve,scissor:de,viewport:Ee,reset:st}}function mM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,f=new WeakMap,u,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,E){return h?new OffscreenCanvas(U,E):zo("canvas")}function x(U,E,W){let ne=1,me=ve(U);if((me.width>W||me.height>W)&&(ne=W/Math.max(me.width,me.height)),ne<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ae=Math.floor(ne*me.width),Ve=Math.floor(ne*me.height);u===void 0&&(u=m(ae,Ve));let Se=E?m(ae,Ve):u;return Se.width=ae,Se.height=Ve,Se.getContext("2d").drawImage(U,0,0,ae,Ve),nt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ae+"x"+Ve+")."),Se}else return"data"in U&&nt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,E,W,ne,me=!1){if(U!==null){if(n[U]!==void 0)return n[U];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ae=E;if(E===n.RED&&(W===n.FLOAT&&(ae=n.R32F),W===n.HALF_FLOAT&&(ae=n.R16F),W===n.UNSIGNED_BYTE&&(ae=n.R8)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.R8UI),W===n.UNSIGNED_SHORT&&(ae=n.R16UI),W===n.UNSIGNED_INT&&(ae=n.R32UI),W===n.BYTE&&(ae=n.R8I),W===n.SHORT&&(ae=n.R16I),W===n.INT&&(ae=n.R32I)),E===n.RG&&(W===n.FLOAT&&(ae=n.RG32F),W===n.HALF_FLOAT&&(ae=n.RG16F),W===n.UNSIGNED_BYTE&&(ae=n.RG8)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RG8UI),W===n.UNSIGNED_SHORT&&(ae=n.RG16UI),W===n.UNSIGNED_INT&&(ae=n.RG32UI),W===n.BYTE&&(ae=n.RG8I),W===n.SHORT&&(ae=n.RG16I),W===n.INT&&(ae=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),W===n.UNSIGNED_INT&&(ae=n.RGB32UI),W===n.BYTE&&(ae=n.RGB8I),W===n.SHORT&&(ae=n.RGB16I),W===n.INT&&(ae=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),W===n.UNSIGNED_INT&&(ae=n.RGBA32UI),W===n.BYTE&&(ae=n.RGBA8I),W===n.SHORT&&(ae=n.RGBA16I),W===n.INT&&(ae=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),E===n.RGBA){let Ve=me?Oo:bt.getTransfer(ne);W===n.FLOAT&&(ae=n.RGBA32F),W===n.HALF_FLOAT&&(ae=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ae=Ve===It?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function b(U,E){let W;return U?E===null||E===hi||E===Ha?W=n.DEPTH24_STENCIL8:E===Si?W=n.DEPTH32F_STENCIL8:E===Ga&&(W=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===hi||E===Ha?W=n.DEPTH_COMPONENT24:E===Si?W=n.DEPTH_COMPONENT32F:E===Ga&&(W=n.DEPTH_COMPONENT16),W}function S(U,E){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==_n&&U.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function M(U){let E=U.target;E.removeEventListener("dispose",M),v(E),E.isVideoTexture&&f.delete(E)}function T(U){let E=U.target;E.removeEventListener("dispose",T),C(E)}function v(U){let E=i.get(U);if(E.__webglInit===void 0)return;let W=U.source,ne=d.get(W);if(ne){let me=ne[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&A(U),Object.keys(ne).length===0&&d.delete(W)}i.remove(U)}function A(U){let E=i.get(U);n.deleteTexture(E.__webglTexture);let W=U.source,ne=d.get(W);delete ne[E.__cacheKey],a.memory.textures--}function C(U){let E=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let me=0;me<E.__webglFramebuffer[ne].length;me++)n.deleteFramebuffer(E.__webglFramebuffer[ne][me]);else n.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)n.deleteFramebuffer(E.__webglFramebuffer[ne]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=U.textures;for(let ne=0,me=W.length;ne<me;ne++){let ae=i.get(W[ne]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(W[ne])}i.remove(U)}let w=0;function R(){w=0}function P(){let U=w;return U>=s.maxTextures&&nt("WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),w+=1,U}function L(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function D(U,E){let W=i.get(U);if(U.isVideoTexture&&pe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){let ne=U.image;if(ne===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,U,E);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function k(U,E){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){Q(W,U,E);return}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function O(U,E){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){Q(W,U,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function Z(U,E){let W=i.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&W.__version!==U.version){J(W,U,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let j={[Nr]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},X={[_n]:n.NEAREST,[d0]:n.NEAREST_MIPMAP_NEAREST,[cl]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[cf]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},B={[x0]:n.NEVER,[M0]:n.ALWAYS,[v0]:n.LESS,[Jf]:n.LEQUAL,[_0]:n.EQUAL,[Kf]:n.GEQUAL,[y0]:n.GREATER,[b0]:n.NOTEQUAL};function V(U,E){if(E.type===Si&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===fn||E.magFilter===cf||E.magFilter===cl||E.magFilter===fs||E.minFilter===fn||E.minFilter===cf||E.minFilter===cl||E.minFilter===fs)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,j[E.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,j[E.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,j[E.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,X[E.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,B[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==cl&&E.minFilter!==fs||E.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ce(U,E){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",M));let ne=E.source,me=d.get(ne);me===void 0&&(me={},d.set(ne,me));let ae=L(E);if(ae!==U.__cacheKey){me[ae]===void 0&&(me[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),me[ae].usedTimes++;let Ve=me[U.__cacheKey];Ve!==void 0&&(me[U.__cacheKey].usedTimes--,Ve.usedTimes===0&&A(E)),U.__cacheKey=ae,U.__webglTexture=me[ae].texture}return W}function ge(U,E,W){return Math.floor(Math.floor(U/W)/E)}function _e(U,E,W,ne){let ae=U.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,ne,E.data);else{ae.sort((xe,de)=>xe.start-de.start);let Ve=0;for(let xe=1;xe<ae.length;xe++){let de=ae[Ve],Ee=ae[xe],ze=de.start+de.count,Pe=ge(Ee.start,E.width,4),st=ge(de.start,E.width,4);Ee.start<=ze+1&&Pe===st&&ge(Ee.start+Ee.count-1,E.width,4)===Pe?de.count=Math.max(de.count,Ee.start+Ee.count-de.start):(++Ve,ae[Ve]=Ee)}ae.length=Ve+1;let Se=n.getParameter(n.UNPACK_ROW_LENGTH),Ye=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let xe=0,de=ae.length;xe<de;xe++){let Ee=ae[xe],ze=Math.floor(Ee.start/4),Pe=Math.ceil(Ee.count/4),st=ze%E.width,q=Math.floor(ze/E.width),we=Pe,Te=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,st,q,we,Te,W,ne,E.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Q(U,E,W){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let me=ce(U,E),ae=E.source;t.bindTexture(ne,U.__webglTexture,n.TEXTURE0+W);let Ve=i.get(ae);if(ae.version!==Ve.__version||me===!0){t.activeTexture(n.TEXTURE0+W);let Se=bt.getPrimaries(bt.workingColorSpace),Ye=E.colorSpace===Ls?null:bt.getPrimaries(E.colorSpace),Ae=E.colorSpace===Ls||Se===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let xe=x(E.image,!1,s.maxTextureSize);xe=Le(E,xe);let de=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),ze=y(E.internalFormat,de,Ee,E.colorSpace,E.isVideoTexture);V(ne,E);let Pe,st=E.mipmaps,q=E.isVideoTexture!==!0,we=Ve.__version===void 0||me===!0,Te=ae.dataReady,He=S(E,xe);if(E.isDepthTexture)ze=b(E.format===cr,E.type),we&&(q?t.texStorage2D(n.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,ze,xe.width,xe.height,0,de,Ee,null));else if(E.isDataTexture)if(st.length>0){q&&we&&t.texStorage2D(n.TEXTURE_2D,He,ze,st[0].width,st[0].height);for(let be=0,ue=st.length;be<ue;be++)Pe=st[be],q?Te&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Pe.width,Pe.height,de,Ee,Pe.data):t.texImage2D(n.TEXTURE_2D,be,ze,Pe.width,Pe.height,0,de,Ee,Pe.data);E.generateMipmaps=!1}else q?(we&&t.texStorage2D(n.TEXTURE_2D,He,ze,xe.width,xe.height),Te&&_e(E,xe,de,Ee)):t.texImage2D(n.TEXTURE_2D,0,ze,xe.width,xe.height,0,de,Ee,xe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){q&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,ze,st[0].width,st[0].height,xe.depth);for(let be=0,ue=st.length;be<ue;be++)if(Pe=st[be],E.format!==Kn)if(de!==null)if(q){if(Te)if(E.layerUpdates.size>0){let qe=Sd(Pe.width,Pe.height,E.format,E.type);for(let ot of E.layerUpdates){let Bt=Pe.data.subarray(ot*qe/Pe.data.BYTES_PER_ELEMENT,(ot+1)*qe/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,ot,Pe.width,Pe.height,1,de,Bt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Pe.width,Pe.height,xe.depth,de,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,ze,Pe.width,Pe.height,xe.depth,0,Pe.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Pe.width,Pe.height,xe.depth,de,Ee,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,ze,Pe.width,Pe.height,xe.depth,0,de,Ee,Pe.data)}else{q&&we&&t.texStorage2D(n.TEXTURE_2D,He,ze,st[0].width,st[0].height);for(let be=0,ue=st.length;be<ue;be++)Pe=st[be],E.format!==Kn?de!==null?q?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,Pe.width,Pe.height,de,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,be,ze,Pe.width,Pe.height,0,Pe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Te&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Pe.width,Pe.height,de,Ee,Pe.data):t.texImage2D(n.TEXTURE_2D,be,ze,Pe.width,Pe.height,0,de,Ee,Pe.data)}else if(E.isDataArrayTexture)if(q){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,ze,xe.width,xe.height,xe.depth),Te)if(E.layerUpdates.size>0){let be=Sd(xe.width,xe.height,E.format,E.type);for(let ue of E.layerUpdates){let qe=xe.data.subarray(ue*be/xe.data.BYTES_PER_ELEMENT,(ue+1)*be/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,xe.width,xe.height,1,de,Ee,qe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,de,Ee,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,de,Ee,xe.data);else if(E.isData3DTexture)q?(we&&t.texStorage3D(n.TEXTURE_3D,He,ze,xe.width,xe.height,xe.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,de,Ee,xe.data)):t.texImage3D(n.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,de,Ee,xe.data);else if(E.isFramebufferTexture){if(we)if(q)t.texStorage2D(n.TEXTURE_2D,He,ze,xe.width,xe.height);else{let be=xe.width,ue=xe.height;for(let qe=0;qe<He;qe++)t.texImage2D(n.TEXTURE_2D,qe,ze,be,ue,0,de,Ee,null),be>>=1,ue>>=1}}else if(st.length>0){if(q&&we){let be=ve(st[0]);t.texStorage2D(n.TEXTURE_2D,He,ze,be.width,be.height)}for(let be=0,ue=st.length;be<ue;be++)Pe=st[be],q?Te&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,de,Ee,Pe):t.texImage2D(n.TEXTURE_2D,be,ze,de,Ee,Pe);E.generateMipmaps=!1}else if(q){if(we){let be=ve(xe);t.texStorage2D(n.TEXTURE_2D,He,ze,be.width,be.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Ee,xe)}else t.texImage2D(n.TEXTURE_2D,0,ze,de,Ee,xe);g(E)&&p(ne),Ve.__version=ae.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function J(U,E,W){if(E.image.length!==6)return;let ne=ce(U,E),me=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);let ae=i.get(me);if(me.version!==ae.__version||ne===!0){t.activeTexture(n.TEXTURE0+W);let Ve=bt.getPrimaries(bt.workingColorSpace),Se=E.colorSpace===Ls?null:bt.getPrimaries(E.colorSpace),Ye=E.colorSpace===Ls||Ve===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Ae=E.isCompressedTexture||E.image[0].isCompressedTexture,xe=E.image[0]&&E.image[0].isDataTexture,de=[];for(let ue=0;ue<6;ue++)!Ae&&!xe?de[ue]=x(E.image[ue],!0,s.maxCubemapSize):de[ue]=xe?E.image[ue].image:E.image[ue],de[ue]=Le(E,de[ue]);let Ee=de[0],ze=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),st=y(E.internalFormat,ze,Pe,E.colorSpace),q=E.isVideoTexture!==!0,we=ae.__version===void 0||ne===!0,Te=me.dataReady,He=S(E,Ee);V(n.TEXTURE_CUBE_MAP,E);let be;if(Ae){q&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,st,Ee.width,Ee.height);for(let ue=0;ue<6;ue++){be=de[ue].mipmaps;for(let qe=0;qe<be.length;qe++){let ot=be[qe];E.format!==Kn?ze!==null?q?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe,0,0,ot.width,ot.height,ze,ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe,st,ot.width,ot.height,0,ot.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe,0,0,ot.width,ot.height,ze,Pe,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe,st,ot.width,ot.height,0,ze,Pe,ot.data)}}}else{if(be=E.mipmaps,q&&we){be.length>0&&He++;let ue=ve(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,st,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(xe){q?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,de[ue].width,de[ue].height,ze,Pe,de[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,st,de[ue].width,de[ue].height,0,ze,Pe,de[ue].data);for(let qe=0;qe<be.length;qe++){let Bt=be[qe].image[ue].image;q?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe+1,0,0,Bt.width,Bt.height,ze,Pe,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe+1,st,Bt.width,Bt.height,0,ze,Pe,Bt.data)}}else{q?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ze,Pe,de[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,st,ze,Pe,de[ue]);for(let qe=0;qe<be.length;qe++){let ot=be[qe];q?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe+1,0,0,ze,Pe,ot.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe+1,st,ze,Pe,ot.image[ue])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),ae.__version=me.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function H(U,E,W,ne,me,ae){let Ve=r.convert(W.format,W.colorSpace),Se=r.convert(W.type),Ye=y(W.internalFormat,Ve,Se,W.colorSpace),Ae=i.get(E),xe=i.get(W);if(xe.__renderTarget=E,!Ae.__hasExternalTextures){let de=Math.max(1,E.width>>ae),Ee=Math.max(1,E.height>>ae);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,ae,Ye,de,Ee,E.depth,0,Ve,Se,null):t.texImage2D(me,ae,Ye,de,Ee,0,Ve,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,me,xe.__webglTexture,0,N(E)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,me,xe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(U,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),E.depthBuffer){let ne=E.depthTexture,me=ne&&ne.isDepthTexture?ne.type:null,ae=b(E.stencilBuffer,me),Ve=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,N(E),ae,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,N(E),ae,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ve,n.RENDERBUFFER,U)}else{let ne=E.textures;for(let me=0;me<ne.length;me++){let ae=ne[me],Ve=r.convert(ae.format,ae.colorSpace),Se=r.convert(ae.type),Ye=y(ae.internalFormat,Ve,Se,ae.colorSpace);Ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,N(E),Ye,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,N(E),Ye,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ye,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(U,E,W){let ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=i.get(E.depthTexture);if(me.__renderTarget=E,(!me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ne){if(me.__webglInit===void 0&&(me.__webglInit=!0,E.depthTexture.addEventListener("dispose",M)),me.__webglTexture===void 0){me.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),V(n.TEXTURE_CUBE_MAP,E.depthTexture);let Ae=r.convert(E.depthTexture.format),xe=r.convert(E.depthTexture.type),de;E.depthTexture.format===ss?de=n.DEPTH_COMPONENT24:E.depthTexture.format===cr&&(de=n.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,de,E.width,E.height,0,Ae,xe,null)}}else D(E.depthTexture,0);let ae=me.__webglTexture,Ve=N(E),Se=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,Ye=E.depthTexture.format===cr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ss)Ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ye,Se,ae,0,Ve):n.framebufferTexture2D(n.FRAMEBUFFER,Ye,Se,ae,0);else if(E.depthTexture.format===cr)Ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ye,Se,ae,0,Ve):n.framebufferTexture2D(n.FRAMEBUFFER,Ye,Se,ae,0);else throw new Error("Unknown depthTexture format")}function $(U){let E=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let ne=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",me)};ne.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=ne}if(U.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)fe(E.__webglFramebuffer[ne],U,ne);else{let ne=U.texture.mipmaps;ne&&ne.length>0?fe(E.__webglFramebuffer[0],U,0):fe(E.__webglFramebuffer,U,0)}else if(W){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=n.createRenderbuffer(),le(E.__webglDepthbuffer[ne],U,!1);else{let me=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ae)}}else{let ne=U.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),le(E.__webglDepthbuffer,U,!1);else{let me=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(U,E,W){let ne=i.get(U);E!==void 0&&H(ne.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&$(U)}function ye(U){let E=U.texture,W=i.get(U),ne=i.get(E);U.addEventListener("dispose",T);let me=U.textures,ae=U.isWebGLCubeRenderTarget===!0,Ve=me.length>1;if(Ve||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,a.memory.textures++),ae){W.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[Se]=[];for(let Ye=0;Ye<E.mipmaps.length;Ye++)W.__webglFramebuffer[Se][Ye]=n.createFramebuffer()}else W.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Se=0;Se<E.mipmaps.length;Se++)W.__webglFramebuffer[Se]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ve)for(let Se=0,Ye=me.length;Se<Ye;Se++){let Ae=i.get(me[Se]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Ce(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Se=0;Se<me.length;Se++){let Ye=me[Se];W.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Se]);let Ae=r.convert(Ye.format,Ye.colorSpace),xe=r.convert(Ye.type),de=y(Ye.internalFormat,Ae,xe,Ye.colorSpace,U.isXRRenderTarget===!0),Ee=N(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,de,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,W.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),le(W.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),V(n.TEXTURE_CUBE_MAP,E);for(let Se=0;Se<6;Se++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ye=0;Ye<E.mipmaps.length;Ye++)H(W.__webglFramebuffer[Se][Ye],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye);else H(W.__webglFramebuffer[Se],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Se=0,Ye=me.length;Se<Ye;Se++){let Ae=me[Se],xe=i.get(Ae),de=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,xe.__webglTexture),V(de,Ae),H(W.__webglFramebuffer,U,Ae,n.COLOR_ATTACHMENT0+Se,de,0),g(Ae)&&p(de)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Se=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,ne.__webglTexture),V(Se,E),E.mipmaps&&E.mipmaps.length>0)for(let Ye=0;Ye<E.mipmaps.length;Ye++)H(W.__webglFramebuffer[Ye],U,E,n.COLOR_ATTACHMENT0,Se,Ye);else H(W.__webglFramebuffer,U,E,n.COLOR_ATTACHMENT0,Se,0);g(E)&&p(Se),t.unbindTexture()}U.depthBuffer&&$(U)}function ie(U){let E=U.textures;for(let W=0,ne=E.length;W<ne;W++){let me=E[W];if(g(me)){let ae=_(U),Ve=i.get(me).__webglTexture;t.bindTexture(ae,Ve),p(ae),t.unbindTexture()}}}let re=[],oe=[];function he(U){if(U.samples>0){if(Ce(U)===!1){let E=U.textures,W=U.width,ne=U.height,me=n.COLOR_BUFFER_BIT,ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=i.get(U),Se=E.length>1;if(Se)for(let Ae=0;Ae<E.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let Ye=U.texture.mipmaps;Ye&&Ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ae=0;Ae<E.length;Ae++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ae]);let xe=i.get(E[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,W,ne,0,0,W,ne,me,n.NEAREST),l===!0&&(re.length=0,oe.length=0,re.push(n.COLOR_ATTACHMENT0+Ae),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(ae),oe.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let Ae=0;Ae<E.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ae]);let xe=i.get(E[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let E=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function N(U){return Math.min(s.maxSamples,U.samples)}function Ce(U){let E=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pe(U){let E=a.render.frame;f.get(U)!==E&&(f.set(U,E),U.update())}function Le(U,E){let W=U.colorSpace,ne=U.format,me=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==Or&&W!==Ls&&(bt.getTransfer(W)===It?(ne!==Kn||me!==ui)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",W)),E}function ve(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=k,this.setTexture3D=O,this.setTextureCube=Z,this.rebindTextures=Ue,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Ce,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function gM(n,e){function t(i,s=Ls){let r,a=bt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===uf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ud)return n.BYTE;if(i===hd)return n.SHORT;if(i===Ga)return n.UNSIGNED_SHORT;if(i===ff)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===us)return n.HALF_FLOAT;if(i===md)return n.ALPHA;if(i===gd)return n.RGB;if(i===Kn)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===df)return n.RED;if(i===pf)return n.RED_INTEGER;if(i===Jr)return n.RG;if(i===mf)return n.RG_INTEGER;if(i===gf)return n.RGBA_INTEGER;if(i===fl||i===ul||i===hl||i===dl)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xf||i===vf||i===_f||i===yf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_f)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bf||i===Mf||i===Sf||i===wf||i===Tf||i===Af||i===Ef)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bf||i===Mf)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wf)return r.COMPRESSED_R11_EAC;if(i===Tf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Af)return r.COMPRESSED_RG11_EAC;if(i===Ef)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cf||i===Rf||i===Pf||i===If||i===Lf||i===Df||i===Ff||i===Uf||i===kf||i===Nf||i===Of||i===Bf||i===zf||i===Vf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===If)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Df)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ff)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Of)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vf)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gf||i===Hf||i===Wf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Gf)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qf||i===Xf||i===Yf||i===Zf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ha?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vM=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:xM,fragmentShader:vM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends Is{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,m=null,x=typeof XRWebGLBinding<"u",g=new Nd,p={},_=t.getContextAttributes(),y=null,b=null,S=[],M=[],T=new Ie,v=null,A=new Fn;A.viewport=new Wt;let C=new Fn;C.viewport=new Wt;let w=[A,C],R=new af,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let J=S[Q];return J===void 0&&(J=new Na,S[Q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Q){let J=S[Q];return J===void 0&&(J=new Na,S[Q]=J),J.getGripSpace()},this.getHand=function(Q){let J=S[Q];return J===void 0&&(J=new Na,S[Q]=J),J.getHandSpace()};function D(Q){let J=M.indexOf(Q.inputSource);if(J===-1)return;let H=S[J];H!==void 0&&(H.update(Q.inputSource,Q.frame,c||a),H.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",O);for(let Q=0;Q<S.length;Q++){let J=M[Q];J!==null&&(M[Q]=null,S[Q].disconnect(J))}P=null,L=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(y),h=null,d=null,u=null,s=null,b=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,le=null,fe=null;_.depth&&(fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=_.stencil?cr:ss,le=_.stencil?Ha:hi);let $={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Vn(d.textureWidth,d.textureHeight,{format:Kn,type:ui,depthTexture:new ls(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Vn(h.framebufferWidth,h.framebufferHeight,{format:Kn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Q){for(let J=0;J<Q.removed.length;J++){let H=Q.removed[J],le=M.indexOf(H);le>=0&&(M[le]=null,S[le].disconnect(H))}for(let J=0;J<Q.added.length;J++){let H=Q.added[J],le=M.indexOf(H);if(le===-1){for(let $=0;$<S.length;$++)if($>=M.length){M.push(H),le=$;break}else if(M[$]===null){M[$]=H,le=$;break}if(le===-1)break}let fe=S[le];fe&&fe.connect(H)}}let Z=new z,j=new z;function X(Q,J,H){Z.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(H.matrixWorld);let le=Z.distanceTo(j),fe=J.projectionMatrix.elements,$=H.projectionMatrix.elements,Ue=fe[14]/(fe[10]-1),ye=fe[14]/(fe[10]+1),ie=(fe[9]+1)/fe[5],re=(fe[9]-1)/fe[5],oe=(fe[8]-1)/fe[0],he=($[8]+1)/$[0],N=Ue*oe,Ce=Ue*he,pe=le/(-oe+he),Le=pe*-oe;if(J.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Le),Q.translateZ(pe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),fe[10]===-1)Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ve=Ue+pe,U=ye+pe,E=N-Le,W=Ce+(le-Le),ne=ie*ye/U*ve,me=re*ye/U*ve;Q.projectionMatrix.makePerspective(E,W,ne,me,ve,U),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function B(Q,J){J===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(J.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let J=Q.near,H=Q.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(H=g.depthFar)),R.near=C.near=A.near=J,R.far=C.far=A.far=H,(P!==R.near||L!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,L=R.far),R.layers.mask=Q.layers.mask|6,A.layers.mask=R.layers.mask&-5,C.layers.mask=R.layers.mask&-3;let le=Q.parent,fe=R.cameras;B(R,le);for(let $=0;$<fe.length;$++)B(fe[$],le);fe.length===2?X(R,A,C):R.projectionMatrix.copy(A.projectionMatrix),V(Q,R,le)};function V(Q,J,H){H===null?Q.matrix.copy(J.matrixWorld):(Q.matrix.copy(H.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(J.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(J.projectionMatrix),Q.projectionMatrixInverse.copy(J.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Fc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(Q){return p[Q]};let ce=null;function ge(Q,J){if(f=J.getViewerPose(c||a),m=J,f!==null){let H=f.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let le=!1;H.length!==R.cameras.length&&(R.cameras.length=0,le=!0);for(let ye=0;ye<H.length;ye++){let ie=H[ye],re=null;if(h!==null)re=h.getViewport(ie);else{let he=u.getViewSubImage(d,ie);re=he.viewport,ye===0&&(e.setRenderTargetTextures(b,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(b))}let oe=w[ye];oe===void 0&&(oe=new Fn,oe.layers.enable(ye),oe.viewport=new Wt,w[ye]=oe),oe.matrix.fromArray(ie.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ie.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(re.x,re.y,re.width,re.height),ye===0&&(R.matrix.copy(oe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),le===!0&&R.cameras.push(oe)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let ye=u.getDepthInformation(H[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let ye=0;ye<H.length;ye++){let ie=H[ye].camera;if(ie){let re=p[ie];re||(re=new Ko,p[ie]=re);let oe=u.getCameraImage(ie);re.sourceTexture=oe}}}}for(let H=0;H<S.length;H++){let le=M[H],fe=S[H];le!==null&&fe!==void 0&&fe.update(le,J,c||a)}ce&&ce(Q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}let _e=new ng;_e.setAnimationLoop(ge),this.setAnimationLoop=function(Q){ce=Q},this.dispose=function(){}}},jr=new as,_M=new kt;function yM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,yd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,b){p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,b=_.envMapRotation;y&&(g.envMap.value=y,jr.copy(b),jr.x*=-1,jr.y*=-1,jr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),g.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(jr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let b=y.program;i.uniformBlockBinding(_,b)}function c(_,y){let b=s[_.id];b===void 0&&(m(_),b=f(_),s[_.id]=b,_.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(_,S);let M=e.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function f(_){let y=u();_.__bindingPointIndex=y;let b=n.createBuffer(),S=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],b=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,T=b.length;M<T;M++){let v=Array.isArray(b[M])?b[M]:[b[M]];for(let A=0,C=v.length;A<C;A++){let w=v[A];if(h(w,M,A,S)===!0){let R=w.__offset,P=Array.isArray(w.value)?w.value:[w.value],L=0;for(let D=0;D<P.length;D++){let k=P[D],O=x(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,R+L,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,b,S){let M=_.value,T=y+"_"+b;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{let v=S[T];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return S[T]=M,!0}else if(v.equals(M)===!1)return v.copy(M),!0}return!1}function m(_){let y=_.uniforms,b=0,S=16;for(let T=0,v=y.length;T<v;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let C=0,w=A.length;C<w;C++){let R=A[C],P=Array.isArray(R.value)?R.value:[R.value];for(let L=0,D=P.length;L<D;L++){let k=P[L],O=x(k),Z=b%S,j=Z%O.boundary,X=Z+j;b+=j,X!==0&&S-X<O.storage&&(b+=S-X),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=O.storage}}}let M=b%S;return M>0&&(b+=S-M),_.__size=b,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):nt("WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var MM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function SM(){return hs===null&&(hs=new Vr(MM,16,16,Jr,us),hs.name="DFG_LUT",hs.minFilter=fn,hs.magFilter=fn,hs.wrapS=is,hs.wrapT=is,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var tu=class{constructor(e={}){let{canvas:t=S0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ui}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=h,g=new Set([gf,mf,pf]),p=new Set([ui,hi,Ga,Ha,uf,hf]),_=new Uint32Array(4),y=new Int32Array(4),b=null,S=null,M=[],T=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1;this._outputColorSpace=li;let w=0,R=0,P=null,L=-1,D=null,k=new Wt,O=new Wt,Z=null,j=new yt(0),X=0,B=t.width,V=t.height,ce=1,ge=null,_e=null,Q=new Wt(0,0,B,V),J=new Wt(0,0,B,V),H=!1,le=new Yo,fe=!1,$=!1,Ue=new kt,ye=new z,ie=new Wt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function he(){return P===null?ce:1}let N=i;function Ce(F,K){return t.getContext(F,K)}try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Bt,!1),N===null){let K="webgl2";if(N=Ce(K,F),N===null)throw Ce(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw et("WebGLRenderer: "+F.message),F}let pe,Le,ve,U,E,W,ne,me,ae,Ve,Se,Ye,Ae,xe,de,Ee,ze,Pe,st,q,we,Te,He;function be(){pe=new Iy(N),pe.init(),we=new gM(N,pe),Le=new Sy(N,pe,e,we),ve=new pM(N,pe),Le.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),U=new Fy(N),E=new eM,W=new mM(N,pe,ve,E,Le,we,U),ne=new Py(A),me=new B1(N),Te=new by(N,me),ae=new Ly(N,me,U,Te),Ve=new ky(N,ae,me,Te,U),Pe=new Uy(N,Le,W),de=new wy(E),Se=new Qb(A,ne,pe,Le,Te,de),Ye=new yM(A,E),Ae=new nM,xe=new lM(pe),ze=new yy(A,ne,ve,Ve,m,l),Ee=new dM(A,Ve,Le),He=new bM(N,U,Le,ve),st=new My(N,pe,U),q=new Dy(N,pe,U),U.programs=Se.programs,A.capabilities=Le,A.extensions=pe,A.properties=E,A.renderLists=Ae,A.shadowMap=Ee,A.state=ve,A.info=U}be(),x!==ui&&(v=new Oy(x,t.width,t.height,s,r));let ue=new Od(A,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=pe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=pe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(F){F!==void 0&&(ce=F,this.setSize(B,V,!1))},this.getSize=function(F){return F.set(B,V)},this.setSize=function(F,K,se=!0){if(ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}B=F,V=K,t.width=Math.floor(F*ce),t.height=Math.floor(K*ce),se===!0&&(t.style.width=F+"px",t.style.height=K+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,F,K)},this.getDrawingBufferSize=function(F){return F.set(B*ce,V*ce).floor()},this.setDrawingBufferSize=function(F,K,se){B=F,V=K,ce=se,t.width=Math.floor(F*se),t.height=Math.floor(K*se),this.setViewport(0,0,F,K)},this.setEffects=function(F){if(x===ui){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let K=0;K<F.length;K++)if(F[K].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(k)},this.getViewport=function(F){return F.copy(Q)},this.setViewport=function(F,K,se,te){F.isVector4?Q.set(F.x,F.y,F.z,F.w):Q.set(F,K,se,te),ve.viewport(k.copy(Q).multiplyScalar(ce).round())},this.getScissor=function(F){return F.copy(J)},this.setScissor=function(F,K,se,te){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,K,se,te),ve.scissor(O.copy(J).multiplyScalar(ce).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(F){ve.setScissorTest(H=F)},this.setOpaqueSort=function(F){ge=F},this.setTransparentSort=function(F){_e=F},this.getClearColor=function(F){return F.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(F=!0,K=!0,se=!0){let te=0;if(F){let ee=!1;if(P!==null){let Ne=P.texture.format;ee=g.has(Ne)}if(ee){let Ne=P.texture.type,Ge=p.has(Ne),Oe=ze.getClearColor(),Xe=ze.getClearAlpha(),$e=Oe.r,ct=Oe.g,pt=Oe.b;Ge?(_[0]=$e,_[1]=ct,_[2]=pt,_[3]=Xe,N.clearBufferuiv(N.COLOR,0,_)):(y[0]=$e,y[1]=ct,y[2]=pt,y[3]=Xe,N.clearBufferiv(N.COLOR,0,y))}else te|=N.COLOR_BUFFER_BIT}K&&(te|=N.DEPTH_BUFFER_BIT),se&&(te|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&N.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Bt,!1),ze.dispose(),Ae.dispose(),xe.dispose(),E.dispose(),ne.dispose(),Ve.dispose(),Te.dispose(),He.dispose(),Se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",op),ue.removeEventListener("sessionend",lp),gr.stop()};function qe(F){F.preventDefault(),vd("WebGLRenderer: Context Lost."),C=!0}function ot(){vd("WebGLRenderer: Context Restored."),C=!1;let F=U.autoReset,K=Ee.enabled,se=Ee.autoUpdate,te=Ee.needsUpdate,ee=Ee.type;be(),U.autoReset=F,Ee.enabled=K,Ee.autoUpdate=se,Ee.needsUpdate=te,Ee.type=ee}function Bt(F){et("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Lt(F){let K=F.target;K.removeEventListener("dispose",Lt),ms(K)}function ms(F){gs(F),E.remove(F)}function gs(F){let K=E.get(F).programs;K!==void 0&&(K.forEach(function(se){Se.releaseProgram(se)}),F.isShaderMaterial&&Se.releaseShaderCache(F))}this.renderBufferDirect=function(F,K,se,te,ee,Ne){K===null&&(K=re);let Ge=ee.isMesh&&ee.matrixWorld.determinant()<0,Oe=ox(F,K,se,te,ee);ve.setMaterial(te,Ge);let Xe=se.index,$e=1;if(te.wireframe===!0){if(Xe=ae.getWireframeAttribute(se),Xe===void 0)return;$e=2}let ct=se.drawRange,pt=se.attributes.position,je=ct.start*$e,Ft=(ct.start+ct.count)*$e;Ne!==null&&(je=Math.max(je,Ne.start*$e),Ft=Math.min(Ft,(Ne.start+Ne.count)*$e)),Xe!==null?(je=Math.max(je,0),Ft=Math.min(Ft,Xe.count)):pt!=null&&(je=Math.max(je,0),Ft=Math.min(Ft,pt.count));let Qt=Ft-je;if(Qt<0||Qt===1/0)return;Te.setup(ee,te,Oe,se,Xe);let $t,Ut=st;if(Xe!==null&&($t=me.get(Xe),Ut=q,Ut.setIndex($t)),ee.isMesh)te.wireframe===!0?(ve.setLineWidth(te.wireframeLinewidth*he()),Ut.setMode(N.LINES)):Ut.setMode(N.TRIANGLES);else if(ee.isLine){let In=te.linewidth;In===void 0&&(In=1),ve.setLineWidth(In*he()),ee.isLineSegments?Ut.setMode(N.LINES):ee.isLineLoop?Ut.setMode(N.LINE_LOOP):Ut.setMode(N.LINE_STRIP)}else ee.isPoints?Ut.setMode(N.POINTS):ee.isSprite&&Ut.setMode(N.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Vo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let In=ee._multiDrawStarts,Ze=ee._multiDrawCounts,ii=ee._multiDrawCount,Tt=Xe?me.get(Xe).bytesPerElement:1,Ei=E.get(te).currentProgram.getUniforms();for(let Xi=0;Xi<ii;Xi++)Ei.setValue(N,"_gl_DrawID",Xi),Ut.render(In[Xi]/Tt,Ze[Xi])}else if(ee.isInstancedMesh)Ut.renderInstances(je,Qt,ee.count);else if(se.isInstancedBufferGeometry){let In=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ze=Math.min(se.instanceCount,In);Ut.renderInstances(je,Qt,Ze)}else Ut.render(je,Qt)};function ap(F,K,se){F.transparent===!0&&F.side===hn&&F.forceSinglePass===!1?(F.side=Hn,F.needsUpdate=!0,El(F,K,se),F.side=Ps,F.needsUpdate=!0,El(F,K,se),F.side=hn):El(F,K,se)}this.compile=function(F,K,se=null){se===null&&(se=F),S=xe.get(se),S.init(K),T.push(S),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),F!==se&&F.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights();let te=new Set;return F.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ne=ee.material;if(Ne)if(Array.isArray(Ne))for(let Ge=0;Ge<Ne.length;Ge++){let Oe=Ne[Ge];ap(Oe,se,ee),te.add(Oe)}else ap(Ne,se,ee),te.add(Ne)}),S=T.pop(),te},this.compileAsync=function(F,K,se=null){let te=this.compile(F,K,se);return new Promise(ee=>{function Ne(){if(te.forEach(function(Ge){E.get(Ge).currentProgram.isReady()&&te.delete(Ge)}),te.size===0){ee(F);return}setTimeout(Ne,10)}pe.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let _u=null;function ax(F){_u&&_u(F)}function op(){gr.stop()}function lp(){gr.start()}let gr=new ng;gr.setAnimationLoop(ax),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(F){_u=F,ue.setAnimationLoop(F),F===null?gr.stop():gr.start()},ue.addEventListener("sessionstart",op),ue.addEventListener("sessionend",lp),this.render=function(F,K){if(K!==void 0&&K.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;let se=ue.enabled===!0&&ue.isPresenting===!0,te=v!==null&&(P===null||se)&&v.begin(A,P);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(K),K=ue.getCamera()),F.isScene===!0&&F.onBeforeRender(A,F,K,P),S=xe.get(F,T.length),S.init(K),T.push(S),Ue.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),le.setFromProjectionMatrix(Ue,ki,K.reversedDepth),$=this.localClippingEnabled,fe=de.init(this.clippingPlanes,$),b=Ae.get(F,M.length),b.init(),M.push(b),ue.enabled===!0&&ue.isPresenting===!0){let Ge=A.xr.getDepthSensingMesh();Ge!==null&&yu(Ge,K,-1/0,A.sortObjects)}yu(F,K,0,A.sortObjects),b.finish(),A.sortObjects===!0&&b.sort(ge,_e),oe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,oe&&ze.addToRenderList(b,F),this.info.render.frame++,fe===!0&&de.beginShadows();let ee=S.state.shadowsArray;if(Ee.render(ee,F,K),fe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset(),(te&&v.hasRenderPass())===!1){let Ge=b.opaque,Oe=b.transmissive;if(S.setupLights(),K.isArrayCamera){let Xe=K.cameras;if(Oe.length>0)for(let $e=0,ct=Xe.length;$e<ct;$e++){let pt=Xe[$e];fp(Ge,Oe,F,pt)}oe&&ze.render(F);for(let $e=0,ct=Xe.length;$e<ct;$e++){let pt=Xe[$e];cp(b,F,pt,pt.viewport)}}else Oe.length>0&&fp(Ge,Oe,F,K),oe&&ze.render(F),cp(b,F,K)}P!==null&&R===0&&(W.updateMultisampleRenderTarget(P),W.updateRenderTargetMipmap(P)),te&&v.end(A),F.isScene===!0&&F.onAfterRender(A,F,K),Te.resetDefaultState(),L=-1,D=null,T.pop(),T.length>0?(S=T[T.length-1],fe===!0&&de.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?b=M[M.length-1]:b=null};function yu(F,K,se,te){if(F.visible===!1)return;if(F.layers.test(K.layers)){if(F.isGroup)se=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(K);else if(F.isLight)S.pushLight(F),F.castShadow&&S.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||le.intersectsSprite(F)){te&&ie.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Ue);let Ge=Ve.update(F),Oe=F.material;Oe.visible&&b.push(F,Ge,Oe,se,ie.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||le.intersectsObject(F))){let Ge=Ve.update(F),Oe=F.material;if(te&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ie.copy(F.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),ie.copy(Ge.boundingSphere.center)),ie.applyMatrix4(F.matrixWorld).applyMatrix4(Ue)),Array.isArray(Oe)){let Xe=Ge.groups;for(let $e=0,ct=Xe.length;$e<ct;$e++){let pt=Xe[$e],je=Oe[pt.materialIndex];je&&je.visible&&b.push(F,Ge,je,se,ie.z,pt)}}else Oe.visible&&b.push(F,Ge,Oe,se,ie.z,null)}}let Ne=F.children;for(let Ge=0,Oe=Ne.length;Ge<Oe;Ge++)yu(Ne[Ge],K,se,te)}function cp(F,K,se,te){let{opaque:ee,transmissive:Ne,transparent:Ge}=F;S.setupLightsView(se),fe===!0&&de.setGlobalState(A.clippingPlanes,se),te&&ve.viewport(k.copy(te)),ee.length>0&&Al(ee,K,se),Ne.length>0&&Al(Ne,K,se),Ge.length>0&&Al(Ge,K,se),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function fp(F,K,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[te.id]===void 0){let je=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[te.id]=new Vn(1,1,{generateMipmaps:!0,type:je?us:ui,minFilter:fs,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ne=S.state.transmissionRenderTarget[te.id],Ge=te.viewport||k;Ne.setSize(Ge.z*A.transmissionResolutionScale,Ge.w*A.transmissionResolutionScale);let Oe=A.getRenderTarget(),Xe=A.getActiveCubeFace(),$e=A.getActiveMipmapLevel();A.setRenderTarget(Ne),A.getClearColor(j),X=A.getClearAlpha(),X<1&&A.setClearColor(16777215,.5),A.clear(),oe&&ze.render(se);let ct=A.toneMapping;A.toneMapping=zi;let pt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),S.setupLightsView(te),fe===!0&&de.setGlobalState(A.clippingPlanes,te),Al(F,se,te),W.updateMultisampleRenderTarget(Ne),W.updateRenderTargetMipmap(Ne),pe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ft=0,Qt=K.length;Ft<Qt;Ft++){let $t=K[Ft],{object:Ut,geometry:In,material:Ze,group:ii}=$t;if(Ze.side===hn&&Ut.layers.test(te.layers)){let Tt=Ze.side;Ze.side=Hn,Ze.needsUpdate=!0,up(Ut,se,te,In,Ze,ii),Ze.side=Tt,Ze.needsUpdate=!0,je=!0}}je===!0&&(W.updateMultisampleRenderTarget(Ne),W.updateRenderTargetMipmap(Ne))}A.setRenderTarget(Oe,Xe,$e),A.setClearColor(j,X),pt!==void 0&&(te.viewport=pt),A.toneMapping=ct}function Al(F,K,se){let te=K.isScene===!0?K.overrideMaterial:null;for(let ee=0,Ne=F.length;ee<Ne;ee++){let Ge=F[ee],{object:Oe,geometry:Xe,group:$e}=Ge,ct=Ge.material;ct.allowOverride===!0&&te!==null&&(ct=te),Oe.layers.test(se.layers)&&up(Oe,K,se,Xe,ct,$e)}}function up(F,K,se,te,ee,Ne){F.onBeforeRender(A,K,se,te,ee,Ne),F.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ee.onBeforeRender(A,K,se,te,F,Ne),ee.transparent===!0&&ee.side===hn&&ee.forceSinglePass===!1?(ee.side=Hn,ee.needsUpdate=!0,A.renderBufferDirect(se,K,te,ee,F,Ne),ee.side=Ps,ee.needsUpdate=!0,A.renderBufferDirect(se,K,te,ee,F,Ne),ee.side=hn):A.renderBufferDirect(se,K,te,ee,F,Ne),F.onAfterRender(A,K,se,te,ee,Ne)}function El(F,K,se){K.isScene!==!0&&(K=re);let te=E.get(F),ee=S.state.lights,Ne=S.state.shadowsArray,Ge=ee.state.version,Oe=Se.getParameters(F,ee.state,Ne,K,se),Xe=Se.getProgramCacheKey(Oe),$e=te.programs;te.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?K.environment:null,te.fog=K.fog;let ct=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;te.envMap=ne.get(F.envMap||te.environment,ct),te.envMapRotation=te.environment!==null&&F.envMap===null?K.environmentRotation:F.envMapRotation,$e===void 0&&(F.addEventListener("dispose",Lt),$e=new Map,te.programs=$e);let pt=$e.get(Xe);if(pt!==void 0){if(te.currentProgram===pt&&te.lightsStateVersion===Ge)return dp(F,Oe),pt}else Oe.uniforms=Se.getUniforms(F),F.onBeforeCompile(Oe,A),pt=Se.acquireProgram(Oe,Xe),$e.set(Xe,pt),te.uniforms=Oe.uniforms;let je=te.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(je.clippingPlanes=de.uniform),dp(F,Oe),te.needsLights=cx(F),te.lightsStateVersion=Ge,te.needsLights&&(je.ambientLightColor.value=ee.state.ambient,je.lightProbe.value=ee.state.probe,je.directionalLights.value=ee.state.directional,je.directionalLightShadows.value=ee.state.directionalShadow,je.spotLights.value=ee.state.spot,je.spotLightShadows.value=ee.state.spotShadow,je.rectAreaLights.value=ee.state.rectArea,je.ltc_1.value=ee.state.rectAreaLTC1,je.ltc_2.value=ee.state.rectAreaLTC2,je.pointLights.value=ee.state.point,je.pointLightShadows.value=ee.state.pointShadow,je.hemisphereLights.value=ee.state.hemi,je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,je.spotLightMatrix.value=ee.state.spotLightMatrix,je.spotLightMap.value=ee.state.spotLightMap,je.pointShadowMatrix.value=ee.state.pointShadowMatrix),te.currentProgram=pt,te.uniformsList=null,pt}function hp(F){if(F.uniformsList===null){let K=F.currentProgram.getUniforms();F.uniformsList=Xa.seqWithValue(K.seq,F.uniforms)}return F.uniformsList}function dp(F,K){let se=E.get(F);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function ox(F,K,se,te,ee){K.isScene!==!0&&(K=re),W.resetTextureUnits();let Ne=K.fog,Ge=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?K.environment:null,Oe=P===null?A.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Or,Xe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,$e=ne.get(te.envMap||Ge,Xe),ct=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pt=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),je=!!se.morphAttributes.position,Ft=!!se.morphAttributes.normal,Qt=!!se.morphAttributes.color,$t=zi;te.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($t=A.toneMapping);let Ut=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,In=Ut!==void 0?Ut.length:0,Ze=E.get(te),ii=S.state.lights;if(fe===!0&&($===!0||F!==D)){let mn=F===D&&te.id===L;de.setState(te,F,mn)}let Tt=!1;te.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==ii.state.version||Ze.outputColorSpace!==Oe||ee.isBatchedMesh&&Ze.batching===!1||!ee.isBatchedMesh&&Ze.batching===!0||ee.isBatchedMesh&&Ze.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Ze.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Ze.instancing===!1||!ee.isInstancedMesh&&Ze.instancing===!0||ee.isSkinnedMesh&&Ze.skinning===!1||!ee.isSkinnedMesh&&Ze.skinning===!0||ee.isInstancedMesh&&Ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ze.instancingMorph===!1&&ee.morphTexture!==null||Ze.envMap!==$e||te.fog===!0&&Ze.fog!==Ne||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==de.numPlanes||Ze.numIntersection!==de.numIntersection)||Ze.vertexAlphas!==ct||Ze.vertexTangents!==pt||Ze.morphTargets!==je||Ze.morphNormals!==Ft||Ze.morphColors!==Qt||Ze.toneMapping!==$t||Ze.morphTargetsCount!==In)&&(Tt=!0):(Tt=!0,Ze.__version=te.version);let Ei=Ze.currentProgram;Tt===!0&&(Ei=El(te,K,ee));let Xi=!1,xr=!1,ca=!1,Ot=Ei.getUniforms(),Sn=Ze.uniforms;if(ve.useProgram(Ei.program)&&(Xi=!0,xr=!0,ca=!0),te.id!==L&&(L=te.id,xr=!0),Xi||D!==F){ve.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Ot.setValue(N,"projectionMatrix",F.projectionMatrix),Ot.setValue(N,"viewMatrix",F.matrixWorldInverse);let Ns=Ot.map.cameraPosition;Ns!==void 0&&Ns.setValue(N,ye.setFromMatrixPosition(F.matrixWorld)),Le.logarithmicDepthBuffer&&Ot.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ot.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),D!==F&&(D=F,xr=!0,ca=!0)}if(Ze.needsLights&&(ii.state.directionalShadowMap.length>0&&Ot.setValue(N,"directionalShadowMap",ii.state.directionalShadowMap,W),ii.state.spotShadowMap.length>0&&Ot.setValue(N,"spotShadowMap",ii.state.spotShadowMap,W),ii.state.pointShadowMap.length>0&&Ot.setValue(N,"pointShadowMap",ii.state.pointShadowMap,W)),ee.isSkinnedMesh){Ot.setOptional(N,ee,"bindMatrix"),Ot.setOptional(N,ee,"bindMatrixInverse");let mn=ee.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ot.setValue(N,"boneTexture",mn.boneTexture,W))}ee.isBatchedMesh&&(Ot.setOptional(N,ee,"batchingTexture"),Ot.setValue(N,"batchingTexture",ee._matricesTexture,W),Ot.setOptional(N,ee,"batchingIdTexture"),Ot.setValue(N,"batchingIdTexture",ee._indirectTexture,W),Ot.setOptional(N,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ot.setValue(N,"batchingColorTexture",ee._colorsTexture,W));let ks=se.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&Pe.update(ee,se,Ei),(xr||Ze.receiveShadow!==ee.receiveShadow)&&(Ze.receiveShadow=ee.receiveShadow,Ot.setValue(N,"receiveShadow",ee.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&K.environment!==null&&(Sn.envMapIntensity.value=K.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=SM()),xr&&(Ot.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ze.needsLights&&lx(Sn,ca),Ne&&te.fog===!0&&Ye.refreshFogUniforms(Sn,Ne),Ye.refreshMaterialUniforms(Sn,te,ce,V,S.state.transmissionRenderTarget[F.id]),Xa.upload(N,hp(Ze),Sn,W)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Xa.upload(N,hp(Ze),Sn,W),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ot.setValue(N,"center",ee.center),Ot.setValue(N,"modelViewMatrix",ee.modelViewMatrix),Ot.setValue(N,"normalMatrix",ee.normalMatrix),Ot.setValue(N,"modelMatrix",ee.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let mn=te.uniformsGroups;for(let Ns=0,fa=mn.length;Ns<fa;Ns++){let pp=mn[Ns];He.update(pp,Ei),He.bind(pp,Ei)}}return Ei}function lx(F,K){F.ambientLightColor.needsUpdate=K,F.lightProbe.needsUpdate=K,F.directionalLights.needsUpdate=K,F.directionalLightShadows.needsUpdate=K,F.pointLights.needsUpdate=K,F.pointLightShadows.needsUpdate=K,F.spotLights.needsUpdate=K,F.spotLightShadows.needsUpdate=K,F.rectAreaLights.needsUpdate=K,F.hemisphereLights.needsUpdate=K}function cx(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(F,K,se){let te=E.get(F);te.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),E.get(F.texture).__webglTexture=K,E.get(F.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:se,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,K){let se=E.get(F);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0};let fx=N.createFramebuffer();this.setRenderTarget=function(F,K=0,se=0){P=F,w=K,R=se;let te=null,ee=!1,Ne=!1;if(F){let Oe=E.get(F);if(Oe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(N.FRAMEBUFFER,Oe.__webglFramebuffer),k.copy(F.viewport),O.copy(F.scissor),Z=F.scissorTest,ve.viewport(k),ve.scissor(O),ve.setScissorTest(Z),L=-1;return}else if(Oe.__webglFramebuffer===void 0)W.setupRenderTarget(F);else if(Oe.__hasExternalTextures)W.rebindTextures(F,E.get(F.texture).__webglTexture,E.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let ct=F.depthTexture;if(Oe.__boundDepthTexture!==ct){if(ct!==null&&E.has(ct)&&(F.width!==ct.image.width||F.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(F)}}let Xe=F.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ne=!0);let $e=E.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray($e[K])?te=$e[K][se]:te=$e[K],ee=!0):F.samples>0&&W.useMultisampledRTT(F)===!1?te=E.get(F).__webglMultisampledFramebuffer:Array.isArray($e)?te=$e[se]:te=$e,k.copy(F.viewport),O.copy(F.scissor),Z=F.scissorTest}else k.copy(Q).multiplyScalar(ce).floor(),O.copy(J).multiplyScalar(ce).floor(),Z=H;if(se!==0&&(te=fx),ve.bindFramebuffer(N.FRAMEBUFFER,te)&&ve.drawBuffers(F,te),ve.viewport(k),ve.scissor(O),ve.setScissorTest(Z),ee){let Oe=E.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+K,Oe.__webglTexture,se)}else if(Ne){let Oe=K;for(let Xe=0;Xe<F.textures.length;Xe++){let $e=E.get(F.textures[Xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,se,Oe)}}else if(F!==null&&se!==0){let Oe=E.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Oe.__webglTexture,se)}L=-1},this.readRenderTargetPixels=function(F,K,se,te,ee,Ne,Ge,Oe=0){if(!(F&&F.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=E.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe){ve.bindFramebuffer(N.FRAMEBUFFER,Xe);try{let $e=F.textures[Oe],ct=$e.format,pt=$e.type;if(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Oe),!Le.textureFormatReadable(ct)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(pt)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=F.width-te&&se>=0&&se<=F.height-ee&&N.readPixels(K,se,te,ee,we.convert(ct),we.convert(pt),Ne)}finally{let $e=P!==null?E.get(P).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(F,K,se,te,ee,Ne,Ge,Oe=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=E.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe)if(K>=0&&K<=F.width-te&&se>=0&&se<=F.height-ee){ve.bindFramebuffer(N.FRAMEBUFFER,Xe);let $e=F.textures[Oe],ct=$e.format,pt=$e.type;if(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Oe),!Le.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.bufferData(N.PIXEL_PACK_BUFFER,Ne.byteLength,N.STREAM_READ),N.readPixels(K,se,te,ee,we.convert(ct),we.convert(pt),0);let Ft=P!==null?E.get(P).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Ft);let Qt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await T0(N,Qt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ne),N.deleteBuffer(je),N.deleteSync(Qt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,K=null,se=0){let te=Math.pow(2,-se),ee=Math.floor(F.image.width*te),Ne=Math.floor(F.image.height*te),Ge=K!==null?K.x:0,Oe=K!==null?K.y:0;W.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,se,0,0,Ge,Oe,ee,Ne),ve.unbindTexture()};let ux=N.createFramebuffer(),hx=N.createFramebuffer();this.copyTextureToTexture=function(F,K,se=null,te=null,ee=0,Ne=0){let Ge,Oe,Xe,$e,ct,pt,je,Ft,Qt,$t=F.isCompressedTexture?F.mipmaps[Ne]:F.image;if(se!==null)Ge=se.max.x-se.min.x,Oe=se.max.y-se.min.y,Xe=se.isBox3?se.max.z-se.min.z:1,$e=se.min.x,ct=se.min.y,pt=se.isBox3?se.min.z:0;else{let Sn=Math.pow(2,-ee);Ge=Math.floor($t.width*Sn),Oe=Math.floor($t.height*Sn),F.isDataArrayTexture?Xe=$t.depth:F.isData3DTexture?Xe=Math.floor($t.depth*Sn):Xe=1,$e=0,ct=0,pt=0}te!==null?(je=te.x,Ft=te.y,Qt=te.z):(je=0,Ft=0,Qt=0);let Ut=we.convert(K.format),In=we.convert(K.type),Ze;K.isData3DTexture?(W.setTexture3D(K,0),Ze=N.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(W.setTexture2DArray(K,0),Ze=N.TEXTURE_2D_ARRAY):(W.setTexture2D(K,0),Ze=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,K.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,K.unpackAlignment);let ii=N.getParameter(N.UNPACK_ROW_LENGTH),Tt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ei=N.getParameter(N.UNPACK_SKIP_PIXELS),Xi=N.getParameter(N.UNPACK_SKIP_ROWS),xr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,$t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),N.pixelStorei(N.UNPACK_SKIP_ROWS,ct),N.pixelStorei(N.UNPACK_SKIP_IMAGES,pt);let ca=F.isDataArrayTexture||F.isData3DTexture,Ot=K.isDataArrayTexture||K.isData3DTexture;if(F.isDepthTexture){let Sn=E.get(F),ks=E.get(K),mn=E.get(Sn.__renderTarget),Ns=E.get(ks.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,mn.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let fa=0;fa<Xe;fa++)ca&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,E.get(F).__webglTexture,ee,pt+fa),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,E.get(K).__webglTexture,Ne,Qt+fa)),N.blitFramebuffer($e,ct,Ge,Oe,je,Ft,Ge,Oe,N.DEPTH_BUFFER_BIT,N.NEAREST);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ee!==0||F.isRenderTargetTexture||E.has(F)){let Sn=E.get(F),ks=E.get(K);ve.bindFramebuffer(N.READ_FRAMEBUFFER,ux),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,hx);for(let mn=0;mn<Xe;mn++)ca?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Sn.__webglTexture,ee,pt+mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Sn.__webglTexture,ee),Ot?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ks.__webglTexture,Ne,Qt+mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ks.__webglTexture,Ne),ee!==0?N.blitFramebuffer($e,ct,Ge,Oe,je,Ft,Ge,Oe,N.COLOR_BUFFER_BIT,N.NEAREST):Ot?N.copyTexSubImage3D(Ze,Ne,je,Ft,Qt+mn,$e,ct,Ge,Oe):N.copyTexSubImage2D(Ze,Ne,je,Ft,$e,ct,Ge,Oe);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ot?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Ze,Ne,je,Ft,Qt,Ge,Oe,Xe,Ut,In,$t.data):K.isCompressedArrayTexture?N.compressedTexSubImage3D(Ze,Ne,je,Ft,Qt,Ge,Oe,Xe,Ut,$t.data):N.texSubImage3D(Ze,Ne,je,Ft,Qt,Ge,Oe,Xe,Ut,In,$t):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ne,je,Ft,Ge,Oe,Ut,In,$t.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ne,je,Ft,$t.width,$t.height,Ut,$t.data):N.texSubImage2D(N.TEXTURE_2D,Ne,je,Ft,Ge,Oe,Ut,In,$t);N.pixelStorei(N.UNPACK_ROW_LENGTH,ii),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ei),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,xr),Ne===0&&K.generateMipmaps&&N.generateMipmap(Ze),ve.unbindTexture()},this.initRenderTarget=function(F){E.get(F).__webglFramebuffer===void 0&&W.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?W.setTextureCube(F,0):F.isData3DTexture?W.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?W.setTexture2DArray(F,0):W.setTexture2D(F,0),ve.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,ve.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var{sin:Ds,cos:og,PI:Za,exp:Bd}=Math,xl=(n,e)=>Pt(n,Y(e));function lg(n,e,t,i,s,r){let a=i?t.skin("#a5373e",.55,.68,.4,.89,1,5):t.skin("#d09f99",.62,.84,.53,.92,1,5),o=i?.068:.113,l=46,c=22;function f(S){let M=new Oi(1,1,c,l),T=new Et(M,a);return T.frustumCulled=!1,S.add(T),T}let u=[f(n),f(e),f(n)],d=new z,h=new z,m=new z,x=new kt,g=[0,0,0],p=0;function _(S,M){d.fromArray(xl(S,M+.033)).sub(new z(...xl(S,M-.033))).normalize(),h.set(-d.y,d.x,0).normalize(),m.crossVectors(d,h)}function y(S,M,T,v,A){let C=S.geometry,w=C.attributes.position,R=0;for(let P=0;P<=l;P++){let L=T+(v-T)*P/l,D=xl(M,L);_(M,L);let k=Bd(-((L-br)**2)*92),O=Ds(L*Za)*Ds(L*Za*2.1+i)*.033+A*.027*p*k,Z=0;for(let X=0;X<3;X++)Z+=g[X]*Bd(-((L-yr[X])**2)*1550);let j=o*(1+.29*og(Za*L*2)+.043*Ds(31*L+i)+.037*Ds(49*L));for(let X=0;X<=c;X++){let B=X*Za*2/c,V=j*(1+.035*Ds(3*B+L*19)+.014*Ds(7*B+39*L)),ce=og(B)*V*(1+.23*Z)+O,ge=Ds(B)*V*(1-.57*Z);w.setXYZ(R++,D[0]+ce*h.x+ge*m.x,D[1]+ce*h.y+ge*m.y,D[2]+ge*m.z)}}w.needsUpdate=!0,C.computeVertexNormals()}let b="";return(S,M,T)=>{let v=S.branch(i),A=S.progress("cut",i)>0,C=T?1:1-Bd(-M*21);p+=(Number(A)-p)*C;for(let P=0;P<3;P++)g[P]+=(+(S.progress("clip",i,P)>0)-g[P])*C;let w=v[0].concat(g,p,Number(A)).map(P=>P.toFixed(3)).join();if(w===b&&!T)return;b=w,u[0].visible=!A,u[1].visible=u[2].visible=A,A||y(u[0],v,0,1,0);let R=.006+.061*p;A&&(y(u[1],v,0,br-R,-1),y(u[2],v,br+R,1,1)),s.forEach((P,L)=>{if(P.visible=A,!A)return;let D=br+(L?R:-R);P.position.fromArray(xl(v,D)),_(v,D),P.quaternion.setFromRotationMatrix(x.makeBasis(d,h,m)),P.scale.set(.018,o*.71,o*.7)}),r.forEach((P,L)=>{let D=yr[L];P.visible=g[L]>.015,P.visible&&(_(v,D),P.position.fromArray(xl(v,D)).addScaledVector(h,Ds(D*Za)*Ds(D*Za*2.1+i)*.033),P.quaternion.setFromRotationMatrix(x.makeBasis(d,h,m)),P.scale.z=1.15-.54*g[L])})}}function Fs(n=74){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var di=Fs();function wM(){let e=new Uint8Array(4194304);for(let i=0;i<4;i++){let s=[12,55,210,740][i],r=Float32Array.from({length:s*s},di),a=o=>o*o*(3-2*o);for(let o=0;o<1024;o++){let l=o*s/1024,c=l|0,f=a(l-c),u=c*s,d=(c+1)%s*s;for(let h=0;h<1024;h++){let m=h*s/1024,x=m|0,g=(x+1)%s,p=a(m-x);e[(o*1024+h)*4+i]=255*((r[u+x]*(1-p)+r[u+g]*p)*(1-f)+(r[d+x]*(1-p)+r[d+g]*p)*f)}}}let t=new Vr(e,1024,1024,Kn);return t.wrapS=t.wrapT=Nr,t.generateMipmaps=!0,t.magFilter=fn,t.minFilter=fs,t.needsUpdate=!0,t}function TM(){let n=document.createElement("canvas"),e=2048;n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="white",t.fillRect(0,0,e,e),t.lineCap="round";function i(r,a,o,l,c,f){let u=Math.ceil(c/10),d=0;for(let h=0;h<u;h++){let m=l*(1-h/u*.84);d=d*.61+(di()-.5)*.19,o+=d+(di()-.5)*.24;let x=r+Math.cos(o)*10,g=a+Math.sin(o)*10;t.beginPath(),t.moveTo(r,a),t.lineTo(x,g),t.lineWidth=m*2.7,t.strokeStyle="rgba(80,20,10,.095)",t.stroke(),t.lineWidth=m,t.strokeStyle="rgba(40,0,0,.48)",t.stroke(),r=x,a=g,f&&h>2&&di()<.1&&i(r,a,o+(di()<.5?1:-1)*(.46+di()*.82),m*.67,(.2+.55*di())*c,f-1)}}for(let r=0;r<95;r++)i(di()*e,di()*e,di()*6.28,1.7+di()*7.2,170+390*di(),3);let s=new Jo(n);return s.wrapS=s.wrapT=Nr,s.anisotropy=4,s}var fg=`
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
}`,AM=fg.replace("void main()",`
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
  gl_Position=`),EM=`varying vec3 pos, norm;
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
  }else if(tissue==10.){ // skin under the adhesive field
    float crease=sin(tc.x*260.+8.*a.r+19.*tc.y)*exp(-3.2*abs(pos.x));
    base=tint*(1.+.28*mottled+.032*crease)+vec3(.067,.038,.019)*(detail.r-.55);
    base*=1.-.035*vein-.07*smoothstep(.61,.89,granule);
    base*=vec3(1.,.93,.9)+vec3(0.,.084,.07)*smoothstep(0.,1.2,abs(pos.x));
    rough=.58;wetness=.087;
  }else if(tissue==11.){
    float weave=sin(tc.x*408.)*cos(tc.y*382.);
    base=tint*(.95+.33*mottled+.054*weave);
    rough=1.21;wetness=.012;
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
`,CM=`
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
}`,cg=n=>new yt(n).convertLinearToSRGB();function ug(){let n=wM(),e=TM(),t=new z,i=new z,s=new z,r={value:1};function a(l,c=1,f=1,u=.4,d=1,h=1,m=0){let x={strength:r};for(let[g,p]of Object.entries({noiseTex:n,veins:e,tint:cg(l),style:new Wt(c,f,u,d),seed:di(),mid:t,markA:i,markB:s,alpha:h,tissue:m,film:h<1?1:0}))x[g]={value:p};return new rn({vertexShader:AM,fragmentShader:EM,uniforms:x,side:hn,transparent:h<1,depthWrite:h===1})}function o(l="#ecedf1",c=.97){return new rn({vertexShader:fg,fragmentShader:CM,uniforms:{tint:{value:cg(l)},polish:{value:c}},side:hn})}return{skin:a,steel:o,mid:t,markA:i,markB:s,power:r}}var{sin:xt,cos:ur,PI:pi,exp:Ja}=Math,vl=n=>(n=Y(n),n*n*(3-2*n)),mi=Fs(83);function Me(n,e,t,i){let s=new Oi(1,1,t,i),r=new Et(s,e);return r.frustumCulled=!1,n.add(r),r.setShape=a=>{let o=s.attributes.position,l=0;for(let c=0;c<=i;c++)for(let f=0;f<=t;f++)o.setXYZ(l++,...a(f/t,1-c/i));o.needsUpdate=!0,s.computeVertexNormals()},r}function dg(n,e){let t=Me(n,e,224,90),i=Array.from({length:65},()=>[mi()*8-4,mi()*2.4,.055+.28*mi(),.04+.07*mi()]);return t.setShape((s,r)=>{let a=-4.15+8.48*s,o=(r-.59)*pi*1.48,l=Math.sin(o),c=Math.cos(o),f=.045*xt(6*a+3*c)+.065*ur(4*a+l*2)+.036*xt(14*a+c*2+l),u=1+.023*xt(a*9+xt(l*6))+.02*ur(13*a+2*l)*xt(22*l+7*a)+.024*xt(24*a+3*l+xt(l*7)),d=0;for(let[m,x,g,p]of i)d+=p*Ja(-((m-a)**2+(x-o)**2)/(g*g));let h=u+d;return[a+.065*xt(o*3+a*1.6),-2.56-.116*a+.9*h*l+f,.74+.84*h*c]}),t}function hg(n,e,t){let i=Pt(n,e),s=(1-e)**1.65;return i.map((r,a)=>r+s*t[a])}function pg(n,e){let t=e.skin("#d99683",1.28,.46,1.11,1.12,1,4),i=e.skin("#e9af86",1.1,.53,.87,1.06,1,4),s=e.skin("#f9ccb2",1.1,.53,.85,.93,.38,4),r=e.skin("#efb178",1.1,.74,.42,.7,1,2),a=[i,t].map(p=>[Me(n,p,84,23),Me(n,s,80,6)]),o=new Ni(new An(1,10,8),r,106),l=new sn,c=Array.from({length:o.count},()=>[mi(),mi(),mi()*.031+.012,mi()>.48?1:0]);o.frustumCulled=!1,n.add(o);let f=Array.from({length:20},(p,_)=>({t:.08+.84*(_+.3*mi())/20,width:.002+mi()*.006,mesh:Me(n,s,2,7)})),u=(p,_,y,b=0)=>{let S=Y(p*.995),M=hg(Yi[0],S,d),T=hg(Yi[1],S,d),v=y?1:-1,A=xt(pi*S)**.46,C=vl((h*1.32-S+.075)/.29)*vl((S-.03)*12)*vl((.974-S)*10),w=.018*xt(21*p+2*_)*ur(15*_+34*p)+.011*xt(49*p+13*_)+.013*xt(67*p-5*_),R=C*(.57+.038*xt(13*p)+w),P=.5+v*(R+_*(.59-.29*C)+b*.032),L=ke(M,T,P),D=.15*Ja(-((p-h)**2)*90)*xt(h*pi),k=Ja(-150*(p-.09)**2)+Ja(-70*(p-.86)**2),O=(1-C)*A*(.42+.06*ur(S*18))+.27*k;L[0]+=-.11+p*.18+v*(.12*_+.044*C)*A+w*.73,L[1]+=v*((.68-.39*y)*_+C*(-.014+.021*k+.011*xt(29*p)))*A,L[2]+=(O+.14+D)*(1-_)-_*_*.44+w*A*.87+.017*xt(14*_+7*S)+.014*b,L[2]+=.31*_*(1-y)+.087*_*y,L[0]+=(1-y)*_*.64,L[1]-=.29*_*(1-y),L[2]-=.15*C*y*vl((p-.7)*6),L[1]-=(1-x)*(.44+.23*p),L[0]+=(1-m)*.82*(1-p),L[2]-=(1-x)*.68;let Z=g*(1-vl(p));return L[0]+=1.19*Z,L[1]-=Z*(.68+.31*y),L[2]-=Z*.53+C*(.24+.12*y)*xt(pi*p),L[0]+=.075*C*xt(pi*p)*xt(7*p+_),L[1]+=C*A*(.048*xt(32*p+y)+.038*ur(13*p+_)),L},d=[0,0,0],h=0,m=0,x=0,g=0;return(p,_)=>{d=_,h=p.progress("open"),m=p.progress("pull"),x=p.progress("lift"),g=p.progress("release");let y=1-g;for(let b=0;b<2;b++){let[S,M]=a[b];S.setShape((T,v)=>u(T,v,b)),M.visible=h>.015,M.visible&&M.setShape((T,v)=>u(T,-.22*(1-v)*xt(pi*T),b,1));for(let T of[S,M])T.position.y=-(1-y)*.46,T.position.z=-(1-y)*.19}for(let{t:b,width:S,mesh:M}of f)M.visible=h>.018&&h<.978&&b<h+.09&&b>h-.17,M.visible&&M.setShape((T,v)=>{let A=ke(u(b,-.02,0),u(b+.021,-.02,1),v);return A[0]+=(T-.5)*S*2+.018*xt(pi*v),A[2]+=.055*xt(pi*v),A});c.forEach(([b,S,M,T],v)=>{let A=u(b,.13+.47*S,T);l.position.set(A[0],A[1]-(1-y)*.46,A[2]-(1-y)*.19),l.scale.set(M*1.72,M,M*.62),l.rotation.z=5*b+8*S,l.updateMatrix(),o.setMatrixAt(v,l.matrix)}),o.instanceMatrix.needsUpdate=!0}}function mg(n,e){let t=e.skin("#b76b61",.67,.63,.72,1.22,1,4),i=e.skin("#ffd6b6",.57,.7,.3,1.02,.54,4),s=e.skin("#981d23",.5,.31,.54,1.2,1,5),r=Me(n,t,54,28),a=Array.from({length:38},(c,f)=>({t:(f+.5)/38,width:mi()*.05+.01,mesh:Me(n,i,10,3)})),o=(c,f)=>{let u=Pt(mo,c),d=xt(pi*c)**.54*(.325+.046*xt(41*c));return u[0]+=(f*2-1)*d+.026*xt(12*f+28*c),u[1]+=.04*xt(9*f+32*c),u[2]=.34+.09*xt(c*pi)+.024*xt(37*c+8*f)+.018*ur(31*f-15*c),u},l=Array.from({length:10},(c,f)=>{let u=.04+.092*f,d=.19+mi()*.6,h=Me(n,s,9,10),m=.036+mi()*.048;return h.setShape((x,g)=>{let p=2*pi*x,_=(1+.15*xt(p*4+.38))*m*g,y=o(u,d);return[y[0]+ur(p)*_,y[1]+xt(p)*_*1.28,y[2]+.032*(1-g*g)+.006]}),{blood:h,t:u}});return c=>{r.visible=c>0,r.visible&&r.setShape((f,u)=>o(f*c,u)),l.forEach(({blood:f,t:u})=>f.visible=c>u);for(let{t:f,width:u,mesh:d}of a)d.visible=c>0&&f>c-.125&&f<c+.14&&c<.995,d.visible&&d.setShape((h,m)=>{let x=o(f,m*.16+.41);return x[0]-=(.25+.81*c)*h,x[1]+=(m-.5)*u*2+.075*xt(4*h+f*6),x[2]+=.51*h+.12*xt(pi*h),x})}}function gg(n,e){let t=e.skin("#ac6f59",.78,.96,.68,1.02,.62,4),i=Me(n,t,36,72);return i.setShape((s,r)=>{let a=-1.37+2.25*r,o=s*2-1,l=.33+.092*ur(5*r)+.14*r,c=Ja(-((r-.72)**2)*26),f=.94+.06*xt(29*s+11*r)+.038*xt(41*r-s*15);return[1.21+.32*r+o*l+.036*xt(a*9+s*2),a+.041*xt(s*15+r*7)+.13*o*o,-.065+(.57-.49*r+.28*c)*f*Ja(-o*o*2.65)+.11*xt(pi*r)-.46*o*o-.26*r**15]}),i}var{sin:qt,cos:Vi,PI:ea,sqrt:RM,pow:vg,exp:xg}=Math,RE=Fs(592),_l=(n,e,t)=>{let i=new Et(e,t);return n.add(i),i},_g=n=>new z(...n);function hr(n,e,t,i,s=28){let r=new sr(e.map(_g));return _l(n,new Xr(r,s,t,14,!1),i)}function su(n,e,t=72,i=48){let s=new An(1,t,i),r=_l(n,s,e);r.frustumCulled=!1;let a=s.attributes.position;return r.reshape=o=>{let l=0;for(let f=0;f<=i;f++)for(let u=0;u<=t;u++)a.setXYZ(l++,...o(1-f/i,u/t*2*ea));a.needsUpdate=!0,s.computeVertexNormals();let c=s.attributes.normal;for(let f=0;f<=i;f++){let u=f*(t+1),d=u+t;for(let h=0;h<3;h++){let m=(c.array[3*u+h]+c.array[3*d+h])*.5;c.array[3*u+h]=c.array[3*d+h]=m}}},r}function yg(n,e,t){return .4*qt(5*n+2*qt(e*5)+t*2)*Vi(5*t-e*3)+.32*qt(e*10+n*7)*qt(n*4+t*12)+.19*Vi(e*15+t*17)*qt(21*n+e*8)+.09*qt(41*n+24*t)*Vi(37*e-t*11)}function We(n,e,t,i,s=.06,r=1,a=80){let o=su(n,e,a,Math.round(a*.66));return o.reshape((l,c)=>{let f=-Vi(ea*l),u=-qt(ea*l)*Vi(c),d=qt(ea*l)*qt(c),h=1+s*yg(u,f,d),m=x=>Math.sign(x)*vg(Math.abs(x),r)*h;return[m(u),m(f),m(d)]}),o.position.set(...t),o.scale.set(...i),o}function bg(n,e){let{skin:t,steel:i}=e,s=t("#763c43",3.9,1.88,.4,.85,1,1),r=t("#6c3540",3.2,1.78,.46,.83,1,1),a=t("#ca8073",1,1,.82,1.21),o=t("#ffbf69",1.6,.89,.82,.96,1,2),l=t("#e4a278",.83,.59,.7,1.37),c=t("#61352e",2.1,1.67,.64,.7),f=t("#9d7560",.65,.42,.64,1.09,1,5),u=t("#cec1bf",1.21,.64,1.08,.95,1,3),d=t("#cb9993",.7,.46,.48,.88,1,5),h=t("#8b111c",.56,.43,.4,.97),m=t("#942831",.82,.32,.47,.97,1,5),x=t("#c9d6df",1,.7,.03,1.23,.31),g=i("#f2f1e9"),p=i("#c4eeee",.1),_=new At;n.add(_),We(_,c,[0,.1,-5],[13,9,3.08],.12,.86,148),We(_,c,[-5.25,-.4,-1.92],[2.73,5,2.7],.1,.86,132).rotation.z=.28,We(_,a,[5.6,-.9,-2.3],[2.22,5.7,3.33],.08,.89,140).rotation.z=-.29;let y=We(n,s,[-.74,1.84,-1.01],[2.78,3.34,1.33],.036,.735,158);y.rotation.z=-.32;let b=We(n,r,[2.14,1.31,-.95],[1.72,3.64,1.22],.072,.76,146);b.rotation.z=-.46;let S=We(n,s,[1.05,2.22,.91],[.72,2.59,.81],.049,.88,112);S.rotation.z=-.115;let M=We(n,r,[-1.69,-.15,-.62],[1.92,1.22,1],.056,.8,140);M.rotation.z=.5,We(_,a,[2.31,-1.68,-1.03],[2.39,1.31,1.38],.079,.84,120).rotation.z=.7,We(_,l,[3.87,1.76,.06],[1.32,2.7,1.47],.094,.79,110).rotation.z=.57,We(_,o,[3.67,2.64,.44],[.91,3.29,1.51],.05,.87,116).rotation.z=.42,We(_,a,[-.63,-3.19,-.83],[3.89,1.71,1.48],.08,.89,108).rotation.z=-.16,dg(_,o);let T=pg(n,e),v=mg(n,e),A=new Pl;We(_,l,[1.35,-1.65,-.12],[1.46,.76,.84],.12,.9,98).rotation.z=-.43,hr(n,po,.131,f,56);let C=We(n,r,[1.57,.64,-.07],[.42,.86,.42],.09,.91,56);C.rotation.z=-.19,gg(n,e);let w=We(n,l,[1.62,-1.71,.19],[1.41,.86,.61],.12,.94,92);w.rotation.z=-.16;let R=new At;n.add(R);let P=su(R,u,100,72),L=su(R,x,72,54);L.renderOrder=3;let D=_l(R,new Bi(1,.023,10,84),p),k=_l(n,new Gr(.036,.029,1,16),g),O=new z,Z=new z,j=new z(0,1,0);function X($){k.visible=D.visible&&$.name==="bag"&&D.scale.x>.21,k.visible&&(Z.fromArray($.pos),O.copy(Z),D.worldToLocal(O),O.z=0,O.normalize(),D.localToWorld(O),k.position.copy(Z).lerp(O,.5),O.sub(Z),k.scale.y=O.length(),k.quaternion.setFromUnitVectors(j,O.normalize()))}let B=hr(R,[[0,0,0],[.14,.18,.19],[.57,.2,.47]],.017,p),V=su(n,d,44,34),ce=Yi.map(($,Ue)=>{let ye=Ue?.068:.109,ie=[R,n].map(oe=>We(oe,h,[0,0,0],[1,1,1],.09,1,24)),re=yr.map((oe,he)=>{let N=Pt($,oe),Ce=Pt($,oe-.04),pe=new At;pe.position.set(...N),pe.rotation.z=Math.atan2(N[1]-Ce[1],N[0]-Ce[0]),pe.rotation.y=.24;let Le=ye*1.46;hr(pe,[[0,-Le,ye],[0,Le,ye],[0,Le,-ye],[0,-Le,-ye]],.027,g,20);let ve=_l(pe,new Mi(.046,Le*2,.04),g);return ve.position.z=ye+.018,(he===0?R:n).add(pe),pe});return lg(n,R,e,Ue,ie,re)}),ge=wu.map(([$,Ue,ye])=>We(n,h,[$,Ue,ye],[.22,.152,.052],.21,.89,50)),_e="",Q="",J=-1,H=0,le=-1;function fe($,Ue,ye,ie,re,oe){let he=$.progress("lift"),N=$.progress("pull"),Ce=$.progress("open"),pe=$.progress("release"),Le=$.progress("bag"),ve=$.progress("extract"),U=.024*qt(1.5*Ue);_.position.y=U,y.position.y=2.88-he*.66+U,y.position.x=-.2-.54*he,b.position.y=1.31+he*.21+U,M.position.y=1.39-he*1.09+U,M.position.x=-.09-he*1.6,S.position.y=1.68+he*3.24+U,S.position.x=1.02+.89*he,S.position.z=.98-.96*he,ce.forEach(Ae=>Ae($,ie,re));let E=ye[0],W=E.name==="grasp"&&$.step.phase<=3&&E.closure>.018&&($.step.phase===0&&($.held||oe&&E.closed)||$.traction||$.index>1&&!E.tracked&&E.pos[0]<-.7&&E.pos[0]>-2.1);(le!==$.index||W&&E.tracked)&&(H=.68),le=$.index;let ne=[$.index,$.depleted.toFixed(3),$.fraction.toFixed(4),...$.shift.map(Ae=>Ae.toFixed(3)),...W?E.pos.concat(E.closure,E.roll).map(Ae=>Ae.toFixed(3)):[]].join("/");if(ne===_e&&H<=0&&!re){X(ye[1]);return}_e=ne,H-=ie;let me=null;if(W){let Ae=E.pos.slice();if(pe){let xe=Ae[0]+.57*pe,de=Ae[1]-.06*pe,Ee=.17*pe;Ae[0]=xe*Vi(Ee)+de*qt(Ee),Ae[1]=de*Vi(Ee)-xe*qt(Ee),Ae[2]-=.31*pe}me={point:Ae,strength:E.closure,upper:$.index===0,roll:E.roll}}A.update(he,N,me,ie,re),E.tension=A.tension;let ae=[-.57*pe,.06*pe,.31*pe];R.rotation.z=.17*pe-.94*ve;let Ve=Y((ve-.68)/.32),Se=1-Ve*Ve*.965;if(R.scale.setScalar(Se),$.step.kind==="extract"){let Ae=new z(-.35,3,1.29).applyEuler(R.rotation).multiplyScalar(Se);_g($.target).sub(Ae).toArray(ae)}R.position.set(...ae),R.visible=ve<.99,e.mid.set(.15-he*.58+ae[0],.04+he*.99+ae[1],.82+ae[2]),P.reshape((Ae,xe)=>{let de=A.point(Ae,xe);if($.depleted){let Ee=$.depleted*qt(ea*Ae);de[0]+=.24*Ee*Vi(xe),de[2]-=Ee*(.38*qt(xe)+.036*qt(xe*9+Ae*13))}if(de[0]-=.9*pe*Ae,N>0&&pe<.7){let Ee=(de[0]+.6)**2+(de[1]-2)**2+(de[2]-1.35)**2,ze=xg(-Ee*10)*N*(1-pe/.7);de[0]-=.11*ze,de[2]-=.076*ze}if(me){let[Ee,ze,Pe]=me.point,st=[de[0]-Ee,de[1]-ze,de[2]-Pe],q=st[0]**2+st[1]**2+st[2]**2,we=xg(-q*9.7)*me.strength;de[0]-=.68*we*st[0],de[1]-=.73*we*st[1],de[2]-=.098*we+.66*we*st[2]}return de});let Ye=[he,N,Ce,pe,...$.shift].map(Ae=>Ae.toFixed(4)).join();if(Ye!==Q&&(T($,$.shift),Q=Ye),pe!==J&&(v(pe),J=pe),V.visible=he>.68&&pe<1,V.visible&&V.reshape((Ae,xe)=>{let[de,Ee,ze]=Pt(mo,pe+Ae*(1-pe)),Pe=qt(ea*Ae)**.48;return[de+.28*Pe*Vi(xe)-.08+.037*qt(17*Ae+4*xe)*Pe,Ee,ze-.22+.21*Pe*qt(xe)]}),ge.forEach((Ae,xe)=>{let de=1-$.progress("clean",void 0,xe);Ae.visible=pe>.7&&de>0,Ae.scale.set(.22*de,.152*de,.052*de)}),L.visible=D.visible=Le>0,B.visible=Le>=.98,Le>0){let Ae=-.65+Le*3.45,xe=1.32-1.13*Y((Le-.82)/.18);L.reshape((de,Ee)=>{let ze=1+qt(ea*de)**.5*(.042*qt(Ee*13+4*de)+.027*qt(Ee*19-6*de)+.057*yg(Vi(Ee),qt(Ee),de)+.027*qt(33*de+4*Ee)),Pe=Math.min(1,RM(de*6))*(1.32-(1.32-xe)*vg(de,10))*ze;return[-.92+.39*(1-de)-Pe*Vi(Ee),-1.07+(Ae+1.07)*de,.82+Pe*qt(Ee)*1.04]}),D.position.set(-.92,Ae,.82),D.rotation.x=1.48,D.scale.set(xe,xe,1),B.position.set(-.92,Ae,.82)}X(ye[1])}return fe}var PM=n=>new z(...n),rt=2*Math.PI,{sin:gi,cos:Ka}=Math;function Ct(n,e,t,i,s=i,r=32,a=16){let o=new sr(t.map(PM)),l=new Xr(o,r,1,a,!1),c=l.attributes.position;for(let u=0;u<=r;u++){let d=u/r,h=o.getPointAt(d),m=(i+(s-i)*d)*(1+.023*gi(17*d)+.012*gi(44*d));for(let x=0;x<=a;x++){let g=u*(a+1)+x;c.setXYZ(g,h.x+m*(c.getX(g)-h.x),h.y+m*(c.getY(g)-h.y),h.z+m*(c.getZ(g)-h.z))}}l.computeVertexNormals();let f=new Et(l,e);return n.add(f),f}function Gi(n,e,t=!1){let i=e.skin("#391422",2.8,1.55,.37,.78,1,6),s=e.skin(t?"#793739":"#833639",2.5,1.6,.46,1,1,6),r=e.skin(t?"#c98379":"#aa5551",1.1,1.6,.76,1.12,1,4),a=e.skin("#a26d76",1.85,1.46,.6,1.17,1,4);We(n,i,[0,0,-6],[12,10,3.25],.13,.9,100);let o=t?1.17:1;Me(n,s,170,64).setShape((c,f)=>{let u=rt*c,d=(1.38+f*2.94+.071*Ka(13*u+f*3)+.075*gi(9*u-5*f)+.032*gi(39*u+8*f))*o;return[Ka(u)*d*1.14+.21*gi(f*7),gi(u)*d,-2.25+4.13*f+.36*Ka(u*3+2*f)-(t?1.42*Math.max(0,gi(u))**3:0)+.14*gi(u*11+13*f)]});for(let c=0;c<10;c++){let f=rt*c/10,u=(3.88+.48*gi(c*19))*o,d=We(n,c%3?r:a,[Ka(f)*u*1.26,gi(f)*u,.33+.82*gi(c*23)],[1.05+.2*gi(c),2.05,1.26],.13,.88,72);d.rotation.z=f+.26*Ka(c*7)}}function Ke(n,e,t,i=20){let s=Me(n,e,6,i),r=new z,a=new z,o=new z,l=new z,c=new z(.46,.79,.39);return(f,u,d=[0,0,0],h=1)=>{if(s.visible=h>.001,!s.visible)return;let m=s.geometry.attributes.position,x=0;for(let g=0;g<=i;g++){let p=h*g/i,_=p*(1-p)*4;for(let y=0;y<3;y++)l.setComponent(y,f[y]*(1-p)+u[y]*p+_*d[y]),o.setComponent(y,u[y]-f[y]+(4-8*p)*d[y]);r.crossVectors(o,c).normalize().multiplyScalar(t),a.crossVectors(o,r).normalize().multiplyScalar(t);for(let y=0;y<=6;y++){let b=Ka(y*rt/6),S=gi(y*rt/6);m.setXYZ(x++,l.x+r.x*b+a.x*S,l.y+r.y*b+a.y*S,l.z+r.z*b+a.z*S)}}m.needsUpdate=!0,s.geometry.computeVertexNormals()}}var{sin:Mt,cos:yn,abs:Tg,exp:zd,sqrt:Mg,PI:Ag}=Math,$a=(n,e)=>Array.from({length:n},(t,i)=>e(i)),Hi=n=>{let e=new At;return n.add(e),e};function $n(n,e,t,i,s,r,a,o){let l=new Et(new Mi(r,a,o),e);return l.position.set(t,i,s),n.add(l),l}function Sg(n,e){for(let{p:t,d:i}of n.contacts){let s=e[0]-t[0],r=e[1]-t[1],a=5.8*s*s+3.1*r*r;if(a>7)continue;let o=zd(-a);e[0]+=i[0]*o,e[1]+=i[1]*o,e[2]+=i[2]*o}return e}function wg(n,e,t){let i=new Ni(new An(1,9,7),e,t),s=new sn;return i.frustumCulled=!1,n.add(i),(r,a,o,l,c,f)=>{s.position.fromArray(a),s.scale.set(o,l,c),s.rotation.z=f,s.updateMatrix(),i.setMatrixAt(r,s.matrix),r===t-1&&(i.instanceMatrix.needsUpdate=!0)}}function Eg(n,e){let t=Hi(n),i=e.steel("#dce4ea"),s=e.steel("#777d88"),r=e.skin("#d99274",1.32,2.16,.13,1.25,1,10),a=e.skin("#d69555",1.3,1.9,.27,.87,1,2),o=e.skin("#a2473c",1.24,2.5,.54,.85,1,6),l=e.skin("#8e272e",1.15,1.73,.34,.6,1,6),c=e.skin("#740f20",1.53,1.07,.18,.62,1,5),f=e.skin("#ded0aa",1.35,1.64,.16,.91,1,2),u=e.skin("#b5796d",1.36,1.34,.54,.97,1,4),d=e.skin("#256e76",2.35,2.25,0,1.45,1,11),h=e.skin("#d9e1d7",1.25,2,.02,1.3,1,2),m=e.skin("#420e1e",2,2,.34,.9,1,6);Me(t,m,2,2).setShape((C,w)=>[18*C-9,14*w-7,-.7]);let x=Hi(t),g=[-1,1].map(C=>{let w=C<0?"L":"R",R=[r,l,a,o,f,l,u].map((X,B)=>Me(x,X,[46,6,11,14,19,8,23][B],77)),P=wg(x,a,118),L=wg(x,c,93);Me(t,d,38,70).setShape((X,B)=>{let V=(B-.5)*9;return[C*(2.92-.091*V*V+4*X+.046*yn(V*4)),V,1.38+.08*Mt(22*X+3*V)+.05*yn(9*V-9*X)+.032*Mt(53*X+3*V)+.096*zd(-84*(X-.025)**2)]});let k=Hi(x);$n(k,i,.11*C,0,.81,.2,3.46,.17);for(let X=-1;X<=1;X++)$n(k,s,.065*C,X*1.27,.69,.24,.54,.54),$n(k,i,.04*C,X*1.27,.98,.34,.53,.063),We(k,s,[.11*C,X*1.27,1.03],[.074,.074,.033],0,1,12);let O=Me(t,r,71,85),Z=Me(t,l,8,85),j=Me(t,o,2,2);return j.setShape((X,B)=>[X*3-1.5,B*7-3.5,.62]),(X,B)=>{let V=X.state,ce=V.wire0>0||["wires","twist","fascia"].includes(X.phase);if(O.visible=Z.visible=j.visible=B,B){let J=(H,le)=>{let fe=(le-.5)*1.98+.5,$=at(Y(fe),C>0?1:0),Ue=X.skin.m.point($,H*5),ye=fe-Y(fe);return Ue[0]-=Math.min(1,Tg(ye)*24)*(Ue[0]-C*H*5),Ue[1]-=ye*3.52,Ue[2]+=.057*Mt(H*13)-.18*H+.009*Mt(le*52+H*19),Ue};O.setShape(J),Z.setShape((H,le)=>Be(J(0,le),-C*.067*H,0,-.18*H));return}let ge=V["rack"+w];k.visible=!ce&&V.saw===1,k.position.x=C*(.31+1.66*ge);let _e=$a(78,J=>{let H=(J/77-.5)*7.4,le=(2.02-H)/4.04,fe=W=>lt((W-le)*9+.35)*lt(le*5.8)*lt((1-le)*5.8),$=fe(V.skin),Ue=fe(V.divide),ye=fe(V.saw),ie=Y((1.6-H)/.8,0,4),re=Math.floor(ie),oe=V["twist"+re]+(V["twist"+Math.min(4,re+1)]-V["twist"+re])*lt(ie-re),he=ce?.27*(1-oe):1.72*ge,N=ye*(.018+he),Ce=N+Ue*(.54+.036*yn(H*4)+.056*H),pe=Ce+Ue*(.27+.046*Mt(H*9)),Le=pe+$*(.24+.05*yn(H*7)+.095*(1-Ue))+.016*$*Mt(9*H+C),ve=V["fascia"+w]||0,U=.11*he,E=lt((V.sac-(H+1.87)/3.76)*12)*.55;return{y:H,e:[Le*(1-.71*ve),pe*(1-ve),Ce*(1-ve),N*(1-ve)],f:$,g:Ue,z:ye,lift:U,sacGap:E,h:ve}});function Q(J,H,le){let{y:fe,e:[$,Ue,ye,ie],f:re,g:oe,z:he,lift:N,sacGap:Ce,h:pe}=_e[le],Le=.015*Mt(29*fe+H*4)+.012*yn(16*H-17*fe),ve=Mt(Ag*H),U,E,W=1.075+.037*Mt(2*fe)+N;switch(J){case 0:U=$*(1-H)**2+H*6.8,E=W-.093*U+.13*Mt(.46*U)+.036*Mt(U*6+fe*1.2)*H+.006*Mt(U*17+5*fe)-.065*zd(-6*H)*re;break;case 1:U=$-.076*H*re,E=W-.093*$+.13*Mt(.46*$)-.06*re-.14*H+Le*.36;break;case 2:U=Ue*H+($-.076*re)*(1-H),E=W-.21-.04*H+Le+.068*ve;break;case 3:U=Ue*(1-H)+ye*H,E=W-.25+Le-.12*H+.17*pe;break;case 4:U=ye*(1-H)+ie*H,E=.711+.035*yn(fe*4)+.024*yn(fe*13+H)+.042*ve+Le*.42+N-.25*pe;break;case 5:U=ie+.018*ve,E=.73+N-.48*H+Le-.25*pe;break;default:U=Ce+H*3.4,E=.28+.12*yn(fe*1.3)-.064*U*U+Le+.064*X.beat+.015*Mt(fe*14+H*11)}let ne=[C*U,fe,E];return J<4||J===6?Sg(X,ne):ne}R.forEach((J,H)=>{J.visible=H===0||H===1||H===2||H<5&&V.divide>0||H>=5&&V.saw>0,J.visible&&J.setShape((le,fe)=>Q(H,le,Math.round(fe*77)))});for(let J=0;J<118;J++){let H=18+J%42,le=_e[H],fe=Q(2,.47+.35*yn(112*J+C),H),$=le.f*(.034+.026*Mt(41*J)**2);P(J,fe,$,$*1.61,$*.72,31*J)}for(let J=0;J<93;J++){let H=18+J%42,le=_e[H],fe=Q(5,.27+.21*Mt(57*J),H),$=le.z*(.012+.018*Mt(69*J)**2);L(J,fe,$,$*.88,$,9*J)}}}),p=Hi(x);$n(p,i,0,-1.93,1.19,5.38,.19,.17);for(let C=0;C<52;C++)$n(p,s,-2.5+C*.099,-1.81,1.19,.053,.067,.08);let _=Il.map((C,w)=>{let R=Ke(x,s,.021),P=Ke(x,i,.026),L=[-1,1].map(()=>Ke(x,i,.025)),D=Me(x,i,8,30),k=Ke(x,i,.025);return O=>{let Z=O["wire"+w],j=O["twist"+w],X=O["twist"+w+"Turn"]||0,B=.79-.29*j,V=[-B,C,.84],ce=[B,C,.84];k([-.91,C,1.12],[-1.26,C+.1,1.38],[0,.13,.08],O.flapL<.17&&O.sac>.8&&O.tubeR>.8?1-Z:0),R(V,ce,[0,.06,-.61],Z),P(V,ce,[0,-.02,.17-.094*j],Z),D.visible=j>.02,D.visible&&D.setShape((ge,_e)=>[.038*yn(25*_e)+.025*yn(Qe*ge),C+.038*Mt(25*_e)+.025*Mt(Qe*ge),.93+_e*.26*j]),L.forEach((ge,_e)=>ge([0,C,.98+.17*j],[(_e?1:-1)*.31*yn(X),C+(_e?1:-1)*.31*Mt(X),1.23],[0,.017,.02],Z))}}),y=Hi(x),b=e.skin("#a13b37",1.5,1.6,.55,.7,1,5),S=Me(y,b,21,69),M=$a(3,C=>{let w=1.09-C*1.09,R=Hi(y);$n(R,i,0,0,0,.061,.31,.076),$n(R,s,.06,0,0,.034,.31,.05);let P=Ke(y,b,.048);return L=>{R.position.set(1.48-.65*L["clip"+C],w,1.19),P([.71,w,1.09],[1.59,w-.046,1.09],[.03,.04,.033],1-L.freeL*.53)}}),T=Me(t,h,27,48),v=e.skin("#563d5e",1,1,.03,1,1,5),A=$a(17,C=>Ke(x,v,.008,6));return C=>{let w=C.state;if(t.visible=C.chest,!C.chest)return;let R=C.skinSeam||C.phase==="dressing";x.visible=!R;for(let P of g)P(C,R);if(T.visible=w.dress>.02,T.visible&&T.setShape((P,L)=>[(P-.5)*1.25,1.79-3.58*L*w.dress,1.14+.033*Mt(7*P)+.013*Mt(15*L+7*P)]),!R){p.visible=w.saw>.8&&C.phase==="spread";for(let P of _)P(w);y.visible=["harvest","mobilize"].includes(C.phase),y.visible&&(S.setShape((P,L)=>{let D=Qe*P,k=lt((w.freeL-L)*9);return Sg(C,[.67+.034*Mt(L*17)+.098*yn(D)-.42*k*(1-L),3.94*L-1.97,1.07+.1*Mt(D)+.091*k])}),M.forEach(P=>P(w))),A.forEach((P,L)=>{let D=2-L*.25,k=L%2?.026:.065;P([-k,D,1.14],[k,D,1.14],[0,0,.003],w.skin<(2.014-D)/4.04?1:0)})}}}function Cg(n,e,t){let i=Hi(n),s=e.steel("#d6d9d8"),r=e.steel("#54adcd"),a=e.steel("#e67d61"),o=e.skin("#bd2530",1,1,.1,.65,1,5),l=e.skin("#5e1a31",1,1,.13,.77,1,5),c=e.skin("#c1f0eb",1,1,.13,.67,1,5),f=e.skin("#f4ebd2",1,1,.07,.72,1,5),u=e.skin("#e7f3f8",1,.5,.09,.36,.23,4),d=new un({color:13168639,transparent:!0,opacity:.74}),h=e.skin("#7f0a1b",.87,.85,.14,.45,1,5),m=Cu(t).map(([M,T,v,A])=>{let C=M==="A",w=M==="R",R=C||w?1:-1,P=C?a:w?s:r,L=Hi(i),D=We(L,P,[0,0,0],[.13,.103,.112],.01,1,16),k=w?.04:C?.083:.098,O=Ke(L,w?f:C?o:l,k,45),Z=Ke(L,u,k+.017,45),j=Ke(L,P,k+.036),X=Me(i,c,6,56),B=Ke(i,c,.016),V=Ke(i,c,.018),ce=$a(11,()=>We(L,w?d:C?a:r,[0,0,0],[.024,.024,.024],0,1,8));return ge=>{let _e=ge.state,Q=ge.pump,J=w?_e.inR:_e["purse"+M],H=_e["in"+M],le=_e["out"+M],fe=ge.phase===(w?"root":C?"arterial":"venous");L.visible=(fe||H>.01)&&le<.98,X.visible=J>.01,V(Be(v,.32,0,.11),Be(v,.63,.23,.13),[0,-.104,.15],ge.phase==="purse"&&!w?1-J:0);let $=_e["purse"+M+"Turn"]||Qe,Ue=.32-.165*H-.115*le;if(X.visible&&X.setShape((he,N)=>{let Ce=$*N,pe=Ue+.014*yn(Qe*he)+.018*Mt(9*Ce);return Be(v,pe*yn(Ce),pe*Mt(Ce),.053+.031*Mt(12*Ce)+.015*Mt(Qe*he))}),B(Be(v,Ue,0,.07),Be(v,R*.53,.24,.19),[0,.11,.044],J&&!w?1-le*.8:0),!L.visible)return;let ye=ke(A,v,H-le),ie=[4.9*R,A[1]+(w?-.73:R*.32),2.07],re=[-.14*R,w?-.42:C?.12:-.23,.51];D.position.fromArray(ye),O(ye,ie,re),Z(ye,ie,re),j(ye,ie,re,.099);let oe=he=>ke(ye,ie,he).map((Ce,pe)=>Ce+4*he*(1-he)*re[pe]);ce.forEach((he,N)=>{if(he.visible=w?Q.air>.01&&N<Math.ceil(Q.air*11):Q.flow>.015,!he.visible)return;let Ce=(N/11+(w?ge.clock:Q.transit)*.54)%1,pe=oe(C?1-Ce:Ce);he.position.fromArray(Be(pe,0,0,k+.005))})}}),x=Hi(i);$n(x,s,1.27,0,0,2.96,.107,.14),$n(x,s,1.34,.16,.036,2.86,.119,.105),$n(x,r,.1,0,.01,.99,.126,.16),We(x,s,[.72,.09,.07],[.15,.16,.127],.02,1,14);let g=[-1,1].map(M=>{let T=Hi(i),v=Hi(T);$n(T,s,0,0,0,.075,1.8,.076);for(let C=0;C<11;C++)$n(T,s,.076*M,.166*(C-5),0,.078,.014,.021);$n(v,M<0?r:a,0,0,.12,.35,.17,.16);for(let C=-2;C<=2;C++)$n(v,s,.046*C,0,.21,.017,.14,.018);let A=Ke(i,f,.078);return C=>{let w=C.handles.find(L=>Math.sign(L.base[0])===M&&Tg(L.base[0])>2.2&&L.delta[0]===0);T.visible=!!w,w&&(T.position.set(w.base[0],0,1.71),v.position.y=w.point[1]);let R=C.state[M<0?"tubeL":"tubeR"],P=C.phase==="drains"||R>.05;A([M*.61,-3.4,1.17],[M*(.67+.44*R),-2.19+R*1.15,1.02],[M*.19,.012,.063],P?1:0)}}),p=Ke(i,o,.077),_=Ke(i,h,.061),y=$a(12,()=>We(i,d,[0,0,0],[.033,.034,.041],.05,1,9)),b=Me(n,h,52,9),S=$a(18,()=>We(n,h,[0,0,0],[.04,.04,.05],.09,1,11));return M=>{let T=M.state,v=M.pump;i.visible=M.overview&&!M.chest,i.visible&&(m.forEach(w=>w(M)),g.forEach(w=>w(M)),x.visible=v.cross>.01||M.phase==="clamp",x.position.set(1.42-1.85*v.cross,1.74,1.18),p([1.74,3.6,1.46],[1.55-.5*T.divideL,-1.08-.87*T.divideL,1.16],[.23,.16,.28],M.cor&&!M.sites[0].ties.length?1:0),_([.96,1.35,1.07],[1.41,.32,.88],[.02,.005,.067],T.atrialCut&&!M.sites[2]?.ties.length?T.atrialCut:0),y.forEach((w,R)=>{w.visible=R<v.air*12,w.position.set(-.49+.23*Mt(R*17+M.clock),1.04+(3*R+M.clock*2.6)%10/18,1.28+.13*yn(13*R))})),b.visible=M.overview&&M.pool>.007,b.visible&&b.setShape((w,R)=>{let P=Qe*w,L=Mg(M.pool)*R*(1+.054*yn(7*P)+.093*Mt(5*P+M.clock*.37));return[.15+1.18*L*yn(P),-1.59+.5*L*Mt(P),1.04+.028*(1-R)+.01*Mt(22*R-M.clock*8)]});let C=M.hand.find(w=>w?.grip?.kind==="cut")?.p||M.wounds.at(-1)?.p||[-.36,2.04,1];S.forEach((w,R)=>{if(w.visible=M.overview&&M.spill>.009&&R<M.spill*82,!w.visible)return;let P=(M.clock*1.21+R*.31)%1,L=Be(C,.094*Mt(R*46),-.72*P*P,.124+.06*Mt(P*Ag));w.position.fromArray(L),w.scale.setScalar(.028+Mg(M.spill)*.06*(1-P))})}}var{cos:Vd,sin:an}=Math;function ru(n,e,t=!1,i=!1){let s=i?[[1.78,3.7,1.02],[1.55,2.05,1.14],[1.44,1.39,1.23],[1.19,.46,1.39],[.81,-.32,1.38],Kl.at(-1)]:Kl;Gi(n,e,!0);let r=Fs(1478),a={value:0},o={value:0},l={value:0},c={value:new Ie},f=new At;n.add(f);let u={value:new z},d={value:new z},h={value:new z},m={value:new z},x={value:0},g=(...B)=>{let V=e.skin(...B);return Object.assign(V.uniforms,{pulse:a,late:o,stability:l,anchor:c,contactA:u,contactB:d,tugA:h,tugB:m,unload:x}),V.vertexShader=kp+V.vertexShader.replace("  if(tissue==1.",Np+"  if(tissue==1."),V},p=g("#a94f54",2.05,1.41,.67,1.09,1,9),_=g("#8b3840",1.47,1.29,.7,1.05,1,6),y=g("#983239",.57,.65,.51,.64,1,5),b=g("#c07767",1.4,.93,.68,.84,1,5),S=g("#623e53",.7,.64,.46,.68,1,5),M=g("#955966",1.1,.72,.78,.84,1,5),T=g("#d19372",1.06,.89,.72,1.09,1,2),v=g("#e5ad88",1.06,.89,.55,.97,1,2),A=g("#f7c7b2",1.28,.57,.69,.89,.18,4);Me(f,p,184,118).setShape((B,V)=>Cr(V,rt*B)),Ct(f,b,[[-.33,1.08,-.35],[-.45,1.91,-.16],[-.34,2.5,-.28],[.16,2.83,-.42],[.78,2.59,-.84],[.91,1.42,-1.47]],.495,.36,76,40);for(let B=0;B<3;B++){let V=-.32+.31*B;Ct(f,b,[[V,2.66,-.38],[V+.02,3.11,-.45],[V+.14*(B-1),3.62,-.54],[V+.24*(B-1),4.5,-1.4]],.153,.098,28,18)}Ct(f,M,[[-.5,.64,.24],[-.19,1.19,.5],[.18,1.64,.36],[.58,2.07,-.18],[1.47,2.3,-.93],[2.74,2.38,-1.78]],.4,.263,54,34),Ct(f,M,[[.49,1.9,-.06],[.27,2.01,-.73],[-1.49,2.05,-.8],[-2.14,2.23,-1.37]],.26,.22,38),Ct(f,S,[[-1.54,-1.14,-1.08],[-1.54,.98,-.54],[-1.4,2.1,-.38],[-1.52,3.6,-.88]],.35,.27,40,28),We(f,_,[-1.66,.86,-.21],[.85,1.13,.87],.065,.87,92).rotation.z=-.27,We(f,_,[.96,1.25,-.48],[.92,.71,.93],.094,.91,85).rotation.z=.16,We(f,_,[-1.13,1.42,.39],[.71,.45,.37],.13,.74,70).rotation.z=-.25,We(f,_,[.89,1.33,.31],[.51,.33,.38],.17,.83,64).rotation.z=.44;let w=(B,V,ce)=>{let ge=Cr(B,V);return ge[2]+=ce,ge},R=(B,V)=>Array.from({length:B},(ce,ge)=>V(ge/(B-1))),P=R(54,B=>{let V=.9-.862*B;return w(V,Li(V),.103-.045*B)});P.unshift([.27,1.48,.12],[.05,1.39,.56]),Ct(f,y,P,.085,.026,132,19);let L=B=>Li(B)-.145+.024*an(B*17);Ct(f,S,R(58,B=>{let V=.09+B*.79;return w(V,L(V),.044)}),.022,.074,97,14);for(let B=0;B<14;B++){let H=function($,Ue){let ye=(r()-.5)*.38;return R(26,ie=>{let re=$+(1-$)*ie,oe=ge*(1-re*_e)-.024*an(re*5+B)*re-.01*an(11*re+B),he=le(oe+Ue*ie+.008*an(8*ie)),N=(V?Li(ge):L(ge))+ce*(.24+ge*Q)*re+.056*an(10*re+B)*re+ye*ie+.025*an(6*ie)*ie;return w(he,N,.052-.034*re)})},V=B%2===0,ce=V?1:-1,ge=.815-.05*B+.026*(r()-.5),_e=.15+r()*.26,Q=.57+.41*r(),J=($,Ue=0)=>{let ye=ge*(1-$*_e)-.024*an($*5+B)*$-.01*an(11*$+B),ie=(V?Li(ge):L(ge))+ce*(.24+ge*Q)*$+.056*an(10*$+B)*$+Ue;return w(ye,ie,.051-.038*$)},le=$=>Math.max(.03,Math.min(.875,$)),fe=V?y:S;Ct(f,fe,R(29,$=>J($)),.042,.004,39,10);for(let $=1;$<4;$++)Ct(f,fe,H(.17*$,($%2?1:-1)*(.05+r()*.09)),.018,.002,22,7)}for(let B of[-1,1])Ct(f,B<0?y:S,R(29,V=>w(.838+.027*an(4*V),B*V*1.9,.056)),.079,.041,56,14),B<0&&Ct(f,y,R(27,V=>w(.832-V*.583,-1.25+.51*V,.048)),.052,.014,48,10);let D=new sn;for(let B of[T,v]){let V=new Ni(new An(1,11,8),B,490);V.frustumCulled=!1;for(let ce=0;ce<V.count;ce++){let ge=ce<184,_e=r()<.5?-1:1,Q=ge?.817+r()*.093:.14+.712*r()**.64,J=ge?(r()-.5)*2.86:Li(Q)+_e*(.056+.165*r()**2),H=ge?.04+.065*r():(.015+.053*r())*(.49+Q),le=w(Q,J,.012+r()*.016);D.position.set(...le),D.rotation.set(.18*r(),J,r()*3),D.scale.set(H*1.82,H*1.21,H*.31),D.updateMatrix(),V.setMatrixAt(ce,D.matrix)}f.add(V)}Me(f,A,26,87).setShape((B,V)=>{let ce=.19+.64*V;return w(ce,Li(ce)+.45*(B-.54),.062+.13*an(B*Math.PI)**2+.012*an(31*B+76*V))});for(let B of[-1,1])Me(f,v,34,125).setShape((V,ce)=>{let ge=.104+.745*ce,_e=Li(ge)+B*(.039+V*(.182+.045*an(ge*28)+.046*Vd(ge*36)));return w(ge,_e,.029+.018*an(65*ce+4*V)+.017*Vd(29*V+146*ce)-.094*V**5-.013*(V-.49)**2)});for(let B of[-1,1])Me(f,A,33,105).setShape((V,ce)=>{let ge=.19+.654*ce,_e=Li(ge)+B*(.073+V*(.56+.061*an(ge*28)));return w(ge,_e,.024+.086*(1-V)**2+.009*an(ce*71+4*V))});for(let B of[-1,1])Me(n,e.skin("#b68890",1.34,1.82,.88,1.2,1,4),46,100).setShape((ce,ge)=>{let _e=(ge-.5)*8;return[B*(2.89+.18*_e+.28*an(ge*5)+.069*an(29*ge)+1.49*ce),_e,-.57+ce*2.35+.07*Vd(15*ce+5*ge)+.029*an(51*ce+21*ge)]});let k=g("#e4b36d",.44,.56,.44,.7,1,5);for(let B=0;B<6&&!t;B++){let V=Ii(.583+B*.012);V[2]+=.051,We(f,k,V,[.076+.026*an(B*.75),.085,.048],.22,.88,19)}let O=Ct(f,g("#ce6763",.82,.95,.46,.81,1,5),s,i?.085:.127,i?.065:.106,86),Z=g("#80ccd3",.4,.57,.11,.8,1,5),j=Array.from({length:12},(B,V)=>{let ce=V*Math.PI/6-.45;return{s:Ke(f,Z,.012),a:ce,knot:We(f,Z,Zs(ce,1.21),[.029,.024,.038],.085,1,14)}}),X=Array.from({length:11},()=>We(n,e.steel("#ffddac"),[0,0,0],[.029,.034,.029],0,1,10));return B=>{let V=B.progress("graft");if(O.visible=!!V||B.step.kind==="graft",O.visible){let ce=O.geometry.index.count/3;O.geometry.setDrawRange(0,Math.ceil(ce*(.35+.65*V))*3)}j.forEach(({s:ce,a:ge,knot:_e},Q)=>{let J=Y(B.progress("pass"+Math.floor(Q/3))*3-Q%3),H=Zs(ge,.59),le=Zs(ge,1.27-.22*B.progress("bind"));H[2]+=.045,le[2]+=.062,ce(H,le,[0,0,.123-.076*B.progress("bind")],J),_e.visible=J>.9,_e.position.fromArray(le)}),X.forEach((ce,ge)=>{if(ce.visible=!!B.tracers&&B.graft>.12,!ce.visible)return;let _e=Pt(s,(ge/11+B.transport*.54)%1);_e[2]+=.132,ce.position.fromArray(B.pose(_e))}),x.value=B.drain||0,B.contacts&&(u.value.fromArray(B.contacts[0].p),d.value.fromArray(B.contacts[1].p),h.value.fromArray(B.contacts[0].d),m.value.fromArray(B.contacts[1].d)),a.value=B.beat,o.value=B.late,c.value.fromArray(B.anchor),l.value=B.stable}}var{sin:ja,cos:Qa}=Math;function wi(n,e,t,i){let s=Me(n,e,8,t),r=new z,a=new z,o=new z,l=new z;return c=>{if(s.visible=!!c,!c)return;let f=s.geometry.attributes.position;r.set(0,0,1);for(let u=0;u<=t;u++){o.fromArray(c[Math.min(u+1,t)]).sub(l.fromArray(c[Math.max(0,u-1)])).normalize(),Math.abs(o.dot(r))>.997&&r.set(0,1,0),a.crossVectors(o,r).normalize(),r.crossVectors(a,o).normalize();let d=i(u/t);for(let h=0;h<=8;h++)l.fromArray(c[u]).addScaledVector(r,d*Qa(rt*h/8)).addScaledVector(a,d*ja(rt*h/8)),f.setXYZ(u*9+h,l.x,l.y,l.z)}f.needsUpdate=!0,s.geometry.computeVertexNormals()}}function Rg(n,e,t){let i=new Qi(28),s=wi(n,e.steel("#f1e5de",1),30,x=>.014*(.075+.925*lt(x*4))),r=wi(n,t,i.n,()=>.0095),a=Ke(n,t,.009,28),o=wi(n,t,64,()=>.012),l=wi(n,t,24,()=>.011),c=wi(n,t,18,()=>.009),f=new Qi(24),u=new Qi(18),d=-1,h=-1;function m(){o(null),l(null),c(null)}return(x,g,p,_,y,b)=>{let S=g[1];if(!x.sewing||S.name!=="needle"){m(),s(null),r(null),a([0,0,0],[0,0,0],[],0),d=-1;return}let M=x.stitchIndex,T=x.fraction,v=On[M],A=cm(T),C=p(v,.855),w=qs(v,1.39,x);w[2]+=.079;let R=x.target,P=y||d!==M||h!==x.stitchStage;if(d=M,h=x.stitchStage,x.stitchStage){s(null);let H=x.stitchStage===2,le=H?1:T,fe=H?lt(T):0,$=ke(C,w,.44);$[2]=Math.max(C[2],w[2])+.048;let Ue=Ss(M),ye=g[0],re=x.traction||b||x.assisted?ye.pos:x.supportPoint,oe=x.held||b?S.pos:R,he=ke(Ue,$,fe);he[0]+=.16*(re[0]-x.supportPoint[0])*(1-fe),he[1]+=.16*(re[1]-x.supportPoint[1])*(1-fe);let N=Array.from({length:65},(ve,U)=>{let E=U/64,W=le*E,ne=W*rt,me=.275*(1-fe)+.038,ae=.058*Math.sin(2*ne)+.087*(E-.5);return[he[0]+me*Math.cos(ne),he[1]+me*.89*Math.sin(ne),he[2]+ae*(1-.68*fe)+.067*Math.sin(ne+S.roll)*(1-fe)]});o(le>.004?N:null);let Ce=N[0],pe=N.at(-1),Le=1-fe;l(f.solve($,re,.018+.12*Le,_,P)),c(u.solve(w,Ce,.01+.081*Le,_,P)),r(i.solve(pe,oe,.009+.18*Le,_,P)),a(C,$,[-.012,.012,.06*(1-fe)+.018]);return}m();let L=x.held&&ut(S.goal,R)<.48,D=T>.015&&!x.held&&!b,k=L||D?R:S.pos,O=v+.58*S.roll+.12,Z=1.06-1.86*lt(T*2)+1.23*A,j=.254,X=Array.from({length:31},(H,le)=>{let fe=2.59*le/30,$=j*(ja(Z)-ja(Z+fe)),Ue=.093*ja(fe)*Qa(S.roll);return[k[0]+$*Qa(O)-Ue*ja(O),k[1]+$*ja(O)+Ue*Qa(O),k[2]+j*(Qa(Z)-Qa(Z+fe))]});s(X);let B=X.at(-1),V=X[21],ce=p(v-.37,.81);ce[2]+=.025;let ge=lt((T-.17)/.35),_e=ke(ce,C,ge),Q=B,J=ke(_e,w,lt((T-.51)/.11));if(a(C,w,[0,0,-.185],lt((T-.13)/.42)),_||P){let H=i.solve(J,Q,.61*(1-A)+.006,_,P);r(H)}if(!D)return{handle:V,roll:S.roll+Z*.67}}}var{sin:Dt,cos:jn,PI:dr,exp:Gd,sqrt:IM}=Math;function Pg(n,e,t){let i=e.skin(t.cor?"#ac5f55":"#a25252",1.68,2.76,.36,.74,1,6),s=e.skin(t.cor?"#d1987d":"#d77a69",1.63,1.33,.51,.88,1,6),r=e.skin("#883336",1.06,1.65,.45,.86,1,5),a=e.steel("#afbebc"),o=e.skin("#efe1cb",1,1,.11,.72,1,5),l=e.skin("#7ba4b1",1,1,.19,.57,1,7),c=e.skin("#85263a",.7,1.1,.37,.93,1,6),f=[];for(let m of[-1,1]){let x=m<0?"flapL":"flapR",g=Me(n,i,44,91),p=Me(n,s,13,91),_=Array.from({length:9},(S,M)=>Ke(n,M%3?c:r,M%3?.009:.015,19)),y=new At;n.add(y),Ct(y,a,[[.057,0,.025],[0,0,.09],[.25,0,.12],[1.88,.17,.4]],.056,.046),Ct(y,a,[[.06,-.16,0],[0,-.12,.06],[0,.14,.06],[.06,.18,0]],.035,.037),y.rotation.z=m<0?dr:0;let b=Ke(n,o,.024,22);f.push(S=>{let M=S.state[x],v=S.hand.find(w=>w?.grip?.id===x)?.09:.015,A=(w,R)=>{let P=(R-.5)*7.75,L=Gd(-.54*P*P),D=.48+1.67*M+.084*jn(P*2.3+m)+.047*Dt(P*4.6+m)-.27*P*P*.23+.13*m*Dt(P*.73);return[m*(D+w*3.13+.09*Dt(4*P+7*w+m)*w),P,1.4+.1*M+v*L+.13*Dt(w*9+P*1.76)*w-.22*Dt(dr*w)+.016*Dt(43*w+6*P+m)+.012*jn(18*P+4*w)+.025*S.beat]};g.setShape(A),p.setShape((w,R)=>{let P=A(.034*w,R);return Be(P,-m*.082*Dt(w*dr),0,.049*Dt(w*dr)-.25*(1-w)**4)});for(let w=0;w<_.length;w++){let R=.075+.095*w+.032*Dt(16*w+m);_[w](A(.06+.04*jn(2*w),R),A(.34+.09*jn(w),R+.054*Dt(w*23+m)),[0,.076*Dt(22*w+m),.01])}let C=A(.014,.51);y.position.fromArray(C),y.visible=S.phase==="expose"||S.phase==="close"||M<.76,b(C,[m*3.4,.91,1.81],[0,-.063,.09],M)})}let u=new At;n.add(u);let d=f.length,h=Ke(n,l,.031,17);if(n=u,t.cor){let m=[-1,1].map(()=>Me(n,s,19,72)),x=Ke(n,c,.024,34),g=Me(n,i,40,52),p=Me(n,r,52,13),_=Ke(n,o,.041,21),y=[0,1].map(()=>({tape:Ke(n,l,.044,26),stem:Ke(n,a,.032,26),tab:We(n,l,[0,0,0],[.13,.062,.08],.035,1,12)}));f.push(b=>{let S=b.state,M=b.spec.angle+b.m.workingAngle,T=(w,R,P)=>[w*jn(M)-R*Dt(M),R*jn(M)+w*Dt(M),P],v=S.slit<.99&&b.phase!=="seam"&&!b.testing&&S.seat<.8;m.forEach((w,R)=>{w.visible=v,v&&w.setShape((P,L)=>{let D=(L-.5)*2.59,k=lt(Y((S.slit-L+.028)*12))*IM(Math.max(0,1-(D/1.26)**2)),O=(R?1:-1)*(.79*k+(.94-.79*k)*P);return T(O,D,.99-.196*O*O-.087*D*D+.039*b.beat+.016*jn(19*D+8*O)+.018*Dt(17*O-6*D))})}),x(T(0,-.91+S.slit*1.82,1.02),T(0,.91,1.02),[.015,0,.045],v?1:0);let A=[1.14-.91*S.bridge-.23*S.seat+S.skew*(1-S.seat),1.42-.24*S.bridge-1.18*S.seat,1.24+.09*Dt(dr*S.seat)],C=S.seat<.84&&b.phase!=="expose";if(g.visible=p.visible=C,C){let w=function(R,P,L=.25){let D=ke(A,[1.21,3.05,.93],P),k=R*Qe,O=(L+.018*Dt(17*P))*(1+.17*Gd(-14*P));return Be(D,.35*Dt(dr*P)+O*jn(k),.5*O*Dt(k),O*Dt(k)+.016*Dt(5*k+13*P))};g.setShape(w),p.setShape((R,P)=>w(R,0,.24*P))}_(Be(A,-.25,.06,.14),Be(A,.22,.02,.15),[.018,-.09,.156],C?1:0),y.forEach(({tab:w,tape:R,stem:P},L)=>{let D=L?S.proximal:S.distal,k=L?[.46+.78*D,1.36+.19*D,1.21]:[-1.21-.63*D,-1.07-.35*D,1.03],O=S.seat>.81&&b.phase!=="close";w.visible=O,w.position.fromArray(k),R(L?[.31,1.13,1.11]:[-.76,-1.29,.69],k,[.04,.13+.16*D,.2],O?1:0),P(k,Be(k,L?1:-1,.5,.24),[0,0,.074],O?1:0)})})}else{let m=[-1,1].map(()=>Ke(n,o,.019,35)),x=[-1,1].map(()=>Ke(n,o,.014,22)),g=Me(n,l,104,13),p=Me(n,new un({color:9420504,side:hn,transparent:!0,opacity:.14,depthWrite:!1}),72,19),_=Ke(n,e.skin("#d1eefa",1,.5,.15,.58,.44,5),.057,28);f.push(y=>{let b=y.state,S=y.sites[0].m,M=y.sites[1].m,T=[-.76+.76*b.anchor+b.skew*.22,.05-.52*b.anchor,1.02+.013*Dt(3*y.clock)];m.forEach((A,C)=>{A([-.78+.064*C,-.24,-.48],Be(T,(C?1:-1)*.045),[(C?1:-1)*.19*(1-.84*b.anchor),.14,.07],y.phase==="anchor"||y.phase==="leaf"&&!y.sites[0].ties.length?1:0);let w=C?1:-1,R=b[C?"cordR":"cordL"],P=S.point(at(C?.76:.24,0));x[C](P,[w*(.27+.9*R),-.62-.24*R,1.12+.13*R],[0,.13*(1-R),.19*(1-R)],y.phase==="adjust"?1:0)}),g.visible=!!y.bandVisible,g.visible&&g.setShape((A,C)=>Be(M.point(at(A,1)),0,.087*jn(Qe*C),.059*Dt(Qe*C))),p.visible=b.fill>.02&&y.phase!=="close",p.material.opacity=(.07+.18*b.fill)*(y.phase==="clear"?y.pool:.94),p.visible&&p.setShape((A,C)=>{let w=Math.sqrt(C*b.fill),R=A*Qe;return[w*1.75*jn(R),w*1.12*Dt(R),.78+.21*b.fill+.027*jn(18*w-7*y.clock)+.021*Dt(6*R+4*y.clock)*w]});let v=y.hand.find(A=>A?.grip?.id==="fill");_(v?.p||T,[.04,.13,.62],[.057,0,.05],v?1:0)})}return m=>{u.visible=!m.overview&&!m.closing;let x=m.state.atrium;h([.89,1.07,.85],[.95+.86*x,1.11+.48*x,1.1],[.07,-.056,.25],m.phase==="access"?1:0);for(let g=0;g<(u.visible?f.length:d);g++)f[g](m)}}function Ig(n,e){let t=e.skin("#4e0c1b",.98,.9,.4,.63,1,6),i=e.skin("#a64849",1.71,1.63,.57,.84,1,6),s=e.skin("#c4746b",1.11,1.51,.7,.8,1,4),r=e.skin("#521e38",.51,.71,.06,.62,1,6);Me(n,t,101,32).setShape((l,c)=>[7*l-3.5,6*c-3,.13+.13*Dt(4*l)*jn(5*c)]);let o=[0,1].map(l=>{let c=Me(n,i,112,40),f=Me(n,s,92,11),u=Array.from({length:9},(d,h)=>Ke(n,r,.009+h%3*.004,24));return d=>{function h(m,x){let g=(m-.5)*2.17+.5,p=Y(g),_=g-p,y=d.point(at(p,l),x*3.1),b=Gd(-Math.abs(_)*23);return[y[0]+_*2.89,y[1]*b+(1-b)*(l?1:-1)*(x*3.1-.03),y[2]+.13*Dt(4*dr*x)+.051*Dt(m*23+x*5)+.018*jn(x*57+29*m)-x*.18]}c.setShape(h),f.setShape((m,x)=>Be(h(.5+(m-.5)/2.17,x*.041),0,0,.014+.07*Dt(dr*x)-.12*(1-x)**5)),u.forEach((m,x)=>{let g=.19+x*.075;m(h(g,.09),h(g+.087*jn(9*x),.51),[.067*Dt(x*17),.12,.038])})}});return l=>o.forEach(c=>c(l))}var{sin:dt,cos:on,PI:Wi,exp:LM,abs:DM}=Math,bn=(n,e,t=4,i=1)=>n.skin(e,i,i*.81,.62,.87,1,t),Lg=(n,e=40)=>Array.from({length:e+1},(t,i)=>n(i/e));function Dg(n,e,t){Gi(n,e,!0);let i=Fs(1719),{width:s,length:r,angle:a}=t,o=bn(e,"#b85753",6,1.45),l=bn(e,"#d99581"),c=bn(e,"#59141e",8,.7),f=bn(e,t.vein?"#955265":"#cf796c",4,.91),u=bn(e,"#e6a48e",5,.71),d=bn(e,"#98403c",9,2.3),h=bn(e,"#e4ab84",2,.82),m=bn(e,"#6c3440",6,.61),x=bn(e,"#9f2332",5,.46),g=new At;n.add(g),g.rotation.z=a,Me(g,d,138,106).setShape((L,D)=>{let k=10*(L-.5),O=9*(D-.5),Z=-.33+.13*on(2*O+k)+.11*dt(4*k+3*O)+.047*on(15*O-3*k)+.029*dt(33*k+7*O);return[k,O,Z-.14*LM(-k*k)]});for(let L of[-1,1]){for(let k=0;k<81;k++){let O=L*(s+.46+i()*1.41),Z=(i()-.5)*6,j=.16+i()*.25,X=We(g,h,[O,Z,-.196+.115*i()],[j,.78*j+.15*i(),j*.76],.107,.85,23);X.rotation.z=i()}let D=k=>[L*(s+.69+.27*dt(k*5+L)),(k-.5)*6,.229+.039*dt(19*k)];Ct(g,L===1?m:x,Lg(D),.076,.041);for(let k=0;k<9;k++){let O=D(.09+k*.1);Ct(g,k%2?x:m,Lg(Z=>Be(O,L*Z*1.48,.52*Z+.067*dt(8*Z),.024*dt(Z*11)),12),.026,.002,19,7)}}t.branch&&Ct(g,o,[[s*.33,.87,.28],[s+.35,1.24,.28],[1.83,1.56,.29],[2.16,2.69,.14]],.226,.089);let _=e.steel("#b9c1bb"),y=e.steel("#537999"),b=new At;g.add(b);for(let L of[-1,1]){let D=L*(s+1.08);Ct(b,_,[[D,-1.34,.38],[D-.037*L,0,.44],[D,1.37,.38]],.068,.072),Ct(b,y,[[D,1.37,.38],[D*.91,1.67,.42],[D*.46,1.94,.51],[0,1.99,.55]],.091,.087);for(let k=0;k<7;k++)We(b,_,[D,-1.24+.39*k,.41],[.096,.085,.091],.023,1,13)}let S=Me(n,c,120,13),M=Me(n,o,120,22),T=Me(n,f,120,22),v=Me(n,l,120,8),A=Me(n,u,120,8),C=Me(n,f,76,30),w=e.skin("#61141c",.67,.67,.02,.29,1,5),R=Me(n,w,120,14),P=Me(n,bn(e,t.vein?"#aa6b7e":"#c56d64",6,.75),72,36);return L=>{let D=L.m;if(L.operation){b.visible=L.phase!=="expose"&&L.phase!=="close",g.rotation.z=a+D.workingAngle;let X=(1-L.state.foot)*1.85;b.position.set(-.41*X,X,.15*X);for(let B of[A,P,C,T])B.visible=L.state.seat>=.84;v.visible=L.state.slit>.05}let k=(X,B)=>D.point(at(X,B)),O=(X,B,V)=>[X*on(a)-B*dt(a),X*dt(a)+B*on(a),V],Z=D.late*t.motion;g.position.set(.029*Z,.042*Z,.079*Z),S.setShape((X,B)=>{let V=ke(k(X,0),k(X,1),B);return V[2]-=.051+.126*dt(B*Wi)-.093*D.at(at(X)).seal,V}),M.setShape((X,B)=>{let V=Qe*X,ce=k(X,1),ge=(s+.69)*on(V),_e=4.21*dt(V),Q=O(ge,_e,-.18+.61*dt(V)**2+.07*Z),J=ke(ce,Q,B);return J[2]+=.146*dt(Wi*B)+B*(.042*dt(12*V+B*9)+.036*on(43*V+3*B)),J}),v.setShape((X,B)=>{let V=D.point(at(X,1),.095*B);return V[2]+=.009+.056*dt(B*Wi)+.01*on(89*X),V}),T.setShape((X,B)=>{let V=k(X,0),ce=X*Qe,ge=O(.17*on(ce)-.074,.38*dt(ce)+.13,-.87),_e=ke(V,ge,B);return _e[2]+=.043*dt(B*Wi)+.007*dt(9*ce+B*6),_e}),A.setShape((X,B)=>{let V=D.point(at(X,0),.088*B);return V[2]+=.014+.046*dt(B*Wi)+.014*on(21*Qe*X),V}),R.setShape((X,B)=>{let V=Qe*X,ce=k(X,0),ge=L.clock;return[ce[0]*B,ce[1]*B,.467+.034*D.beat+.006*dt(9*ce[1]*B+3*ce[0]*B-3*ge)+.003*on(17*ce[0]*B+3*ge+2*dt(ce[1]*B*8))+.009*B*dt(V*5+4*ge)]});function j(X,B,V){let ce=k(.074+.352*X,0),ge=(X-.5)*Wi,_e=-.55*dt(ge)+(L.operation?.34:-1.99)*B+.173*dt(Wi*B),Q=r*.73+3.46*B-.54*DM(dt(ge))*(1-B),J=O(_e,Q,.81+.144*Z+.24*B+(V?-.37:.43)*on(ge)),H=Y(B*2.72),le=ke(ce,J,H*(2-H));return le[2]+=.018*dt(17*X+B*3)+.027*on(6*X+21*B),le}C.setShape((X,B)=>j(X,B,!1)),P.setShape((X,B)=>j(X,B,!0))}}function Fg(n,e,t){Gi(n,e);let i=bn(e,"#ab554e",6,1.89),s=bn(e,"#da9d87",4,1.4),r=bn(e,"#efbb9e",5,.89),a=bn(e,"#edcfb1",5,.372),o=bn(e,"#922e35",6,.81),l=bn(e,"#c97769",4,1.32),c=bn(e,"#521520",8,1.73);We(n,c,[0,0,-2.08],[2.5,2.17,1.03],.16,.96,50);for(let h of[-1,1]){let m=h*.81,x=We(n,o,[m,-.29,-1.07],[.39,.48,.7],.12,.88,43);x.rotation.y=h*.32;for(let g=0;g<6;g++)Ct(n,o,[[m,-.32,-.81],[m+.089*g,-.56,-1.24],[m+h*.53,-1.05,-1.98]],.065,.14,17,9)}Me(n,i,154,46).setShape((h,m)=>{let x=Qe*h,g=.974+1.46*m;return[1.89*on(x)*g,1.32*dt(x)*g-.094,.52+1.03*m*m+.168*dt(Wi*m)+m*(.113*dt(x*12+m*9)+.075*on(23*x-m*6)+.056*dt(43*x))]}),Me(n,l,132,15).setShape((h,m)=>{let x=Qe*h,g=.988+.23*m;return[1.89*on(x)*g,1.32*dt(x)*g-.091,.53+.113*dt(Wi*m)+.032*dt(14*x+3*m)+.031*on(26*x+3*m)]});let u=[];for(let h of[-1,1]){let m=t.shape==="cleft"&&h===-1;for(let x of m?[-1,1]:[0]){let g=x===1?t.center:-1.89,p=x===-1?t.center:1.89,_=Me(n,s,x?59:118,32),y=Me(n,r,x?54:108,6),b=Array.from({length:11},()=>Ke(n,l,.005,17)),S=Me(n,s,x?54:108,6),M=Array.from({length:x?9:18},(T,v)=>({stem:Ke(n,a,.011,13),fork:Ke(n,a,.007,8)}));u.push(T=>{let v=(A,C)=>T.leaf(g+A*(p-g),C,h,x);_.setShape((A,C)=>{let w=v(A,C);return w[2]+=.013*dt(59*A+C*7+dt(13*A))+.014*on(29*A+5*C)*dt(Wi*C),w}),S.setShape((A,C)=>Be(v(A,1),0,h*(.004+.035*C),-.082*C)),y.setShape((A,C)=>Be(v(A,.96+.04*C),0,0,.009+.011*dt(Wi*C))),b.forEach((A,C)=>{let w=.074+.084*C,R=v(w,.41+.12*dt(32*C)),P=v(w+.016*dt(C*17),.975),L=v(w+.012*dt(C*17),.7);A(R,P,L.map((D,k)=>D-(R[k]+P[k])*.5+(k===2?.022:0)))}),M.forEach(({stem:A,fork:C},w)=>{let R=(w+.55)/M.length,P=v(R,1),L=[(P[0]<0?-.79:.79)+.083*on(w*17),-.26+.13*h,-.57],D=ke(L,P,.59);A(L,P,[.083*on(w*31),.126*h,.09*T.open]),C(D,v(Y(R+.04),.974),[0,.04*h,.02])})})}}let d=t.shape==="band"&&Me(n,bn(e,"#83b5b6",7,.78),100,12);return h=>{u.forEach(m=>m(h.m)),d&&d.setShape((m,x)=>Be(h.m.point(at(m,1)),0,.083*on(Qe*x),.059*dt(Qe*x)))}}var{PI:ou,sin:Rt,cos:kn,abs:Hd,atan2:eo,exp:Ug,sqrt:au}=Math,Wd=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),Wn=(n,e=.04)=>Be(n,0,0,e);function FM(n,e,t){let i=e.skin(t.id==="coronary"?"#283751":"#d3e3de",.35,.45,.16,.64,1,5),s=e.skin(t.id==="coronary"?"#425773":"#b2cdc8",.37,.34,.2,.69,1,5),r=e.steel("#f3eee5"),a=wi(n,r,36,S=>.017*(.045+.955*lt(S*4.3))),o=wi(n,i,28,()=>.0095),l=wi(n,i,68,()=>.011),c=wi(n,i,20,()=>.011),f=wi(n,i,16,()=>.011),u=Ke(n,i,.011,19),d=new Qi(16),h=new Qi(28),m=new Qi(20),x=Ke(n,i,.012,29),g=wi(n,s,36,()=>.014),p=[];function _(){return{connector:Ke(n,i,.011,28),thread:Ke(n,i,.012,18),loop:Ke(n,s,.01,16),pair:[0,1].map(()=>Ke(n,i,.009,17)),knot:We(n,s,[0,0,0],[.048,.032,.026],.19,.75,14),tips:[0,1].map(()=>Ke(n,i,.01,9))}}let y,b;return(S,M,T)=>{let v=S.driver??1,A=1-v,C=S.working,w=M[v],R=S.operation?(S.chest?[S.skin]:S.sites).filter(J=>S.closing===(J.m.spec.shape==="incision")).flatMap(J=>[...J.ties,...J.m===S.m?S.pending:[]].map(H=>({t:H,g:J.m}))):S.ties.map(J=>({t:J,g:S.m})),P=y!==C||b!==S.stage;for(y=C,b=S.stage;p.length<R.length;)p.push(_());p.forEach((J,H)=>{let{t:le,g:fe}=R[H]||{};if(J.knot.visible=!!le&&!le.running,!le){for(let oe of[J.thread,J.loop,J.connector,...J.pair,...J.tips])oe(null,null,[],0);return}let $=Wn(fe.point(le.a)),Ue=Wn(fe.point(le.b)),ye=Wn(ke($,Ue,.52),.079-.055*le.load),ie=Pi($,Ue);J.thread($,ye,[.01,-.017,.041-.036*le.load]),J.loop(ye,Ue,[-.01,.022,.035-.029*le.load]),J.knot.position.fromArray(ye),J.knot.rotation.z=eo(ie[1],ie[0]),J.tips.forEach((oe,he)=>oe(ye,Be(ye,(he?1:-1)*.085,.067*kn(4*H+he),.045),[0,.012,.029],le.running?0:1));let re=R[H-1];if(S.operation&&re&&le.chain===re.t.chain&&re.g===fe){let oe=Wn(fe.point(re.t.b)),he=le.pending?.105:.03,N=fe.loop?Wn(fe.point(at(fe.norm(re.t.b.u+.5*fe.diff(le.a.u,re.t.b.u)),le.a.l))):ke($,oe,.5);J.connector(oe,$,Be(Pi(N,ke(oe,$,.5)),0,0,he))}else J.connector(null,null,[],0);J.pair.forEach((oe,he)=>{let N=he?Ue:$;if(fe.spec.shape==="chord")oe(N,[(N[0]<0?-.76:.76)+he*.037,-.19,-.51],[0,-.054,.16*(1-le.load)]);else if(!S.operation&&t.id==="coronary"&&he===0&&H){let Ce=S.ties[H-1],pe=fe.diff(le.u,Ce.u);Hd(pe)<.29?oe(Wn(fe.point(Ce.b)),$,[0,0,.185*Hd(pe)+.065]):oe(null,null,[],0)}else oe(null,null,[],0)})});let L=S.m,D=S.pending?.at(-1),k=C&&Wn(L.point(C.a),.033),O=C?.b&&Wn(L.point(C.b),.025);if(D&&k?x(Wn(L.point(D.b)),k,[0,.052,.16-.11*C.take]):x(null,null,[],0),C?.throws?.length){let J=Wn(ke(k,O,.5),.059);g(Wd(36,H=>Be(J,.05*kn(2*Qe*H),.041*Rt(2*Qe*H),.045*H)))}else g(null);let Z=S.stage===3||S.stage===4,j=(w.name==="needle"||S.operation&&!!C)&&!Z&&S.stage!==5&&(!S.operation||S.inSeam),X=C?.pass||0,B,V;if(j){let J=w.pos.slice(),H=.81,le=.38+w.roll;if(C&&S.stage===1){let $=O||L.point({...C.a,l:1-C.a.l});le=eo($[1]-k[1],$[0]-k[0])+.2*w.roll,J=ke(k,$,X),J[2]+=-.164*Rt(ou*X)+C.depth*.27+.05,H=1.09-2.02*X}if(S.stage===2){if(J=C.end,le=eo(J[1]-O[1],J[0]-O[0])+.25*w.roll,S.operation){let $=eo(O[1]-k[1],O[0]-k[0])+.2*C.twist;le=$+eo(Rt(le-$),kn(le-$))*lt(C.take*1.4)}H=-.94+1.67*C.take}let fe=Wd(36,$=>{let Ue=2.74*$,ye=.235,ie=ye*(Rt(H)-Rt(H+Ue)),re=.09*Rt(Ue)*Rt(w.roll+.41);return Be(J,ie*kn(le)-re*Rt(le),ie*Rt(le)+re*kn(le),ye*(kn(H)-kn(H+Ue)))});a(fe),B={side:v,handle:fe[S.operation&&S.stage===2?Math.round(6+18*C.take):24],roll:w.roll+H*.47},S.operation&&S.hand[A]?.kind==="receive"&&(B.receive=fe[6]),V=fe.at(-1)}else a(null);if(!C)return u(null,null,[],0),f(null),c(null),l(null),o(V?h.solve(D?Wn(L.point(D.b)):Be(V,v?-.98:.98,.19,-.16),V,D?.18:.38,T,P):null),B;let ce=S.stage===4?Y(S.force*1.6):0,ge=O||k,_e=S.pivot,Q=Z?_e:S.leftTail;if(f(d.solve(k,Q,.014+.086*(1-ce),T,P)),u(k,ge,[0,0,-.128],O?1:0),Z){let J=C.angle,H=.2*(1-ce)+.029,le=Wn(ke(k,O,.5),.085),fe=ke(_e,le,ce),$=Wd(68,Ue=>{let ye=(Ue-1)*J+eo(C.end[1]-_e[1],C.end[0]-_e[0]);return Be(fe,kn(ye)*H,Rt(ye)*H,(.15-.25*Ue)*(1-.8*ce)+.028*Rt(ye))});Hd(J)>.075?l($):l(null),c(m.solve(ge,$[0],.012+.118*(1-ce),T,P)),o(h.solve($.at(-1),C.end,.015+.215*(1-ce),T,P))}else{l(null),c(null);let J=V||C.end;o(h.solve(S.stage===1?k:ge,J,.023+.31*(1-C.take),T,P))}return S.held||B?.receive?B:void 0}}function UM(n,e,t){let i=e.skin("#861326",.56,.64,.12,.32,1,5),s=e.skin("#68101e",.52,.36,.13,.57,1,5),r=e.skin("#751620",.45,.54,.03,.33,.92,5);r.fragmentShader=r.fragmentShader.replace("gl_FragColor=vec4(col,alpha+","col=mix(col,col*vec3(.73,.65,.67),smoothstep(.52,.98,tex.y));gl_FragColor=vec4(col,alpha*(1.-smoothstep(.76,1.,tex.y))+");let a=e.skin("#93d9e9",1.33,.65,.05,.42,.31,5),o=Me(n,r,84,23);o.renderOrder=2;let l=Array.from({length:18},()=>({pore:We(n,s,[0,0,0],[1,1,1],.14,.82,13),track:Ke(n,i,.016,17),bead:We(n,i,[0,0,0],[1,1,1],.087,.92,16)})),c=Array.from({length:46},()=>We(n,i,[0,0,0],[1,1,1],.076,.91,10)),f=Me(n,new un({color:16740428,transparent:!0,opacity:.64,side:hn,depthWrite:!1}),18,24),u=Ke(n,i,.041,24),d=[...Array(6)].map(()=>Ke(n,i,.022,21)),h=new un({color:16639909,transparent:!0,opacity:.86}),m=Array.from({length:24},()=>We(n,h,[0,0,0],[.016,.022,.016],0,1,9));return x=>{let g=x.m,p=x.clock,_=x.poolPoint,y=x.pool,b=x.operation&&!x.cor&&x.state.fill>.01&&!x.closing;o.material=b?a:r,f.material.color.setHex(b?11133695:16740428),o.visible=y>.006,o.visible&&o.setShape((w,R)=>{let P=w*Qe,L=(1+.044*kn(8*P)+.108*Rt(3*P+p*.18)+.036*Rt(15*P-.27*p))*au(y)*R;return Be(_,1.31*L*kn(P),.11*L*kn(P)+.67*L*Rt(P),.009+au(y)*(.038*(1-R**6)+.005*Rt(16*R+2*Rt(P)*R-p*6)+.006*R*kn(P*7+R*6)-x.drain*.061*Ug(-10*R*R)))});let S=(x.sources||x.punctures).slice().sort((w,R)=>R.rate-w.rate);l.forEach(({pore:w,track:R,bead:P},L)=>{let D=S[L];if(w.visible=!!D&&(!D.edge||D.rate>.015),P.visible=!!D&&D.rate>.004,!D){R(null,null,[],0);return}let k=Wn(D.point||g.point(D.a),.046),O=(.024+.071*D.size)*(.61+.39*Ug(-D.age));w.position.fromArray(k),w.scale.set(O,O*.62,.016),P.position.fromArray(k);let Z=.017+au(D.rate)*.122;P.scale.set(Z,Z*1.27,Z*.71);let j=Be(_,.21*Rt(28*D.a.u)*au(y),.037,.027);R(k,j,[.093*Rt(L*7+p*1.1),.045,.072+.028*x.beat],D.rate>.14?Y(D.age*1.45):0)}),c.forEach((w,R)=>{let P=S[R%Math.max(1,Math.min(3,S.length))];if(w.visible=!!P&&P.rate>.06,!w.visible)return;let L=P.point||g.point(P.a),D=(P.age*1.7+R*.613)%1,k=ke(L,_,D);k[0]+=(.081*Rt(p*2)+.039*Rt(R*13))*Rt(ou*D),k[1]+=.037*Rt(R*8),k[2]+=.107*Rt(ou*D)+.05,w.position.fromArray(k),w.scale.setScalar((.011+.03*P.rate)*Rt(ou*D))});let M=x.stage===5&&(!x.operation||x.head>.05),T=x.operation&&x.testing&&!x.cor&&x.sites[1].m.seal<g.seal?x.sites[1].m:g,v=T.weakest(),A=Wn(T.point(v),.1),C=M?Y(x.residual*1.55)*(x.head??1):0;f.visible=!g.loop&&C>.055,f.visible&&(f.material.opacity=(x.operation?.73:.085+.67*x.beat)*C,f.setShape((w,R)=>{let P=(.018+.19*R)*(.78+.22*kn(29*R-8*p))*C;return Be(A,.33*R+kn(w*Qe)*P,(A[1]>.7?-.91:1.09)*R+Rt(w*Qe)*P,.99*R)})),u(A,Be(A,.28,-.55,.19),[.021,.027,.28],g.loop&&C>.1?C:0),d.forEach((w,R)=>{let P=at((R+.5)/6,1),L=g.loop&&M?Y((.81-g.at(P).seal)*1.35)*(x.head??1):0,D=Wn(g.point(P));w(D,Be(D,.08*Rt(R*7),-.53,.18),[0,0,.064+.093*x.beat],L)}),m.forEach((w,R)=>{if(w.visible=(x.tracers||M)&&(!x.operation||!x.chest&&!x.closing&&(!x.stopped||x.cor&&x.head>.05)),!w.visible)return;let P=(.57*(x.operation&&x.cor?x.pump.graftTransit:p)+R/24)%1,L=(1-2*P)*t.length,D=.093*Rt(37*R);w.position.fromArray(g.loop?[D*kn(t.angle)-L*Rt(t.angle),D*Rt(t.angle)+L*kn(t.angle),1.05+.07*x.beat]:[.61*Rt(11*R),.052+.068*Rt(43*R),.24+1.04*P])})}}function kg(n,e,t){let i=()=>{let p=new At;return n.add(p),p},s=i(),r=i(),a=i(),o=i(),l=t.m.loop?Dg(s,e,t.spec):Fg(s,e,t.spec),c=FM(a,e,t.spec),f=UM(a,e,t.spec),u=i(),d=t.operation&&Pg(u,e,t),h=t.operation&&Eg(n,e),m=t.operation&&Cg(n,e,t),x=t.operation&&ru(r,e,!t.cor,!0),g=t.operation&&!t.cor&&Ig(o,e);return(p,_,y,b)=>{if(d){if(u.visible=!p.chest,h(p),m(p),p.chest)return s.visible=r.visible=o.visible=!1,a.visible=p.skinSeam||p.phase==="dressing",a.visible?(f(p),c(p,y,b)):void 0;if(d(p),s.visible=!p.overview&&!p.closing,r.visible=p.overview,a.visible=!p.overview,o.visible=p.closing,p.overview){let S=p.cor&&p.sites[0].ties.length>0,M=p.beat,T=p.m.late;x({beat:M,late:T,contacts:p.contacts,drain:p.pump.drain,anchor:[0,0],stable:0,step:{kind:"overview"},progress:v=>S?1:0,graft:S?1:0,tracers:S&&!p.stopped&&(p.tracers||p.phase==="review"),transport:p.pump.graftTransit||0,pose:v=>kl(v,M,[0,0],0,T)});return}p.closing&&g(p.m)}return s.visible&&l(p.operation&&!p.cor?p.sites[0]:p),f(p),c(p,y,b)}}var{PI:qi,sin:Xt,cos:Jt,exp:lu,abs:Ng}=Math;function Cn(n,e,t=4,i=1.12){return n.skin(e,i,i*.85,.53,.83,1,t)}function pr(n,e,t,i){return We(n,e,t,i,.08,.93,34)}function Og(n,e,t=22){let i=e.steel("#ffe5bf",.45),s=Array.from({length:t},()=>We(n,i,[0,0,0],[.031,.026,.032],0,1,9));return(r,a)=>s.forEach((o,l)=>{o.visible=!!r.tracers&&!r.stopped,o.visible&&o.position.fromArray(a((l/t+r.transport*.57+80)%1,l))})}function Bg(n,e){Gi(n,e);let t=Cn(e,"#b65c50"),i=Cn(e,"#e6ac90"),s=Cn(e,"#dbaf8c"),r=Cn(e,"#f2d4aa",5,.65),a=e.steel("#bac8bc"),o=Cn(e,"#4b1320"),l=Cn(e,"#64b5bc",5,.38),c=Cn(e,"#acc7bc",7,.42),f=Cn(e,"#ecc5ac");We(n,o,[0,0,-1.8],[2.03,2,1.42],.15,1,70),Me(n,t,196,52).setShape((g,p)=>{let _=g*rt,y=1+p*2+.13*Xt(qi*p)*Jt(3*_)+.043*Xt(_*16+6*p)*p,b=cn(_,y);return b[2]+=.38*Xt(qi*p)+.92*p*p+.096*Xt(17*_+3*p)*p+.07*Xt(7*_-11*p)+.03*Jt(31*_+7*p),b}),Me(n,i,132,16).setShape((g,p)=>{let _=cn(g*rt,.925+.25*p);return _[2]+=.077*Xt(qi*p)+.032*Jt(24*rt*g+6*p),_});for(let g of[.99,2.97]){let p=cn(g,1.31);p[2]+=.295,pr(n,i,p,[.188,.151,.073]),p[2]+=.052,pr(n,o,p,[.123,.103,.056])}let u=new At;n.add(u);let d=Me(u,c,152,12),h=[];for(let g=0;g<3;g++){let p=rt*g/3,_=cn(p,.91),y=[_[0],_[1],_[2]+.47];Ct(u,a,[_,y],.061,.046),pr(u,c,y,[.086,.081,.064]),h.push(Ke(n,l,.017))}let m=Array.from({length:6},(g,p)=>{let _=p>=3,y=p%3,b=Me(_?u:n,_?f:s,53,21),S=_?[]:Array.from({length:14},(M,T)=>pr(n,r,[0,0,0],[.069+.034*Xt(13*T+y),.068+.034*Xt(23*T),.031+.022*Jt(7*T)]));return M=>{let T=_?0:M.progress("remove"+y);b.visible=T<.996;let v=_?M.beat*.88:.15+.24*M.beat;function A(C,w){let R=rt*(y+C)/3,P=Xt(C*qi),L=cn(R,_?.91:.988),D=cn(rt*(y+(C>.5?1:0))/3,Ng(2*C-1)*(_?.9:.99)),k=ke(D,L,v*(.85+.12*P)),O=ke(L,k,w*(1-T));return O[2]=L[2]+(_?.41:.12)*w+.12*Xt(w*qi)*P+.025*Jt(27*C+w*5)*P+.13*T,O}b.visible&&b.setShape(A),S.forEach((C,w)=>{C.visible=T<.79,C.visible&&(C.position.fromArray(A(.11+.78*w/13,.69+.19*Xt(w*11+y))),C.position.z+=.013)})}}),x=Og(n,e);return g=>{let p=g.progress("seat"),_=g.residual("cuff");u.visible=p>.002,u.visible&&(u.position.set(-1.46*(1-p),1.22*(1-p),.79*(1-p)),u.rotation.y=.42*(1-p),d.setShape((y,b)=>{let S=rt*y,M=cn(S,1+.093*Jt(rt*b));return M[2]+=.14+.104*Xt(rt*b)+.23*_*lu(21*(Jt(S-(g.incident?.site.cuff??0))-1))+.1*(1-g.progress("fasten")),M})),m.forEach(y=>y(g)),h.forEach((y,b)=>{let S=rt*(b+.5)/3,M=cn(S),T=cn(S,1.31-.21*g.progress("fasten"));T[2]+=.14+.6*(1-g.progress("fasten")),y(M,T,[.06,.035,.13],g.progress("anchor"+b))}),x(g,(y,b)=>[.29*Jt(b*9),.29*Xt(b*9),.9+1.12*y])}}function zg(n,e){Gi(n,e);let t=Cn(e,"#b75e57",6),i=Cn(e,"#952635"),s=Cn(e,"#efb57b",5),r=Cn(e,"#db8580"),a=e.steel("#d7e1e6",.22),o=e.steel("#ffe2a0"),l=e.skin("#9ad7d7",.62,.53,.15,.56,.65,5);Me(n,t,148,64).setShape((y,b)=>[9*(y-.5),7*(b-.5),-.93+.2*Xt(12*b+4*y)+.072*Jt(73*b-11*y)+.07*Xt(11*y+8*b)]);let f=(y,b,S)=>{let M=wn(y);return[M[0],M[1]+S*Jt(b),M[2]+S*Xt(b)]},u=(y,b=98)=>Array.from({length:b+1},(S,M)=>y(M/b));Me(n,i,158,34).setShape((y,b)=>f(1.57*y-.285,-qi*b,.713+.031*Jt(45*y+4*b)));let h=[];for(let y of[-1,1]){Ct(n,r,u(S=>f(S*1.57-.285,y>0?0:qi,.786)),.12,.14,122),Ct(n,t,u(S=>f(S*1.57-.285,y>0?0:qi,1)),.14,.18,140);let b=Me(n,s,112,18);h.push((S,M)=>b.setShape((T,v)=>{let A=.13+.76*T,C=wn(A),w=lu(-(((A-.5)/.163)**2)),R=w*(.51*(1-S)/.73+.064)*(1+.047*Jt(31*T+9*v)+.04*Xt(T*73));return C[1]+=y*(.735-R*Xt(v*qi)-.044*M*w),C[2]+=.28*Jt(qi*v)-.035,C}))}let m=Ct(n,o,u(y=>{let b=wn(.07+.84*y);return b[2]+=.13,b}),.026,.016,120),x=Me(n,l,44,48),g=Array.from({length:12},(y,b)=>Me(n,a,5,82)),p=[-1,1].map(()=>pr(n,o,[0,0,0],[.038,.109,.111])),_=Og(n,e,29);return y=>{let b=D=>y.progress(D),S=b("wire")*(1-b("unlink"));m.visible=S>.001,m.geometry.setDrawRange(0,Math.ceil(120*S)*16*6),h.forEach(D=>D(y.lumen,y.beat));let M=b("deliver"),T=b("deploy"),v=b("withdraw"),A=b("cross")*(1-b("empty")),C=.07+(M?.45*M:.43*A),w=.096+.495*T,R=y.residual("mesh"),P=(D,k)=>w-.153*R*lu(-(((D-(y.incident?.site.axial??0))/.058)**2)+4*(Jt(k)-1));g.forEach((D,k)=>{D.visible=M>.001,D.visible&&D.setShape((O,Z)=>{let j=C+(Z-.5)*.413,X=rt*(k%6)/6+(k<6?1:-1)*Z*5.5,B=f(j+.003*Jt(rt*O),X,P(j,X)+.015*Xt(rt*O));return B[2]+=.025,B})});let L=M?.45*M*(1-v):.43*A;if(x.visible=L>.001,x.visible){let D=.062+(M?.49*T*(1-Y(v*6)):.24*b("expand")*(1-Y(b("empty")*6)));x.setShape((k,O)=>f(.07+L+.375*(O-.5),rt*k,D*Xt(qi*O)**.26))}p.forEach((D,k)=>{D.visible=x.visible,D.visible&&D.position.fromArray(wn(.07+L+.175*(2*k-1)))}),_(y,(D,k)=>f(D,1.5+.91*Jt(7*k),.6+.055*Jt(k)))}}function Vg(n,e){Gi(n,e);let t=Cn(e,"#aa4f49"),i=Cn(e,"#e59584"),s=Cn(e,"#561522",6),r=Cn(e,"#d69772",5,.41),a=Cn(e,"#863c34",5,.53),o=Me(n,t,148,91),l=(d,h)=>.31+.023*Jt(8*d+5*h)+.043*Xt(8*h+3*d)+.024*Xt(15*d-21*h)+.009*Jt(32*h+4*d)+.05*(d*d+h*h);o.setShape((d,h)=>{let m=7*(d-.5),x=5.7*(h-.5),g=0;for(let p of[-1,1])for(let _ of[-1,1])g+=lu(-5*((m-1.05*p)**2+(x-.65*_)**2));return[m,x,l(m,x)-.61*g]});let c=[],f=[],u=[];for(let d of[-1,1]){for(let h of[-1,1]){let m=1.05*d,x=h*.65;Me(n,i,80,22).setShape((_,y)=>{let b=rt*_,S=.236+.35*y+.016*Jt(9*b);return[m+1.09*S*Jt(b),x+S*.88*Xt(b),-.29+1.03*y-.241*y**8+.036*Jt(5*b+3*y)]}),pr(n,s,[m,x,.03],[.36,.31,.22]);let p=pr(n,r,[m,x,.27],[.069,.066,.04]);u.push({focus:p,s:d,v:h});for(let _=0;_<3;_++){let y=new un({color:16767382,transparent:!0,depthWrite:!1}),b=new Et(new Bi(1,.013,5,64),y);n.add(b),b.position.set(m,x,.72),f.push({ring:b,s:d,v:h,j:_})}}for(let h=0;h<72;h++){let m=vr(d,h/72);m[2]=l(m[0],m[1])+.043;let x=pr(n,h%4?r:a,m,[.088,.087,.043]);c.push({s:d,j:h,o:x})}}return d=>{u.forEach(({focus:h,s:m,v:x})=>{let g=d.progress("map"+m+"_"+x);h.visible=g>.5,h.scale.setScalar(.078+.021*Xt(d.eddy*17))}),f.forEach(({ring:h,s:m,v:x,j:g})=>{let p=(d.eddy*1.32+g/3+(x+m)*.12+1)%1,_=d.isolation(m);h.visible=!!d.tracers||d.step.phase===3,h.scale.setScalar(.14+p*(_>.99?.21:1.08)),h.material.opacity=.85*(1-p)*(_>.99?.31:1)}),c.forEach(({s:h,j:m,o:x})=>{let g=h===d.incident?.site.side&&Ng(m-d.incident.site.line)<2,p=d.progress(co(h,Math.floor(m/18)));x.visible=p>m%18/18&&!(g&&d.residual("wave")>.25);let _=1+.14*Jt(m*63);x.scale.set(.077*_,.103*_,.024*_),x.rotation.z=rt*m/72})}}var{sin:Qn,cos:ta,sqrt:qd}=Math;function Gg(n,e,t){let i=e.skin(t?"#960b23":"#a4a02c",.44,.67,.09,.38,1,5),s=e.skin(t?"#4a0813":"#564310",.4,.72,.08,.31,1,5),r=e.steel("#c4d6cd"),a=new At;n.add(a);let o=We(a,s,[0,0,0],[1,1,1],.16,.86,28),l=Me(a,i,77,19),c=Ke(a,i,.045),f=Array.from({length:29},()=>We(a,i,[0,0,0],[1,1,1],.087,1,13)),u=We(n,r,[0,0,0],[.096,.027,.032],.05,.42,20),d=new un({color:16746584,transparent:!0,opacity:.65,depthWrite:!1}),h=Me(a,d,16,20),m=new un({color:16760195,transparent:!0}),x=new Et(new Bi(.172,.014,8,44),m);return a.add(x),g=>{let p=g.incident,_=g.repairs.at(-1),y=p?["drain","verify"].includes(g.step.kind):_,b=p||_;if(u.visible=!!y&&["bile","bleed","seam","gap","cuff","valve"].includes(b.key)&&(t||g.step.phase<=3),u.visible&&(u.position.fromArray(b.uv?uo(g,...b.uv):b.p),u.position.z+=.052,u.rotation.z=.89),a.visible=!!p,!p)return;let{age:S,p:M,key:T,level:v,source:A}=p,C=A>.005,w=["mesh","wave"].includes(T),R=t?T==="cuff"?1-g.beat:g.beat:.45,P=A*(.58+.42*R)*(T==="bile"?1-.93*g.depleted:1),L=["gap","valve","cuff"].includes(T),D=(T==="gap"?.59+.41*R:R)*A;if(h.visible=L&&D>.015,h.visible){let O=M[1]>.81?-1:1;d.opacity=.56*D,h.setShape((Z,j)=>{let X=rt*Z,B=(.018+.106*j)*(.85+.15*Qn(31*j-S*11))*D;return[M[0]-.31*j+.021*Qn(S*7+j*12)+ta(X)*B,M[1]+O*(.69*j+Qn(X)*B),M[2]+.87*j+Qn(X)*B]})}o.visible=C&&!w,o.position.fromArray(M),o.scale.set(.132*P,.049*A,.032),o.rotation.z=-.41,T==="mural"&&o.scale.set(.21*A,.135*A,.15*A),x.visible=C&&w,x.position.fromArray(M),x.position.z+=.16,x.scale.setScalar(1.1+.24*Qn(S*7)),m.opacity=P,l.visible=p.wet&&v>.001,l.position.fromArray(p.pool),l.visible&&l.setShape((O,Z)=>{let j=O*rt,X=Z*(1+(.082*ta(5*j)+.061*ta(9*j+.27*S)+.08*Qn(4*j)+.038*Qn(16*j-S*.35))*Z);return[X*ta(j),X*Qn(j),.095*(1-Z**5)+.005*ta(28*Z-S*9)+.009*Qn(24*Z+ta(j*5)+S*4)+.02*Math.exp(-440*(Z-.94)**2)]}),l.scale.set(.65*qd(v),.43*qd(v),qd(v)),l.rotation.z=.24+.04*Qn(S*4);let k=Y(S*2.6);c(M,p.pool,[-.048,.03,.085],p.wet&&C&&P>.093?k:0),f.forEach((O,Z)=>{if(O.visible=C&&!w&&T!=="mural",!O.visible)return;let X=(S*(t?1.54:1.04)+Z*.618)%1*k,B=p.wet?ke(M,p.pool,X):[M[0]-.38*X,M[1]+(M[1]>.81?-.69:.69)*X,M[2]+.88*X];B[0]+=.118*X*Qn(43*Z)+(p.wet?-.06:0)*Qn(Math.PI*X),B[1]+=.074*X*ta(Z*19),B[2]+=.101*Qn(Math.PI*X)+.033,O.position.fromArray(B);let V=(L?D:P)*(.018+.022*Qn(Z*33)**2);O.scale.set(V,V*1.3,V*1.6)})}}function kM(n,e,t){let i={value:0},s={value:0},r={value:0},a={value:0},o=new rn({uniforms:{clock:i,phase:s,speed:r,pressure:a,light:e.power},vertexShader:`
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
    }`,side:hn});return Me(n,o,96,48).setShape((c,f)=>[(t?.17:0)+(t?1.23:1.86)*Math.cos(rt*c)*f,(t?.03:-.1)+(t?1.14:1.35)*Math.sin(rt*c)*f,t?-.59:-1.19]),c=>{i.value=c.eddy,s.value=c.transport,r.value=c.flow,a.value=c.recoil}}function Hg(n,e,t){let i=t==="coronary",s=t==="septum",r=!i&&kM(n,e,s),a=new un({color:16766646,transparent:!0,opacity:.83,depthWrite:!1}),o=new Ni(new An(1,8,6),a,i?11:38);o.frustumCulled=!1,n.add(o);let l=new sn,c=new z(0,0,1),f=new z;return u=>{if(r&&r(u),o.visible=!!u.tracers&&!u.stopped&&(!s||u.progress("unroll")<.99),!o.visible)return;let d=u.flow<0;a.color.set(d?16741205:16769973),a.opacity=i?.85:Y(Math.abs(u.flow)*2.9,.08,.9);for(let h=0;h<o.count;h++){let m=h*13/o.count+u.transport*(i?.48:1.05),x=m-Math.floor(m),g=h*2.4+.32*Math.sin(x*4+h),p=.19+.81*(h*29%41)/41,_,y;if(i){let S=M=>{let T=u.pose(Ii(.849-.75*M));return T[2]+=.104,T};_=S(x),y=S(x+.019)}else{let S=M=>{let T=s?.68*(.39+.61*M):.75*(.44+.56*M)*(.18+.82*u.opening);return[(s?.17:0)+Math.cos(g)*T*p,(s?.03:-.17)+Math.sin(g)*T*p*.68,s?-.39+M*1.58:1.48-M*2.4]};_=S(x),y=S(x+.035)}l.position.fromArray(_),f.fromArray(y).sub(l.position).normalize(),l.quaternion.setFromUnitVectors(c,f);let b=.018*Y(Math.min(x,1-x)*12);l.scale.set(b,b,b*(1.5+Math.abs(u.flow)*3.2)),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}o.instanceMatrix.needsUpdate=!0}}var{sin:_t,cos:ei,exp:HC,PI:Us}=Math;function Wg(n){let{position:e,uv:t}=n.geometry.attributes;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getY(i);t.setXY(i,.5+.123*s+.018*_t(r*3+s),.5+.136*r+.024*_t(s*3+r))}t.needsUpdate=!0}function qg(n,e){Gi(n,e);let t=e.skin("#651e27",1.6,.82,.41,.92,1,6),i=e.skin("#9e4139",1.3,.89,.53,1.13,1,6),s=e.skin("#9b4b40",.7,.9,.75,.93,1,6),r=e.skin("#ce806c",1.4,.95,.68,1.04,1,4),a=e.skin("#eacfb1",.35,.84,.42,.67,1,5);for(let o=0;o<25;o++){let l=rt*o/25,c=We(n,o%3?t:i,[1.05*ei(l),1.47*_t(l),-2.04+.24*_t(31*l)],[.24,.67,.42],.15,.79,40);c.rotation.z=l-1.48}return{deep:t,muscle:i,tissue:r,cords:a,ridges:s}}function Xg(n,e){let{deep:t,muscle:i,tissue:s,cords:r}=qg(n,e),a=e.skin("#360f18",1.4,1.3,.91,1.17,1,8);We(n,a,[0,0,-2.55],[1.22,1.2,.88],.19,.95,70);let o=e.skin("#e4b499",1.45,.61,.51,.97,1,4),l=e.skin("#edc4a3",.33,.28,.25,.85,1,5),c=e.skin("#81d4d1",.46,.32,.1,.82,1,5),f=(g,p)=>[1.73*ei(g)*p,1.14*_t(g)*p-.04-.1*_t(g)**2,.51-.095*ei(2*g)+.048*_t(3*g)],u=Me(n,i,168,56);u.setShape((g,p)=>{let _=rt*g,y=f(_,.962+1.68*p);return y[2]+=.21*_t(Us*p)+.87*p*p+.14*_t(10*_+4*p)*p+.076*_t(7*p+5*_)+.047*_t(19*p+8*_)*p+.1*ei(19*p+2*_t(7*_)+_)*p,y}),Wg(u),Me(n,s,140,29).setShape((g,p)=>{let _=rt*g,y=f(_,.928+.31*p);return y[2]+=.118*_t(p*Us)-.032+.03*_t(15*_+3*p)+.015*ei(42*_+9*p)+.035*ei(5*_+3*p),y});for(let g of[-1,1]){let p=We(n,i,[g*.86,-.21,-1.39],[.41,.47,.81],.09,.9,65);p.rotation.y=g*.39,We(n,t,[g*1.46,.04,-.52],[.68,1.26,.77],.15,.78,64);for(let _=0;_<6;_++){let y=g*.76+.034*_;Ct(n,i,[[y,.05*_-.45,-.81],[y*1.12,.03*_-.54,-1.24],[y*1.46,-.85,-2.21]],.072,.13)}}let d=[-1,1].map(g=>{let p=Me(n,o,106,35),_=Me(n,l,92,7),y=Array.from({length:16},(b,S)=>({u:.078+.846*S/15,cord:Ke(n,r,.008+.005*(S%3)/2),fork:Ke(n,r,.007,11)}));return b=>{p.setShape((S,M)=>{let T=Yn(S,M,g,b);return T[2]+=.016*_t(33*S+M*5+ei(17*S))*_t(M*Us)+.007*_t(91*S+M*5)*_t(M*Us),T}),_.setShape((S,M)=>{let T=Yn(S,.947+.053*M,g,b);return T[2]+=.027*_t(Us*M),T}),y.forEach(({u:S,cord:M,fork:T},v)=>{let C=[(S<.5?-1:1)*(.79+.087*ei(v*7)),-.23+.16*g+.071*_t(11*v),-.76+.06*ei(v*3)],w=Yn(S,1,g,b),R=[.077*_t(v*31),.13*g,.11*b.opening];M(C,w,R),T(w.map((P,L)=>P*.59+C[L]*.41+.968*R[L]),Yn(S+.044,.97,g,b),[0,.04*g,.016])})}}),h=Me(n,e.skin("#91bcbe",.85,.72,.14,.73,1,7),128,10),m=Array.from({length:18},(g,p)=>{let _=$l(p*rt/18),y=We(n,c,_,[.037,.044,.082],.05,1,16);return y.position.z+=.05,y}),x=[.47,.55].map(g=>({u:g,draw:Ke(n,c,.019,22),knot:We(n,c,[0,0,0],[.048,.034,.03],.045,1,18)}));return g=>{d.forEach(y=>y(g));let p=g.compare&&g.step.kind==="review",_=p?0:g.progress("ring");h.visible=_>.001,h.visible&&h.setShape((y,b)=>{let S=rt*y,M=$l(S),T=1+.044*ei(b*rt);return[M[0]*T-1.34*(1-_),M[1]*T+1.17*(1-_),M[2]+.071*_t(rt*b)+.63*(1-_)]}),m.forEach((y,b)=>y.visible=!!_&&g.progress("cinch"+Math.floor(b/6))>b%6/6),x.forEach(({u:y,draw:b,knot:S},M)=>{let T=p?0:g.progress("chord"+M),v=Yn(y,.902,-1,g);S.position.fromArray(v),S.position.z+=.033,S.visible=T>.6,b([y>.5?.72:-.72,-.31,-.68],v,[.04,-.046,g.opening*.11+.24*(1-T)],T)})}}function Yg(n,e){let{deep:t,muscle:i,tissue:s,ridges:r}=qg(n,e),a=e.skin("#d6b4a3",1.72,1.47,.05,1.23,1,7),o=e.skin("#244458",.23,.63,.16,.74,1,5),l=e.skin("#dfc0b4",.28,.44,.15,.8,1,7),c=e.skin("#a5524e",2.12,1.41,.92,1.15,1,4),f=We(n,t,[.21,.07,-2.62],[2.02,2.06,1.06],.062,.87,92),u=Me(n,s,176,44),d=M=>u.setShape((T,v)=>{let A=rt*T,C=qs(A,.926+.59*v*v+.045*_t(5*A+.4)+.026*_t(9*A+1.1),M);return C[2]+=.088*_t(v*Us)-.89*(1-v)**8+.023*_t(21*A+4*v)+.014*_t(17*v-42*A)+.04*_t(5*A-2*v),C}),h=Me(n,c,174,72);h.setShape((M,T)=>{let v=rt*M,A=Bn(v,1.13+3.9*T);return A[2]+=-.037+.16*_t(7*v+7*T)*T+.047*ei(16*T+5*v)+.071*_t(19*v+7*T)*_t(T*Us)+.068*ei(3*v+7*T)+1.19*T*T+.19*_t(Us*T),A}),Wg(h);for(let M=0;M<11;M++){let T=2.18+.115*M,v=2.23+.37*_t(2*M),A=Array.from({length:14},(C,w)=>{let R=T+w*.088,P=Bn(R,v+.071*_t(R*11+M*.48)+.044*w);return P[2]+=.1+.16*ei(2*R+.3*M)+.03*w-.55*((w-6.5)/6.5)**6,P});Ct(n,M%3?r:i,A,.091,.046,20,11)}let m=Me(n,a,144,60),x=m.geometry.attributes.uv;for(let M=0;M<x.count;M++){let T=rt*x.getX(M),v=.5*x.getY(M);x.setXY(M,.5+v*ei(T),.5+v*_t(T))}x.needsUpdate=!0;let g=Me(n,l,112,6),p=On,_=Rg(n,e,o),y=p.map((M,T)=>({a:M,stitch:Ke(n,o,.012),loop:Ke(n,o,.009),knot:We(n,o,[0,0,0],[.042,.032,.027],.11,1,22),tails:[Ke(n,o,.011,12),Ke(n,o,.011,12)]})),b=e.skin("#811322",.57,.57,.23,.34,1,5),S=p.map(()=>We(n,b,[0,0,0],[1,1,1],.09,1,23));return(M,T,v,A,C,w)=>{f.position.z=-2.65+.14*M.beat;let R=fh(M);return d(M),m.setShape((P,L)=>R(rt*P,L)),g.setShape((P,L)=>{let D=R(rt*P,.946+.054*L);return D[2]+=.012+.018*_t(Us*L),D}),y.forEach(({a:P,stitch:L,loop:D,knot:k,tails:O},Z)=>{let j=M.progress("stitch"+Z),X=Gl(M,Z),B=R(P,.855),V=qs(P,1.39,M);B[2]+=.017,V[2]+=.076;let ce=.113+.097*(1-X),ge=M.stitchIndex>Z,_e=B.map((le,fe)=>le*.56+V[fe]*.44);_e[2]=Math.max(B[2],V[2])+.048;let Q=ge?1:Y((j-.9)*10);L(B,_e,[.007,.009,.35*ce],Q),D(V,_e,[-.013,.014,ce*.47],Q),k.visible=ge,k.position.fromArray(_e),O.forEach((le,fe)=>{let $=fe===0?-1:1;le(_e,[_e[0]+.133*$,_e[1]+.056*$+.024*Math.cos(P),_e[2]+.062],[0,.025*$,.033],ge?1:0)});let J=S[Z],H=Y((j-.35)*4)*(.061-.039*X)*(.81+.19*M.recoil);J.visible=H>0,J.position.fromArray(V),J.scale.set(H,H*1.39,H*.63)}),_(M,v,R,A,C,w)}}function Zg(n,e){let t=new Vn(2,2,{depthTexture:new ls(2,2,hi),samples:0}),i=new Ie,s=new Br,r=new Yr(-1,1,1,-1,0,2),a=new rn({uniforms:{rgb:{value:t.texture},depth:{value:t.depthTexture},size:{value:i},nearFar:{value:new Ie(e.near,e.far)}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`});return s.add(new Et(new Oi(2,2),a)),o=>{n.getDrawingBufferSize(i),(t.width!==i.x||t.height!==i.y)&&t.setSize(i.x,i.y),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),n.render(s,r)}}var yl=new z;function Ti(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;yl.copy(e),yl[i]=0,yl.normalize();let c=.5*a/(a+o),f=1-yl.angleTo(n)/l;return Math.sign(yl[t])===1?f*c:o/(a+o)+c+c*(1-f)}var cu=class n extends Mi{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,f=new z(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,x=new z,g=.5/a;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=f.x*Math.sign(l.x)+c.x*r,u[p+1]=f.y*Math.sign(l.y)+c.y*r,u[p+2]=f.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),h[_+0]=Ti(x,c,"z","y",r,i),h[_+1]=1-Ti(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),h[_+0]=1-Ti(x,c,"z","y",r,i),h[_+1]=1-Ti(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),h[_+0]=1-Ti(x,c,"x","z",r,e),h[_+1]=Ti(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),h[_+0]=1-Ti(x,c,"x","z",r,e),h[_+1]=1-Ti(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),h[_+0]=1-Ti(x,c,"x","y",r,e),h[_+1]=1-Ti(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),h[_+0]=Ti(x,c,"x","y",r,e),h[_+1]=1-Ti(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Jg(n,e,t,i,s=!1){let r=e.steel("#d8d0c9"),a=e.steel("#524859",.21),o=e.steel("#8b8c91"),l=e.steel("#fff6df",.12),c=e.steel("#252530",.26),f=new At;n.add(f);let u={};function d(S,M,T,v,A,C){let w=new Et(M,T);return w.position.set(v,A,C),S.add(w),w}function h(S,M,T,v,A,C){let w=new Gr(A,v,T-M,36);return w.rotateX(Math.PI/2),d(S,w,C,0,0,(M+T)/2)}function m(S,M,T,v,A,C,w,R=r){return d(S,new cu(M,T,v,2,.012),R,A,C,w)}let x=new At;if(i){let S=e.steel("#84cdca",.18);for(let M of[0,.92]){m(x,.16,.94,.086,M,0,-.032,S),m(x,.118,.93,.074,M,0,.038);for(let T=0;T<6;T++){let v=h(x,.072,.087,.034,.034,o);v.position.x=M,v.position.y=-.357+T*.143}}hr(x,[[0,.36,.045],[.086,.565,.128],[.54,.595,.16],[.87,.545,.12],[.92,.36,.045]],.041,r,36),n.add(x)}for(let S of i?["grasp","probe","needle","stabilizer","suction","catheter","scissors","saw","blade","clip"]:Object.keys(ho)){let M=new At,T=[];if(f.add(M),u[S]={part:M,jaws:T},S==="blade"){m(M,.12,.28,6,0,0,3.56);for(let C=0;C<17;C++)m(M,.13,.294,.015,0,0,.85+C*.041,o);let v=new Wr;v.moveTo(-.07,.72),v.lineTo(-.07,0),v.quadraticCurveTo(.13,.23,.11,.46),v.lineTo(.035,.72);let A=d(M,new za(v,{depth:.035,bevelEnabled:!1}),l,0,0,0);A.rotation.x=Math.PI/2}else if(S==="saw"){h(M,.49,1.56,.2,.29,r),h(M,1.56,7,.32,.29,a);for(let v=0;v<6;v++)h(M,1.71+.09*v,1.76+.09*v,.326,.326,o);m(M,.064,.25,.54,0,0,.24),m(M,.09,.38,.045,0,.04,0,o);for(let v=0;v<8;v++)m(M,.069,.046,.036,0,.135,.058+v*.056)}else if(S==="catheter"){h(M,.04,12,.034,.047,e.steel("#338c92")),h(M,0,.124,.054,.054,r),d(M,new An(.054,20,12),l,0,0,0);for(let v=0;v<5;v++)h(M,.18+v*.125,.224+v*.125,.041,.041,r)}else if(S==="stabilizer"){h(M,.06,11,.066,.113,r),h(M,.53,10,.095,.122,a),d(M,new An(.104,22,16),o,0,0,.03);for(let v=0;v<4;v++)h(M,.25+v*.06,.28+v*.06,.072,.072,o)}else if(S==="hook"||S==="probe")h(M,.79,13,.109,.135,a),h(M,.78,.82,.115,.115,c),h(M,.27,.79,.039,.106,l),h(M,.14,.3,.029,.029,r),S==="hook"?hr(M,[[0,0,.17],[0,0,.055],[.024,0,.005],[.095,0,-.025],[.125,0,.06]],.028,r,26):(h(M,0,.18,.018,.028,r),d(M,new An(.044,18,12),r,0,0,0));else if(S==="suction"||S==="bag"){h(M,.04,12,.092,.108,r),h(M,0,.06,.099,.099,o),h(M,-.002,.001,.078,.078,c);for(let v=0;v<4;v++)h(M,.21+.047*v,.231+.047*v,.095,.095,o);if(S==="bag"){let v=d(M,new Bi(.41,.021,12,54),l,0,0,-.35);v.scale.x=1.2,v.rotation.x=1.35}}else{h(M,1.15,12,.107,.136,a),h(M,.52,1.17,.098,.11,r),h(M,.42,.56,.075,.097,o);for(let C of[.52,.58,1.1,1.17])h(M,C,C+.018,.11,.11,o);let v=h(M,-.088,.088,.067,.067,r);v.position.z=.46,v.rotation.x=Math.PI/2;let A=h(M,-.092,.092,.032,.032,c);A.position.z=.46,A.rotation.x=Math.PI/2;for(let C of[-1,1]){let w=new At;if(M.add(w),T.push(w),w.position.set(.017*C,0,.46),S==="grasp"){let R=new Wr;R.moveTo(-.06,0),R.lineTo(-.065,.399),R.quadraticCurveTo(-.063,.47,0,.47),R.quadraticCurveTo(.063,.47,.065,.399),R.lineTo(.06,0),R.closePath();let P=new Hr;P.moveTo(-.031,.11),P.lineTo(.031,.11),P.lineTo(.031,.389),P.quadraticCurveTo(0,.455,-.031,.389),P.closePath(),R.holes.push(P);let L=new za(R,{depth:.024,bevelEnabled:!0,bevelSegments:3,bevelSize:.008,bevelThickness:.006});d(w,L,r,.012,0,0).rotation.set(-Math.PI/2,0,Math.PI/2,"ZXY");for(let k=0;k<10;k++)m(w,.014,.022,.014,-C*.016,.047,-.105-k*.031,o)}else S==="needle"?(m(w,.05,.087,.465,.006*C,0,-.224),m(w,.035,.064,.22,-.014*C,0,-.353,o),C>0&&!s&&i!=="septum"&&hr(w,[[0,0,-.45],[-.04,.146,-.49],[-.13,.189,-.52],[-.23,.12,-.53],[-.257,.025,-.525]],.013,r,22)):S==="scissors"?(m(w,.061,.04,.55,0,C*.023,-.22),m(w,.018,.042,.45,-C*.029,C*.023,-.267,l)):(m(w,.075,.122,.485,.03*C,0,-.19),m(w,.07,.116,.13,.016*C,0,-.449),m(w,.017,.085,.227,-.024*C,0,-.373,o))}}}let g=new z,p=new z,_=new z,y=new z,b=new kt;return(S,M,T,v,A=0,C=0,w=0)=>{if(f.visible=!!S,x.visible=!!S&&M==="stabilizer",x.visible&&(x.position.fromArray(S),x.rotation.z=.13*A,x.rotation.y=.18),!S)return;let R=M==="hook"||M==="probe",P=R?1.73:M==="grasp"?1.36:1.27;f.scale.set(P,P,R?1.66:M==="grasp"?1.89:1.36),t===2?y.set(-6,.5,3.12):t?y.set(1.55-C*.59,5.6,3.95):y.set(-6+C*2.29-3.26*w,.78+C*3.46-1.15*w,3.26+2.46*w),i&&(y.set(t?5.8:-5.8,t?2.68:1.48,5.1),f.scale.multiplyScalar(s?.64:i==="coronary"?.72:.79)),f.position.fromArray(S);for(let D in u)u[D].part.visible=D===M;if(M==="bag"){let D=u.bag.part.children.at(-1);D.visible=!v}g.copy(y).sub(f.position).normalize(),p.set(-g.y,g.x,0).normalize(),_.crossVectors(g,p).normalize(),f.quaternion.setFromRotationMatrix(b.makeBasis(p,_,g)),f.rotateZ((M==="grasp"?.69:.13)+A);let L=(1-T)*(M==="needle"?.16:M==="clip"?.33:.51)+.018;u[M].jaws.forEach((D,k)=>D.rotation.y=(k===0?1:-1)*L),t!==2&&(t?e.markB:e.markA).fromArray(S)}}var Kg=[[0,.03,9.54],[-.12,-.25,5.94],[-.06,-.31,5.84],[-.64,1.19,7.15],[-.74,.69,9.35],[.19,.59,7.71],[0,1.28,10.38]];function $g(n,e,t){let i=new tu({canvas:n,antialias:!0,powerPreference:"high-performance"}),s=new Br,r=new Fn(36,1,.08,50);s.background=new yt("#260d15");let a=Zg(i,r),o=ug(),l=t?kg(s,o,t):(e?{coronary:ru,mitral:Xg,septum:Yg,aortic:Bg,pci:zg,pvi:Vg}[e]:bg)(s,o),c=!t&&Gg(s,o,e),f=!t&&["coronary","mitral","septum"].includes(e)&&Hg(s,o,e),u=[0,1,2].map(T=>Jg(s,o,T,e,!!t)),d=0,h=0,m={yaw:0,pitch:0,roll:0,zoom:1,light:1},x,g=Kg[0];function p(){x=n.getBoundingClientRect(),i.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2048/x.width)),i.setSize(x.width,x.height,!1),r.aspect=x.width/x.height,r.updateProjectionMatrix()}p(),new ResizeObserver(p).observe(n);let _=new z;function y(T){return _.fromArray(T).project(r),[(_.x+1)*.5*x.width,(1-_.y)*.5*x.height]}function b(T,v,A){return _.set(T/x.width*2-1,1-2*v/x.height,.5).unproject(r),_.sub(r.position),_.multiplyScalar((A-r.position.z)/_.z).add(r.position).toArray()}function S(T,v,A){let C=Math.min(x.width*.94,x.height*1.52);return b(x.width*.5+(T-.5)*C,x.height*v,A)}function M(T,v,A,C,w=!1,R=!1){let P=Kg[T.step.phase];if(!t&&T.index===1&&(P=[-.33,.63,8.68]),!t&&T.step.phase===0&&T.index===0&&(P=ke(P,[-.24,.52,9.82],T.fraction)),t?P=[0,T.spec.shape==="band"?-.39:0,T.stage===5?8.36:T.id==="coronary"?7.65:7.71]:e&&(P=T.topic.views[T.step.phase]),T.operation&&(P=[0,T.phase==="band"?-.38:0,T.overview?10.67:T.inSeam?7.89:T.testing?8.86:9.51]),R&&T.sewing){let[H,le]=Ss(T.stitchIndex);P=[.14+.59*H,.63*le,5.64]}let L=w?1:1-Math.exp(-4.85*v);g=ke(g,P,L);let[D,k,O]=g;h+=(Number(R)-h)*L;let Z=(O-.52)*(1+h*.018*Math.sin(A*1.13))/m.zoom/Math.min(1,r.aspect/1.24),j=Math.PI/6,X=Y(m.yaw+h*.052*Math.sin(A*.84)+Math.atan2(Math.sin(m.roll)*Math.sin(j),Math.cos(j)),-.89,.89),B=Y(m.pitch+h*.033*Math.sin(A*1.53)+Math.asin(.5*Math.cos(m.roll))-j,-.74,.74);r.position.set(D+Z*Math.sin(X)*Math.cos(B),k+Z*Math.sin(B),.52+Z*Math.cos(X)*Math.cos(B)),r.lookAt(D,k,.52),r.rotateZ(m.roll),r.updateMatrixWorld(),o.power.value=m.light,c&&c(T);let V=l(T,A,C,v,w,R);if(e){f&&f(T),C.forEach((H,le)=>{let fe=le===(V?.side??1)?V:V?.receive?{handle:V.receive,roll:H.roll}:null,$=T.operation&&T.hand[le]?.grip,ye=$&&Math.abs($.base[0])>2.2&&$.delta[0]===0?[H.pos[0],H.pos[1],1.92]:H.pos;u[le](fe?fe.handle:ye,H.name,H.closure,!1,fe?fe.roll:H.roll)}),u[2](null),a(s);return}d+=(+(T.index>0&&T.step.phase<5)-d)*L,C.forEach((H,le)=>u[le](H.pos,H.name,H.closure,T.step.phase>4||T.progress("bag")>.001,H.roll||0,d,T.progress("release")));let ce=T.progress("lift"),ge=Y(T.progress("release")*3),_e=Y((ce-.52)/.48),Q=_e*_e*(3-2*_e)*(1-ge*ge),J=Y((_e-.83)*6)*(1-Y(ge*6));u[2](Q>.001?ke([-5.05,.9,2.05],[-.57,2,1.32],Q):null,"grasp",J,!1,-.37,0),a(s)}return{frame:M,screen:y,world:b,pointFromVideo:S,options:m,rect:()=>x,reset(){Object.assign(m,{yaw:0,pitch:0,roll:0,zoom:1,light:1})}}}var NM=typeof document<"u"&&new URL("tracker.js",document.currentScript?.src||location.href),OM=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]],Xd=()=>({x:.5,y:.5,closed:!1,last:-1/0,armed:!1,streak:0,scale:0,angle:0,rawX:0,rawY:0,vx:0,vy:0,label:0}),Yd=n=>Math.atan2(Math.sin(n),Math.cos(n)),fu=(n,e)=>1-Math.exp(-Math.PI*2*n*e);function BM(n,e,t){let i=(c,f)=>Math.hypot((n[c].x-n[f].x)*e,n[c].y-n[f].y),s=c=>n[5][c]*.37+n[9][c]*.33+n[13][c]*.2+n[17][c]*.1,r=Math.max(.03,i(0,9),i(5,17),.94*i(0,5),.98*i(0,13)),a=Math.atan2((n[0].x-n[9].x)*e,n[0].y-n[9].y),o=t?.[0],l=o?(o.categoryName==="Left"?-1:1)*Y((o.score-.54)/.36):0;return{x:1-s("x"),y:s("y"),angle:a,scale:r,ratio:i(4,8)/r,points:n,label:l}}var Zd=class{constructor(){this.states=[Xd(),Xd()],this.dual=-1/0,this.zero=[null,null],this.singleZero=null,this.locked=!1,this.gain=1,this.mode="single"}calibrate(e){let t=this.states.filter(s=>e-s.last<220);if(!t.length)return!1;let i=s=>({x:s.x,y:s.y,scale:s.scale,angle:s.angle});if(t.length===2)this.zero=this.states.map(i);else{if(this.locked)return!1;this.singleZero=i(t[0])}return!0}read(e,t,i,s,r=[]){let a=e.map((d,h)=>BM(d,t,r[h])).sort((d,h)=>d.x-h.x),o=(d,h)=>{let m=this.states[h],x=i-m.last;if(x>850)return Math.abs(d.x-(h?.69:.31))+.075;let g=Math.min(.095,x*.001),p=Math.hypot(d.x-m.rawX-m.vx*g,d.y-m.rawY-m.vy*g),_=Math.max(0,-m.label*d.label),y=Math.min(1,Math.abs(Math.log(d.scale/m.scale)));return p+.19*_+.032*y+.027*Math.abs(Yd(d.angle-m.angle))};a.length===2&&(this.dual=i,o(a[0],1)+o(a[1],0)<o(a[0],0)+o(a[1],1)&&a.reverse());let l=this.locked||i-this.dual<650,c=l?"dual":"single",f=c!==this.mode;this.mode=c;let u=[null,null];for(let[d,h]of a.entries()){let m=a.length===2?d:l?+(o(h,1)<o(h,0)):s,x=this.states[m],g=Y((i-x.last)/1e3,.008,.095),p=i-x.last>260||f;p&&Object.assign(x,Xd(),{x:h.x,y:h.y,rawX:h.x,rawY:h.y,scale:h.scale,angle:h.angle,label:h.label,initial:{x:h.x,y:h.y,angle:h.angle,scale:h.scale}});let _=fu(4,g);x.vx+=_*(Y((h.x-x.rawX)/g,-3,3)-x.vx),x.vy+=_*(Y((h.y-x.rawY)/g,-3,3)-x.vy);let y=Math.hypot(x.vx,x.vy),b=fu(1.07+Math.min(12,14*y),g);x.x+=(h.x-x.x)*b,x.y+=(h.y-x.y)*b,x.rawX=h.x,x.rawY=h.y,x.angle+=fu(3.3,g)*Yd(h.angle-x.angle),x.scale+=fu(2.35,g)*(h.scale-x.scale),h.label&&(x.label+=_*(h.label-x.label)),x.last=i,h.ratio>.47&&(x.armed=!0);let S=x.armed&&h.ratio<(x.closed?.46:.285);x.streak=S!==x.closed?x.streak+1:0,x.streak>=2&&(x.closed=S,x.streak=0);let M=(l?this.zero[m]:this.singleZero)||{...x.initial,x:l?m?.67:.33:.5,y:.52},T=Y((l?m?.57:.43:.5)+(x.x-M.x)*(l?1.48:1.27)*this.gain,.04,.96),v=Y(.5+(x.y-M.y)*1.59*this.gain,.045,.955),A=Y(Math.log(x.scale/M.scale)*1.26,-.29,.34),C=Y(Yd(x.angle-M.angle)*1.45,-1.38,1.38),w=x.armed?Y((.86-h.ratio)/.62,0,x.closed?1:.86):0;u[m]={u:T,v,depth:A,roll:C,squeeze:w,closed:x.closed,points:h.points,ratio:h.ratio,returning:p}}return u}};function jg(n,e){let t=n.getContext("2d"),i=n.width,s=n.height;t.clearRect(0,0,i,s),e.forEach((r,a)=>{if(!r)return;let o=f=>[(1-r.points[f].x)*i,r.points[f].y*s];t.strokeStyle=a?"#a1ceff":"#69ffe4",t.shadowBlur=6,t.shadowColor="#060914",t.lineWidth=4.5;for(let f of OM)t.beginPath(),f.forEach(u=>t.lineTo(...o(u))),t.stroke();let[l,c]=o(0);t.fillStyle=t.strokeStyle,t.textAlign="center",t.font="bold 31px system-ui",t.fillText(a?"R":"L",Y(l,19,i-19),Y(c+37,32,s-4)),t.fillStyle=r.closed?"#ffbc74":"#fff",r.points.forEach((f,u)=>{t.beginPath(),t.arc(...o(u),u===4||u===8?7:3,0,Math.PI*2),t.fill()})})}var uu=class{constructor(e,t,i,s,r){Object.assign(this,{video:e,canvas:t,active:i,receive:s,status:r}),this.generation=0}calibrate(){return this.gestures?.calibrate(performance.now())}async start(e){if(this.on)return;let t=++this.generation;this.gestures=new Zd,this.on=!0,this.status("starting");let i=a=>{t===this.generation&&this.stop(a)},{video:s,canvas:r}=this;try{if(!navigator.mediaDevices?.getUserMedia){i("\u8BF7\u901A\u8FC7\u672C\u673A\u5730\u5740\u7528 Chrome \u6253\u5F00");return}let a=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:720},height:{ideal:480},frameRate:{ideal:30},...e?{deviceId:{exact:e}}:{facingMode:"user"}}});if(t!==this.generation){a.getTracks().forEach(d=>d.stop());return}if(this.stream=a,a.getVideoTracks()[0].onended=()=>i("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00"),s.srcObject=a,await s.play(),t!==this.generation)return;r.width=s.videoWidth,r.height=s.videoHeight,this.status("loading");let o=this.worker=new Worker(NM);o.onerror=()=>i("\u8FFD\u8E2A\u7EBF\u7A0B\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u7528\u65B0\u7248 Chrome \u91CD\u8BD5");let l=!1,c=-1,f=0,u=async d=>{if(t===this.generation&&(this.frame=requestAnimationFrame(u),!(l||s.readyState<2||c===s.currentTime||d-f<32||document.hidden))){l=!0,c=s.currentTime,f=d;try{let h=await createImageBitmap(s);if(t!==this.generation){h.close();return}o.postMessage({image:h,stamp:d},[h])}catch{i("\u6444\u50CF\u5934\u753B\u9762\u8BFB\u53D6\u5931\u8D25")}}};o.onmessage=({data:d})=>{if(t!==this.generation)return;if(d.error){console.error(d.error),i("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5728\u672C\u673A Chrome \u91CD\u8BD5");return}if(d.ready){this.status("ready"),this.frame=requestAnimationFrame(u);return}if(performance.now()-d.stamp>340){l=!1;return}let h=this.gestures.read(d.hands,r.width/r.height,d.stamp,this.active(),d.classes);jg(r,h),this.receive(h,d.stamp),l=!1},o.postMessage({init:!0})}catch(a){i({NotAllowedError:"\u672A\u83B7\u6444\u50CF\u5934\u6743\u9650\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u5141\u8BB8\u540E\u91CD\u8BD5",NotFoundError:"\u6CA1\u6709\u53EF\u7528\u7684\u6444\u50CF\u5934",NotReadableError:"\u6444\u50CF\u5934\u53EF\u80FD\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528"}[a.name]||"\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u6743\u9650")}}stop(e){++this.generation,this.on=!1,this.worker?.terminate(),cancelAnimationFrame(this.frame),this.stream?.getTracks().forEach(t=>t.stop()),this.video.srcObject=null,jg(this.canvas,[]),this.status("off",e)}};var du=new URL(".",document.currentScript.src),ni=new URLSearchParams(location.search),pu=ni.get("scene")||document.documentElement.dataset.defaultScene,Kt=Kp(ni,pu),io=Kt||zp(ni,pu),wt=!!io,it=io?.id||(Object.hasOwn(pa,pu)?pu:null),I=Kt?new zl(io):wt?new xa(io):it?new Jl(it):new zs,no=I.topic?.phases||Mp,sa=I.topic?.rest||Sp,tx=Kt?{blade:"\u624B\u672F\u5200",saw:"\u80F8\u9AA8\u952F",clip:"\u65BD\u5939\u94B3",grasp:"\u6293\u94B3",needle:"\u6301\u9488\u94B3",probe:"\u63A2\u9488",catheter:"\u6CE8\u6C34\u7BA1",suction:"\u5438\u5F15\u5668",scissors:"\u526A\u5200"}:wt?{grasp:"\u6293\u94B3",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668"}:it?{probe:"\u63A2\u9488",grasp:"\u6293\u94B3",stabilizer:"\u7A33\u5B9A\u5668",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668",catheter:"\u5BFC\u7BA1"}:ho;sm();var Ai=G("#field"),Pn;try{Pn=$g(Ai,it,wt?I:null)}catch(n){throw G("#fault").showModal(),n}var zM=am(Pn),De=sa.map((n,e)=>({pos:n.slice(),goal:n.slice(),name:e?"hook":"grasp",closed:!1,closure:0,tracked:!1,seen:0,depth:0,roll:0,twist:0,squeeze:0})),Kd=["mouse","keyboard","hybrid"],Re={guide:!0,labels:!!it,hidden:!1,demo:!1,mode:Kd.includes(ni.get("mode"))?ni.get("mode"):"mouse"},qn=_m({c:I,scope:Pn,arms:De,opts:Re,setGoal:St,press:xu,release:ps,takeOver:Rn}),Je=0,Nn=null,wl=!1,ln=null,Qg,bl=0,tp,np,$d=performance.now(),Jd=0,jd=!0,na=0,nx=n=>!G(n).hidden,ti=()=>wl||I.done||!!G("dialog[open]")||!!G(".panel:not([hidden])");function Xn(n,e=!1,t=2100){let i=G("#toast");i.textContent=n,i.hidden=!1,i.classList.toggle("risk",e),clearTimeout(Qg),Qg=setTimeout(()=>i.hidden=!0,t)}function ps(n=Nn,e=!0){if(wt&&n!=null){let t=I.done;if(I.release(n,e),De[n].closed=!1,Kt&&!t&&I.done){vu();return}if(Kt&&(ro(),I.device&&I.assisted&&!I.hand.some(Boolean))){let i=I.handles.find(s=>!si(s));i&&De[Je].name!==i.tool&&(Je=1-Je)}return}n===0&&(I.traction=!1),n===Nn&&Nn!==null&&(Nn=null,ra(I.up(e))),n!=null&&(De[n].closed=!1)}function Mn(){qn.clear(),wt&&(ps(0,!1),ps(1,!1)),ps(Nn,!1),I.traction=!1,De.forEach(n=>{n.closed=!1,n.depth=0,n.squeeze=0,n.twist=0}),ln=null}function gu(n){n!==Je&&(ps(Nn,!1),Je=n),oa()}function St(n,e,t=!1){let i=De[n];t&&(i.follow=null),t&&I.started&&!Re.demo&&(I.travel[n]+=ut(e,i.goal)),i.goal=e}var ex="";function ro(n=!1){if(!Kt)return;let e=[I.serial,I.driver,I.drainMode].join("-");(e!==ex||n)&&(Je=I.preferred,ex=e,De.forEach((t,i)=>{t.name=I.instructions[i],I.hand[i]||(t.depth=0)}))}function VM(){let n=I.handles,e=Re.mode!=="mouse";if(I.draining||I.drainMode){Je=0,St(0,I.poolPoint);return}if(!I.inSeam){if(I.device){let r=n.filter(o=>!I.hand.some(l=>l?.grip?.id===o.id)),a=[...r.filter(o=>!si(o)),...r.filter(si)];!e&&a.length&&De[Je].name!==a[0].tool&&(Je=1-Je);for(let o of e?[0,1]:[Je]){if(I.hand[o])continue;let l=a.find(c=>c.tool===De[o].name);l&&(St(o,l.point.slice()),a.splice(a.indexOf(l),1))}return}let s=n.filter(r=>I.phase==="close"?r.value>.15:r.value<.8)[0]||n[0];e&&n.length===2?n.forEach((r,a)=>{I.hand[a]||St(a,r.point)}):s&&!I.hand[Je]&&St(Je,s.point);return}if(!I.working){Xn("\u6CBF\u4EFB\u4E00\u4FA7\u7684\u7EC4\u7EC7\u8FB9\u7F18\u81EA\u9009\u843D\u70B9");return}Je=I.driver;let t=I.support;I.hand[Je]||St(Je,I.strandEnd.slice()),I.hand[t]||(I.stage===1&&I.working.b&&St(t,I.catchPoint),I.stage>=3&&St(t,I.leftTail))}function GM(){if(!I.done){if(Re.demo&&Rn(),Kt)return VM();if(wt){if(!I.working){Xn("\u843D\u70B9\u7531\u4F60\u51B3\u5B9A\u3002\u6CBF\u4EFB\u4E00\u8FB9\u7F18\u6309\u4F4F\uFF0C\u62D6\u5230\u53E6\u4E00\u8FB9\u540E\u677E\u5F00\u3002");return}I.hand[1]||(Je=1,De[1].depth=0,De[1].name="needle",St(1,I.strandEnd.slice())),I.stage>=3&&!I.hand[0]&&(De[0].name="grasp",De[0].depth=0,St(0,I.leftTail));return}I.searching&&(I.incident.revealed=!0,I.hints++,I.events.push({title:"\u4F7F\u7528\u5B9A\u4F4D\u63D0\u793A",time:I.elapsed,hint:!0}),mr()),I.step.kind==="identify"&&!Re.labels&&(Re.labels=!0,la()),gu(I.step.side),De[Je].name=I.step.tool,De[Je].depth=0,St(Je,I.target),it&&(De[Je].follow=I.index),I.canSupport&&qn.owns(0)&&!I.traction&&(De[0].depth=0,De[0].name=I.supportTool||"grasp",St(0,I.supportPoint)),oa()}}function ix(){if(I.done){vu();return}let{step:n}=I;I.canSupport&&(De[0].name=I.supportTool||"grasp"),it&&["review","avalve","entrance","cinch0","appose"].includes(n.kind)&&!De[0].tracked&&St(0,sa[0]),it&&n.kind==="liftP2"&&!De[1].tracked&&St(1,sa[1]),Je=n.side,De[Je].name=n.tool,De[Je].depth=0,!it&&!I.incident&&I.index===1&&(De[0].tracked||St(0,[-.45,.46,1.22]),De[1].tracked||St(1,[1.39,.18,1.55])),n.kind==="open"&&!De[0].tracked&&St(0,I.supportPoint),n.kind==="bag"&&St(0,[-2.68,.35,1.47]),n.kind==="clean"&&St(1,[1.69,.51,1.03]),n.kind==="extract"&&St(0,[-2.64,-.12,1.52]),Re.demo&&(bl=0,tp=De[Je].pos.slice(),np=De[0].pos.slice()),mr()}function mr(){let n=I.step,e=qn.owns(0);if(G("#keyGuide").hidden=!e||Re.demo||I.done,G("#rightKeys").hidden=Re.mode!=="keyboard",G("#phaseId").textContent="\u9636\u6BB5 "+Tr(n.phase+1)+" / "+Tr(no.length),G("#phaseName").textContent=no[n.phase],G("#segments").innerHTML=no.map((t,i)=>'<span class="'+(i<=n.phase?"filled":"")+'"></span>').join(""),G("#title").textContent=I.done?"\u5DF2\u5B8C\u6210\u7EC3\u4E60":n.title,G("#hint").textContent=I.done?"\u70B9\u51FB\u67E5\u770B\u672C\u6B21\u590D\u76D8\u3002":Re.demo&&n.kind==="identify"?"\u89C2\u5BDF\u4E24\u6761\u5206\u652F\u4E0E\u65C1\u4FA7\u4E3B\u80C6\u7BA1\u7684\u4F4D\u7F6E\u3002":n.hint,G("#taskMeta span").textContent=Re.demo?"\u6F14\u793A\u4E2D":I.done?"\u7EC3\u4E60\u7ED3\u675F":"\u5F53\u524D\u4EFB\u52A1",G("#inputHint").hidden=Re.demo||I.done,!I.done){let t=G("#inputHint"),i=n.path.length>1?"\u6309\u4F4F\u62D6\u52A8":n.hold?n.tool==="suction"?"\u6309\u4F4F\u5438\u5F15":"\u6309\u4F4F\u64CD\u4F5C":"\u5355\u51FB\u64CD\u4F5C";t.replaceChildren(ji(Nt.on?"Hand":"Mouse"),Nt.on?n.path.length>1?"\u634F\u5408\u62D6\u52A8":"\u634F\u5408\u64CD\u4F5C":i);let s=document.createElement("span");s.textContent="\xB7";let r=document.createElement("kbd");r.textContent="F",qn.owns(n.side)&&t.replaceChildren(ji("Keyboard"),n.side?"Enter \u64CD\u4F5C \xB7 \u65B9\u5411\u952E\u79FB\u52A8":"\u7A7A\u683C\u64CD\u4F5C \xB7 WASD \u79FB\u52A8"),t.append(s,r,I.searching?"\u663E\u793A\u4F4D\u7F6E":"\u5BF9\u51C6\u76EE\u6807"),I.searching?G("#hint").textContent="\u89C2\u5BDF\u5F02\u5E38\u4FE1\u53F7\uFF0C\u627E\u5230\u6E90\u5934\u5E76\u6309\u4F4F\u3002\u6309 F \u53EF\u8BF7\u6C42\u5B9A\u4F4D\u63D0\u793A\u3002":I.paired&&!I.assisted&&!Re.demo&&!I.sewing&&(G("#hint").textContent="\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\u3002"+n.hint)}G("#live").hidden=!Re.demo,bo("#demo",Re.demo?"Hand":"CirclePlay",Re.demo?"\u63A5\u7BA1\u64CD\u4F5C":"\u89C2\u770B\u6F14\u793A"),oa()}function oa(){De.forEach((n,e)=>{let t=G(e?"#right":"#left");t.classList.toggle("chosen",Je===e),t.querySelector(".select").setAttribute("aria-pressed",Je===e),t.dataset.tool!==n.name&&(t.dataset.tool=n.name,t.querySelector(".thumb").innerHTML=rm(n.name,e),t.querySelector("strong").textContent=tx[n.name]);let i=n.closed||n.closure>.65,s=i?n.name==="grasp"?"\u5939\u6301\u4E2D":"\u64CD\u4F5C\u4E2D":n.name==="grasp"||n.name==="clip"||n.name==="scissors"?"\u5F20\u5F00":"\u5C31\u7EEA";!wt&&!i&&e===Je&&!I.done&&ut(n.pos,I.target)<.265&&(s="\u5DF2\u5BF9\u51C6"),e===0&&I.traction&&(s=I.sewing&&I.stitchStage?"\u5939\u4F4F\u7EBF\u5C3E":"\u7275\u5F15\u4E2D"),I.sewing&&I.stitchStage&&e===0&&I.assisted&&!Re.demo&&(s="\u8F85\u52A9\u5939\u7EBF"),e===1&&I.sewing&&I.held&&(s=["\u6301\u9488\u4E2D","\u7ED5\u7EBF\u4E2D","\u6536\u7D27\u4E2D"][I.stitchStage]),n.name==="stabilizer"&&(i||I.stable>.5)&&(s=I.stable>.5?"\u5C40\u90E8\u7A33\u5B9A":"\u652F\u6491\u4E2D"),wt&&I.hand[e]&&(s={brace:"\u5C40\u90E8\u7275\u5F15",device:"\u64CD\u4F5C\u4E2D",receive:"\u5171\u540C\u6301\u9488",control:"\u64CD\u4F5C\u4E2D",support:"\u7EC4\u7EC7\u7275\u5F15",tail:"\u5939\u4F4F\u7EBF\u5C3E",needle:"\u6301\u9488\u5F15\u7EBF",drain:"\u5438\u5F15\u4E2D"}[I.hand[e].kind]),wt&&e===(I.support??0)&&I.assisted&&[3,4].includes(I.stage)&&!I.hand[e]&&(s="\u8F85\u52A9\u5939\u7EBF"),Kt&&I.inSeam&&!I.hand[e]&&e===I.driver&&!I.drainMode&&(s="\u4E3B\u63A7 \xB7 "+(I.stage<3?"\u6301\u9488":"\u957F\u7EBF")),n.tracked&&(s+=" \xB7 "+Math.round(n.roll*180/Math.PI)+"\xB0"),n.depth&&(s+=" "+(n.depth>0?"+":"")+Math.round(n.depth*10));let r=wt&&I.stage===4?Y(I.force/1.18):wt&&I.hand[e]?.kind==="support"?Y(ut(I.hand[e].start,I.hand[e].p)/.87):I.sewing&&I.stitchStage===2?I.loads.force:e===0&&I.traction?Y(ut(I.shift,[0,0,0])/.4):n.closure,a=Math.round(r*100)+"%";t.style.getPropertyValue("--pressure")!==a&&t.style.setProperty("--pressure",a);let o=t.querySelector("small");o.textContent!==s&&(o.textContent=s)})}function la(){G("#guide").setAttribute("aria-pressed",Re.guide),G("#labels").setAttribute("aria-pressed",Re.labels),document.body.classList.toggle("clean",Re.hidden),G("#restore").hidden=!Re.hidden}function ip(n){Mn(),wl=n,G("#resume").hidden=!n,G("#pause").title=n?"\u7EE7\u7EED (P)":"\u6682\u505C (P)",bo("#pause",n?"Play":"Pause")}function so(n=0,e=!1){Mn(),aa(),G("#summary").close(),na=0,G("#toast").hidden=!0,I.reset(n),Pn.reset(),Tl(),I.challenge=ni.get("challenge")==="1",I.practiceLeak=!it&&ni.get("incident")==="1",it&&e&&!wt&&(I.tracers=!0,G("#flow").setAttribute("aria-pressed","true")),wt&&G("#flow").setAttribute("aria-pressed","false"),it&&G("#compareValve").setAttribute("aria-pressed","false"),Kt&&(I.assisted=!e&&Re.mode==="mouse"),Re.demo=e,I.playing=e,bl=0,jd=!0,De.forEach((t,i)=>Object.assign(t,{pos:sa[i].slice(),goal:sa[i].slice(),follow:null,wrist:0,name:it?i?I.topic.right:I.topic.left:i?"hook":"grasp",closure:0})),!it&&n>0&&n<=3&&(De[0].pos=De[0].goal=[-1.15,.14,1.04]),e&&(I.started=!0),Kt&&n>0&&($p(I,I.route[n],De),Xn("\u63A5\u7EED\u6F14\u793A\u8FDB\u5EA6 \xB7 \u6B64\u524D\u6B65\u9AA4\u7531\u6A21\u62DF\u5B8C\u6210")),ip(!1),ix(),ro(!0),la()}function Rn(){Re.demo&&(Re.demo=!1,I.playing=!1,Mn(),wt?(Je=I.driver??1,Kt&&(I.assisted=Re.mode==="mouse",ro(!0)),I.working&&St(Je,I.strandEnd.slice())):!I.done&&I.step.path.length>1&&I.fraction>0&&St(Je,I.target),mr(),Xn("\u5DF2\u63A5\u7BA1\uFF0C\u5F53\u524D\u8FDB\u5EA6\u5DF2\u4FDD\u7559",!1,1350))}function HM(n){let e=I.step;bl+=n;let t=Y(bl/(I.sewing?mm[I.stitchStage]:e.seconds)),i=l=>(l=Y(l),l*l*(3-2*l)),s=e.path.length>1?.27:.48,r=i(Y((t-s)/(.95-s)));(e.path.length>1||e.hold)&&(I.fraction=r*(e.tune?e.center:1));let a=De[Je];a.closed=t>=s&&t<.96;let o=ke(tp,I.target,i(Y(t/s)));if(I.sewing&&t<s&&(o[2]+=.43*Math.sin(Math.PI*t/s)),St(Je,o),a.pos=o,I.sewing){let l=Math.sin(Math.PI*t),c=I.supportPoint;I.traction=t>=.2;let f=I.stitchStage?Er(I.stitchIndex,I.stitchStage===2?I.fraction:0):[c[0]-.23*l,c[1]+.078*l,c[2]+.144*l],u=ke(np,f,i(t/.22));t<.22&&(u[2]+=.37*Math.sin(Math.PI*t/.22)),St(0,u),De[0].closed=I.traction,De[0].roll=-.44*l,a.roll=.64*Math.sin(Math.PI*I.fraction)}e.kind==="lift"&&St(1,ke(sa[1],[1.39,.18,1.55],I.fraction)),t>=1&&(a.closed=!1,I.sewing?ra(I.nextStage()):ra(I.advance(!0)))}function ra(n){if(n.detached&&(Nn=null,De[Je].closed=!1),n.advanced&&(De.forEach(e=>{e.follow=null,e.closed=!1}),I.traction=!1),(n.transition||n.advanced&&it==="septum")&&(De.forEach(e=>{e.closed=!1,e.follow=null}),I.traction=!1,Nn=null,n.transition)){Je=1,bl=0,tp=De[1].pos.slice(),np=De[0].pos.slice(),!Re.demo&&qn.owns(0)&&St(0,I.supportPoint),mr();return}n.advanced?(Nn=null,De[Je].closure=1,De[Je].closed=!1,ix()):n.message&&Xn(n.message,n.risk)}function xu(n,e=!1){if(ti())return;Re.demo&&Rn();let t=De[n];if(t.closed=!0,wt){I.down(n,t.goal,t.name,t.roll,e?t.gestureDepth||0:t.depth),I.hand[n]||(t.closed=!1);return}if(n===0&&I.canSupport&&t.name===(I.supportTool||"grasp")){!I.gripSupport(t.goal)&&e&&Xn(it?"\u5DE6\u624B\u5668\u68B0\u9760\u8FD1 L \u6807\u8BB0\u540E\u518D\u634F\u5408":"\u5DE6\u94B3\u9760\u8FD1\u80C6\u56CA\u9888\u540E\u518D\u634F\u5408\uFF0C\u53EF\u6301\u7EED\u7275\u5F15");return}if(Nn!==null||e&&n!==Je)return;qn.owns(n)&&n===I.step.side&&(Je=n);let i=I.press(t.goal,n,t.name,e);i.holding&&(Nn=n),ra(i)}function vu(){let n=Re.demo;if(Re.demo=!1,I.playing=!1,Re.hidden=!1,la(),Mn(),mr(),G("#finish").textContent=n?"\u6F14\u793A\u7ED3\u675F":"\u7EC3\u4E60\u590D\u76D8",!wt&&it&&!n&&I.start===0&&!I.demoSteps){try{localStorage.setItem("lab-v15-"+it,"1")}catch{}let s=G("#cards .current em");s&&!s.textContent.includes("\u5DF2\u7EC3")&&(s.textContent+=" \xB7 \u5DF2\u7EC3")}let e=I.events.filter(s=>!s.error&&!s.demo&&!s.hint).length,t=wt?[["\u7528\u65F6",yo(I.elapsed)],["\u81EA\u9009\u9488\u811A",I.manual.length],["\u6F14\u793A\u9488\u811A",I.demoSteps],["\u635F\u4F24",I.risks]]:[["\u7528\u65F6",yo(I.elapsed)],["\u624B\u52A8\u64CD\u4F5C",e],["\u6F14\u793A\u64CD\u4F5C",I.demoSteps],["\u5904\u7406\u5F02\u5E38",I.repairs.length]];G("#stats").innerHTML=t.map(([s,r])=>"<div><strong>"+r+"</strong><small>"+s+"</small></div>").join("");let i=I.repairs.length?"\u5DF2\u590D\u67E5 "+I.repairs.length+" \u5904\u5F02\u5E38":"\u672A\u89E6\u53D1\u5F02\u5E38";if(G("#report").textContent=i+" \xB7 \u504F\u5DEE "+I.errors+" \u6B21 \xB7 \u5B9A\u4F4D\u63D0\u793A "+I.hints+" \u6B21",wt){let s=I.m.zoneSeal.map(o=>Math.round(o*100)+"%"),r=I.spec.both?"\u540E\u53F6\u8D34\u5408 "+s[0]+" \xB7 \u524D\u53F6\u8D34\u5408 "+s[1]:"\u8D34\u5408 "+s[0],a=I.report.count?" \xB7 \u5E73\u5747\u9488\u811A\u8D28\u91CF "+Math.round(I.report.quality*100)+"%":"";G("#report").textContent=r+a+" \xB7 \u6B8B\u4F59\u4FE1\u53F7 "+Math.round(I.residual*100)+"% \xB7 \u4EC5\u4E3A\u6A21\u578B\u53CD\u9988"}Kt&&(G("#report").textContent=I.finalReport+" \xB7 \u4EC5\u4E3A\u6A21\u578B\u53CD\u9988",I.aborted&&(G("#finish").textContent="\u63D0\u524D\u7ED3\u675F \xB7 \u7EC3\u4E60\u590D\u76D8")),G("#log").innerHTML=I.events.map(s=>'<div class="'+(s.error?"error":"")+'"><time>'+yo(s.time)+"</time>"+(s.demo?"\u6F14\u793A \xB7 ":"")+s.title+"</div>").join(""),na=performance.now()+680}var Nt=new uu(G("video"),G("#landmarks"),()=>Je,qM,(n,e)=>{let t=n==="off";G("#preview").hidden=t,G("#camera").setAttribute("aria-pressed",!t),bo("#camera",t?"Video":"VideoOff",t?"\u5F00\u542F\u6444\u50CF\u5934":"\u5173\u95ED\u6444\u50CF\u5934"),G("#camStatus").textContent={starting:"\u7B49\u5F85\u6444\u50CF\u5934\u6388\u6743",loading:"\u6B63\u5728\u52A0\u8F7D\u6A21\u578B",ready:"\u7B49\u5F85\u53CC\u624B"}[n]||"",n==="ready"&&(Nt.gestures.locked=G("#dualLock").checked,Nt.gestures.gain=Number(G("#sensitivity").value),WM()),t&&(Re.mode==="camera"&&sp(Ml),G("#device").hidden=!0,De.forEach(i=>{i.tracked=!1,i.pinched=!1}),Mn(),e&&Xn(e+"\uFF0C\u53EF\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807",!1,4500)),mr()});async function WM(){let n=Nt.generation;try{let e=(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="videoinput");if(n!==Nt.generation||e.length<2)return;let t=G("#device");t.replaceChildren(...e.map((i,s)=>new Option(i.label||"\u6444\u50CF\u5934 "+(s+1),i.deviceId))),t.value=Nt.stream.getVideoTracks()[0].getSettings().deviceId,t.hidden=!1}catch{}}G("#device").onchange=()=>{let n=G("#device").value;Nt.stop(),Nt.start(n)};function qM(n){let e=n.filter(Boolean).length;it&&!Re.demo&&(!I.held||e===2)&&(I.assisted=!Nt.gestures.locked&&e<2);let t=Nt.gestures,i=e===2?"\u53CC\u624B\u8FFD\u8E2A\u4E2D":e===1?t.locked?"\u5355\u4FA7\u5165\u955C":"\u5355\u624B\u8FFD\u8E2A\u4E2D":"\u7B49\u5F85\u53CC\u624B";G("#camStatus").textContent!==i&&(G("#camStatus").textContent=i);let s=n.map((o,l)=>o?.closed?l?"\u53F3":"\u5DE6":"").join(""),r=wt&&e?I.stage>=3?"\u5DE6\u624B\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u624B\u7ED5\u7EBF\u548C\u5BF9\u62C9":"\u5DE6\u624B\u53EF\u4EFB\u610F\u5939\u6301\u8FB9\u7F18\uFF0C\u53F3\u624B\u634F\u5408\u5E26\u52A8\u5F27\u9488":I.sewing&&I.stitchStage&&e===2?"\u5DE6\u94B3\u5939\u7262\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u6CBF\u865A\u7EBF\u79FB\u52A8":e===0?"\u624B\u638C\u671D\u5411\u955C\u5934\uFF0C\u5F20\u5F00\u62C7\u6307\u548C\u98DF\u6307":I.traction?it==="coronary"?"\u5DE6\u624B\u8C03\u8282\u7A33\u5B9A\u5668\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u94B3\u4FDD\u6301\u7275\u5F15\uFF0C\u53F3\u624B\u53EF\u72EC\u7ACB\u64CD\u4F5C":e===2&&I.canSupport?it==="coronary"?"\u5DE6\u624B\u634F\u5408\u8C03\u6574\u4F4D\u7F6E\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u624B\u634F\u5408\u7275\u5F15\uFF0C\u53F3\u624B\u6267\u884C\u5F53\u524D\u64CD\u4F5C":s?s+"\u4FA7\u5DF2\u634F\u5408 \xB7 \u5F20\u5F00\u624B\u6307\u677E\u5F00":"\u8F6C\u8155\u65CB\u8F6C\u5668\u68B0 \xB7 \u6309 K \u6821\u51C6";if(G("#camTip").textContent!==r&&(G("#camTip").textContent=r),ti()||Re.demo||ln){De.forEach((o,l)=>{o.pinched=!!n[l]?.closed});return}let a=I.step;n.forEach((o,l)=>{if(!o)return;let c=De[l];(o.returning||!c.tracked)&&(ps(l,!1),c.pinched=o.closed),c.tracked=!0,c.seen=performance.now(),c.squeeze=o.squeeze,c.twist=o.roll;let f=l===0&&I.canSupport&&c.name===(I.supportTool||"grasp"),u=f?I.supportPoint:I.target;c.gestureDepth=o.depth;let d=(wt||f||l===Je?u[2]:1.36)+o.depth,h=Pn.pointFromVideo(o.u,o.v,d),m=ut(h,u);if(f&&!I.traction&&(m<.32||it==="coronary"))h=u;else if(!wt&&!f&&l===Je&&I.step.kind!=="identify"&&!I.held&&m<.34){let x=Y((.34-m)/.15);h=ke(h,u,x)}St(l,h,!0),c.pinched!==o.closed&&(c.pinched=o.closed,o.closed&&(wt||a===I.step)&&xu(l,!0),o.closed||ps(l))})}function aa(){Tn(".panel").forEach(n=>n.hidden=!0),G("#scope").classList.remove("on")}function mu(n){let e=!nx(n);return aa(),G(n).hidden=!e,n==="#lens"&&G("#scope").classList.toggle("on",e),Mn(),e}function Qd(n,e,t,i){let s=document.createElement("button");if(s.className="option"+(e?" active":""),i){let r=document.createElement("span");r.textContent=i,s.append(r)}return s.append(n),e&&s.append(ji("Check")),s.onclick=()=>{aa(),t()},s}function XM(n){if(Kt){Xn("\u5668\u68B0\u968F\u672F\u91CE\u5207\u6362\uFF0C\u7F1D\u5408\u9636\u6BB5\u6309 V \u5207\u6362\u5438\u5F15\u5668");return}let e=G("#picker");if(nx("#picker")&&e.dataset.side===String(n)){aa();return}aa(),mu("#picker"),e.dataset.side=n,e.style.left=n?"auto":"var(--gap)",e.style.right=n?"var(--gap)":"auto",e.innerHTML="<h4>"+(n?"\u53F3":"\u5DE6")+"\u624B\u5668\u68B0</h4>";for(let[t,i]of Object.entries(tx))wt&&(n===0?t==="needle":t!=="needle")||e.append(Qd(i,t===De[n].name,()=>{Rn(),gu(n),De[n].name=t,oa()},I.step.tool===t&&I.step.side===n?"\u63A8\u8350":"\u2014"))}function Tl(){for(let n of Tn("#lens input")){let e=n.dataset.prop,t=Pn.options[e];n.value=t,n.previousElementSibling.textContent=e==="roll"?Math.round(t*180/Math.PI)+"\xB0":e==="zoom"?t.toFixed(2)+"\xD7":Math.round(t*100)+"%"}G("#zoomReadout").textContent=Pn.options.zoom.toFixed(1)+"\xD7"}G("#phase").onclick=()=>{if(Kt){if(!mu("#phases"))return;let e=G("#phases");e.innerHTML="<h4>\u5206\u6BB5\u7EC3\u4E60 \xB7 \u9009\u62E9\u540E\u4ECE\u6F14\u793A\u72B6\u6001\u91CD\u5F00</h4>",no.forEach((t,i)=>e.append(Qd(t,i===I.step.phase,()=>so(i,Re.demo),Tr(i+1)))),e.querySelector(".active")?.scrollIntoView({block:"center"});return}if(wt){G("#scenes").click();return}if(!mu("#phases"))return;let n=G("#phases");n.innerHTML="<h4>\u4ECE\u6240\u9009\u9636\u6BB5\u91CD\u65B0\u7EC3\u4E60</h4>",no.forEach((e,t)=>n.append(Qd(e,t===I.step.phase,()=>so(t),Tr(t+1))))};var Ml=Re.mode;function sp(n){Re.mode=Ml=n,G("#mode").value=n,it&&(I.assisted=n==="mouse")}function rp(n){Re.demo&&Rn(),Mn(),Nt.on&&n!=="camera"&&Nt.stop(),De.forEach(e=>{e.follow=null,e.wrist=0,e.closed=!1}),Je=I.step.side,n==="camera"?(Re.mode="camera",G("#mode").value="camera",Nt.on||Nt.start()):(sp(n),I.canSupport&&qn.owns(0)&&St(0,I.supportPoint)),mr(),Ai.focus({preventScroll:!0})}sp(Re.mode);G("#mode").onchange=n=>rp(n.target.value);G("#camera").onclick=()=>rp(Nt.on?Ml:"camera");G("#calibrate").onclick=()=>Xn(Nt.calibrate()?"\u5DF2\u6821\u51C6\uFF0C\u79FB\u52A8\u624B\u638C\u63A7\u5236\u5668\u68B0":"\u8BF7\u5148\u5C06\u624B\u638C\u653E\u5165\u955C\u5934");G("#dualLock").onchange=n=>{Nt.gestures&&(Nt.gestures.locked=n.target.checked),n.target.blur()};G("#sensitivity").oninput=n=>{let e=Number(n.target.value);Nt.gestures&&(Nt.gestures.gain=e),G("#gain").textContent=e.toFixed(1)+"\xD7"};G("#sensitivity").onchange=n=>n.target.blur();G("#guide").onclick=()=>{Re.guide=!Re.guide,la()};G("#labels").onclick=()=>{Re.labels=!Re.labels,la()};G("#scope").onclick=()=>{Tl(),mu("#lens")};G("#hide").onclick=G("#restore").onclick=()=>{Re.hidden=!Re.hidden,la()};G("#reset").onclick=G("#restart").onclick=()=>so();G("#replay").onclick=()=>so(0,!0);G("#pause").onclick=G("#resume").onclick=()=>{I.done?G("#summary").showModal():ip(!wl)};G("#demo").onclick=()=>Re.demo?Rn():so(Kt?Math.max(0,I.route.indexOf(ni.get("from"))):ni.has("phase")?I.start:0,!0);G("#take").onclick=Rn;G("#help").onclick=()=>{Mn(),G("#manual").showModal()};G("#recenter").onclick=()=>{Pn.reset(),Tl()};G("#fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Xn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")}};document.onfullscreenchange=()=>bo("#fullscreen",document.fullscreenElement?"Minimize":"Maximize");Tn(".dismiss").forEach(n=>n.onclick=()=>n.closest("dialog").close());Tn(".select").forEach((n,e)=>n.onclick=()=>{Rn(),gu(e)});Tn(".swap").forEach((n,e)=>n.onclick=()=>XM(e));Tn("#lens input").forEach(n=>n.oninput=()=>{Pn.options[n.dataset.prop]=Number(n.value),Tl()});document.addEventListener("pointerdown",n=>{n.target.closest(".panel,#phase,.swap,#scope,#scenes")||(G(".panel:not([hidden])")&&n.target===Ai&&(n.stopPropagation(),n.preventDefault()),aa())},!0);function Sl(n,e){let t=Pn.rect(),i=De[e],s=Pn.world(n.clientX-t.left,n.clientY-t.top,(wt||I.step.side===e?I.target[2]:1.1)+i.depth);St(e,s,!0),wt&&I.hand[e]&&I.motion(e,s,i.roll,i.depth)}Ai.oncontextmenu=n=>n.preventDefault();Ai.onpointerdown=n=>{if(I.done){na=0,G("#summary").showModal();return}if(ti())return;let e=n.button===2||n.altKey;if(Ai.setPointerCapture(n.pointerId),!e&&Re.demo){Rn();return}!e&&qn.owns(Je)||(ln={id:n.pointerId,x:n.clientX,y:n.clientY,i:Je,orbit:e},e||(Sl(n,Je),xu(Je)))};Ai.onpointermove=n=>{if(!ti())if(ln?.orbit){let e=Pn.options;e.yaw=Y(e.yaw+(ln.x-n.clientX)*.003,-.63,.63),e.pitch=Y(e.pitch+(n.clientY-ln.y)*.003,-.54,.54),ln.x=n.clientX,ln.y=n.clientY}else!Re.demo&&!qn.owns(Je)&&(!De[Je].tracked||ln)&&Sl(n,ln?.i??Je)};function YM(n){!ln||n.pointerId!==ln.id||(ln.orbit||(wt&&n.type==="pointerup"&&Sl(n,ln.i),n.type==="pointerup"&&Nn===ln.i&&(Sl(n,ln.i),ra(I.move(De[ln.i].goal,0))),ps(ln.i,n.type==="pointerup")),ln=null)}Ai.onpointerup=Ai.onpointercancel=Ai.onlostpointercapture=YM;Ai.addEventListener("wheel",n=>{if(n.preventDefault(),ti())return;let e=De[Je];n.shiftKey?(e.depth=Y(e.depth-(n.deltaY||n.deltaX)*.002,-.65,1.25),Sl(n,Je)):(Pn.options.zoom=Y(Pn.options.zoom*Math.exp(-n.deltaY*.0016),.82,1.65),Tl())},{passive:!1});var ZM={KeyG:"#guide",KeyA:"#labels",KeyB:"#labels",KeyP:"#pause",KeyH:"#hide",KeyR:"#reset",KeyC:"#scope",Slash:"#help"};document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||G("dialog[open]")||["INPUT","SELECT"].includes(n.target.tagName))return;if(n.code==="Space"&&n.preventDefault(),n.repeat){n.code==="Enter"&&Re.mode==="keyboard"&&n.preventDefault();return}if(n.code==="Escape"){aa(),Re.hidden=!1,la();return}if(Kt&&!ti()&&n.code==="KeyY"){n.preventDefault(),Rn(),I.swapHands(),ro(!0);return}if(Kt&&!ti()&&n.code==="KeyN"){n.preventDefault(),G("#continueLine").click();return}if(wt&&!ti()&&["KeyT","KeyV","Backspace"].includes(n.code)){n.preventDefault();let t=G(n.code==="KeyT"?"#inspect":n.code==="KeyV"?"#suck":"#remove");t.hidden||t.click();return}if(n.code==="KeyM"){rp(Kd[(Kd.indexOf(Re.mode)+1)%3]);return}if(!ti()&&(n.code.startsWith("Shift")&&qn.modifier(n.code,!0),qn.key(n.code,!0))){n.preventDefault();return}let e=ZM[n.code];if(e){G(e).click();return}ti()||(n.code==="Space"&&xu(Je),(n.code==="Digit1"||n.code==="Digit2")&&(Rn(),gu(n.code==="Digit1"?0:1)),n.code==="KeyF"&&GM(),n.code==="KeyK"&&Nt.on&&G("#calibrate").click())});document.addEventListener("keyup",n=>{n.code.startsWith("Shift")&&qn.modifier(n.code,!1),!qn.key(n.code,!1)&&n.code==="Space"&&ps(Nn??Je)});window.addEventListener("blur",()=>{Mn()});window.addEventListener("pagehide",()=>{Nt.on&&Nt.stop()});document.addEventListener("visibilitychange",()=>{$d=performance.now(),document.hidden&&(Mn(),Nt.on&&Nt.stop("\u9875\u9762\u5207\u5230\u540E\u53F0\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"),I.started&&!I.done&&!wl&&ip(!0))});function sx(n){let e=Y((n-$d)*.001,0,.1);if($d=n,na&&n>=na&&(na=0,I.done&&!G("#summary").open&&G("#summary").showModal()),!ti()){Jd+=e,_p(I,e),it&&I.stepTime(e),I.started&&(I.elapsed+=e);for(let[i,s]of De.entries())s.tracked&&n-s.seen>255&&(s.tracked=!1,s.pinched=!1,s.twist=0,s.squeeze=0,ln||ps(i,!1),i===0&&I.canSupport&&St(0,I.supportPoint));if(Re.demo||qn.tick(e,Nn),!wt&&it&&!Re.demo&&De[Je].follow===I.index&&St(Je,I.target),wt){if(Re.demo&&Kt?(I.assisted=!1,Bu(I,e,De),I.interrupted&&(I.interrupted=!1,Rn())):Re.demo?lm(I,e,De):De.forEach((i,s)=>I.motion(s,i.goal,i.roll,i.tracked?i.gestureDepth:i.depth)),I.simulate(e),Kt){ro();for(let[i,s]of De.entries())s.closed=!!I.hand[i];if(I.assisted&&!Re.demo&&!I.drainMode&&!I.hand[I.support]&&I.inSeam){let i=De[I.support];I.stage===1&&I.working.b&&(i.goal=I.catchPoint,i.closed=!0),I.stage>=3&&I.stage<=4&&(i.goal=I.leftTail,i.closed=!0)}}else I.stage>=3&&I.stage<=4&&I.assisted&&!I.hand[0]&&!Re.demo&&De[0].name==="grasp"?(De[0].goal=I.leftTail,De[0].closed=!0):!Re.demo&&!I.hand[0]&&(De[0].closed=!1);!Kt&&!Re.demo&&!I.hand[1]&&(De[1].closed=!1),I.done&&vu()}else Re.demo?HM(e):Nn!==null&&ra(I.move(De[Nn].goal,e))}if(De.forEach((i,s)=>{let r=s===0&&i.name===(I.supportTool||"grasp")&&I.canSupport&&!i.tracked&&Je!==0&&(!qn.owns(0)||Re.demo)&&!(Re.demo&&I.sewing);r&&!I.traction&&!ti()&&!(Re.demo&&I.sewing)&&St(0,I.sewing&&I.stitchStage===2&&I.assisted?Er(I.stitchIndex,I.fraction):I.supportPoint),i.pos=ke(i.pos,i.goal,1-Math.exp(-e*(i.tracked?29:42))),i.roll+=((i.tracked?i.twist:i.wrist||0)-i.roll)*(1-Math.exp(-23*e));let a=i.tracked&&!Re.demo?i.squeeze:0;i.closure+=((i.closed||r?1:a)-i.closure)*(1-Math.exp(-30*e))}),!wt&&!ti()&&I.tension(De[0].pos,e,De[1]),Pn.frame(I,wl?0:e,Jd,De,jd,Re.demo),jd=!1,zM(I,De,Je,Re,Jd),wt){let i=jp(I,Re,De);i&&!Re.demo&&Xn(i,!0,1900)}else it&&rx(),JM();let t=yo(I.elapsed);G("#timer time").textContent!==t&&(G("#timer time").textContent=t),oa(),requestAnimationFrame(sx)}var ep=[...Object.entries(pa).map(([n,e])=>[n,e.name,e.desc,e.group,e.type,mh(n).length]),["biliary","\u8179\u8154\u955C\u80C6\u56CA\u5207\u9664\u672F","\u7275\u62C9\u3001\u5206\u79BB\u4E0E\u5939\u95ED\u3002\u9510\u5668\u89E6\u53CA\u56CA\u58C1\u65F6\u4F1A\u5916\u6EA2\u80C6\u6C41\u3002","\u8179\u8154\u955C","\u809D\u80C6",19]];for(let n of["\u5168\u90E8","\u5FC3\u810F\u5916\u79D1","\u7ECF\u5BFC\u7BA1\u4ECB\u5165","\u8179\u8154\u955C"]){let e=document.createElement("button");e.textContent=n,e.setAttribute("aria-pressed",n==="\u5168\u90E8"),e.onclick=()=>{Tn("#filters button").forEach(t=>t.setAttribute("aria-pressed",t===e)),Tn("#cards a").forEach(t=>t.parentElement.hidden=n!=="\u5168\u90E8"&&!n.endsWith(t.dataset.group))},G("#filters").append(e)}var ia=(n,e=!0)=>new URL((du.pathname==="/"?"try/play":"")+"?scene="+n+(e&&["coronary","mitral"].includes(n)?"&guided=1":"")+(Ml==="mouse"?"":"&mode="+Ml),du).href;for(let[n,e,t,i,s,r]of ep){let a=document.createElement("a");a.href=ia(n),a.addEventListener("click",()=>{a.href=ia(n)});let o=!wt&&(it||"biliary")===n;a.dataset.group=i;let l="";try{localStorage.getItem("lab-v15-"+n)==="1"&&(l=" \xB7 \u5DF2\u7EC3")}catch{}a.innerHTML='<img alt="" src="'+du.pathname+"scenes/"+n+'.jpg?v=15"><em>'+i+" / "+s+" \xB7 "+r+" \u9879"+l+"</em><strong>"+e+(o?" \xB7 \u5F53\u524D":"")+"</strong><span>"+t+"</span>",o&&(a.classList.add("current"),a.onclick=u=>{u.preventDefault(),G("#library").close()});let c=document.createElement("article");c.append(a);let f=document.createElement("button");f.append(ji("CirclePlay"),"\u6F14\u793A"),f.setAttribute("aria-label","\u89C2\u770B"+e+"\u6F14\u793A"),f.onclick=()=>location.assign(ia(n)+"&demo=1"+(n==="biliary"?"&incident=1":"")),c.append(f),G("#cards").append(c)}em(I,du,n=>ia(n,!1),io);G("#scenes").onclick=()=>{Mn(),G("#library").showModal()};if(it){let n=I.topic.name;it==="pvi"&&(G("#flow").title="\u663E\u793A\u6A21\u62DF\u6FC0\u52A8\u6CE2\u524D"),G("#scenes span").textContent=n,document.title="Laparo Lab \xB7 "+n,G("#field").setAttribute("aria-label","\u5FC3\u810F\u4E09\u7EF4\u6A21\u578B \xB7 "+n),G("#monitor").hidden=!1,G("#slow").onclick=()=>{I.speed=I.speed===1?.25:1,G("#slow").setAttribute("aria-pressed",I.speed!==1),G("#slow").textContent=I.speed===1?"\u6162\u653E \xD7 0.25":"\u6062\u590D\u539F\u901F \xD7 1"},G("#compareValve").onclick=()=>{I.compare=!I.compare,G("#compareValve").setAttribute("aria-pressed",I.compare),rx()},G("#flow").onclick=()=>{I.tracers=!I.tracers,G("#flow").setAttribute("aria-pressed",String(I.tracers)),I.tracers&&Xn(it==="pvi"?"\u6FC0\u52A8\u4F20\u64AD\u793A\u610F\uFF0C\u4EC5\u8868\u793A\u73AF\u7EBF\u5185\u5916\u7684\u76F8\u5BF9\u53D8\u5316\u3002":"\u793A\u610F\u6D41\u5411\u4E0E\u76F8\u5BF9\u901F\u5EA6\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6D41\u91CF",!1,2400)},G("#rate").oninput=t=>{I.bpm=Number(t.target.value)},G("#rate").onchange=t=>t.target.blur(),G("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u9760\u8FD1 L \u6807\u8BB0\u540E\u634F\u5408\u53EF\u8C03\u8282\u652F\u6491\uFF0C\u53F3\u624B\u72EC\u7ACB\u64CD\u4F5C\u3002\u53EA\u6709\u4E00\u53EA\u624B\u65F6\u53EF\u4F7F\u7528\u81EA\u52A8\u652F\u6491\u3002\u6A21\u62DF\u5FC3\u7387\u53EF\u5728\u5DE6\u4FA7\u8C03\u8282\u3002",G("#next").hidden=!1;let e=ep[(ep.findIndex(t=>t[0]===it)+1)%Object.keys(pa).length];G("#next").textContent="\u4E0B\u4E00\u573A\u666F \xB7 "+e[1],G("#next").onclick=()=>location.assign(ia(e[0]))}if(wt){document.body.classList.add("practice"),G("#freeHelp").hidden=G("#workshop").hidden=!1,G("#compareValve").hidden=G("#challenge").hidden=G("#segments").hidden=!0,G("#phase").title="\u6253\u5F00\u75C5\u4F8B\u5E93",G("#guide").title="\u663E\u793A\u53EF\u64CD\u4F5C\u7EC4\u7EC7\u8FB9\u7F18 (G)",G("#guide span").textContent="\u8FB9\u7EBF";let n=G("#manual p:nth-of-type(1)");n.textContent=n.textContent.replace("F \u5BF9\u51C6\u5F53\u524D\u76EE\u6807","F \u627E\u56DE\u4E0A\u6B21\u653E\u5F00\u7684\u7EBF\u7AEF"),G("#manual .keys span:nth-of-type(6)").textContent="\u91CD\u65B0\u627E\u5230\u7EBF\u7AEF",G("#manual p:last-of-type").textContent="\u70B9\u51FB\u5DE6\u4E0A\u89D2\u53EF\u8FDB\u5165\u75C5\u4F8B\u5E93\u3002\u6F14\u793A\u4E2D\u70B9\u51FB\u300C\u63A5\u7BA1\u64CD\u4F5C\u300D\u4F1A\u4FDD\u7559\u8FDB\u5EA6\u3002\u7EC3\u4E60\u540E\u70B9\u300C\u7EC3\u4E60\u590D\u76D8\u300D\u67E5\u770B\u9488\u811A\u3001\u635F\u4F24\u548C\u6B8B\u4F59\u4FE1\u53F7\u3002",G("#manual p:nth-of-type(2)").textContent="\u81EA\u7531\u7F1D\u5408\u5141\u8BB8\u81EA\u9009\u843D\u70B9\u4E0E\u7ED5\u7EBF\u65B9\u5411\uFF0C\u7EBF\u7AEF\u7531\u4F60\u4E0A\u4E00\u6BB5\u52A8\u4F5C\u7684\u4F4D\u7F6E\u51B3\u5B9A\u3002",G("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u6309\u4F4F\u7EC4\u7EC7\u8FB9\u7F18\u53EF\u7275\u5F15\u6216\u538B\u8FEB\u3002\u53F3\u624B\u634F\u5408\u5E26\u52A8\u6301\u9488\u94B3\u3002\u4E24\u624B\u5206\u522B\u6293\u4F4F\u7EBF\u5C3E\u540E\u5BF9\u62C9\u3002",G("#remove").onclick=()=>{Rn();let t=I.undo();Mn(),t&&Xn(t)},G("#inspect").onclick=()=>{Rn(),Mn();let t=I.examine(I.stage!==5);t&&Xn(t),I.stage===5&&De.forEach((i,s)=>St(s,sa[s]))},G("#suck").onclick=()=>{Rn(),Mn();let t=De[0].name!=="suction";De[0].name=t?"suction":"grasp",Je=t?0:1,t&&St(0,I.poolPoint),oa()},G("#review").onclick=()=>{Rn(),Mn(),Kt&&(I.aborted=!0),I.final=!0,vu(),na=0,G("#summary").showModal()};let e=Sr[(Sr.indexOf(io)+1)%Sr.length];G("#next").textContent="\u4E0B\u4E00\u75C5\u4F8B \xB7 "+e.name,G("#next").onclick=()=>location.assign(ia(e.id,!1)+"&case="+e.key)}Kt&&(G("#phase").title="\u9009\u62E9\u624B\u672F\u9636\u6BB5",om(()=>{Rn(),Mn()},()=>{ro(!0),oa(),Ai.focus({preventScroll:!0})},I),G("#next").textContent="\u4E0B\u4E00\u672F\u5F0F \xB7 "+(I.cor?"\u4E8C\u5C16\u74E3\u6210\u5F62":"\u51A0\u8109\u642D\u6865"),G("#next").onclick=()=>location.assign(ia(I.cor?"mitral":"coronary",!1)));var to=G("#challenge");to.onclick=()=>{ti()||I.incident||(it?(Mn(),I.challenge=!I.challenge,mr(),Xn(I.challenge?"\u8FDB\u9636\u6A21\u5F0F \xB7 \u590D\u67E5\u65F6\u81EA\u884C\u5B9A\u4F4D\u5F02\u5E38\uFF0C\u53CC\u624B\u6A21\u5F0F\u9700\u4FDD\u6301\u5DE6\u4FA7\u652F\u6491\u3002":"\u5DF2\u6062\u590D\u6309\u64CD\u4F5C\u8D28\u91CF\u5224\u5B9A\u3002",!1,3200)):(Mn(),ra(_i(I))))};function JM(){let n=I.incident,e=I.step,t=e.tune;if(to.hidden=!!n||I.done||(it?Re.demo||!I.steps.slice(I.index).some(s=>s.finding):e.phase>3||I.depleted>.85),it){let s=I.challenge?"\u8FDB\u9636\u5DF2\u5F00":"\u8FDB\u9636\u7EC3\u4E60";to.getAttribute("aria-pressed")!==String(I.challenge)&&to.setAttribute("aria-pressed",I.challenge),to.textContent!==s&&(to.textContent=s)}if(G("#reaction").hidden=!n&&!t||I.done,!n&&!t||I.done)return;G("#reaction").classList.toggle("alert",!!n),G("#statusLine").textContent=n?n.name+" \xB7 "+(n.stage+1)+" / "+n.tasks.length:t+" \xB7 \u7EFF\u8272\u533A\u95F4\u677E\u5F00";let i=G("#band");i.classList.toggle("target",!!t),t&&i.style.setProperty("--mid",100*e.center+"%"),i.style.setProperty("--value",100*(t?I.fraction:n.level)+"%"),G("#amount").textContent=t?(Re.demo?"\u8C03\u8282\u793A\u610F":I.fraction<e.center-.105?"\u6309\u4F4F\u589E\u52A0":I.fraction<=e.center+.105?"\u73B0\u5728\u677E\u5F00":"\u8FC7\u91CF")+" \xB7 "+Math.round(I.fraction*100)+"%":n.label+" \xB7 "+(n.level<.005?"\u5DF2\u6D88\u9000":Math.round(100*n.level)+"%")}function rx(){let n=(t,i)=>{G(t).textContent!==i&&(G(t).textContent=i)},e=I.stopped?"\u6682\u505C":it==="coronary"?I.graft>.8?"\u6865\u8840\u7BA1\u704C\u6CE8":"\u8FDC\u7AEF\u704C\u6CE8\u51CF\u5F31":it==="mitral"?I.flow<-.01?"\u53CD\u6D41":I.opening<.1?"\u5BF9\u5408":"\u6D41\u5165\u5FC3\u5BA4":it==="pci"?I.lumen>.8?"\u7BA1\u8154\u6269\u5F20":"\u8840\u6D41\u53D7\u9650":it==="pvi"?"\u6FC0\u52A8\u6CE2":it==="aortic"?I.beat>.33?"\u5C04\u8840":"\u74E3\u53E3\u95ED\u5408":I.progress("unroll")>.99?I.residual("gap")?"\u6B8B\u4F59\u5206\u6D41":"\u5DF2\u8986\u76D6":"\u5DE6\u5411\u53F3\u5206\u6D41";if(n("#flow",I.tracers?"\u793A\u610F \xB7 "+e:it==="pvi"?"\u663E\u793A\u6FC0\u52A8\u6CE2":"\u663E\u793A\u8840\u6D41\u793A\u610F"),G("#sewing").hidden=!I.sewing,I.sewing){let t=I.stitchStage,i=I.fraction,s=t?t+1:i<.5?0:1,r=["\u8FDB\u9488","\u62C9\u7EBF","\u7ED5\u7EBF","\u6536\u7ED3"][s],a=I.loads.force;n("#stitchNote",r+" \xB7 "+Math.round((t?i:s?2*i-1:2*i)*100)+"%"),n("#stitchCount","\u7B2C "+(I.stitchIndex+1)+" / 4 \u9488"),Tn("#passes span").forEach((d,h)=>{d.classList.toggle("on",s===h),d.classList.toggle("ok",s>h)}),G("#strain").value=a,n("#load",a<.13?"\u677E\u5F1B":a<.55?"\u53D7\u529B":"\u7EF7\u7D27");let o=!I.assisted&&!Re.demo,l=Re.mode==="keyboard"?"\u6309\u4F4F Enter":Nt.on?"\u53F3\u624B\u634F\u5408":"\u6309\u4F4F\u5DE6\u952E",c=Nt.on?"\u5DE6\u624B\u634F\u5408 L \u7EBF\u5C3E":"\u7A7A\u683C\u5939\u4F4F L \u7EBF\u5C3E",f=o&&t?c+"\uFF0C":"",u=s<2?(o&&I.paired?"\u5DE6\u624B\u5939\u6301 L\uFF0C":"")+l+"\uFF0C\u6CBF\u865A\u7EBF\u7A7F\u8FC7\u8865\u7247\uFF0C\u5411\u5916\u62BD\u7EBF\u3002":s===2?f+l+"\uFF0C\u4ECE\u53F3\u4FA7\u6CBF\u7BAD\u5934\u9006\u65F6\u9488\u7ED5\u4E00\u5708\u3002":f+l+"\uFF0C"+(o?"\u53CC\u624B\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00\u3002":"\u5411\u53F3\u62C9\u7D27\uFF0C\u5DE6\u94B3\u81EA\u52A8\u5BF9\u62C9\u3002");if(Re.mode==="keyboard"&&!Re.demo){let d=I.path,h=Pn.screen(I.target),m=Pn.screen(d[Math.min(d.length-1,Math.floor(I.fraction*(d.length-1))+1)]),x=m[0]-h[0],g=m[1]-h[1],p=Math.abs(x)>Math.abs(g)?x>0?"\u2192":"\u2190":g>0?"\u2193":"\u2191",_=t===2?"A + \u2192 \u5BF9\u62C9":"\u65B9\u5411\u952E "+p;n("#inputHint","F \u5BF9\u51C6  \xB7  "+(Re.guide?_:"\u81EA\u7531\u79FB\u52A8")+"  \xB7  Shift \u5FAE\u8C03")}n("#hint",Re.demo?["\u5F27\u9488\u968F\u6301\u9488\u94B3\u8F6C\u52A8\uFF0C\u538B\u5165\u8865\u7247\u8FB9\u7F18\u3002","\u9488\u5C16\u9732\u51FA\uFF0C\u7EBF\u5C3E\u968F\u53F3\u94B3\u5411\u5916\u6ED1\u52A8\u3002","\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u5E26\u7EBF\u6210\u73AF\u3002","\u53CC\u7AEF\u5206\u79BB\uFF0C\u7EBF\u5708\u4E0B\u79FB\uFF0C\u8FB9\u7F18\u9010\u6E10\u805A\u62E2\u3002"][s]:u),n("#taskMeta span",Re.demo?"\u6F14\u793A\u4E2D":I.needsLeft?"\u7B49\u5F85\u5DE6\u94B3\u5939\u7EBF":I.held?"\u64CD\u4F5C\u4E2D":t&&i===0?"\u677E\u5F00\u540E\u91CD\u65B0\u5939\u6301":"\u5F53\u524D\u4EFB\u52A1")}n("#bpm",I.stopped?"\u6682\u505C":I.bpm+" bpm"),n("#cycle",I.stopped?"\u9759\u6001\u64CD\u4F5C":I.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),n("#phys",it==="pvi"?"\u9694\u79BB "+[-1,1].filter(t=>I.isolation(t)>.99).length+" / 2":it==="pci"?I.progress("deploy")?"\u652F\u67B6\u5C55\u5F00":"\u5C40\u90E8\u72ED\u7A84":it==="aortic"?I.progress("seat")?"\u751F\u7269\u74E3":"\u539F\u751F\u74E3":it==="coronary"?I.stable>.4?"\u5C40\u90E8\u7A33\u5B9A":"\u81EA\u4E3B\u640F\u52A8":it==="mitral"?I.correction>.9?"\u5BF9\u5408\u590D\u770B":I.stopped?"\u540E\u53F6\u7275\u5F15":"\u74E3\u53F6\u5F00\u5408":"\u5DF2\u56FA\u5B9A "+[0,1,2,3].filter(t=>I.progress("stitch"+t)>=.99).length+" / 4"),G("#compareValve").hidden=it!=="mitral"||I.step.kind!=="review"||I.done,G("#compareValve").hidden||n("#compareValve",I.compare?"\u8FD4\u56DE\u8FDE\u63A5\u540E":"\u67E5\u770B\u8FDE\u63A5\u524D"),G("#wave").value=I.stopped?0:I.beat,G("#rate").disabled=G("#slow").disabled=I.stopped}var hu=Number(ni.get("phase"))-1;so(Kt?Math.max(0,I.route.indexOf(ni.get("from"))):Number.isInteger(hu)&&hu>=0&&hu<no.length?hu:0,ni.get("demo")==="1");ni.get("library")==="1"&&G("#library").showModal();it&&ni.get("flow")==="1"&&(I.tracers=!0,G("#flow").setAttribute("aria-pressed","true"));requestAnimationFrame(sx);})();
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
