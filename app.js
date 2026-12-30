(()=>{var bs=24,Vs=20,Ih=bs*(Vs+1),Ep=Math.PI*2,pa=(n,e)=>3*(n*bs+(e+bs)%bs),{sin:ma,cos:Fl,exp:fo,sqrt:Hx}=Math;function Ul(n,e,t,i){let s=Math.max(0,ma(Math.PI*n)),r=(1-n)**1.48,a=s**(.46-.053*t)*(.8+.18*n-.08*t-.14*t*r),o=.29-.15*s-.54*t*r-.78*i*r-.17*t*s+.045*ma(5*n+.27)*t-.2*t*n,l=-.85+n*1.87+t*(.5+n*.94)+.3*i*r,c=.64+.22*s+.17*n+.09*t,f=1+.027*ma(e*3+n*6)+.013*Fl(e*5-n*13);return[o-a*Fl(e)*f,l+.08*ma(e)*s-.14*Fl(e)*s*i,c+a*ma(e)*.86*f]}var kl=class{constructor(){let e=()=>new Float32Array(3*Ih);this.ref=e(),this.q=e(),this.vel=e(),this.previous=e(),this.edges=[],this.weights=new Float32Array(Ih);for(let t=0;t<=Vs;t++)for(let i=0;i<bs;i++){let s=pa(t,i);this.weights[s/3]=.12+.88*Math.min(1,t/3,(Vs-t)/3);for(let[r,a,o]of[[0,1,.57],[1,0,.56],[1,1,.27],[1,-1,.27],[2,0,.14],[0,2,.17],[0,12,.24]])t+r>Vs||a===12&&i>=12||this.edges.push(s,pa(t+r,i+a),o,0)}this.edges=Float32Array.from(this.edges),this.goal=new Float32Array(Ih*3),this.tension=0}reset(){this.vel.fill(0),this.q.set(this.ref)}shape(e,t){if(this.lift===e&&this.pull===t)return;this.lift=e,this.pull=t;let i=this.ref;for(let r=0;r<=Vs;r++)for(let a=0;a<bs;a++){let o=Ul(r/Vs,a*Ep/bs,e,t),l=pa(r,a);for(let c=0;c<3;c++)this.q[l+c]+=o[c]-i[l+c],i[l+c]=o[c]}let s=this.edges;for(let r=0;r<s.length;r+=4){let a=s[r],o=s[r+1];s[r+3]=Math.hypot(i[a]-i[o],i[a+1]-i[o+1],i[a+2]-i[o+2])}}update(e,t,i,s,r=!1){this.shape(e,t),r&&this.reset();let{ref:a,q:o,vel:l,previous:c,goal:f,weights:h,edges:u}=this;if(f.fill(0),this.tension=0,i){let{point:x,strength:g,upper:p,roll:v=0}=i,b=pa(p?15:2,p?3:4),y=x[0]-a[b],S=x[1]-a[b+1],M=x[2]-a[b+2],T=Math.hypot(y,S,M);this.tension=z(T/1.14)*g;let _=g*Math.min(1,.94/(T+1e-5));for(let A=0;A<o.length;A+=3){let P=a[A]-a[b],w=a[A+1]-a[b+1],C=a[A+2]-a[b+2],R=P*P+w*w+C*C,I=_*(.78*fo(-R*3.6)+.22*fo(-R*.94)),F=g*fo(-R*12),D=.64*v*g*fo(-R*4.2),N=Fl(D)-1,H=ma(D);f[A]=I*y-.52*P*F+N*P-H*w,f[A+1]=I*S-.78*w*F+N*w+H*P,f[A+2]=I*M-.54*C*F+.15*P*H}}let d=Math.max(1,Math.ceil(s*100)),m=s/d;if(m!==0)for(let x=0;x<d;x++){c.set(o);let g=fo(-16*m);for(let p=0;p<o.length;p++){let v=(a[p]+f[p]-o[p])*560;o[p]+=(l[p]+m*v)*g*m,Math.abs(f[p])>5e-4&&(o[p]+=(a[p]+f[p]-o[p])*Math.min(.32,Math.abs(f[p])*.85)*m*100)}for(let p=0;p<3;p++)for(let v=0;v<u.length;v+=4){let b=u[v],y=u[v+1],S=o[b]-o[y],M=o[b+1]-o[y+1],T=o[b+2]-o[y+2],_=Hx(S*S+M*M+T*T);if(_<1e-7)continue;let A=h[b/3],P=h[y/3],w=(_-u[v+3])/_*u[v+2]/(A+P),C=w*A,R=w*P;o[b]-=C*S,o[b+1]-=C*M,o[b+2]-=C*T,o[y]+=R*S,o[y+1]+=R*M,o[y+2]+=R*T}for(let p=0;p<o.length;p++)l[p]=z((o[p]-c[p])/m,-5,5)}}displacement(e,t){let i=z(e)*Vs,s=Math.min(Vs-1,Math.floor(i)),r=i-s,a=t*bs/Ep,o=Math.floor(a),l=a-o,c=pa(s,o),f=pa(s,o+1),h=3*bs,u=this.ref,d=this.q,m=[0,0,0];for(let x=0;x<3;x++){let g=c+x,p=f+x,v=g+h,b=p+h;m[x]=((d[g]-u[g])*(1-l)+(d[p]-u[p])*l)*(1-r)+((d[v]-u[v])*(1-l)+(d[b]-u[b])*l)*r}return m}point(e,t){let i=Ul(e,t,this.lift,this.pull),s=this.displacement(e,t);return[i[0]+s[0],i[1]+s[1],i[2]+s[2]]}};var{sin:uo,cos:ga,PI:_i}=Math,Ri=(n,e=24)=>Array.from({length:e+1},(t,i)=>n(i/e)),Lh=(n,e,t,i,s,r,a)=>Ri(o=>[n+s*ga(t+(i-t)*o),e+r*uo(t+(i-t)*o),a]),Tn=n=>[-2.55+5.1*n,.39*uo(6*n-.4),.41+.08*uo(n*6)],_r=(n,e,t=1)=>[n*1.05+(.81+.08*ga(4*_i*e))*t*ga(2*_i*e),1.46*t*uo(2*_i*e),.64+.06*ga(6*_i*e)],cn=(n,e=1)=>[1.36*e*ga(n),1.28*e*uo(n),.6+.075*ga(3*n)],gt=(n,e,t,i,s,r,a,o=3.4,l=0)=>({phase:n,kind:e,tool:t,side:i,title:s,hint:r,path:a,seconds:o,hold:l}),Gs=(n,e,t,i,s,r,a=.67,o=1)=>({...gt(n,e,t,o,i,"\u5BF9\u51C6\u540E\u6309\u4F4F\u8C03\u8282"+r+"\uFF0C\u6307\u9488\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002",[s],3.9,2.65),tune:r,center:a}),yi=(n,e,t,i,s,r=!1)=>({...gt(n,e,"probe",1,t,s,[i],3.45,1.22),finding:r}),ho={rest:[[-1.79,-.72,1.18],[1.9,-.43,1.29]],left:"grasp",right:"probe"},xa={coronary:{name:"\u51A0\u8109\u642D\u6865 \xB7 CABG",group:"\u5916\u79D1",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u640F\u52A8\u7684\u5FC3\u8868\u5B9A\u4F4D\u72ED\u7A84\uFF0C\u5C55\u5F00\u6865\u8840\u7BA1\uFF0C\u5B8C\u6210\u8FDC\u7AEF\u543B\u5408\u4E0E\u704C\u6CE8\u590D\u6838\u3002",phases:["\u5B9A\u4F4D\u72ED\u7A84","\u7A33\u5B9A\u5FC3\u8868","\u8FDC\u7AEF\u543B\u5408","\u6062\u590D\u704C\u6CE8"],views:[[0,.4,10.58],[.18,-.13,7.2],[.36,-.18,6.3],[0,.21,9.18]],rest:[[-2.86,.16,1.55],[1.68,-.68,1.65]],left:"stabilizer",right:"probe"},mitral:{...ho,name:"\u4E8C\u5C16\u74E3\u6210\u5F62",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u89C2\u5BDF P2 \u8131\u5782\uFF0C\u8FDE\u63A5\u4E24\u7EC4\u4EBA\u5DE5\u8171\u7D22\uFF0C\u8C03\u6574\u6210\u5F62\u73AF\uFF0C\u590D\u770B\u74E3\u53F6\u5BF9\u5408\u3002",phases:["\u8BC4\u4F30\u8131\u5782","\u8171\u7D22\u4E0E\u6210\u5F62\u73AF","\u590D\u67E5\u53CD\u6D41"],views:[[0,0,8.6],[0,-.18,7.65],[0,0,8.24]]},aortic:{...ho,name:"\u4E3B\u52A8\u8109\u74E3\u7F6E\u6362 \xB7 SAVR",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u5206\u533A\u79FB\u9664\u9499\u5316\u74E3\u53F6\uFF0C\u68C0\u67E5\u74E3\u73AF\uFF0C\u843D\u5EA7\u751F\u7269\u74E3\u5E76\u590D\u67E5\u74E3\u5468\u3002",phases:["\u8BC4\u4F30\u72ED\u7A84","\u5904\u7406\u4E09\u74E3\u53F6","\u690D\u5165\u751F\u7269\u74E3","\u74E3\u5468\u590D\u67E5"],views:[[0,0,8.2],[0,0,7.56],[0,0,8.18],[0,0,7.95]]},septum:{...ho,name:"\u623F\u95F4\u9694\u7F3A\u635F\u4FEE\u8865",group:"\u5916\u79D1",type:"\u5148\u5FC3\u75C5",desc:"\u6CBF\u7F3A\u635F\u8BC4\u4F30\u8FB9\u7F18\uFF0C\u5C55\u5E73\u8865\u7247\uFF0C\u53CC\u624B\u5B8C\u6210\u56DB\u7EC4\u8FDB\u9488\u3001\u62BD\u7EBF\u548C\u6536\u7ED3\uFF0C\u518D\u67E5\u5206\u6D41\u3002",phases:["\u6D4B\u7ED8\u7F3A\u635F","\u5C55\u5F00\u8865\u7247","\u53CC\u624B\u7F1D\u5408","\u68C0\u67E5\u5206\u6D41"],views:[[0,0,8.12],[0,0,7.78],[.16,.04,7.09],[0,0,7.81]]},pci:{...ho,name:"\u51A0\u8109\u652F\u67B6 \xB7 PCI",group:"\u4ECB\u5165",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u8840\u7BA1\u5256\u9762\u8FFD\u8E2A\u5BFC\u4E1D\uFF0C\u89C2\u5BDF\u7403\u56CA\u3001\u652F\u67B6\u7F51\u548C\u6591\u5757\uFF0C\u68C0\u67E5\u8D34\u58C1\u4E0E\u8FDC\u7AEF\u8840\u6D41\u3002",phases:["\u75C5\u53D8\u6D4B\u7ED8","\u5BFC\u4E1D\u4E0E\u9884\u6269","\u652F\u67B6\u91CA\u653E","\u8D34\u58C1\u590D\u67E5"],views:[[0,0,8.5],[0,0,7.6],[.06,0,6.87],[0,0,8.5]],left:"catheter",right:"catheter"},pvi:{...ho,name:"\u623F\u98A4\u6D88\u878D \xB7 PVI",group:"\u4ECB\u5165",type:"\u5FC3\u5F8B\u5931\u5E38",desc:"\u6807\u6D4B\u56DB\u4E2A\u80BA\u9759\u8109\u53E3\uFF0C\u5206\u6BB5\u5B8C\u6210\u5DE6\u53F3\u4E24\u5708\uFF0C\u5BFB\u627E\u4F20\u5BFC\u7F3A\u53E3\u5E76\u590D\u6D4B\u9694\u79BB\u3002",phases:["\u5DE6\u623F\u6807\u6D4B","\u5DE6\u4FA7\u73AF\u7EBF","\u53F3\u4FA7\u73AF\u7EBF","\u4F20\u5BFC\u590D\u6D4B"],views:[[0,0,8.55],[-.76,0,8.11],[.76,0,8.11],[0,0,8.55]],left:"catheter",right:"catheter"}},Cp=["\u53F3\u51A0\u74E3","\u5DE6\u51A0\u74E3","\u65E0\u51A0\u74E3"],po=(n,e)=>"line"+n+"_"+e;function Rp(n){if(n==="aortic")return[gt(0,"calc","probe",1,"\u5B9A\u4F4D\u9499\u5316\u7ED3\u8282","\u6CBF\u767D\u57A9\u8272\u75C5\u53D8\u626B\u8FC7\u53D7\u9650\u7684\u6E38\u79BB\u7F18\u3002",Lh(0,0,.06,1.91,.84,.79,.88)),yi(0,"orifice","\u89C2\u5BDF\u53D7\u9650\u5F00\u53E3",[.03,.18,.66],"\u6309\u4F4F\u89C2\u5BDF\u74E3\u53E3\u968F\u5FC3\u640F\u53D8\u5316\u3002"),...Cp.map((i,s)=>gt(1,"remove"+s,"grasp",0,"\u79FB\u9664\u6A21\u62DF\u74E3\u53F6 \xB7 "+i,"\u6CBF\u74E3\u53F6\u6839\u90E8\u62D6\u52A8\uFF0C\u89C2\u5BDF\u8BE5\u6247\u533A\u6298\u53E0\u9000\u51FA\u3002",Ri(r=>cn((s+.05+.9*r)*2*_i/3,.91)))),gt(1,"size","probe",1,"\u6D4B\u91CF\u74E3\u73AF\u8DE8\u5EA6","\u6CBF\u76F4\u5F84\u626B\u8FC7\uFF0C\u6838\u5BF9\u4E24\u4FA7\u8FB9\u7F18\u3002",[cn(_i),[0,0,.71],cn(0)]),...Cp.map((i,s)=>gt(2,"anchor"+s,"needle",1,"\u653E\u7F6E\u7275\u5F15\u7EBF \xB7 "+(s+1)+"/3","\u6CBF\u5F15\u5BFC\u7EBF\u5411\u5916\u7275\u51FA\uFF0C\u4FDD\u7559\u5BF9\u5E94\u7684\u7F1D\u7EBF\u3002",[cn((s+.5)*2*_i/3),cn((s+.5)*2*_i/3,1.31)])),gt(2,"seat","grasp",0,"\u964D\u4E0B\u751F\u7269\u74E3","\u6CBF\u4E09\u7EC4\u7275\u5F15\u7EBF\u5411\u4E2D\u592E\u62D6\u52A8\uFF0C\u89C2\u5BDF\u7F1D\u5408\u73AF\u4E0B\u964D\u3002",[[-1.46,1.22,1.43],[-.81,.51,1.14],[0,0,.73]]),Gs(2,"fasten","needle","\u8C03\u6574\u7F1D\u5408\u73AF\u8D34\u5408\u5EA6",cn(_i*1.45),"\u8D34\u5408\u5EA6",.59),yi(3,"avalve","\u89C2\u5BDF\u751F\u7269\u74E3\u5F00\u95ED",[.13,.24,.71],"\u6309\u4F4F\u89C2\u5BDF\u6536\u7F29\u5F00\u653E\u4E0E\u8212\u5F20\u5173\u95ED\u3002",!0),gt(3,"edge","probe",1,"\u590D\u6838\u74E3\u5468\u5BC6\u5C01","\u6CBF\u7F1D\u5408\u73AF\u4E0B\u534A\u5468\u590D\u6838\u6709\u65E0\u6B8B\u4F59\u5C04\u6D41\u3002",Lh(0,0,_i,2*_i,1.42,1.31,.8))];if(n==="pci"){let i=(s,r)=>Ri(a=>Tn(s+a*(r-s)));return[gt(0,"stenosis","probe",1,"\u91CF\u53D6\u72ED\u7A84\u6BB5","\u4ECE\u8FD1\u7AEF\u5411\u8FDC\u7AEF\u626B\u63CF\u6591\u5757\u8986\u76D6\u8303\u56F4\u3002",i(.27,.74)),yi(0,"base","\u5BF9\u7167\u8FDC\u7AEF\u704C\u6CE8",Tn(.81),"\u6309\u4F4F\u89C2\u5BDF\u72ED\u7A84\u5904\u7684\u8840\u6D41\u793A\u610F\u3002"),gt(1,"wire","catheter",1,"\u5BFC\u4E1D\u901A\u8FC7\u72ED\u7A84","\u6CBF\u5F2F\u66F2\u7BA1\u8154\u5411\u8FDC\u7AEF\u62D6\u52A8\uFF0C\u907F\u514D\u504F\u5411\u4FA7\u58C1\u3002",i(.07,.91),5),gt(1,"cross","catheter",0,"\u9001\u5165\u9884\u6269\u7403\u56CA","\u5DE6\u4FA7\u6CBF\u5BFC\u4E1D\u5411\u75C5\u53D8\u4E2D\u5FC3\u63A8\u8FDB\u3002",i(.07,.5)),Gs(1,"expand","catheter","\u7403\u56CA\u9884\u6269",Tn(.5),"\u7403\u56CA\u5145\u76C8",.57,0),gt(1,"empty","catheter",0,"\u56DE\u7F29\u5E76\u64A4\u56DE\u7403\u56CA","\u6CBF\u5BFC\u4E1D\u53CD\u5411\u62D6\u56DE\uFF0C\u4FDD\u6301\u53F3\u4FA7\u5BFC\u4E1D\u4F4D\u7F6E\u3002",i(.5,.07)),gt(2,"deliver","catheter",0,"\u652F\u67B6\u8DE8\u8FC7\u75C5\u53D8","\u6CBF\u5BFC\u4E1D\u9001\u5165\u6298\u53E0\u652F\u67B6\uFF0C\u5BF9\u9F50\u4E24\u7AEF\u6807\u8BB0\u3002",i(.07,.52)),Gs(2,"deploy","catheter","\u5C55\u5F00\u652F\u67B6\u7F51",Tn(.52),"\u6269\u5F20\u5E45\u5EA6",.73,0),gt(2,"withdraw","catheter",0,"\u56DE\u64A4\u8F93\u9001\u7CFB\u7EDF","\u56DE\u64A4\u7403\u56CA\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u7F51\u67B6\u7559\u5728\u539F\u4F4D\u3002",i(.52,.07)),yi(3,"appose","\u68C0\u6D4B\u652F\u67B6\u8D34\u58C1",Tn(.61),"\u6309\u4F4F\u6BD4\u5BF9\u652F\u67B6\u5916\u7F18\u4E0E\u7BA1\u58C1\u95F4\u9699\u3002",!0),gt(3,"unlink","catheter",1,"\u64A4\u56DE\u5BFC\u4E1D","\u53F3\u4FA7\u6CBF\u7BA1\u8154\u64A4\u56DE\uFF0C\u89C2\u5BDF\u652F\u67B6\u5F62\u72B6\u3002",i(.91,.07)),yi(3,"patent","\u590D\u6838\u8FDC\u7AEF\u704C\u6CE8",Tn(.8),"\u6309\u4F4F\u89C2\u5BDF\u901A\u8FC7\u652F\u67B6\u540E\u7684\u6D41\u5411\u3002")]}let e=[-1,1],t=i=>i<0?"\u5DE6":"\u53F3";return[...e.flatMap(i=>[1,-1].map(s=>gt(0,"map"+i+"_"+s,"catheter",1,"\u6807\u6D4B"+t(i)+(s>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109\u53E3","\u6CBF\u5165\u53E3\u8FB9\u7F18\u626B\u8FC7\uFF0C\u8BC6\u522B\u5411\u5916\u4F20\u64AD\u7684\u6FC0\u52A8\u3002",Lh(1.05*i,.65*s,0,1.6*_i,.4,.34,.67)))),...e.flatMap((i,s)=>[Gs(s+1,"contact"+i,"catheter",t(i)+"\u4FA7\u5BFC\u7BA1\u8D34\u9760",_r(i,0),"\u63A5\u89E6",s?.61:.7),...["\u4E0A\u7F18","\u540E\u4E0A\u6BB5","\u540E\u4E0B\u6BB5","\u4E0B\u7F18"].map((r,a)=>gt(s+1,po(i,a),"catheter",1,t(i)+"\u4FA7\u73AF\u7EBF \xB7 "+r,"\u6CBF\u5F27\u7EBF\u8FDE\u7EED\u79FB\u52A8\uFF0C\u5B8C\u6210\u540E\u8BE5\u6BB5\u4F20\u5BFC\u51CF\u5F31\u3002",Ri(o=>_r(i,(a+o)/4)),3.85))]),yi(3,"entrance","\u68C0\u67E5\u6B8B\u4F59\u4F20\u5BFC",[-1.06,.68,.6],"\u89C2\u5BDF\u73AF\u7EBF\u5185\u5916\u7684\u6FC0\u52A8\u6CE2\uFF0C\u68C0\u67E5\u662F\u5426\u5B58\u5728\u901A\u9053\u3002",!0),yi(3,"exit","\u590D\u6838\u53CC\u4FA7\u9694\u79BB",[1.04,-.65,.6],"\u590D\u67E5\u56DB\u4E2A\u5165\u53E3\uFF0C\u786E\u8BA4\u6A21\u62DF\u6CE2\u524D\u662F\u5426\u8D8A\u8FC7\u73AF\u7EBF\u3002")]}var{sin:yr,cos:mo,PI:Pp}=Math;function go(n,e,t){let i=Ul(e,t,n.progress("lift"),n.progress("pull")),s=n.progress("release"),r=n.depleted*yr(Pp*e);i[0]+=.24*r*mo(t)-.9*s*e,i[2]-=r*(.38*yr(t)+.036*yr(t*9+e*13));let a=[i[0]*mo(.17*s)-i[1]*yr(.17*s)-.57*s,i[1]*mo(.17*s)+i[0]*yr(.17*s)+.06*s,i[2]+.31*s];return a.uv=[e,t],a}function Dh(n,e){if(n.id||n.step.phase>3||n.incident||n.depleted>.85)return;let t=.23,i;for(let s=4;s<=17;s++)for(let r=0;r<=16;r++){let a=go(n,s/20,r*Pp/16),o=ut(e.slice(0,2),a.slice(0,2));o<t&&e[2]>a[2]-.89&&e[2]<a[2]+.32&&(t=o,i=a)}return i}var Wx={bile:["\u80C6\u56CA\u58C1\u7A7F\u7834","\u80C6\u6C41\u5916\u6EA2","\u5939\u95ED\u6A21\u62DF\u7834\u53E3","clip"],mural:["\u5BFC\u7BA1\u63A5\u89E6\u635F\u4F24","\u5C40\u90E8\u58C1\u9762\u9686\u8D77","\u89E3\u9664\u6A21\u62DF\u58C1\u9762\u8D1F\u8377","catheter"],bleed:["\u7EC4\u7EC7\u635F\u4F24","\u672F\u91CE\u79EF\u8840","\u538B\u5408\u6A21\u62DF\u7834\u53E3","grasp"],seam:["\u543B\u5408\u53E3\u6E17\u6F0F","\u5C40\u90E8\u79EF\u8840","\u8865\u5F3A\u6E17\u6F0F\u70B9","needle"],gap:["\u8865\u7247\u8FB9\u7F18\u6B8B\u4F59\u5206\u6D41","\u5206\u6D41\u4FE1\u53F7","\u8865\u5F3A\u8FB9\u7F18\u7EBF\u7ED3","needle"],valve:["\u74E3\u53F6\u5BF9\u5408\u4E0D\u5168","\u53CD\u6D41\u4FE1\u53F7","\u5FAE\u8C03\u8171\u7D22\u5F20\u529B","needle"],cuff:["\u74E3\u5468\u5BC6\u5C01\u4E0D\u5168","\u74E3\u5468\u5C04\u6D41","\u6821\u6B63\u7F1D\u5408\u73AF","needle"],mesh:["\u652F\u67B6\u5C40\u90E8\u8D34\u58C1\u4E0D\u826F","\u8D34\u58C1\u95F4\u9699","\u4FEE\u6B63\u5C40\u90E8\u5C55\u5F00","catheter"],wave:["\u80BA\u9759\u8109\u6B8B\u4F59\u4F20\u5BFC","\u8D8A\u754C\u6FC0\u52A8","\u8865\u9F50\u73AF\u7EBF\u7F3A\u53E3","catheter"]},qx={coronary:["seam",[.31,-.51,1.38]],mitral:["valve",[.02,-.24,1.08]],septum:["gap",[1.27,.46,.83]],aortic:["cuff",cn(-.73,1.04)],pci:["mesh",Tn(.61)],pvi:["wave",_r(-1,.36)]};function bi(n,e="\u6A21\u62DF\u4E8B\u4EF6",t,i=!1){if(n.done||n.incident||!n.id&&n.step.phase>3)return{};let s=n.topic?.group==="\u4ECB\u5165"?"mural":"bleed",[r,a]=n.id?i?[s,n.target]:qx[n.id]:["bile",go(n,.48,1.27)],[o,l,c,f]=Wx[r],h=(t||a).slice(),u=(t||a).uv,d=n.challenge&&!n.playing,m={angle:.33,side:-1,line:26,cuff:-.73,axial:.61};if(d){let b=Math.floor(Math.random()*4);m.angle=[0,1.43,3.04,4.62][b],m.side=b%2?1:-1,m.line=b<2?26:50,m.cuff=[-.73,-2.22,.89,2.52][b],m.axial=[.41,.46,.56,.61][b];let y=m.angle;r==="gap"&&h.splice(0,3,.17+1.17*(.98*mo(y)-.16*yr(y)),.03+1.17*(.79*yr(y)+.107*mo(y)),.83),r==="wave"&&h.splice(0,3,..._r(m.side,m.line/72)),r==="cuff"&&h.splice(0,3,...cn(m.cuff,1.04)),r==="mesh"&&h.splice(0,3,...Tn(m.axial)),r==="valve"&&(h[0]=b%2?.22:-.21)}h[2]+=r==="bile"?.035:r==="cuff"?.35:r==="mesh"?.38:.09;let x=["bile","bleed","seam"].includes(r),g=[h[0]+(h[0]>1.5?-.39:.39),h[1]+(h[1]<-1.1?.54:-.59),h[2]+.08],p=(b,y,S,M,T,_,A)=>({phase:n.step.phase,kind:b,title:y,hint:S,path:[M],tool:T,side:_,seconds:3,hold:A}),v=[p("locate","\u5B9A\u4F4D \xB7 "+o,"\u89C2\u5BDF\u53D8\u5316\uFF0C\u6309\u4F4F\u5F02\u5E38\u6E90\uFF0C\u786E\u8BA4\u9700\u8981\u5904\u7406\u7684\u4F4D\u7F6E\u3002",h,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,.65),p("seal",c,"\u6309\u4F4F\u8C03\u8282\uFF0C\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002\u8FC7\u91CF\u4F1A\u91CD\u65B0\u6269\u5927\u5F02\u5E38\u3002",h,f,f==="grasp"?0:1,2.55),...x?[p("drain","\u5438\u9664"+(r==="bile"?"\u5916\u6EA2\u80C6\u6C41":"\u672F\u91CE\u79EF\u8840"),"\u5DE6\u624B\u6309\u4F4F\u79EF\u6DB2\u533A\u57DF\uFF0C\u89C2\u5BDF\u6DB2\u9762\u9010\u6E10\u4E0B\u964D\u3002",g,"suction",0,1.65)]:[],p("verify","\u590D\u67E5 \xB7 "+l,"\u6301\u7EED\u89C2\u5BDF\u5F02\u5E38\u4F4D\u7F6E\uFF0C\u786E\u8BA4\u4FE1\u53F7\u6D88\u9000\u518D\u8FD4\u56DE\u539F\u4EFB\u52A1\u3002",h,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,1.22)];return Object.assign(v[1],{tune:"\u4FEE\u6B63\u5E45\u5EA6",center:.62}),n.incident={site:m,uv:u,key:r,name:o,label:l,p:h,pool:g,wet:x,tasks:v,stage:0,saved:n.fraction,level:x?.13:.93,source:1,age:0},n.held=!1,n.traction=!1,n.fraction=0,n.started=!0,n.risks++,n.events.push({title:e+" \xB7 "+o,time:n.elapsed,error:!0}),{advanced:!0,interrupted:!0}}function Ip(n,e){let t=n.incident;if(!t)return;t.age+=e;let i=n.step.kind;if(t.source=i==="locate"?1:i==="seal"?1-z(n.fraction/n.step.center):0,!t.wet){t.level=t.source;return}let s=e*t.source*(t.key==="bile"?.17*(1-n.depleted):.16+.36*n.beat);if(t.key==="bile"&&(n.depleted=z(n.depleted+s*.68),t.uv)){let r=go(n,...t.uv);for(let a=0;a<3;a++)t.p[a]=r[a]+(a===2?.035:0)}i==="drain"?t.level=t.beforeDrain*(1-n.fraction):t.level=z(t.level+s)}function Lp(n){let e=n.incident;return n.step.kind==="seal"&&(e.source=0,e.beforeDrain=e.level,e.wet||(e.level=0)),n.step.kind==="drain"&&(e.level=0),n.held=!1,n.fraction=0,++e.stage===e.tasks.length&&(n.repairs.push({key:e.key,p:e.p,uv:e.uv}),n.fraction=e.saved,n.incident=null),{advanced:!0}}function Dp(n){let e=n.step,t=n.fraction;if(n.held=!1,n.needsLeft)return n.fraction=0,n.fail("\u5DE6\u4FA7\u652F\u6491\u5DF2\u677E\u5F00\uFF0C\u8BF7\u6062\u590D\u652F\u6491\u518D\u8C03\u8282");if(Math.abs(t-e.center)<=.105){let i=1-Math.abs(t-e.center)/.105;return n.incident||(n.fit=Math.min(n.fit,i)),n.advance()}return n.fraction=0,t<e.center?n.fail(e.tune+"\u4E0D\u8DB3\uFF0C\u5C1A\u672A\u56FA\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282"):n.incident?(n.incident.source=1,n.incident.level=1,n.fail("\u4FEE\u6B63\u8FC7\u91CF\uFF0C\u5F02\u5E38\u518D\u6B21\u6269\u5927\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282",!0)):bi(n,e.tune+"\u8FC7\u91CF",n.target,!0)}var Fp=["\u66B4\u9732\u80C6\u56CA","\u5206\u79BB\u80C6\u56CA\u4E09\u89D2","\u5939\u95ED\u4E0E\u79BB\u65AD","\u5206\u79BB\u809D\u5E8A","\u88C5\u5165\u53D6\u7269\u888B","\u6E05\u7406\u672F\u91CE","\u53D6\u51FA\u6807\u672C"],xo={grasp:"\u6293\u94B3",hook:"\u7535\u94A9",probe:"\u63A2\u9488",clip:"\u65BD\u5939\u94B3",scissors:"\u526A\u5200",bag:"\u53D6\u7269\u888B",suction:"\u5438\u5F15\u5668"},z=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Fe=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),ut=(n,e)=>Math.hypot(...n.map((t,i)=>t-e[i]));function It(n,e){let t=z(e)*(n.length-1),i=Math.min(Math.floor(t),n.length-2);return Fe(n[i],n[i+1],t-i)}var vo=[[1.58,1.36,-.32],[1.48,.6,.08],[1.36,-.11,.28],[1.23,-.91,.4],[1.31,-1.45,.38],[1.65,-2.56,.1]],Xx=[[-1.044,.114,.73],[-.68,-.2,.75],[-.26,-.52,.67],[.21,-.78,.59],[.7,-.91,.51],[1.23,-.91,.4]],Yx=[[-.89,.28,.65],[-.52,.28,.68],[-.08,.24,.66],[.38,.12,.54],[.76,-.04,.39],[.98,-.22,-.25]],Ki=[Xx,Yx],br=[.29,.66,.81],Mr=.48,_o=[[-.53,.42,.86],[-.33,.73,.75],[-.26,1.14,.64],[-.22,1.47,.59],[-.31,1.82,.58],[-.52,2.06,.5]],Fh=[[-.35,.66,.46],[-.05,1.45,.39],[.61,-.14,.32]],Up=[[-.45,-.24,1.62],[1.49,-1.46,1.96]],va=[];function ji(n,e,t,i,s,r,a={}){va.push({phase:n,tool:e,title:t,hint:i,path:s,seconds:r,side:e==="grasp"||e==="suction"?0:1,...a})}ji(0,"grasp","\u5939\u4F4F\u80C6\u56CA\u5E95\u5E76\u5411\u4E0A\u63D0\u8D77","\u6309\u4F4F\u5149\u5708\u5904\uFF0C\u6CBF\u865A\u7EBF\u5411\u4E0A\u62D6\u52A8\u3002",[[-.48,.4,1.53],[-.62,1.13,1.56],[-.9,1.98,1.39]],2.4,{kind:"lift"});ji(0,"grasp","\u5411\u5DE6\u7275\u5F15\u80C6\u56CA\u9888","\u5939\u4F4F\u4E0B\u65B9\u6807\u8BB0\uFF0C\u5411\u5DE6\u4E0B\u65B9\u7275\u62C9\u3002",[[-.37,.29,1.04],[-.78,.16,1.06],[-1.15,.14,1.04]],1.9,{kind:"pull"});ji(1,"hook","\u6253\u5F00\u8986\u76D6\u5C42","\u6309\u4F4F\u7535\u94A9\uFF0C\u6CBF\u6807\u8BB0\u8FDE\u7EED\u626B\u8FC7\u8986\u76D6\u5C42\u3002",[[-.77,-.16,1.06],[-.29,-.17,1.05],[.17,-.28,.98],[.62,-.46,.82],[.92,-.6,.72]],3,{kind:"open"});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())ji(1,"probe","\u8FA8\u8BA4"+e,"\u7528\u63A2\u9488\u70B9\u9009"+e+"\u3002\u9700\u8981\u63D0\u793A\u65F6\u53EF\u5F00\u542F\u6807\u6CE8\u3002",[It(Ki[n],.5)],1.2,{kind:"identify",branch:n});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())for(let[t,i]of br.entries())ji(2,"clip","\u5939\u95ED"+e+" \xB7 "+(t+1)+"/3","\u5BF9\u51C6\u6807\u8BB0\u5408\u62E2\u65BD\u5939\u94B3\uFF0C\u6BCF\u6B21\u5939\u95ED\u540E\u677E\u5F00\u3002",[It(Ki[n],i)],.79,{kind:"clip",branch:n,slot:t});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())ji(2,"scissors","\u79BB\u65AD"+e,"\u5728\u4E24\u4FA7\u91D1\u5C5E\u5939\u4E4B\u95F4\u5408\u62E2\u526A\u5200\u3002",[It(Ki[n],Mr)],1.1,{kind:"cut",branch:n});ji(3,"hook","\u5206\u79BB\u809D\u5E8A","\u6309\u4F4F\u7535\u94A9\uFF0C\u987A\u7740\u9644\u7740\u9762\u7684\u6807\u8BB0\u5411\u4E0A\u79FB\u52A8\u3002",_o,3.6,{kind:"release"});ji(4,"bag","\u5C55\u5F00\u53D6\u7269\u888B","\u4ECE\u4E0B\u65B9\u6258\u8D77\u6807\u672C\uFF0C\u5411\u4E0A\u62D6\u52A8\u4EE5\u6536\u62E2\u888B\u53E3\u3002",[[-1.31,-.83,1.14],[-1.34,.23,1.38],[-1.44,1.27,1.45],[-1.54,1.93,1.3]],2.2,{kind:"bag"});Fh.forEach((n,e)=>ji(5,"suction","\u6E05\u7406\u672F\u91CE \xB7 "+(e+1)+"/3","\u5C06\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\uFF0C\u6309\u4F4F\u76F4\u5230\u5149\u5708\u586B\u6EE1\u3002",[n],.94,{kind:"clean",hold:.35,slot:e}));ji(6,"bag","\u53D6\u51FA\u6807\u672C","\u6309\u4F4F\u888B\u53E3\u7684\u7275\u5F15\u7EBF\uFF0C\u5411\u53F3\u4E0A\u65B9\u62D6\u51FA\u3002",[[-1.43,2.96,1.6],[-.5,2.73,1.8],[.55,2.88,1.95],[1.7,3.38,2.1]],2.6,{kind:"extract"});var Zx=n=>va.findIndex(e=>e.phase===n);function Pi(n,e){let t=1/0,i=0;for(let s=1;s<e.length;s++){let r=e[s-1],a=e[s],o=a.map((f,h)=>f-r[h]),l=z(o.reduce((f,h,u)=>f+h*(n[u]-r[u]),0)/(o.reduce((f,h)=>f+h*h,0)||1)),c=ut(n,Fe(r,a,l));c<t&&(t=c,i=(s-1+l)/(e.length-1))}return{distance:t,t:i}}var Hs=class{constructor(){this.reset()}reset(e=0){this.index=Zx(e),this.fraction=0,this.held=!1,this.errors=0,this.risks=0,this.elapsed=0,this.travel=[0,0],this.shift=[0,0,0],this.traction=!1,this.start=e,this.events=[],this.repairs=[],this.depleted=0,this.incident=null,this.fit=1,this.challenge=!1,this.hints=0,this.practiceLeak=!1,this.demoSteps=0,this.started=!1}get done(){return this.index===va.length}get step(){return this.interruption||va[Math.min(this.index,va.length-1)]}get searching(){return!!(this.challenge&&!this.playing&&this.incident?.stage===0&&!this.incident.revealed)}get interruption(){return this.incident?.tasks[this.incident.stage]}get canSupport(){return!this.incident&&this.index>1&&this.step.phase<=3&&!this.done}get supportPoint(){let e=this.progress("release");return[-1.15-.78*e,.14-.14*e,1.04+.55*e]}gripSupport(e){return this.traction=this.canSupport&&ut(e,this.supportPoint)<.45,this.traction}tension(e,t){this.canSupport||(this.traction=!1);let i=this.supportPoint,s=ut(e,i);s>1.05&&(this.traction=!1);let r=this.traction?Math.min(.72,.4/Math.max(.01,s)):0,a=1-Math.exp(-t*(r?23:12));for(let o=0;o<3;o++){let l=(e[o]-i[o])*r;this.shift[o]+=(l-this.shift[o])*a,Math.abs(this.shift[o])<1e-4&&(this.shift[o]=0)}}branch(e){let t=this.progress("lift"),i=this.progress("pull"),s=1.29-.51*t-.78*i;return Ki[e].map((r,a)=>{let o=(1-a/(Ki[e].length-1))**1.66;return[r[0]+(this.shift[0]+s)*o,r[1]+(this.shift[1]-.61*(1-t)-.24*(1-i))*o,r[2]+(this.shift[2]-.6*(1-t)-.16*(1-i))*o]})}get path(){let{path:e,kind:t}=this.step;return t!=="open"?e:e.map((i,s)=>{let r=(1-s/(e.length-1))**1.65;return i.map((a,o)=>a+this.shift[o]*r)})}get target(){let{branch:e,kind:t,slot:i}=this.step,s=this.path;return e!==void 0?It(this.branch(e),t==="clip"?br[i]:t==="cut"?Mr:.5):s.length>1?It(s,this.fraction):s[0]}progress(e,t,i){let s=va.findIndex(r=>r.kind===e&&(t==null||r.branch===t)&&(i==null||r.slot===i));return this.index>s?1:this.index<s?0:this.incident?.saved??this.fraction}fail(e,t=!1){return this.errors++,t&&this.risks++,this.events.push({title:e,time:this.elapsed,error:!0}),{message:e,risk:t}}press(e,t,i,s=!1){if(this.done||this.held)return{};this.started=!0;let r=this.step;if(["hook","scissors"].includes(i)&&(i!==r.tool||ut(e,this.target)>.48)){let a=Dh(this,e);if(a)return bi(this,"\u9510\u5668\u63A5\u89E6\u56CA\u58C1",a)}if(["clip","cut","identify","open"].includes(r.kind)&&Pi(e.slice(0,2),vo.map(a=>a.slice(0,2))).distance<.245&&e[2]<1.27)return this.fail("\u9760\u8FD1\u4E3B\u80C6\u7BA1\uFF0C\u5DF2\u963B\u6B62\u64CD\u4F5C",!0);if(t!==r.side||i!==r.tool)return this.fail("\u8BF7\u9009\u62E9"+(r.side?"\u53F3":"\u5DE6")+"\u4FA7"+xo[r.tool]);if(r.kind==="identify"){let a=Pi(e,this.branch(r.branch)),o=Pi(e,this.branch(1-r.branch));if(o.distance<a.distance&&o.distance<.29)return this.fail("\u8FD9\u662F"+(r.branch?"\u80C6\u56CA\u7BA1":"\u80C6\u56CA\u52A8\u8109")+"\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21");if(a.distance>(s?.34:.24))return this.fail("\u8BF7\u70B9\u9009\u4E00\u6761\u8FDE\u63A5\u80C6\u56CA\u7684\u7ED3\u6784")}else if(ut(e,this.target)>(s?.36:.265))return this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u6807\u8BB0\u5904");return r.path.length===1&&!r.hold?this.advance():(this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};let i=this.step;if(!this.incident&&i.tool==="hook"&&Pi(e,this.path).distance>.42){let s=Dh(this,e);if(s)return bi(this,"\u9510\u5668\u504F\u79BB\u8DEF\u5F84",s)}if(i.hold)ut(e,this.target)<.39&&(this.fraction=z(this.fraction+t/i.hold));else{let s=this.path,r=Pi(e,s);r.distance<.46&&(this.fraction=Math.max(this.fraction,r.t)),ut(e,s.at(-1))<.16&&(this.fraction=1)}return i.tune?this.fraction>=1?this.up():{}:this.fraction>=.995?this.advance():{}}up(e=!0){if(this.held&&this.step.tune){if(e)return Dp(this);this.fraction=0}return this.held=!1,{}}advance(e=!1){if(this.events.push({title:this.step.title,time:this.elapsed,demo:e}),e&&this.demoSteps++,this.incident)return Lp(this);let t=this.step.finding,i=this.practiceLeak&&this.step.kind==="pull";return this.index++,this.held=!1,this.fraction=0,i?bi(this,"\u610F\u5916\u7A7F\u7834"):t&&(e||this.challenge||this.fit<.53)?bi(this,"\u529F\u80FD\u590D\u67E5"):{advanced:!0}}};var{sin:Qi,cos:Ms,PI:Uh,abs:yo,exp:Ss,hypot:$x}=Math,Qe=2*Uh,at=(n,e=0,t=0)=>({u:n,l:e,z:t}),Bn=(n,e)=>n.map((t,i)=>t-e[i]),es=(n,e,t=1)=>n.map((i,s)=>i+t*e[s]),Re=(n,e=0,t=0,i=0)=>[n[0]+e,n[1]+t,n[2]+i],lt=(n,e)=>$x(n[0]-e[0],n[1]-e[1]);var Qt=60,Jx=()=>({x:[0,0,0],v:[0,0,0],f:[0,0,0],damage:0,fatigue:0,seal:0,stress:0,goalSeal:0,goalStress:0}),kp=[0,0,0],Ii=class{constructor(e){this.spec=e,this.loop=e.id==="coronary",this.zones=e.both?2:1,this.rows=Array.from({length:2*this.zones},()=>Array.from({length:Qt+1},Jx)),this.beat=0,this.late=0,this.open=0,this.pressure=0,this.setTies([])}norm(e){return this.loop?e-Math.floor(e):z(e)}diff(e,t){let i=e-t;return this.loop?i-Math.round(i):i}index(e){return this.loop?(e+Qt)%Qt:z(e,0,Qt)}row({l:e,z:t}){return this.rows[2*t+e]}at(e){return this.row(e)[this.index(Math.round(e.u*Qt))]}displacement(e){let t=this.norm(e.u)*Qt,i=Math.floor(t),s=this.row(e);return Fe(s[i].x,s[this.index(i+1)].x,t-i)}setTies(e,t=!1){let{count:i}=this.spec;this.zoneSeal=[];for(let s=0;s<this.zones;s++){let r=0;for(let a=0;a<=Qt;a++){let o=0,l=0;for(let c of e){if(c.a.z!==s)continue;let f=this.diff(a/Qt,c.u)*i/this.zones,h=Ss(-2.9*f*f);o+=h*c.quality,l+=h*c.load}for(let c=0;c<2;c++){let f=this.rows[s*2+c][a];f.goalSeal=z(o),f.goalStress=l,t&&(f.seal=f.goalSeal,f.stress=f.goalStress)}a<Qt&&(r+=z(o))}this.zoneSeal.push(r/Qt)}this.seal=this.zoneSeal.reduce((s,r)=>s+r,0)/this.zones}weakest(){let e=1/0,t;for(let i=0;i<this.zones;i++)for(let s=0;s<Qt;s++){let r=this.rows[2*i][s],a=r.seal-.012*Qi(Uh*s/Qt);a<e&&(e=a,t=at(s/Qt,0,i))}return t}load(e,t,i=3.7){let s=this.row(e),r=Math.round(e.u*Qt);for(let a=-12;a<=12;a++){if(!this.loop&&(a+r<0||a+r>Qt))continue;let o=s[this.index(a+r)],l=Ss(-((this.diff((a+r)/Qt,e.u)*Qt/i)**2));for(let c=0;c<3;c++)o.f[c]+=l*t[c]}}integrate(e){let t=Math.max(1,Math.ceil(e*150)),i=e/t,s=this.spec.frail,r=1-Ss(-e*12);for(let a of this.rows){for(let o of a)o.seal+=(o.goalSeal-o.seal)*r,o.stress+=(o.goalStress-o.stress)*r;for(let o=0;o<t;o++){for(let l=0;l<(this.loop?Qt:Qt+1);l++){let c=a[l],f=a[this.index(l-1)].x,h=a[this.index(l+1)].x;for(let u=0;u<3;u++){let d=(1+.45*c.stress-.59*c.damage)*c.x[u],m=4*((f[u]-c.x[u])*(1-.93*Math.max(c.damage,a[this.index(l-1)].damage))+(h[u]-c.x[u])*(1-.93*Math.max(c.damage,a[this.index(l+1)].damage)));c.v[u]+=i*(395*(z(c.f[u]*s,-.45,.45)+m-d)-31*c.v[u])}}for(let l of a)for(let c=0;c<3;c++)l.x[c]=z(l.x[c]+l.v[c]*i,-.4,.4)}for(let o of a)o.f.fill(0);this.loop&&(a[Qt].x=a[0].x)}}vascular(e,t=0){let{width:i,length:s,motion:r,slope:a=0,diamond:o,vein:l}=this.spec,c=this.spec.angle+(this.workingAngle||0),f=e.u*Qe,h=e.l?1:-1,u=Qi(f),d=Ms(f),{seal:m,stress:x,damage:g}=this.at(e),p=Ss(-3*t),v=this.pressure*(1-m),b=.126*g*(1-.8*m)*p+.019+.159*(1-m)+.065*v+.022*(l?1:0)*Qi(6*f),y=(o?1/(yo(d)+yo(u)+.04):1)+.019*Qi(3*f)+.009*Ms(9*f),S=(y*s+h*(b+t))*u,M=(y*i+h*(b+t))*d+(this.cut?.sample(.5+.5*u)||0)*p,T=r*(this.mobility??1)*(this.beat*.68+this.late*.32),_=.75+.087*Qi(f-.25)+a*S+T*(.13+.037*M)+.041*Ms(4*f)*p+.048*p*x*Ms(26*f)-.061*x*p-.076*h*p*(1-.79*m);return[M*Ms(c)-S*Qi(c)+.066*T+(this.skew||0)*.2*p*(e.l?0:1),M*Qi(c)+S*Ms(c)+.096*T,_]}papillary(e){let t=this.impaired?(1-(e>0?this.papR:this.papL))*(e>0?1:.66):0;return[e*(.79+.29*t),-.26-.14*t,-.57-.48*t+.12*this.beat]}side(e){return this.spec.both?e?1:-1:this.spec.anterior?1:-1}center(e){return this.spec.both?e?-.47:.46:this.spec.center}leaf(e,t,i,s=0){let{span:r,shape:a}=this.spec,o=Math.sqrt(Math.max(1e-4,1-(e/1.89)**2)),l=i===-1,c=i*o*(l?1.38:1.24)-.032,f=0,h=0,u=kp,d=this.spec.both&&i===1?1:0,m=(e-this.center(d))/(2*r)+.5,x=Ss(-((Math.max(0,yo(m-.5)-.47)*7)**2));if(a==="chord"?this.side(d)===i:a==="band"?l:!0){let w=a==="chord"?t>.875?0:1:a==="band"?t>.07?0:1:l?0:1,C=at(z(m),w,d),R=this.at(C);f=x*(1-R.seal),h=R.stress*x;let I=x*(a==="band"?(1-t)**3:t*t),F=this.displacement(C);if(a==="chord"||a==="band"){let D=this.displacement(at(C.u,1-w,d)),N=a==="band"?z(t/.14):z((t-.74)/.21);u=Fe(w?F:D,w?D:F,N).map(H=>H*I)}else u=F.map(D=>D*I);R.damage&&(u[1]+=i*(w?-1:1)*R.damage*I*.094*(1-.77*R.seal),u[2]-=.084*R.damage*I)}a==="cleft"&&(f=0,u=kp,h=0),this.impaired&&(f=0,h=0);let p=a==="band"?this.seal:this.band?.seal||0;if(l&&this.band&&!this.impaired){let w=this.band,C=z(e/(2*w.spec.span)+.5),R=w.displacement(at(C,t>.08?0:1));u=es(u,R,(1-t)**3)}let v=this.open,b=l?.073*Ms(5.1*e+.29):0,y=-.16+.094*Qi(2.8*e)+.041*Qi(8*e)+b*v+i*o*(.12+.29*v+.13*f*(1-v)+.112*this.pressure*f-.106*(1-v)*this.pressure),S=a==="edge"?x-f:0,M=(c+(l?.136*p:0))*(1-t)+(y-i*S*(.108+.29*v))*t,T=(a==="chord"?.33:.12)*f,_=l?.085*Ss(-(((yo(e)-.74)/.12)**2))*t**4:0,A=.54-(this.lengthBias||0)*.31*t*t*h+.14*o+.124*Qi(Uh*t)+.042*Ms(4*e+3*t)+t*o*(.12-.58*v)+t*t*(T*(1-.49*v)-.107*h)+.047*h*Ms(e*34)*t;if(l&&a==="cleft"&&s){let w=z((t-.29)/.71),C=at(z((t-.35)/.65),s<0?0:1),R=this.at(C),I=Ss(-6*yo(e-this.spec.center)),F=w*(.052+.175*(1-R.seal)+this.pressure*.075*(1-R.seal)),D=this.displacement(C);u=[(s*F+D[0]*w)*I,D[1]*I*w,D[2]*I*w]}if(this.impaired){let w=(e<0?this.papL:this.papR)||0,R=this.restriction*(.53+.47*Ss(-((e-.47)**2)*1.8))*t*t*o*(l?1:.64),I=i*(.31*R*(1-.44*this.reduction)+.135*(1-this.reduction)*o*(1-t)),F=this.band.displacement(at(this.band.norm(Math.atan2(i*o,e/1.89)/Qe),0)),D=(1-t)**3;return[e*(1+.072*D)+F[0]*D,M+I-_+F[1]*D,A-.49*R-.07*(1-w)*t+F[2]*D]}let P=this.redundant&&!l?t*t*o*(1-.44*this.pressure):0;return[e+u[0],M+u[1]-_-.102*P,A+u[2]-.47*_+.083*P]}point(e,t=0){if(this.loop)return es(this.vascular(e,t),this.displacement(e),Ss(-4*t));let{shape:i,span:s,center:r}=this.spec,{u:a,l:o,z:l}=e,c=this.center(l)+(2*a-1)*s;if(i==="cleft")return this.leaf(r,.35+.65*a,-1,o?1:-1);if(i==="band"){let f=(this.leaflet||this).leaf(c,o?.018:.195,-1);return o&&(f[2]+=.12+.126*(1-this.at(e).seal)),f}return i==="edge"?this.leaf(c,.988,o?1:-1):this.leaf(c,o?.725:.975,this.side(l))}hit(e,t=()=>!0){let i=1/0,s;for(let r=0;r<this.zones;r++)for(let a=0;a<2;a++)if(t(a,r))for(let o=0;o<=Qt;o++){let l=at(o/Qt,a,r),c=lt(e,this.point(l));c<i&&(i=c,s=l)}return{a:s,d:i}}contact(e,t){return ut(this.point(e),t)}};var{max:_a,min:Kx,exp:bo,abs:HM,hypot:kh,acos:jx}=Math,Nh=class{constructor(){this.offset=new Float32Array(81),this.depth=new Float32Array(81),this.until=0}sample(e){let t=z(e)*80,i=Math.floor(t);return this.offset[i]+(this.offset[Kx(80,i+1)]-this.offset[i])*(t-i)}extend(e,t,i){let s=Math.round(80*z(e));if(s<=this.until)return;let r=this.until,a=this.offset[r];for(let o=r+1;o<=s;o++)this.offset[o]=a+(t-a)*(o-r)/(s-r),this.depth[o]=z(.56-i);this.until=s}};function Nl(n,e,t,i,s){let r=n.cuts[e]??=new Nh;r.extend(t,z(i,-.33,.33),s),e==="slit"&&(n.sites[0].m.cut=r),e==="atrialCut"&&(n.sites[2].m.cut=r),e==="skin"&&(n.skin.m.cut=r)}function Li(n,e,t){return n.cuts[e]?.sample(t)||0}function Ol(n,e,t=1,i=1){let s=n.row(e),r=s.length-1,a=Math.round(e.u*r);for(let o=-6;o<=6;o++){if(!n.loop&&(a+o<0||a+o>r))continue;let l=s[n.index(a+o)],c=o*i,f=bo(-((c/(c<0?1.55:3.3))**2));l.damage=z(l.damage+t*f*(1-.41*l.damage))}}function Op(n,e){let t=n.m;for(let i of n.hand){if(i?.kind!=="support"||!i.a)continue;let s=t.at(i.a),r=kh(...Bn(i.p,i.start)),a=_a(0,r-.47-.07*s.seal);a&&(s.fatigue=z(s.fatigue+e*a*3.6*t.spec.frail),s.fatigue>.42&&!i.torn&&r<.87/Math.sqrt(n.spec.frail)&&(i.torn=!0,n.tear(i.a,"\u6301\u7EED\u7275\u5F15\u9020\u6210\u5207\u7F18\u6495\u88C2")))}}function Np(n,e,t){let i=Bn(e,n),s=Bn(t,e),r=kh(...i)*kh(...s);return r<1e-6?0:jx(z(i.reduce((a,o,l)=>a+o*s[l],0)/r,-1,1))}function Qx(n,e,t,i,s){let r=bo(i*t),a=bo(.78*i*t),o=e>n*r?e/a:e*r<n?e*a:n;return n+(o-n)*(1-bo(-s*19))}function Bp(n,e){let t=n.working,i=n.m,s=t?.a,r=0,a=t?_a(.06,n.force||0,.57*t.take*(n.stage===2?1:.79)):.032;if(t&&t.b&&n.stage===2){let o=i.point(t.a),l=i.point(t.b),c=Np(o,l,t.end),f=bo(-(.09+.06*i.at(t.b).damage)*c);t.friction=1-f,r=a*(1-f),a*=f}for(let o=n.pending.length-1;o>=0;o--){let l=n.pending[o],{a:c,b:f}=l,h=i.point(c),u=i.point(f);if(!s){s=c;continue}let d=i.point(s),m=Np(h,u,d)+.34,x=.104+.073*i.at(f).damage+.028*(l.load||0),g=Qx(l.tension||0,a,m,x,e);l.sliding=Math.abs(g-(l.tension||0))>.0015,l.tension=g,l.peak=_a(g,l.peak||0),l.turn=m,r+=_a(0,a-g);let p=g*.21/_a(.64,lt(d,u)),v=d.map((y,S)=>(y-u[S])*p);i.load(f,v,3.4),i.load(s,v.map(y=>-y),3.4);let b=u.map((y,S)=>(y-h[S])*g*.33);i.load(c,b),i.load(f,b.map(y=>-y)),s=c,a=g}n.friction=z(r),n.maxDrag=_a(n.maxDrag,n.friction)}function zp(n,e,t){if(n===e)return t;let i=z(.72*(n.tension||0)+.28*(n.peak||0));return z(.78*t+.22*i,.1,1.1)}var{sin:Vp,cos:Gp,exp:Bl}=Math,ct=n=>(n=z(n),n*n*(3-2*n));function Di(n){return n-=Math.floor(n),ct(n/.18)*(1-ct((n-.26)/.245))+.052*ct((n-.77)/.13)*(1-ct((n-.9)/.1))}function zl(n,e,t,i,s=e,r=0,a=0,o=0){let[l,c,f]=n,h=l-t[0],u=c-t[1],d=z(.48-c*.24),m=z((2.68-c)*.61),x=i*Bl(-1.62*(h*h+u*u)),g=r*Bl(-.81*(l-.61)**2-.63*(c+1.06)**2),p=m*(1-.959*x)*(1-.78*g),v=p*(s+(e-s)*d),b=(.205*d-.084)*p*s,y=l-.14+.34*c,S=f+.14,M=1-.089*v,T=i*Bl(-47*(Math.abs(h)-.46)**2-6*u*u),_=.167*g-.104*o*z((1.93-c)*.71);return[l+_*y-.143*a*c*m+M*(y*Gp(b)+S*Vp(b))-y+v*.047,c+_*.78*c+a*(.31+.11*l)*m+v*(.115-.079*c-.025*y)+.034*p*(s-e),f+_*(f+.56)+.16*a*m+M*(S*Gp(b)-y*Vp(b))-S+v*(.228-.038*c)-.074*T]}var Hp=`
uniform float pulse,late,stability;
uniform vec2 anchor;
uniform float unload,remodel,lift;
uniform vec3 contactA,contactB,tugA,tugB;
vec3 contract(vec3 p){
  vec2 d=p.xy-anchor;
  float apex=clamp(.48-p.y*.24,0.,1.);
  float k=clamp((2.68-p.y)*.61,0.,1.)*(1.-.959*stability*exp(-1.62*dot(d,d)));
  vec2 r=p.xy-vec2(.61,-1.06);
  float region=remodel*exp(-.81*r.x*r.x-.63*r.y*r.y);
  k*=1.-.78*region;
  float s=k*mix(late,pulse,apex), angle=(.205*apex-.084)*k*late;
  vec2 q=vec2(p.x-.14+.34*p.y,p.z+.14);
  float dx=abs(d.x)-.46;
  float pad=stability*exp(-47.*dx*dx-6.*d.y*d.y);
  vec2 offset=(1.-.089*s)*mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q-q;
  vec2 da=p.xy-contactA.xy,db=p.xy-contactB.xy;
  vec3 drag=exp(-4.2*dot(da,da))*tugA+exp(-4.2*dot(db,db))*tugB;
  vec3 empty=(.104*unload*clamp((1.93-p.y)*.71,0.,1.)-.167*region)*vec3(q.x,.78*p.y,p.z+.56);
  drag+=lift*clamp((2.68-p.y)*.61,0.,1.)*vec3(-.143*p.y,.31+.11*p.x,.16);
  return p+drag-empty+vec3(offset.x+s*.047,s*(.115-.079*p.y-.025*q.x)+.034*k*(late-pulse),offset.y+s*(.228-.038*p.y)-.074*pad);
}`,Wp=`
  vec3 n=normalize(norm)*mat3(viewMatrix);
  vec3 a=normalize(cross(n,abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0)));
  vec3 b=cross(n,a), warped=contract(pos);
  norm=mat3(viewMatrix)*normalize(cross(contract(pos+a*.007)-warped,contract(pos+b*.007)-warped));
  pos=warped;
`;function qp(n){if(n.stopped)return 0;let e=(t,i)=>Bl(-(((n.cycle-t)/i)**2));return n.id==="coronary"||n.id==="pci"?(.15+.71*e(.535,.154)+.22*(1-n.beat))*(n.id==="pci"?n.lumen:.4+.6*n.graft):n.id==="aortic"?(.41+.59*n.progress("fasten"))*n.beat-.54*n.residual("cuff")*(1-n.beat):n.id==="pvi"?.15+.8*e(.59,.2):n.id==="mitral"?n.opening*(.08+.94*e(.54,.116)+.41*e(.888,.068))-.65*(1-n.correction)*n.beat*(1-n.opening):(.29+.36*e(.36,.2)+.19*e(.81,.12))*(1-ct(n.progress("unroll"))+.38*n.residual("gap"))}function Zp(){return{lv:1.15,la:.76,ao:1.02,vein:2.6,bed:.24,reservoir:.63,distalAverage:.22,reverseAverage:0,forwardAverage:.2,pressure:.85,distal:.23,sam:0,lvotDrop:0,history:[],reverseMean:0,distalMean:0,transit:0,baseline:.19,forward:0,regurgitation:0,ventricular:0,atrial:.19,graft:0,leakPressure:1,escaped:0}}var{max:ts,min:Xp,exp:Yp,sqrt:e1}=Math;function $p(n,e){if(!(e>0))return;let t=n.hemo,i=n.pump,s=n.state,r=ts(1,Math.ceil(e/.006)),a=e*n.speed/r,o=n.afterload,l=n.remodel,c=n.residual,f=n.cor&&s.seat>.8&&n.sites[0].ties.length>0,h=n.sites[0].ties.reduce((w,C)=>w+ts(0,C.load-.72),0),u=f?1.19*s.proximal*(1-c)/(1+h*1.75):0,d=n.lvot,x=n.sam&&n.sites[0].ties.length>0?z(.14+.17*n.sites[1].m.seal+.43*d.deficit+.29*d.drive+.34*(.62-(s.cordL+s.cordR)*.5)):0,g=1-i.cross,p=i.rhythm*g,v=n.cor?n.impaired?.068:.12:.54,b=n.cor?0:z(c*(n.secondary?.89:.68)+l*o*.064);function y(w,C,R){let I=Xp(ts(0,t[w]-.015),ts(0,R*a));return t[w]-=I,t[C]+=I,I/a}let S=0,M=0;for(let w=0;w<r;w++){let C=n.cycle-(r-w-1)*a*n.bpm/60,R=Di(C)*p,I=.029*t.vein,F=.84*t.ao,D=.26*t.la,N=(.087+1.87*R*(1-.48*l)*(1+.53*d.drive))*ts(0,t.lv-.12-.076*l),H=t.bed*.85+.29*R,j=y("ao","bed",g*v*(F-H)),q=y("ao","bed",u*(F-H));y("bed","vein",1.14*(t.bed*.85-I)),y("ao","vein",(F-I)*.61/(1+.5*o)),y("vein","la",(1-i.drain)*n.preload*ts(0,I-.09*D)*17);let $=y("la","lv",8.9*(D-N)*(1-.22*n.afterload)),Q=z(x*R*(1+.14*z(.95-t.lv)));t.sam+=(Q-t.sam)*(1-Yp(-a*32));let K=z((t.sam-.22)*1.17)**2,ie=y("lv","la",(b+.5*K)*2.35*ts(0,N-D)),pe=y("lv","ao",g*5.39*(N-F)*(1-.95*K)/(1+.33*o));t.lvotDrop=pe>0?ts(0,N-F):0;let Z=n.overview||n.skinSeam?"ao":n.cor?"bed":"la";y(Z,"escaped",.019*n.spill);let X=.89*i.flow;y("vein","reservoir",.89*i.drain),y("reservoir","ao",X);let G=(t.reservoir-.63)*.46;G>0?y("reservoir","vein",G):y("vein","reservoir",-G),t.pressure=F,t.atrial=D,t.ventricular=N,t.forward=$,t.eject=pe,t.distal=j+q,t.graft=q,t.regurgitation=ie,S+=a*t.distal,M+=a*ie,t.transit+=a*q;let oe=1-Yp(-a*1.83);t.distalAverage+=(t.distal-t.distalAverage)*oe,t.forwardAverage+=(pe-t.forwardAverage)*oe,t.reverseAverage+=(ie-t.reverseAverage)*oe,t.baseline=n.cor?ts(0,g*v*(F-H)):$-1.64*ts(0,N-D)}t.history.push([e,S/(r*a),M/(r*a)]);let T=0,_=0,A=0,P=60/Math.max(1,n.bpm*n.speed);for(let w=t.history.length-1;w>=0;w--){let[C,R,I]=t.history[w],F=Xp(P-T,C);if(T+=F,_+=R*F,A+=I*F,T>=P){t.history.splice(0,w);break}}T>0&&(t.distalMean=_/T,t.reverseMean=A/T),i.graftTransit=t.transit,t.leakPressure=z(.37+.65*t.pressure+.12*e1(t.distal),.6,1.33)}function Jp(n,e){if(e.id==="coronary"){let t=n.get("strategy")==="offpump",i=n.get("profile")==="ischemic";return t||i?{...e,offpump:t,ischemic:i}:e}return n.get("profile")==="sam"?{...e,sam:!0}:n.get("profile")==="secondary"?{...e,secondary:!0}:e}function Kp(n,e){n.offpump=!!n.spec.offpump,n.secondary=!!n.spec.secondary,n.impaired=!!n.spec.ischemic||n.secondary,n.sam=!!n.spec.sam,n.lvot={deficit:0,drive:0,beats:0,peak:0,restored:0,grad:0},n.afterload=0,n.preload=1,n.remodel=n.secondary?1:n.impaired?.68:0,n.stress={baseline:null,loaded:null,seconds:0,beats:0};let t=e.slice();return n.offpump&&(t.splice(t.indexOf("purse"),7,"position"),t.splice(t.indexOf("air"),6,"releaseHeart","review"),t.splice(t.indexOf("removeA"),1),t[t.indexOf("check")]="standby"),n.sam&&t.splice(t.indexOf("review"),0,"outflow","refill"),n.secondary&&t.splice(t.indexOf("anchor"),3,"tether","align"),n.impaired&&t.splice(t.indexOf("review"),0,"loadTest"),t}function jp(n){return n.sam?"P2 \xB7 \u524D\u53F6\u524D\u79FB\u98CE\u9669":n.secondary?"\u5FC3\u5BA4\u91CD\u6784 \xB7 \u7EE7\u53D1\u53CD\u6D41":n.cor?(n.impaired?"\u7F3A\u8840\u4F4E\u50A8\u5907":"\u524D\u964D\u652F")+(n.offpump?" \xB7 \u4E0D\u505C\u640F":" \xB7 \u505C\u640F"):"\u539F\u53D1 P2 \u8131\u5782 \xB7 \u505C\u640F"}function Gl(n){let e=n.state,t=(e.papL+e.papR)*.5,i=Math.abs(e.papL-e.papR);return z(1-.66*t+.34*i+.17*n.afterload)}function Qp(n){let e=n.state,t=Gl(n),i=n.sites[1].m.seal,s=Math.abs(e.sizeL-e.sizeR)+Math.abs(.64-(e.sizeL+e.sizeR)*.5);return z(.46*t+.49*(1-i)+.42*s+.09*n.afterload)}var Vl=class extends Ii{constructor(e){super({id:"mitral",shape:"ring",count:10,frail:.97}),this.loop=!0,this.owner=e}point(e,t=0){let i=this.owner.state,s=e.u*Qe,r=this.at(e),a=Math.sin(s),o=Math.cos(s),l=o<0?i.sizeL:i.sizeR,c=(.155-.116*r.seal)*(e.l?1:-1),f=1.12-.18*l-.062*r.seal;return es([o*(1.7*f+c+t),a*(1.23*f+c+t)-.073,.81+.088*Math.cos(2*s)+.041*a+.047*e.l-.044*r.stress-.166*r.damage*(1-.72*r.seal)],this.displacement(e))}};function t1(n){if(n.sam&&(n.sites[0].m.redundant=!0),!n.secondary)return;let e=n.sites[0].m,t=n.state;e.restriction=Gl(n),e.papL=t.papL,e.papR=t.papR,e.reduction=n.sites[1].m.seal*(t.sizeL+t.sizeR)*.5,e.impaired=!0,n.tent=Math.max(0,.7-e.leaf(.39,1,-1)[2])}var Sr={outflow:["\u6536\u7F29\u671F\u524D\u5411\u8FD0\u52A8","\u5DE6\u53F3\u4E0A\u63A8\u6A21\u62DF\u51CF\u5145\u76C8\u548C\u6536\u7F29\u589E\u5F3A\u3002\u5206\u522B\u8C03\u8282\uFF0C\u5BF9\u7167\u524D\u53F6\u3001\u5BA4\u95F4\u9694\u4E0E\u6D41\u51FA\u9053\u3002\u4E24\u67C4\u90FD\u8FC7\u4E2D\u6BB5\u540E\u89C2\u5BDF\u4E24\u5468\u671F\u3002"],refill:["\u6062\u590D\u57FA\u7EBF\u590D\u6D4B","\u5206\u522B\u653E\u4F4E\u4E24\u67C4\uFF0C\u89C2\u5BDF\u524D\u53F6\u4E0E\u5BA4\u95F4\u9694\u8DDD\u79BB\u3001\u53CD\u6D41\u548C\u6D41\u51FA\u9053\u538B\u5DEE\u7684\u6539\u53D8\u3002\u6062\u590D\u540E\u89C2\u5BDF\u4E24\u5468\u671F\u3002"],standby:["\u4E0D\u505C\u640F\u51C6\u5907","\u5206\u522B\u4E0B\u62C9\u4E24\u4FA7\u6838\u5BF9\u67C4\uFF0C\u786E\u8BA4\u6297\u51DD\u548C\u5907\u7528\u652F\u6301\u3002\u6B64\u8DEF\u5F84\u5FC3\u810F\u6301\u7EED\u640F\u52A8\u3002"],position:["\u5FC3\u8868\u6446\u4F4D","\u5206\u522B\u5411\u5DE6\u4E0A\u3001\u53F3\u4E0A\u8F7B\u63D0\u7275\u5F15\u5E26\u3002\u89C2\u5BDF\u5145\u76C8\u53D8\u5316\uFF0C\u5C06\u4E24\u4FA7\u4FDD\u6301\u5728\u4E2D\u6BB5\u540E\u677E\u624B\u3002"],releaseHeart:["\u5FC3\u810F\u590D\u4F4D","\u5C06\u4E24\u4FA7\u7275\u5F15\u5E26\u5411\u4E0B\u9001\u56DE\uFF0C\u91CA\u653E\u5C40\u90E8\u7A33\u5B9A\uFF0C\u89C2\u5BDF\u640F\u52A8\u4E0E\u8FDC\u7AEF\u8840\u6D41\u3002"],tether:["\u74E3\u4E0B\u7275\u62C9\u8BC4\u4F30","\u79FB\u52A8\u4E24\u4FA7\u4E73\u5934\u808C\u7275\u5F15\u7EBF\uFF0C\u5411\u5185\u4E0A\u65B9\u8C03\u6574\u7275\u62C9\u65B9\u5411\uFF0C\u89C2\u5BDF\u74E3\u53F6\u53D7\u9650\u7A0B\u5EA6\u3002\u4E24\u4FA7\u4FDD\u7559\u5728\u4E2D\u6BB5\u3002"],align:["\u6210\u5F62\u73AF\u5BF9\u4F4D","\u5411\u5185\u62C9\u52A8\u4E24\u4FA7\u73AF\u67B6\uFF0C\u89C2\u5BDF\u74E3\u73AF\u4E0E\u7F1D\u5408\u7F18\u95F4\u8DDD\u3002\u8C03\u6574\u81F3\u4E2D\u6BB5\u5E76\u4FDD\u6301\u4E24\u7AEF\u63A5\u8FD1\u3002"],loadTest:["\u8D1F\u8377\u5BF9\u7167","\u5C06\u53F3\u4FA7\u8D1F\u8377\u67C4\u4ECE\u4E0B\u5411\u4E0A\u63A8\uFF0C\u4FDD\u6301\u4E24\u4E2A\u6A21\u62DF\u5468\u671F\u518D\u677E\u5F00\u3002\u53EF\u56DE\u9000\u89C2\u5BDF\u66F2\u7EBF\uFF0C\u7ED3\u679C\u4EC5\u4EE3\u8868\u6A21\u578B\u3002"]};function em(n,e){let t=n.state,i=s=>{for(let r of[-1,1])s(r,r<0?"L":"R")};switch(n.phase){case"outflow":i((s,r)=>e("challenge"+r,s<0?"\u51CF\u5C11\u5145\u76C8":"\u589E\u5F3A\u6536\u7F29",[s*2.34,-.83,1.23],[0,1.66,0]));break;case"refill":i((s,r)=>{let a=t["challenge"+r];e("return"+r,s<0?"\u6062\u590D\u5145\u76C8":"\u6062\u590D\u6536\u7F29",[s*2.34,-.83+a*1.66,1.23],[0,-a*1.66,0])});break;case"standby":i((s,r)=>e("backup"+r,s<0?"\u6297\u51DD\u6838\u5BF9":"\u5907\u7528\u652F\u6301",[s*2.27,.54,1.23],[0,-1.12,0]));break;case"position":i((s,r)=>e("move"+r,"\u7275\u5F15\u5E26",[s*1.32,-.86,1.21],[s*.58,1.31,.19]));break;case"releaseHeart":i((s,r)=>e("let"+r,"\u7275\u5F15\u5E26",[s*(1.32+.58*t["move"+r]),-.86+1.31*t["move"+r],1.34],[-s*.47,-.95,-.12]));break;case"tether":i((s,r)=>e("pap"+r,s<0?"\u524D\u5916\u4FA7\u7275\u5F15":"\u540E\u5185\u4FA7\u7275\u5F15",[s*1.16,-.54,1.06],[-s*.94,.68,.12]));break;case"align":i((s,r)=>e("size"+r,"\u73AF\u67B6",[s*1.97,.16,1.16],[-s*.75,-.2,.02]));break;case"loadTest":e("load","\u76F8\u5BF9\u8D1F\u8377",[2.34,-.83,1.23],[0,1.66,0]);break}}var Oh=["position","tether","align"];function tm(n){let e=n.state;return n.phase==="outflow"||n.phase==="refill"?n.lvot.beats>=2:n.phase==="loadTest"?e.load>.85&&n.stress.beats>=2:Oh.includes(n.phase)?n.handles.every(t=>t.value>.39&&t.value<.9):n.handles.every(t=>t.value>.81)}function nm(n,e){let t=n.state;n.afterload+=((t.load||0)-n.afterload)*(1-Math.exp(-5*e));let i=(t.moveL*(1-t.letL)+t.moveR*(1-t.letR))*.5;if(n.preload=1-z(.17*i+.38*Math.max(0,i-.63)+.17*Math.abs(t.moveL-t.moveR)*(1-t.letL),0,.48),n.sam){let s=n.lvot;s.deficit=t.challengeL*(1-t.returnL),s.drive=t.challengeR*(1-t.returnR),n.preload*=1-.48*s.deficit;let r=n.phase==="outflow",a=n.phase==="refill",o=r?Math.min(s.deficit,s.drive)>.51:a&&Math.max(s.deficit,s.drive)<.08;if(s.beats=o?s.beats+e*n.bpm*n.speed/60:0,o){let l=r?"peak":"restored";s[l]=Math.max(s[l],n.hemo.sam),r&&(s.grad=Math.max(s.grad,n.hemo.lvotDrop))}}t1(n),n.phase==="loadTest"&&((n.stress.baseline==null||t.load<.02)&&(n.stress.baseline=n.cor?n.hemo.distalMean:n.hemo.reverseMean),n.stress.seconds=t.load>.85?n.stress.seconds+e:0,n.stress.beats=t.load>.85?n.stress.beats+e*n.bpm*n.speed/60:0,n.stress.beats>=2&&(n.stress.loaded=n.cor?n.hemo.distalMean:n.hemo.reverseMean))}function im(n,e){let t=n.pump,i=n.hemo,s=n.phase==="saline",r=s?-.86*n.head:i.baseline,a=s?-n.head*n.residual:n.cor?i.distal:i.forward-i.regurgitation;for(t.forward=n.cor?i.graft:i.forward,t.regurgitation=s?n.head*n.residual:i.regurgitation,t.sample+=e;t.sample>=.04;)t.sample-=.04,t.traces.push([t.flow,t.output*(.12+.83*n.beat),r,a,s,i.sam,i.lvotDrop]),t.traces.length>100&&t.traces.shift()}function sm(n,e,t){let i=n.pump,s=n.sam&&["outflow","refill","review"].includes(n.phase),r=s||n.testing||n.offpump||["loadTest","review","removeV","reverse","removeA","hemostasis","drains","close"].includes(n.phase),a=s?"\u524D\u53F6\u524D\u79FB \xB7 \u7070\u7EBF\u4E3A\u6D41\u51FA\u9053\u538B\u5DEE":r?(n.cor?"\u8FDC\u7AEF\u6D41\u91CF":n.phase==="saline"?"\u9759\u6001\u6CE8\u6C34":"\u74E3\u53E3\u6D41\u5411")+" \xB7 \u7070\u7EBF\u4E3A\u57FA\u7EBF":"\u6CF5\u56DE\u8F93\u4E0E\u81EA\u4E3B\u640F\u52A8";t.textContent!==a&&(t.textContent=a);let o=e.getContext("2d"),l=r?54:86;o.clearRect(0,0,360,96),o.lineWidth=1,o.strokeStyle="#59707866",o.beginPath();for(let f=0;f<360;f+=45)o.moveTo(f,0),o.lineTo(f,96);for(let f of[l,l-34,l+34])o.moveTo(0,f),o.lineTo(360,f);o.stroke();let c=i.traces;for(let f=0;f<2;f++){o.lineWidth=f?3:2.4,o.strokeStyle=r?f?"#65e9c6":"#92a2ad":f?"#f78a7c":"#61cbea",o.beginPath();for(let h=0;h<c.length;h++){let u=(100-c.length+h)*3.6,d=l-(r?47:72)*z(s?c[h][6-f]:c[h][f+(r?2:0)],-.87,1.08);if(r&&c[h][4]!==(n.phase==="saline")){o.moveTo(u,l);continue}h?o.lineTo(u,d):o.moveTo(u,d)}o.stroke()}}var Bh=["skin","divide","saw","spread"],Wl=["sac","expose","check","purse","arterial","venous","root","pump","clamp","arrest"],zh=["air","unclamp","recover","wean","review","removeV","reverse","removeA","hemostasis","drains","close","wires","twist","fascia","dermis","dressing"],Ws={skin:["\u76AE\u80A4\u5207\u5F00","\u6CBF\u80F8\u9AA8\u4E2D\u7EBF\u5411\u4E0B\u5212\u5F00\u3002\u5DE6\u94B3\u53EF\u5728\u4EFB\u610F\u4F4D\u7F6E\u63D0\u8D77\u76AE\u80A4\uFF0C\u62C9\u504F\u6216\u8FDB\u6DF1\u8FC7\u5927\u4F1A\u9020\u6210\u6E17\u8840\u3002"],divide:["\u9010\u5C42\u5206\u79BB","\u53F3\u624B\u81EA\u4E0A\u800C\u4E0B\u5206\u5F00\u76AE\u4E0B\u7EC4\u7EC7\u4E0E\u7B4B\u819C\uFF0C\u5DE6\u624B\u53EF\u5728\u5207\u7F18\u4EFB\u610F\u4F4D\u7F6E\u63D0\u4F9B\u53CD\u7275\u5F15\u3002"],saw:["\u6B63\u4E2D\u5288\u80F8\u9AA8","\u6CBF\u663E\u9732\u7684\u80F8\u9AA8\u5411\u4E0B\u63A8\u8FDB\u80F8\u9AA8\u952F\uFF0C\u89C2\u5BDF\u4E24\u4FA7\u9AA8\u7F18\u3002\u504F\u79BB\u4E2D\u7EBF\u4F1A\u589E\u52A0\u6E17\u8840\u3002"],spread:["\u6491\u5F00\u80F8\u9AA8","\u5939\u4F4F\u4E24\u4FA7\u6491\u5F00\u5668\u5411\u5916\u7275\u5F00\u3002\u53EF\u5206\u6B21\u8C03\u6574\uFF0C\u907F\u514D\u5DE6\u53F3\u8F7D\u8377\u76F8\u5DEE\u8FC7\u5927\u3002"],harvest:["\u4E73\u5185\u52A8\u8109\u5206\u652F","\u4ECE\u80F8\u58C1\u4FA7\u5939\u95ED\u4E09\u5904\u4FA7\u652F\uFF0C\u5404\u5939\u5411\u8840\u7BA1\u65B9\u5411\u6ED1\u52A8\u3002\u987A\u5E8F\u81EA\u9009\uFF0C\u5DE6\u94B3\u53EF\u6258\u4F4F\u5468\u56F4\u7EC4\u7EC7\u3002"],mobilize:["\u6E38\u79BB\u4E73\u5185\u52A8\u8109","\u6CBF\u8840\u7BA1\u4ECE\u4E0B\u5411\u4E0A\u677E\u89E3\uFF0C\u4FDD\u7559\u8FD1\u7AEF\u8FDE\u63A5\u3002\u5DE6\u94B3\u53EF\u63D0\u8D77\u5468\u56F4\u7B4B\u819C\u3002"],divideLima:["\u51C6\u5907\u6865\u8840\u7BA1","\u5411\u4E0B\u79FB\u5F00\u5DF2\u5939\u95ED\u7684\u8FDC\u7AEF\uFF0C\u677E\u5F00\u540E\u89C2\u5BDF\u6865\u6BB5\u56DE\u7F29\u3002"],sac:["\u6253\u5F00\u5FC3\u5305","\u53F3\u526A\u4ECE\u4E0B\u5411\u4E0A\u5206\u5F00\u5FC3\u5305\uFF0C\u53E6\u4E00\u94B3\u53EF\u63D0\u8D77\u819C\u9762\u3002"],check:["\u8F6C\u6D41\u524D\u6838\u5BF9","\u4F9D\u6B21\u6216\u540C\u65F6\u62C9\u4E0B\u6838\u5BF9\u67C4\uFF0C\u786E\u8BA4\u6A21\u62DF\u6297\u51DD\u8FBE\u6807\u3001\u56DE\u8DEF\u9884\u5145\u548C\u6392\u6C14\u3002\u7531\u56E2\u961F\u5B8C\u6210\u7684\u68C0\u67E5\u5728\u6B64\u5408\u5E76\u3002"],purse:["\u63D2\u7BA1\u8377\u5305","\u4ECE\u5404\u5904\u7EBF\u5934\u8D77\uFF0C\u56F4\u7ED5\u8840\u7BA1\u63D2\u7BA1\u70B9\u753B\u5B8C\u6574\u4E00\u5708\u3002\u4E24\u624B\u53EF\u5206\u522B\u7ED5\u7EBF\uFF0C\u53CD\u5411\u79FB\u52A8\u4F1A\u9000\u5708\u3002"],arterial:["\u4E3B\u52A8\u8109\u63D2\u7BA1","\u5C06\u7EA2\u8272\u52A8\u8109\u7BA1\u5411\u5DE6\u4E0B\u9001\u5165\u5347\u4E3B\u52A8\u8109\u8377\u5305\u3002\u504F\u79BB\u5F00\u53E3\u4F1A\u9000\u56DE\uFF0C\u91CD\u65B0\u5BF9\u4F4D\u5373\u53EF\u3002"],venous:["\u9759\u8109\u5F15\u6D41\u63D2\u7BA1","\u5C06\u84DD\u8272\u5F15\u6D41\u7BA1\u4ECE\u5DE6\u4FA7\u9001\u5165\u5BF9\u5E94\u7684\u8377\u5305\u3002\u68C0\u67E5\u6BCF\u4E00\u8DEF\u7684\u8FDE\u63A5\u3002"],root:["\u6839\u90E8\u704C\u6CE8\u7BA1","\u628A\u7EC6\u7BA1\u5411\u5DE6\u9001\u81F3\u4E3B\u52A8\u8109\u6839\u90E8\uFF0C\u51C6\u5907\u4FDD\u62A4\u6027\u704C\u6CE8\u4E0E\u6392\u6C14\u3002"],pump:["\u5EFA\u7ACB\u4F53\u5916\u5FAA\u73AF","\u4E24\u4FA7\u63A8\u67C4\u5411\u4E0A\u8C03\u8282\u9759\u8109\u5F15\u6D41\u4E0E\u6CF5\u56DE\u8F93\u3002\u53EF\u4EA4\u66FF\u64CD\u4F5C\uFF0C\u89C2\u5BDF\u50A8\u8840\u91CF\uFF0C\u7B49\u6709\u6548\u8F6C\u6D41\u7A33\u5B9A\u518D\u677E\u624B\u3002"],clamp:["\u4E3B\u52A8\u8109\u963B\u65AD","\u5C06\u963B\u65AD\u94B3\u4ECE\u53F3\u5411\u5DE6\u63A8\u81F3\u5347\u4E3B\u52A8\u8109\u3002\u963B\u65AD\u540E\u4F53\u5FAA\u73AF\u4ECD\u7531\u6CF5\u7EF4\u6301\u3002"],arrest:["\u5FC3\u808C\u4FDD\u62A4","\u6309\u4F4F\u6839\u90E8\u704C\u6CE8\u53E3\uFF0C\u89C2\u5BDF\u5FC3\u640F\u9010\u6E10\u505C\u6B62\u3002\u4FDD\u6301\u81F3\u4FDD\u62A4\u5B8C\u6210\u540E\u677E\u5F00\u3002"],atriotomy:["\u5DE6\u623F\u5207\u5F00","\u6CBF\u5DE6\u623F\u6C9F\u5411\u4E0B\u5207\u5F00\uFF0C\u53E6\u4E00\u624B\u53EF\u8F7B\u63D0\u5207\u7F18\u3002"],air:["\u5145\u76C8\u4E0E\u6392\u6C14","\u5206\u522B\u4E0A\u63A8\u590D\u6E29\u3001\u901A\u6C14\u4E0E\u5145\u76C8\u63A7\u5236\uFF0C\u6309\u4F4F\u6839\u90E8\u6392\u6C14\u53E3\uFF0C\u5F85\u6C14\u6CE1\u6D88\u9000\u540E\u677E\u5F00\u3002"],unclamp:["\u89E3\u9664\u963B\u65AD","\u5411\u53F3\u9000\u51FA\u963B\u65AD\u94B3\uFF0C\u89C2\u5BDF\u518D\u704C\u6CE8\u3002\u6B64\u65F6\u4FDD\u7559\u4F53\u5916\u5FAA\u73AF\u652F\u6301\u3002"],recover:["\u590D\u8DF3\u4E0E\u6392\u6C14\u590D\u6838","\u6309\u4F4F\u6839\u90E8\u6392\u6C14\u53E3\uFF0C\u89C2\u5BDF\u5FC3\u640F\u6062\u590D\u3002\u6301\u7EED\u81F3\u4F59\u6C14\u6D88\u9000\u3001\u8282\u5F8B\u7A33\u5B9A\u540E\u677E\u5F00\u3002"],wean:["\u9010\u6B65\u8131\u79BB\u8F6C\u6D41","\u5411\u4E0B\u8C03\u4F4E\u5F15\u6D41\u4E0E\u6CF5\u56DE\u8F93\u3002\u89C2\u5BDF\u5FC3\u810F\u5145\u76C8\u548C\u81EA\u4E3B\u8F93\u51FA\uFF0C\u5FC5\u8981\u65F6\u56DE\u63A8\u589E\u52A0\u652F\u6301\uFF0C\u7A33\u5B9A\u540E\u677E\u5F00\u3002"],removeV:["\u64A4\u79BB\u9759\u8109\u7BA1","\u5C06\u9759\u8109\u7BA1\u5411\u5DE6\u64A4\u51FA\uFF0C\u89C2\u5BDF\u5404\u63D2\u7BA1\u53E3\u8377\u5305\u6536\u7D27\u3002"],reverse:["\u6297\u51DD\u9006\u8F6C\u6838\u5BF9","\u4E0B\u62C9\u56E2\u961F\u6838\u5BF9\u67C4\uFF0C\u786E\u8BA4\u6A21\u62DF\u9006\u8F6C\u4E0E\u6B62\u8840\u8BC4\u4F30\u3002"],removeA:["\u64A4\u79BB\u52A8\u8109\u7BA1","\u5411\u53F3\u4E0A\u64A4\u51FA\u52A8\u8109\u7BA1\u53CA\u6839\u90E8\u7EC6\u7BA1\u3002\u89C2\u5BDF\u63D2\u7BA1\u90E8\u4F4D\u7684\u6E17\u8840\u3002"],hemostasis:["\u590D\u67E5\u4E0E\u6B62\u8840","\u53F3\u94B3\u5BF9\u51FA\u8840\u70B9\u6301\u7EED\u538B\u8FEB\uFF0C\u5DE6\u624B\u5438\u9664\u4E0B\u65B9\u79EF\u8840\u3002\u53EF\u5206\u522B\u5904\u7406\uFF0C\u5C40\u90E8\u4ECD\u6709\u6E17\u8840\u65F6\u9700\u8981\u7EE7\u7EED\u538B\u8FEB\u3002"],drains:["\u653E\u7F6E\u5F15\u6D41","\u5C06\u4E0B\u65B9\u5F15\u6D41\u7BA1\u5411\u4E0A\u9001\u5165\u7EB5\u9694\uFF0C\u68C0\u67E5\u7BA1\u8DEF\u4E0E\u5FC3\u8868\u7684\u76F8\u5BF9\u4F4D\u7F6E\u3002"],wires:["\u80F8\u9AA8\u7A7F\u94A2\u4E1D","\u4ECE\u4E00\u4FA7\u7A7F\u5411\u5BF9\u4FA7\uFF0C\u4F9D\u6B21\u5E03\u7F6E\u5404\u7EC4\u94A2\u4E1D\u3002\u4E0A\u4E2D\u4E0B\u987A\u5E8F\u81EA\u9009\uFF0C\u5DE6\u53F3\u624B\u5747\u53EF\u7A7F\u5F15\u3002"],twist:["\u5BF9\u5408\u4E0E\u62E7\u7D27","\u5939\u4F4F\u7EBF\u5C3E\u7ED5\u5404\u81EA\u4E2D\u70B9\u4E00\u5708\u3002\u5206\u533A\u89C2\u5BDF\u9AA8\u7F18\u9760\u62E2\uFF0C\u53CD\u5411\u53EF\u4EE5\u56DE\u677E\u3002"],fascia:["\u5206\u5C42\u5BF9\u5408","\u5939\u4F4F\u4E24\u4FA7\u7B4B\u819C\u5411\u4E2D\u95F4\u62E2\u5408\uFF0C\u68C0\u67E5\u94A2\u4E1D\u4E0A\u65B9\u7684\u8F6F\u7EC4\u7EC7\u8986\u76D6\u3002"],dressing:["\u5207\u53E3\u590D\u6838","\u6CBF\u95ED\u5408\u7EBF\u4ECE\u4E0A\u5411\u4E0B\u68C0\u67E5\u8D34\u5408\u548C\u6E17\u8840\uFF0C\u5B8C\u6210\u8986\u76D6\u540E\u677E\u5F00\uFF0C\u8FDB\u5165\u590D\u76D8\u3002"]},rm=["skin","divide","saw","spread","harvest","mobilize","sac","wires","twist","fascia","dermis","dressing"],Hl=[1.6,.8,0,-.8,-1.6],Vh=n=>[["A","\u5347\u4E3B\u52A8\u8109",[-.36,2.04,.79],[1.42,2.22,1.44]],...n.cor?[["V","\u53F3\u623F\u4E8C\u7EA7\u7BA1",[-1.53,.8,1],[-2.66,.49,1.57]]]:[["S","\u4E0A\u8154\u9759\u8109",[-1.34,1.48,1],[-2.54,1.95,1.54]],["I","\u4E0B\u8154\u9759\u8109",[-1.52,-.32,.91],[-2.62,-.87,1.44]]],["R","\u6839\u90E8",[-.48,1.24,1.06],[1.34,1.5,1.29]]];function am(n){n.pump={cross:0,delivery:1,traces:[],sample:0,return:0,drain:0,level:.55,output:1,flow:0,stable:0,air:0,rhythm:1,transit:0,graftTransit:0,low:0,loss:0,peak:0,seconds:0,blocked:0},n.wounds=[],n.contacts=[0,1].map(()=>({p:[0,0,0],d:[0,0,0],v:[0,0,0]}));let e={};for(let t of Object.keys(Ws))for(let i of ws(n,t))e[i.id]=0;Object.assign(n.state,e)}function ws(n,e=n.phase){let t=n.state,i=[];function s(l,c,f,h,u,d,m="grasp",x="slide",g={}){let p=t[l]||0,v=g.z||1.23,b=[f,h,v],y=[u,d,0],S=Re(b,p*u,p*d);if(x==="cut"){let M=Li(n,l,p)/Math.hypot(u,d);S=Re(S,-M*d,M*u)}if(x==="circle"){let M=t[l+"Turn"]||0;S=Re(b,u*Math.cos(M),u*Math.sin(M))}i.push({id:l,label:c,base:b,delta:y,value:p,point:S,tool:m,kind:x,tolerance:.37,...g})}let r=l=>{for(let c of[-1,1])l(c,c<0?"L":"R")},a=(l,c,f,h,u,d="scissors",m=0)=>s(l,c,f,h,m,u,d,"cut"),o=(l,c,f,h,u)=>s(l,c,f,h,0,0,u,"hold");switch(e){case"skin":a("skin","\u5207\u53E3\u4E0A\u7AEF",0,2.02,-4.04,"blade");break;case"divide":a("divide","\u7B4B\u819C",0,2.02,-4.04);break;case"saw":a("saw","\u80F8\u9AA8\u67C4",0,2.02,-4.04,"saw");break;case"spread":r((l,c)=>s("rack"+c,"\u6491\u5F00\u5668",l*.31,0,l*1.66,0));break;case"harvest":for(let l=0;l<3;l++)s("clip"+l,"\u4FA7\u652F "+(l+1),1.48,1.09-l*1.09,-.65,0,"clip","seat");break;case"mobilize":a("freeL","\u4E73\u5185\u52A8\u8109",.67,-1.75,3.53);break;case"divideLima":s("divideL","\u52A8\u8109\u8FDC\u7AEF",1.55,-1.08,-.5,-.87,"scissors","seat");break;case"sac":a("sac","\u5FC3\u5305",0,-1.87,3.76);break;case"atriotomy":a("atrialCut","\u5DE6\u623F\u6C9F",.96,1.35,-1.03,"scissors",.45);break;case"check":r((l,c)=>s("check"+c,l<0?"\u6297\u51DD\u6838\u5BF9":"\u9884\u5145\u6392\u6C14",l*2.27,.54,0,-1.12));break;case"pump":case"wean":r((l,c)=>s(e+c,l<0?"\u9759\u8109\u5F15\u6D41":"\u6CF5\u56DE\u8F93",l*2.36,e==="pump"?-.83:.83,0,e==="pump"?1.66:-1.66,"grasp","dial"));break;case"clamp":s("cross","\u963B\u65AD\u94B3",1.42,1.74,-1.85,0,"grasp","seat");break;case"unclamp":s("uncross","\u963B\u65AD\u94B3",-.43,1.74,1.85,0);break;case"arrest":o("protect","\u4FDD\u62A4\u704C\u6CE8",-.48,1.24,"catheter");break;case"air":s("warm","\u590D\u6E29\u4E0E\u901A\u6C14",-2.31,-.68,0,1.32),o("vent","\u6392\u6C14\u53E3",-.48,1.24,"suction");break;case"recover":o("verify","\u4F59\u6C14\u590D\u6838",-.48,1.24,"suction");break;case"reverse":s("neutral","\u9006\u8F6C\u6838\u5BF9",2.3,.5,0,-1.2);break;case"hemostasis":o("evac","\u79EF\u8840",.15,-1.59,"suction"),o("pack",n.offpump?"\u80F8\u58C1\u4FA7\u652F":"\u63D2\u7BA1\u53E3",n.offpump?1.65:-.36,n.offpump?1.42:2.04,"grasp");break;case"drains":r((l,c)=>s("tube"+c,"\u5F15\u6D41\u7BA1",l*.67,-2.19,l*.44,1.15,"catheter","seat"));break;case"wires":Hl.forEach((l,c)=>s("wire"+c,"\u94A2\u4E1D "+(c+1),-.89,l,1.78,0,"needle","seat"));break;case"twist":Hl.forEach((l,c)=>s("twist"+c,"\u7EBF\u5C3E "+(c+1),0,l,.31,0,"grasp","circle"));break;case"fascia":r((l,c)=>s("fascia"+c,"\u7B4B\u819C",l*.87,0,-l*.81,0));break;case"dressing":a("dress","\u68C0\u67E5\u5207\u53E3",0,1.78,-3.56,"probe");break;default:for(let[l,c,f,h]of Vh(n)){e==="purse"&&l!=="R"&&s("purse"+l,c,f[0],f[1],.32,0,"needle","circle");let u=!["R","A"].includes(l),d=e===(u?"removeV":"removeA");if(!d&&e!==(u?"venous":l==="R"?"root":"arterial"))continue;let[m,x]=d?[f,h]:[h,f];s((d?"out":"in")+l,c,m[0],m[1],x[0]-m[0],x[1]-m[1],d?"grasp":"catheter","seat")}}return i}var ai=n=>n.value>=(n.kind==="circle"?.948:n.kind==="hold"||n.kind==="dial"?.97:.88);function Gh(n){let e=ws(n),t=e[0];return n.phase==="hemostasis"?["suction","grasp"]:n.phase==="air"?["grasp","suction"]:t.kind==="cut"||n.phase==="mobilize"||n.phase==="harvest"?["grasp",t.tool]:[t.tool,t.tool]}function ql(n){return ws(n).every(ai)?["pump","wean"].includes(n.phase)?n.pump.stable>.35:n.phase==="hemostasis"?n.pool<.07&&n.spill<.04:n.phase==="recover"?n.pump.rhythm>.94&&n.pump.air<.03:!0:!1}function om(n,e,t,i,s,r){let a=ws(n).filter(l=>l.tool===i&&!n.hand.some(c=>c?.grip?.id===l.id)).sort((l,c)=>lt(l.point,t)-lt(c.point,t)).find(l=>lt(l.point,t)<l.tolerance),o={p:t.slice(),start:t.slice(),depth:r,roll:s,initialRoll:s};if(a){n.hand[e]={...o,kind:"device",grip:a,angle:Math.atan2(t[1]-a.base[1],t[0]-a.base[0])};return}if(i==="grasp"&&Math.abs(t[0])<2.45&&Math.abs(t[1])<2.39)return Hh(n,e,o);n.warn("\u672A\u5939\u4F4F\u76EE\u6807\u3002F \u53EF\u5B9A\u4F4D\u5F53\u524D\u5668\u68B0\uFF0C\u5939\u6301\u540E\u62D6\u52A8\u3002")}function Hh(n,e,t){n.hand[e]={...t,kind:"brace"},n.contacts[e].p=t.p.slice(),n.contacts[e].d.fill(0),n.contacts[e].v.fill(0)}function Mo(n,e,t){e.torn||(e.torn=!0,n.risks++,n.wounds.push({p:t.slice(),size:.44,age:0}),n.pool=z(n.pool+.063),n.warn("\u5C40\u90E8\u53D7\u529B\u8FC7\u5927 \xB7 \u5207\u7F18\u6E17\u8840\u589E\u52A0"))}function lm(n,e,t,i){let s=e.grip,r=n.state,a=s.id;if(s.kind==="hold")return;let[o,l]=s.delta,c=t[0]-e.start[0],f=t[1]-e.start[1];if(s.kind==="circle"){let d=Math.atan2(t[1]-s.base[1],t[0]-s.base[0]),m=lt(t,s.base),x=Math.atan2(Math.sin(d-e.angle),Math.cos(d-e.angle));if(e.angle=d,m<.12||m>.61||Math.abs(x)>1.2)return;r[a+"Turn"]=z((r[a+"Turn"]||0)+x,-Qe,Qe),r[a]=Math.abs(r[a+"Turn"])/Qe;return}let h=s.value+(c*o+f*l)/(o*o+l*l),u=Math.abs(c*l-f*o)/Math.hypot(o,l);if(s.kind==="cut"){if((u>.33||i<-.36)&&a!=="dress"&&Mo(n,e,t),e.torn&&!e.split&&(a==="skin"||a==="atrialCut")){e.split=!0;let d=a==="skin"?n.skin:n.sites[2],m={u:z(h),l:c*l-f*o<0?1:0,z:0};Ol(d.m,m),d.punctures.push({a:m,size:.47,age:0,rate:0,control:0})}if(u>.36)return;a!=="dress"&&Nl(n,a,h,Li(n,a,s.value)-(c*l-f*o)/Math.hypot(o,l),i),r[a]=Math.max(r[a],z(h))}else s.kind==="seat"?(e.skew=u,(u>.38||i<-.45)&&Mo(n,e,t),r[a]=z(h)):(n.phase==="spread"&&(h>1.19||i<-.4)&&Mo(n,e,t),r[a]=z(h))}function Wh(n,e){let t=e.grip,i=n.state;if(t?.kind==="seat"&&e.skew>.26)return i[t.id]*=.55,n.warn("\u5668\u68B0\u504F\u79BB\u5BF9\u5408\u5904\uFF0C\u91CD\u65B0\u8C03\u6574\u65B9\u5411");if(!n.hand.some(Boolean)){if(!ql(n)){n.phase==="hemostasis"&&n.pool>=.07&&(i.evac=Math.min(.88,i.evac)),["pump","wean"].includes(n.phase)&&ws(n).every(ai)&&n.warn("\u63A7\u5236\u67C4\u5DF2\u5C31\u4F4D\uFF0C\u6B63\u5728\u7B49\u5F85\u5FAA\u73AF\u6062\u590D\u5E73\u8861");return}for(let s of ws(n))i[s.id]=1;n.phase==="dressing"?(n.event("\u9010\u5C42\u5173\u95ED\u5B8C\u6210 \xB7 \u590D\u76D8"),n.final=!0):n.advance()}}function cm(n,e){let t=n.state,i=n.pump,s=n.phase,r=(m,x,g)=>m+(x-m)*(1-Math.exp(-e*g));for(let m=0;m<2;m++){let x=n.hand[m],g=n.contacts[m],p=x?.grip;x?.kind==="brace"&&lt(x.start,x.p)>.84&&Mo(n,x,x.start);for(let v=0;v<3;v++){let b=x?.kind==="brace"?z(x.p[v]-x.start[v]+(v===2?.16:0),-.54,.54):0;for(let y=0;y<4;y++)g.v[v]+=e*.25*(171*(b-g.d[v])-22*g.v[v]),g.d[v]+=e*.25*g.v[v]}if(!(p?.kind!=="hold"||lt(p.point,x.p)>.48)&&!(p.id==="vent"&&t.warm<.45)){if(p.id==="pack"&&x.depth<-.54){Mo(n,x,x.p);continue}p.id==="evac"?(n.pool=z(n.pool-.82*e),t.evac=z(t.evac+e*1.12)):t[p.id]=z(t[p.id]+e*(p.id==="protect"?.49:p.id==="verify"?.54:.72))}}let a=t.inA>.92&&(n.cor?t.inV>.92:Math.min(t.inI,t.inS)>.92)&&t.outA<.1&&!t.outI&&!t.outV&&!t.outS,o=a?t.pumpL*(1-t.weanL):0,l=a?t.pumpR*(1-t.weanR):0;i.drain=r(i.drain,o,5),i.return=r(i.return,l,5);let c=i.drain-i.return;i.level=z(i.level+e*(.38*c+(.55-i.level)*.45)),i.flow=i.return*z(i.level*5)*(.17+.83*i.drain),i.transit+=e*i.flow,i.flow>.05&&(i.seconds+=e),i.cross=z(t.cross-t.uncross),i.cross>.8&&(i.blocked+=e),i.air=s==="air"||s==="unclamp"||s==="recover"?z((1-t.vent)*.81+.19*(1-t.verify)):0,i.rhythm=r(i.rhythm,1-t.protect*(1-t.uncross),t.uncross>.2?1.65:5);let f=(1-.28*n.remodel)*(1-.12*n.afterload);i.output=z(i.rhythm*(1-i.cross)*(1-i.drain)*f*n.preload),i.reserve=f,i.delivery=z(i.output+i.flow),i.peak=Math.max(i.peak,Math.abs(c)),i.delivery<.5?(i.low+=e,i.deficit=(i.deficit||0)+e,!i.alarm&&i.deficit>.7&&(i.alarm=!0,n.event("\u5FAA\u73AF\u652F\u6301\u504F\u4F4E \xB7 \u8C03\u8282\u5F15\u6D41\u4E0E\u56DE\u8F93\u5E73\u8861",!0))):(i.alarm&&n.event("\u5FAA\u73AF\u652F\u6301\u6062\u590D"),i.alarm=!1,i.deficit=0);let h=s==="pump"?i.flow>.89:s==="wean"?i.output>.88*f&&i.flow<.07:!1;if(i.stable=h&&i.level>.2&&i.level<.9?i.stable+e:0,(s==="wean"||s==="pump")&&!n.hand.some(Boolean)&&ql(n)&&Wh(n,{}),!n.overview&&!n.skinSeam)return;for(let m of n.wounds)m.age+=e;let u=n.wounds.reduce((m,x)=>m+x.size*Math.exp(-x.age*.38),0),d=["skin","divide","saw","sac","atriotomy"].includes(s)&&n.hand.some(m=>m?.grip?.kind==="cut");n.spill=(u+(d?.077:0)+(n.offpump?t.neutral:t.outA)*.31*(1-t.pack))*(.46+.69*n.beat+.15*i.flow),!n.skinSeam&&(i.loss+=e*n.spill,n.pool=z(n.pool+e*(n.spill*.22-n.pool*(t.tubeL>.7?.49:.021))))}function qh(n){let e=n.state,t=n.pump,i=n.phase;if(i==="pump"||i==="wean"){if(ws(n).every(ai))return t.stable>.35?"\u5FAA\u73AF\u5DF2\u7A33\u5B9A\uFF0C\u677E\u5F00\u63A7\u5236\u67C4\u7EE7\u7EED\u3002":"\u63A7\u5236\u67C4\u5DF2\u5230\u4F4D\u3002\u7B49\u50A8\u8840\u91CF\u4E0E\u5FAA\u73AF\u6062\u590D\u5E73\u8861\u3002";if(t.level<.2)return"\u50A8\u8840\u91CF\u8FC7\u4F4E\u3002\u56DE\u8F93\u5FEB\u4E8E\u5F15\u6D41\uFF0C\u8C03\u9AD8\u5DE6\u67C4\u6216\u56DE\u8C03\u53F3\u67C4\uFF0C\u518D\u89C2\u5BDF\u50A8\u8840\u91CF\u3002";if(t.level>.88)return"\u50A8\u8840\u91CF\u8FC7\u9AD8\u3002\u8C03\u4F4E\u5F15\u6D41\u6216\u589E\u52A0\u56DE\u8F93\uFF0C\u5F85\u4E24\u8DEF\u5E73\u8861\u518D\u7EE7\u7EED\u3002"}return i==="purse"&&n.cor?"\u5939\u4F4F\u7EBF\u5934\uFF0C\u5206\u522B\u7ED5\u5347\u4E3B\u52A8\u8109\u4E0E\u53F3\u623F\u63D2\u7BA1\u70B9\u5404\u4E00\u5708\u3002\u53EF\u53CC\u624B\u540C\u65F6\u64CD\u4F5C\u3002":i==="hemostasis"&&n.pool<.07&&e.pack<.95?"\u79EF\u6DB2\u5DF2\u7ECF\u5438\u9664\u3002\u4ECD\u9700\u538B\u8FEB\u6E17\u8840\u70B9\uFF0C\u677E\u5F00\u540E\u89C2\u5BDF\u662F\u5426\u518D\u6B21\u6E17\u8840\u3002":i==="venous"&&n.cor?"\u4ECE\u5DE6\u4FA7\u5C06\u84DD\u7BA1\u9001\u5165\u53F3\u623F\u8377\u5305\u3002\u6B64\u4F8B\u91C7\u7528\u5355\u6839\u4E8C\u7EA7\u9759\u8109\u5F15\u6D41\u7BA1\u3002":i==="hemostasis"&&e.pack>.94?"\u51FA\u8840\u70B9\u5DF2\u538B\u8FEB\u3002\u6309 F \u5B9A\u4F4D\u5438\u5F15\u5668\uFF0C\u5BF9\u51C6\u5FC3\u5C16\u4E0B\u65B9\u79EF\u8840\u6301\u7EED\u5438\u5F15\u540E\u677E\u5F00\u3002":i==="air"&&e.warm>.45?"\u6839\u90E8\u6392\u6C14\u53E3\u6301\u7EED\u5438\u5F15\u81F3\u6C14\u6CE1\u6D88\u9000\u3002\u6309 F \u5B9A\u4F4D\u5438\u5F15\u5668\u3002":Ws[i][1]}var{sin:ya,cos:fm,exp:hm,PI:Xh}=Math,Xl=class extends Ii{constructor(){super({id:"mitral",shape:"incision",count:4,frail:1.02})}point(e,t=0){let{u:i,l:s}=e,r=s?1:-1,a=this.at(e),o=hm(-3*t),l=ya(i*Xh),c=.116*a.damage*o*(1-.8*a.seal)+.017+(.115+.229*l)*(1-a.seal)*Math.min(1,17*i,17*(1-i)),f=(i-.5)*2.89,h=(this.cut?.sample(i)||0)*o+.19*f+.052*ya(6*i)+r*(c+t),u=.88+.089*l+.048*ya(16*i)-.08*a.stress*o+.028*o*fm(i*49)+.049*this.beat;return es([f,h,u],this.displacement(e),o)}},Yl=class extends Ii{constructor(){super({id:"skin",shape:"skin",count:5,frail:1.05})}point(e,t=0){let{u:i,l:s}=e,r=this.at(e),a=hm(-t*2.8),o=s?1:-1,l=.13*r.damage*a*(1-.8*r.seal)+.045+(.17+.094*ya(i*Xh))*(1-r.seal);return es([(this.cut?.sample(i)||0)*a+o*(l+t)+.023*ya(12*i),1.76-3.52*i,.93+.055*ya(i*Xh)-.052*r.stress*a+.017*fm(39*i)*a],this.displacement(e),a)}};var{atan2:um,hypot:n1,cos:i1,sin:Yh,abs:wr,exp:So}=Math,s1=["\u81EA\u7531\u9009\u70B9","\u5F27\u9488\u7A7F\u884C","\u5F15\u7EBF\u51FA\u9488","\u53CC\u624B\u7ED5\u7EBF","\u7275\u62C9\u6536\u7ED3","\u8D1F\u8377\u590D\u67E5"],r1=["\u9009\u62E9\u843D\u9488\u4F4D\u7F6E","\u5E26\u52A8\u5F27\u9488\u8DE8\u8FC7\u8FB9\u7F18","\u62BD\u51FA\u957F\u7EBF","\u7ED5\u8FC7\u5DE6\u94B3","\u4E24\u7AEF\u62C9\u5F00\u540E\u677E\u624B","\u67E5\u770B\u8584\u5F31\u533A"];var ba=class extends Hs{constructor(e){super(),this.free=!0,this.spec=e,this.id=e.id,this.topic={name:e.name,phases:s1,rest:[[-1.49,-.24,1.18],[1.52,-.24,1.14]],left:"grasp",right:"needle"},this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(){if(super.reset(),!!this.spec&&(this.m=new Ii(this.spec),this.stage=0,this.cycle=.43,this.beat=0,this.force=0,this.hand=[null,null],this.travel=[0,0],this.punctures=[],this.ties=[],this.working=null,this.pool=0,this.collect=[.42,-1.13,.87],this.clock=0,this.spill=0,this.drain=0,this.test=0,this.cut=0,this.alert="",this.final=!1,this.demoIndex=0,this.automation=null,this.riskClock=0,this.held=!1,this.traction=!1,this.lastTool="needle",this.focus=null,this.guide=!0,this.tracers=!1,this.spec.revision)){for(let e of[.07,.213,.355,.64,.783])this.ties.push(this.tie(at(e),at(e,1),.66,!0));this.m.setTies(this.ties,!0),this.wound(at(.49,1),.93),this.wound(at(.927,0),.64)}}get done(){return!!this.final}get canSupport(){return!1}get paired(){return!this.assisted&&this.stage>=3&&this.stage<5}get step(){return{kind:"free",phase:this.stage,side:1,tool:"needle",path:[this.target],title:r1[this.stage],hint:this.spec.note}}get target(){return[0,0,this.stage===3||this.stage===4?1.16:.86]}get stopped(){return this.id==="mitral"&&this.stage!==5}get leftTail(){let e=this.m.point(this.working.a);return Re(e,-.245,-.046,.25)}get pivot(){return this.hand[0]?.kind==="tail"?this.hand[0].p:this.leftTail}get residual(){return z(1-this.m.seal)}get manual(){return this.ties.filter(e=>!e.pre&&!e.demo)}get poolPoint(){return this.collect.slice()}get strandEnd(){return this.working?.end}get report(){let e=this.ties.filter(i=>!i.pre),t=e.length?e.reduce((i,s)=>i+s.quality,0)/e.length:0;return{count:e.length,quality:t,damage:this.risks,residual:this.residual,flow:this.spill}}stepTime(e){this.clock+=e,this.stopped||(this.cycle=(this.cycle+e*this.bpm*this.speed/60)%1);let t=this.m;t.late=this.stopped?0:Di(this.cycle-.065),this.beat=t.beat=this.stopped?0:Di(this.cycle),t.open+=((this.stopped?.19:1-ct(t.beat*1.5))-t.open)*(1-So(-e*20)),t.pressure+=((this.stage===5?1:0)-t.pressure)*(1-So(-e*5)),this.stage===5&&(this.test+=e)}event(e,t=!1){this.events.push({title:e,error:t,demo:this.playing,time:this.elapsed}),t&&this.errors++}warn(e){return this.alert=e,this.event(e,!0),e}wound(e,t){if(this.punctures.length===0&&this.pool<.012){let s=this.m.point(e);this.collect=[z(s[0]+.18,-.98,.98),z(s[1]-.68,-1.48,-.67),z(s[2]+.014,.78,1.02)]}let i=this.punctures.find(s=>s.a.z===e.z&&s.a.l===e.l&&wr(this.m.diff(s.a.u,e.u))<.05);i?(i.size=z(i.size+t),i.age=0,i.control=0):this.punctures.push({a:e,size:z(t),age:0,rate:0,control:0})}tear(e,t){return this.wound(e,.75*this.spec.frail),this.risks++,this.pool=z(this.pool+.056),this.riskClock=this.clock+.78,this.warn(t+" \xB7 \u7EC4\u7EC7\u6E17\u8840\uFF0C\u53EF\u538B\u8FEB\u6216\u5438\u5F15")}tie(e,t,i,s=!1){let r=wr(this.m.diff(e.u,t.u))*this.m.spec.count/this.m.zones,a=z(1-1.65*wr(i-.65)-.68*Math.max(0,r-.12));return{a:e,b:t,u:this.m.norm(e.u+this.m.diff(t.u,e.u)/2),load:i,quality:a,pre:s,demo:!!this.playing}}down(e,t,i,s=0,r=0){if(this.done||this.hand[e])return;this.started=!0,this.alert="",this.stage===5&&this.examine(!1);let a={p:t.slice(),start:t.slice(),roll:s,initialRoll:s,depth:r};if(i==="suction"){a.kind="drain",this.hand[e]=a;return}if(!e){if(this.working&&this.stage>=3&&lt(t,this.leftTail)<.48)a.kind="tail";else{let o=this.m.hit(t);if(o.d>.32)return this.warn("\u5DE6\u94B3\u672A\u5939\u5230\u7EC4\u7EC7\uFF0C\u53EF\u6CBF\u8FB9\u7F18\u91CD\u65B0\u5939\u6301");a.kind="support",a.a=o.a,this.traction=!0}this.hand[0]=a;return}if(i!=="needle")return this.warn("\u53F3\u624B\u6362\u56DE\u6301\u9488\u94B3\u540E\u53EF\u7EE7\u7EED\u7F1D\u5408");if(this.stage===0){let{a:o,d:l}=this.m.hit(t);if(l>.24)return this.warn("\u9488\u5C16\u672A\u63A5\u89E6\u53EF\u7F1D\u7EC4\u7EC7\uFF0C\u6CBF\u4EFB\u4E00\u7EC4\u7EC7\u8FB9\u7F18\u843D\u9488");if(r<-.33)return this.tear(o,"\u8FDB\u9488\u8FC7\u6DF1");this.working={a:o,b:null,end:t.slice(),angle:0,take:0,span:0,pass:0,depth:r,twist:s},this.wound(o,.117),this.ties.some(c=>c.a.z===o.z&&wr(this.m.diff(c.u,o.u))<.04)&&this.tear(o,"\u91CD\u590D\u7A7F\u523A"),this.stage=1}else if(this.stage===1){if(lt(t,this.strandEnd)>.51)return this.warn("\u8BF7\u5728\u4E0A\u4E00\u6B21\u8FDB\u9488\u5904\u91CD\u65B0\u5939\u9488\uFF0C\u6216\u7528\u9000\u9488\u64A4\u56DE")}else if(this.stage>=2){if(this.paired&&this.hand[0]?.kind!=="tail")return this.warn("\u5148\u7528\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53EF\u6309 F \u5C06\u4E24\u94B3\u79FB\u81F3\u5404\u81EA\u7EBF\u7AEF");if(lt(t,this.strandEnd)>.58)return this.warn("\u6301\u9488\u94B3\u672A\u5939\u4F4F\u7EBF\uFF0C\u79FB\u5230\u7EBF\u7AEF\u6216\u6309 F \u91CD\u65B0\u5939\u53D6")}a.kind="needle",this.hand[1]=a,this.held=!0,this.working.lastAngle=null,this.motion(e,t,s,r)}motion(e,t,i=0,s=0){let r=this.hand[e];if(!r)return;r.p=t.slice(),r.roll=i,r.depth=s;let a=this.working,o=this.m;if(!(!a||r.kind!=="needle"))if(this.stage===1){let l=a.a,c=o.point(l),f=o.point({...l,l:1-l.l}),h=Bn(f,c),u=Math.max(.089,lt(c,f)),d=((t[0]-c[0])*h[0]+(t[1]-c[1])*h[1])/u,m=o.hit(t,(g,p)=>g!==l.l&&p===l.z),x=wr(o.diff(m.a.u,l.u))*this.spec.count/o.zones;a.depth=s,a.twist=i,a.pass=z(d/u),d>u*.46&&m.d<.172&&x<.94?(a.b=m.a,a.pass=Math.max(.63,a.pass)):(d<u*.28||x>1.1)&&(a.b=null),a.end=t.slice()}else if(this.stage===2){let l=lt(o.point(a.b),t)+.46*Math.max(0,s);a.take=z(l/.77),a.end=t.slice()}else if(this.stage===3){if(this.paired&&this.hand[0]?.kind!=="tail"){a.lastAngle=null;return}let l=this.pivot,c=lt(t,l),f=um(t[1]-l[1],t[0]-l[0]);if(c<.127||c>1.45){a.lastAngle=null;return}if(a.lastAngle!==null){let h=f-a.lastAngle,u=um(Yh(h),i1(h));wr(u)<1.18&&(a.angle+=u)}a.lastAngle=f,a.end=t.slice(),wr(a.angle)>Qe-.34&&(a.angle=Math.sign(a.angle)*Qe,this.stage=4,a.span=lt(t,l),a.origin=l.slice(),this.event("\u5B8C\u6210\u7ED5\u7EBF \xB7 "+(a.angle>0?"\u9006\u65F6\u9488":"\u987A\u65F6\u9488")))}else this.stage===4&&(a.end=t.slice())}release(e,t=!0){let i=this.hand[e],s=this.working;if(i){if(this.stage===4&&t&&this.hand[1]?.kind==="needle"&&(this.assisted||this.hand[0]?.kind==="tail")&&(i.kind==="needle"||i.kind==="tail")){if(this.force>=.33&&this.force<=1.02){let r=this.tie(s.a,s.b,this.force);this.ties.push(r),this.m.setTies(this.ties),this.event("\u7EBF\u7ED3 "+this.ties.length+" \xB7 \u5F20\u529B "+Math.round(r.load*100)+"% \xB7 "+(r.quality>.68?"\u8D34\u5408":"\u5C40\u90E8\u504F\u677E\u6216\u504F\u7D27")),this.playing&&this.demoSteps++,this.clearStitch();return}if(this.force>1.02){this.tear(s.b,"\u5BF9\u62C9\u8FC7\u5EA6"),this.clearStitch();return}e===1&&this.warn("\u7EBF\u5708\u672A\u6536\u7D27\uFF0C\u91CD\u65B0\u5939\u4F4F\u4E24\u7AEF\u7EE7\u7EED\u5BF9\u62C9")}if(this.hand[e]=null,!e){this.traction=!1;return}if(this.held=!1,!(i.kind!=="needle"||!s)&&t){if(this.stage===1){if(s.depth<-.32){this.tear(s.a,"\u9488\u5C16\u538B\u5165\u8FC7\u6DF1"),this.clearStitch();return}if(!s.b||s.pass<.5){this.warn("\u672A\u7A7F\u8FC7\u53E6\u4E00\u4FA7\uFF0C\u9488\u5DF2\u9000\u51FA\u3002\u6CBF\u4EFB\u610F\u4F4D\u7F6E\u91CD\u65B0\u843D\u9488"),this.clearStitch();return}this.wound(s.b,.093),this.stage=2,s.end=Re(this.m.point(s.b),0,0,.12),this.event("\u9009\u70B9\u7A7F\u884C \xB7 "+Math.round(s.a.u*100)+"% \u2192 "+Math.round(s.b.u*100)+"%")}else if(this.stage===2){if(s.take<.85){this.warn("\u7EBF\u4ECD\u6709\u4F59\u91CF\uFF0C\u7EE7\u7EED\u628A\u53F3\u94B3\u5411\u5916\u62C9\u5F00");return}this.stage=3,s.take=1,this.event("\u62BD\u51FA\u9488\u7EBF"),this.hand[0]=null,this.traction=!1}}}}clearStitch(){this.stage=0,this.working=null,this.hand=[null,null],this.held=!1,this.traction=!1,this.force=0}undo(){if(this.stage===5&&this.examine(!1),this.working){this.event("\u9000\u51FA\u5F53\u524D\u9488"),this.clearStitch();return}let e=this.ties.at(-1);if(!e||e.pre)return"\u6682\u65E0\u53EF\u62C6\u9664\u7684\u81EA\u9009\u9488\u811A";this.wound(e.a,.23),this.wound(e.b,.18),this.ties.pop(),this.m.setTies(this.ties),this.event("\u62C6\u9664\u4E0A\u4E00\u9488\uFF0C\u4FDD\u7559\u9488\u5B54")}examine(e=!0){if(this.working)return"\u8BF7\u5148\u5B8C\u6210\u6216\u64A4\u51FA\u5F53\u524D\u9488";this.hand=[null,null],this.traction=!1,this.stage=e?5:0,this.test=0,e&&this.event("\u8D1F\u8377\u590D\u67E5 \xB7 \u6B8B\u4F59\u4FE1\u53F7 "+Math.round(100*this.residual)+"%")}simulate(e){let t=this.m,i=this.working,s=this.hand[this.support??0],r=this.hand[this.driver??1];if(s?.kind==="support"){let o=Bn(s.p,s.start);if(o[2]+=.065*Yh(s.roll-s.initialRoll)-.042,n1(...o)>.87/Math.sqrt(this.spec.frail))this.tear(s.a,"\u7275\u62C9\u8FC7\u5EA6"),this.hand[this.support??0]=null,this.traction=!1;else{let l=z(-s.depth*1.8+.17);o[2]-=.11*l,t.load(s.a,o.map(c=>c*.8),4.3),t.load({...s.a,l:1-s.a.l},o.map(c=>c*.26),3.5)}}let a=0;if(i&&r?.kind==="needle"){let o=t.point(i.a);if(this.stage===1)t.load(i.a,[0,0,-.153*Yh(Math.PI*i.pass)-.057+.078*i.depth],3.6),i.b&&t.load(i.b,[0,0,.14*i.pass],2.7);else{let l=t.point(i.b),c=Bn(i.end,l);if(this.stage===2)a=.59*i.take,lt(l,i.end)>1.65&&this.clock>this.riskClock&&(this.tear(i.b,"\u957F\u7EBF\u7275\u62C9\u8FC7\u5EA6"),this.clearStitch(),a=0);else if(this.stage===4&&(this.assisted||s?.kind==="tail")){let h=ut(i.end,this.pivot),u=lt(this.pivot,i.origin);a=z((h-.48)/1.03,0,1.4),this.assisted||(a=Math.min(a,.23+u*2.1)),this.force>1.105&&(this.tear(i.b,"\u7EBF\u7ED3\u52D2\u5165\u7EC4\u7EC7"),this.clearStitch(),a=0)}let f=Bn(l,o);t.load(i.a,es(f.map(h=>h*.29*a),[0,0,.072*a]),3.4),t.load(i.b,es(f.map(h=>-h*.32*a),[c[0]*.09*a,c[1]*.09*a,.13*a]),3.1)}}this.force+=(a-this.force)*(1-So(-e*14)),t.integrate(e),this.fluids(e)}fluids(e){let t=this.m;this.drain=0;let i=this.hand.filter(f=>f?.kind==="drain");i.some(f=>lt(f.p,this.poolPoint)<.74)&&(this.drain=1);let s=0,r=0,a=0,o=0,l=this.hand[0],c=this.id==="coronary"?.54+.46*this.beat:.41+.29*this.beat;for(let f of this.punctures){f.age+=e;let h=t.point(f.a),u=t.at(f.a).seal,d=l?.kind==="support"&&lt(h,l.p)<.29;d&&(f.control=z(f.control+e*(.23+z(-l.depth))));let m=f.size<.32?So(-.37*f.age):1;f.rate=f.size*c*m*(1-.97*u)*(1-.93*f.control)*(d?.07:1),s+=f.rate,r+=h[0]*f.rate,a+=h[1]*f.rate,o+=h[2]*f.rate,i.some(x=>lt(x.p,h)<.36)&&(this.drain=1)}if(this.punctures=this.punctures.filter(f=>f.size>.31||f.age<18),this.spill=s,s>.001){let f=[z(r/s+.18,-.98,.98),z(a/s-.68,-1.48,-.67),z(o/s+.037,.8,.98)];this.collect=Fe(this.collect,f,1-So(-e*z(s*2,.12,1.14)))}this.pool=z(this.pool+e*(s*.176-this.drain*.73-.017*this.pool))}};var Ma=(n,e,t,i,s,r,a,o,l,c={})=>({key:n,id:"coronary",name:e,note:t,angle:i,width:s,length:r,motion:a,frail:o,count:l,shape:"mouth",...c}),Sa=(n,e,t,i,s,r,a,o,l={})=>({key:n,id:"mitral",name:e,note:t,shape:i,center:s,span:r,frail:a,count:o,...l}),Tr=[Ma("lad","\u4E73\u5185\u52A8\u8109 \u2192 \u524D\u964D\u652F","\u5C40\u90E8\u7A33\u5B9A\u4E0B\u7684\u7AEF\u4FA7\u543B\u5408\u3002\u89C2\u5BDF\u7EBF\u5708\u5982\u4F55\u5E26\u52A8\u4E24\u5708\u8840\u7BA1\u58C1\u3002",-.35,.61,1.08,.42,.76,6),Ma("diagonal","\u5BF9\u89D2\u652F \xB7 \u7EC6\u5C0F\u9776\u7BA1","\u5206\u652F\u9760\u8FD1\u5F00\u53E3\uFF0C\u7BA1\u5F84\u8F83\u5C0F\u3002\u504F\u659C\u7684\u9488\u811A\u5BB9\u6613\u5E26\u8D77\u8584\u58C1\u3002",.71,.43,.91,.63,1.23,6,{branch:!0}),Ma("om","\u9759\u8109\u6865 \u2192 \u949D\u7F18\u652F","\u8F83\u5BBD\u7684\u9759\u8109\u6865\u4E0E\u4FA7\u58C1\u9776\u7BA1\u53E3\u5F84\u4E0D\u5339\u914D\uFF0C\u5C40\u90E8\u5BB9\u6613\u8D77\u8936\u3002",-1.06,.76,1.17,.54,.88,8,{vein:!0,branch:!0}),Ma("pda","\u6861\u52A8\u8109 \u2192 \u540E\u964D\u652F","\u6DF1\u90E8\u659C\u89C6\uFF0C\u8FDC\u4FA7\u7EC4\u7EC7\u968F\u5FC3\u640F\u8D77\u4F0F\uFF0C\u652F\u6491\u5BF9\u843D\u70B9\u5F71\u54CD\u66F4\u5927\u3002",.26,.53,1.21,.93,1,7,{slope:.21}),Ma("sequential","\u5E8F\u8D2F\u6865 \xB7 \u4FA7\u4FA7\u543B\u5408","\u83F1\u5F62\u5F00\u53E3\uFF0C\u4E24\u4FA7\u5F2F\u6298\u5904\u7684\u9488\u8DDD\u4F1A\u6539\u53D8\u5269\u4F59\u7F1D\u9699\u3002",1.28,.71,1.09,.56,1.1,8,{diamond:!0}),Ma("revision","\u543B\u5408\u53E3 \xB7 \u5C40\u90E8\u8865\u7F1D","\u4FDD\u7559\u65E2\u6709\u7F1D\u7EBF\u3002\u5BFB\u627E\u6301\u7EED\u6E17\u8840\u7684\u8584\u5F31\u533A\uFF0C\u53EF\u6309\u538B\u3001\u5438\u5F15\u548C\u8865\u7F1D\u3002",-.58,.62,1.06,.7,1.32,7,{revision:!0}),Sa("p2","\u540E\u53F6 P2 \xB7 \u4EBA\u5DE5\u8171\u7D22","\u540E\u53F6\u4E2D\u592E\u5C40\u7076\u8131\u5782\uFF0C\u7EC3\u4E60\u5728\u540C\u4E00\u74E3\u53F6\u81EA\u7531\u9009\u62E9\u4E24\u4E2A\u7A7F\u523A\u70B9\u3002","chord",0,.48,.88,2),Sa("a2","\u524D\u53F6 A2 \xB7 \u4EBA\u5DE5\u8171\u7D22","\u524D\u53F6\u6E38\u79BB\u7F18\u9686\u8D77\uFF0C\u89C2\u5BDF\u7275\u5F15\u65B9\u5411\u4E0E\u4FEE\u590D\u540E\u5BF9\u5408\u9AD8\u5EA6\u3002","chord",-.12,.62,1.06,3,{anterior:!0}),Sa("bileaflet","\u53CC\u74E3\u53F6 \xB7 \u591A\u6BB5\u8131\u5782","\u524D\u540E\u53F6\u5404\u6709\u4E00\u5904\u5F02\u5E38\u3002\u4E24\u4FA7\u4FEE\u590D\u987A\u5E8F\u53EF\u81EA\u9009\uFF0C\u8D1F\u8377\u5206\u5F00\u8BA1\u7B97\u3002","chord",.49,.45,1.17,4,{both:!0}),Sa("cleft","\u540E\u53F6 P2\u2013P3 \xB7 \u88C2\u9699","\u5C40\u90E8\u7EB5\u5411\u88C2\u9699\u3002\u7275\u5F15\u88C2\u53E3\u4E24\u8FB9\uFF0C\u89C2\u5BDF\u7F1D\u5408\u540E\u7684\u5269\u4F59\u5F00\u53E3\u3002","cleft",.42,.53,1.26,3),Sa("band","\u540E\u74E3\u73AF \xB7 \u6210\u5F62\u5E26","\u6CBF\u540E\u74E3\u73AF\u5F27\u5EA6\u56FA\u5B9A\u9884\u7F6E\u6210\u5F62\u5E26\u3002\u5C40\u90E8\u53D7\u529B\u4E0D\u5747\u4F1A\u4F7F\u5E26\u7F18\u7FD8\u8D77\u3002","band",0,1.42,.94,6),Sa("edge","\u4E2D\u592E\u5BF9\u5408 \xB7 \u7F18\u5BF9\u7F18","\u4E2D\u592E\u5BF9\u5408\u4E0D\u8DB3\uFF0C\u8FDE\u63A5\u76F8\u5BF9\u74E3\u7F18\u3002\u590D\u67E5\u53CC\u5B54\u5F00\u5408\u4E0E\u6B8B\u4F59\u95F4\u9699\u3002","edge",0,.4,1.04,2)],ns=Object.fromEntries(Tr.map(n=>[n.key,n]));function dm(n,e){let t=n.get("case");return Object.hasOwn(ns,t)?ns[t]:n.has("phase")||n.get("guided")==="1"||n.has("challenge")?null:e==="coronary"?ns.lad:e==="mitral"?ns.p2:null}var Ar={...Object.fromEntries(Object.entries({...Ws,...Sr}).map(([n,e])=>[n,e[0]])),dermis:"\u76AE\u80A4\u8FDE\u7EED\u7F1D\u5408",expose:"\u7275\u5F00\u672F\u91CE",locate:"\u9009\u62E9\u642D\u6865\u9776\u533A",access:"\u663E\u9732\u623F\u5185\u672F\u91CE",closure:"\u7F1D\u95ED\u5FC3\u623F\u5207\u53E3",dry:"\u5207\u53E3\u6B62\u8840\u590D\u67E5",review:"\u5168\u5FC3\u590D\u67E5",stabilize:"\u6574\u7406\u6865\u6BB5\u4E0E\u7275\u5F15",open:"\u5207\u5F00\u9776\u7BA1",seat:"\u6865\u7AEF\u5BF9\u4F4D",seam:"\u543B\u5408\u53E3\u7F1D\u5408",survey:"\u53CC\u53F6\u63A2\u67E5",anchor:"\u8171\u7D22\u5B9A\u4F4D",leaf:"\u74E3\u53F6\u4FEE\u590D",adjust:"\u8C03\u8282\u8171\u7D22",band:"\u56FA\u5B9A\u6210\u5F62\u5E26",flow:"\u543B\u5408\u53E3\u8BD5\u6D41",saline:"\u6CE8\u6C34\u8BD5\u9A8C",clear:"\u6B62\u8840\u4E0E\u6E05\u573A",close:"\u64A4\u9664\u7275\u5F00"},pm={coronary:[...Bh,"harvest","mobilize",...Wl.slice(0,3),"divideLima",...Wl.slice(3),"locate","stabilize","open","seat","seam","flow","clear",...zh],mitral:[...Bh,...Wl,"atriotomy","access","survey","anchor","leaf","adjust","band","saline","clear","closure","dry",...zh]},mm=n=>["seam","leaf","band","closure","dermis"].includes(n),wo=(n,e,t)=>Re(n,e[0]*t,e[1]*t,(e[2]||0)*t);function Zl(n){if(n.device)return ws(n);let e=n.state,t=n.cor,i=[],s=(a,o,l,c,f="grasp",h=.35)=>{let u=e[a]||0;i.push({id:a,label:o,base:l,delta:c,tool:f,tolerance:h,value:u,point:wo(l,c,u)})},r=a=>{for(let o of[-1,1])a(o,o<0?"L":"R")};if(Sr[n.phase])em(n,s);else if(n.phase==="expose"||n.phase==="close")r((a,o)=>s("flap"+o,a<0?"\u5DE6\u7275\u5F00\u7F18":"\u53F3\u7275\u5F00\u7F18",[a*.56,.03,1.23],[a*1.49,0,.04],"grasp",.57));else if(n.phase==="locate")s("mapping","\u524D\u964D\u652F",[.04,-.02,1.18],[.45,-1.06,-.28],"probe",.48);else if(n.phase==="access")s("atrium","\u5FC3\u623F\u7275\u5F15\u7EBF",[.94,1.09,.99],[.88,.45,.16],"grasp",.48);else if(n.phase==="review")s("review",t?"\u6865\u8840\u7BA1":"\u5FC3\u8868\u640F\u52A8",t?[1.29,.86,1.34]:[-.36,.72,1.27],t?[-.89,-1.49,.06]:[.78,-1.74,-.14],"probe",.49);else if(n.phase==="stabilize")s("foot","\u7A33\u5B9A\u81C2",[-1.96,.61,1.07],[.6,-.49,-.22]),s("bridge","\u6865\u6BB5\u7CFB\u5E26",[1.14,1.42,1.15],[-.91,-.24,.06]);else if(n.phase==="open"){let a=n.spec.angle+n.m.workingAngle,o=[-Math.sin(a),Math.cos(a),0];s("slit","\u8840\u7BA1\u957F\u8F74",wo([0,0,.91],o,-.91),o.map(c=>c*1.82),"scissors");let l=Li(n,"slit",e.slit);i[0].point=Re(i[0].point,l*Math.cos(a),l*Math.sin(a))}else n.phase==="seat"?s("seat","\u6865\u7AEF",[.23,1.18,1.21],[-.23,-1.18,-.26]):n.phase==="survey"?r((a,o)=>s("lift"+o,a===1?"\u524D\u53F6":"\u540E\u53F6",n.m.leaf(.19*a,.94,a),[a*.14,a*.48,.17],"probe",.44)):n.phase==="anchor"?s("anchor","\u9884\u7F6E\u8171\u7D22",[-.76,.05,.96],[.76,-.52,.07]):n.phase==="adjust"?r((a,o)=>s("cord"+o,"\u8C03\u8282\u7EBF\u5C3E",[a*.27,-.62,1.12],[a*.9,-.24,.13])):n.phase==="flow"?(s("distal","\u9776\u7BA1\u963B\u65AD\u5E26",[-1.21,-1.07,1.03],[-.63,-.35,.12]),s("proximal","\u6865\u6BB5\u963B\u65AD\u5E26",[.46,1.36,1.21],[.78,.19,.14])):n.phase==="saline"?s("fill","\u6CE8\u6C34\u53E3",[.06,.13,.87],[0,0,0],"catheter",.59):n.draining&&s("drained",t?"\u672F\u91CE\u79EF\u6DB2":"\u6B8B\u4F59\u6DB2\u4F53",n.poolPoint,[0,0,0],"suction",.74);return i}function gm(n){return n.device?n.swapped?Gh(n).reverse():Gh(n):n.drainMode||n.draining?["suction",n.inSeam?"needle":"grasp"]:n.inSeam?["needle","needle"]:n.phase==="open"?n.swapped?["scissors","grasp"]:["grasp","scissors"]:n.phase==="saline"?n.swapped?["catheter","grasp"]:["grasp","catheter"]:["survey","review","locate"].includes(n.phase)?["probe","probe"]:["grasp","grasp"]}function xm(n){let e=Zl(n),t=n.state;return n.inSeam?n.m.seal:n.draining?t.drained?1:0:n.phase==="close"?1-(t.flapL+t.flapR)/2:n.phase==="adjust"?z(1-(Math.abs(t.cordL-.62)+Math.abs(t.cordR-.62))/.94):e.reduce((i,s)=>i+s.value,0)/e.length}function vm(n,e,t,i,s,r){let o=Zl(n).sort((l,c)=>lt(l.point,t)-lt(c.point,t)).find(l=>!n.hand.some(c=>c?.grip?.id===l.id)&&l.tool===i&&lt(l.point,t)<l.tolerance);if(!o)return n.overview&&i==="grasp"&&Math.abs(t[0])<2.2?Hh(n,e,{p:t.slice(),start:t.slice(),roll:s,depth:r}):i==="grasp"&&n.phase==="open"?n.supportAt(e,t,s,r):n.warn("\u672A\u89E6\u5230\u53EF\u64CD\u4F5C\u7684\u7EC4\u7EC7\u6216\u5668\u68B0\uFF0C\u9760\u8FD1\u6807\u6CE8\u540E\u91CD\u65B0\u5939\u6301");if(o.id==="proximal"&&n.state.distal<.78)return n.warn("\u5148\u677E\u5F00\u9776\u7BA1\u4FA7\uFF0C\u89C2\u5BDF\u5C40\u90E8\u56DE\u6D41");n.hand[e]={kind:"control",p:t.slice(),start:t.slice(),grip:o,roll:s,depth:r,initialRoll:s}}function _m(n,e,t,i){let s=e.grip;if(e.p=t.slice(),s.id==="fill")return;let[r,a]=s.delta,o=t[0]-e.start[0],l=t[1]-e.start[1],c=(o*r+l*a)/(r*r+a*a);if(s.id==="mapping"||s.id==="review")Math.abs(o*a-l*r)/Math.hypot(r,a)<.41&&(n.state[s.id]=z(s.value+c));else if(s.id==="slit"){let f=Math.abs(o*a-l*r)/Math.hypot(r,a);if((f>.36||i<-.32)&&!e.torn&&(n.tear(n.m.hit(t,h=>h===1).a,"\u5207\u7F18\u53D7\u635F"),e.torn=!0),f>.47)return;Nl(n,"slit",z(s.value+c),Li(n,"slit",s.value)+(o*a-l*r)/Math.hypot(r,a),i),n.state.slit=Math.max(n.state.slit,z(s.value+c))}else{let f=s.value+c;(f>1.27||f<-.49||i<-.48)&&!e.torn&&n.phase!=="close"&&(n.tear(n.m.hit(s.point).a,"\u7EC4\u7EC7\u8FC7\u5EA6\u7275\u5F15"),e.torn=!0),n.state[s.id]=z(f),(s.id==="seat"||s.id==="anchor")&&(n.state.skew=z((o*a-l*r)/Math.hypot(r,a),-.56,.56))}}function Dn(n){let e=n.state;if(n.device)return ql(n);if(Sr[n.phase])return tm(n);switch(n.phase){case"locate":return e.mapping>.46;case"access":return e.atrium>.74;case"review":return e.review>.74;case"expose":return Math.min(e.flapL,e.flapR)>.81;case"stabilize":return Math.min(e.foot,e.bridge)>.8;case"open":return e.slit>.81;case"seat":return e.seat>.85&&Math.abs(e.skew)<.28;case"survey":return Math.min(e.liftL,e.liftR)>.63;case"anchor":return e.anchor>.85&&Math.abs(e.skew)<.28;case"adjust":return[e.cordL,e.cordR].every(t=>t>.35&&t<.92);case"flow":return Math.min(e.distal,e.proximal)>.8;case"saline":return e.fill>.91;case"dry":case"clear":return e.drained&&n.pool<.09&&n.spill<.25;case"close":return Math.max(e.flapL,e.flapR)<.15;default:return!n.working&&!n.pending.length&&!!n.ties.length}}function ym(n,e){let t=n.state;if(["seat","anchor"].includes(e.grip.id)&&Math.abs(t.skew)>=.28&&(t[e.grip.id]*=.55,n.warn("\u4E24\u4FA7\u9519\u4F4D\uFF0C\u8F7B\u62C9\u56DE\u5BF9\u5408\u9762\u540E\u91CD\u8BD5")),n.phase==="adjust"&&t[e.grip.id]>.91&&n.tear(n.m.hit(e.grip.point).a,"\u7EBF\u5C3E\u8FC7\u7D27"),["outflow","refill"].includes(n.phase)&&!n.hand.some(Boolean)&&!Dn(n)){n.lvot.beats>0&&n.event("\u7B49\u5F85\u4E24\u4E2A\u5B8C\u6574\u5468\u671F\uFF0C\u4FDD\u7559\u5F53\u524D\u624B\u67C4\u4F4D\u7F6E");return}if(n.phase==="loadTest"&&!Dn(n))return t.load=0,n.stress.beats=n.stress.seconds=0,n.warn("\u672A\u5B8C\u6210\u4E24\u4E2A\u5468\u671F\uFF0C\u5DF2\u5378\u8F7D\u3002\u63A8\u8D77\u540E\u4FDD\u6301\u81F3 2 / 2 \u518D\u677E\u5F00\u3002");n.hand.some(i=>i?.kind==="control")||!Dn(n)||n.testing||n.advance()}function bm(n,e){let t=n.state;for(let s of n.hand){if(s?.kind!=="control")continue;let r=s.grip;if(r.id==="fill"&&lt(r.base,s.p)<.6&&(t.fill=z(t.fill+e*.55)),r.id.startsWith("lift")){let a=n.m.hit(r.base).a;n.m.load(a,[.05*r.delta[0],r.delta[1]*t[r.id]*.46,.25*t[r.id]],6)}}["outflow","refill"].includes(n.phase)&&!n.hand.some(Boolean)&&Dn(n)&&n.advance();let i=n.phase==="close"?Math.max(t.flapL,t.flapR):Math.min(t.flapL,t.flapR);n.exposure+=(i-n.exposure)*(1-Math.exp(-e*10)),n.head=n.skinSeam?0:n.cor?.48*t.distal+.52*t.proximal:t.fill,n.testing&&Dn(n)&&(n.test+=e),n.draining&&n.drain&&n.pool<.07&&(t.drained=1);for(let s of n.sites){let r=s.m;r.beat=n.m.beat,r.late=n.m.late,r.open=n.m.open,r.pressure+=(n.head-r.pressure)*(1-Math.exp(-e*7)),r.lengthBias=n.sites.length>=2&&!n.secondary?(t.cordL+t.cordR)*.5-.62:0,r!==n.m&&r.integrate(e)}if(n.skinSeam&&(n.m.pressure=0),n.inSeam&&n.working){let s=n.working,r=n.hand[n.driver],a=n.m;if(r?.kind==="needle"&&s.b&&n.stage===2){let o=a.point(s.b),l=r.p.map((f,h)=>f-o[h]),c=.13*s.take/Math.max(.26,Math.hypot(...l));a.load(s.b,l.map(f=>f*c),3.6),a.load(s.a,l.map(f=>f*c*.36),4.9)}if(n.stage===4&&n.hand[n.support]?.kind==="tail"){let o=n.leftTail,l=n.hand[n.support].p.map((c,f)=>c-o[f]);a.load(s.a,l.map(c=>c*.21*n.force),4)}}n.inSeam&&Bp(n,e)}var{abs:Ts,sin:Zh,cos:a1,exp:$h,atan2:Mm,hypot:DS}=Math;function Sm(n,e){return n.has("case")||n.has("phase")||n.has("challenge")||n.get("guided")==="1"?null:n.has("op")?Jp(n,n.get("op")==="mitral"?ns.p2:ns.lad):e==="coronary"?ns.lad:e==="mitral"?ns.p2:null}var $l=n=>({m:n,ties:[],punctures:[]}),Jl=class extends ba{reset(){if(super.reset(),!!this.spec){if(this.fromChapter=null,this.operation=!0,this.aborted=!1,this.interrupted=!1,this.route=Kp(this,pm[this.id]),this.topic.name=this.m.loop?"\u51A0\u8109\u642D\u6865 \xB7 \u5168\u7A0B\u81EA\u7531":"\u4E8C\u5C16\u74E3\u6210\u5F62 \xB7 \u5168\u7A0B\u81EA\u7531",this.caption=jp(this),this.topic.phases=this.route.map(e=>this.secondary&&e==="band"?"\u5168\u73AF\u56FA\u5B9A":Ar[e]),this.state=Object.fromEntries("challengeL challengeR returnL returnR sizeL sizeR papL papR backupL backupR moveL moveR letL letR load flapL flapR mapping atrium review foot bridge slit seat skew liftL liftR anchor cordL cordR distal proximal fill drained".split(" ").map(e=>[e,0])),this.sites=[$l(this.m)],!this.m.loop){let e=this.secondary?new Vl(this):new Ii(ns.band);this.sites.push($l(e),$l(new Xl)),this.m.band=e,e.leaflet=this.m}this.pending=[],this.history=[],this.driver=1,this.exposure=0,this.head=0,this.handoffs=0,this.knots=0,this.turns=0,this.revisions=0,this.dropCount=0,this.chain=0,this.bandVisible=!1,this.returnToTest=!1,this.sources=[],this.drainMode=!1,this.serial=0,this.skin=$l(new Yl),this.cuts={},this.friction=0,this.maxDrag=0,this.regrips=0,this.hemo=Zp(),am(this),this.change(this.route[0])}}get support(){return 1-this.driver}get cor(){return this.id==="coronary"}get inSeam(){return mm(this.phase)}get testing(){return this.phase==="flow"||this.phase==="saline"}get skinSeam(){return this.phase==="dermis"}get chest(){return rm.includes(this.phase)}get device(){return!!Ws[this.phase]}get overview(){return this.device||["outflow","refill","standby","position","releaseHeart","loadTest","expose","locate","access","review","close"].includes(this.phase)}get closing(){return this.phase==="closure"||this.phase==="dry"}get draining(){return this.phase==="clear"||this.phase==="dry"}get stopped(){return this.pump?.rhythm<.04}get paired(){return!this.assisted&&this.stage>=2&&this.stage<5}get handles(){return Zl(this)}get instructions(){return gm(this)}get measure(){return xm(this)}get target(){return[0,0,this.inSeam?this.stage>=3?1.16:.86:1.05]}get step(){return{kind:"free",phase:this.route.indexOf(this.phase),side:this.preferred,tool:this.instructions[this.preferred],path:[this.target],title:this.topic.phases[this.route.indexOf(this.phase)],hint:""}}get preferred(){if(this.device){let e=this.handles.find(t=>!ai(t));if(e&&this.instructions[1]!==e.tool)return 0}return this.drainMode||this.draining?0:this.phase==="open"||this.phase==="saline"?this.swapped?0:1:this.inSeam?this.driver:1}get leftTail(){let e=this.working.a,t=this.m.point(e);return Re(t,this.driver?-.246:.246,-.04,.24)}get pivot(){return this.hand[this.support]?.kind==="tail"?this.hand[this.support].p:this.leftTail}get all(){return[...this.sites.flatMap(e=>e.ties),...this.skin.ties]}get manual(){return this.all.filter(e=>!e.demo)}get residual(){if(!this.sites)return 1;let e=this.state,t=.21*Ts(e.skew);if(this.cor)return z(1-this.sites[0].m.seal+t+.18*(1-e.slit)+.09*(1-e.foot));if(this.secondary)return Qp(this);let[i,s]=this.sites;return z(1-.56*i.m.seal-.44*s.m.seal+t+.39*(Ts(e.cordL-.62)+Ts(e.cordR-.62)))}get sealed(){return this.residual<.31&&this.sites.slice(this.secondary?1:0,2).every(e=>e.m.seal>.57)&&this.spill<.3}get mayContinue(){return this.skinSeam?Dn(this)&&this.m.seal>=.68&&this.spill<.29:this.inSeam?Dn(this)&&(this.phase!=="closure"||this.m.seal>=.68&&this.spill<.29):this.testing&&Dn(this)&&this.test>1.3&&this.sealed}get finalReport(){let e=this.secondary?"\u5168\u73AF "+Math.round(this.sites[1].m.seal*100)+"% \xB7 \u5DE6\u623F "+Math.round(this.sites[2].m.seal*100)+"%":this.cor?"\u543B\u5408\u53E3 "+Math.round(this.sites[0].m.seal*100)+"%":"\u74E3\u53F6 "+Math.round(this.sites[0].m.seal*100)+"% \xB7 \u6210\u5F62\u5E26 "+Math.round(this.sites[1].m.seal*100)+"% \xB7 \u5207\u53E3 "+Math.round(this.sites[2].m.seal*100)+"%",t=this.stress.loaded==null?"":" \xB7 "+(this.cor?"\u8FDC\u7AEF\u6D41\u91CF":"\u53CD\u6D41\u4FE1\u53F7")+" "+this.stress.baseline.toFixed(2)+" \u2192 "+this.stress.loaded.toFixed(2)+" \u76F8\u5BF9\u503C",i=this.sam?" \xB7 \u524D\u53F6\u524D\u79FB\u5CF0\u503C "+this.lvot.peak.toFixed(2)+" \u2192 "+this.lvot.restored.toFixed(2)+" \xB7 \u5CF0\u503C\u538B\u5DEE "+this.lvot.grad.toFixed(2)+" \u76F8\u5BF9\u503C":"";return this.caption+t+i+" \xB7 "+(this.fromChapter?"\u63A5\u7EED\u300C"+Ar[this.fromChapter]+"\u300D\xB7 \u7D2F\u8BA1\u542B\u9884\u6F14 \xB7 ":"")+e+" \xB7 \u76AE\u80A4 "+Math.round(this.skin.m.seal*100)+"% \xB7 \u63A5\u9488 "+this.handoffs+" \u6B21 \xB7 \u6362\u624B\u62BD\u7EBF "+this.regrips+" \u6B21 \xB7 "+this.knots+" \u7EC4\u7ED3 / "+this.turns+" \u5708 \xB7 \u8FD4\u4FEE "+this.revisions+" \u6B21 \xB7 \u6A21\u62DF\u6B8B\u4F59 "+Math.round(this.residual*100)+"% \xB7 \u8F6C\u6D41 "+Math.round(this.pump.seconds)+" s \xB7 \u963B\u65AD "+Math.round(this.pump.blocked)+" s \xB7 \u4F4E\u652F\u6301 "+Math.round(this.pump.low)+" s"}change(e){this.phase==="loadTest"&&(this.state.load=0),this.lvot&&(this.lvot.beats=0),this.phase=e,this.serial++,this.swapped=!1,this.friction=0,this.hand=[null,null],this.drainMode=!1,this.traction=!1,this.held=!1,this.force=0,this.stage=this.testing?5:0,this.test=0;let t=e==="band"?1:this.closing?2:0,i=this.skinSeam||e==="dressing"?this.skin:this.sites[t];this.pump.stable=0,e==="hemostasis"&&(this.pool=z(this.pool+.22)),e==="dressing"&&(this.pool=0,this.sources=[],this.skin.m.setTies(this.skin.ties,!0)),e==="dermis"&&(this.driver=1),this.m=i.m,this.ties=i.ties,this.punctures=i.punctures,e==="closure"&&(this.state.fill=0),e==="band"&&(this.bandVisible=!0),e==="dry"&&(this.state.drained=0),e==="clear"&&(this.state.drained=0,this.pool=z(this.pool+.11)),e==="open"&&(this.state.slit=0),this.history.push(e),this.event(Ar[e])}advance(){this.change(this.route[this.route.indexOf(this.phase)+1])}proceed(){if(this.inSeam){if(this.skinSeam&&!this.mayContinue)return this.warn("\u68C0\u67E5\u76AE\u80A4\u8D34\u5408\uFF0C\u8865\u7F1D\u672A\u95ED\u5408\u7684\u5207\u7F18");if(this.phase==="closure"&&!this.mayContinue)return this.warn("\u68C0\u67E5\u5FC3\u623F\u5207\u53E3\u7684\u8D34\u5408\u4E0E\u6E17\u8840");if(this.working||this.pending.length)return this.warn("\u5F53\u524D\u7EBF\u6BB5\u8FD8\u672A\u9501\u7ED3\uFF0C\u8BF7\u5B8C\u6210\u6216\u62C6\u9664\u540E\u518D\u7EE7\u7EED");if(!this.ties.length)return this.warn("\u5C1A\u65E0\u56FA\u5B9A\u9488\u811A");this.returnToTest?(this.returnToTest=!1,this.change(this.cor?"flow":"saline")):this.advance()}else if(this.testing){if(!Dn(this)||this.test<1.3)return this.warn("\u5B8C\u6210\u8D1F\u8377\u64CD\u4F5C\u540E\u518D\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F");if(!this.sealed)return this.warn("\u8D1F\u8377\u4E0B\u4ECD\u6709\u660E\u663E\u8584\u5F31\u533A\uFF0C\u9009\u62E9\u8FD4\u4FEE\u540E\u518D\u590D\u67E5");this.event("\u590D\u67E5\u901A\u8FC7 \xB7 \u6A21\u62DF\u6B8B\u4F59 "+Math.round(100*this.residual)+"%"),this.advance()}}revise(e){if(this.phase==="dry"){this.revisions++,this.change("closure");return}if(!this.testing&&this.phase!=="clear")return;this.revisions++,this.returnToTest=!0,this.state.distal=this.state.proximal=this.state.fill=0;let[t,i]=this.sites,s=this.cor?"seam":this.secondary?e==="leaf"?"tether":e==="adjust"?"align":"band":e||(t.m.seal<=i.m.seal?"leaf":"band");["adjust","align","tether"].includes(s)&&(this.returnToTest=!1),this.change(s),this.event("\u8FD4\u56DE\u4FEE\u590D\uFF0C\u4FDD\u7559\u5DF2\u5B8C\u6210\u7684\u7EBF\u6BB5")}swapHands(){if(this.hand.some(Boolean))return this.warn("\u8BF7\u5148\u677E\u5F00\u4E24\u4FA7\u5668\u68B0");if((this.device||["open","saline"].includes(this.phase))&&this.instructions[0]!==this.instructions[1])this.swapped=!this.swapped;else if(this.inSeam&&!this.working&&!this.drainMode)this.driver=1-this.driver;else return this.warn("\u4E24\u94B3\u53EF\u5404\u81EA\u64CD\u4F5C\u3002\u6709\u9488\u5728\u7EC4\u7EC7\u4E2D\u65F6\u8BF7\u5B8C\u6210\u63A5\u9488");this.serial++}stepTime(e){this.clock+=e,nm(this,e),cm(this,e),this.stopped||(this.cycle=(this.cycle+e*this.bpm*this.speed/60)%1);let t=this.m;t.late=this.stopped?0:this.pump.rhythm*(1-.46*this.pump.drain)*(1-.32*this.remodel)*Di(this.cycle-.065),this.beat=t.beat=this.stopped?0:this.pump.rhythm*(1-.46*this.pump.drain)*(1-.32*this.remodel)*Di(this.cycle),t.open+=((this.stopped?.19-.17*this.state.fill:1-ct(t.beat*1.5))-t.open)*(1-$h(-e*20)),this.cor&&!this.chest&&(t.workingAngle=.37*(1-this.state.mapping),t.mobility=(this.offpump?.42:.87)+.17*this.state.mapping+(1-this.state.foot)*1.36,t.skew=this.state.skew),bm(this,e),$p(this,e),im(this,e)}tear(e,t){return Ol(this.m,e,1,this.driver?1:-1),super.tear(e,t)}supportAt(e,t,i,s){let r=this.m.hit(t);if(r.d>.38)return this.warn("\u672A\u5939\u5230\u7EC4\u7EC7\u8FB9\u7F18");this.hand[e]={kind:"support",a:r.a,start:t.slice(),p:t.slice(),roll:i,initialRoll:i,depth:s},this.traction=!0}down(e,t,i,s=0,r=0){if(this.final||this.hand[e])return;this.started=!0,this.alert="";let a={p:t.slice(),start:t.slice(),roll:s,depth:r,initialRoll:s};if(this.device)return om(this,e,t,i,s,r);if(i==="suction"){this.hand[e]={...a,kind:"drain"};return}if(this.draining&&e===1)return this.supportAt(e,t,s,r);if(!this.inSeam)return vm(this,e,t,i,s,r);if(this.drainMode&&e===1)return this.supportAt(e,t,s,r);if(i!=="needle")return this.warn("\u5207\u6362\u56DE\u6301\u9488\u94B3");let o=this.working;if(e===this.support){if(this.stage===2&&this.held&&lt(t,o.end)<.24){this.hand[e]={...a,kind:"relay"};return}if(this.stage===1&&o.b&&lt(t,this.catchPoint)<.32){this.hand[e]={...a,kind:"receive"};return}if(this.stage>=3&&lt(t,this.leftTail)<.4){this.hand[e]={...a,kind:"tail"};return}return this.supportAt(e,t,s,r)}if(this.stage===0){let{a:l,d:c}=this.m.hit(t);if(c>.218)return this.warn("\u5728\u53EF\u7F1D\u7684\u7EC4\u7EC7\u8FB9\u7F18\u4EFB\u9009\u4E00\u70B9\u843D\u9488");if(r<-.33)return this.tear(l,"\u8FDB\u9488\u8FC7\u6DF1");this.working={a:l,b:null,end:t.slice(),pass:0,depth:r,twist:s,angle:0,take:0,throws:[],lastAngle:null},this.wound(l,.116),[...this.ties,...this.pending].some(f=>Ts(this.m.diff(f.u,l.u))<.036)&&this.tear(l,"\u91CD\u590D\u7A7F\u523A"),this.stage=1}else{if(lt(t,o.end)>.43)return this.warn("\u9760\u8FD1\u9488\u6216\u957F\u7EBF\u7AEF\u540E\u518D\u5939\u53D6\uFF0C\u53EF\u6309 F \u627E\u56DE\u7EBF\u7AEF");if(this.stage>=3&&!this.assisted&&this.hand[this.support]?.kind!=="tail")return this.warn("\u53E6\u4E00\u628A\u94B3\u987B\u5148\u5939\u4F4F\u77ED\u7EBF\u5C3E")}this.hand[e]={...a,kind:"needle"},this.held=!0,this.working.lastAngle=null,this.motion(e,t,s,r)}get catchPoint(){let e=this.working;return e?.b?Re(this.m.point(e.b),0,0,.09):e?.end}motion(e,t,i=0,s=0){let r=this.hand[e],a=this.working;if(!r)return;if(r.p=t.slice(),r.roll=i,r.depth=s,r.kind==="device")return lm(this,r,t,s);if(r.kind==="control"){_m(this,r,t,s);return}if(r.kind==="receive"&&lt(t,this.catchPoint)>.44){this.hand[e]=null,this.warn("\u63A5\u9488\u94B3\u6ED1\u8131\uFF0C\u91CD\u65B0\u5939\u6301\u9732\u51FA\u7684\u5F27\u9488");return}if(r.kind==="relay"&&lt(t,a.end)>.32){this.hand[e]=null,this.warn("\u4E24\u94B3\u95F4\u8DDD\u8FC7\u5927\uFF0C\u539F\u94B3\u4ECD\u6301\u9488");return}if(r.kind!=="needle"||!a)return;let o=this.m;if(this.stage===1){if(this.hand[this.support]?.kind==="receive")return;let l=a.a,c=o.point(l),f=o.point({...l,l:1-l.l}),h=Bn(f,c),u=Math.max(.072,lt(f,c)),d=((t[0]-c[0])*h[0]+(t[1]-c[1])*h[1])/(u*u),m=o.hit(t,x=>x!==l.l);a.pass=z(d),a.depth=s,a.twist=i,a.end=t.slice(),m.d<.168&&d>.49&&Ts(o.diff(m.a.u,l.u))*this.m.spec.count<.93?(a.b=m.a,a.pass=Math.max(.68,a.pass)):(d<.32||m.d>.29)&&(a.b=null)}else if(this.stage===2){let l=o.point(a.b),c=this.hand[this.support];c?.kind==="relay"&&lt(c.p,t)>.32&&(this.hand[this.support]=null),a.take=a.regrip?z(a.regrip.take+(lt(t,a.regrip.origin)+.39*Math.max(0,s-a.regrip.depth))/.76):z((lt(l,t)+.39*Math.max(0,s))/.76),a.end=t.slice()}else if(this.stage===3){if(!this.assisted&&this.hand[this.support]?.kind!=="tail"){a.lastAngle=null;return}let l=this.pivot,c=lt(t,l),f=Mm(t[1]-l[1],t[0]-l[0]);if(c<.126||c>1.55){a.lastAngle=null;return}if(a.lastAngle!=null){let u=Mm(Zh(f-a.lastAngle),a1(f-a.lastAngle));Ts(u)<1.25&&(a.angle+=u)}a.lastAngle=f,a.end=t.slice();let h=a.throws.length?1:2;if(Ts(a.angle)>h*Qe-.29){let u=Math.sign(a.angle);if(a.throws.length&&u===a.throws[0].sign){a.angle=0,this.warn("\u540C\u5411\u5708\u6ED1\u5F00\uFF0C\u53CD\u5411\u7ED5\u4E00\u5708\u518D\u6536\u7D27");return}a.angle=u*h*Qe,a.origin=l.slice(),this.stage=4,this.event((u===1?"\u9006\u65F6\u9488":"\u987A\u65F6\u9488")+"\u7ED5\u7EBF "+h+" \u5708")}}else this.stage===4&&(a.end=t.slice())}handover(){let e=this.working;this.wound(e.b,.107),this.driver=this.support,this.stage=2,this.handoffs++,this.traction=!1;let t=this.hand[this.driver];this.hand=[null,null],this.held=!1,e.end=this.catchPoint.slice(),t?.kind==="receive"&&(this.hand[this.driver]={...t,kind:"needle"},this.held=!0),this.event((this.driver?"\u53F3":"\u5DE6")+"\u94B3\u63A5\u9488")}release(e,t=!0){let i=this.hand[e],s=this.working;if(i){if(t&&this.stage===4&&this.held&&(i.kind==="needle"||i.kind==="tail")&&(this.assisted||this.hand[this.support]?.kind==="tail")){if(this.force>1.02){this.tear(s.b,"\u7EBF\u7ED3\u8FC7\u7D27"),this.clearStitch();return}if(this.force>=.33){this.seatThrow();return}this.warn("\u8FD8\u672A\u6536\u7D27\uFF0C\u91CD\u65B0\u5939\u6301\u4E24\u7AEF\u540E\u5BF9\u62C9")}if(this.hand[e]=null,i.kind==="support"&&(this.traction=!1),i.kind==="needle"&&(this.held=!1),!!t){if(this.device)return Wh(this,i);if(i.kind==="brace"&&Dn(this)&&!this.hand.some(Boolean))return this.advance();if(i.kind==="control"){ym(this,i);return}if(i.kind==="drain"&&this.draining){Dn(this)?this.advance():this.warn(this.spill>=.25?"\u4ECD\u6709\u6D3B\u52A8\u6027\u6F0F\u70B9\uFF0C\u8FD4\u56DE\u4FEE\u590D":"\u9760\u8FD1\u79EF\u6DB2\u4E2D\u5FC3\u6301\u7EED\u5438\u5F15\u540E\u677E\u5F00");return}if(!(i.kind!=="needle"||!s)){if(this.stage===1){if(s.depth<-.32){this.tear(s.a,"\u8FDB\u9488\u8FC7\u6DF1"),this.clearStitch();return}if(!s.b){this.warn("\u5F27\u9488\u5C1A\u672A\u7A7F\u51FA\uFF0C\u5DF2\u9000\u9488"),this.clearStitch();return}this.hand[this.support]?.kind==="receive"||this.assisted?this.handover():(this.dropCount++,this.warn("\u539F\u94B3\u63D0\u524D\u677E\u5F00\uFF0C\u9488\u7559\u5728\u7EC4\u7EC7\u4E2D\u3002\u6309 F\uFF0C\u539F\u94B3\u91CD\u65B0\u5939\u9488\uFF0C\u53E6\u4E00\u94B3\u63A5\u4F4F\u518D\u653E\u624B"))}else if(this.stage===2){let r=this.hand[this.support];if(r?.kind==="relay"){this.driver=this.support,this.hand[this.driver]={...r,kind:"needle"},s.regrip={origin:r.p.slice(),take:s.take,depth:r.depth},s.end=r.p.slice(),this.held=!0,this.regrips++,this.event("\u6362\u624B\u62BD\u7EBF \xB7 \u4FDD\u7559\u5DF2\u5F15\u51FA\u7684\u7EBF\u957F");return}if(s.take<.85)return this.warn("\u7EBF\u8FD8\u677E\u5F1B\uFF0C\u5939\u4F4F\u9488\u7AEF\u5411\u5916\u7275\u62C9");s.take=1,this.stage=3,this.hand=[null,null],this.traction=!1,this.event("\u5F15\u7EBF\u5B8C\u6210")}}}}}more(){let e=this.working;if(this.stage!==3||e.throws.length||Ts(e.angle)>.45||this.hand.some(Boolean))return this.warn("\u5728\u5F15\u7EBF\u5B8C\u6210\u3001\u672A\u5F00\u59CB\u7ED5\u5708\u65F6\u677E\u5F00\u4E24\u94B3\uFF0C\u518D\u9009\u62E9\u7EED\u9488");let t=this.tie(e.a,e.b,z(.56+.12*this.force,.54,.74));t.running=!0,t.chain=this.chain,t.pending=!0,this.pending.push(t),this.clearStitch(),this.reseat(),this.event("\u4FDD\u7559\u8FDE\u7EED\u7EBF \xB7 "+this.pending.length+" \u6BB5")}seatThrow(){let e=this.working;if(e.throws.push({sign:Math.sign(e.angle),load:this.force}),this.turns+=e.throws.length===1?2:1,e.throws.length===1){this.stage=3,e.angle=0,e.lastAngle=null,e.end=Re(this.leftTail,this.driver?.49:-.49,0,.055),this.force=0,this.hand=[null,null],this.held=!1,this.event("\u53CC\u5708\u5DF2\u5750\u7A33 \xB7 \u7B49\u5F85\u53CD\u5411\u9501\u7ED3");return}let t=(e.throws[0].load+this.force)*.5,i=this.tie(e.a,e.b,t),s=[...this.pending,i];s.forEach((r,a)=>{let o=zp(r,i,t),l=this.tie(r.a,r.b,o);if(Object.assign(l,{peak:r.peak||o,turn:r.turn||0,chain:this.chain,running:a!==s.length-1,terminal:a===s.length-1}),a){let c=Ts(this.m.diff(r.u,s[a-1].u))*this.m.spec.count;l.quality*=z(1-.25*Math.max(0,c-1.4),.45,1)}this.ties.push(l)}),this.playing&&(this.demoSteps+=s.length),this.knots++,this.chain++,this.pending=[],this.reseat(),this.event("\u5B8C\u6210\u53CD\u5411\u9501\u7ED3 \xB7 "+s.length+" \u9488 \xB7 \u7275\u62C9 "+Math.round(t*100)+"%"),this.clearStitch()}reseat(){this.m.setTies([...this.ties,...this.pending.map(e=>({...e,quality:e.quality*.55}))])}undo(){if(this.inSeam){if(this.working){this.clearStitch(),this.event("\u9000\u9488 \xB7 \u9488\u5B54\u4FDD\u7559");return}if(this.pending.length){let e=this.pending.pop();this.wound(e.b,.21),this.event("\u64A4\u56DE\u8FDE\u7EED\u7EBF\u672B\u9488")}else if(this.ties.length){let e=this.ties.at(-1).chain;for(;this.ties.at(-1)?.chain===e;){let t=this.ties.pop();this.wound(t.b,.17),this.wound(t.a,.12)}this.event("\u62C6\u9664\u4E0A\u4E00\u6574\u7EC4\u7EBF\uFF0C\u4FDD\u7559\u9488\u5B54")}else return"\u5F53\u524D\u65E0\u53EF\u64A4\u9488\u811A";this.reseat()}}simulate(e){if(this.inSeam){if(this.drainMode){let s=this.hand[1];s?.kind==="support"&&this.m.load(s.a,[0,0,-.136],3.2)}let t=this.working,i=this.hand[this.driver];if(t&&this.stage===1&&i&&i.kind==="needle"){let s=Zh(i.roll-i.initialRoll)*.064,r=this.m.point(t.a),a=this.m.point({...t.a,l:1-t.a.l}),o=Math.max(.094,lt(r,a)),l=[s*(a[1]-r[1])/o,s*(r[0]-a[0])/o,0];this.m.load(t.a,l,2.7),t.b&&this.m.load(t.b,l.map(c=>-c),2.7)}Op(this,e),super.simulate(e)}else{let t=this.hand.find(i=>i?.kind==="support");t&&this.m.load(t.a,Bn(t.p,t.start).map(i=>z(i,-.25,.25)),3.1),this.m.integrate(e),this.overview||this.fluids(e)}}fluids(e){let t=this.hand.find(f=>f?.kind==="support"),i=this.hand.filter(f=>f?.kind==="drain");this.drain=+i.some(f=>lt(f.p,this.poolPoint)<.75);let s=this.state,r=this.skinSeam?.33:this.cor?(.28+.37*this.head+.39*this.beat)*this.hemo.leakPressure:.22+.34*this.head+.15*this.beat+.08*this.hemo.atrial,a=[],o=0,l=[0,0,0],c=(f,h)=>{let u=f.point(h.a);i.some(p=>lt(u,p.p)<.32)&&(this.drain=1);let d=t&&lt(u,t.p)<.31;d?h.control=z(h.control+e*(.35+z(-t.depth))):h.size>=.32&&(h.control=Math.max(0,h.control-e*(.028+.041*this.head)));let m=f.at(h.a),x=m.seal*(1-.24*m.damage),g=h.size<.32?$h(-h.age*.31):1+.28*m.damage;h.rate=h.size*r*g*(1-.98*x)*(1-.96*h.control)*(d?.065:1),o+=h.rate,l=l.map((p,v)=>p+h.rate*u[v]),a.push({...h,point:u,damage:f.at(h.a).damage*(1-.8*x)})};for(let f of this.skinSeam?[this.skin]:this.sites)if(!(!this.cor&&this.closing&&f.m!==this.m)){for(let h of f.punctures)h.age+=e,c(f.m,h);for(let h=f.punctures.length-1;h>=0;h--){let u=f.punctures[h];u.size<.32&&u.age>21&&f.punctures.splice(h,1)}}if(this.closing)for(let f of[.14,.37,.64,.86])c(this.m,{a:at(f,1),size:.153,age:.19,control:0,edge:!0});if(!this.skinSeam&&this.cor&&s.slit>.05)for(let f of[.08,.25,.415,.59,.76,.91])Zh(f*Qe)<s.slit*2-1+.18&&c(this.m,{a:at(f,1),size:.044+.36*this.head,age:Math.max(.3,this.test),control:0,edge:!0});if(this.sources=a,this.spill=o,this.pump.loss+=o*e,o>.002){let f=l.map(h=>h/o);this.collect=Fe(this.collect,[z(f[0]+.14,-1,1),z(f[1]-.8,-1.43,-.64),z(f[2]+.06,.85,1.06)],1-$h(-e*2))}this.pool=z(this.pool+e*(.196*o-this.drain*.8-.014*this.pool))}};function*o1(n,e){function t(c,f,h=0,u=0){let d=e[c];d.goal=f,d.wrist=h,d.depth=u,n.motion(c,f,h,u)}function i(c){let f=e[c];f.closed=!0,n.down(c,f.goal,n.instructions[c],f.wrist||0,f.depth||0)}function s(c){n.release(c),e[c].closed=!1}function*r(c,f=()=>{}){let h=0;for(;h<c;)h+=yield,f(ct(z(h/c)))}function*a(c,f){let h=e.map(u=>u.goal.slice());yield*r(c,u=>f.forEach((d,m)=>{d&&t(m,Fe(h[m],typeof d=="function"?d():d,u))}))}let o=(c,f,h)=>c?[h,f]:[f,h],l=c=>{if(!c)throw Error(n.phase+" / "+n.stage+" / "+n.alert)};yield*r(.46);for(let c=0;c<n.route.length+3&&!n.final;c++){let f=n.phase;if(n.device){let d=n.handles,m=d.length>1&&!["harvest","removeA"].includes(f);for(let x=0;x<d.length;x+=m?2:1){let g=d[x],p=n.instructions[1]===g.tool?1:0,v=m?[g,d[x+1]]:o(p,g,null),b=g.kind==="cut"&&f!=="dressing",y=v.map((M,T)=>M?.point||(b?[-.39,g.base[1]*.5,1.26]:n.topic.rest[T]));yield*a(.61,y),b&&i(0),v.forEach((M,T)=>{M&&i(T)});let S={pump:2.6,wean:2.6,arrest:2.72,air:3.51,recover:2.75,hemostasis:2.42}[f]||(g.kind==="circle"?1.96:g.kind==="cut"?2.16:1.29);yield*r(S,M=>v.forEach((T,_)=>{if(!T){b&&t(0,Re(y[0],-.29*Er(M*Kh),-.08,.16*Er(M*Kh)));return}let A=_?1:-1,P=T.kind==="dial"||f==="air"?z(1.86*M):M,w=T.kind==="circle"?Re(T.base,T.delta[0]*Jh(A*Qe*M),T.delta[0]*Er(A*Qe*M)):wo(T.base,T.delta,P);t(_,w,A*(T.kind==="circle"?M*2.2:.39*Er(Kh*M)))})),v.forEach((M,T)=>{M&&s(T)}),b&&s(0)}l(n.final||n.phase!==f);continue}if(!n.inSeam){let d=n.handles,m=d.length===2&&f!=="flow";for(let x=0;x<d.length;x+=m?2:1){let g=m?d:o(n.instructions[0]===d[x].tool&&(!x||n.draining)?0:1,d[x],null);yield*a(.68,g.map((v,b)=>v?.point||n.topic.rest[b])),g.forEach((v,b)=>{v&&i(b)});let p=["loadTest","outflow","refill"].includes(f)?10:f==="saline"?2.18:n.draining?1.7:f==="open"?1.78:1.24;if(yield*r(p,v=>g.forEach((b,y)=>{if(!b)return;let S=f==="tether"?.79:["adjust","align","position"].includes(f)?.62:f==="close"?0:1,M=n.draining?n.poolPoint:wo(b.base,b.delta,b.value*(1-v)+S*(["outflow","refill","loadTest"].includes(f)?z(v*3.1):v));t(y,M,(y?1:-1)*.39*Math.sin(v*Math.PI))})),["outflow","refill","loadTest"].includes(f)){let v=f==="loadTest"?n.stress:n.lvot;for(let b=0;v.beats<2&&b<140;b++)yield*r(.1)}g.forEach((v,b)=>{v&&s(b)})}n.testing&&(yield*a(.77,n.topic.rest),yield*r(2.48),n.proceed()),l(n.final||n.phase!==f);continue}let h=n.m,u=h.spec.count;for(let d=0;d<u;d++){let m=n.driver,x=1-m,g=m?1:-1,p=(d+.5)/u,v=d%2,b=at(p-.008,v),y=at(p+.008,1-v),S=()=>h.point(b),M=()=>h.point(y),T=()=>h.point(at(h.norm(p+(h.loop?.048:.15)),v));yield*a(.79,o(m,S,T)),i(x);let _=Re(T(),-.091*g,.052,.071);yield*r(.29,w=>{t(m,S()),t(x,Fe(T(),_,w),-.25*g)}),i(m),yield*r(.88,w=>{t(m,Re(Fe(S(),M(),w),0,0,-.125*Math.sin(Math.PI*w)),g*(.18+1.18*w)),t(x,_,-.23*g)}),l(n.working?.b),s(x);let A=e[x].goal.slice();yield*r(.46,w=>t(x,Fe(A,n.catchPoint,w),-.42*g*w)),i(x),l(n.hand[x]?.kind==="receive"),yield*r(.29),s(m),l(n.driver===x&&n.stage===2);let P=e[m].goal.slice();if(n.impaired&&d%5===0&&!n.skinSeam&&!n.closing){let w=Re(M(),-g*.31,.12,.21);yield*r(.51,C=>{t(x,Fe(n.catchPoint,w,C)),t(m,Fe(P,Re(w,.051*g,.04,.03),C))}),i(m),l(n.hand[m]?.kind==="relay"),yield*r(.26),s(x),l(n.driver===m),yield*r(.84,C=>{t(m,Re(w,g*.12*C,.54*C,.15*C),g*.53*C),t(x,Re(w,-g*.36*C,-.21*C,.18*C))}),s(m)}else yield*r(.98,w=>{t(x,Re(M(),-g*.79*w,.13*w,.12+.22*w),-g*(.42-.88*w)),t(m,Fe(P,Re(S(),g*.46,.23,.34),w),g*(1-w))}),s(x);if(l(n.stage===3),yield*r(.29),d!==u-1){n.more(),l(!n.working);continue}for(let w of[1,-1]){let C=n.driver,R=1-C,I=C?1:-1;yield*a(.56,o(C,()=>n.strandEnd,()=>n.leftTail)),i(R),i(C),l(n.held);let F=e[C].goal.slice();yield*r(.42,N=>{t(R,n.leftTail,-.22),t(C,Fe(F,Re(n.pivot,I*.405,0,.07),N))});let D=(w===1?2:-1)*Qe-n.working.angle;yield*r(w===1?3.4:1.9,N=>{let H=D*N;t(R,n.leftTail,-.23*Jh(H)),t(C,Re(n.pivot,I*.405*Jh(H),I*.35*Er(H),.08+.08*Er(H)),I*.65*Er(H))}),l(n.stage===4),yield*r(1.09,N=>{let H=n.leftTail;t(R,Re(H,-I*.34*N,-.073*N,.056*N),-.36*N),t(C,Re(H,I*(.405+.387*N),.08*N,.084*N),.39*N)}),s(C),s(R),yield*r(.36)}l(!n.working&&n.ties.length>=u)}yield*a(.56,n.topic.rest),n.proceed(),l(n.phase!==f)}l(n.final)}var{sin:Er,cos:Jh,PI:Kh}=Math;function jh(n,e,t){n.automation||(n.automation=o1(n,t));try{n.automation.next(e)}catch(i){n.warn("\u6F14\u793A\u4E2D\u65AD\uFF0C\u53EF\u624B\u52A8\u63A5\u7BA1 \xB7 "+i.message),n.interrupted=!0}}function wm(n,e,t){if(!n.route.includes(e)||n.phase===e)return;let i=n.playing,s=n.assisted;n.playing=!0,n.assisted=!1;let r=n.topic.rest.map(a=>({goal:a.slice()}));for(let a=0;a<5500&&n.phase!==e&&!n.final&&!n.interrupted;a++)n.stepTime(.08),jh(n,.08,r),n.simulate(.08);if(n.phase!==e)throw Error("Chapter "+e+" stopped at "+n.phase+" "+n.alert);t.forEach((a,o)=>Object.assign(a,{goal:r[o].goal.slice(),pos:r[o].goal.slice(),closed:!1})),n.playing=i,n.assisted=s,n.automation=null,n.elapsed=0,n.started=i,n.events=[],n.fromChapter=e,n.event("\u4ECE\u6F14\u793A\u72B6\u6001\u63A5\u7EED \xB7 "+n.step.title)}function Tm(n,e){let t=e.getContext("2d");t.clearRect(0,0,360,196);let i=n.hemo,s=n.beat,r=z((i.lv-.3)/1.8),a=n.remodel,o=55+a*8+7*r-12*s,l=102,c=158+11*a+7*r-19*s*(1-.64*a),f=n.cor?0:n.sites[1].m.seal,h=42+10*a-11*f,u=l-h,d=l+h,m=n.secondary?Gl(n):0,x=t.createLinearGradient(20,30,180,170);x.addColorStop(0,"#984a49"),x.addColorStop(.45,"#ef9779"),x.addColorStop(1,"#914749");let g=(S,M,T=2,_=null)=>{let A=new Path2D(S);_&&(t.fillStyle=_,t.fill(A)),t.lineJoin="round",t.lineCap="round",t.strokeStyle=M,t.lineWidth=T,t.stroke(A)};g(`M ${u} 51 C 28 7 145 -18 ${d} 51`,"#a16b60",6,"#382327"),g(`M ${u} 51 C ${l-o-31} 90 ${l-o+18} ${c} ${l+5} ${c} C ${l+o-11} ${c} ${l+o+26} 76 ${d} 51`,x,17,"#2a1b21");let p=n.stopped?.15*(1-n.state.fill):1-z(s*1.66),v=2+p*22+(n.cor?0:n.residual*11),b=66+p*13+23*m;for(let S of[-1,1]){let M=l+S*h,T=l+S*v,_=n.secondary?1-n.state[S<0?"papL":"papR"]:0,A=l+S*(o*.57+9*_),P=100+19*_-9*s;g(`M ${l+S*(o-.5)} ${P+20} Q ${A} ${P+14} ${A} ${P}`,x,11);for(let w=0;w<3;w++){let C=T+(M-T)*w*.22;g(`M ${A} ${P} L ${C} ${b-3*w}`,"#d6b596",1.35)}g(`M ${M} 51 Q ${M-S*12} ${b-10} ${T} ${b}`,"#ffe3ba",4.4),f>.03&&g(`M ${M-5} 48 l 11 0`,"#72dfd2",6)}if(n.cor)g(`M 183 47 Q 201 118 139 ${c+8}`,"#823c37",6),n.sites[0].ties.length&&g("M 191 13 Q 213 116 168 131","#6bf0c8",1+6*z(i.graft*3));else if(i.regurgitation>.015&&!n.stopped){let S=z(i.regurgitation*2.1);g(`M 102 ${b} q -8 -29 -28 ${-30-36*S} l ${9+22*S} -2 Z`,"#ffaf8755",1,"#f47856b8")}let y=(S,M,T,_)=>{t.font="21px system-ui",t.fillStyle="#adbdc1",t.fillText(S,221,T),t.font="600 26px monospace",t.fillStyle=_,t.fillText(M,221,T+32)};y("\u5DE6\u5BA4\u538B\u529B",(i.ventricular||0).toFixed(2),32,"#ffc19d"),y(n.cor?"\u8FDC\u7AEF\u5747\u6D41":"\u53CD\u6D41\u5747\u503C",(n.cor?i.distalMean:i.reverseMean).toFixed(2),115,"#80e8ca")}function Am(n,e){let t=e.getContext("2d"),i=n.hemo,s=z(1-n.m.open),r=i.sam,a=17*n.lvot.deficit+13*s,o=293-32*s-16*n.lvot.deficit,l=265-s*10+r*69,c=189-s*36+r*9,f=370-a;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,1e3,720),t.scale(2,2);let h=(p,v,b=2,y)=>{let S=new Path2D(p);y&&(t.fillStyle=y,t.fill(S)),t.lineWidth=b,t.lineCap="round",t.lineJoin="round",t.strokeStyle=v,t.stroke(S)},u=(p,v,b,y="#d1dfe0",S=14)=>{t.font="500 "+S+"px system-ui",t.fillStyle=y,t.fillText(p,v,b)},d=t.createLinearGradient(82,155,389,250);d.addColorStop(0,"#a9534c"),d.addColorStop(.46,"#f69673"),d.addColorStop(1,"#bc5c58"),h("M 111 116 C 55 -8 269 18 277 92 L 253 126 Z","#995948",9,"#382328"),h("M 262 113 L 333 29 M 376 121 Q 369 93 416 48","#ba7762",13),h("M 267 111 L 339 23 L 407 42 Q 377 82 366 123 L 291 147 Z","#281d24",2,"#2b2025"),h(`M 109 114 Q 57 237 150 ${o-13} C 232 ${o+32} 340 ${o+14} 373 223 C 382 198 ${f-16} 169 376 121`,d,31,"#281d24"),h(`M 361 136 Q ${f-16} 170 361 197`,"#ed9c7d",21),h(`M 130 ${o-23} L 150 ${o-62} M 306 ${o-11} L 286 ${o-60}`,d,18);let m=171+r*21+s*79,x=158+27*(1-s);h(`M 148 ${o-62} L ${m} ${x} M 153 ${o-62} L ${m-42} ${x-14}
 M 286 ${o-60} L ${l} ${c} M 286 ${o-60} L ${(l+270)/2} ${(c+98)/2}`,"#efb899",1.4),h(`M 109 114 Q 200 101 ${m} ${x}`,"#f4d6ab",6),h(`M 268 104 Q ${265+r*72} ${124+r*11} ${l} ${c}`,r>.52?"#ffad70":"#ffefbe",7);let g=i.regurgitation;if(g>.02){let p=z(g*1.6);h(`M ${m+8} ${x} Q 217 91 ${184-32*p} ${93-37*p} l ${45*p} -8 Q 238 93 ${m+8} ${x}`,"#ff906277",1,"#f06d51b5")}if(i.eject>.001)for(let p=0;p<8;p++){let v=(p*.125+n.cycle*2.15)%1,b=5*Math.sin(7*p),y=293+70*v+Math.sin(v*Math.PI)*r*7;h(`M ${y+b} ${201-135*v} l 4 -10`,"#67e6da",2.8)}u("\u5DE6\u623F",159,79),u("\u5DE6\u5BA4",200,o-43),u("\u4E3B\u52A8\u8109",391,28),u("\u5BA4\u95F4\u9694",402,175,"#ffc0a7"),u("\u524D\u53F6",221,120,"#ffe4a9"),u("\u5DE6\u5FC3\u957F\u8F74\u793A\u610F \xB7 \u76F8\u5BF9\u91CF",18,23,"#91b5bf",12),u("\u524D\u53F6\u524D\u79FB  "+r.toFixed(2),29,338,"#ffbf92",16),u("\u6D41\u51FA\u9053\u538B\u5DEE  "+i.lvotDrop.toFixed(2),175,338,"#85e9d9",16),u("\u53CD\u6D41  "+i.reverseMean.toFixed(2),367,338,"#ffab95",16)}var wa=n=>Math.round(n*100)+"%",gn=(n,e)=>{let t=V(n);t.textContent!==e&&(t.textContent=e)};function Em(n,e,t){let i=n.spec,s=n.stage,r=!n.assisted||e.demo,a=n.working,o=t.some(c=>c.name==="suction");if(!n.operation){let c=n.topic.phases[s],f=[i.shape==="chord"?"\u5728\u75C5\u53D8\u74E3\u53F6\u7684\u4EFB\u610F\u4F4D\u7F6E\u6309\u4E0B\uFF0C\u8DE8\u8FC7\u4E24\u6761\u8FB9\u7EBF\u540E\u677E\u5F00\u3002":"\u53F3\u94B3\u4EFB\u9009\u8FB9\u7F18\u843D\u9488\uFF0C\u62D6\u8FC7\u4E24\u4FA7\u7EC4\u7EC7\u540E\u677E\u5F00\u3002\u5DE6\u94B3\u53EF\u72EC\u7ACB\u7275\u5F15\u3002","\u6CBF\u81EA\u9009\u65B9\u5411\u8DE8\u5230\u53E6\u4E00\u4FA7\u8FB9\u7F18\u540E\u677E\u5F00\u3002\u8F6C\u8155\u6216\u6539\u53D8\u8FDB\u6DF1\u4F1A\u6539\u53D8\u9488\u7684\u59FF\u6001\u3002","\u91CD\u65B0\u5939\u4F4F\u51FA\u9488\u7AEF\uFF0C\u5411\u5916\u62C9\u5230\u7EBF\u53D8\u76F4\u540E\u677E\u5F00\u3002\u65B9\u5411\u81EA\u9009\u3002",(r?"\u5148\u5939\u4F4F\u5DE6\u4FA7\u77ED\u7EBF\u5C3E\uFF0C":"\u5DE6\u94B3\u8F85\u52A9\u5939\u7EBF\uFF0C")+"\u53F3\u94B3\u5E26\u7740\u957F\u7EBF\u7ED5\u5DE6\u94B3\u4E00\u5468\uFF0C\u65B9\u5411\u4E0D\u9650\u3002",(r?"\u4E24\u94B3\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00":"\u53F3\u94B3\u5411\u5916\u62C9\u5F00")+"\uFF0C\u5F20\u529B\u8FDB\u5165\u7EFF\u8272\u533A\u65F6\u677E\u5F00\u3002\u8FC7\u7D27\u4F1A\u6495\u88C2\u3002",n.m.loop?"\u89C2\u5BDF\u5C40\u90E8\u6E17\u6F0F\u548C\u6B8B\u4F59\u7F1D\u9699\u3002\u53EF\u56DE\u5230\u672F\u91CE\uFF0C\u8865\u7F1D\u6216\u62C6\u9664\u9488\u811A\u3002":"\u89C2\u5BDF\u74E3\u7F18\u968F\u5FC3\u640F\u5F00\u95ED\u548C\u6B8B\u4F59\u5C04\u6D41\u3002\u53EF\u56DE\u5230\u672F\u91CE\u8C03\u6574\u9488\u811A\u3002"],h=[n.ties.length+" \u9488",wa(a?.pass||0),wa(a?.take||0),Math.round(Math.abs(a?.angle||0)*360/Qe)+"\xB0",wa(n.force),wa(n.residual)][s];if(gn("#phaseId",(n.m.loop?"\u51A0\u8109\u642D\u6865":"\u4E8C\u5C16\u74E3\u6210\u5F62")+"  /  \u81EA\u7531\u64CD\u4F5C"),gn("#phaseName",c),gn("#taskMeta span",e.demo?"\u53CC\u624B\u6F14\u793A":"\u81EA\u7531\u64CD\u4F5C"),gn("#title",n.step.title+" \xB7 "+h),gn("#hint",o?"\u6309\u4F4F\u79EF\u6DB2\u5904\u5438\u5F15\uFF0CV \u6362\u56DE\u6293\u94B3\u3002\u6301\u7EED\u6E17\u8840\u65F6\u7528\u5DE6\u94B3\u538B\u4F4F\u51FA\u8840\u70B9\u3002":f[s]),!e.demo){let u=e.mode==="keyboard"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 Enter":e.mode==="hybrid"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 \u9F20\u6807":e.mode==="camera"?"\u634F\u5408\u6293\u53D6 \xB7 \u5F20\u5F00\u677E\u624B":"\u6309\u4F4F\u5DE6\u952E \xB7 1 / 2 \u6362\u624B";gn("#inputHint",u+(s>=2&&s<5?" \xB7 F \u627E\u7EBF\u7AEF":" \xB7 G \u8FB9\u7EBF"))}}if(gn("#bpm",n.stopped?"\u9759\u6B62":n.bpm+" bpm"),gn("#cycle",n.stopped?"\u9759\u6001\u672F\u91CE":n.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),gn("#phys",s===5?"\u8D1F\u8377\u590D\u67E5":n.traction?"\u7EC4\u7EC7\u7275\u5F15":n.m.loop?"\u5C40\u90E8\u7A33\u5B9A":"\u74E3\u53F6\u4FEE\u590D"),gn("#flow",n.tracers?"\u9690\u85CF\u6D41\u5411":"\u663E\u793A\u6D41\u5411"),V("#wave").value=n.beat,V("#rate").disabled=V("#slow").disabled=n.stopped,n.operation||(gn("#signalLabel",s===5?"\u6B8B\u4F59\u4FE1\u53F7":"\u8FB9\u7F18\u8D34\u5408"),gn("#result",wa(s===5?n.residual:n.m.seal)),gn("#score",n.ties.length+" \u9488")),gn("#loss",n.spill>.18?"\u6301\u7EED\u6E17\u8840":n.spill>.025?"\u8F7B\u5FAE\u6E17\u8840":n.pool>.06?"\u79EF\u6DB2\u5F85\u6E05":"\u7A33\u5B9A"),V("#loss").classList.toggle("urgent",n.spill>.18),V("#volume").value=n.pool,V("#tensile").style.setProperty("--force",wa(z(n.force/1.18))),gn("#tension",n.force<.1?"\u677E\u5F1B":n.force<.33?"\u53D7\u529B":n.force<.91?"\u7EF7\u7D27":"\u8FC7\u7D27"),n.operation?Pm(n,e):(gn("#inspect",s===5?"\u8FD4\u56DE\u8865\u7F1D":"\u8D1F\u8377\u590D\u67E5"),V("#inspect").disabled=!!a,V("#remove").disabled=!a&&!n.ties.some(c=>!c.pre),gn("#suck",o?"\u6362\u56DE\u6293\u94B3":"\u5438\u5F15\u79EF\u6DB2")),n.final)return;let l=n.alert;if(l)return n.alert="",l}function Cm(n,e,t,i,s,r,a,o){let l=n.spec,c=n.m;if(n.operation&&Im(n,i,o),n.device&&i.guide&&!i.demo)for(let f of n.handles){if(f.kind!=="circle")continue;let h=s(f.base),u=s(f.point);r.save(),r.strokeStyle="#fff9",r.lineWidth=1.25,r.beginPath(),r.moveTo(h[0]-3,h[1]),r.lineTo(h[0]+3,h[1]),r.moveTo(h[0],h[1]-3),r.lineTo(h[0],h[1]+3),r.stroke(),r.setLineDash([2,5]),a([h,u],"#e5f1f391",1),r.restore()}if((!n.operation||n.inSeam)&&i.guide&&!i.demo&&n.stage<=1){r.save(),r.shadowBlur=2;for(let f=0;f<c.zones;f++)for(let h of[0,1]){let u=Array.from({length:61},(d,m)=>s(c.point(at(m/60,h,f))));a(u,h?"#ffd891df":"#64efcde3",1.85)}r.restore()}if(!n.operation&&i.labels&&!i.demo&&n.stage===0&&!n.hand[0]){let f={mouth:["\u6865\u8840\u7BA1\u7F18","\u9776\u8840\u7BA1\u7F18"],cleft:["\u88C2\u9699\u5DE6\u7F18","\u88C2\u9699\u53F3\u7F18"],chord:["\u74E3\u53F6\u6E38\u79BB\u7F18","\u8171\u7D22\u56FA\u5B9A\u533A"],edge:["\u540E\u53F6","\u524D\u53F6"],band:["\u540E\u74E3\u73AF","\u6210\u5F62\u5E26"]}[l.shape];l.both?(o("\u524D\u53F6\u8131\u5782",c.point(at(.52,0,1)),-92,-62),o("\u540E\u53F6\u8131\u5782",c.point(at(.52,0,0)),95,58)):(o(f[0],c.point(at(c.loop?.51:.12,0)),-80,-55),o(f[1],c.point(at(c.loop?.03:.91,1)),79,52,"#ffdeb2"))}if(!i.demo){if(!n.operation&&n.stage===5&&i.labels&&n.ties.length&&n.residual>.15){let f=c.weakest(),h=c.point(f),u=c.loop?"\u543B\u5408\u53E3\u8584\u5F31\u533A":l.both?f.z?"\u524D\u53F6\u8584\u5F31\u533A":"\u540E\u53F6\u8584\u5F31\u533A":"\u5C40\u90E8\u8D34\u5408\u4E0D\u8DB3";o(u,h,h[0]>0?74:-74,h[1]>0?-50:50,"#ffd29e")}n.stage>=2&&n.stage<5&&i.guide&&(n.hand[n.driver??1]||o("\u957F\u7EBF\u7AEF",n.strandEnd,n.driver===0?-62:62,-42),!n.assisted&&n.stage>=3&&!n.hand[n.support??0]&&o("\u77ED\u7EBF\u5C3E",n.leftTail,n.driver===0?56:-56,42)),!(n.stage===5&&!n.operation||n.operation&&n.hand.some(f=>f?.kind==="receive"))&&e.forEach((f,h)=>{if(!f.tracked&&h!==t&&i.mode==="mouse")return;let[u,d]=s(f.goal),m=h?"#fbe8c6":"#77f8d6";r.save(),r.translate(u,d),r.rotate(f.roll);let x=f.closed?4:7;for(let g of[-1,1])a([[x*g,0],[(x+6)*g,0]],m,1.8),a([[0,x*g],[0,(x+6)*g]],m,1.8);r.restore()})}}function Rm(n,e,t,i){let s=V("#variants"),r=V("#practiceCards");for(let[o,l,c,f]of[["coronary","cabg","\u51A0\u8109\u642D\u6865","40 \u9636\u6BB5 \xB7 \u5F00\u80F8\u3001\u8F6C\u6D41\u3001\u4E73\u5185\u52A8\u8109\u642D\u6865\u4E0E\u5173\u80F8"],["mitral","mitral","\u4E8C\u5C16\u74E3\u6210\u5F62","41 \u9636\u6BB5 \xB7 \u53CC\u8154\u5F15\u6D41\u3001P2 \u4FEE\u590D\u4E0E\u9010\u5C42\u5173\u95ED"]]){let h=document.createElement("div"),u=document.createElement("a"),d=document.createElement("button"),m=()=>t(o)+"&op="+l;u.href=m(),u.onclick=()=>{u.href=m()},u.innerHTML="<small>\u5168\u7A0B\u81EA\u7531</small><strong>"+c+" \u2197</strong><span>"+f+"</span>",d.append(Fi("CirclePlay"),"\u6F14\u793A"),d.setAttribute("aria-label","\u5168\u7A0B\u6F14\u793A \xB7 "+c),d.onclick=()=>location.assign(m()+"&demo=1"),h.append(u,d),V("#fullOps").append(h)}for(let[o,l,c,f]of[["coronary","cabg&profile=ischemic","\u4F4E\u50A8\u5907 \xB7 \u505C\u640F\u642D\u6865","41 \u9636\u6BB5 \xB7 \u8F6C\u6D41\u4E0E\u8D1F\u8377\u590D\u67E5"],["coronary","cabg&profile=ischemic&strategy=offpump","\u4F4E\u50A8\u5907 \xB7 \u4E0D\u505C\u640F\u642D\u6865","30 \u9636\u6BB5 \xB7 \u6446\u4F4D\u4E0E\u8FDC\u7AEF\u704C\u6CE8"],["mitral","mitral&profile=secondary","\u7EE7\u53D1\u6027\u4E8C\u5C16\u74E3\u53CD\u6D41","41 \u9636\u6BB5 \xB7 \u5DE6\u5BA4\u91CD\u6784\u4E0E\u5168\u73AF\u4FEE\u590D"],["mitral","mitral&profile=sam","P2 \xB7 \u5BA4\u95F4\u9694\u81A8\u9686","43 \u9636\u6BB5 \xB7 \u590D\u8DF3\u540E\u524D\u53F6\u524D\u79FB\u4E0E\u6D41\u51FA\u9053"]]){let h=document.createElement("div"),u=document.createElement("a"),d=document.createElement("button"),m=()=>t(o)+"&op="+l;u.href=m(),u.onclick=()=>{u.href=m()},u.innerHTML="<strong>"+c+" \u2197</strong><span>"+f+"</span>",d.append(Fi("CirclePlay"),"\u6F14\u793A"),d.setAttribute("aria-label","\u75C5\u53D8\u6F14\u793A \xB7 "+c),d.onclick=()=>location.assign(m()+"&demo=1"),h.append(u,d),V("#caseProfiles").append(h)}for(let o of Tr){let l=document.createElement("article");l.dataset.id=o.id;let c=document.createElement("a"),f=()=>t(o.id)+"&case="+o.key;c.href=f(),c.onclick=()=>{c.href=f()},!n.operation&&i?.key===o.key&&c.classList.add("current"),c.innerHTML='<img alt="" src="'+e.pathname+"scenes/free-"+o.key+'.jpg?v=16"><em>'+(o.id==="coronary"?"\u51A0\u8109\u642D\u6865":"\u4E8C\u5C16\u74E3\u6210\u5F62")+" / \u81EA\u7531\u7F1D\u5408</em><strong>"+o.name+"</strong><span>"+o.note+"</span>";let h=document.createElement("button");h.append(Fi("CirclePlay"),"\u6F14\u793A"),h.setAttribute("aria-label","\u89C2\u770B"+o.name+"\u6F14\u793A"),h.onclick=()=>location.assign(f()+"&demo=1"),l.append(c,h),r.append(l)}let a=o=>{V("#filters").hidden=V("#cards").hidden=o!=="guided",r.hidden=o==="guided",An("#practiceCards article").forEach(l=>l.hidden=l.dataset.id!==o),An("#variants button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.id===o)),gn("#libHint",o==="guided"?"\u6309\u9636\u6BB5\u4E86\u89E3\u5B8C\u6574\u6D41\u7A0B\uFF0C\u9002\u5408\u7B2C\u4E00\u6B21\u4F53\u9A8C\u3002":"\u81EA\u7531\u9009\u62E9\u8FDB\u51FA\u9488\u4F4D\u7F6E\u548C\u987A\u5E8F\uFF0C\u6309\u5B9E\u9645\u624B\u52BF\u8BA1\u7B97\u5F20\u529B\u4E0E\u8D34\u5408\u3002")};for(let[o,l]of[["coronary","\u51A0\u8109\u642D\u6865 \xB7 6"],["mitral","\u4E8C\u5C16\u74E3\u6210\u5F62 \xB7 6"],["guided","\u5168\u7A0B\u5F15\u5BFC \xB7 7"]]){let c=document.createElement("button");c.dataset.id=o,c.textContent=l,c.onclick=()=>a(o),s.append(c)}a(n.operation?n.id:i?.id||"guided")}var Lm=(n,e,t=[])=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t.length&&t.forEach(s=>{let r=Lm(...s);i.appendChild(r)}),i},Qh=([n,e,t])=>Lm(n,e,t);var tt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var eu=["svg",tt,[["path",{d:"M20 6 9 17l-5-5"}]]];var tu=["svg",tt,[["path",{d:"m6 9 6 6 6-6"}]]];var nu=["svg",tt,[["path",{d:"m18 15-6-6-6 6"}]]];var Kl=["svg",tt,[["circle",{cx:"12",cy:"12",r:"10"}],["polygon",{points:"10 8 16 12 10 16 10 8"}]]];var iu=["svg",tt,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var su=["svg",tt,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var ru=["svg",tt,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var au=["svg",tt,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var ou=["svg",tt,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var lu=["svg",tt,[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]]];var cu=["svg",tt,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var fu=["svg",tt,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var hu=["svg",tt,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var uu=["svg",tt,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var du=["svg",tt,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var pu=["svg",tt,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var mu=["svg",tt,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var gu=["svg",tt,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var xu=["svg",tt,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var vu=["svg",tt,[["path",{d:"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"}],["path",{d:"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"6.5",cy:"9.5",r:".5",fill:"currentColor"}]]];var _u=["svg",tt,[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]]];var yu=["svg",tt,[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]]];var bu=["svg",tt,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];var Mu=["svg",tt,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var l1={ChevronDown:tu,ChevronUp:nu,CirclePlay:Kl,Video:bu,VideoOff:yu,Keyboard:lu,Maximize:fu,Minimize:hu,Timer:_u,Crosshair:iu,Mouse:uu,Scan:gu,Play:pu,Pause:du,RotateCcw:mu,Focus:au,Tags:vu,SlidersHorizontal:xu,EyeOff:su,Eye:ru,X:Mu,LockKeyhole:cu,Check:eu,Hand:ou},Fi=n=>Qh(l1[n]),V=n=>document.querySelector(n),An=n=>Array.from(document.querySelectorAll(n)),Cr=n=>String(n).padStart(2,"0"),To=n=>Cr(Math.floor(n/60))+":"+Cr(Math.floor(n%60)),Dm=()=>An("[data-i]").forEach(n=>n.replaceWith(Fi(n.dataset.i)));function Ao(n,e,t=""){let i=V(n);if(i.replaceChildren(Fi(e)),t){let s=document.createElement("span");s.textContent=t,i.append(s)}}function Fm(n,e){let t="url(#steel"+e+")",i={blade:'<path fill="#ddd" d="M56 15H77L98 27Q76 30 61 23Z"/>',saw:'<path fill="#cad7dc" d="M56 9H78L82 15H97V18H92V34H86V18H61Z"/>',grasp:'<path d="M60 18L72 12 95 9Q100 10 96 13L73 17 66 20M60 22L72 28 95 31Q100 30 96 27L73 23 66 20" stroke-width="2.6" stroke="'+t+'"/>',stabilizer:'<path stroke="'+t+'" stroke-width="6" d="M56 20H71M71 8V32M93 8V32M71 10Q81 4 93 10"/><path d="M67 8V32M89 8V32" stroke="#89c8c3" stroke-width="2"/>',needle:'<path d="M58 20L86 15M58 20L86 25" stroke-width="4" stroke="'+t+'"/><path d="M84 16C100 6 103 25 91 28" stroke="#fff"/>',hook:'<path fill="#d6d4c9" d="M46 14L77 18 77 22 46 26Z"/><path d="M77 20H93Q99 20 96 26L92 28" stroke="#eee" stroke-width="2.8"/>',clip:'<path d="M58 20L75 12H95M58 20L75 28H95" stroke="'+t+'" stroke-width="6"/>',scissors:'<path d="M58 20L94 7 91 12 61 22 92 28 97 33Z" fill="#e5e6e8"/>',catheter:'<path d="M55 20H73Q85 20 95 10" stroke="#82d8cd" stroke-width="3"/><path stroke="#ddd" stroke-width="4" d="M90 14L96 10"/>',probe:'<path stroke="#dde3e6" stroke-width="3" d="M61 20H94"/><circle fill="#def" cx="94" cy="20" r="3"/>',bag:'<ellipse cx="80" cy="20" rx="17" ry="12" stroke="#adced9" stroke-width="2" fill="#b6d1de55"/>',suction:'<rect x="53" y="15" width="41" height="10" fill="'+t+'"/>'};return'<svg viewBox="0 0 102 40" fill="none"><defs><linearGradient id="steel'+e+'" x2="0" y2="1"><stop stop-color="#818489"/><stop offset=".34" stop-color="#fffdf8"/><stop offset=".66" stop-color="#666970"/><stop offset="1" stop-color="#c2c5c8"/></linearGradient></defs><path d="M1 14H42V26H1" fill="#545760"/><path d="M1 17H40" stroke="#898d93" stroke-width="2"/><rect x="32" y="14" width="31" height="12" rx="3" fill="'+t+'"/><path d="M35 14V26M56 14V26" stroke="#34363a"/>'+i[n]+"</svg>"}function Um(n){let e=V("#overlay"),t=e.getContext("2d"),i="#66ffdb",s="#a4d5ff";function r(l,c,f,h,u=2,d){t.beginPath(),t.arc(l,c,f,0,Math.PI*2),d&&(t.fillStyle=d,t.fill()),h&&(t.strokeStyle=h,t.lineWidth=u,t.stroke())}function a(l,c,f=1.5){t.beginPath();for(let h of l)t.lineTo(...h);t.strokeStyle=c,t.lineWidth=f,t.stroke()}function o(l,c,f,h,u=i){let[d,m]=n.screen(c),{width:x,height:g}=n.rect(),p=d+f,v=m+h;t.font="500 13px system-ui";let b=t.measureText(l).width+22;p-b/2<0||p+b/2>x||v<16||v>g-16||(a([[d,m],[d+f*.64,v],[p,v]],u,1.2),r(d,m,3,"#fff",1,u),t.beginPath(),t.roundRect(p-b/2,v-14,b,28,7),t.fillStyle="#0b1115ed",t.fill(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=u,t.fillText(l,p,v))}return(l,c,f,h,u)=>{let{width:d,height:m}=n.rect(),x=Math.min(devicePixelRatio,2);if((e.width!==Math.round(d*x)||e.height!==Math.round(m*x))&&(e.width=Math.round(d*x),e.height=Math.round(m*x),t.setTransform(x,0,0,x,0,0)),t.clearRect(0,0,d,m),l.done||h.hidden)return;if(t.lineCap="round",t.lineJoin="round",t.shadowColor="#0009",t.shadowBlur=4,l.free)return Cm(l,c,f,h,n.screen,t,a,o);let{step:g}=l;if(l.id){if(h.labels||h.demo&&g.phase===0)for(let p of l.tags)o(...p)}else(h.labels||h.demo&&g.kind==="identify")&&(o("\u809D\u810F",[-2.23,.48,.24],-84,-49),g.phase<4&&o("\u80C6\u56CA",Fe([-.13,.69,1.5],[-1.15,1.2,1.5],l.progress("lift")),-114,-34),l.progress("open")>.84&&(o("\u80C6\u56CA\u7BA1",It(l.branch(0),.68),-94,61),o("\u80C6\u56CA\u52A8\u8109",It(l.branch(1),.71),56,-64),o("\u4E3B\u80C6\u7BA1 \xB7 \u4FDD\u62A4",vo[2],110,42,"#ffb190")));if(h.guide&&!h.demo&&l.canSupport&&c[0].name===(l.supportTool||"grasp")&&(c.every(p=>p.tracked)||h.mode==="keyboard"||h.mode==="hybrid")&&!l.traction){let[p,v]=n.screen(l.supportPoint);r(p,v,16,i,1.5,"#0519176e"),t.save(),t.font="600 12px system-ui",t.textBaseline="middle",t.textAlign="center",t.fillStyle=i,t.fillText("L",p-23,v),t.restore()}if(h.guide&&!h.demo&&!l.searching&&g.kind!=="identify"){let[p,v]=n.screen(l.target),y=ut(l.target,c[f].pos)<.29&&g.side===f?i:"#fff";if(l.sewing&&l.stitchStage===2&&!l.assisted){let M=l.supportPoint,[T,_]=n.screen(M),A=n.screen([M[0]-.65,M[1]-.1,M[2]+.08]);t.setLineDash([5,5]),a([[T,_],A],i,2),t.setLineDash([]);let P=Math.atan2(A[1]-_,A[0]-T);t.save(),t.translate(...A),t.rotate(P),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}if(g.path.length>1){let M=l.path,T=[l.target,...M.filter((I,F)=>F/(M.length-1)>l.fraction)].map(n.screen);t.setLineDash([4,7]),t.lineDashOffset=-u*13,a(T,"#cefff5dc",1.8),t.setLineDash([]);let _=l.sewing&&l.stitchStage===1?Math.min(6,T.length-1):T.length-1,[A,P]=T[_],[w,C]=T[_-1]||[p,v],R=Math.atan2(P-C,A-w);t.save(),t.translate(A,P),t.rotate(R),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}let S=2+2*Math.cos(u*4);r(p,v,17+S,i+"90",1.25,"#29b59f28"),r(p,v,12,y,2),r(p,v,2.6,null,0,i),g.hold&&l.fraction&&(t.beginPath(),t.arc(p,v,16,-Math.PI/2,(l.fraction*2-.5)*Math.PI),t.strokeStyle=i,t.lineWidth=4,t.stroke())}c.forEach((p,v)=>{if(!p.tracked&&!(h.guide&&!h.demo&&(h.mode==="keyboard"||h.mode==="hybrid"&&!v)))return;let[b,y]=n.screen(p.pos);r(b,y,p.closed?6:10,v?s:i,2.2,"#080d1466"),r(b,y,2,null,0,"white")})}}var Rt=n=>Math.round(100*n)+"%",Eo=n=>n?"\u53F3":"\u5DE6",Ut=(n,e)=>{let t=V(n);t.textContent!==e&&(t.textContent=e)},km={locate:["\u6CBF\u524D\u964D\u652F\u9009\u9776\u533A","\u6CBF\u5FC3\u8868\u8840\u7BA1\u5411\u5FC3\u5C16\u6ED1\u52A8\u63A2\u9488\u3002\u8D8A\u8FC7\u4E2D\u6BB5\u540E\u81EA\u9009\u677E\u624B\u4F4D\u7F6E\uFF0C\u5F71\u54CD\u5DE5\u4F5C\u89D2\u5EA6\u4E0E\u5C40\u90E8\u640F\u52A8\u3002"],access:["\u7275\u5F00\u5DE6\u623F\u5207\u53E3","\u5939\u4F4F\u5DF2\u5207\u5F00\u5DE6\u623F\u7684\u7275\u5F15\u7EBF\u5411\u53F3\u4E0A\u62C9\u5F00\uFF0C\u5207\u6362\u5230\u623F\u5185\u9759\u6001\u672F\u91CE\u3002"],review:["\u89C2\u5BDF\u590D\u8DF3\u4E0E\u704C\u6CE8","\u63A2\u9488\u4ECE\u6807\u6CE8\u5904\u5411\u5FC3\u5C16\u65B9\u5411\u626B\u8FC7\uFF0C\u89C2\u5BDF\u5FC3\u8868\u8FD0\u52A8\u548C\u4FEE\u590D\u533A\u57DF\u3002"],dry:["\u6E05\u7406\u5FC3\u623F\u5207\u7F18","\u5DE6\u624B\u5438\u9664\u5207\u53E3\u9644\u8FD1\u7684\u79EF\u6DB2\uFF0C\u6DB2\u9762\u56DE\u843D\u540E\u677E\u5F00\uFF0C\u518D\u51C6\u5907\u6392\u6C14\u3002"],expose:["\u7275\u5F00\u4E24\u4FA7\u7EC4\u7EC7","\u5206\u522B\u5939\u4F4F\u5DE6\u53F3\u4E24\u4FA7\u7684\u7EC4\u7EC7\u8FB9\u7F18\u5411\u5916\u62C9\u5F00\u3002\u4E24\u624B\u53EF\u540C\u65F6\u7275\u5F00\uFF0C\u4E5F\u53EF\u4EE5\u5148\u540E\u64CD\u4F5C\u3002"],stabilize:["\u653E\u7A33\u652F\u67B6\uFF0C\u6E38\u79BB\u6865\u6BB5","\u5C06\u5DE6\u4FA7\u7A33\u5B9A\u81C2\u5411\u53F3\u4E0B\u653E\u7A33\u3002\u5939\u4F4F\u6865\u6BB5\u7CFB\u5E26\u5411\u5DE6\u4E0B\u7275\u5F15\uFF0C\u89C2\u5BDF\u5C40\u90E8\u89D2\u5EA6\u3002"],open:["\u6CBF\u9776\u7BA1\u6253\u5F00\u5207\u53E3","\u53F3\u624B\u5939\u4F4F\u8840\u7BA1\u4E0B\u7AEF\u7684\u6697\u7EBF\uFF0C\u6CBF\u957F\u8F74\u5411\u53F3\u4E0A\u62D6\u5F00\u3002\u5DE6\u94B3\u53EF\u7275\u5F15\u652F\u6491\uFF0C\u504F\u79BB\u7BA1\u58C1\u4F1A\u51FA\u8840\u3002"],seat:["\u5C06\u6865\u6BB5\u79FB\u81F3\u5F00\u53E3","\u5939\u4F4F\u6865\u7AEF\u5411\u4E0B\u62D6\u5230\u5F00\u53E3\u4E2D\u592E\uFF0C\u6CE8\u610F\u4E24\u4FA7\u9519\u4F4D\u3002"],survey:["\u5206\u522B\u7275\u8D77\u524D\u540E\u53F6","\u7528\u63A2\u9488\u5939\u4F4F\u524D\u540E\u53F6\u6E38\u79BB\u7F18\uFF0C\u5206\u522B\u5411\u4E0A\u548C\u5411\u4E0B\u7275\u8D77\uFF0C\u89C2\u5BDF\u5C40\u90E8\u9686\u8D77\u3002"],anchor:["\u7275\u51FA\u9884\u7F6E\u7EBF\u73AF","\u5C06\u8171\u7D22\u7EBF\u73AF\u4ECE\u5DE6\u4E0B\u65B9\u7684\u56FA\u5B9A\u7AEF\u62C9\u5411\u540E\u53F6\u4E2D\u592E\u3002"],adjust:["\u8C03\u8282\u4E24\u6839\u7EBF\u5C3E","\u5206\u522B\u5939\u4F4F\u4E24\u6839\u7EBF\u5C3E\u5411\u5916\u62C9\u5F00\uFF0C\u4FDD\u6301\u4E24\u4FA7\u8BFB\u6570\u63A5\u8FD1\uFF0C\u7EA6\u5728\u6761\u5E26\u4E2D\u90E8\u677E\u5F00\u3002"],flow:["\u4F9D\u6B21\u677E\u5F00\u4E24\u6761\u963B\u65AD\u5E26","\u5148\u5C06\u9776\u7BA1\u4FA7\u7684\u84DD\u5E26\u5411\u5DE6\u4E0B\u62C9\uFF0C\u518D\u5411\u53F3\u4E0A\u677E\u5F00\u6865\u6BB5\u4FA7\u3002\u89C2\u5BDF\u543B\u5408\u53E3\u6E17\u6F0F\u3002"],saline:["\u5411\u74E3\u53E3\u6CE8\u6C34","\u53F3\u624B\u5C06\u6CE8\u6C34\u7BA1\u79FB\u5230\u74E3\u53E3\uFF0C\u6301\u7EED\u6309\u4F4F\u81F3\u6DB2\u9762\u5347\u8D77\u3002\u677E\u5F00\u540E\u89C2\u5BDF\u6B8B\u4F59\u95F4\u9699\u3002"],clear:["\u6E05\u9664\u6B8B\u4F59\u79EF\u6DB2","\u5DE6\u4FA7\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\u6301\u7EED\u6309\u4F4F\uFF0C\u6DB2\u9762\u56DE\u843D\u540E\u677E\u5F00\u3002\u4ECD\u6709\u6E17\u6F0F\u53EF\u8FD4\u56DE\u8865\u7F1D\u3002"],close:["\u677E\u5F00\u4E24\u4FA7\u7275\u5F00\u7F18","\u5939\u4F4F\u4E24\u4FA7\u7275\u5F00\u7F18\uFF0C\u5206\u522B\u5F80\u4E2D\u95F4\u9001\u56DE\uFF0C\u677E\u5F00\u540E\u8F6C\u5165\u80F8\u9AA8\u56FA\u5B9A\u3002"]};function c1(n,e){if(Sr[n.phase])return Sr[n.phase];if(n.secondary&&n.phase==="survey")return["\u53CC\u53F6\u6D3B\u52A8\u5EA6","\u5206\u522B\u5411\u5916\u7275\u52A8\u524D\u540E\u53F6\uFF0C\u89C2\u5BDF\u540E\u53F6\u53D7\u9650\u3001\u6E38\u79BB\u7F18\u95F4\u9699\u548C\u74E3\u4E0B\u8171\u7D22\u3002"];if(n.swapped&&["open","saline"].includes(n.phase)&&!Dn(n)){let[r,a]=km[n.phase];return[r,a.replace(/[左右](?=手|钳)/g,o=>o==="\u5DE6"?"\u53F3":"\u5DE6")]}if(n.device){let r=n.handles.find(a=>!ai(a));return[r?r.label+" \xB7 "+({hold:"\u6301\u7EED\u6309\u4F4F",cut:"\u6CBF\u7EC4\u7EC7\u79FB\u52A8",circle:"\u7ED5\u884C\u4E00\u5708",seat:"\u5BF9\u4F4D",dial:"\u8C03\u8282\u6D41\u91CF"}[r.kind]||"\u5939\u6301\u62D6\u52A8"):Ws[n.phase][0],n.swapped?qh(n).replace(/[左右](?=手|钳|剪)/g,a=>a==="\u5DE6"?"\u53F3":"\u5DE6"):qh(n)]}if(n.drainMode)return["\u5438\u5F15\u4E0E\u538B\u8FEB","\u5DE6\u624B\u6309\u4F4F\u79EF\u6DB2\uFF0C\u53F3\u624B\u53EF\u5939\u4F4F\u51FA\u8840\u5904\u3002V \u6362\u56DE\u6301\u9488\u94B3\u3002"];if(n.testing&&Dn(n))return n.test<1.3?["\u8D1F\u8377\u89C2\u5BDF","\u7B49\u5F85\u8BD5\u9A8C\u8D1F\u8377\u7A33\u5B9A\uFF0C\u89C2\u5BDF\u5C40\u90E8\u6E17\u6F0F\u548C\u5BF9\u5408\u3002"]:n.sealed?["\u590D\u67E5\u901A\u8FC7","\u6309 T \u6E05\u573A\uFF0C\u6216\u8FD4\u56DE\u4FEE\u590D\u533A\u8C03\u6574\u3002\u7ED3\u679C\u53EA\u53CD\u6620\u6A21\u62DF\u72B6\u6001\u3002"]:["\u4ECD\u6709\u8584\u5F31\u533A","\u6309\u53F3\u4E0B\u65B9\u8FD4\u4FEE\u952E\uFF0C\u539F\u6709\u9488\u811A\u4F1A\u4FDD\u7559\u3002\u590D\u67E5\u65F6\u53EF\u89C2\u5BDF\u6B8B\u4F59\u4FE1\u53F7\u3002"];if(!n.inSeam)return km[n.phase]||[Ar[n.phase],"\u89C2\u5BDF\u5F53\u524D\u672F\u91CE"];let t=Eo(n.driver),i=Eo(n.support),s=n.working;if(n.skinSeam&&n.stage===0&&n.ties.length&&!n.mayContinue)return["\u68C0\u67E5\u5207\u7F18","\u7EE7\u7EED\u8865\u7F1D\u76AE\u80A4\u7A7A\u9699\uFF0C\u5F85\u8D34\u5408\u5145\u5206\u540E\u6309 T \u590D\u6838\u3002"];if(n.phase==="closure"&&n.stage===0&&n.ties.length&&!n.mayContinue)return["\u7EE7\u7EED\u8865\u7F1D","\u5207\u53E3\u4ECD\u6709\u8584\u5F31\u533A\u57DF\u3002\u6CBF\u95F4\u9699\u8865\u7F1D\uFF0C\u6216\u7528 V \u5207\u6362\u5668\u68B0\u538B\u8FEB\u548C\u5438\u5F15\u3002"];if(n.stage===0)return[t+"\u94B3"+(n.pending.length?"\u7EED\u9488":"\u9009\u70B9\u8FDB\u9488"),(n.ties.length&&!n.pending.length?"\u53EF\u7EE7\u7EED\u8865\u7F1D\uFF0C\u6309 T \u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5\u3002":"")+"\u6309\u4F4F"+t+"\u94B3\uFF0C\u4EFB\u9009\u4E00\u4FA7\u8FB9\u7F18\u8DE8\u5411\u53E6\u4E00\u4FA7\u3002"+(e?"\u7A7F\u51FA\u540E\u5148\u4E0D\u8981\u677E\u5F00\u3002":"\u677E\u5F00\u7531\u53E6\u4E00\u94B3\u63A5\u9488\u3002")];if(n.stage===1)return s.b?n.hand[n.support]?.kind==="receive"?["\u4E24\u94B3\u5171\u540C\u6301\u9488","\u4FDD\u6301"+i+"\u94B3\u5939\u6301\uFF0C\u677E\u5F00"+t+"\u94B3\u3002"]:[i+"\u94B3\u63A5\u9488",e?"\u4FDD\u6301"+t+"\u94B3\u5939\u6301\uFF0C"+i+"\u94B3\u5728\u51FA\u9488\u5904\u5939\u4F4F\u540C\u4E00\u6839\u9488\uFF0C\u518D\u677E\u5F00"+t+"\u94B3\u3002F \u53EF\u627E\u56DE\u9732\u51FA\u7684\u9488\u7AEF\u3002":"\u677E\u5F00"+t+"\u94B3\uFF0C\u8F85\u52A9\u94B3\u4F1A\u63A5\u9488\u3002"]:["\u5F27\u9488\u7A7F\u884C","\u4FDD\u6301\u5939\u6301\uFF0C\u8D8A\u8FC7\u5BF9\u4FA7\u7EC4\u7EC7\u8FB9\u7F18\uFF0C\u7B49\u5F85\u9488\u5C16\u9732\u51FA\u3002"];if(n.stage===2&&n.hand[n.support]?.kind==="relay")return["\u4E24\u94B3\u5171\u6301 \xB7 \u6362\u624B\u62BD\u7EBF","\u677E\u5F00"+t+"\u94B3\uFF0C\u7528"+i+"\u94B3\u7EE7\u7EED\u5F15\u7EBF\uFF0C\u5DF2\u62BD\u51FA\u7684\u7EBF\u957F\u4F1A\u4FDD\u7559\u3002"];if(n.stage===2&&e)return[t+"\u94B3\u5411\u5916\u62BD\u7EBF","\u53EF\u76F4\u63A5\u62C9\u51FA\u3002\u4E5F\u53EF\u6309 F\uFF0C\u5C06"+i+"\u94B3\u79FB\u81F3\u9488\u7AEF\u5939\u4F4F\uFF0C\u518D\u677E\u5F00"+t+"\u94B3\uFF0C\u6362\u624B\u7EE7\u7EED\u3002"];if(n.stage===2)return[t+"\u94B3\u5411\u5916\u62BD\u7EBF","\u7528"+t+"\u94B3\u5939\u6301\u9488\u7AEF\u5411\u5916\u62C9\uFF0C\u62BD\u51FA\u957F\u7EBF\u540E\u677E\u624B\u3002\u53EF\u6309 N \u8FDE\u7EED\u7F1D\u4E0B\u4E00\u9488\u3002"];if(n.stage===3){let r=s.throws[0],a=r?(r.sign>0?"\u987A\u65F6\u9488":"\u9006\u65F6\u9488")+"\u4E00\u5708":"\u4E24\u5708";return[r?"\u53CD\u5411\u9501\u7ED3 \xB7 "+a:"\u8FDE\u7EED\u7F1D\u5408\u6216\u7ED5\u4E24\u5708",(r?"":"N \u7EED\u9488\u3002")+(e?"\u5148\u7528"+i+"\u94B3\u5939\u4F4F\u77ED\u5C3E\uFF0C":"\u77ED\u5C3E\u81EA\u52A8\u5939\u6301\uFF0C")+"\u7528"+t+"\u94B3\u5E26\u957F\u7EBF\u7ED5"+i+"\u94B3"+a+"\u3002"]}return["\u53CC\u7AEF\u5BF9\u62C9 \xB7 "+Rt(n.force),(e?"\u4E24\u624B\u540C\u65F6\u5411\u4E24\u4FA7\u62C9\u5F00":"\u6301\u7EBF\u94B3\u5411\u5916\u62C9\u5F00")+"\uFF0C\u5F20\u529B\u8FDB\u5165\u7EFF\u8272\u533A\u57DF\u540E\u677E\u624B\u3002\u8FC7\u5EA6\u7275\u62C9\u4F1A\u635F\u4F24\u7EC4\u7EC7\u3002"]}function Pm(n,e){let[t,i]=c1(n,e.demo||!n.assisted),s=n.working,r=n.state,a=n.route.indexOf(n.phase);Ut("#phaseId",n.caption+"  /  "+String(a+1).padStart(2,"0")+"  /  "+n.route.length),Ut("#phaseName",n.topic.phases[a]),V("#segments").dataset.key!==n.phase&&(V("#segments").dataset.key=n.phase,V("#segments").innerHTML=n.route.map((d,m)=>'<span title="'+n.topic.phases[m]+'" class="'+(m<=a?"filled":"")+'"></span>').join("")),Ut("#title",t),Ut("#hint",i),Ut("#taskMeta span",(e.demo?"\u53CC\u624B\u6F14\u793A":"\u81EA\u7531\u64CD\u4F5C")+" \xB7 "+(n.inSeam?Eo(n.driver)+"\u624B\u4E3B\u63A7":Rt(n.measure))),Ut("#inputHint",e.mode==="keyboard"?"\u7A7A\u683C / Enter \u5939\u6301 \xB7 F \u627E\u56DE\u5668\u68B0":e.mode==="camera"?"\u634F\u5408\u5939\u6301 \xB7 K \u6821\u51C6":e.mode==="hybrid"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 \u9F20\u6807 \xB7 F \u5B9A\u4F4D":"\u6309\u4F4F\u62D6\u52A8 \xB7 1 / 2 \u6362\u624B \xB7 F \u5B9A\u4F4D");let o=V("#exchange");o.hidden=!(n.inSeam&&!n.working&&!n.drainMode||(n.device||["open","saline"].includes(n.phase))&&n.instructions[0]!==n.instructions[1]),o.disabled=n.hand.some(Boolean),Ut("#score",n.all.length+n.pending.length+" \u9488"),Ut("#signalLabel",n.testing?"\u6B8B\u4F59\u4FE1\u53F7":n.inSeam?"\u5C40\u90E8\u8D34\u5408":"\u64CD\u4F5C\u8FDB\u5EA6"),Ut("#result",Rt(n.testing?n.residual:n.measure));let l="\u63A5\u9488 "+n.handoffs+" \u6B21\u3000\xB7\u3000\u7EBF\u7ED3 "+n.knots+" \u7EC4";n.phase==="adjust"?l="\u5DE6\u5C3E "+Rt(r.cordL)+"\u3000\xB7\u3000\u53F3\u5C3E "+Rt(r.cordR):n.phase==="flow"?l="\u9776\u7BA1 "+Rt(r.distal)+"\u3000\xB7\u3000\u6865\u6BB5 "+Rt(r.proximal):n.phase==="saline"?l="\u74E3\u53F6 "+Rt(n.sites[0].m.seal)+"\u3000\xB7\u3000\u6210\u5F62\u5E26 "+Rt(n.sites[1].m.seal):n.stage===3||n.stage===4?l="\u7ED5\u7EBF "+(Math.abs(s.angle)/Qe).toFixed(1)+" / "+(s.throws.length?1:2)+" \u5708\u3000\xB7\u3000"+(s.throws.length?"\u9501\u7ED3":"\u9996\u7ED3"):n.stage===2?l=Eo(n.driver)+"\u94B3\u63A5\u9488\u3000\xB7\u3000\u62BD\u7EBF "+Rt(s.take):n.pending.length&&(l="\u8FDE\u7EED\u7EBF "+n.pending.length+" \u9488\u3000\xB7\u3000\u5F85\u9501\u7ED3");let c=n.pump;if(n.device){let d=n.handles;l="\u5DF2\u5B8C\u6210 "+d.filter(ai).length+" / "+d.length+"\u3000\xB7\u3000\u635F\u4F24 "+n.risks+" \u6B21",["pump","wean"].includes(n.phase)&&(l="\u5F15\u6D41 "+Rt(c.drain)+" \xB7 \u56DE\u8F93 "+Rt(c.return)),(n.phase==="air"||n.phase==="recover")&&(l="\u6B8B\u4F59\u6C14\u6CE1 "+Rt(c.air)+" \xB7 \u8282\u5F8B "+Rt(c.rhythm))}if(n.inSeam&&(n.stage===2||n.pending.length)&&n.stage<3&&(l=(s?"\u62BD\u7EBF "+Rt(s.take):"\u8FDE\u7EED\u7EBF "+n.pending.length+" \u9488")+" \xB7 \u6469\u64E6\u635F\u8017 "+Rt(n.friction)),n.phase==="saline"&&n.secondary&&(l="\u5168\u73AF\u8D34\u5408 "+Rt(n.sites[1].m.seal)+" \xB7 \u53D7\u9650 "+Rt(n.sites[0].m.restriction)),["tether","align","standby","position","releaseHeart"].includes(n.phase)){let[d,m]=n.handles;l="\u5DE6 "+Rt(d.value)+" \xB7 \u53F3 "+Rt(m.value)+(n.phase==="position"?" \xB7 \u5145\u76C8 "+Rt(n.preload):"")}n.phase==="review"&&n.stress.loaded!=null&&(l=(n.cor?"\u8FDC\u7AEF\u5747\u6D41 ":"\u53CD\u6D41\u5747\u503C ")+n.stress.baseline.toFixed(2)+" \u2192 "+n.stress.loaded.toFixed(2)),n.phase==="loadTest"&&(l="\u8D1F\u8377 "+Rt(r.load)+" \xB7 "+Math.min(2,Math.floor(n.stress.beats))+" / 2 \u5468\u671F"),Ut("#opDetail",l);let f=["outflow","refill"].includes(n.phase);V("#lvotView").hidden=!f,f?(Am(n,V("#lvotView")),Ut("#opDetail","\u5DE6 "+Rt(n.lvot.deficit)+" \xB7 \u53F3 "+Rt(n.lvot.drive)+" \xB7 "+Math.min(2,Math.floor(n.lvot.beats))+"/2 \u5468\u671F")):n.sam&&n.phase==="review"&&Ut("#opDetail","\u524D\u79FB\u5CF0\u503C "+n.lvot.peak.toFixed(2)+" \u2192 "+n.lvot.restored.toFixed(2)),n.impaired&&Tm(n,V("#lvView")),sm(n,V("#flowHistory"),V("#flowCaption")),Ut("#circuitMode",c.alarm?"\u5FAA\u73AF\u652F\u6301\u504F\u4F4E":c.cross>.85?n.stopped?"\u963B\u65AD \xB7 \u505C\u640F\u4FDD\u62A4":"\u4E3B\u52A8\u8109\u963B\u65AD":c.flow>.02?"\u4F53\u5916\u5FAA\u73AF":n.offpump?"\u4E0D\u505C\u640F \xB7 \u81EA\u4E3B\u5FAA\u73AF":"\u81EA\u4E3B\u5FAA\u73AF"),Ut("#circuitStatus","\u6CF5 "+Rt(c.flow)+"  /  \u5FC3 "+Rt(c.output)),Ut("#reservoir",n.offpump?"\u5145\u76C8 "+Rt(n.preload):"\u50A8\u8840 "+Rt(c.level)),V("#perfusion").classList.toggle("low",c.delivery<.56||c.level<.15||c.level>.9),V("#perfusion").style.setProperty("--pump",Rt(c.flow)),V("#perfusion").style.setProperty("--native",Rt(c.output)),V("#perfusion").style.setProperty("--level",Rt(n.offpump?n.preload:c.level)),V("#continueLine").hidden=!n.inSeam,V("#continueLine").disabled=n.stage!==3||s.throws.length>0||Math.abs(s.angle)>.45,V("#remove").hidden=!n.inSeam,V("#remove").disabled=!s&&!n.pending.length&&!n.ties.length,Ut("#remove",s?"\u9000\u9488":n.pending.length?"\u64A4\u56DE\u672B\u9488":"\u62C6\u4E00\u7EC4\u7EBF"),V("#inspect").hidden=!(n.inSeam||n.testing),V("#inspect").disabled=!n.mayContinue,Ut("#inspect",{dermis:"\u5207\u53E3\u590D\u6838",closure:"\u5168\u5FC3\u590D\u67E5",leaf:"\u8C03\u8282\u8171\u7D22",seam:"\u5206\u6BB5\u8BD5\u6D41",band:"\u6CE8\u6C34\u590D\u67E5"}[n.phase]&&!n.returnToTest?Ar[n.route[a+1]]+" \xB7 T":n.testing?"\u6E05\u573A \xB7 T":"\u518D\u6B21\u590D\u67E5 \xB7 T"),V("#suck").hidden=!n.inSeam,Ut("#suck",n.drainMode?"\u6362\u56DE\u6301\u9488\u94B3":"\u5438\u5F15 \xB7 V");let h=n.testing||n.phase==="clear";V("#rework").hidden=!h&&n.phase!=="dry",Ut("#rework",n.phase==="dry"?"\u8FD4\u4FEE\u5207\u53E3":n.cor?"\u8FD4\u4FEE\u543B\u5408\u53E3":n.secondary?"\u8C03\u6574\u7275\u5F15":"\u8FD4\u4FEE\u74E3\u53F6"),n.secondary&&(Ut("#reband","\u8FD4\u4FEE\u5168\u73AF"),Ut("#readjust","\u8C03\u6574\u73AF\u67B6")),V("#reband").hidden=V("#readjust").hidden=n.cor||!h,V("#tensile").hidden=V("#forceBox").hidden=!n.inSeam;let u=V("#workshop");u.dataset.phase!==n.phase&&(u.dataset.phase=n.phase),Ut("#phys",n.cor?r.foot>.78?"\u5C40\u90E8\u7A33\u5B9A":"\u5FC3\u8868\u640F\u52A8":n.stopped?n.closing?"\u5FC3\u623F\u5207\u7F18":"\u74E3\u53F6\u4FEE\u590D":"\u5FC3\u8868\u640F\u52A8"),n.stopped&&Ut("#phys","\u505C\u640F\u4FDD\u62A4"),n.phase==="tether"&&Ut("#phys","\u74E3\u53F6\u53D7\u9650"),n.phase==="review"&&Ut("#phys",n.cor?"\u6865\u8840\u7BA1\u8BD5\u6D41":"\u5BF9\u5408\u590D\u67E5"),n.chest&&Ut("#phys",n.skinSeam?"\u76AE\u80A4\u7F1D\u5408":"\u80F8\u58C1"),n.closing&&Ut("#phys","\u5FC3\u623F\u5207\u7F18"),n.phase==="adjust"&&Ut("#phys","\u4E24\u4FA7\u7EBF\u5C3E"),e.mode==="camera"&&Ut("#camTip",t+" \xB7 \u5F20\u624B\u677E\u5F00\uFF0C\u634F\u5408\u5939\u6301")}function Im(n,e,t){if(!(e.demo||!e.labels)){if(n.inSeam){n.stage===1&&n.working.b&&n.hand[n.support]?.kind!=="receive"&&t(Eo(n.support)+"\u94B3\u63A5\u9488",n.catchPoint,n.support?83:-83,-53,"#ffd796"),n.stage===0&&!n.hand.some(Boolean)&&t({seam:"\u543B\u5408\u53E3",leaf:"\u540E\u53F6 P2",band:n.secondary?"\u5168\u73AF\u7F1D\u5408\u7F18":"\u6210\u5F62\u5E26",dermis:"\u76AE\u80A4\u5207\u7F18",closure:"\u5FC3\u623F\u5207\u7F18"}[n.phase],n.m.point({u:.25,l:0,z:0}),-78,-55);return}if(n.testing&&Dn(n)&&!n.sealed){let i=n.sites.slice(n.secondary?1:0,2).sort((s,r)=>s.m.seal-r.m.seal)[0].m;t("\u8584\u5F31\u533A",i.point(i.weakest()),68,-41,"#ffd796");return}for(let i of n.handles){if(n.hand.some(a=>a?.grip?.id===i.id))continue;let s=i.point[0]<0?-71:71,r=Oh.includes(n.phase)?i.value>.39&&i.value<.9:n.device?ai(i):n.phase==="close"?i.value<.15:i.value>.8;t(i.label,i.point,s,i.point[1]>.77?44:-44,r?"#8db5aa":"#9cffdf")}}}function Nm(n,e,t){document.body.classList.add("operation"),V("#segments").hidden=!1,V("#perfusion").hidden=!1,V("#review").hidden=!1,V("#review").textContent="\u4E2D\u6B62\u590D\u76D8",V("#opDetail").hidden=!1,V("#lvView").hidden=V("#lvLabel").hidden=!t.impaired,V("#guide span").textContent="\u8FB9\u7EBF",V("#freeHelp").innerHTML='<h3>\u5168\u7A0B\u81EA\u7531\u64CD\u4F5C</h3><div class="intro">\u6B63\u4E2D\u5F00\u80F8\u81F3\u5206\u5C42\u5173\u80F8\u3002\u75C5\u4F8B\u5E93\u53EF\u9009\u505C\u640F\u642D\u6865\u3001\u4E0D\u505C\u640F\u642D\u6865\u3001\u539F\u53D1 P2 \u6216\u5FC3\u5BA4\u91CD\u6784\u7EE7\u53D1\u53CD\u6D41\u3002\u8D1F\u8377\u548C\u74E3\u4E0B\u7275\u5F15\u4EC5\u4F9B\u6A21\u578B\u5BF9\u7167\u3002\u70B9\u51FB\u5DE6\u4E0A\u89D2\u9636\u6BB5\u7F16\u53F7\u53EF\u4ECE\u6F14\u793A\u72B6\u6001\u91CD\u5F00\u4EFB\u610F\u4E00\u6BB5\u3002\u8F6C\u6D41\u63A8\u67C4\u5411\u4E0A\u589E\u52A0\u652F\u6301\u3001\u5411\u4E0B\u51CF\u91CF\u3002\u8377\u5305\u548C\u94A2\u4E1D\u5939\u4F4F\u7EBF\u5C3E\u7ED5\u4E2D\u70B9\u4E00\u5708\uFF0C\u5141\u8BB8\u53CD\u5411\u56DE\u677E\u3002Y \u4EA4\u6362\u5DE6\u53F3\u5668\u68B0\u6216\u66F4\u6362\u8D77\u9488\u624B\u3002\u80F8\u58C1\u53EF\u7528\u7A7A\u95F2\u6293\u94B3\u5728\u7EC4\u7EC7\u4E0A\u4EFB\u610F\u7275\u62C9\u3002\u5404\u73AF\u8282\u4E3A\u6559\u5B66\u7B80\u5316\uFF0C\u672A\u7ECF\u4E34\u5E8A\u9A8C\u8BC1\u3002\u5168\u7A0B\u64CD\u4F5C\u4E2D\uFF0C\u524D\u4E00\u9636\u6BB5\u7684\u9488\u811A\u3001\u7EC4\u7EC7\u53D7\u529B\u548C\u635F\u4F24\u4F1A\u4FDD\u7559\u3002\u5939\u4F4F\u6807\u6CE8\u7684\u7ED3\u6784\uFF0C\u6CBF\u7EC4\u7EC7\u65B9\u5411\u62D6\u52A8\u540E\u677E\u5F00\u3002F \u53EF\u5B9A\u4F4D\u975E\u7F1D\u5408\u5668\u68B0\u6216\u627E\u56DE\u9488\u7AEF\uFF0C\u843D\u9488\u70B9\u81EA\u884C\u51B3\u5B9A\u3002B \u9690\u85CF\u6807\u6CE8\uFF0CG \u9690\u85CF\u8FB9\u7EBF\u3002</div><div class="intro">\u53CC\u624B\u6A21\u5F0F\u4E0B\uFF0C\u4E00\u94B3\u7A7F\u8FC7\u7EC4\u7EC7\u5E76\u4FDD\u6301\u5939\u6301\uFF0C\u53E6\u4E00\u94B3\u5939\u4F4F\u9732\u51FA\u7684\u5F27\u9488\u3002\u539F\u94B3\u677E\u5F00\uFF0C\u7531\u63A5\u9488\u94B3\u5411\u5916\u62C9\u7EBF\u540E\u677E\u5F00\u3002\u5F15\u7EBF\u9014\u4E2D\u53EF\u518D\u6B21\u53CC\u94B3\u5171\u6301\u6362\u624B\uFF0CF \u627E\u5230\u9488\u7AEF\u3002\u9F20\u6807\u6A21\u5F0F\u81EA\u52A8\u63A5\u9488\u3001\u6362\u624B\u548C\u4EE3\u6301\u77ED\u5C3E\u3002N \u4FDD\u7559\u957F\u7EBF\u7EE7\u7EED\u4E0B\u4E00\u9488\u3002\u7ED3\u675F\u4E00\u7EC4\u65F6\uFF0C\u77ED\u5C3E\u94B3\u5939\u4F4F\u4E0D\u653E\uFF0C\u957F\u7EBF\u94B3\u7ED5\u4E24\u5708\uFF0C\u5BF9\u62C9\u81F3\u7EFF\u8272\u677E\u5F00\u3002\u518D\u53CD\u5411\u7ED5\u4E00\u5708\u3001\u5BF9\u62C9\u6536\u7D27\u3002Backspace \u9000\u9488\u6216\u62C6\u7EBF\u3002T \u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5\uFF0CV \u5207\u6362\u5438\u5F15\u3002\u6570\u503C\u5747\u4E3A\u6A21\u62DF\u53CD\u9988\u3002</div>',V("#manual p:nth-of-type(2)").textContent="\u53CC\u624B\u952E\u76D8\u53EF\u4EE5\u5728\u4E3B\u94B3\u4FDD\u6301\u5939\u6301\u65F6\u6309 F\uFF0C\u8BA9\u7A7A\u95F2\u94B3\u79FB\u5230\u9732\u51FA\u7684\u9488\u7AEF\u3002\u6309\u4F4F\u7A7A\u95F2\u94B3\u7684\u5939\u6301\u952E\uFF0C\u518D\u653E\u5F00\u539F\u94B3\u3002",V("#manual p:nth-of-type(5)").textContent="\u4E24\u624B\u634F\u5408\u3001\u677E\u5F00\u53EF\u4EE5\u5148\u540E\u8FDB\u884C\uFF0C\u63A8\u8350\u5F00\u542F\u9501\u5B9A\u5DE6\u53F3\u624B\u3002\u5355\u624B\u6A21\u5F0F\u53EF\u8F85\u52A9\u63A5\u9488\u3002",V("#manual p:nth-of-type(7)").textContent="\u89C2\u770B\u6F14\u793A\u65F6\u53EF\u968F\u65F6\u63A5\u7BA1\u3002\u4E2D\u6B62\u590D\u76D8\u4F1A\u63D0\u524D\u7ED3\u675F\u672C\u6B21\u7EC3\u4E60\u3002",An("#manual h3").slice(-1)[0].hidden=!0,An("#manual > p").slice(-2).forEach(s=>s.hidden=!0);let i=(s,r)=>V(s).onclick=()=>{n(),r(),e()};i("#exchange",()=>t.swapHands()),i("#continueLine",()=>t.more()),i("#inspect",()=>t.proceed()),i("#rework",()=>t.revise("leaf")),i("#reband",()=>t.revise("band")),i("#readjust",()=>t.revise("adjust")),i("#suck",()=>{t.drainMode=!t.drainMode}),i("#remove",()=>t.undo())}function Om(n,e,t){let{spec:i,m:s}=n;if(!n.automation){let T=i.revision?[.49,.927]:Array.from({length:i.count},(_,A)=>(A+.5)/i.count);n.automation={plan:T,t:0,phase:0,from:t.map(_=>_.goal.slice()),retries:0}}let r=n.automation,a=(T,_,A=0,P=0)=>{let w=t[T];w.goal=_,w.wrist=A,w.depth=P,n.motion(T,_,A,P)},o=T=>{let _=t[T];_.closed=!0,n.down(T,_.goal,_.name,_.wrist,_.depth)},l=T=>{n.release(T),t[T].closed=!1},c=(T=r.phase+1)=>{r.t=0,r.phase=T,r.from=t.map(_=>_.goal.slice())},f=r.plan[n.demoIndex],h=i.both&&f>=.5?1:0;if(f==null){!n.test&&n.stage!==5&&n.examine(!0);for(let T=0;T<2;T++)a(T,Fe(r.from[T],n.topic.rest[T],ct(n.test/.85)));n.test>4.8&&(n.final=!0);return}let u=i.both?f*2-h:f,d=at(u-.011,0,h),m=at(u+.011,1,h),x=s.point(d),g=s.point(m),p=s.point(at(s.norm(u+(s.loop?.047:.118)),0,h)),v=Re(p,-.103,.066,.11),b=[1.2,1.38,.48,1.32,1.18,2.5,1.34,.74,1.47];r.t+=e;let y=z(r.t/b[r.phase]),S=ct(y),M=()=>{r.retries++,n.clearStitch();for(let T of t)T.closed=!1;r.retries>2&&(n.event("\u6F14\u793A\u672A\u80FD\u7A33\u5B9A\u5939\u6301\uFF0C\u8BF7\u624B\u52A8\u7EE7\u7EED",!0),n.final=!0),c(0)};if(r.phase===0){if(a(0,Fe(r.from[0],p,ct(y*1.4)),-.39*S),a(1,Re(Fe(r.from[1],x,S),0,0,.28*Math.sin(y*Math.PI)),.36*S),y>.76&&!t[0].closed&&o(0),y===1){if(o(1),n.stage!==1)return M();c()}}else if(r.phase===1){a(0,v,-.39+.21*S);let T=Fe(x,g,S);if(a(1,Re(T,0,0,-.138*Math.sin(Math.PI*S)),.36+1.08*S),y===1){if(l(1),n.stage!==2)return M();c()}}else if(r.phase===2)a(1,Fe(r.from[1],n.strandEnd,S),1.44*(1-S)),y===1&&(o(1),c());else if(r.phase===3){if(a(1,Re(g,.85*S,.19*S,.32*S),-.42*S),a(0,Fe(v,p,S),.63*S),y===1){if(l(1),l(0),n.stage!==3)return M();c()}}else if(r.phase===4){let T=n.leftTail;a(0,Fe(r.from[0],T,ct(y*2)),.21*S),y>=.51&&!t[0].closed&&(o(0),o(1)),t[0].closed&&a(1,Fe(r.from[1],Re(T,.41,0,.04),ct((y-.51)/.49))),y===1&&(r.winding=(n.demoIndex%2?-1:1)*Qe-n.working.angle,c())}else if(r.phase===5){let T=n.leftTail,_=r.winding*S;if(a(0,T,-.22*Math.cos(_)),a(1,Re(T,.41*Math.cos(_),.355*Math.sin(_),.074+.078*Math.sin(_)),.72*Math.sin(_)),y===1){if(n.stage!==4)return M();c()}}else if(r.phase===6){let T=n.leftTail;if(a(0,Re(T,-.338*S,-.09*S,.068*S),-.22-.43*S),a(1,Re(T,.41+.389*S,.073*S,.105*S),.47*S),y===1){let _=n.ties.length;if(l(1),l(0),n.ties.length!==_+1)return M();n.demoIndex++,r.retries=0,n.demoIndex===r.plan.length&&n.pool>.12?(n.demoIndex--,t[0].name="suction",c(8)):c()}}else r.phase===7?(a(0,Re(r.from[0],-.16*S,.07*S,.28*S)),a(1,Re(r.from[1],.15*S,.14*S,.17*S)),y===1&&c(0)):r.phase===8&&(a(0,Fe(r.from[0],n.poolPoint,ct(y*2.8))),y>.32&&!t[0].closed&&o(0),y===1&&(l(0),t[0].name="grasp",n.demoIndex++,c()))}var{sin:Ht,cos:xn,exp:qs,PI:Co}=Math,zn=[.68,2.18,3.9,5.36],Vn=(n,e=1)=>[.17+e*(.98*xn(n)-.16*Ht(n)),.03+e*(.79*Ht(n)+.107*xn(n)),.45+.042*Ht(3*n)],Bm=n=>ct((n-.53)/.47);function jl(n,e){return n.stitchIndex>e?.8:n.stitchIndex<e?0:n.loads.force}function Su(n){let e=n.progress("unroll"),t=1-e,i=It(n.steps.find(m=>m.kind==="unroll").path,e),s=zn.map((m,x)=>jl(n,x)),r=Math.hypot(...n.shift),a=.11*n.recoil+.019*n.drift+.14*(n.mainStep.kind==="pressure"?n.progress("pressure"):0),o=n.residual("gap"),l=n.incident?.site.angle??0,c=n.sewing?zn[n.stitchIndex]:0,{contact:f,force:h,shear:u}=n.loads,d=n.sewing&&n.stitchStage===0;return(m,x)=>{let g=.029*Ht(3*m+.53)+.016*Ht(5*m-1.4)+.007*xn(12*m),p=Vn(m,x*(1.22+g*x*x)),v=p[0]-.17,b=p[1]-.03,y=0,S=0,M=0;for(let I=0;I<4;I++){if(!s[I])continue;let F=m-zn[I],D=s[I]*qs(32*(xn(F)-1)-11*(x-.94)**2)*x;y+=D,S+=D*.027*xn(35*F-4*x),M+=D*.062}let T=m-c,_=n.sewing?qs(48*(xn(T)-1)-35*(x-.864)**2)*x:0,A=_*(.071*h-.032*f),P=_*((d?.169:.071)*h-.082*f+.048*h*xn(49*T-8*x)+.086*f*Ht(21*T)),w=qs(-((v+.77)**2+b*b)*3.45)*z(1-y),C=t*(.19*xn(v*11+1.6*b)+.08*Ht(7*v))+e*(.018*Ht(5*m+2*x)+.009*xn(19*m+5*x+Ht(8*m)))*x*x,R=.037*_*(h+f)*xn(42*T+7*x+Ht(9*T));return[i[0]+v*(.19+.81*e+M+A)+n.shift[0]*w-u*_*b,i[1]+b*(.63+.37*e+M+A)+n.shift[1]*w+u*_*v,i[2]+.08+o*.26*x**4*qs(36*(xn(m-l)-1))+C+R+P+(n.sewing?n.sheet.sample(m,x):0)+.027*Ht(4*v+9*b)+a*(1-x*x)-.135*x*x-.069*y+S+.043*Ht(9*m)*x**4*(1-y)+(n.shift[2]+r*(.17+.11*Ht(25*b+7*v)))*w]}}function Xs(n,e,t){let i=Vn(n,e),s=zn.reduce((f,h,u)=>f+jl(t,u)*qs(26*(xn(n-h)-1)),0),r=qs(-9*(e-1.18)**2),a=t.sewing?qs(50*(xn(n-zn[t.stitchIndex])-1)-59*(e-1.345)**2):0,{contact:o,force:l,shear:c}=t.loads;return i[2]+=a*(.148*l-.072*o+.04*l*Ht(33*n)+(t.sewing?.47*t.sheet.sample(n,.98):0)),i[0]-=a*c*Ht(n)+.089*s*r*xn(n),i[1]-=.089*s*r*Ht(n)-a*c*xn(n),i[2]+=r*(.042*t.recoil-.045*s+.016*t.drift*Ht(n*3)),i}function zm(n,e){let t=zn[e],i=Su(n)(t,.855),s=Xs(t,1.39,n);s[2]+=.124;let r=[];for(let a=0;a<=6;a++){let o=a/6,l=Fe(i,s,o);l[0]-=.055*Ht(Co*o)*Ht(t),l[1]+=.055*Ht(Co*o)*xn(t),l[2]+=.052-.181*Ht(Co*o),r.push(l)}for(let a=1;a<=6;a++){let o=a/6;r.push([s[0]+.68*o*xn(t)-.27*o*o*Ht(t),s[1]+.68*o*Ht(t)+.27*o*o*xn(t),s[2]+.052+.62*o])}return r}var is=class{constructor(e=24){this.n=e}solve(e,t,i,s,r=!1){let a=this.n;(!this.p||r||ut(e,this.p[0])>.45||ut(t,this.p[a])>.55)&&(this.p=Array.from({length:a+1},(h,u)=>{let d=u/a,m=Fe(e,t,d);return m[1]-=.56*i*Ht(Co*d),m[2]+=.46*i*Ht(Co*d),m}),this.old=this.p.map(h=>h.slice()));let{p:o,old:l}=this,c=(ut(e,t)+i)/a,f=Math.max(1,Math.ceil(s*90));for(let h=0;h<f;h++){let u=s/f;for(let d=1;d<a;d++)for(let m=0;m<3;m++){let x=o[d][m];o[d][m]+=(x-l[d][m])*qs(-7*u)+(m===1?-5.7:m===2?-1.6:0)*u*u,l[d][m]=x}o[0]=e.slice(),o[a]=t.slice();for(let d=0;d<14;d++)for(let m=0;m<a;m++){let x=d%2?a-1-m:m,g=o[x],p=o[x+1],v=Math.hypot(g[0]-p[0],g[1]-p[1],g[2]-p[2])||1e-7,b=(1-c/v)*(x===0||x===a-1?1:.5);for(let y=0;y<3;y++){let S=(p[y]-g[y])*b;x>0&&(g[y]+=S),x+1<a&&(p[y]-=S)}if(x>0){let y=.76-.23*z(Math.hypot(g[0]-.17,g[1]-.03)-.76);g[2]=Math.max(g[2],Math.min(y,e[2]+x*c*.65,t[2]+(a-x)*c*.65))}}}return o}};var{sin:Rr,cos:Hm,PI:Ro,hypot:Wm}=Math,Vm=n=>n.slice(0,2),qm=[3.75,3.95,2.65];function As(n){let e=Vn(zn[n],1.125);return e[2]=1.11,e}function Gm(n,e){let[t,i,s]=As(n),r=e*2*Ro;return[t+.41*Hm(r),i+.36*Rr(r),s+.092*Rr(r-.8)+.12*e]}function Pr(n,e){let[t,i,s]=As(n);return[t-.235-.65*e,i-.04-.1*e,s-.07+.08*e]}function Xm(n){let e=n.stitchIndex;if(n.stitchStage===0)return zm(n,e);if(n.stitchStage===1)return Array.from({length:41},(r,a)=>Gm(e,a/40));let[t,i,s]=As(e);return[Gm(e,1),[t+.76,i+.05,s+.12],[t+1.11,i+.12,s+.16]]}function Ym(n,e){let t=n.path.map(Vm),i=Vm(e),s=t.length-1;if(n.stitchStage===1){let[r,a]=As(n.stitchIndex),o=Math.atan2((i[1]-a)/.36,(i[0]-r)/.41),l=o-(n.orbitAngle??n.fraction*2*Ro);n.orbitAngle=o;let c=Math.atan2(Rr(l),Hm(l));if(c<=0||c>.86)return;let f=Math.max(0,Math.floor(n.fraction*s)-2),h=Math.min(s,Math.ceil(n.fraction*s)+6),u=Pi(i,t.slice(f,h+1)),d=(f+u.t*(h-f))/s;u.distance<.182&&d-n.fraction<.14&&(n.fraction=Math.max(n.fraction,d)),n.fraction>.94&&ut(i,t[s])<.103&&(n.fraction=1)}else{let r=Pi(i,t),a=n.stitchStage===2;if(r.distance<(a?.24:.265)&&r.t-n.fraction<.42){let o=Math.max(n.fraction,r.t);o>.78&&ut(i,t[s])<.103&&(o=1),a&&!n.assisted&&(o=Math.min(o,n.leftPull)),n.fraction=o}}}var Po=class{force=0;velocity=0;contact=0;shear=0;pullX=0;pullY=0;lift=0;step(e,t,i,s){let r=e.fraction,a=e.stitchStage,o=e.sewing&&(e.held||e.playing),l=a===0?.53*ct((r-.48)/.52):a===1?.21+.1*Rr(Ro*r):.24+.76*ct(r),c=As(e.stitchIndex),f=s?.pos||e.target,u=a===2&&o&&!e.needsLeft?z((ut(i,f)-.73)/1.14):0,d=a===0?z((ut(f,c)-.51)/.75):u,m=o&&!e.needsLeft?z(.73*l+.27*d):0,x=f[0]-c[0],g=f[1]-c[1],p=m/Math.max(.35,Wm(x,g)),v=s?.roll||0,b=1-Math.exp(-18*t);this.pullX+=(x*p-this.pullX)*b,this.pullY+=(g*p-this.pullY)*b,this.lift+=(m*z((f[2]-.73)*1.6)-this.lift)*b;let y=o&&a===0?Rr(Ro*z(r*1.88)):0,S=Math.ceil(t*150);for(let M=0;M<S;M++){let T=t/S;this.velocity+=T*(350*(m-this.force)-25*this.velocity),this.force=z(this.force+T*this.velocity,0,1.08),this.contact+=(y-this.contact)*(1-Math.exp(-26*T));let _=o?(a===1?Rr(r*Ro*2)*.065:0)+.054*Rr(v)*(y+m):0;this.shear+=(_-this.shear)*(1-Math.exp(-15*T))}}};function Zm(n,e,t){let s=It(n,e),r=It(n,Math.min(1,e+.0125)),a=r[0]-s[0],o=r[1]-s[1],l=Wm(a,o);return l<1e-6?null:It(n,e+Math.min(.05,t*.0125/l))}var wu=[{left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",close:"Space",ccw:"KeyQ",cw:"KeyE",in:"KeyZ",out:"KeyX"},{left:"ArrowLeft",right:"ArrowRight",up:"ArrowUp",down:"ArrowDown",close:"Enter",ccw:"KeyJ",cw:"KeyL",in:"KeyU",out:"KeyI"}];function $m({scope:n,c:e,arms:t,opts:i,setGoal:s,press:r,release:a,takeOver:o}){let l=new Set,c=m=>i.mode==="keyboard"||i.mode==="hybrid"&&m===0,f=new Map(wu.flatMap((m,x)=>Object.values(m).map(g=>[g,x]))),h=(m,x)=>{let g=f.get(m);return g===void 0||!c(g)?!1:(x&&i.demo&&o(),x?l.add(m):l.delete(m),wu[g].close===m&&(x?r(g):a(g)),!0)},u=(m,x)=>Number(l.has(m))-Number(l.has(x));function d(m,x){if(l.size)for(let[g,p]of wu.entries()){if(!c(g))continue;let v=t[g],b=!l.has("ShiftLeft")&&!l.has("ShiftRight"),y=u(p.right,p.left),S=u(p.up,p.down),M=u(p.out,p.in),T=u(p.cw,p.ccw),_=b?1:.37;if(T&&(v.wrist=z((v.wrist||0)+T*m*2.5*_,-2.8,2.8)),!y&&!S&&!M)continue;let A=Math.min(m,.045)*_,P=Math.hypot(y,S)||1;if(!g&&e.sewing&&e.stitchStage===2&&e.traction&&i.guide){let H=(e.supportPoint[0]-v.goal[0])/.65;s(0,Pr(e.stitchIndex,z(H-y*A*2.5)),!0);continue}let C=!e.free&&x===g&&e.held&&!e.step.hold&&i.guide&&ut(v.goal,e.target)<.42&&e.path;if(C&&C.length>1&&!M&&(y||S)){let H=It(C,Math.min(1,e.fraction+.0125)),[j,q]=n.screen(e.target),[$,Q]=n.screen(H),K=Math.hypot($-j,Q-q);if((($-j)*y+(q-Q)*S)/(K*P)>.45){let pe=Zm(C,e.fraction,A*(e.sewing?1.41:1.84));pe&&s(g,pe,!0)}continue}let[R,I]=n.screen(v.goal),F=n.rect(),D=F.height*.52*A/P;v.depth=z(v.depth+M*1.4*A,-.67,.93);let N=(e.free?e.target[2]:e.canSupport&&!g?e.supportPoint[2]:g===e.step.side?e.target[2]:1.1)+v.depth;s(g,n.world(z(R+y*D,13,F.width-13),z(I-S*D,13,F.height-13),N),!0)}}return{tick:d,owns:c,key:h,clear(){l.clear()},modifier(m,x){x?l.add(m):l.delete(m)}}}var{sin:Ql,cos:Io,exp:ec,PI:f1,floor:Tu}=Math,tn=96,Ys=12,tc=tn*(Ys+1),nc=f1*2,ic=class{h=new Float32Array(tc);speed=new Float32Array(tc);push=new Float32Array(tc);pin=new Float32Array(tn);constructor(e){this.sites=e,this.basis=e.map(t=>Array.from({length:tn},(i,s)=>{let r=s*nc/tn-t;return[ec(38*(Io(r)-1)),Ql(r),Io(19*r)]}))}step(e,t,i,s,r){if(!s)return;let{h:a,speed:o,push:l,pin:c,basis:f}=this;for(let d=0;d<tn;d++){let[m,x,g]=f[e][d],p=d*nc/tn,v=0;for(let _=0;_<e;_++)v+=f[_][d][0];c[d]=z(v);let b=t.pullX*Io(p)+t.pullY*Ql(p),y=t.pullY*Io(p)-t.pullX*Ql(p),S=t.force,M=(r===0?.22:.1)*b+.088*t.lift,T=.055*S*g+y*x*.42;for(let _=1;_<=Ys;_++){let A=_/Ys,P=1.18*A*Io(p),w=.98*A*Ql(p),C=ec(-9*((P+.77)**2+w*w)),R=m*ec(-20*(A-.9)**2)*(M+S*.062+T),I=m*t.contact*ec(-80*(A-.84)**2);l[d+_*tn]=R-.124*I+C*(.31*i[2]-.24*i[0])-.056*c[d]*A**5}}let h=Math.ceil(s*135),u=s/h;for(let d=0;d<h;d++){for(let m=1;m<=Ys;m++)for(let x=0;x<tn;x++){let g=x+m*tn,p=a[g],v=a[x===0?g+tn-1:g-1]+a[x===tn-1?g-tn+1:g+1]-2*p,b=a[g-tn]+(m===Ys?p:a[g+tn])-2*p,y=m>=Ys-2?c[x]:0,S=525*v+342*b+191*(l[g]-p)-550*y*p;o[g]+=(S-18.5*o[g])*u}for(let m=tn;m<tc;m++)a[m]=z(a[m]+o[m]*u,-.18,.21)}}sample(e,t){let i=tn*(e/nc-Tu(e/nc)),s=z(t)*Ys,r=Tu(i),a=Math.min(Ys-1,Tu(s)),o=a*tn+r,l=r===tn-1?o-tn+1:o+1,c=i-r,f=s-a,{h}=this;return(h[o]*(1-c)+h[l]*c)*(1-f)+(h[o+tn]*(1-c)+h[l+tn]*c)*f}};var{sin:Zt,cos:ss,PI:oi,exp:Zs,sqrt:h1}=Math;var ki=n=>-.1+.14*Zt(4.7*n)+.036*Zt(14*n)+.013*Zt(32*n);function Ir(n,e){let t=Zt(oi*n)**.54*(1.16+.92*n),i=.96-1.57*n+.09*Zt(oi*n),s=-2.34+4.04*n,r=1+.042*ss(3*e-3*n)+.027*Zt(6*e+4*n)+.011*ss(15*e+8*n),a=.086*Zs(-(Zt((e-ki(n))*.5)**2)*178),o=t*(r-a);return[i+o*Zt(e),s+.28*o*Zt(e),-.14+.76*o*ss(e)]}function Ui(n){let e=Ir(n,ki(n));return e[2]+=.112,e}var sc=Ui(.545),Eu=[sc[0]-.47,sc[1],sc[2]+.11],Jm=[[-1.3,-.35,.95],[-.78,-.32,.98],[-.3,-.16,.97],[.16,.04,.76]];function Jn(n,e,t,i){let{opening:s,correction:r,tractionAmount:a,shift:o,drift:l=0}=i,c=2*n-1,f=h1(Math.max(0,1-c*c)),h=Zs(-c*c*10),u=t<0?.088*ss(3*oi*c)*f:0,d=t>0?1.04*f-.04:-1.24*f-.04+u,m=(1-r)*h*(1-s),g=-.018-.23*f+.119*Zt(4*c)+.034*Zt(11*c+.4)+t*(.65*s+.16*m)*f+(t<0?u*.91*s:0)-.022*t*f*(1-s),p=(t<0?Zs(-((c+.15)**2)*12):0)*e*e,v=f*l*(.15*t*Zt(oi*e)+.067*ss(7*c+t)*e),b=.075*p*Math.hypot(...o)*ss(30*c+4*e);return[1.73*c+.083*f*Zt(oi*e)*Zt(3*c)+p*o[0],d+(g-d)*e+p*(a*.454+o[1]),.54+v+b+.15*ss(oi*c)*f+.09*Zt(oi*e)*f+e*f*(.24-.93*s)+.041*Zt(16*c+3*e+Zt(6*c))*f*(.25+e)+(t<0?.48*m*e*e:0)+p*(a*.307+o[2])]}var Au=Ui(.43),$s=(n,e=1)=>[Au[0]+.162*e*ss(n),Au[1]+.236*e*Zt(n),Au[2]+.137+.047*Zt(n)],ac=[[-.62,2.27,.36],[-.91,1.73,.88],[-.84,1.14,1.32],[-.64,.36,1.39],[-.33,-.5,1.4],$s(Math.PI,.28)],oc=n=>[1.75*ss(n),1.15*Zt(n)-.04-.1*Zt(n)**2,.69-.095*ss(2*n)+.048*Zt(3*n)];function Cu(n){return n==="coronary"?[gt(0,"apex","probe",1,"\u8DDF\u968F\u5FC3\u5C16","\u53F3\u4FA7\u63A2\u9488\u70B9\u9009\u5FC3\u5C16\uFF0C\u89C2\u5BDF\u5B83\u968F\u5FC3\u640F\u79FB\u52A8\u3002",[Ir(.055,.18)],2.1),gt(0,"lad","probe",1,"\u8FA8\u8BA4\u524D\u964D\u652F","\u627E\u5230\u524D\u5BA4\u95F4\u6C9F\u5185\u7684\u7EA2\u8272\u8840\u7BA1\uFF0C\u70B9\u9009\u5149\u5708\u3002",[Ui(.71)],2.25),yi(0,"plaque","\u6BD4\u8F83\u72ED\u7A84\u4E0B\u6E38\u8840\u6D41",Ui(.49),"\u5BF9\u7167\u9EC4\u8272\u72ED\u7A84\u533A\u4E0E\u8FDC\u7AEF\u793A\u610F\u6D41\u901F\u3002"),gt(1,"fix","stabilizer",0,"\u653E\u7F6E\u7A33\u5B9A\u5668","\u5DE6\u624B\u5728\u6807\u8BB0\u5904\u6309\u4F4F\uFF0C\u89C2\u5BDF\u5C40\u90E8\u640F\u52A8\u51CF\u5F31\u3002",[Eu],2.8,.68),gt(2,"trace","probe",1,"\u6CBF\u524D\u964D\u652F\u79FB\u52A8","\u53F3\u624B\u6309\u4F4F\u5E76\u6CBF\u8840\u7BA1\u62D6\u52A8\u3002\u5DE6\u624B\u53EF\u5FAE\u8C03\u652F\u6491\u4F4D\u7F6E\u3002",Array.from({length:12},(e,t)=>Ui(.72-t*.036)),4.4),gt(2,"graft","grasp",1,"\u5F15\u5165\u6865\u8840\u7BA1","\u8FD1\u7AEF\u5DF2\u9884\u7F6E\u3002\u6CBF\u5FC3\u8868\u5C06\u6E38\u79BB\u7AEF\u62D6\u81F3\u72ED\u7A84\u4E0B\u6E38\u3002",ac.slice(2),4.3),...["\u8DDF\u7AEF","\u4FA7\u7F18","\u8DBE\u7AEF","\u5BF9\u4FA7\u7F18"].map((e,t)=>gt(2,"pass"+t,"needle",1,"\u543B\u5408 \xB7 "+e,"\u6CBF\u6865\u8840\u7BA1\u4E0E\u51A0\u8109\u4EA4\u754C\u7684\u5F27\u7EBF\u8FDB\u9488\uFF0C\u5411\u5916\u62BD\u7EBF\u3002",Ri(i=>$s(t*oi/2-.67+1.34*i,.72+.62*i)),3.32)),Gs(2,"bind","needle","\u6536\u62E2\u543B\u5408\u53E3",$s(.5),"\u7275\u62C9\u5F20\u529B"),gt(3,"free","stabilizer",0,"\u79FB\u5F00\u7A33\u5B9A\u5668","\u5DE6\u624B\u4ECE\u5149\u5708\u5411\u5DE6\u62D6\u52A8\uFF0C\u89C2\u5BDF\u5FC3\u8868\u6062\u590D\u640F\u52A8\u3002",[Eu,[-1.1,.17,1.5],[-1.89,.41,1.78]],2.85),yi(3,"perfusion","\u68C0\u67E5\u543B\u5408\u53E3",$s(.34),"\u89C2\u5BDF\u6865\u8840\u7BA1\u5145\u76C8\uFF0C\u68C0\u67E5\u6709\u65E0\u6E17\u6F0F\u3002",!0),gt(3,"runoff","probe",1,"\u590D\u67E5\u8FDC\u7AEF\u704C\u6CE8","\u6CBF\u4E0B\u6E38\u62D6\u52A8\uFF0C\u89C2\u5BDF\u6062\u590D\u640F\u52A8\u540E\u7684\u6D41\u5411\u3002",Ri(e=>Ui(.4-.24*e)))]:n==="mitral"?[gt(0,"anterior","probe",1,"\u8FA8\u8BA4\u524D\u53F6 A2","\u4ECE\u5DE6\u623F\u4FA7\u89C2\u5BDF\u74E3\u53F6\u5F00\u5408\uFF0C\u70B9\u9009\u524D\u53F6\u4E2D\u6BB5\u3002",[[0,.7,.62]],2.8),gt(0,"prolapse","probe",1,"\u89C2\u5BDF\u540E\u53F6 P2","\u70B9\u9009\u540E\u53F6\u4E2D\u6BB5\uFF0C\u89C2\u5BDF\u6536\u7F29\u65F6\u7684\u9686\u8D77\u3002",[[0,-.71,.71]],2.6),gt(0,"scan","probe",1,"\u626B\u63CF\u540E\u53F6\u6247\u533A","\u4ECE\u4E00\u4FA7\u4EA4\u754C\u62D6\u81F3\u53E6\u4E00\u4FA7\uFF0C\u6BD4\u8F83 P1\u3001P2 \u548C P3 \u7684\u6D3B\u52A8\u3002",Ri(e=>[2.7*e-1.35,-.59-.18*Zt(e*oi),.74])),gt(1,"liftP2","grasp",0,"\u63D0\u8D77\u540E\u53F6\u8FB9\u7F18","\u6A21\u578B\u6682\u65F6\u505C\u640F\u3002\u5DE6\u624B\u6CBF\u6807\u8BB0\u5411\u4E0A\u7275\u5F15\u3002",[[-.27,-.72,.75],[-.27,-.46,.95],[-.28,-.22,1.11]],3.2),...[.47,.55].map((e,t)=>Gs(1,"chord"+t,"needle","\u8C03\u8282\u4EBA\u5DE5\u8171\u7D22 \xB7 "+(t+1)+"/2",[0,0,0],"\u8171\u7D22\u5F20\u529B",t?.58:.72)),gt(1,"ring","grasp",0,"\u653E\u7F6E\u6210\u5F62\u73AF","\u5DE6\u4FA7\u6CBF\u5F15\u5BFC\u7EBF\u5C06\u6210\u5F62\u73AF\u964D\u81F3\u74E3\u73AF\u5E73\u9762\u3002",[[-1.34,1.17,1.38],[-.66,.59,1.12],[0,0,.78]],3.27),...[0,1,2].map(e=>gt(1,"cinch"+e,"needle",1,"\u56FA\u5B9A\u6210\u5F62\u73AF \xB7 "+(e+1)+"/3","\u6CBF\u73AF\u6BB5\u7275\u5F15\u7F1D\u7EBF\uFF0C\u5B8C\u6210\u5206\u533A\u56FA\u5B9A\u3002",Ri(t=>oc(oi*(e+t)*2/3)),3.48)),gt(2,"review","probe",1,"\u590D\u770B\u74E3\u53F6\u5BF9\u5408","\u5FC3\u640F\u6062\u590D\u3002\u6309\u4F4F\u524D\u53F6\u6807\u8BB0\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F\u3002",[[0,.6,.7]],3.5,.95),yi(2,"leak","\u590D\u6D4B\u6536\u7F29\u671F\u53CD\u6D41",[0,-.21,1],"\u89C2\u5BDF\u74E3\u7F18\u4E4B\u95F4\u662F\u5426\u51FA\u73B0\u9006\u5411\u5C04\u6D41\u3002",!0),gt(2,"final","probe",1,"\u68C0\u67E5\u74E3\u53F6\u6D3B\u52A8","\u6CBF\u5BF9\u5408\u7EBF\u62D6\u52A8\uFF0C\u6BD4\u8F83\u5DE6\u53F3\u4E24\u4FA7\u3002",[[-1.03,-.18,.88],[0,-.23,.97],[1.08,-.14,.78]],3.26)]:n!=="septum"?Rp(n):[gt(0,"rim","probe",1,"\u8FA8\u8BA4\u7F3A\u635F\u8FB9\u7F18","\u4ECE\u53F3\u623F\u4FA7\u89C2\u5BDF\uFF0C\u70B9\u9009\u7F3A\u635F\u7684\u4E0A\u7F18\u3002",[Vn(1.66)],2.15),...[0,1].map(e=>gt(0,"boundary"+e,"probe",1,"\u6D4B\u7ED8\u7F3A\u635F \xB7 "+(e?"\u4E0B\u7F18":"\u4E0A\u7F18"),"\u6CBF\u7F3A\u635F\u8FB9\u7F18\u62D6\u52A8\uFF0C\u6838\u5BF9\u53EF\u8986\u76D6\u7684\u8303\u56F4\u3002",Ri(t=>Vn((t+e)*oi,1.1)),3.6)),gt(1,"unroll","grasp",0,"\u5411\u53F3\u5C55\u5F00\u8865\u7247","\u5DE6\u624B\u4ECE\u6298\u53E0\u8FB9\u7F18\u5411\u53F3\u62D6\u52A8\uFF0C\u8986\u76D6\u4E2D\u592E\u7F3A\u635F\u3002",Jm,3.8),...zn.map((e,t)=>gt(2,"stitch"+t,"needle",1,"\u56FA\u5B9A\u8865\u7247 \xB7 "+(t+1)+"/4","\u5DE6\u624B\u7275\u5F15\u8865\u7247\uFF0C\u53F3\u624B\u634F\u5408\u6216\u6309\u4F4F\u9F20\u6807\uFF0C\u6CBF\u5F27\u7EBF\u5411\u5916\u62D6\u81F3\u7BAD\u5934\u3002",Array.from({length:13},(i,s)=>Vn(e,.995+s*.08)),3.75)),Gs(3,"pressure","probe","\u8865\u7247\u8D1F\u8377\u6D4B\u8BD5",Vn(1.37,1.18),"\u6A21\u62DF\u8D1F\u8377",.65),yi(3,"shunt","\u68C0\u67E5\u6B8B\u4F59\u5206\u6D41",Vn(.5,1.12),"\u68C0\u67E5\u56FA\u5B9A\u70B9\u4E4B\u95F4\u7684\u6D41\u52A8\u4FE1\u53F7\u3002",!0),gt(3,"margin","probe",1,"\u590D\u67E5\u8865\u7247\u4E0B\u7F18","\u6CBF\u8865\u7247\u8FB9\u7F18\u68C0\u67E5\u8D34\u5408\u60C5\u51B5\u3002",Ri(e=>Vn(oi+e*oi,1.23)))]}var rc=class extends Hs{constructor(e){super(),this.id=e,this.topic=xa[e],this.steps=Cu(e),this.firstStitch=this.steps.findIndex(t=>t.kind==="stitch0"),this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(e=0){super.reset(),this.id&&(this.start=e,this.index=this.steps.findIndex(t=>t.phase===e),this.stitchStage=0,this.leftPull=0,this.playing=!1,this.loads=new Po,this.id==="septum"&&(this.sheet=new ic(zn)),this.cycle=.54,this.compare=!1,this.beat=0,this.late=0,this.flow=0,this.transport=0,this.eddy=0,this.drift=0,this.recoil=0,this.velocity=0,this.shift=[0,0,0],this.stable=this.progress("fix"),this.opening=this.id==="mitral"&&e===1?.42:1)}get done(){return this.index>=this.steps.length}get step(){return this.interruption||this.mainStep}get mainStep(){return this.steps[Math.min(this.index,this.steps.length-1)]}progress(e){let t=this.steps.findIndex(s=>s.kind===e);if(t<0||t>this.index)return 0;if(t<this.index)return 1;let i=this.incident?.saved??this.fraction;return this.mainStep.tune?z(i/this.mainStep.center):e.startsWith("stitch")?[.5*i,.5+.3*i,.8+.2*i][this.stitchStage]:i}get anchor(){return sc.map((e,t)=>e+this.shift[t])}get stopped(){return this.id==="mitral"&&this.step.phase===1||this.id==="aortic"&&[1,2].includes(this.step.phase)}get correction(){return this.compare&&this.step.kind==="review"?0:(.36*this.progress("chord0")+.36*this.progress("chord1")+.28*this.progress("cinch2"))*(1-.69*this.residual("valve"))}residual(e){return this.incident?.key===e?this.incident.source:0}get graft(){return this.progress("bind")*(1-.73*this.residual("seam"))}get lumen(){return .27+.23*this.progress("expand")+.5*this.progress("deploy")-.23*this.residual("mesh")-.12*this.residual("mural")}isolation(e){let t=e===this.incident?.site.side?.18*this.residual("wave"):0;return[0,1,2,3].reduce((i,s)=>i+this.progress(po(e,s)),0)/4-t}get tractionAmount(){return this.stopped?this.progress("liftP2")*(1-this.correction):0}get canSupport(){return!this.incident&&!this.done&&(this.id==="coronary"&&this.step.phase===2||this.step.kind.startsWith("chord")||this.step.kind.startsWith("stitch"))}get stitchIndex(){return this.index-this.firstStitch}get sewing(){return this.step.kind.startsWith("stitch")&&!this.done}get supportTool(){return this.topic.left}get supportPoint(){return this.id==="coronary"?Eu:this.id==="mitral"?Jn(.414,.94,-1,this).map((t,i)=>t-this.shift[i]*.64):this.sewing&&this.stitchStage?Pr(this.stitchIndex,0):[-.6,-.02,.8]}tension(e,t,i){this.sewing&&this.stitchStage?(ut(e,this.supportPoint)>1.25&&(this.traction=!1),this.leftPull=this.traction?z((this.supportPoint[0]-e[0])/.54):0,this.shift=this.shift.map(s=>s*Zs(-t*15))):super.tension(e,t),this.sewing&&(this.loads.step(this,t,e,i),this.sheet.step(this.stitchIndex,this.loads,this.shift,t,this.stitchStage))}get paired(){return this.challenge&&this.canSupport&&(this.step.kind.startsWith("pass")||this.step.kind.startsWith("chord")||this.step.kind==="bind"||this.sewing)}get needsLeft(){return(this.sewing&&this.stitchStage>0||this.paired)&&!this.assisted&&!this.traction}nextStage(){return this.traction=!1,this.leftPull=0,this.held=!1,this.fraction=0,this.stitchStage++,this.stitchStage===3?(this.stitchStage=0,this.loads=new Po,this.advance(this.playing)):{transition:!0}}stepTime(e){this.sewing&&this.stitchStage===2&&!this.playing&&(!this.held||this.needsLeft)&&(this.fraction*=Zs(-e*4.2),this.fraction<.01&&(this.fraction=0)),this.stopped||(this.cycle=(this.cycle+this.bpm*e*this.speed/60)%1),this.beat=this.stopped?0:Di(this.cycle),this.late=this.stopped?0:Di(this.cycle-.047),this.drift=this.beat-this.late,this.flow=qp(this)*(1-.58*this.residual("bleed")),this.transport+=e*this.speed*(this.bpm/72)*this.flow,this.stopped||(this.eddy+=e*this.speed*(.13+Math.abs(this.flow)));let t=Math.ceil(e*120);for(let i=0;i<t;i++)this.velocity+=(470*(this.beat-this.recoil)-36*this.velocity)*e/t,this.recoil+=this.velocity*e/t;this.opening+=((this.stopped?.42:1-ct(this.beat*1.62))-this.opening)*(1-Zs(-e*46)),this.stable=this.progress("fix")*(1-this.progress("free"))}pose(e){return zl(e,this.beat,this.anchor,this.stable,this.late)}get path(){let{kind:e,path:t}=this.step;if(this.id==="coronary"&&!this.incident&&!["fix","free"].includes(e))return t.map(i=>this.pose(i));if(e==="anterior"||e==="review")return[Jn(.5,.31,1,this)];if(e==="prolapse")return[Jn(.5,.63,-1,this)];if(e==="liftP2"){let i=Jn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:0,shift:[0,0,0]}),s=Jn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:1,shift:[0,0,0]});return[i,[i[0],(i[1]+s[1])*.5,(i[2]+s[2])*.5],s]}return e==="rim"?[Xs(1.66,1.03,this)]:this.sewing?Xm(this):e.startsWith("chord")?[Jn(e==="chord0"?.47:.55,.9,-1,this)]:t}get target(){let e=this.path;return e.length===1?e[0]:It(e,this.fraction)}press(e,t,i,s=!1){if(this.done||this.held)return{};this.started=!0;let r=ut(e,this.target);return!this.incident&&i==="needle"&&r<.69&&e[2]<this.target[2]-.265?bi(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):this.needsLeft?{message:this.sewing&&this.stitchStage?"\u5148\u7528\u5DE6\u94B3\u5939\u4F4F L \u5904\u7684\u77ED\u7EBF\u5C3E\uFF0C\u518D\u5408\u62E2\u53F3\u94B3":"\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\uFF0C\u518D\u64CD\u4F5C\u53F3\u624B"}:t!==this.step.side||i!==this.step.tool?this.fail("\u8BF7\u5207\u6362\u5230\u63A8\u8350\u5668\u68B0\uFF0C\u6309 F \u53EF\u5BF9\u51C6\u76EE\u6807"):ut(e,this.target)>(s?.39:.3)?this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u5149\u5708\u5185"):this.step.path.length===1&&!this.step.hold?this.advance():(this.orbitAngle=void 0,this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};if(this.needsLeft)return this.step.tune&&(this.fraction*=Zs(-t*3)),{};if(this.sewing)return!this.stitchStage&&e[2]<this.target[2]-.49&&ut(e,this.target)<.86?bi(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):(Ym(this,e),this.fraction>=.995?this.nextStage():{});if(this.step.hold){if(ut(e,this.target)<.48&&(this.fraction=z(this.fraction+t/this.step.hold)),this.step.tune)return this.fraction>=1?this.up():{}}else{let i=this.path,s=Pi(e,i);if(this.step.kind==="wire"){let r=Pi(e.slice(0,2),i.map(o=>o.slice(0,2))),a=.64-.31*Zs(-(((r.t-.52)/.21)**2));if(r.t>0&&r.t<1&&r.distance>a&&r.distance<a+.4)return bi(this,"\u5BFC\u4E1D\u504F\u51FA\u7BA1\u8154",e,!0)}if(this.step.kind.startsWith("line")&&s.distance>.24)return s.distance>.43?(this.fit=Math.min(this.fit,.32),this.held=!1,{...this.fail("\u5BFC\u7BA1\u79BB\u5F00\u8868\u9762\uFF0C\u677E\u5F00\u540E\u4ECE\u65AD\u70B9\u91CD\u65B0\u8D34\u9760"),detached:!0}):{};s.distance<.51&&s.t-this.fraction<(i.length>9?.22:.54)&&(this.fraction=Math.max(this.fraction,s.t)),this.fraction>(i.length>9?.88:.62)&&ut(e,i.at(-1))<.13&&(this.fraction=1)}return this.fraction>=.995?this.advance():{}}get tags(){return this.searching?[]:this.incident?[[this.incident.name,this.incident.p,-86,-64]]:this.id==="aortic"?[["\u4E3B\u52A8\u8109\u6839\u90E8",[-1.55,.58,.57],-68,-54],[this.progress("seat")?"\u751F\u7269\u74E3":"\u74E3\u73AF",[1.26,-.41,.78],69,38]]:this.id==="pci"?[["\u8FD1\u7AEF",Tn(.19),-63,-52],[this.progress("deploy")?"\u652F\u67B6":"\u6591\u5757",[.25,.39,.56],62,-55],["\u8FDC\u7AEF",Tn(.82),49,48]]:this.id==="pvi"?[-1,1].flatMap(e=>[1,-1].map(t=>[(e<0?"\u5DE6":"\u53F3")+(t>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109",[1.05*e,.65*t,.44],e*85,-t*36])):this.id==="coronary"?[["\u5DE6\u524D\u964D\u652F",this.pose(Ui(.57)),123,35],["\u5FC3\u5C16",this.pose(Ir(.057,.12)),94,4],["\u4E3B\u52A8\u8109",this.pose([-.33,1.99,.08]),-103,-20],["\u53F3\u5FC3\u5BA4",this.pose(Ir(.59,-.7)),-93,54]]:this.id==="mitral"?[["\u524D\u53F6 A2",Jn(.5,.32,1,this),98,-49],["\u540E\u53F6 P2",Jn(.5,.42,-1,this),-95,44],["\u74E3\u73AF",[1.68,.34,.48],82,-36]]:this.sewing?[]:[["\u623F\u95F4\u9694",[-1.5,1,.38],-84,-40],["\u7F3A\u635F\u8FB9\u7F18",Vn(.8,1.17),85,-54],[this.progress("unroll")>=1?"\u8865\u7247":"\u6298\u53E0\u8865\u7247",this.progress("unroll")>=1?[.02,-.44,.69]:It(Jm,this.progress("unroll")),-84,57]]}};var y0=0,hd=1,b0=2;var ul=1,M0=2,qa=3,Ds=0,qn=1,un=2,ds=0,Or=1,ud=2,dd=3,pd=4,S0=5;var ir=100,w0=101,T0=102,A0=103,E0=104,C0=200,R0=201,P0=202,I0=203,Dc=204,Fc=205,L0=206,D0=207,F0=208,U0=209,k0=210,N0=211,O0=212,B0=213,z0=214,Uc=0,kc=1,Nc=2,Br=3,Oc=4,Bc=5,zc=6,Vc=7,md=0,V0=1,G0=2,Wi=0,gd=1,xd=2,vd=3,_d=4,yd=5,bd=6,Md=7;var Sd=300,cr=301,Kr=302,xf=303,vf=304,dl=306,zr=1e3,os=1001,Gc=1002,_n=1003,H0=1004;var pl=1005;var fn=1006,_f=1007;var ps=1008;var di=1009,wd=1010,Td=1011,Xa=1012,yf=1013,pi=1014,wi=1015,ms=1016,bf=1017,Mf=1018,Ya=1020,Ad=35902,Ed=35899,Cd=1021,Rd=1022,Qn=1023,ls=1026,fr=1027,Sf=1028,wf=1029,jr=1030,Tf=1031;var Af=1033,ml=33776,gl=33777,xl=33778,vl=33779,Ef=35840,Cf=35841,Rf=35842,Pf=35843,If=36196,Lf=37492,Df=37496,Ff=37488,Uf=37489,kf=37490,Nf=37491,Of=37808,Bf=37809,zf=37810,Vf=37811,Gf=37812,Hf=37813,Wf=37814,qf=37815,Xf=37816,Yf=37817,Zf=37818,$f=37819,Jf=37820,Kf=37821,jf=36492,Qf=36494,eh=36495,th=36283,nh=36284,ih=36285,sh=36286;var Go=2300,Hc=2301,Lc=2302,td=2303,nd=2400,id=2401,sd=2402;var W0=3200;var q0=0,X0=1,Us="",fi="srgb",Vr="srgb-linear",Ho="linear",Lt="srgb";var kr=7680;var rd=519,Y0=512,Z0=513,$0=514,rh=515,J0=516,K0=517,ah=518,j0=519,ad=35044;var Pd="300 es",zi=2e3,Wo=2001;function u1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function d1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q0(){let n=qo("canvas");return n.style.display="block",n}var Km={},Ba=null;function Id(...n){let e="THREE."+n.shift();Ba?Ba("log",e,...n):console.log(e,...n)}function eg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=eg(n);let e="THREE."+n.shift();if(Ba)Ba("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=eg(n);let e="THREE."+n.shift();if(Ba)Ba("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xo(...n){let e=n.join(" ");e in Km||(Km[e]=!0,nt(...n))}function tg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ng={[Uc]:kc,[Nc]:zc,[Oc]:Vc,[Br]:Bc,[kc]:Uc,[zc]:Nc,[Vc]:Oc,[Bc]:Br},Fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ru=Math.PI/180,Wc=180/Math.PI;function Za(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function p1(n,e){return(n%e+e)%e}function Pu(n,e,t){return(1-t)*n+t*e}function Lo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cs=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(h!==x||l!==u||c!==d||f!==m){let g=l*u+c*d+f*m+h*x;g<0&&(u=-u,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+x*o}else{l=l*p+u*o,c=c*p+d*o,f=f*p+m*o,h=h*p+x*o;let v=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=v,c*=v,f*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+f*h+l*d-c*u,e[t+1]=l*m+f*u+c*h-o*d,e[t+2]=c*m+f*d+o*u-l*h,e[t+3]=f*m-o*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Iu.copy(this).projectOnVector(e),this.sub(Iu)}reflect(e){return this.sub(Iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Iu=new B,jm=new cs,ht=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],v=s[1],b=s[4],y=s[7],S=s[2],M=s[5],T=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*g+o*b+l*M,r[6]=a*p+o*y+l*T,r[1]=c*x+f*v+h*S,r[4]=c*g+f*b+h*M,r[7]=c*p+f*y+h*T,r[2]=u*x+d*v+m*S,r[5]=u*g+d*b+m*M,r[8]=u*p+d*y+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,m=t*h+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Lu.makeScale(e,t)),this}rotate(e){return this.premultiply(Lu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lu=new ht,Qm=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),e0=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m1(){let n={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Oa(s.r),s.g=Oa(s.g),s.b=Oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vr]:{primaries:e,whitePoint:i,transfer:Ho,toXYZ:Qm,fromXYZ:e0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:Qm,fromXYZ:e0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),n}var St=m1();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ta,qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ta===void 0&&(Ta=qo("canvas")),Ta.width=e.width,Ta.height=e.height;let s=Ta.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ta}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g1=0,za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Du(s[a].image)):r.push(Du(s[a]))}else r=Du(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Du(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var x1=0,Fu=new B,Gn=class n extends Fs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=os,s=os,r=fn,a=ps,o=Qn,l=di,c=n.DEFAULT_ANISOTROPY,f=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Za(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fu).x}get height(){return this.source.getSize(Fu).y}get depth(){return this.source.getSize(Fu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Sd;Gn.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,S=(p+1)/2,M=(f+u)/4,T=(h+x)/4,_=(m+g)/4;return b>y&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=T/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=_/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(u-f)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends Fs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Gn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new za(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yo=class extends Gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends Gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class n{constructor(e,t,i,s,r,a,o,l,c,f,h,u,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,h,u,d,m,x,g)}set(e,t,i,s,r,a,o,l,c,f,h,u,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Aa.setFromMatrixColumn(e,0).length(),r=1/Aa.setFromMatrixColumn(e,1).length(),a=1/Aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*f,d=a*h,m=o*f,x=o*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,m=c*f,x=c*h;t[0]=u+x*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,m=c*f,x=c*h;t[0]=u-x*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*h,m=o*f,x=o*h;t[0]=l*f,t[4]=m*c-d,t[8]=u*c+x,t[1]=l*h,t[5]=x*c+u,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*f,t[4]=x-u*h,t[8]=m*h+d,t[1]=h,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=d*h+m,t[10]=u-x*h}else if(e.order==="XZY"){let u=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+x,t[5]=a*f,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*f,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v1,e,_1)}lookAt(e,t,i){let s=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),Js.crossVectors(i,li),Js.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Js.crossVectors(i,li)),Js.normalize(),lc.crossVectors(li,Js),s[0]=Js.x,s[4]=lc.x,s[8]=li.x,s[1]=Js.y,s[5]=lc.y,s[9]=li.y,s[2]=Js.z,s[6]=lc.z,s[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],b=i[7],y=i[11],S=i[15],M=s[0],T=s[4],_=s[8],A=s[12],P=s[1],w=s[5],C=s[9],R=s[13],I=s[2],F=s[6],D=s[10],N=s[14],H=s[3],j=s[7],q=s[11],$=s[15];return r[0]=a*M+o*P+l*I+c*H,r[4]=a*T+o*w+l*F+c*j,r[8]=a*_+o*C+l*D+c*q,r[12]=a*A+o*R+l*N+c*$,r[1]=f*M+h*P+u*I+d*H,r[5]=f*T+h*w+u*F+d*j,r[9]=f*_+h*C+u*D+d*q,r[13]=f*A+h*R+u*N+d*$,r[2]=m*M+x*P+g*I+p*H,r[6]=m*T+x*w+g*F+p*j,r[10]=m*_+x*C+g*D+p*q,r[14]=m*A+x*R+g*N+p*$,r[3]=v*M+b*P+y*I+S*H,r[7]=v*T+b*w+y*F+S*j,r[11]=v*_+b*C+y*D+S*q,r[15]=v*A+b*R+y*N+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15],v=l*d-c*u,b=o*d-c*h,y=o*u-l*h,S=a*d-c*f,M=a*u-l*f,T=a*h-o*f;return t*(x*v-g*b+p*y)-i*(m*v-g*S+p*M)+s*(m*b-x*S+p*T)-r*(m*y-x*M+g*T)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=t*o-i*a,b=t*l-s*a,y=t*c-r*a,S=i*l-s*o,M=i*c-r*o,T=s*c-r*l,_=f*x-h*m,A=f*g-u*m,P=f*p-d*m,w=h*g-u*x,C=h*p-d*x,R=u*p-d*g,I=v*R-b*C+y*w+S*P-M*A+T*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(o*R-l*C+c*w)*F,e[1]=(s*C-i*R-r*w)*F,e[2]=(x*T-g*M+p*S)*F,e[3]=(u*M-h*T-d*S)*F,e[4]=(l*P-a*R-c*A)*F,e[5]=(t*R-s*P+r*A)*F,e[6]=(g*y-m*T-p*b)*F,e[7]=(f*T-u*y+d*b)*F,e[8]=(a*C-o*P+c*_)*F,e[9]=(i*P-t*C-r*_)*F,e[10]=(m*M-x*y+p*v)*F,e[11]=(h*y-f*M-d*v)*F,e[12]=(o*A-a*w-l*_)*F,e[13]=(t*w-i*A+s*_)*F,e[14]=(x*b-m*S-g*v)*F,e[15]=(f*S-h*b+u*v)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,m=r*h,x=a*f,g=a*h,p=o*h,v=l*c,b=l*f,y=l*h,S=i.x,M=i.y,T=i.z;return s[0]=(1-(x+p))*S,s[1]=(d+y)*S,s[2]=(m-b)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+p))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(m+b)*T,s[9]=(g-v)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Aa.set(s[0],s[1],s[2]).length(),o=Aa.set(s[4],s[5],s[6]).length(),l=Aa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,f=1/o,h=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=f,Ni.elements[5]*=f,Ni.elements[6]*=f,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,t.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=zi,l=!1){let c=this.elements,f=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===zi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Wo)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=zi,l=!1){let c=this.elements,f=2/(t-e),h=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===zi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Wo)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Aa=new B,Ni=new Ot,v1=new B(0,0,0),_1=new B(1,1,1),Js=new B,lc=new B,li=new B,t0=new Ot,n0=new cs,fs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return t0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(t0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return n0.setFromEuler(this),this.setFromQuaternion(n0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y1=0,i0=new B,Ea=new cs,Es=new Ot,cc=new B,Do=new B,b1=new B,M1=new cs,s0=new B(1,0,0),r0=new B(0,1,0),a0=new B(0,0,1),o0={type:"added"},S1={type:"removed"},Ca={type:"childadded",child:null},Uu={type:"childremoved",child:null},sn=class n extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new fs,i=new cs,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new ht}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ea.setFromAxisAngle(e,t),this.quaternion.multiply(Ea),this}rotateOnWorldAxis(e,t){return Ea.setFromAxisAngle(e,t),this.quaternion.premultiply(Ea),this}rotateX(e){return this.rotateOnAxis(s0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(a0,e)}translateOnAxis(e,t){return i0.copy(e).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(s0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(a0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cc.copy(e):cc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(Do,cc,this.up):Es.lookAt(cc,Do,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),Ea.setFromRotationMatrix(Es),this.quaternion.premultiply(Ea.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(o0),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S1),Uu.child=e,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Es.multiply(e.parent.matrixWorld)),e.applyMatrix4(Es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(o0),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,b1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,M1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),h=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new B(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},w1={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},fc={h:0,s:0,l:0};function ku(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var yt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=p1(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ku(a,r,e+1/3),this.g=ku(a,r,e),this.b=ku(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=fi){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fi){let i=ig[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return St.workingToColorSpace(Un.copy(this),e),Math.round(vt(Un.r*255,0,255))*65536+Math.round(vt(Un.g*255,0,255))*256+Math.round(vt(Un.b*255,0,255))}getHexString(e=fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=fi){St.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==fi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(fc);let i=Pu(Ks.h,fc.h,t),s=Pu(Ks.s,fc.s,t),r=Pu(Ks.l,fc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new yt;yt.NAMES=ig;var Gr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new B,Cs=new B,Nu=new B,Rs=new B,Ra=new B,Pa=new B,l0=new B,Ou=new B,Bu=new B,zu=new B,Vu=new qt,Gu=new qt,Hu=new qt,nr=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Oi.subVectors(e,t),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Oi.subVectors(s,t),Cs.subVectors(i,t),Nu.subVectors(e,t);let a=Oi.dot(Oi),o=Oi.dot(Cs),l=Oi.dot(Nu),c=Cs.dot(Cs),f=Cs.dot(Nu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(a,Rs.y),l.addScaledVector(o,Rs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Vu.setScalar(0),Gu.setScalar(0),Hu.setScalar(0),Vu.fromBufferAttribute(e,t),Gu.fromBufferAttribute(e,i),Hu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vu,r.x),a.addScaledVector(Gu,r.y),a.addScaledVector(Hu,r.z),a}static isFrontFacing(e,t,i,s){return Oi.subVectors(i,t),Cs.subVectors(e,t),Oi.cross(Cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Oi.cross(Cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ra.subVectors(s,i),Pa.subVectors(r,i),Ou.subVectors(e,i);let l=Ra.dot(Ou),c=Pa.dot(Ou);if(l<=0&&c<=0)return t.copy(i);Bu.subVectors(e,s);let f=Ra.dot(Bu),h=Pa.dot(Bu);if(f>=0&&h<=f)return t.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Ra,a);zu.subVectors(e,r);let d=Ra.dot(zu),m=Pa.dot(zu);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Pa,o);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return l0.subVectors(r,s),o=(h-f)/(h-f+(d-m)),t.copy(s).addScaledVector(l0,o);let p=1/(g+x+u);return a=x*p,o=u*p,t.copy(i).addScaledVector(Ra,a).addScaledVector(Pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hs=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hc.copy(i.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),uc.subVectors(this.max,Fo),Ia.subVectors(e.a,Fo),La.subVectors(e.b,Fo),Da.subVectors(e.c,Fo),js.subVectors(La,Ia),Qs.subVectors(Da,La),Lr.subVectors(Ia,Da);let t=[0,-js.z,js.y,0,-Qs.z,Qs.y,0,-Lr.z,Lr.y,js.z,0,-js.x,Qs.z,0,-Qs.x,Lr.z,0,-Lr.x,-js.y,js.x,0,-Qs.y,Qs.x,0,-Lr.y,Lr.x,0];return!Wu(t,Ia,La,Da,uc)||(t=[1,0,0,0,1,0,0,0,1],!Wu(t,Ia,La,Da,uc))?!1:(dc.crossVectors(js,Qs),t=[dc.x,dc.y,dc.z],Wu(t,Ia,La,Da,uc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ps=[new B,new B,new B,new B,new B,new B,new B,new B],Bi=new B,hc=new hs,Ia=new B,La=new B,Da=new B,js=new B,Qs=new B,Lr=new B,Fo=new B,uc=new B,dc=new B,Dr=new B;function Wu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Dr.fromArray(n,r);let o=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),f=i.dot(Dr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var nn=new B,pc=new Le,T1=0,jn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ad,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pc.fromBufferAttribute(this,t),pc.applyMatrix3(e),this.setXY(t,pc.x,pc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array),s=Kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array),s=Kn(s,this.array),r=Kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ad&&(e.usage=this.usage),e}};var $o=class extends jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Jo=class extends jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Gt=class extends jn{constructor(e,t,i){super(new Float32Array(e),t,i)}},A1=new hs,Uo=new B,qu=new B,sr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):A1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Uo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(qu)),this.expandByPoint(Uo.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E1=0,Mi=new Ot,Xu=new sn,Fa=new B,ci=new hs,ko=new hs,vn=new B,Wn=class n extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u1(e)?Jo:$o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return Xu.lookAt(e),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ko.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(ci.min,ko.min),ci.expandByPoint(vn),vn.addVectors(ci.max,ko.max),ci.expandByPoint(vn)):(ci.expandByPoint(ko.min),ci.expandByPoint(ko.max))}ci.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)vn.fromBufferAttribute(o,c),l&&(Fa.fromBufferAttribute(e,c),vn.add(Fa)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new B,l[_]=new B;let c=new B,f=new B,h=new B,u=new Le,d=new Le,m=new Le,x=new B,g=new B;function p(_,A,P){c.fromBufferAttribute(i,_),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,P),u.fromBufferAttribute(r,_),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,P),f.sub(c),h.sub(c),d.sub(u),m.sub(u);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(w),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(w),o[_].add(x),o[A].add(x),o[P].add(x),l[_].add(g),l[A].add(g),l[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,A=v.length;_<A;++_){let P=v[_],w=P.start,C=P.count;for(let R=w,I=w+C;R<I;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new B,y=new B,S=new B,M=new B;function T(_){S.fromBufferAttribute(s,_),M.copy(S);let A=o[_];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),y.crossVectors(M,A);let w=y.dot(l[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,w)}for(let _=0,A=v.length;_<A;++_){let P=v[_],w=P.start,C=P.count;for(let R=w,I=w+C;R<I;R+=3)T(e.getX(R+0)),T(e.getX(R+1)),T(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,f=new B,h=new B;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new jn(u,f,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var C1=0,Hr=class extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=Or,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Fc,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(i.blending=this.blending),this.side!==Ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dc&&(i.blendSrc=this.blendSrc),this.blendDst!==Fc&&(i.blendDst=this.blendDst),this.blendEquation!==ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Is=new B,Yu=new B,mc=new B,er=new B,Zu=new B,gc=new B,$u=new B,Zc=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Is.copy(this.origin).addScaledVector(this.direction,t),Is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yu.copy(e).add(t).multiplyScalar(.5),mc.copy(t).sub(e).normalize(),er.copy(this.origin).sub(Yu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mc),o=er.dot(this.direction),l=-er.dot(mc),c=er.lengthSq(),f=Math.abs(1-a*a),h,u,d,m;if(f>0)if(h=a*l-o,u=a*o-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let x=1/f;h*=x,u*=x,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yu).addScaledVector(mc,u),d}intersectSphere(e,t){Is.subVectors(e.center,this.origin);let i=Is.dot(this.direction),s=Is.dot(Is)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Is)!==null}intersectTriangle(e,t,i,s,r){Zu.subVectors(t,e),gc.subVectors(i,e),$u.crossVectors(Zu,gc);let a=this.direction.dot($u),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;er.subVectors(this.origin,e);let l=o*this.direction.dot(gc.crossVectors(er,gc));if(l<0)return null;let c=o*this.direction.dot(Zu.cross(er));if(c<0||l+c>a)return null;let f=-o*er.dot($u);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends Hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},c0=new Ot,Fr=new Zc,xc=new sr,f0=new B,vc=new B,_c=new B,yc=new B,Ju=new B,bc=new B,h0=new B,Mc=new B,Ct=class extends sn{constructor(e=new Wn,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(Ju.fromBufferAttribute(h,e),a?bc.addScaledVector(Ju,f):bc.addScaledVector(Ju.sub(t),f))}t.add(bc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(xc.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(xc,f0)===null||Fr.origin.distanceToSquared(f0)>(e.far-e.near)**2))&&(c0.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(c0),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=b;y<S;y+=3){let M=o.getX(y),T=o.getX(y+1),_=o.getX(y+2);s=Sc(this,p,e,i,c,f,h,M,T,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=Sc(this,a,e,i,c,f,h,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=b;y<S;y+=3){let M=y,T=y+1,_=y+2;s=Sc(this,p,e,i,c,f,h,M,T,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,b=g+1,y=g+2;s=Sc(this,a,e,i,c,f,h,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function R1(n,e,t,i,s,r,a,o){let l;if(e.side===qn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ds,o),l===null)return null;Mc.copy(o),Mc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Mc);return c<t.near||c>t.far?null:{distance:c,point:Mc.clone(),object:n}}function Sc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,vc),n.getVertexPosition(l,_c),n.getVertexPosition(c,yc);let f=R1(n,e,t,i,vc,_c,yc,h0);if(f){let h=new B;nr.getBarycoord(h0,vc,_c,yc,h),s&&(f.uv=nr.getInterpolatedAttribute(s,o,l,c,h,new Le)),r&&(f.uv1=nr.getInterpolatedAttribute(r,o,l,c,h,new Le)),a&&(f.normal=nr.getInterpolatedAttribute(a,o,l,c,h,new B),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};nr.getNormal(vc,_c,yc,u.normal),f.face=u,f.barycoord=h}return f}var Wr=class extends Gn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=_n,f=_n,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=class extends jn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ua=new Ot,u0=new Ot,wc=[],d0=new hs,P1=new Ot,No=new Ct,Oo=new sr,Vi=class extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ko(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,P1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ua),d0.copy(e.boundingBox).applyMatrix4(Ua),this.boundingBox.union(d0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ua),Oo.copy(e.boundingSphere).applyMatrix4(Ua),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),e.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ua),u0.multiplyMatrices(i,Ua),No.matrixWorld=u0,No.raycast(e,wc);for(let a=0,o=wc.length;a<o;a++){let l=wc[a];l.instanceId=r,l.object=this,t.push(l)}wc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(s*this.count),s,this.count,Sf,wi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ku=new B,I1=new B,L1=new ht,as=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ku.subVectors(i,t).cross(I1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ku),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||L1.getNormalMatrix(e),s=this.coplanarPoint(Ku).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ur=new sr,D1=new Le(.5,.5),Tc=new B,jo=class{constructor(e=new as,t=new as,i=new as,s=new as,r=new as,a=new as){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],b=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,d-f,p-m,S-v).normalize(),s[1].setComponents(c+a,d+f,p+m,S+v).normalize(),s[2].setComponents(c+o,d+h,p+x,S+b).normalize(),s[3].setComponents(c-o,d-h,p-x,S-b).normalize(),i)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,d-u,p-g,S-y).normalize();else if(s[4].setComponents(c-l,d-u,p-g,S-y).normalize(),t===zi)s[5].setComponents(c+l,d+u,p+g,S+y).normalize();else if(t===Wo)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=D1.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Tc.x=s.normal.x>0?e.max.x:e.min.x,Tc.y=s.normal.y>0?e.max.y:e.min.y,Tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qo=class extends Gn{constructor(e=[],t=cr,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends Gn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},us=class extends Gn{constructor(e,t,i=pi,s,r,a,o=_n,l=_n,c,f=ls,h=1){if(f!==ls&&f!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$c=class extends us{constructor(e,t=pi,i=cr,s,r,a=_n,o=_n,l,c=ls){let f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tl=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Si=class n extends Wn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(h,2));function m(x,g,p,v,b,y,S,M,T,_,A){let P=y/T,w=S/_,C=y/2,R=S/2,I=M/2,F=T+1,D=_+1,N=0,H=0,j=new B;for(let q=0;q<D;q++){let $=q*w-R;for(let Q=0;Q<F;Q++){let K=Q*P-C;j[x]=K*v,j[g]=$*b,j[p]=I,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=M>0?1:-1,f.push(j.x,j.y,j.z),h.push(Q/T),h.push(1-q/_),N+=1}}for(let q=0;q<_;q++)for(let $=0;$<T;$++){let Q=u+$+F*q,K=u+$+F*(q+1),ie=u+($+1)+F*(q+1),pe=u+($+1)+F*q;l.push(Q,K,pe),l.push(K,ie,pe),H+=6}o.addGroup(d,H,A),d+=H,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qr=class n extends Wn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,x=[],g=i/2,p=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(d,2));function v(){let y=new B,S=new B,M=0,T=(t-e)/i;for(let _=0;_<=r;_++){let A=[],P=_/r,w=P*(t-e)+e;for(let C=0;C<=s;C++){let R=C/s,I=R*l+o,F=Math.sin(I),D=Math.cos(I);S.x=w*F,S.y=-P*i+g,S.z=w*D,h.push(S.x,S.y,S.z),y.set(F,T,D).normalize(),u.push(y.x,y.y,y.z),d.push(R,1-P),A.push(m++)}x.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let P=x[A][_],w=x[A+1][_],C=x[A+1][_+1],R=x[A][_+1];(e>0||A!==0)&&(f.push(P,w,R),M+=3),(t>0||A!==r-1)&&(f.push(w,C,R),M+=3)}c.addGroup(p,M,0),p+=M}function b(y){let S=m,M=new Le,T=new B,_=0,A=y===!0?e:t,P=y===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,g*P,0),u.push(0,P,0),d.push(.5,.5),m++;let w=m;for(let C=0;C<=s;C++){let I=C/s*l+o,F=Math.cos(I),D=Math.sin(I);T.x=A*D,T.y=g*P,T.z=A*F,h.push(T.x,T.y,T.z),u.push(0,P,0),M.x=F*.5+.5,M.y=D*.5*P+.5,d.push(M.x,M.y),m++}for(let C=0;C<s;C++){let R=S+C,I=w+C;y===!0?f.push(I,I+1,R):f.push(I+1,I,R),_+=3}c.addGroup(p,_,y===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Le:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Ot;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ga=class extends hi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends Ga{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ld(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ac=new B,ju=new Ld,Qu=new Ld,ed=new Ld,rr=class extends hi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Ac.subVectors(s[0],s[1]).add(s[0]),c=Ac);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ac.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ac),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ju.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,m,x,g),Qu.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,m,x,g),ed.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(ju.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),Qu.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),ed.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(ju.calc(l),Qu.calc(l),ed.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function p0(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function F1(n,e){let t=1-n;return t*t*e}function U1(n,e){return 2*(1-n)*n*e}function k1(n,e){return n*n*e}function zo(n,e,t,i){return F1(n,e)+U1(n,t)+k1(n,i)}function N1(n,e){let t=1-n;return t*t*t*e}function O1(n,e){let t=1-n;return 3*t*t*n*e}function B1(n,e){return 3*(1-n)*n*n*e}function z1(n,e){return n*n*n*e}function Vo(n,e,t,i,s){return N1(n,e)+O1(n,t)+B1(n,i)+z1(n,s)}var nl=class extends hi{constructor(e=new Le,t=new Le,i=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vo(e,s.x,r.x,a.x,o.x),Vo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends hi{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vo(e,s.x,r.x,a.x,o.x),Vo(e,s.y,r.y,a.y,o.y),Vo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends hi{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends hi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends hi{constructor(e=new Le,t=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zo(e,s.x,r.x,a.x),zo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends hi{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zo(e,s.x,r.x,a.x),zo(e,s.y,r.y,a.y),zo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(p0(o,l.x,c.x,f.x,h.x),p0(o,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:rr,CubicBezierCurve:nl,CubicBezierCurve3:Kc,EllipseCurve:Ga,LineCurve:il,LineCurve3:jc,QuadraticBezierCurve:sl,QuadraticBezierCurve3:rl,SplineCurve:al}),ef=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Qc[s.type]().fromJSON(s))}return this}},Xr=class extends ef{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new il(this.currentPoint.clone(),new Le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new sl(this.currentPoint.clone(),new Le(e,t),new Le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new nl(this.currentPoint.clone(),new Le(e,t),new Le(i,s),new Le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new al(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ga(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yr=class extends Xr{constructor(e){super(e),this.uuid=Za(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}};function V1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=sg(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=X1(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,h=l;for(let u=t;u<s;u+=t){let d=n[u],m=n[u+1];d<o&&(o=d),m<l&&(l=m),d>f&&(f=d),m>h&&(h=m)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return ol(r,a,t,o,l,c,0),a}function sg(n,e,t,i,s){let r;if(s===iv(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=m0(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=m0(a/i|0,n[a],n[a+1],r);return r&&Ha(r,r.next)&&(cl(r),r=r.next),r}function Zr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ha(t,t.next)||$t(t.prev,t,t.next)===0)){if(cl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ol(n,e,t,i,s,r,a){if(!n)return;!a&&r&&K1(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?H1(n,i,s,r):G1(n)){e.push(l.i,n.i,c.i),cl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=W1(Zr(n),e),ol(n,e,t,i,s,r,2)):a===2&&q1(n,e,t,i,s,r):ol(Zr(n),e,t,i,s,r,1);break}}}function G1(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=h&&m.y<=d&&Bo(s,o,r,l,a,c,m.x,m.y)&&$t(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function H1(n,e,t,i){let s=n.prev,r=n,a=n.next;if($t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(f,h,u),x=Math.max(o,l,c),g=Math.max(f,h,u),p=od(d,m,e,t,i),v=od(x,g,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Bo(o,f,l,h,c,u,b.x,b.y)&&$t(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Bo(o,f,l,h,c,u,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Bo(o,f,l,h,c,u,b.x,b.y)&&$t(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Bo(o,f,l,h,c,u,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function W1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ha(i,s)&&ag(i,t,t.next,s)&&ll(i,s)&&ll(s,i)&&(e.push(i.i,t.i,s.i),cl(t),cl(t.next),t=n=s),t=t.next}while(t!==n);return Zr(t)}function q1(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ev(a,o)){let l=og(a,o);a=Zr(a,a.next),l=Zr(l,l.next),ol(a,e,t,i,s,r,0),ol(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function X1(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=sg(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Q1(c))}s.sort(Y1);for(let r=0;r<s.length;r++)t=Z1(s[r],t);return t}function Y1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Z1(n,e){let t=$1(n,e);if(!t)return e;let i=og(t,n);return Zr(i,i.next),Zr(t,t.next)}function $1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ha(n,t))return t;do{if(Ha(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&rg(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);ll(t,n)&&(h<f||h===f&&(t.x>a.x||t.x===a.x&&J1(a,t)))&&(a=t,f=h)}t=t.next}while(t!==o);return a}function J1(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function K1(n,e,t,i){let s=n;do s.z===0&&(s.z=od(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,j1(s)}function j1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function od(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Q1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rg(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Bo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&rg(n,e,t,i,s,r,a,o)}function ev(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tv(n,e)&&(ll(n,e)&&ll(e,n)&&nv(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||Ha(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ha(n,e){return n.x===e.x&&n.y===e.y}function ag(n,e,t,i){let s=Cc($t(n,e,t)),r=Cc($t(n,e,i)),a=Cc($t(t,i,n)),o=Cc($t(t,i,e));return!!(s!==r&&a!==o||s===0&&Ec(n,t,e)||r===0&&Ec(n,i,e)||a===0&&Ec(t,n,i)||o===0&&Ec(t,e,i))}function Ec(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Cc(n){return n>0?1:n<0?-1:0}function tv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ag(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ll(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function nv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function og(n,e){let t=ld(n.i,n.x,n.y),i=ld(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function m0(n,e,t,i){let s=ld(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ld(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var cd=class{static triangulate(e,t,i=2){return V1(e,t,i)}},Nr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];g0(e),x0(i,e);let a=e.length;t.forEach(g0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,x0(i,t[l]);let o=cd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function g0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function x0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Wa=class n extends Wn{constructor(e=new Yr([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:sv,b,y=!1,S,M,T,_;if(p){b=p.getSpacedPoints(f),y=!0,u=!1;let fe=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(f,fe),M=new B,T=new B,_=new B}u||(g=0,d=0,m=0,x=0);let A=o.extractPoints(c),P=A.shape,w=A.holes;if(!Nr.isClockWise(P)){P=P.reverse();for(let fe=0,he=w.length;fe<he;fe++){let re=w[fe];Nr.isClockWise(re)&&(w[fe]=re.reverse())}}function R(fe){let re=10000000000000001e-36,ue=fe[0];for(let O=1;O<=fe.length;O++){let Ce=O%fe.length,ge=fe[Ce],De=ge.x-ue.x,ye=ge.y-ue.y,k=De*De+ye*ye,E=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(ue.x),Math.abs(ue.y)),W=re*E*E;if(k<=W){fe.splice(Ce,1),O--;continue}ue=ge}}R(P),w.forEach(R);let I=w.length,F=P;for(let fe=0;fe<I;fe++){let he=w[fe];P=P.concat(he)}function D(fe,he,re){return he||et("ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(he,re)}let N=P.length;function H(fe,he,re){let ue,O,Ce,ge=fe.x-he.x,De=fe.y-he.y,ye=re.x-fe.x,k=re.y-fe.y,E=ge*ge+De*De,W=ge*k-De*ye;if(Math.abs(W)>Number.EPSILON){let se=Math.sqrt(E),xe=Math.sqrt(ye*ye+k*k),le=he.x-De/se,Ve=he.y+ge/se,Se=re.x-k/xe,Ze=re.y+ye/xe,Ae=((Se-le)*k-(Ze-Ve)*ye)/(ge*k-De*ye);ue=le+ge*Ae-fe.x,O=Ve+De*Ae-fe.y;let ve=ue*ue+O*O;if(ve<=2)return new Le(ue,O);Ce=Math.sqrt(ve/2)}else{let se=!1;ge>Number.EPSILON?ye>Number.EPSILON&&(se=!0):ge<-Number.EPSILON?ye<-Number.EPSILON&&(se=!0):Math.sign(De)===Math.sign(k)&&(se=!0),se?(ue=-De,O=ge,Ce=Math.sqrt(E)):(ue=ge,O=De,Ce=Math.sqrt(E/2))}return new Le(ue/Ce,O/Ce)}let j=[];for(let fe=0,he=F.length,re=he-1,ue=fe+1;fe<he;fe++,re++,ue++)re===he&&(re=0),ue===he&&(ue=0),j[fe]=H(F[fe],F[re],F[ue]);let q=[],$,Q=j.concat();for(let fe=0,he=I;fe<he;fe++){let re=w[fe];$=[];for(let ue=0,O=re.length,Ce=O-1,ge=ue+1;ue<O;ue++,Ce++,ge++)Ce===O&&(Ce=0),ge===O&&(ge=0),$[ue]=H(re[ue],re[Ce],re[ge]);q.push($),Q=Q.concat($)}let K;if(g===0)K=Nr.triangulateShape(F,w);else{let fe=[],he=[];for(let re=0;re<g;re++){let ue=re/g,O=d*Math.cos(ue*Math.PI/2),Ce=m*Math.sin(ue*Math.PI/2)+x;for(let ge=0,De=F.length;ge<De;ge++){let ye=D(F[ge],j[ge],Ce);oe(ye.x,ye.y,-O),ue===0&&fe.push(ye)}for(let ge=0,De=I;ge<De;ge++){let ye=w[ge];$=q[ge];let k=[];for(let E=0,W=ye.length;E<W;E++){let se=D(ye[E],$[E],Ce);oe(se.x,se.y,-O),ue===0&&k.push(se)}ue===0&&he.push(k)}}K=Nr.triangulateShape(fe,he)}let ie=K.length,pe=m+x;for(let fe=0;fe<N;fe++){let he=u?D(P[fe],Q[fe],pe):P[fe];y?(T.copy(S.normals[0]).multiplyScalar(he.x),M.copy(S.binormals[0]).multiplyScalar(he.y),_.copy(b[0]).add(T).add(M),oe(_.x,_.y,_.z)):oe(he.x,he.y,0)}for(let fe=1;fe<=f;fe++)for(let he=0;he<N;he++){let re=u?D(P[he],Q[he],pe):P[he];y?(T.copy(S.normals[fe]).multiplyScalar(re.x),M.copy(S.binormals[fe]).multiplyScalar(re.y),_.copy(b[fe]).add(T).add(M),oe(_.x,_.y,_.z)):oe(re.x,re.y,h/f*fe)}for(let fe=g-1;fe>=0;fe--){let he=fe/g,re=d*Math.cos(he*Math.PI/2),ue=m*Math.sin(he*Math.PI/2)+x;for(let O=0,Ce=F.length;O<Ce;O++){let ge=D(F[O],j[O],ue);oe(ge.x,ge.y,h+re)}for(let O=0,Ce=w.length;O<Ce;O++){let ge=w[O];$=q[O];for(let De=0,ye=ge.length;De<ye;De++){let k=D(ge[De],$[De],ue);y?oe(k.x,k.y+b[f-1].y,b[f-1].x+re):oe(k.x,k.y,h+re)}}}Z(),X();function Z(){let fe=s.length/3;if(u){let he=0,re=N*he;for(let ue=0;ue<ie;ue++){let O=K[ue];ce(O[2]+re,O[1]+re,O[0]+re)}he=f+g*2,re=N*he;for(let ue=0;ue<ie;ue++){let O=K[ue];ce(O[0]+re,O[1]+re,O[2]+re)}}else{for(let he=0;he<ie;he++){let re=K[he];ce(re[2],re[1],re[0])}for(let he=0;he<ie;he++){let re=K[he];ce(re[0]+N*f,re[1]+N*f,re[2]+N*f)}}i.addGroup(fe,s.length/3-fe,0)}function X(){let fe=s.length/3,he=0;G(F,he),he+=F.length;for(let re=0,ue=w.length;re<ue;re++){let O=w[re];G(O,he),he+=O.length}i.addGroup(fe,s.length/3-fe,1)}function G(fe,he){let re=fe.length;for(;--re>=0;){let ue=re,O=re-1;O<0&&(O=fe.length-1);for(let Ce=0,ge=f+g*2;Ce<ge;Ce++){let De=N*Ce,ye=N*(Ce+1),k=he+ue+De,E=he+O+De,W=he+O+ye,se=he+ue+ye;te(k,E,W,se)}}}function oe(fe,he,re){l.push(fe),l.push(he),l.push(re)}function ce(fe,he,re){Ne(fe),Ne(he),Ne(re);let ue=s.length/3,O=v.generateTopUV(i,s,ue-3,ue-2,ue-1);_e(O[0]),_e(O[1]),_e(O[2])}function te(fe,he,re,ue){Ne(fe),Ne(he),Ne(ue),Ne(he),Ne(re),Ne(ue);let O=s.length/3,Ce=v.generateSideWallUV(i,s,O-6,O-3,O-2,O-1);_e(Ce[0]),_e(Ce[1]),_e(Ce[3]),_e(Ce[1]),_e(Ce[2]),_e(Ce[3])}function Ne(fe){s.push(l[fe*3+0]),s.push(l[fe*3+1]),s.push(l[fe*3+2])}function _e(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return rv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qc[s.type]().fromJSON(s)),new n(i,e.options)}},sv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Le(r,a),new Le(o,l),new Le(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Le(a,1-l),new Le(c,1-h),new Le(u,1-m),new Le(x,1-p)]:[new Le(o,1-l),new Le(f,1-h),new Le(d,1-m),new Le(g,1-p)]}};function rv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gi=class n extends Wn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=e/o,u=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let v=p*u-a;for(let b=0;b<c;b++){let y=b*h-r;m.push(y,-v,0),x.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let b=v+c*p,y=v+c*(p+1),S=v+1+c*(p+1),M=v+1+c*p;d.push(b,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Gt(m,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var En=class n extends Wn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new B,u=new B,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let v=[],b=p/i,y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let M=S/t;h.x=-e*Math.cos(s+M*r)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(s+M*r)*Math.sin(a+b*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),g.push(M+y,1-b),v.push(c++)}f.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let b=f[p][v+1],y=f[p][v],S=f[p+1][v],M=f[p+1][v+1];(p!==0||a>0)&&d.push(b,y,M),(p!==i-1||l<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Gt(m,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hi=class n extends Wn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],h=[],u=new B,d=new B,m=new B;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),f.push(m.x,m.y,m.z),h.push(p/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(p,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $r=class n extends Wn{constructor(e=new rl(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Le,f=new B,h=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(d,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),v(),p()}function g(b){f=e.getPointAt(b/t,f);let y=a.normals[b],S=a.binormals[b];for(let M=0;M<=s;M++){let T=M/s*Math.PI*2,_=Math.sin(T),A=-Math.cos(T);l.x=A*y.x+_*S.x,l.y=A*y.y+_*S.y,l.z=A*y.z+_*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let S=(s+1)*(b-1)+(y-1),M=(s+1)*b+(y-1),T=(s+1)*b+y,_=(s+1)*(b-1)+y;m.push(S,M,_),m.push(M,T,_)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)c.x=b/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Qc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Qr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=Qr(n[t]);for(let s in i)e[s]=i[s]}return e}function av(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var lg={clone:Qr,merge:Nn},ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ov,this.fragmentShader=lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},tf=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nf=class extends Hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sf=class extends Hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var ar=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rf=class extends ar{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nd,endingEnd:nd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case id:r=e,o=2*t-i;break;case sd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case id:a=e,l=2*i-t;break;case sd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let S=0;S!==o;++S)r[S]=p*a[f+S]+v*a[c+S]+b*a[l+S]+y*a[h+S];return r}},af=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},of=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lf=class extends ar{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.settings||this.DefaultSettings_,h=f.inTangents,u=f.outTangents;if(!h||!u){let x=(i-t)/(s-t),g=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*x;return r}let d=o*2,m=e-1;for(let x=0;x!==o;++x){let g=a[c+x],p=a[l+x],v=m*d+x*2,b=u[v],y=u[v+1],S=e*d+x*2,M=h[S],T=h[S+1],_=(i-t)/(s-t),A,P,w,C,R;for(let I=0;I<8;I++){A=_*_,P=A*_,w=1-_,C=w*w,R=C*w;let D=R*t+3*C*_*b+3*w*A*M+P*s-i;if(Math.abs(D)<1e-10)break;let N=3*C*(b-t)+6*w*_*(M-b)+3*A*(s-M);if(Math.abs(N)<1e-10)break;_=_-D/N,_=Math.max(0,Math.min(1,_))}r[x]=R*g+3*C*_*y+3*w*A*T+P*p}return r}},ui=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rc(t,this.TimeBufferType),this.values=Rc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Rc(e.times,Array),values:Rc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Go:t=this.InterpolantFactoryMethodDiscrete;break;case Hc:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break;case td:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Lc;case this.InterpolantFactoryMethodBezier:return td}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&d1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[u+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Hc;var or=class extends ui{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Go;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};cf.prototype.ValueTypeName="color";var ff=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};ff.prototype.ValueTypeName="number";var hf=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)cs.slerpFlat(r,0,a,c-o,a,c,l);return r}},fl=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}};fl.prototype.ValueTypeName="quaternion";fl.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends ui{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Go;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};uf.prototype.ValueTypeName="vector";var df=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cg=new df,pf=class{constructor(e){this.manager=e!==void 0?e:cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pc=new B,Ic=new cs,rs=new B,hl=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pc,Ic,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,rs.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Pc,Ic,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tr=new B,v0=new Le,_0=new Le,kn=class extends hl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,v0,_0),t.subVectors(_0,v0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ru*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jr=class extends hl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ka=-90,Na=1,mf=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(ka,Na,e,t);s.layers=this.layers,this.add(s);let r=new kn(ka,Na,e,t);r.layers=this.layers,this.add(r);let a=new kn(ka,Na,e,t);a.layers=this.layers,this.add(a);let o=new kn(ka,Na,e,t);o.layers=this.layers,this.add(o);let l=new kn(ka,Na,e,t);l.layers=this.layers,this.add(l);let c=new kn(ka,Na,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},gf=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fd="\\[\\]\\.:\\/",cv=new RegExp("["+Fd+"]","g"),Ud="[^"+Fd+"]",fv="[^"+Fd.replace("\\.","")+"]",hv=/((?:WC+[\/:])*)/.source.replace("WC",Ud),uv=/(WCOD+)?/.source.replace("WCOD",fv),dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ud),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ud),mv=new RegExp("^"+hv+uv+dv+pv+"$"),gv=["material","materials","bones","map"],fd=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cv,"")}static parseTrackName(e){let t=mv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=fd;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eT=new Float32Array(1);function kd(n,e,t,i){let s=xv(i);switch(t){case Cd:return n*e;case Sf:return n*e/s.components*s.byteLength;case wf:return n*e/s.components*s.byteLength;case jr:return n*e*2/s.components*s.byteLength;case Tf:return n*e*2/s.components*s.byteLength;case Rd:return n*e*3/s.components*s.byteLength;case Qn:return n*e*4/s.components*s.byteLength;case Af:return n*e*4/s.components*s.byteLength;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cf:case Pf:return Math.max(n,16)*Math.max(e,8)/4;case Ef:case Rf:return Math.max(n,8)*Math.max(e,8)/2;case If:case Lf:case Ff:case Uf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Df:case kf:case Nf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Of:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $f:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jf:case Qf:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case th:case nh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ih:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xv(n){switch(n){case di:case wd:return{byteLength:1,components:1};case Xa:case Td:case ms:return{byteLength:2,components:1};case bf:case Mf:return{byteLength:2,components:4};case pi:case yf:case wi:return{byteLength:4,components:1};case Ad:case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Lg(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _v(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){let m=h[u],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,h[u]=x)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,Mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Av=`#ifdef USE_AOMAP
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
#endif`,Ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cv=`#ifdef USE_BATCHING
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
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hv=`#define PI 3.141592653589793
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
} // validated`,Wv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o_=`#ifdef USE_GRADIENTMAP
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
}`,l_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x_=`PhysicalMaterial material;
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
#endif`,v_=`uniform sampler2D dfgLUT;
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
}`,__=`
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,P_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sy=`float getShadowMask() {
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
}`,ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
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
}`,Ay=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Uy=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,Ny=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,By=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Hy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,Yy=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Jy=`uniform vec3 color;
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
}`,Ky=`uniform float rotation;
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
}`,jy=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:yv,alphahash_pars_fragment:bv,alphamap_fragment:Mv,alphamap_pars_fragment:Sv,alphatest_fragment:wv,alphatest_pars_fragment:Tv,aomap_fragment:Av,aomap_pars_fragment:Ev,batching_pars_vertex:Cv,batching_vertex:Rv,begin_vertex:Pv,beginnormal_vertex:Iv,bsdfs:Lv,iridescence_fragment:Dv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Uv,clipping_planes_pars_fragment:kv,clipping_planes_pars_vertex:Nv,clipping_planes_vertex:Ov,color_fragment:Bv,color_pars_fragment:zv,color_pars_vertex:Vv,color_vertex:Gv,common:Hv,cube_uv_reflection_fragment:Wv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Xv,displacementmap_vertex:Yv,emissivemap_fragment:Zv,emissivemap_pars_fragment:$v,colorspace_fragment:Jv,colorspace_pars_fragment:Kv,envmap_fragment:jv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:e_,envmap_pars_vertex:t_,envmap_physical_pars_fragment:u_,envmap_vertex:n_,fog_vertex:i_,fog_pars_vertex:s_,fog_fragment:r_,fog_pars_fragment:a_,gradientmap_pars_fragment:o_,lightmap_pars_fragment:l_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:f_,lights_pars_begin:h_,lights_toon_fragment:d_,lights_toon_pars_fragment:p_,lights_phong_fragment:m_,lights_phong_pars_fragment:g_,lights_physical_fragment:x_,lights_physical_pars_fragment:v_,lights_fragment_begin:__,lights_fragment_maps:y_,lights_fragment_end:b_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:T_,map_fragment:A_,map_pars_fragment:E_,map_particle_fragment:C_,map_particle_pars_fragment:R_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:I_,morphinstance_vertex:L_,morphcolor_vertex:D_,morphnormal_vertex:F_,morphtarget_pars_vertex:U_,morphtarget_vertex:k_,normal_fragment_begin:N_,normal_fragment_maps:O_,normal_pars_fragment:B_,normal_pars_vertex:z_,normal_vertex:V_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:W_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:X_,opaque_fragment:Y_,packing:Z_,premultiplied_alpha_fragment:$_,project_vertex:J_,dithering_fragment:K_,dithering_pars_fragment:j_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:sy,skinbase_vertex:ry,skinning_pars_vertex:ay,skinning_vertex:oy,skinnormal_vertex:ly,specularmap_fragment:cy,specularmap_pars_fragment:fy,tonemapping_fragment:hy,tonemapping_pars_fragment:uy,transmission_fragment:dy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:xy,worldpos_vertex:vy,background_vert:_y,background_frag:yy,backgroundCube_vert:by,backgroundCube_frag:My,cube_vert:Sy,cube_frag:wy,depth_vert:Ty,depth_frag:Ay,distance_vert:Ey,distance_frag:Cy,equirect_vert:Ry,equirect_frag:Py,linedashed_vert:Iy,linedashed_frag:Ly,meshbasic_vert:Dy,meshbasic_frag:Fy,meshlambert_vert:Uy,meshlambert_frag:ky,meshmatcap_vert:Ny,meshmatcap_frag:Oy,meshnormal_vert:By,meshnormal_frag:zy,meshphong_vert:Vy,meshphong_frag:Gy,meshphysical_vert:Hy,meshphysical_frag:Wy,meshtoon_vert:qy,meshtoon_frag:Xy,points_vert:Yy,points_frag:Zy,shadow_vert:$y,shadow_frag:Jy,sprite_vert:Ky,sprite_frag:jy},ke={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},xs={basic:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Nn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Nn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Nn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new yt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Nn([ke.points,ke.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Nn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Nn([ke.common,ke.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Nn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Nn([ke.sprite,ke.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Nn([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Nn([ke.lights,ke.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};xs.physical={uniforms:Nn([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var oh={r:0,b:0,g:0},ea=new fs,Qy=new Ot;function eb(n,e,t,i,s,r){let a=new yt(0),o=s===!0?0:1,l,c,f=null,h=0,u=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(v){let b=!1,y=d(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,b){let y=d(b);y&&(y.isCubeTexture||y.mapping===dl)?(c===void 0&&(c=new Ct(new Si(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Qr(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ea.copy(b.backgroundRotation),ea.x*=-1,ea.y*=-1,ea.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(ea)),c.material.toneMapped=St.getTransfer(y.colorSpace)!==Lt,(f!==y||h!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ct(new Gi(2,2),new rn({name:"BackgroundMaterial",uniforms:Qr(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=St.getTransfer(y.colorSpace)!==Lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,b){v.getRGB(oh,Dd(n)),t.buffers.color.setClear(oh.r,oh.g,oh.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:p}}function tb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(w,C,R,I,F){let D=!1,N=h(w,I,R,C);r!==N&&(r=N,c(r.object)),D=d(w,I,R,F),D&&m(w,I,R,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,y(w,C,R,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function f(w){return n.deleteVertexArray(w)}function h(w,C,R,I){let F=I.wireframe===!0,D=i[C.id];D===void 0&&(D={},i[C.id]=D);let N=w.isInstancedMesh===!0?w.id:0,H=D[N];H===void 0&&(H={},D[N]=H);let j=H[R.id];j===void 0&&(j={},H[R.id]=j);let q=j[F];return q===void 0&&(q=u(l()),j[F]=q),q}function u(w){let C=[],R=[],I=[];for(let F=0;F<t;F++)C[F]=0,R[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:I,object:w,attributes:{},index:null}}function d(w,C,R,I){let F=r.attributes,D=C.attributes,N=0,H=R.getAttributes();for(let j in H)if(H[j].location>=0){let $=F[j],Q=D[j];if(Q===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function m(w,C,R,I){let F={},D=C.attributes,N=0,H=R.getAttributes();for(let j in H)if(H[j].location>=0){let $=D[j];$===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&($=w.instanceColor));let Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),F[j]=Q,N++}r.attributes=F,r.attributesNum=N,r.index=I}function x(){let w=r.newAttributes;for(let C=0,R=w.length;C<R;C++)w[C]=0}function g(w){p(w,0)}function p(w,C){let R=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;R[w]=1,I[w]===0&&(n.enableVertexAttribArray(w),I[w]=1),F[w]!==C&&(n.vertexAttribDivisor(w,C),F[w]=C)}function v(){let w=r.newAttributes,C=r.enabledAttributes;for(let R=0,I=C.length;R<I;R++)C[R]!==w[R]&&(n.disableVertexAttribArray(R),C[R]=0)}function b(w,C,R,I,F,D,N){N===!0?n.vertexAttribIPointer(w,C,R,F,D):n.vertexAttribPointer(w,C,R,I,F,D)}function y(w,C,R,I){x();let F=I.attributes,D=R.getAttributes(),N=C.defaultAttributeValues;for(let H in D){let j=D[H];if(j.location>=0){let q=F[H];if(q===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){let $=q.normalized,Q=q.itemSize,K=e.get(q);if(K===void 0)continue;let ie=K.buffer,pe=K.type,Z=K.bytesPerElement,X=pe===n.INT||pe===n.UNSIGNED_INT||q.gpuType===yf;if(q.isInterleavedBufferAttribute){let G=q.data,oe=G.stride,ce=q.offset;if(G.isInstancedInterleavedBuffer){for(let te=0;te<j.locationSize;te++)p(j.location+te,G.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let te=0;te<j.locationSize;te++)g(j.location+te);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let te=0;te<j.locationSize;te++)b(j.location+te,Q/j.locationSize,pe,$,oe*Z,(ce+Q/j.locationSize*te)*Z,X)}else{if(q.isInstancedBufferAttribute){for(let G=0;G<j.locationSize;G++)p(j.location+G,q.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let G=0;G<j.locationSize;G++)g(j.location+G);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let G=0;G<j.locationSize;G++)b(j.location+G,Q/j.locationSize,pe,$,Q*Z,Q/j.locationSize*G*Z,X)}}else if(N!==void 0){let $=N[H];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(j.location,$);break;case 3:n.vertexAttrib3fv(j.location,$);break;case 4:n.vertexAttrib4fv(j.location,$);break;default:n.vertexAttrib1fv(j.location,$)}}}}v()}function S(){A();for(let w in i){let C=i[w];for(let R in C){let I=C[R];for(let F in I){let D=I[F];for(let N in D)f(D[N].object),delete D[N];delete I[F]}}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let R in C){let I=C[R];for(let F in I){let D=I[F];for(let N in D)f(D[N].object),delete D[N];delete I[F]}}delete i[w.id]}function T(w){for(let C in i){let R=i[C];for(let I in R){let F=R[I];if(F[w.id]===void 0)continue;let D=F[w.id];for(let N in D)f(D[N].object),delete D[N];delete F[w.id]}}}function _(w){for(let C in i){let R=i[C],I=w.isInstancedMesh===!0?w.id:0,F=R[I];if(F!==void 0){for(let D in F){let N=F[D];for(let H in N)f(N[H].object),delete N[H];delete F[D]}delete R[I],Object.keys(R).length===0&&delete i[C]}}}function A(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function nb(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function a(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function o(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,i,1)}function l(c,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let x=0;x<h;x++)m+=f[x]*u[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ib(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Qn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let _=T===ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==di&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wi&&!_)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(nt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:M}}function sb(n){let e=this,t=null,i=0,s=!1,r=!1,a=new as,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let v=r?0:i,b=v*4,y=p.clippingState||null;l.value=y,y=f(m,u,b,d);for(let S=0;S!==b;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=d;b!==x;++b,y+=4)a.copy(h[b]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var hr=4,fg=[.125,.215,.35,.446,.526,.582],na=20,rb=256,_l=new Jr,hg=new yt,Nd=null,Od=0,Bd=0,zd=!1,ab=new B,ch=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ab}=r;Nd=this._renderer.getRenderTarget(),Od=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Nd,Od,Bd),this._renderer.xr.enabled=zd,e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===Kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nd=this._renderer.getRenderTarget(),Od=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:ms,format:Qn,colorSpace:Vr,depthBuffer:!1},s=ug(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ug(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ob(r)),this._blurMaterial=cb(r,e,t),this._ggxMaterial=lb(r,e,t)}return s}_compileMaterial(e){let t=new Ct(new Wn,e);this._renderer.compile(t,_l)}_sceneToCubeUV(e,t,i,s,r){let l=new kn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hg),h.toneMapping=Wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ct(new Si,new hn({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(hg),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[b]));let S=this._cubeSize;$a(s,y*S,b>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(x,l),h.render(e,l)}h.toneMapping=d,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===cr||e.mapping===Kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;$a(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,_l)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-f*f),u=0+c*1.25,d=h*u,{_lodMax:m}=this,x=this._sizeLods[i],g=3*x*(i>m-hr?i-m+hr:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,$a(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,_l),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-i,$a(e,g,p,3*x,2*x),s.setRenderTarget(e),s.render(o,_l)}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");let f=3,h=this._lodMeshes[s];h.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*na-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):na;g>na&&nt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${na}`);let p=[],v=0;for(let T=0;T<na;++T){let _=T/x,A=Math.exp(-_*_/2);p.push(A),T===0?v+=A:T<g&&(v+=2*A)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-i;let y=this._sizeLods[s],S=3*y*(s>b-hr?s-b+hr:0),M=4*(this._cubeSize-y);$a(t,S,M,3*y,2*y),l.setRenderTarget(t),l.render(h,_l)}};function ob(n){let e=[],t=[],i=[],s=n,r=n-hr+1+fg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-hr?l=fg[a-n+hr-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),b=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let M=0;M<d;M++){let T=M%3*2/3-1,_=M>2?0:-1,A=[T,_,0,T+2/3,_,0,T+2/3,_+1,0,T,_,0,T+2/3,_+1,0,T,_+1,0];v.set(A,x*m*M),b.set(u,g*m*M);let P=[M,M,M,M,M,M];y.set(P,p*m*M)}let S=new Wn;S.setAttribute("position",new jn(v,x)),S.setAttribute("uv",new jn(b,g)),S.setAttribute("faceIndex",new jn(y,p)),i.push(new Ct(S,null)),s>hr&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function ug(n,e,t){let i=new Hn(n,e,t);return i.texture.mapping=dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $a(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function lb(n,e,t){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function cb(n,e,t){let i=new Float32Array(na),s=new B(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:na,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function dg(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function pg(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}var fh=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:ds});r.uniforms.tEquirect.value=t;let a=new Ct(s,r),o=t.minFilter;return t.minFilter===ps&&(t.minFilter=fn),new mf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function fb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===xf||d===vf)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new fh(m.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,m=d===xf||d===vf,x=d===cr||d===Kr;if(m||x){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new ch(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new ch(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===xf?u.mapping=cr:d===vf&&(u.mapping=Kr),u}function l(u){let d=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function hb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xo("WebGLRenderer: "+i+" extension not supported."),s}}}function ub(n,e,t,i){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,m=h.attributes.position,x=0;if(m===void 0)return;if(d!==null){let v=d.array;x=d.version;for(let b=0,y=v.length;b<y;b+=3){let S=v[b+0],M=v[b+1],T=v[b+2];u.push(S,M,M,T,T,S)}}else{let v=m.array;x=m.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let S=b+0,M=b+1,T=b+2;u.push(S,M,M,T,T,S)}}let g=new(m.count>=65535?Jo:$o)(u,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function db(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*a,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(u,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*x[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function pb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mb(n,e,t){let i=new WeakMap,s=new qt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let A=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*h),T=new Yo(M,y,S,h);T.type=wi,T.needsUpdate=!0;let _=b*4;for(let P=0;P<h;P++){let w=g[P],C=p[P],R=v[P],I=y*S*4*P;for(let F=0;F<w.count;F++){let D=F*_;d===!0&&(s.fromBufferAttribute(w,F),M[I+D+0]=s.x,M[I+D+1]=s.y,M[I+D+2]=s.z,M[I+D+3]=0),m===!0&&(s.fromBufferAttribute(C,F),M[I+D+4]=s.x,M[I+D+5]=s.y,M[I+D+6]=s.z,M[I+D+7]=0),x===!0&&(s.fromBufferAttribute(R,F),M[I+D+8]=s.x,M[I+D+9]=s.y,M[I+D+10]=s.z,M[I+D+11]=R.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new Le(y,S)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function gb(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var xb={[gd]:"LINEAR_TONE_MAPPING",[xd]:"REINHARD_TONE_MAPPING",[vd]:"CINEON_TONE_MAPPING",[_d]:"ACES_FILMIC_TONE_MAPPING",[bd]:"AGX_TONE_MAPPING",[Md]:"NEUTRAL_TONE_MAPPING",[yd]:"CUSTOM_TONE_MAPPING"};function vb(n,e,t,i,s){let r=new Hn(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),a=new Hn(e,t,{type:ms,depthBuffer:!1,stencilBuffer:!1}),o=new Wn;o.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let l=new tf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ct(o,l),f=new Jr(-1,1,1,-1,0,1),h=null,u=null,d=!1,m,x=null,g=[],p=!1;this.setSize=function(v,b){r.setSize(v,b),a.setSize(v,b);for(let y=0;y<g.length;y++){let S=g[y];S.setSize&&S.setSize(v,b)}},this.setEffects=function(v){g=v,p=g.length>0&&g[0].isRenderPass===!0;let b=r.width,y=r.height;for(let S=0;S<g.length;S++){let M=g[S];M.setSize&&M.setSize(b,y)}},this.begin=function(v,b){if(d||v.toneMapping===Wi&&g.length===0)return!1;if(x=b,b!==null){let y=b.width,S=b.height;(r.width!==y||r.height!==S)&&this.setSize(y,S)}return p===!1&&v.setRenderTarget(r),m=v.toneMapping,v.toneMapping=Wi,!0},this.hasRenderPass=function(){return p},this.end=function(v,b){v.toneMapping=m,d=!0;let y=r,S=a;for(let M=0;M<g.length;M++){let T=g[M];if(T.enabled!==!1&&(T.render(v,S,y,b),T.needsSwap!==!1)){let _=y;y=S,S=_}}if(h!==v.outputColorSpace||u!==v.toneMapping){h=v.outputColorSpace,u=v.toneMapping,l.defines={},St.getTransfer(h)===Lt&&(l.defines.SRGB_TRANSFER="");let M=xb[u];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(x),v.render(c,f),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Dg=new Gn,Hd=new us(1,1),Fg=new Yo,Ug=new Yc,kg=new Qo,mg=[],gg=[],xg=new Float32Array(16),vg=new Float32Array(9),_g=new Float32Array(4);function Ka(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mg[s];if(r===void 0&&(r=new Float32Array(s),mg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dh(n,e){let t=gg[e];t===void 0&&(t=new Int32Array(e),gg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _b(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function Sb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;_g.set(i),n.uniformMatrix2fv(this.addr,!1,_g),pn(t,i)}}function wb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;vg.set(i),n.uniformMatrix3fv(this.addr,!1,vg),pn(t,i)}}function Tb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;xg.set(i),n.uniformMatrix4fv(this.addr,!1,xg),pn(t,i)}}function Ab(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function Pb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function Fb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hd.compareFunction=t.isReversedDepthBuffer()?ah:rh,r=Hd):r=Dg,t.setTexture2D(e||r,s)}function Ub(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ug,s)}function kb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||kg,s)}function Nb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fg,s)}function Ob(n){switch(n){case 5126:return _b;case 35664:return yb;case 35665:return bb;case 35666:return Mb;case 35674:return Sb;case 35675:return wb;case 35676:return Tb;case 5124:case 35670:return Ab;case 35667:case 35671:return Eb;case 35668:case 35672:return Cb;case 35669:case 35673:return Rb;case 5125:return Pb;case 36294:return Ib;case 36295:return Lb;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Fb;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return kb;case 36289:case 36303:case 36311:case 36292:return Nb}}function Bb(n,e){n.uniform1fv(this.addr,e)}function zb(n,e){let t=Ka(e,this.size,2);n.uniform2fv(this.addr,t)}function Vb(n,e){let t=Ka(e,this.size,3);n.uniform3fv(this.addr,t)}function Gb(n,e){let t=Ka(e,this.size,4);n.uniform4fv(this.addr,t)}function Hb(n,e){let t=Ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wb(n,e){let t=Ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qb(n,e){let t=Ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xb(n,e){n.uniform1iv(this.addr,e)}function Yb(n,e){n.uniform2iv(this.addr,e)}function Zb(n,e){n.uniform3iv(this.addr,e)}function $b(n,e){n.uniform4iv(this.addr,e)}function Jb(n,e){n.uniform1uiv(this.addr,e)}function Kb(n,e){n.uniform2uiv(this.addr,e)}function jb(n,e){n.uniform3uiv(this.addr,e)}function Qb(n,e){n.uniform4uiv(this.addr,e)}function e2(n,e,t){let i=this.cache,s=e.length,r=dh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hd:a=Dg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function t2(n,e,t){let i=this.cache,s=e.length,r=dh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ug,r[a])}function n2(n,e,t){let i=this.cache,s=e.length,r=dh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kg,r[a])}function i2(n,e,t){let i=this.cache,s=e.length,r=dh(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fg,r[a])}function s2(n){switch(n){case 5126:return Bb;case 35664:return zb;case 35665:return Vb;case 35666:return Gb;case 35674:return Hb;case 35675:return Wb;case 35676:return qb;case 5124:case 35670:return Xb;case 35667:case 35671:return Yb;case 35668:case 35672:return Zb;case 35669:case 35673:return $b;case 5125:return Jb;case 36294:return Kb;case 36295:return jb;case 36296:return Qb;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}var Wd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ob(t.type)}},qd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s2(t.type)}},Xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Vd=/(\w+)(\])?(\[|\.)?/g;function yg(n,e){n.seq.push(e),n.map[e.id]=e}function r2(n,e,t){let i=n.name,s=i.length;for(Vd.lastIndex=0;;){let r=Vd.exec(i),a=Vd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yg(t,c===void 0?new Wd(o,n,e):new qd(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Xd(o),yg(t,h)),t=h}}}var Ja=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);r2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function bg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var a2=37297,o2=0;function l2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Mg=new ht;function c2(n){St._getMatrix(Mg,St.workingColorSpace,n);let e=`mat3( ${Mg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Ho:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+l2(n.getShaderSource(e),o)}else return r}function f2(n,e){let t=c2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var h2={[gd]:"Linear",[xd]:"Reinhard",[vd]:"Cineon",[_d]:"ACESFilmic",[bd]:"AgX",[Md]:"Neutral",[yd]:"Custom"};function u2(n,e){let t=h2[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lh=new B;function d2(){St.getLuminanceCoefficients(lh);let n=lh.x.toFixed(4),e=lh.y.toFixed(4),t=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function m2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function bl(n){return n!==""}function wg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(n){return n.replace(x2,_2)}var v2=new Map;function _2(n,e){let t=dt[e];if(t===void 0){let i=v2.get(e);if(i!==void 0)t=dt[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yd(t)}var y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ag(n){return n.replace(y2,b2)}function b2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var M2={[ul]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function S2(n){return M2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w2={[cr]:"ENVMAP_TYPE_CUBE",[Kr]:"ENVMAP_TYPE_CUBE",[dl]:"ENVMAP_TYPE_CUBE_UV"};function T2(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":w2[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var A2={[Kr]:"ENVMAP_MODE_REFRACTION"};function E2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":A2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C2={[md]:"ENVMAP_BLENDING_MULTIPLY",[V0]:"ENVMAP_BLENDING_MIX",[G0]:"ENVMAP_BLENDING_ADD"};function R2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":C2[n.combine]||"ENVMAP_BLENDING_NONE"}function P2(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function I2(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=S2(t),c=T2(t),f=E2(t),h=R2(t),u=P2(t),d=p2(t),m=m2(r),x=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bl).join(`
`),p.length>0&&(p+=`
`)):(g=[Eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),p=[Eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?u2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,f2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bl).join(`
`)),a=Yd(a),a=wg(a,t),a=Tg(a,t),o=Yd(o),o=wg(o,t),o=Tg(o,t),a=Ag(a),o=Ag(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+g+a,y=v+p+o,S=bg(s,s.VERTEX_SHADER,b),M=bg(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(w){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(M)||"",F=C.trim(),D=R.trim(),N=I.trim(),H=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,M);else{let q=Sg(s,S,"vertex"),$=Sg(s,M,"fragment");et("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+q+`
`+$)}else F!==""?nt("WebGLProgram: Program Info Log:",F):(D===""||N==="")&&(j=!1);j&&(w.diagnostics={runnable:H,programLog:F,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(S),s.deleteShader(M),_=new Ja(s,x),A=g2(s,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,a2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var L2=0,Zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $d(e),t.set(e,i)),i}},$d=class{constructor(e){this.id=L2++,this.code=e,this.usedTimes=0}};function D2(n,e,t,i,s,r){let a=new Zo,o=new Zd,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,A,P,w,C){let R=w.fog,I=C.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||F,D),H=N&&N.mapping===dl?N.image.height:null,j=d[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=q!==void 0?q.length:0,Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let K,ie,pe,Z;if(j){let Ft=xs[j];K=Ft.vertexShader,ie=Ft.fragmentShader}else K=_.vertexShader,ie=_.fragmentShader,o.update(_),pe=o.getVertexShaderID(_),Z=o.getFragmentShaderID(_);let X=n.getRenderTarget(),G=n.state.buffers.depth.getReversed(),oe=C.isInstancedMesh===!0,ce=C.isBatchedMesh===!0,te=!!_.map,Ne=!!_.matcap,_e=!!N,fe=!!_.aoMap,he=!!_.lightMap,re=!!_.bumpMap,ue=!!_.normalMap,O=!!_.displacementMap,Ce=!!_.emissiveMap,ge=!!_.metalnessMap,De=!!_.roughnessMap,ye=_.anisotropy>0,k=_.clearcoat>0,E=_.dispersion>0,W=_.iridescence>0,se=_.sheen>0,xe=_.transmission>0,le=ye&&!!_.anisotropyMap,Ve=k&&!!_.clearcoatMap,Se=k&&!!_.clearcoatNormalMap,Ze=k&&!!_.clearcoatRoughnessMap,Ae=W&&!!_.iridescenceMap,ve=W&&!!_.iridescenceThicknessMap,me=se&&!!_.sheenColorMap,Ee=se&&!!_.sheenRoughnessMap,ze=!!_.specularMap,Ie=!!_.specularColorMap,st=!!_.specularIntensityMap,Y=xe&&!!_.transmissionMap,we=xe&&!!_.thicknessMap,Te=!!_.gradientMap,We=!!_.alphaMap,be=_.alphaTest>0,de=!!_.alphaHash,qe=!!_.extensions,ot=Wi;_.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Vt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:K,fragmentShader:ie,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:ce,batchingColor:ce&&C._colorsTexture!==null,instancing:oe,instancingColor:oe&&C.instanceColor!==null,instancingMorph:oe&&C.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Vr,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:Ne,envMap:_e,envMapMode:_e&&N.mapping,envMapCubeUVHeight:H,aoMap:fe,lightMap:he,bumpMap:re,normalMap:ue,displacementMap:O,emissiveMap:Ce,normalMapObjectSpace:ue&&_.normalMapType===X0,normalMapTangentSpace:ue&&_.normalMapType===q0,metalnessMap:ge,roughnessMap:De,anisotropy:ye,anisotropyMap:le,clearcoat:k,clearcoatMap:Ve,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ze,dispersion:E,iridescence:W,iridescenceMap:Ae,iridescenceThicknessMap:ve,sheen:se,sheenColorMap:me,sheenRoughnessMap:Ee,specularMap:ze,specularColorMap:Ie,specularIntensityMap:st,transmission:xe,transmissionMap:Y,thicknessMap:we,gradientMap:Te,opaque:_.transparent===!1&&_.blending===Or&&_.alphaToCoverage===!1,alphaMap:We,alphaTest:be,alphaHash:de,combine:_.combine,mapUv:te&&m(_.map.channel),aoMapUv:fe&&m(_.aoMap.channel),lightMapUv:he&&m(_.lightMap.channel),bumpMapUv:re&&m(_.bumpMap.channel),normalMapUv:ue&&m(_.normalMap.channel),displacementMapUv:O&&m(_.displacementMap.channel),emissiveMapUv:Ce&&m(_.emissiveMap.channel),metalnessMapUv:ge&&m(_.metalnessMap.channel),roughnessMapUv:De&&m(_.roughnessMap.channel),anisotropyMapUv:le&&m(_.anisotropyMap.channel),clearcoatMapUv:Ve&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(_.sheenRoughnessMap.channel),specularMapUv:ze&&m(_.specularMap.channel),specularColorMapUv:Ie&&m(_.specularColorMap.channel),specularIntensityMapUv:st&&m(_.specularIntensityMap.channel),transmissionMapUv:Y&&m(_.transmissionMap.channel),thicknessMapUv:we&&m(_.thicknessMap.channel),alphaMapUv:We&&m(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||ye),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(te||We),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:G,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Q,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&St.getTransfer(_.map.colorSpace)===Lt,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&St.getTransfer(_.emissiveMap.colorSpace)===Lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===un,flipSided:_.side===qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function g(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)A.push(P),A.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(A,_),v(A,_),A.push(n.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function p(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function v(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),_.push(a.mask)}function b(_){let A=d[_.type],P;if(A){let w=xs[A];P=lg.clone(w.uniforms)}else P=_.uniforms;return P}function y(_,A){let P=f.get(A);return P!==void 0?++P.usedTimes:(P=new I2(n,A,_,s),c.push(P),f.set(A,P)),P}function S(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:b,acquireProgram:y,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:T}}function F2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function U2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,x,g,p){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},n[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=p),e++,v}function l(u,d,m,x,g,p){let v=o(u,d,m,x,g,p);m.transmission>0?i.push(v):m.transparent===!0?s.push(v):t.push(v)}function c(u,d,m,x,g,p){let v=o(u,d,m,x,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function f(u,d){t.length>1&&t.sort(u||U2),i.length>1&&i.sort(d||Cg),s.length>1&&s.sort(d||Cg)}function h(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function k2(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Rg,n.set(i,[a])):s>=r.length?(a=new Rg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function N2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new yt};break;case"SpotLight":t={position:new B,direction:new B,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function O2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var B2=0;function z2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function V2(n){let e=new N2,t=O2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Ot,a=new Ot;function o(c){let f=0,h=0,u=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,b=0,y=0,S=0,M=0,T=0;c.sort(z2);for(let A=0,P=c.length;A<P;A++){let w=c[A],C=w.color,R=w.intensity,I=w.distance,F=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===jr?F=w.shadow.map.texture:F=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)f+=C.r*R,h+=C.g*R,u+=C.b*R;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],R);T++}else if(w.isDirectionalLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let N=w.shadow,H=t.get(w);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=w.shadow.matrix,v++}i.directional[d]=D,d++}else if(w.isSpotLight){let D=e.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(C).multiplyScalar(R),D.distance=I,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[x]=D;let N=w.shadow;if(w.map&&(i.spotLightMap[S]=w.map,S++,N.updateMatrices(w),w.castShadow&&M++),i.spotLightMatrix[x]=N.matrix,w.castShadow){let H=t.get(w);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=F,y++}x++}else if(w.isRectAreaLight){let D=e.get(w);D.color.copy(C).multiplyScalar(R),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=D,g++}else if(w.isPointLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){let N=w.shadow,H=t.get(w);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,H.shadowCameraNear=N.camera.near,H.shadowCameraFar=N.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=w.shadow.matrix,b++}i.point[m]=D,m++}else if(w.isHemisphereLight){let D=e.get(w);D.skyColor.copy(w.color).multiplyScalar(R),D.groundColor.copy(w.groundColor).multiplyScalar(R),i.hemi[p]=D,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let _=i.hash;(_.directionalLength!==d||_.pointLength!==m||_.spotLength!==x||_.rectAreaLength!==g||_.hemiLength!==p||_.numDirectionalShadows!==v||_.numPointShadows!==b||_.numSpotShadows!==y||_.numSpotMaps!==S||_.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,_.directionalLength=d,_.pointLength=m,_.spotLength=x,_.rectAreaLength=g,_.hemiLength=p,_.numDirectionalShadows=v,_.numPointShadows=b,_.numSpotShadows=y,_.numSpotMaps=S,_.numLightProbes=T,i.version=B2++)}function l(c,f){let h=0,u=0,d=0,m=0,x=0,g=f.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let b=c[p];if(b.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(b.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Pg(n){let e=new V2(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function G2(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Pg(n),e.set(s,[o])):r>=a.length?(o=new Pg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W2=`uniform sampler2D shadow_pass;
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
}`,q2=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],X2=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ig=new Ot,yl=new B,Gd=new B;function Y2(n,e,t){let i=new jo,s=new Le,r=new Le,a=new qt,o=new nf,l=new sf,c={},f=t.maxTextureSize,h={[Ds]:qn,[qn]:Ds,[un]:un},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:H2,fragmentShader:W2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Wn;m.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ul;let p=this.type;this.render=function(M,T,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===M0&&(nt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ul);let A=n.getRenderTarget(),P=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),C=n.state;C.setBlending(ds),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=p!==this.type;R&&T.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=M.length;I<F;I++){let D=M[I],N=D.shadow;if(N===void 0){nt("WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();s.multiply(H),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,N.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=j,N.map===null||R===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===qa){if(D.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Hn(s.x,s.y,{format:jr,type:ms,minFilter:fn,magFilter:fn,generateMipmaps:!1}),N.map.texture.name=D.name+".shadowMap",N.map.depthTexture=new us(s.x,s.y,wi),N.map.depthTexture.name=D.name+".shadowMapDepth",N.map.depthTexture.format=ls,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_n,N.map.depthTexture.magFilter=_n}else D.isPointLight?(N.map=new fh(s.x),N.map.depthTexture=new $c(s.x,pi)):(N.map=new Hn(s.x,s.y),N.map.depthTexture=new us(s.x,s.y,pi)),N.map.depthTexture.name=D.name+".shadowMap",N.map.depthTexture.format=ls,this.type===ul?(N.map.depthTexture.compareFunction=j?ah:rh,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_n,N.map.depthTexture.magFilter=_n);N.camera.updateProjectionMatrix()}let q=N.map.isWebGLCubeRenderTarget?6:1;for(let $=0;$<q;$++){if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,$),n.clear();else{$===0&&(n.setRenderTarget(N.map),n.clear());let Q=N.getViewport($);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),C.viewport(a)}if(D.isPointLight){let Q=N.camera,K=N.matrix,ie=D.distance||Q.far;ie!==Q.far&&(Q.far=ie,Q.updateProjectionMatrix()),yl.setFromMatrixPosition(D.matrixWorld),Q.position.copy(yl),Gd.copy(Q.position),Gd.add(q2[$]),Q.up.copy(X2[$]),Q.lookAt(Gd),Q.updateMatrixWorld(),K.makeTranslation(-yl.x,-yl.y,-yl.z),Ig.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Ig,Q.coordinateSystem,Q.reversedDepth)}else N.updateMatrices(D);i=N.getFrustum(),y(T,_,N.camera,D,this.type)}N.isPointLightShadow!==!0&&this.type===qa&&v(N,_),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(A,P,w)};function v(M,T){let _=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Hn(s.x,s.y,{format:jr,type:ms})),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,_,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,_,d,x,null)}function b(M,T,_,A){let P=null,w=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)P=w;else if(P=_.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=P.uuid,R=T.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let F=I[R];F===void 0&&(F=P.clone(),I[R]=F,T.addEventListener("dispose",S)),P=F}if(P.visible=T.visible,P.wireframe=T.wireframe,A===qa?P.side=T.shadowSide!==null?T.shadowSide:T.side:P.side=T.shadowSide!==null?T.shadowSide:h[T.side],P.alphaMap=T.alphaMap,P.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,P.map=T.map,P.clipShadows=T.clipShadows,P.clippingPlanes=T.clippingPlanes,P.clipIntersection=T.clipIntersection,P.displacementMap=T.displacementMap,P.displacementScale=T.displacementScale,P.displacementBias=T.displacementBias,P.wireframeLinewidth=T.wireframeLinewidth,P.linewidth=T.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let C=n.properties.get(P);C.light=_}return P}function y(M,T,_,A,P){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===qa)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let R=e.update(M),I=M.material;if(Array.isArray(I)){let F=R.groups;for(let D=0,N=F.length;D<N;D++){let H=F[D],j=I[H.materialIndex];if(j&&j.visible){let q=b(M,j,A,P);M.onBeforeShadow(n,M,T,_,R,q,H),n.renderBufferDirect(_,null,R,q,M,H),M.onAfterShadow(n,M,T,_,R,q,H)}}}else if(I.visible){let F=b(M,I,A,P);M.onBeforeShadow(n,M,T,_,R,F,null),n.renderBufferDirect(_,null,R,F,M,null),M.onAfterShadow(n,M,T,_,R,F,null)}}let C=M.children;for(let R=0,I=C.length;R<I;R++)y(C[R],T,_,A,P)}function S(M){M.target.removeEventListener("dispose",S);for(let _ in c){let A=c[_],P=M.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function Z2(n,e){function t(){let Y=!1,we=new qt,Te=null,We=new qt(0,0,0,0);return{setMask:function(be){Te!==be&&!Y&&(n.colorMask(be,be,be,be),Te=be)},setLocked:function(be){Y=be},setClear:function(be,de,qe,ot,Vt){Vt===!0&&(be*=ot,de*=ot,qe*=ot),we.set(be,de,qe,ot),We.equals(we)===!1&&(n.clearColor(be,de,qe,ot),We.copy(we))},reset:function(){Y=!1,Te=null,We.set(-1,0,0,0)}}}function i(){let Y=!1,we=!1,Te=null,We=null,be=null;return{setReversed:function(de){if(we!==de){let qe=e.get("EXT_clip_control");de?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),we=de;let ot=be;be=null,this.setClear(ot)}},getReversed:function(){return we},setTest:function(de){de?X(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(de){Te!==de&&!Y&&(n.depthMask(de),Te=de)},setFunc:function(de){if(we&&(de=ng[de]),We!==de){switch(de){case Uc:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case Nc:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case Oc:n.depthFunc(n.EQUAL);break;case Bc:n.depthFunc(n.GEQUAL);break;case zc:n.depthFunc(n.GREATER);break;case Vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}We=de}},setLocked:function(de){Y=de},setClear:function(de){be!==de&&(be=de,we&&(de=1-de),n.clearDepth(de))},reset:function(){Y=!1,Te=null,We=null,be=null,we=!1}}}function s(){let Y=!1,we=null,Te=null,We=null,be=null,de=null,qe=null,ot=null,Vt=null;return{setTest:function(Ft){Y||(Ft?X(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(Ft){we!==Ft&&!Y&&(n.stencilMask(Ft),we=Ft)},setFunc:function(Ft,_s,ys){(Te!==Ft||We!==_s||be!==ys)&&(n.stencilFunc(Ft,_s,ys),Te=Ft,We=_s,be=ys)},setOp:function(Ft,_s,ys){(de!==Ft||qe!==_s||ot!==ys)&&(n.stencilOp(Ft,_s,ys),de=Ft,qe=_s,ot=ys)},setLocked:function(Ft){Y=Ft},setClear:function(Ft){Vt!==Ft&&(n.clearStencil(Ft),Vt=Ft)},reset:function(){Y=!1,we=null,Te=null,We=null,be=null,de=null,qe=null,ot=null,Vt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,b=null,y=null,S=null,M=null,T=new yt(0,0,0),_=0,A=!1,P=null,w=null,C=null,R=null,I=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,N=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(H)[1]),D=N>=1):H.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),D=N>=2);let j=null,q={},$=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),K=new qt().fromArray($),ie=new qt().fromArray(Q);function pe(Y,we,Te,We){let be=new Uint8Array(4),de=n.createTexture();n.bindTexture(Y,de),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<Te;qe++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,We,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(we+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return de}let Z={};Z[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(n.DEPTH_TEST),a.setFunc(Br),re(!1),ue(hd),X(n.CULL_FACE),fe(ds);function X(Y){f[Y]!==!0&&(n.enable(Y),f[Y]=!0)}function G(Y){f[Y]!==!1&&(n.disable(Y),f[Y]=!1)}function oe(Y,we){return h[Y]!==we?(n.bindFramebuffer(Y,we),h[Y]=we,Y===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=we),Y===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=we),!0):!1}function ce(Y,we){let Te=d,We=!1;if(Y){Te=u.get(we),Te===void 0&&(Te=[],u.set(we,Te));let be=Y.textures;if(Te.length!==be.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let de=0,qe=be.length;de<qe;de++)Te[de]=n.COLOR_ATTACHMENT0+de;Te.length=be.length,We=!0}}else Te[0]!==n.BACK&&(Te[0]=n.BACK,We=!0);We&&n.drawBuffers(Te)}function te(Y){return m!==Y?(n.useProgram(Y),m=Y,!0):!1}let Ne={[ir]:n.FUNC_ADD,[w0]:n.FUNC_SUBTRACT,[T0]:n.FUNC_REVERSE_SUBTRACT};Ne[A0]=n.MIN,Ne[E0]=n.MAX;let _e={[C0]:n.ZERO,[R0]:n.ONE,[P0]:n.SRC_COLOR,[Dc]:n.SRC_ALPHA,[k0]:n.SRC_ALPHA_SATURATE,[F0]:n.DST_COLOR,[L0]:n.DST_ALPHA,[I0]:n.ONE_MINUS_SRC_COLOR,[Fc]:n.ONE_MINUS_SRC_ALPHA,[U0]:n.ONE_MINUS_DST_COLOR,[D0]:n.ONE_MINUS_DST_ALPHA,[N0]:n.CONSTANT_COLOR,[O0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[z0]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(Y,we,Te,We,be,de,qe,ot,Vt,Ft){if(Y===ds){x===!0&&(G(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),Y!==S0){if(Y!==g||Ft!==A){if((p!==ir||y!==ir)&&(n.blendEquation(n.FUNC_ADD),p=ir,y=ir),Ft)switch(Y){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ud:n.blendFunc(n.ONE,n.ONE);break;case dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ud:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case dd:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pd:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",Y);break}v=null,b=null,S=null,M=null,T.set(0,0,0),_=0,g=Y,A=Ft}return}be=be||we,de=de||Te,qe=qe||We,(we!==p||be!==y)&&(n.blendEquationSeparate(Ne[we],Ne[be]),p=we,y=be),(Te!==v||We!==b||de!==S||qe!==M)&&(n.blendFuncSeparate(_e[Te],_e[We],_e[de],_e[qe]),v=Te,b=We,S=de,M=qe),(ot.equals(T)===!1||Vt!==_)&&(n.blendColor(ot.r,ot.g,ot.b,Vt),T.copy(ot),_=Vt),g=Y,A=!1}function he(Y,we){Y.side===un?G(n.CULL_FACE):X(n.CULL_FACE);let Te=Y.side===qn;we&&(Te=!Te),re(Te),Y.blending===Or&&Y.transparent===!1?fe(ds):fe(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let We=Y.stencilWrite;o.setTest(We),We&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ce(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(Y){P!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),P=Y)}function ue(Y){Y!==y0?(X(n.CULL_FACE),Y!==w&&(Y===hd?n.cullFace(n.BACK):Y===b0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),w=Y}function O(Y){Y!==C&&(D&&n.lineWidth(Y),C=Y)}function Ce(Y,we,Te){Y?(X(n.POLYGON_OFFSET_FILL),(R!==we||I!==Te)&&(R=we,I=Te,a.getReversed()&&(we=-we),n.polygonOffset(we,Te))):G(n.POLYGON_OFFSET_FILL)}function ge(Y){Y?X(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function De(Y){Y===void 0&&(Y=n.TEXTURE0+F-1),j!==Y&&(n.activeTexture(Y),j=Y)}function ye(Y,we,Te){Te===void 0&&(j===null?Te=n.TEXTURE0+F-1:Te=j);let We=q[Te];We===void 0&&(We={type:void 0,texture:void 0},q[Te]=We),(We.type!==Y||We.texture!==we)&&(j!==Te&&(n.activeTexture(Te),j=Te),n.bindTexture(Y,we||Z[Y]),We.type=Y,We.texture=we)}function k(){let Y=q[j];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(Y){et("WebGLState:",Y)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(Y){et("WebGLState:",Y)}}function se(){try{n.texSubImage2D(...arguments)}catch(Y){et("WebGLState:",Y)}}function xe(){try{n.texSubImage3D(...arguments)}catch(Y){et("WebGLState:",Y)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){et("WebGLState:",Y)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){et("WebGLState:",Y)}}function Se(){try{n.texStorage2D(...arguments)}catch(Y){et("WebGLState:",Y)}}function Ze(){try{n.texStorage3D(...arguments)}catch(Y){et("WebGLState:",Y)}}function Ae(){try{n.texImage2D(...arguments)}catch(Y){et("WebGLState:",Y)}}function ve(){try{n.texImage3D(...arguments)}catch(Y){et("WebGLState:",Y)}}function me(Y){K.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),K.copy(Y))}function Ee(Y){ie.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),ie.copy(Y))}function ze(Y,we){let Te=c.get(we);Te===void 0&&(Te=new WeakMap,c.set(we,Te));let We=Te.get(Y);We===void 0&&(We=n.getUniformBlockIndex(we,Y.name),Te.set(Y,We))}function Ie(Y,we){let We=c.get(we).get(Y);l.get(we)!==We&&(n.uniformBlockBinding(we,We,Y.__bindingPointIndex),l.set(we,We))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},j=null,q={},h={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,b=null,y=null,S=null,M=null,T=new yt(0,0,0),_=0,A=!1,P=null,w=null,C=null,R=null,I=null,K.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:G,bindFramebuffer:oe,drawBuffers:ce,useProgram:te,setBlending:fe,setMaterial:he,setFlipSided:re,setCullFace:ue,setLineWidth:O,setPolygonOffset:Ce,setScissorTest:ge,activeTexture:De,bindTexture:ye,unbindTexture:k,compressedTexImage2D:E,compressedTexImage3D:W,texImage2D:Ae,texImage3D:ve,updateUBOMapping:ze,uniformBlockBinding:Ie,texStorage2D:Se,texStorage3D:Ze,texSubImage2D:se,texSubImage3D:xe,compressedTexSubImage2D:le,compressedTexSubImage3D:Ve,scissor:me,viewport:Ee,reset:st}}function $2(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,E){return d?new OffscreenCanvas(k,E):qo("canvas")}function x(k,E,W){let se=1,xe=ye(k);if((xe.width>W||xe.height>W)&&(se=W/Math.max(xe.width,xe.height)),se<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let le=Math.floor(se*xe.width),Ve=Math.floor(se*xe.height);h===void 0&&(h=m(le,Ve));let Se=E?m(le,Ve):h;return Se.width=le,Se.height=Ve,Se.getContext("2d").drawImage(k,0,0,le,Ve),nt("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+le+"x"+Ve+")."),Se}else return"data"in k&&nt("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),k;return k}function g(k){return k.generateMipmaps}function p(k){n.generateMipmap(k)}function v(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(k,E,W,se,xe=!1){if(k!==null){if(n[k]!==void 0)return n[k];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let le=E;if(E===n.RED&&(W===n.FLOAT&&(le=n.R32F),W===n.HALF_FLOAT&&(le=n.R16F),W===n.UNSIGNED_BYTE&&(le=n.R8)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(le=n.R8UI),W===n.UNSIGNED_SHORT&&(le=n.R16UI),W===n.UNSIGNED_INT&&(le=n.R32UI),W===n.BYTE&&(le=n.R8I),W===n.SHORT&&(le=n.R16I),W===n.INT&&(le=n.R32I)),E===n.RG&&(W===n.FLOAT&&(le=n.RG32F),W===n.HALF_FLOAT&&(le=n.RG16F),W===n.UNSIGNED_BYTE&&(le=n.RG8)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(le=n.RG8UI),W===n.UNSIGNED_SHORT&&(le=n.RG16UI),W===n.UNSIGNED_INT&&(le=n.RG32UI),W===n.BYTE&&(le=n.RG8I),W===n.SHORT&&(le=n.RG16I),W===n.INT&&(le=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(le=n.RGB8UI),W===n.UNSIGNED_SHORT&&(le=n.RGB16UI),W===n.UNSIGNED_INT&&(le=n.RGB32UI),W===n.BYTE&&(le=n.RGB8I),W===n.SHORT&&(le=n.RGB16I),W===n.INT&&(le=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),W===n.UNSIGNED_INT&&(le=n.RGBA32UI),W===n.BYTE&&(le=n.RGBA8I),W===n.SHORT&&(le=n.RGBA16I),W===n.INT&&(le=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),E===n.RGBA){let Ve=xe?Ho:St.getTransfer(se);W===n.FLOAT&&(le=n.RGBA32F),W===n.HALF_FLOAT&&(le=n.RGBA16F),W===n.UNSIGNED_BYTE&&(le=Ve===Lt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(k,E){let W;return k?E===null||E===pi||E===Ya?W=n.DEPTH24_STENCIL8:E===wi?W=n.DEPTH32F_STENCIL8:E===Xa&&(W=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pi||E===Ya?W=n.DEPTH_COMPONENT24:E===wi?W=n.DEPTH_COMPONENT32F:E===Xa&&(W=n.DEPTH_COMPONENT16),W}function S(k,E){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==_n&&k.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function M(k){let E=k.target;E.removeEventListener("dispose",M),_(E),E.isVideoTexture&&f.delete(E)}function T(k){let E=k.target;E.removeEventListener("dispose",T),P(E)}function _(k){let E=i.get(k);if(E.__webglInit===void 0)return;let W=k.source,se=u.get(W);if(se){let xe=se[E.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&A(k),Object.keys(se).length===0&&u.delete(W)}i.remove(k)}function A(k){let E=i.get(k);n.deleteTexture(E.__webglTexture);let W=k.source,se=u.get(W);delete se[E.__cacheKey],a.memory.textures--}function P(k){let E=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let xe=0;xe<E.__webglFramebuffer[se].length;xe++)n.deleteFramebuffer(E.__webglFramebuffer[se][xe]);else n.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)n.deleteFramebuffer(E.__webglFramebuffer[se]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=k.textures;for(let se=0,xe=W.length;se<xe;se++){let le=i.get(W[se]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(W[se])}i.remove(k)}let w=0;function C(){w=0}function R(){let k=w;return k>=s.maxTextures&&nt("WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),w+=1,k}function I(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function F(k,E){let W=i.get(k);if(k.isVideoTexture&&ge(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&W.__version!==k.version){let se=k.image;if(se===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,k,E);return}}else k.isExternalTexture&&(W.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function D(k,E){let W=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&W.__version!==k.version){Z(W,k,E);return}else k.isExternalTexture&&(W.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function N(k,E){let W=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&W.__version!==k.version){Z(W,k,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function H(k,E){let W=i.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&W.__version!==k.version){X(W,k,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let j={[zr]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},q={[_n]:n.NEAREST,[H0]:n.NEAREST_MIPMAP_NEAREST,[pl]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[_f]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},$={[Y0]:n.NEVER,[j0]:n.ALWAYS,[Z0]:n.LESS,[rh]:n.LEQUAL,[$0]:n.EQUAL,[ah]:n.GEQUAL,[J0]:n.GREATER,[K0]:n.NOTEQUAL};function Q(k,E){if(E.type===wi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===fn||E.magFilter===_f||E.magFilter===pl||E.magFilter===ps||E.minFilter===fn||E.minFilter===_f||E.minFilter===pl||E.minFilter===ps)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,j[E.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,j[E.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,j[E.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,q[E.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,q[E.minFilter]),E.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==pl&&E.minFilter!==ps||E.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function K(k,E){let W=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",M));let se=E.source,xe=u.get(se);xe===void 0&&(xe={},u.set(se,xe));let le=I(E);if(le!==k.__cacheKey){xe[le]===void 0&&(xe[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),xe[le].usedTimes++;let Ve=xe[k.__cacheKey];Ve!==void 0&&(xe[k.__cacheKey].usedTimes--,Ve.usedTimes===0&&A(E)),k.__cacheKey=le,k.__webglTexture=xe[le].texture}return W}function ie(k,E,W){return Math.floor(Math.floor(k/W)/E)}function pe(k,E,W,se){let le=k.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,se,E.data);else{le.sort((ve,me)=>ve.start-me.start);let Ve=0;for(let ve=1;ve<le.length;ve++){let me=le[Ve],Ee=le[ve],ze=me.start+me.count,Ie=ie(Ee.start,E.width,4),st=ie(me.start,E.width,4);Ee.start<=ze+1&&Ie===st&&ie(Ee.start+Ee.count-1,E.width,4)===Ie?me.count=Math.max(me.count,Ee.start+Ee.count-me.start):(++Ve,le[Ve]=Ee)}le.length=Ve+1;let Se=n.getParameter(n.UNPACK_ROW_LENGTH),Ze=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ve=0,me=le.length;ve<me;ve++){let Ee=le[ve],ze=Math.floor(Ee.start/4),Ie=Math.ceil(Ee.count/4),st=ze%E.width,Y=Math.floor(ze/E.width),we=Ie,Te=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(n.TEXTURE_2D,0,st,Y,we,Te,W,se,E.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Z(k,E,W){let se=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=n.TEXTURE_3D);let xe=K(k,E),le=E.source;t.bindTexture(se,k.__webglTexture,n.TEXTURE0+W);let Ve=i.get(le);if(le.version!==Ve.__version||xe===!0){t.activeTexture(n.TEXTURE0+W);let Se=St.getPrimaries(St.workingColorSpace),Ze=E.colorSpace===Us?null:St.getPrimaries(E.colorSpace),Ae=E.colorSpace===Us||Se===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ve=x(E.image,!1,s.maxTextureSize);ve=De(E,ve);let me=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),ze=b(E.internalFormat,me,Ee,E.colorSpace,E.isVideoTexture);Q(se,E);let Ie,st=E.mipmaps,Y=E.isVideoTexture!==!0,we=Ve.__version===void 0||xe===!0,Te=le.dataReady,We=S(E,ve);if(E.isDepthTexture)ze=y(E.format===fr,E.type),we&&(Y?t.texStorage2D(n.TEXTURE_2D,1,ze,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,ze,ve.width,ve.height,0,me,Ee,null));else if(E.isDataTexture)if(st.length>0){Y&&we&&t.texStorage2D(n.TEXTURE_2D,We,ze,st[0].width,st[0].height);for(let be=0,de=st.length;be<de;be++)Ie=st[be],Y?Te&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Ie.width,Ie.height,me,Ee,Ie.data):t.texImage2D(n.TEXTURE_2D,be,ze,Ie.width,Ie.height,0,me,Ee,Ie.data);E.generateMipmaps=!1}else Y?(we&&t.texStorage2D(n.TEXTURE_2D,We,ze,ve.width,ve.height),Te&&pe(E,ve,me,Ee)):t.texImage2D(n.TEXTURE_2D,0,ze,ve.width,ve.height,0,me,Ee,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Y&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,ze,st[0].width,st[0].height,ve.depth);for(let be=0,de=st.length;be<de;be++)if(Ie=st[be],E.format!==Qn)if(me!==null)if(Y){if(Te)if(E.layerUpdates.size>0){let qe=kd(Ie.width,Ie.height,E.format,E.type);for(let ot of E.layerUpdates){let Vt=Ie.data.subarray(ot*qe/Ie.data.BYTES_PER_ELEMENT,(ot+1)*qe/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,ot,Ie.width,Ie.height,1,me,Vt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Ie.width,Ie.height,ve.depth,me,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,ze,Ie.width,Ie.height,ve.depth,0,Ie.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Ie.width,Ie.height,ve.depth,me,Ee,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,ze,Ie.width,Ie.height,ve.depth,0,me,Ee,Ie.data)}else{Y&&we&&t.texStorage2D(n.TEXTURE_2D,We,ze,st[0].width,st[0].height);for(let be=0,de=st.length;be<de;be++)Ie=st[be],E.format!==Qn?me!==null?Y?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,Ie.width,Ie.height,me,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,be,ze,Ie.width,Ie.height,0,Ie.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Te&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Ie.width,Ie.height,me,Ee,Ie.data):t.texImage2D(n.TEXTURE_2D,be,ze,Ie.width,Ie.height,0,me,Ee,Ie.data)}else if(E.isDataArrayTexture)if(Y){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,ze,ve.width,ve.height,ve.depth),Te)if(E.layerUpdates.size>0){let be=kd(ve.width,ve.height,E.format,E.type);for(let de of E.layerUpdates){let qe=ve.data.subarray(de*be/ve.data.BYTES_PER_ELEMENT,(de+1)*be/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,ve.width,ve.height,1,me,Ee,qe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,me,Ee,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,ve.width,ve.height,ve.depth,0,me,Ee,ve.data);else if(E.isData3DTexture)Y?(we&&t.texStorage3D(n.TEXTURE_3D,We,ze,ve.width,ve.height,ve.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,me,Ee,ve.data)):t.texImage3D(n.TEXTURE_3D,0,ze,ve.width,ve.height,ve.depth,0,me,Ee,ve.data);else if(E.isFramebufferTexture){if(we)if(Y)t.texStorage2D(n.TEXTURE_2D,We,ze,ve.width,ve.height);else{let be=ve.width,de=ve.height;for(let qe=0;qe<We;qe++)t.texImage2D(n.TEXTURE_2D,qe,ze,be,de,0,me,Ee,null),be>>=1,de>>=1}}else if(st.length>0){if(Y&&we){let be=ye(st[0]);t.texStorage2D(n.TEXTURE_2D,We,ze,be.width,be.height)}for(let be=0,de=st.length;be<de;be++)Ie=st[be],Y?Te&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,me,Ee,Ie):t.texImage2D(n.TEXTURE_2D,be,ze,me,Ee,Ie);E.generateMipmaps=!1}else if(Y){if(we){let be=ye(ve);t.texStorage2D(n.TEXTURE_2D,We,ze,be.width,be.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ee,ve)}else t.texImage2D(n.TEXTURE_2D,0,ze,me,Ee,ve);g(E)&&p(se),Ve.__version=le.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function X(k,E,W){if(E.image.length!==6)return;let se=K(k,E),xe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+W);let le=i.get(xe);if(xe.version!==le.__version||se===!0){t.activeTexture(n.TEXTURE0+W);let Ve=St.getPrimaries(St.workingColorSpace),Se=E.colorSpace===Us?null:St.getPrimaries(E.colorSpace),Ze=E.colorSpace===Us||Ve===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Ae=E.isCompressedTexture||E.image[0].isCompressedTexture,ve=E.image[0]&&E.image[0].isDataTexture,me=[];for(let de=0;de<6;de++)!Ae&&!ve?me[de]=x(E.image[de],!0,s.maxCubemapSize):me[de]=ve?E.image[de].image:E.image[de],me[de]=De(E,me[de]);let Ee=me[0],ze=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),st=b(E.internalFormat,ze,Ie,E.colorSpace),Y=E.isVideoTexture!==!0,we=le.__version===void 0||se===!0,Te=xe.dataReady,We=S(E,Ee);Q(n.TEXTURE_CUBE_MAP,E);let be;if(Ae){Y&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,st,Ee.width,Ee.height);for(let de=0;de<6;de++){be=me[de].mipmaps;for(let qe=0;qe<be.length;qe++){let ot=be[qe];E.format!==Qn?ze!==null?Y?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe,0,0,ot.width,ot.height,ze,ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe,st,ot.width,ot.height,0,ot.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe,0,0,ot.width,ot.height,ze,Ie,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe,st,ot.width,ot.height,0,ze,Ie,ot.data)}}}else{if(be=E.mipmaps,Y&&we){be.length>0&&We++;let de=ye(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,st,de.width,de.height)}for(let de=0;de<6;de++)if(ve){Y?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,me[de].width,me[de].height,ze,Ie,me[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,st,me[de].width,me[de].height,0,ze,Ie,me[de].data);for(let qe=0;qe<be.length;qe++){let Vt=be[qe].image[de].image;Y?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe+1,0,0,Vt.width,Vt.height,ze,Ie,Vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe+1,st,Vt.width,Vt.height,0,ze,Ie,Vt.data)}}else{Y?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ze,Ie,me[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,st,ze,Ie,me[de]);for(let qe=0;qe<be.length;qe++){let ot=be[qe];Y?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe+1,0,0,ze,Ie,ot.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,qe+1,st,ze,Ie,ot.image[de])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),le.__version=xe.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function G(k,E,W,se,xe,le){let Ve=r.convert(W.format,W.colorSpace),Se=r.convert(W.type),Ze=b(W.internalFormat,Ve,Se,W.colorSpace),Ae=i.get(E),ve=i.get(W);if(ve.__renderTarget=E,!Ae.__hasExternalTextures){let me=Math.max(1,E.width>>le),Ee=Math.max(1,E.height>>le);xe===n.TEXTURE_3D||xe===n.TEXTURE_2D_ARRAY?t.texImage3D(xe,le,Ze,me,Ee,E.depth,0,Ve,Se,null):t.texImage2D(xe,le,Ze,me,Ee,0,Ve,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,xe,ve.__webglTexture,0,O(E)):(xe===n.TEXTURE_2D||xe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,xe,ve.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(k,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,k),E.depthBuffer){let se=E.depthTexture,xe=se&&se.isDepthTexture?se.type:null,le=y(E.stencilBuffer,xe),Ve=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(E),le,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(E),le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ve,n.RENDERBUFFER,k)}else{let se=E.textures;for(let xe=0;xe<se.length;xe++){let le=se[xe],Ve=r.convert(le.format,le.colorSpace),Se=r.convert(le.type),Ze=b(le.internalFormat,Ve,Se,le.colorSpace);Ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(E),Ze,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(E),Ze,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ze,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(k,E,W){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=i.get(E.depthTexture);if(xe.__renderTarget=E,(!xe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),se){if(xe.__webglInit===void 0&&(xe.__webglInit=!0,E.depthTexture.addEventListener("dispose",M)),xe.__webglTexture===void 0){xe.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),Q(n.TEXTURE_CUBE_MAP,E.depthTexture);let Ae=r.convert(E.depthTexture.format),ve=r.convert(E.depthTexture.type),me;E.depthTexture.format===ls?me=n.DEPTH_COMPONENT24:E.depthTexture.format===fr&&(me=n.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,E.width,E.height,0,Ae,ve,null)}}else F(E.depthTexture,0);let le=xe.__webglTexture,Ve=O(E),Se=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,Ze=E.depthTexture.format===fr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ls)Ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ze,Se,le,0,Ve):n.framebufferTexture2D(n.FRAMEBUFFER,Ze,Se,le,0);else if(E.depthTexture.format===fr)Ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ze,Se,le,0,Ve):n.framebufferTexture2D(n.FRAMEBUFFER,Ze,Se,le,0);else throw new Error("Unknown depthTexture format")}function te(k){let E=i.get(k),W=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let se=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let xe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",xe)};se.addEventListener("dispose",xe),E.__depthDisposeCallback=xe}E.__boundDepthTexture=se}if(k.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)ce(E.__webglFramebuffer[se],k,se);else{let se=k.texture.mipmaps;se&&se.length>0?ce(E.__webglFramebuffer[0],k,0):ce(E.__webglFramebuffer,k,0)}else if(W){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=n.createRenderbuffer(),oe(E.__webglDepthbuffer[se],k,!1);else{let xe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,le)}}else{let se=k.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),oe(E.__webglDepthbuffer,k,!1);else{let xe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(k,E,W){let se=i.get(k);E!==void 0&&G(se.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&te(k)}function _e(k){let E=k.texture,W=i.get(k),se=i.get(E);k.addEventListener("dispose",T);let xe=k.textures,le=k.isWebGLCubeRenderTarget===!0,Ve=xe.length>1;if(Ve||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=E.version,a.memory.textures++),le){W.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[Se]=[];for(let Ze=0;Ze<E.mipmaps.length;Ze++)W.__webglFramebuffer[Se][Ze]=n.createFramebuffer()}else W.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Se=0;Se<E.mipmaps.length;Se++)W.__webglFramebuffer[Se]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ve)for(let Se=0,Ze=xe.length;Se<Ze;Se++){let Ae=i.get(xe[Se]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&Ce(k)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Se=0;Se<xe.length;Se++){let Ze=xe[Se];W.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Se]);let Ae=r.convert(Ze.format,Ze.colorSpace),ve=r.convert(Ze.type),me=b(Ze.internalFormat,Ae,ve,Ze.colorSpace,k.isXRRenderTarget===!0),Ee=O(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,me,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,W.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(W.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Q(n.TEXTURE_CUBE_MAP,E);for(let Se=0;Se<6;Se++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ze=0;Ze<E.mipmaps.length;Ze++)G(W.__webglFramebuffer[Se][Ze],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze);else G(W.__webglFramebuffer[Se],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Se=0,Ze=xe.length;Se<Ze;Se++){let Ae=xe[Se],ve=i.get(Ae),me=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(me=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,ve.__webglTexture),Q(me,Ae),G(W.__webglFramebuffer,k,Ae,n.COLOR_ATTACHMENT0+Se,me,0),g(Ae)&&p(me)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Se=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,se.__webglTexture),Q(Se,E),E.mipmaps&&E.mipmaps.length>0)for(let Ze=0;Ze<E.mipmaps.length;Ze++)G(W.__webglFramebuffer[Ze],k,E,n.COLOR_ATTACHMENT0,Se,Ze);else G(W.__webglFramebuffer,k,E,n.COLOR_ATTACHMENT0,Se,0);g(E)&&p(Se),t.unbindTexture()}k.depthBuffer&&te(k)}function fe(k){let E=k.textures;for(let W=0,se=E.length;W<se;W++){let xe=E[W];if(g(xe)){let le=v(k),Ve=i.get(xe).__webglTexture;t.bindTexture(le,Ve),p(le),t.unbindTexture()}}}let he=[],re=[];function ue(k){if(k.samples>0){if(Ce(k)===!1){let E=k.textures,W=k.width,se=k.height,xe=n.COLOR_BUFFER_BIT,le=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=i.get(k),Se=E.length>1;if(Se)for(let Ae=0;Ae<E.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let Ze=k.texture.mipmaps;Ze&&Ze.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ae=0;Ae<E.length;Ae++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(xe|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(xe|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ae]);let ve=i.get(E[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,W,se,0,0,W,se,xe,n.NEAREST),l===!0&&(he.length=0,re.length=0,he.push(n.COLOR_ATTACHMENT0+Ae),k.depthBuffer&&k.resolveDepthBuffer===!1&&(he.push(le),re.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let Ae=0;Ae<E.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ae]);let ve=i.get(E[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let E=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function O(k){return Math.min(s.maxSamples,k.samples)}function Ce(k){let E=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ge(k){let E=a.render.frame;f.get(k)!==E&&(f.set(k,E),k.update())}function De(k,E){let W=k.colorSpace,se=k.format,xe=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||W!==Vr&&W!==Us&&(St.getTransfer(W)===Lt?(se!==Qn||xe!==di)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",W)),E}function ye(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=D,this.setTexture3D=N,this.setTextureCube=H,this.rebindTextures=Ne,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=G,this.useMultisampledRTT=Ce,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function J2(n,e){function t(i,s=Us){let r,a=St.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===bf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ad)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ed)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wd)return n.BYTE;if(i===Td)return n.SHORT;if(i===Xa)return n.UNSIGNED_SHORT;if(i===yf)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===ms)return n.HALF_FLOAT;if(i===Cd)return n.ALPHA;if(i===Rd)return n.RGB;if(i===Qn)return n.RGBA;if(i===ls)return n.DEPTH_COMPONENT;if(i===fr)return n.DEPTH_STENCIL;if(i===Sf)return n.RED;if(i===wf)return n.RED_INTEGER;if(i===jr)return n.RG;if(i===Tf)return n.RG_INTEGER;if(i===Af)return n.RGBA_INTEGER;if(i===ml||i===gl||i===xl||i===vl)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ef||i===Cf||i===Rf||i===Pf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ef)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===If||i===Lf||i===Df||i===Ff||i===Uf||i===kf||i===Nf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===If||i===Lf)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Df)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ff)return r.COMPRESSED_R11_EAC;if(i===Uf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===kf)return r.COMPRESSED_RG11_EAC;if(i===Nf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Of||i===Bf||i===zf||i===Vf||i===Gf||i===Hf||i===Wf||i===qf||i===Xf||i===Yf||i===Zf||i===$f||i===Jf||i===Kf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Of)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$f)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kf)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jf||i===Qf||i===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jf)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===th||i===nh||i===ih||i===sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===th)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ya?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var K2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j2=`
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

}`,Jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:K2,fragmentShader:j2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends Fs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Jd,p={},v=t.getContextAttributes(),b=null,y=null,S=[],M=[],T=new Le,_=null,A=new kn;A.viewport=new qt;let P=new kn;P.viewport=new qt;let w=[A,P],C=new gf,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let X=S[Z];return X===void 0&&(X=new Va,S[Z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(Z){let X=S[Z];return X===void 0&&(X=new Va,S[Z]=X),X.getGripSpace()},this.getHand=function(Z){let X=S[Z];return X===void 0&&(X=new Va,S[Z]=X),X.getHandSpace()};function F(Z){let X=M.indexOf(Z.inputSource);if(X===-1)return;let G=S[X];G!==void 0&&(G.update(Z.inputSource,Z.frame,c||a),G.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",N);for(let Z=0;Z<S.length;Z++){let X=M[Z];X!==null&&(M[Z]=null,S[Z].disconnect(X))}R=null,I=null,g.reset();for(let Z in p)delete p[Z];e.setRenderTarget(b),d=null,u=null,h=null,s=null,y=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,oe=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=v.stencil?fr:ls,oe=v.stencil?Ya:pi);let te={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Hn(u.textureWidth,u.textureHeight,{format:Qn,type:di,depthTexture:new us(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Hn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(Z){for(let X=0;X<Z.removed.length;X++){let G=Z.removed[X],oe=M.indexOf(G);oe>=0&&(M[oe]=null,S[oe].disconnect(G))}for(let X=0;X<Z.added.length;X++){let G=Z.added[X],oe=M.indexOf(G);if(oe===-1){for(let te=0;te<S.length;te++)if(te>=M.length){M.push(G),oe=te;break}else if(M[te]===null){M[te]=G,oe=te;break}if(oe===-1)break}let ce=S[oe];ce&&ce.connect(G)}}let H=new B,j=new B;function q(Z,X,G){H.setFromMatrixPosition(X.matrixWorld),j.setFromMatrixPosition(G.matrixWorld);let oe=H.distanceTo(j),ce=X.projectionMatrix.elements,te=G.projectionMatrix.elements,Ne=ce[14]/(ce[10]-1),_e=ce[14]/(ce[10]+1),fe=(ce[9]+1)/ce[5],he=(ce[9]-1)/ce[5],re=(ce[8]-1)/ce[0],ue=(te[8]+1)/te[0],O=Ne*re,Ce=Ne*ue,ge=oe/(-re+ue),De=ge*-re;if(X.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(De),Z.translateZ(ge),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ce[10]===-1)Z.projectionMatrix.copy(X.projectionMatrix),Z.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ye=Ne+ge,k=_e+ge,E=O-De,W=Ce+(oe-De),se=fe*_e/k*ye,xe=he*_e/k*ye;Z.projectionMatrix.makePerspective(E,W,se,xe,ye,k),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function $(Z,X){X===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(X.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let X=Z.near,G=Z.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(G=g.depthFar)),C.near=P.near=A.near=X,C.far=P.far=A.far=G,(R!==C.near||I!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,I=C.far),C.layers.mask=Z.layers.mask|6,A.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;let oe=Z.parent,ce=C.cameras;$(C,oe);for(let te=0;te<ce.length;te++)$(ce[te],oe);ce.length===2?q(C,A,P):C.projectionMatrix.copy(A.projectionMatrix),Q(Z,C,oe)};function Q(Z,X,G){G===null?Z.matrix.copy(X.matrixWorld):(Z.matrix.copy(G.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(X.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(X.projectionMatrix),Z.projectionMatrixInverse.copy(X.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Z){return p[Z]};let K=null;function ie(Z,X){if(f=X.getViewerPose(c||a),m=X,f!==null){let G=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let oe=!1;G.length!==C.cameras.length&&(C.cameras.length=0,oe=!0);for(let _e=0;_e<G.length;_e++){let fe=G[_e],he=null;if(d!==null)he=d.getViewport(fe);else{let ue=h.getViewSubImage(u,fe);he=ue.viewport,_e===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let re=w[_e];re===void 0&&(re=new kn,re.layers.enable(_e),re.viewport=new qt,w[_e]=re),re.matrix.fromArray(fe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(fe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(he.x,he.y,he.width,he.height),_e===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),oe===!0&&C.cameras.push(re)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let _e=h.getDepthInformation(G[0]);_e&&_e.isValid&&_e.texture&&g.init(_e,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let _e=0;_e<G.length;_e++){let fe=G[_e].camera;if(fe){let he=p[fe];he||(he=new tl,p[fe]=he);let re=h.getCameraImage(fe);he.sourceTexture=re}}}}for(let G=0;G<S.length;G++){let oe=M[G],ce=S[G];oe!==null&&ce!==void 0&&ce.update(oe,X,c||a)}K&&K(Z,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),m=null}let pe=new Lg;pe.setAnimationLoop(ie),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},ta=new fs,Q2=new Ot;function eM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Dd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,y){p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,ta.copy(y),ta.x*=-1,ta.y*=-1,ta.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ta.y*=-1,ta.z*=-1),g.envMapRotation.value.setFromMatrix4(Q2.makeRotationFromEuler(ta)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let y=b.program;i.uniformBlockBinding(v,y)}function c(v,b){let y=s[v.id];y===void 0&&(m(v),y=f(v),s[v.id]=y,v.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(v,S);let M=e.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function f(v){let b=h();v.__bindingPointIndex=b;let y=n.createBuffer(),S=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=s[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,T=y.length;M<T;M++){let _=Array.isArray(y[M])?y[M]:[y[M]];for(let A=0,P=_.length;A<P;A++){let w=_[A];if(d(w,M,A,S)===!0){let C=w.__offset,R=Array.isArray(w.value)?w.value:[w.value],I=0;for(let F=0;F<R.length;F++){let D=R[F],N=x(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,C+I,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,I),I+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,b,y,S){let M=v.value,T=b+"_"+y;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{let _=S[T];if(typeof M=="number"||typeof M=="boolean"){if(_!==M)return S[T]=M,!0}else if(_.equals(M)===!1)return _.copy(M),!0}return!1}function m(v){let b=v.uniforms,y=0,S=16;for(let T=0,_=b.length;T<_;T++){let A=Array.isArray(b[T])?b[T]:[b[T]];for(let P=0,w=A.length;P<w;P++){let C=A[P],R=Array.isArray(C.value)?C.value:[C.value];for(let I=0,F=R.length;I<F;I++){let D=R[I],N=x(D),H=y%S,j=H%N.boundary,q=H+j;y+=j,q!==0&&S-q<N.storage&&(y+=S-q),C.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=N.storage}}}let M=y%S;return M>0&&(y+=S-M),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):nt("WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var nM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gs=null;function iM(){return gs===null&&(gs=new Wr(nM,16,16,jr,ms),gs.name="DFG_LUT",gs.minFilter=fn,gs.magFilter=fn,gs.wrapS=os,gs.wrapT=os,gs.generateMipmaps=!1,gs.needsUpdate=!0),gs}var hh=class{constructor(e={}){let{canvas:t=Q0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=di}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=d,g=new Set([Af,Tf,wf]),p=new Set([di,pi,Xa,Ya,bf,Mf]),v=new Uint32Array(4),b=new Int32Array(4),y=null,S=null,M=[],T=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1;this._outputColorSpace=fi;let w=0,C=0,R=null,I=-1,F=null,D=new qt,N=new qt,H=null,j=new yt(0),q=0,$=t.width,Q=t.height,K=1,ie=null,pe=null,Z=new qt(0,0,$,Q),X=new qt(0,0,$,Q),G=!1,oe=new jo,ce=!1,te=!1,Ne=new Ot,_e=new B,fe=new qt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ue(){return R===null?K:1}let O=i;function Ce(U,J){return t.getContext(U,J)}try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Vt,!1),O===null){let J="webgl2";if(O=Ce(J,U),O===null)throw Ce(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw et("WebGLRenderer: "+U.message),U}let ge,De,ye,k,E,W,se,xe,le,Ve,Se,Ze,Ae,ve,me,Ee,ze,Ie,st,Y,we,Te,We;function be(){ge=new hb(O),ge.init(),we=new J2(O,ge),De=new ib(O,ge,e,we),ye=new Z2(O,ge),De.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),k=new pb(O),E=new F2,W=new $2(O,ge,ye,E,De,we,k),se=new fb(A),xe=new _v(O),Te=new tb(O,xe),le=new ub(O,xe,k,Te),Ve=new gb(O,le,xe,Te,k),Ie=new mb(O,De,W),me=new sb(E),Se=new D2(A,se,ge,De,Te,me),Ze=new eM(A,E),Ae=new k2,ve=new G2(ge),ze=new eb(A,se,ye,Ve,m,l),Ee=new Y2(A,Ve,De),We=new tM(O,k,De,ye),st=new nb(O,ge,k),Y=new db(O,ge,k),k.programs=Se.programs,A.capabilities=De,A.extensions=ge,A.properties=E,A.renderLists=Ae,A.shadowMap=Ee,A.state=ye,A.info=k}be(),x!==di&&(_=new vb(x,t.width,t.height,s,r));let de=new Kd(A,O);this.xr=de,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let U=ge.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ge.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(U){U!==void 0&&(K=U,this.setSize($,Q,!1))},this.getSize=function(U){return U.set($,Q)},this.setSize=function(U,J,ae=!0){if(de.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=U,Q=J,t.width=Math.floor(U*K),t.height=Math.floor(J*K),ae===!0&&(t.style.width=U+"px",t.style.height=J+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,U,J)},this.getDrawingBufferSize=function(U){return U.set($*K,Q*K).floor()},this.setDrawingBufferSize=function(U,J,ae){$=U,Q=J,K=ae,t.width=Math.floor(U*ae),t.height=Math.floor(J*ae),this.setViewport(0,0,U,J)},this.setEffects=function(U){if(x===di){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let J=0;J<U.length;J++)if(U[J].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(D)},this.getViewport=function(U){return U.copy(Z)},this.setViewport=function(U,J,ae,ne){U.isVector4?Z.set(U.x,U.y,U.z,U.w):Z.set(U,J,ae,ne),ye.viewport(D.copy(Z).multiplyScalar(K).round())},this.getScissor=function(U){return U.copy(X)},this.setScissor=function(U,J,ae,ne){U.isVector4?X.set(U.x,U.y,U.z,U.w):X.set(U,J,ae,ne),ye.scissor(N.copy(X).multiplyScalar(K).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(U){ye.setScissorTest(G=U)},this.setOpaqueSort=function(U){ie=U},this.setTransparentSort=function(U){pe=U},this.getClearColor=function(U){return U.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(U=!0,J=!0,ae=!0){let ne=0;if(U){let ee=!1;if(R!==null){let Oe=R.texture.format;ee=g.has(Oe)}if(ee){let Oe=R.texture.type,He=p.has(Oe),Be=ze.getClearColor(),Xe=ze.getClearAlpha(),Ke=Be.r,ft=Be.g,mt=Be.b;He?(v[0]=Ke,v[1]=ft,v[2]=mt,v[3]=Xe,O.clearBufferuiv(O.COLOR,0,v)):(b[0]=Ke,b[1]=ft,b[2]=mt,b[3]=Xe,O.clearBufferiv(O.COLOR,0,b))}else ne|=O.COLOR_BUFFER_BIT}J&&(ne|=O.DEPTH_BUFFER_BIT),ae&&(ne|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&O.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Vt,!1),ze.dispose(),Ae.dispose(),ve.dispose(),E.dispose(),se.dispose(),Ve.dispose(),Te.dispose(),We.dispose(),Se.dispose(),de.dispose(),de.removeEventListener("sessionstart",_p),de.removeEventListener("sessionend",yp),xr.stop()};function qe(U){U.preventDefault(),Id("WebGLRenderer: Context Lost."),P=!0}function ot(){Id("WebGLRenderer: Context Restored."),P=!1;let U=k.autoReset,J=Ee.enabled,ae=Ee.autoUpdate,ne=Ee.needsUpdate,ee=Ee.type;be(),k.autoReset=U,Ee.enabled=J,Ee.autoUpdate=ae,Ee.needsUpdate=ne,Ee.type=ee}function Vt(U){et("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ft(U){let J=U.target;J.removeEventListener("dispose",Ft),_s(J)}function _s(U){ys(U),E.remove(U)}function ys(U){let J=E.get(U).programs;J!==void 0&&(J.forEach(function(ae){Se.releaseProgram(ae)}),U.isShaderMaterial&&Se.releaseShaderCache(U))}this.renderBufferDirect=function(U,J,ae,ne,ee,Oe){J===null&&(J=he);let He=ee.isMesh&&ee.matrixWorld.determinant()<0,Be=Nx(U,J,ae,ne,ee);ye.setMaterial(ne,He);let Xe=ae.index,Ke=1;if(ne.wireframe===!0){if(Xe=le.getWireframeAttribute(ae),Xe===void 0)return;Ke=2}let ft=ae.drawRange,mt=ae.attributes.position,je=ft.start*Ke,kt=(ft.start+ft.count)*Ke;Oe!==null&&(je=Math.max(je,Oe.start*Ke),kt=Math.min(kt,(Oe.start+Oe.count)*Ke)),Xe!==null?(je=Math.max(je,0),kt=Math.min(kt,Xe.count)):mt!=null&&(je=Math.max(je,0),kt=Math.min(kt,mt.count));let en=kt-je;if(en<0||en===1/0)return;Te.setup(ee,ne,Be,ae,Xe);let jt,Nt=st;if(Xe!==null&&(jt=xe.get(Xe),Nt=Y,Nt.setIndex(jt)),ee.isMesh)ne.wireframe===!0?(ye.setLineWidth(ne.wireframeLinewidth*ue()),Nt.setMode(O.LINES)):Nt.setMode(O.TRIANGLES);else if(ee.isLine){let Ln=ne.linewidth;Ln===void 0&&(Ln=1),ye.setLineWidth(Ln*ue()),ee.isLineSegments?Nt.setMode(O.LINES):ee.isLineLoop?Nt.setMode(O.LINE_LOOP):Nt.setMode(O.LINE_STRIP)}else ee.isPoints?Nt.setMode(O.POINTS):ee.isSprite&&Nt.setMode(O.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Xo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ln=ee._multiDrawStarts,$e=ee._multiDrawCounts,ri=ee._multiDrawCount,At=Xe?xe.get(Xe).bytesPerElement:1,Ci=E.get(ne).currentProgram.getUniforms();for(let Ji=0;Ji<ri;Ji++)Ci.setValue(O,"_gl_DrawID",Ji),Nt.render(Ln[Ji]/At,$e[Ji])}else if(ee.isInstancedMesh)Nt.renderInstances(je,en,ee.count);else if(ae.isInstancedBufferGeometry){let Ln=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,$e=Math.min(ae.instanceCount,Ln);Nt.renderInstances(je,en,$e)}else Nt.render(je,en)};function vp(U,J,ae){U.transparent===!0&&U.side===un&&U.forceSinglePass===!1?(U.side=qn,U.needsUpdate=!0,Dl(U,J,ae),U.side=Ds,U.needsUpdate=!0,Dl(U,J,ae),U.side=un):Dl(U,J,ae)}this.compile=function(U,J,ae=null){ae===null&&(ae=U),S=ve.get(ae),S.init(J),T.push(S),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(J.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),U!==ae&&U.traverseVisible(function(ee){ee.isLight&&ee.layers.test(J.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights();let ne=new Set;return U.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Oe=ee.material;if(Oe)if(Array.isArray(Oe))for(let He=0;He<Oe.length;He++){let Be=Oe[He];vp(Be,ae,ee),ne.add(Be)}else vp(Oe,ae,ee),ne.add(Oe)}),S=T.pop(),ne},this.compileAsync=function(U,J,ae=null){let ne=this.compile(U,J,ae);return new Promise(ee=>{function Oe(){if(ne.forEach(function(He){E.get(He).currentProgram.isReady()&&ne.delete(He)}),ne.size===0){ee(U);return}setTimeout(Oe,10)}ge.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Rh=null;function kx(U){Rh&&Rh(U)}function _p(){xr.stop()}function yp(){xr.start()}let xr=new Lg;xr.setAnimationLoop(kx),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(U){Rh=U,de.setAnimationLoop(U),U===null?xr.stop():xr.start()},de.addEventListener("sessionstart",_p),de.addEventListener("sessionend",yp),this.render=function(U,J){if(J!==void 0&&J.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;let ae=de.enabled===!0&&de.isPresenting===!0,ne=_!==null&&(R===null||ae)&&_.begin(A,R);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(J),J=de.getCamera()),U.isScene===!0&&U.onBeforeRender(A,U,J,R),S=ve.get(U,T.length),S.init(J),T.push(S),Ne.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),oe.setFromProjectionMatrix(Ne,zi,J.reversedDepth),te=this.localClippingEnabled,ce=me.init(this.clippingPlanes,te),y=Ae.get(U,M.length),y.init(),M.push(y),de.enabled===!0&&de.isPresenting===!0){let He=A.xr.getDepthSensingMesh();He!==null&&Ph(He,J,-1/0,A.sortObjects)}Ph(U,J,0,A.sortObjects),y.finish(),A.sortObjects===!0&&y.sort(ie,pe),re=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,re&&ze.addToRenderList(y,U),this.info.render.frame++,ce===!0&&me.beginShadows();let ee=S.state.shadowsArray;if(Ee.render(ee,U,J),ce===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ne&&_.hasRenderPass())===!1){let He=y.opaque,Be=y.transmissive;if(S.setupLights(),J.isArrayCamera){let Xe=J.cameras;if(Be.length>0)for(let Ke=0,ft=Xe.length;Ke<ft;Ke++){let mt=Xe[Ke];Mp(He,Be,U,mt)}re&&ze.render(U);for(let Ke=0,ft=Xe.length;Ke<ft;Ke++){let mt=Xe[Ke];bp(y,U,mt,mt.viewport)}}else Be.length>0&&Mp(He,Be,U,J),re&&ze.render(U),bp(y,U,J)}R!==null&&C===0&&(W.updateMultisampleRenderTarget(R),W.updateRenderTargetMipmap(R)),ne&&_.end(A),U.isScene===!0&&U.onAfterRender(A,U,J),Te.resetDefaultState(),I=-1,F=null,T.pop(),T.length>0?(S=T[T.length-1],ce===!0&&me.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?y=M[M.length-1]:y=null};function Ph(U,J,ae,ne){if(U.visible===!1)return;if(U.layers.test(J.layers)){if(U.isGroup)ae=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(J);else if(U.isLight)S.pushLight(U),U.castShadow&&S.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||oe.intersectsSprite(U)){ne&&fe.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ne);let He=Ve.update(U),Be=U.material;Be.visible&&y.push(U,He,Be,ae,fe.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||oe.intersectsObject(U))){let He=Ve.update(U),Be=U.material;if(ne&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),fe.copy(U.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),fe.copy(He.boundingSphere.center)),fe.applyMatrix4(U.matrixWorld).applyMatrix4(Ne)),Array.isArray(Be)){let Xe=He.groups;for(let Ke=0,ft=Xe.length;Ke<ft;Ke++){let mt=Xe[Ke],je=Be[mt.materialIndex];je&&je.visible&&y.push(U,He,je,ae,fe.z,mt)}}else Be.visible&&y.push(U,He,Be,ae,fe.z,null)}}let Oe=U.children;for(let He=0,Be=Oe.length;He<Be;He++)Ph(Oe[He],J,ae,ne)}function bp(U,J,ae,ne){let{opaque:ee,transmissive:Oe,transparent:He}=U;S.setupLightsView(ae),ce===!0&&me.setGlobalState(A.clippingPlanes,ae),ne&&ye.viewport(D.copy(ne)),ee.length>0&&Ll(ee,J,ae),Oe.length>0&&Ll(Oe,J,ae),He.length>0&&Ll(He,J,ae),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Mp(U,J,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ne.id]===void 0){let je=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ne.id]=new Hn(1,1,{generateMipmaps:!0,type:je?ms:di,minFilter:ps,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Oe=S.state.transmissionRenderTarget[ne.id],He=ne.viewport||D;Oe.setSize(He.z*A.transmissionResolutionScale,He.w*A.transmissionResolutionScale);let Be=A.getRenderTarget(),Xe=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Oe),A.getClearColor(j),q=A.getClearAlpha(),q<1&&A.setClearColor(16777215,.5),A.clear(),re&&ze.render(ae);let ft=A.toneMapping;A.toneMapping=Wi;let mt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),S.setupLightsView(ne),ce===!0&&me.setGlobalState(A.clippingPlanes,ne),Ll(U,ae,ne),W.updateMultisampleRenderTarget(Oe),W.updateRenderTargetMipmap(Oe),ge.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let kt=0,en=J.length;kt<en;kt++){let jt=J[kt],{object:Nt,geometry:Ln,material:$e,group:ri}=jt;if($e.side===un&&Nt.layers.test(ne.layers)){let At=$e.side;$e.side=qn,$e.needsUpdate=!0,Sp(Nt,ae,ne,Ln,$e,ri),$e.side=At,$e.needsUpdate=!0,je=!0}}je===!0&&(W.updateMultisampleRenderTarget(Oe),W.updateRenderTargetMipmap(Oe))}A.setRenderTarget(Be,Xe,Ke),A.setClearColor(j,q),mt!==void 0&&(ne.viewport=mt),A.toneMapping=ft}function Ll(U,J,ae){let ne=J.isScene===!0?J.overrideMaterial:null;for(let ee=0,Oe=U.length;ee<Oe;ee++){let He=U[ee],{object:Be,geometry:Xe,group:Ke}=He,ft=He.material;ft.allowOverride===!0&&ne!==null&&(ft=ne),Be.layers.test(ae.layers)&&Sp(Be,J,ae,Xe,ft,Ke)}}function Sp(U,J,ae,ne,ee,Oe){U.onBeforeRender(A,J,ae,ne,ee,Oe),U.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ee.onBeforeRender(A,J,ae,ne,U,Oe),ee.transparent===!0&&ee.side===un&&ee.forceSinglePass===!1?(ee.side=qn,ee.needsUpdate=!0,A.renderBufferDirect(ae,J,ne,ee,U,Oe),ee.side=Ds,ee.needsUpdate=!0,A.renderBufferDirect(ae,J,ne,ee,U,Oe),ee.side=un):A.renderBufferDirect(ae,J,ne,ee,U,Oe),U.onAfterRender(A,J,ae,ne,ee,Oe)}function Dl(U,J,ae){J.isScene!==!0&&(J=he);let ne=E.get(U),ee=S.state.lights,Oe=S.state.shadowsArray,He=ee.state.version,Be=Se.getParameters(U,ee.state,Oe,J,ae),Xe=Se.getProgramCacheKey(Be),Ke=ne.programs;ne.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?J.environment:null,ne.fog=J.fog;let ft=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ne.envMap=se.get(U.envMap||ne.environment,ft),ne.envMapRotation=ne.environment!==null&&U.envMap===null?J.environmentRotation:U.envMapRotation,Ke===void 0&&(U.addEventListener("dispose",Ft),Ke=new Map,ne.programs=Ke);let mt=Ke.get(Xe);if(mt!==void 0){if(ne.currentProgram===mt&&ne.lightsStateVersion===He)return Tp(U,Be),mt}else Be.uniforms=Se.getUniforms(U),U.onBeforeCompile(Be,A),mt=Se.acquireProgram(Be,Xe),Ke.set(Xe,mt),ne.uniforms=Be.uniforms;let je=ne.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(je.clippingPlanes=me.uniform),Tp(U,Be),ne.needsLights=Bx(U),ne.lightsStateVersion=He,ne.needsLights&&(je.ambientLightColor.value=ee.state.ambient,je.lightProbe.value=ee.state.probe,je.directionalLights.value=ee.state.directional,je.directionalLightShadows.value=ee.state.directionalShadow,je.spotLights.value=ee.state.spot,je.spotLightShadows.value=ee.state.spotShadow,je.rectAreaLights.value=ee.state.rectArea,je.ltc_1.value=ee.state.rectAreaLTC1,je.ltc_2.value=ee.state.rectAreaLTC2,je.pointLights.value=ee.state.point,je.pointLightShadows.value=ee.state.pointShadow,je.hemisphereLights.value=ee.state.hemi,je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,je.spotLightMatrix.value=ee.state.spotLightMatrix,je.spotLightMap.value=ee.state.spotLightMap,je.pointShadowMatrix.value=ee.state.pointShadowMatrix),ne.currentProgram=mt,ne.uniformsList=null,mt}function wp(U){if(U.uniformsList===null){let J=U.currentProgram.getUniforms();U.uniformsList=Ja.seqWithValue(J.seq,U.uniforms)}return U.uniformsList}function Tp(U,J){let ae=E.get(U);ae.outputColorSpace=J.outputColorSpace,ae.batching=J.batching,ae.batchingColor=J.batchingColor,ae.instancing=J.instancing,ae.instancingColor=J.instancingColor,ae.instancingMorph=J.instancingMorph,ae.skinning=J.skinning,ae.morphTargets=J.morphTargets,ae.morphNormals=J.morphNormals,ae.morphColors=J.morphColors,ae.morphTargetsCount=J.morphTargetsCount,ae.numClippingPlanes=J.numClippingPlanes,ae.numIntersection=J.numClipIntersection,ae.vertexAlphas=J.vertexAlphas,ae.vertexTangents=J.vertexTangents,ae.toneMapping=J.toneMapping}function Nx(U,J,ae,ne,ee){J.isScene!==!0&&(J=he),W.resetTextureUnits();let Oe=J.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?J.environment:null,Be=R===null?A.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vr,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ke=se.get(ne.envMap||He,Xe),ft=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,mt=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!ae.morphAttributes.position,kt=!!ae.morphAttributes.normal,en=!!ae.morphAttributes.color,jt=Wi;ne.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(jt=A.toneMapping);let Nt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ln=Nt!==void 0?Nt.length:0,$e=E.get(ne),ri=S.state.lights;if(ce===!0&&(te===!0||U!==F)){let mn=U===F&&ne.id===I;me.setState(ne,U,mn)}let At=!1;ne.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==ri.state.version||$e.outputColorSpace!==Be||ee.isBatchedMesh&&$e.batching===!1||!ee.isBatchedMesh&&$e.batching===!0||ee.isBatchedMesh&&$e.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&$e.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&$e.instancing===!1||!ee.isInstancedMesh&&$e.instancing===!0||ee.isSkinnedMesh&&$e.skinning===!1||!ee.isSkinnedMesh&&$e.skinning===!0||ee.isInstancedMesh&&$e.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&$e.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&$e.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&$e.instancingMorph===!1&&ee.morphTexture!==null||$e.envMap!==Ke||ne.fog===!0&&$e.fog!==Oe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==me.numPlanes||$e.numIntersection!==me.numIntersection)||$e.vertexAlphas!==ft||$e.vertexTangents!==mt||$e.morphTargets!==je||$e.morphNormals!==kt||$e.morphColors!==en||$e.toneMapping!==jt||$e.morphTargetsCount!==Ln)&&(At=!0):(At=!0,$e.__version=ne.version);let Ci=$e.currentProgram;At===!0&&(Ci=Dl(ne,J,ee));let Ji=!1,vr=!1,ua=!1,zt=Ci.getUniforms(),wn=$e.uniforms;if(ye.useProgram(Ci.program)&&(Ji=!0,vr=!0,ua=!0),ne.id!==I&&(I=ne.id,vr=!0),Ji||F!==U){ye.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),zt.setValue(O,"projectionMatrix",U.projectionMatrix),zt.setValue(O,"viewMatrix",U.matrixWorldInverse);let zs=zt.map.cameraPosition;zs!==void 0&&zs.setValue(O,_e.setFromMatrixPosition(U.matrixWorld)),De.logarithmicDepthBuffer&&zt.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&zt.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),F!==U&&(F=U,vr=!0,ua=!0)}if($e.needsLights&&(ri.state.directionalShadowMap.length>0&&zt.setValue(O,"directionalShadowMap",ri.state.directionalShadowMap,W),ri.state.spotShadowMap.length>0&&zt.setValue(O,"spotShadowMap",ri.state.spotShadowMap,W),ri.state.pointShadowMap.length>0&&zt.setValue(O,"pointShadowMap",ri.state.pointShadowMap,W)),ee.isSkinnedMesh){zt.setOptional(O,ee,"bindMatrix"),zt.setOptional(O,ee,"bindMatrixInverse");let mn=ee.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),zt.setValue(O,"boneTexture",mn.boneTexture,W))}ee.isBatchedMesh&&(zt.setOptional(O,ee,"batchingTexture"),zt.setValue(O,"batchingTexture",ee._matricesTexture,W),zt.setOptional(O,ee,"batchingIdTexture"),zt.setValue(O,"batchingIdTexture",ee._indirectTexture,W),zt.setOptional(O,ee,"batchingColorTexture"),ee._colorsTexture!==null&&zt.setValue(O,"batchingColorTexture",ee._colorsTexture,W));let Bs=ae.morphAttributes;if((Bs.position!==void 0||Bs.normal!==void 0||Bs.color!==void 0)&&Ie.update(ee,ae,Ci),(vr||$e.receiveShadow!==ee.receiveShadow)&&($e.receiveShadow=ee.receiveShadow,zt.setValue(O,"receiveShadow",ee.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&J.environment!==null&&(wn.envMapIntensity.value=J.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=iM()),vr&&(zt.setValue(O,"toneMappingExposure",A.toneMappingExposure),$e.needsLights&&Ox(wn,ua),Oe&&ne.fog===!0&&Ze.refreshFogUniforms(wn,Oe),Ze.refreshMaterialUniforms(wn,ne,K,Q,S.state.transmissionRenderTarget[U.id]),Ja.upload(O,wp($e),wn,W)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ja.upload(O,wp($e),wn,W),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&zt.setValue(O,"center",ee.center),zt.setValue(O,"modelViewMatrix",ee.modelViewMatrix),zt.setValue(O,"normalMatrix",ee.normalMatrix),zt.setValue(O,"modelMatrix",ee.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let mn=ne.uniformsGroups;for(let zs=0,da=mn.length;zs<da;zs++){let Ap=mn[zs];We.update(Ap,Ci),We.bind(Ap,Ci)}}return Ci}function Ox(U,J){U.ambientLightColor.needsUpdate=J,U.lightProbe.needsUpdate=J,U.directionalLights.needsUpdate=J,U.directionalLightShadows.needsUpdate=J,U.pointLights.needsUpdate=J,U.pointLightShadows.needsUpdate=J,U.spotLights.needsUpdate=J,U.spotLightShadows.needsUpdate=J,U.rectAreaLights.needsUpdate=J,U.hemisphereLights.needsUpdate=J}function Bx(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(U,J,ae){let ne=E.get(U);ne.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),E.get(U.texture).__webglTexture=J,E.get(U.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,J){let ae=E.get(U);ae.__webglFramebuffer=J,ae.__useDefaultFramebuffer=J===void 0};let zx=O.createFramebuffer();this.setRenderTarget=function(U,J=0,ae=0){R=U,w=J,C=ae;let ne=null,ee=!1,Oe=!1;if(U){let Be=E.get(U);if(Be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(O.FRAMEBUFFER,Be.__webglFramebuffer),D.copy(U.viewport),N.copy(U.scissor),H=U.scissorTest,ye.viewport(D),ye.scissor(N),ye.setScissorTest(H),I=-1;return}else if(Be.__webglFramebuffer===void 0)W.setupRenderTarget(U);else if(Be.__hasExternalTextures)W.rebindTextures(U,E.get(U.texture).__webglTexture,E.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ft=U.depthTexture;if(Be.__boundDepthTexture!==ft){if(ft!==null&&E.has(ft)&&(U.width!==ft.image.width||U.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(U)}}let Xe=U.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Oe=!0);let Ke=E.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ke[J])?ne=Ke[J][ae]:ne=Ke[J],ee=!0):U.samples>0&&W.useMultisampledRTT(U)===!1?ne=E.get(U).__webglMultisampledFramebuffer:Array.isArray(Ke)?ne=Ke[ae]:ne=Ke,D.copy(U.viewport),N.copy(U.scissor),H=U.scissorTest}else D.copy(Z).multiplyScalar(K).floor(),N.copy(X).multiplyScalar(K).floor(),H=G;if(ae!==0&&(ne=zx),ye.bindFramebuffer(O.FRAMEBUFFER,ne)&&ye.drawBuffers(U,ne),ye.viewport(D),ye.scissor(N),ye.setScissorTest(H),ee){let Be=E.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+J,Be.__webglTexture,ae)}else if(Oe){let Be=J;for(let Xe=0;Xe<U.textures.length;Xe++){let Ke=E.get(U.textures[Xe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Xe,Ke.__webglTexture,ae,Be)}}else if(U!==null&&ae!==0){let Be=E.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,ae)}I=-1},this.readRenderTargetPixels=function(U,J,ae,ne,ee,Oe,He,Be=0){if(!(U&&U.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=E.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&He!==void 0&&(Xe=Xe[He]),Xe){ye.bindFramebuffer(O.FRAMEBUFFER,Xe);try{let Ke=U.textures[Be],ft=Ke.format,mt=Ke.type;if(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Be),!De.textureFormatReadable(ft)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(mt)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=U.width-ne&&ae>=0&&ae<=U.height-ee&&O.readPixels(J,ae,ne,ee,we.convert(ft),we.convert(mt),Oe)}finally{let Ke=R!==null?E.get(R).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(U,J,ae,ne,ee,Oe,He,Be=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=E.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&He!==void 0&&(Xe=Xe[He]),Xe)if(J>=0&&J<=U.width-ne&&ae>=0&&ae<=U.height-ee){ye.bindFramebuffer(O.FRAMEBUFFER,Xe);let Ke=U.textures[Be],ft=Ke.format,mt=Ke.type;if(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Be),!De.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.bufferData(O.PIXEL_PACK_BUFFER,Oe.byteLength,O.STREAM_READ),O.readPixels(J,ae,ne,ee,we.convert(ft),we.convert(mt),0);let kt=R!==null?E.get(R).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,kt);let en=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await tg(O,en,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Oe),O.deleteBuffer(je),O.deleteSync(en),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,J=null,ae=0){let ne=Math.pow(2,-ae),ee=Math.floor(U.image.width*ne),Oe=Math.floor(U.image.height*ne),He=J!==null?J.x:0,Be=J!==null?J.y:0;W.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,ae,0,0,He,Be,ee,Oe),ye.unbindTexture()};let Vx=O.createFramebuffer(),Gx=O.createFramebuffer();this.copyTextureToTexture=function(U,J,ae=null,ne=null,ee=0,Oe=0){let He,Be,Xe,Ke,ft,mt,je,kt,en,jt=U.isCompressedTexture?U.mipmaps[Oe]:U.image;if(ae!==null)He=ae.max.x-ae.min.x,Be=ae.max.y-ae.min.y,Xe=ae.isBox3?ae.max.z-ae.min.z:1,Ke=ae.min.x,ft=ae.min.y,mt=ae.isBox3?ae.min.z:0;else{let wn=Math.pow(2,-ee);He=Math.floor(jt.width*wn),Be=Math.floor(jt.height*wn),U.isDataArrayTexture?Xe=jt.depth:U.isData3DTexture?Xe=Math.floor(jt.depth*wn):Xe=1,Ke=0,ft=0,mt=0}ne!==null?(je=ne.x,kt=ne.y,en=ne.z):(je=0,kt=0,en=0);let Nt=we.convert(J.format),Ln=we.convert(J.type),$e;J.isData3DTexture?(W.setTexture3D(J,0),$e=O.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(W.setTexture2DArray(J,0),$e=O.TEXTURE_2D_ARRAY):(W.setTexture2D(J,0),$e=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,J.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,J.unpackAlignment);let ri=O.getParameter(O.UNPACK_ROW_LENGTH),At=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ci=O.getParameter(O.UNPACK_SKIP_PIXELS),Ji=O.getParameter(O.UNPACK_SKIP_ROWS),vr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,jt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,jt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),O.pixelStorei(O.UNPACK_SKIP_ROWS,ft),O.pixelStorei(O.UNPACK_SKIP_IMAGES,mt);let ua=U.isDataArrayTexture||U.isData3DTexture,zt=J.isDataArrayTexture||J.isData3DTexture;if(U.isDepthTexture){let wn=E.get(U),Bs=E.get(J),mn=E.get(wn.__renderTarget),zs=E.get(Bs.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,mn.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let da=0;da<Xe;da++)ua&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,E.get(U).__webglTexture,ee,mt+da),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,E.get(J).__webglTexture,Oe,en+da)),O.blitFramebuffer(Ke,ft,He,Be,je,kt,He,Be,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ee!==0||U.isRenderTargetTexture||E.has(U)){let wn=E.get(U),Bs=E.get(J);ye.bindFramebuffer(O.READ_FRAMEBUFFER,Vx),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Gx);for(let mn=0;mn<Xe;mn++)ua?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wn.__webglTexture,ee,mt+mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wn.__webglTexture,ee),zt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bs.__webglTexture,Oe,en+mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Bs.__webglTexture,Oe),ee!==0?O.blitFramebuffer(Ke,ft,He,Be,je,kt,He,Be,O.COLOR_BUFFER_BIT,O.NEAREST):zt?O.copyTexSubImage3D($e,Oe,je,kt,en+mn,Ke,ft,He,Be):O.copyTexSubImage2D($e,Oe,je,kt,Ke,ft,He,Be);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else zt?U.isDataTexture||U.isData3DTexture?O.texSubImage3D($e,Oe,je,kt,en,He,Be,Xe,Nt,Ln,jt.data):J.isCompressedArrayTexture?O.compressedTexSubImage3D($e,Oe,je,kt,en,He,Be,Xe,Nt,jt.data):O.texSubImage3D($e,Oe,je,kt,en,He,Be,Xe,Nt,Ln,jt):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Oe,je,kt,He,Be,Nt,Ln,jt.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Oe,je,kt,jt.width,jt.height,Nt,jt.data):O.texSubImage2D(O.TEXTURE_2D,Oe,je,kt,He,Be,Nt,Ln,jt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ri),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ci),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ji),O.pixelStorei(O.UNPACK_SKIP_IMAGES,vr),Oe===0&&J.generateMipmaps&&O.generateMipmap($e),ye.unbindTexture()},this.initRenderTarget=function(U){E.get(U).__webglFramebuffer===void 0&&W.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?W.setTextureCube(U,0):U.isData3DTexture?W.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?W.setTexture2DArray(U,0):W.setTexture2D(U,0),ye.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,ye.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var{sin:ks,cos:Ng,PI:ja,exp:jd}=Math,Ml=(n,e)=>It(n,z(e));function Og(n,e,t,i,s,r){let a=i?t.skin("#a5373e",.55,.68,.4,.89,1,5):t.skin("#d09f99",.62,.84,.53,.92,1,5),o=i?.068:.113,l=46,c=22;function f(S){let M=new Gi(1,1,c,l),T=new Ct(M,a);return T.frustumCulled=!1,S.add(T),T}let h=[f(n),f(e),f(n)],u=new B,d=new B,m=new B,x=new Ot,g=[0,0,0],p=0;function v(S,M){u.fromArray(Ml(S,M+.033)).sub(new B(...Ml(S,M-.033))).normalize(),d.set(-u.y,u.x,0).normalize(),m.crossVectors(u,d)}function b(S,M,T,_,A){let P=S.geometry,w=P.attributes.position,C=0;for(let R=0;R<=l;R++){let I=T+(_-T)*R/l,F=Ml(M,I);v(M,I);let D=jd(-((I-Mr)**2)*92),N=ks(I*ja)*ks(I*ja*2.1+i)*.033+A*.027*p*D,H=0;for(let q=0;q<3;q++)H+=g[q]*jd(-((I-br[q])**2)*1550);let j=o*(1+.29*Ng(ja*I*2)+.043*ks(31*I+i)+.037*ks(49*I));for(let q=0;q<=c;q++){let $=q*ja*2/c,Q=j*(1+.035*ks(3*$+I*19)+.014*ks(7*$+39*I)),K=Ng($)*Q*(1+.23*H)+N,ie=ks($)*Q*(1-.57*H);w.setXYZ(C++,F[0]+K*d.x+ie*m.x,F[1]+K*d.y+ie*m.y,F[2]+ie*m.z)}}w.needsUpdate=!0,P.computeVertexNormals()}let y="";return(S,M,T)=>{let _=S.branch(i),A=S.progress("cut",i)>0,P=T?1:1-jd(-M*21);p+=(Number(A)-p)*P;for(let R=0;R<3;R++)g[R]+=(+(S.progress("clip",i,R)>0)-g[R])*P;let w=_[0].concat(g,p,Number(A)).map(R=>R.toFixed(3)).join();if(w===y&&!T)return;y=w,h[0].visible=!A,h[1].visible=h[2].visible=A,A||b(h[0],_,0,1,0);let C=.006+.061*p;A&&(b(h[1],_,0,Mr-C,-1),b(h[2],_,Mr+C,1,1)),s.forEach((R,I)=>{if(R.visible=A,!A)return;let F=Mr+(I?C:-C);R.position.fromArray(Ml(_,F)),v(_,F),R.quaternion.setFromRotationMatrix(x.makeBasis(u,d,m)),R.scale.set(.018,o*.71,o*.7)}),r.forEach((R,I)=>{let F=br[I];R.visible=g[I]>.015,R.visible&&(v(_,F),R.position.fromArray(Ml(_,F)).addScaledVector(d,ks(F*ja)*ks(F*ja*2.1+i)*.033),R.quaternion.setFromRotationMatrix(x.makeBasis(u,d,m)),R.scale.z=1.15-.54*g[I])})}}function Ns(n=74){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var mi=Ns();function sM(){let e=new Uint8Array(4194304);for(let i=0;i<4;i++){let s=[12,55,210,740][i],r=Float32Array.from({length:s*s},mi),a=o=>o*o*(3-2*o);for(let o=0;o<1024;o++){let l=o*s/1024,c=l|0,f=a(l-c),h=c*s,u=(c+1)%s*s;for(let d=0;d<1024;d++){let m=d*s/1024,x=m|0,g=(x+1)%s,p=a(m-x);e[(o*1024+d)*4+i]=255*((r[h+x]*(1-p)+r[h+g]*p)*(1-f)+(r[u+x]*(1-p)+r[u+g]*p)*f)}}}let t=new Wr(e,1024,1024,Qn);return t.wrapS=t.wrapT=zr,t.generateMipmaps=!0,t.magFilter=fn,t.minFilter=ps,t.needsUpdate=!0,t}function rM(){let n=document.createElement("canvas"),e=2048;n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="white",t.fillRect(0,0,e,e),t.lineCap="round";function i(r,a,o,l,c,f){let h=Math.ceil(c/10),u=0;for(let d=0;d<h;d++){let m=l*(1-d/h*.84);u=u*.61+(mi()-.5)*.19,o+=u+(mi()-.5)*.24;let x=r+Math.cos(o)*10,g=a+Math.sin(o)*10;t.beginPath(),t.moveTo(r,a),t.lineTo(x,g),t.lineWidth=m*2.7,t.strokeStyle="rgba(80,20,10,.095)",t.stroke(),t.lineWidth=m,t.strokeStyle="rgba(40,0,0,.48)",t.stroke(),r=x,a=g,f&&d>2&&mi()<.1&&i(r,a,o+(mi()<.5?1:-1)*(.46+mi()*.82),m*.67,(.2+.55*mi())*c,f-1)}}for(let r=0;r<95;r++)i(mi()*e,mi()*e,mi()*6.28,1.7+mi()*7.2,170+390*mi(),3);let s=new el(n);return s.wrapS=s.wrapT=zr,s.anisotropy=4,s}var zg=`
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
}`,aM=zg.replace("void main()",`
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
  gl_Position=`),oM=`varying vec3 pos, norm;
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
`,lM=`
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
}`,Bg=n=>new yt(n).convertLinearToSRGB();function Vg(){let n=sM(),e=rM(),t=new B,i=new B,s=new B,r={value:1};function a(l,c=1,f=1,h=.4,u=1,d=1,m=0){let x={strength:r};for(let[g,p]of Object.entries({noiseTex:n,veins:e,tint:Bg(l),style:new qt(c,f,h,u),seed:mi(),mid:t,markA:i,markB:s,alpha:d,tissue:m,film:d<1?1:0}))x[g]={value:p};return new rn({vertexShader:aM,fragmentShader:oM,uniforms:x,side:un,transparent:d<1,depthWrite:d===1})}function o(l="#ecedf1",c=.97){return new rn({vertexShader:zg,fragmentShader:lM,uniforms:{tint:{value:Bg(l)},polish:{value:c}},side:un})}return{skin:a,steel:o,mid:t,markA:i,markB:s,power:r}}var{sin:xt,cos:ur,PI:gi,exp:Qa}=Math,Sl=n=>(n=z(n),n*n*(3-2*n)),xi=Ns(83);function Me(n,e,t,i){let s=new Gi(1,1,t,i),r=new Ct(s,e);return r.frustumCulled=!1,n.add(r),r.setShape=a=>{let o=s.attributes.position,l=0;for(let c=0;c<=i;c++)for(let f=0;f<=t;f++)o.setXYZ(l++,...a(f/t,1-c/i));o.needsUpdate=!0,s.computeVertexNormals()},r}function Hg(n,e){let t=Me(n,e,224,90),i=Array.from({length:65},()=>[xi()*8-4,xi()*2.4,.055+.28*xi(),.04+.07*xi()]);return t.setShape((s,r)=>{let a=-4.15+8.48*s,o=(r-.59)*gi*1.48,l=Math.sin(o),c=Math.cos(o),f=.045*xt(6*a+3*c)+.065*ur(4*a+l*2)+.036*xt(14*a+c*2+l),h=1+.023*xt(a*9+xt(l*6))+.02*ur(13*a+2*l)*xt(22*l+7*a)+.024*xt(24*a+3*l+xt(l*7)),u=0;for(let[m,x,g,p]of i)u+=p*Qa(-((m-a)**2+(x-o)**2)/(g*g));let d=h+u;return[a+.065*xt(o*3+a*1.6),-2.56-.116*a+.9*d*l+f,.74+.84*d*c]}),t}function Gg(n,e,t){let i=It(n,e),s=(1-e)**1.65;return i.map((r,a)=>r+s*t[a])}function Wg(n,e){let t=e.skin("#d99683",1.28,.46,1.11,1.12,1,4),i=e.skin("#e9af86",1.1,.53,.87,1.06,1,4),s=e.skin("#f9ccb2",1.1,.53,.85,.93,.38,4),r=e.skin("#efb178",1.1,.74,.42,.7,1,2),a=[i,t].map(p=>[Me(n,p,84,23),Me(n,s,80,6)]),o=new Vi(new En(1,10,8),r,106),l=new sn,c=Array.from({length:o.count},()=>[xi(),xi(),xi()*.031+.012,xi()>.48?1:0]);o.frustumCulled=!1,n.add(o);let f=Array.from({length:20},(p,v)=>({t:.08+.84*(v+.3*xi())/20,width:.002+xi()*.006,mesh:Me(n,s,2,7)})),h=(p,v,b,y=0)=>{let S=z(p*.995),M=Gg(Ki[0],S,u),T=Gg(Ki[1],S,u),_=b?1:-1,A=xt(gi*S)**.46,P=Sl((d*1.32-S+.075)/.29)*Sl((S-.03)*12)*Sl((.974-S)*10),w=.018*xt(21*p+2*v)*ur(15*v+34*p)+.011*xt(49*p+13*v)+.013*xt(67*p-5*v),C=P*(.57+.038*xt(13*p)+w),R=.5+_*(C+v*(.59-.29*P)+y*.032),I=Fe(M,T,R),F=.15*Qa(-((p-d)**2)*90)*xt(d*gi),D=Qa(-150*(p-.09)**2)+Qa(-70*(p-.86)**2),N=(1-P)*A*(.42+.06*ur(S*18))+.27*D;I[0]+=-.11+p*.18+_*(.12*v+.044*P)*A+w*.73,I[1]+=_*((.68-.39*b)*v+P*(-.014+.021*D+.011*xt(29*p)))*A,I[2]+=(N+.14+F)*(1-v)-v*v*.44+w*A*.87+.017*xt(14*v+7*S)+.014*y,I[2]+=.31*v*(1-b)+.087*v*b,I[0]+=(1-b)*v*.64,I[1]-=.29*v*(1-b),I[2]-=.15*P*b*Sl((p-.7)*6),I[1]-=(1-x)*(.44+.23*p),I[0]+=(1-m)*.82*(1-p),I[2]-=(1-x)*.68;let H=g*(1-Sl(p));return I[0]+=1.19*H,I[1]-=H*(.68+.31*b),I[2]-=H*.53+P*(.24+.12*b)*xt(gi*p),I[0]+=.075*P*xt(gi*p)*xt(7*p+v),I[1]+=P*A*(.048*xt(32*p+b)+.038*ur(13*p+v)),I},u=[0,0,0],d=0,m=0,x=0,g=0;return(p,v)=>{u=v,d=p.progress("open"),m=p.progress("pull"),x=p.progress("lift"),g=p.progress("release");let b=1-g;for(let y=0;y<2;y++){let[S,M]=a[y];S.setShape((T,_)=>h(T,_,y)),M.visible=d>.015,M.visible&&M.setShape((T,_)=>h(T,-.22*(1-_)*xt(gi*T),y,1));for(let T of[S,M])T.position.y=-(1-b)*.46,T.position.z=-(1-b)*.19}for(let{t:y,width:S,mesh:M}of f)M.visible=d>.018&&d<.978&&y<d+.09&&y>d-.17,M.visible&&M.setShape((T,_)=>{let A=Fe(h(y,-.02,0),h(y+.021,-.02,1),_);return A[0]+=(T-.5)*S*2+.018*xt(gi*_),A[2]+=.055*xt(gi*_),A});c.forEach(([y,S,M,T],_)=>{let A=h(y,.13+.47*S,T);l.position.set(A[0],A[1]-(1-b)*.46,A[2]-(1-b)*.19),l.scale.set(M*1.72,M,M*.62),l.rotation.z=5*y+8*S,l.updateMatrix(),o.setMatrixAt(_,l.matrix)}),o.instanceMatrix.needsUpdate=!0}}function qg(n,e){let t=e.skin("#b76b61",.67,.63,.72,1.22,1,4),i=e.skin("#ffd6b6",.57,.7,.3,1.02,.54,4),s=e.skin("#981d23",.5,.31,.54,1.2,1,5),r=Me(n,t,54,28),a=Array.from({length:38},(c,f)=>({t:(f+.5)/38,width:xi()*.05+.01,mesh:Me(n,i,10,3)})),o=(c,f)=>{let h=It(_o,c),u=xt(gi*c)**.54*(.325+.046*xt(41*c));return h[0]+=(f*2-1)*u+.026*xt(12*f+28*c),h[1]+=.04*xt(9*f+32*c),h[2]=.34+.09*xt(c*gi)+.024*xt(37*c+8*f)+.018*ur(31*f-15*c),h},l=Array.from({length:10},(c,f)=>{let h=.04+.092*f,u=.19+xi()*.6,d=Me(n,s,9,10),m=.036+xi()*.048;return d.setShape((x,g)=>{let p=2*gi*x,v=(1+.15*xt(p*4+.38))*m*g,b=o(h,u);return[b[0]+ur(p)*v,b[1]+xt(p)*v*1.28,b[2]+.032*(1-g*g)+.006]}),{blood:d,t:h}});return c=>{r.visible=c>0,r.visible&&r.setShape((f,h)=>o(f*c,h)),l.forEach(({blood:f,t:h})=>f.visible=c>h);for(let{t:f,width:h,mesh:u}of a)u.visible=c>0&&f>c-.125&&f<c+.14&&c<.995,u.visible&&u.setShape((d,m)=>{let x=o(f,m*.16+.41);return x[0]-=(.25+.81*c)*d,x[1]+=(m-.5)*h*2+.075*xt(4*d+f*6),x[2]+=.51*d+.12*xt(gi*d),x})}}function Xg(n,e){let t=e.skin("#ac6f59",.78,.96,.68,1.02,.62,4),i=Me(n,t,36,72);return i.setShape((s,r)=>{let a=-1.37+2.25*r,o=s*2-1,l=.33+.092*ur(5*r)+.14*r,c=Qa(-((r-.72)**2)*26),f=.94+.06*xt(29*s+11*r)+.038*xt(41*r-s*15);return[1.21+.32*r+o*l+.036*xt(a*9+s*2),a+.041*xt(s*15+r*7)+.13*o*o,-.065+(.57-.49*r+.28*c)*f*Qa(-o*o*2.65)+.11*xt(gi*r)-.46*o*o-.26*r**15]}),i}var{sin:Xt,cos:qi,PI:ia,sqrt:cM,pow:Zg,exp:Yg}=Math,LC=Ns(592),wl=(n,e,t)=>{let i=new Ct(e,t);return n.add(i),i},$g=n=>new B(...n);function dr(n,e,t,i,s=28){let r=new rr(e.map($g));return wl(n,new $r(r,s,t,14,!1),i)}function ph(n,e,t=72,i=48){let s=new En(1,t,i),r=wl(n,s,e);r.frustumCulled=!1;let a=s.attributes.position;return r.reshape=o=>{let l=0;for(let f=0;f<=i;f++)for(let h=0;h<=t;h++)a.setXYZ(l++,...o(1-f/i,h/t*2*ia));a.needsUpdate=!0,s.computeVertexNormals();let c=s.attributes.normal;for(let f=0;f<=i;f++){let h=f*(t+1),u=h+t;for(let d=0;d<3;d++){let m=(c.array[3*h+d]+c.array[3*u+d])*.5;c.array[3*h+d]=c.array[3*u+d]=m}}},r}function Jg(n,e,t){return .4*Xt(5*n+2*Xt(e*5)+t*2)*qi(5*t-e*3)+.32*Xt(e*10+n*7)*Xt(n*4+t*12)+.19*qi(e*15+t*17)*Xt(21*n+e*8)+.09*Xt(41*n+24*t)*qi(37*e-t*11)}function Ge(n,e,t,i,s=.06,r=1,a=80){let o=ph(n,e,a,Math.round(a*.66));return o.reshape((l,c)=>{let f=-qi(ia*l),h=-Xt(ia*l)*qi(c),u=Xt(ia*l)*Xt(c),d=1+s*Jg(h,f,u),m=x=>Math.sign(x)*Zg(Math.abs(x),r)*d;return[m(h),m(f),m(u)]}),o.position.set(...t),o.scale.set(...i),o}function Kg(n,e){let{skin:t,steel:i}=e,s=t("#763c43",3.9,1.88,.4,.85,1,1),r=t("#6c3540",3.2,1.78,.46,.83,1,1),a=t("#ca8073",1,1,.82,1.21),o=t("#ffbf69",1.6,.89,.82,.96,1,2),l=t("#e4a278",.83,.59,.7,1.37),c=t("#61352e",2.1,1.67,.64,.7),f=t("#9d7560",.65,.42,.64,1.09,1,5),h=t("#cec1bf",1.21,.64,1.08,.95,1,3),u=t("#cb9993",.7,.46,.48,.88,1,5),d=t("#8b111c",.56,.43,.4,.97),m=t("#942831",.82,.32,.47,.97,1,5),x=t("#c9d6df",1,.7,.03,1.23,.31),g=i("#f2f1e9"),p=i("#c4eeee",.1),v=new Et;n.add(v),Ge(v,c,[0,.1,-5],[13,9,3.08],.12,.86,148),Ge(v,c,[-5.25,-.4,-1.92],[2.73,5,2.7],.1,.86,132).rotation.z=.28,Ge(v,a,[5.6,-.9,-2.3],[2.22,5.7,3.33],.08,.89,140).rotation.z=-.29;let b=Ge(n,s,[-.74,1.84,-1.01],[2.78,3.34,1.33],.036,.735,158);b.rotation.z=-.32;let y=Ge(n,r,[2.14,1.31,-.95],[1.72,3.64,1.22],.072,.76,146);y.rotation.z=-.46;let S=Ge(n,s,[1.05,2.22,.91],[.72,2.59,.81],.049,.88,112);S.rotation.z=-.115;let M=Ge(n,r,[-1.69,-.15,-.62],[1.92,1.22,1],.056,.8,140);M.rotation.z=.5,Ge(v,a,[2.31,-1.68,-1.03],[2.39,1.31,1.38],.079,.84,120).rotation.z=.7,Ge(v,l,[3.87,1.76,.06],[1.32,2.7,1.47],.094,.79,110).rotation.z=.57,Ge(v,o,[3.67,2.64,.44],[.91,3.29,1.51],.05,.87,116).rotation.z=.42,Ge(v,a,[-.63,-3.19,-.83],[3.89,1.71,1.48],.08,.89,108).rotation.z=-.16,Hg(v,o);let T=Wg(n,e),_=qg(n,e),A=new kl;Ge(v,l,[1.35,-1.65,-.12],[1.46,.76,.84],.12,.9,98).rotation.z=-.43,dr(n,vo,.131,f,56);let P=Ge(n,r,[1.57,.64,-.07],[.42,.86,.42],.09,.91,56);P.rotation.z=-.19,Xg(n,e);let w=Ge(n,l,[1.62,-1.71,.19],[1.41,.86,.61],.12,.94,92);w.rotation.z=-.16;let C=new Et;n.add(C);let R=ph(C,h,100,72),I=ph(C,x,72,54);I.renderOrder=3;let F=wl(C,new Hi(1,.023,10,84),p),D=wl(n,new qr(.036,.029,1,16),g),N=new B,H=new B,j=new B(0,1,0);function q(te){D.visible=F.visible&&te.name==="bag"&&F.scale.x>.21,D.visible&&(H.fromArray(te.pos),N.copy(H),F.worldToLocal(N),N.z=0,N.normalize(),F.localToWorld(N),D.position.copy(H).lerp(N,.5),N.sub(H),D.scale.y=N.length(),D.quaternion.setFromUnitVectors(j,N.normalize()))}let $=dr(C,[[0,0,0],[.14,.18,.19],[.57,.2,.47]],.017,p),Q=ph(n,u,44,34),K=Ki.map((te,Ne)=>{let _e=Ne?.068:.109,fe=[C,n].map(re=>Ge(re,d,[0,0,0],[1,1,1],.09,1,24)),he=br.map((re,ue)=>{let O=It(te,re),Ce=It(te,re-.04),ge=new Et;ge.position.set(...O),ge.rotation.z=Math.atan2(O[1]-Ce[1],O[0]-Ce[0]),ge.rotation.y=.24;let De=_e*1.46;dr(ge,[[0,-De,_e],[0,De,_e],[0,De,-_e],[0,-De,-_e]],.027,g,20);let ye=wl(ge,new Si(.046,De*2,.04),g);return ye.position.z=_e+.018,(ue===0?C:n).add(ge),ge});return Og(n,C,e,Ne,fe,he)}),ie=Fh.map(([te,Ne,_e])=>Ge(n,d,[te,Ne,_e],[.22,.152,.052],.21,.89,50)),pe="",Z="",X=-1,G=0,oe=-1;function ce(te,Ne,_e,fe,he,re){let ue=te.progress("lift"),O=te.progress("pull"),Ce=te.progress("open"),ge=te.progress("release"),De=te.progress("bag"),ye=te.progress("extract"),k=.024*Xt(1.5*Ne);v.position.y=k,b.position.y=2.88-ue*.66+k,b.position.x=-.2-.54*ue,y.position.y=1.31+ue*.21+k,M.position.y=1.39-ue*1.09+k,M.position.x=-.09-ue*1.6,S.position.y=1.68+ue*3.24+k,S.position.x=1.02+.89*ue,S.position.z=.98-.96*ue,K.forEach(Ae=>Ae(te,fe,he));let E=_e[0],W=E.name==="grasp"&&te.step.phase<=3&&E.closure>.018&&(te.step.phase===0&&(te.held||re&&E.closed)||te.traction||te.index>1&&!E.tracked&&E.pos[0]<-.7&&E.pos[0]>-2.1);(oe!==te.index||W&&E.tracked)&&(G=.68),oe=te.index;let se=[te.index,te.depleted.toFixed(3),te.fraction.toFixed(4),...te.shift.map(Ae=>Ae.toFixed(3)),...W?E.pos.concat(E.closure,E.roll).map(Ae=>Ae.toFixed(3)):[]].join("/");if(se===pe&&G<=0&&!he){q(_e[1]);return}pe=se,G-=fe;let xe=null;if(W){let Ae=E.pos.slice();if(ge){let ve=Ae[0]+.57*ge,me=Ae[1]-.06*ge,Ee=.17*ge;Ae[0]=ve*qi(Ee)+me*Xt(Ee),Ae[1]=me*qi(Ee)-ve*Xt(Ee),Ae[2]-=.31*ge}xe={point:Ae,strength:E.closure,upper:te.index===0,roll:E.roll}}A.update(ue,O,xe,fe,he),E.tension=A.tension;let le=[-.57*ge,.06*ge,.31*ge];C.rotation.z=.17*ge-.94*ye;let Ve=z((ye-.68)/.32),Se=1-Ve*Ve*.965;if(C.scale.setScalar(Se),te.step.kind==="extract"){let Ae=new B(-.35,3,1.29).applyEuler(C.rotation).multiplyScalar(Se);$g(te.target).sub(Ae).toArray(le)}C.position.set(...le),C.visible=ye<.99,e.mid.set(.15-ue*.58+le[0],.04+ue*.99+le[1],.82+le[2]),R.reshape((Ae,ve)=>{let me=A.point(Ae,ve);if(te.depleted){let Ee=te.depleted*Xt(ia*Ae);me[0]+=.24*Ee*qi(ve),me[2]-=Ee*(.38*Xt(ve)+.036*Xt(ve*9+Ae*13))}if(me[0]-=.9*ge*Ae,O>0&&ge<.7){let Ee=(me[0]+.6)**2+(me[1]-2)**2+(me[2]-1.35)**2,ze=Yg(-Ee*10)*O*(1-ge/.7);me[0]-=.11*ze,me[2]-=.076*ze}if(xe){let[Ee,ze,Ie]=xe.point,st=[me[0]-Ee,me[1]-ze,me[2]-Ie],Y=st[0]**2+st[1]**2+st[2]**2,we=Yg(-Y*9.7)*xe.strength;me[0]-=.68*we*st[0],me[1]-=.73*we*st[1],me[2]-=.098*we+.66*we*st[2]}return me});let Ze=[ue,O,Ce,ge,...te.shift].map(Ae=>Ae.toFixed(4)).join();if(Ze!==Z&&(T(te,te.shift),Z=Ze),ge!==X&&(_(ge),X=ge),Q.visible=ue>.68&&ge<1,Q.visible&&Q.reshape((Ae,ve)=>{let[me,Ee,ze]=It(_o,ge+Ae*(1-ge)),Ie=Xt(ia*Ae)**.48;return[me+.28*Ie*qi(ve)-.08+.037*Xt(17*Ae+4*ve)*Ie,Ee,ze-.22+.21*Ie*Xt(ve)]}),ie.forEach((Ae,ve)=>{let me=1-te.progress("clean",void 0,ve);Ae.visible=ge>.7&&me>0,Ae.scale.set(.22*me,.152*me,.052*me)}),I.visible=F.visible=De>0,$.visible=De>=.98,De>0){let Ae=-.65+De*3.45,ve=1.32-1.13*z((De-.82)/.18);I.reshape((me,Ee)=>{let ze=1+Xt(ia*me)**.5*(.042*Xt(Ee*13+4*me)+.027*Xt(Ee*19-6*me)+.057*Jg(qi(Ee),Xt(Ee),me)+.027*Xt(33*me+4*Ee)),Ie=Math.min(1,cM(me*6))*(1.32-(1.32-ve)*Zg(me,10))*ze;return[-.92+.39*(1-me)-Ie*qi(Ee),-1.07+(Ae+1.07)*me,.82+Ie*Xt(Ee)*1.04]}),F.position.set(-.92,Ae,.82),F.rotation.x=1.48,F.scale.set(ve,ve,1),$.position.set(-.92,Ae,.82)}q(_e[1])}return ce}var fM=n=>new B(...n),rt=2*Math.PI,{sin:vi,cos:eo}=Math;function Pt(n,e,t,i,s=i,r=32,a=16){let o=new rr(t.map(fM)),l=new $r(o,r,1,a,!1),c=l.attributes.position;for(let h=0;h<=r;h++){let u=h/r,d=o.getPointAt(u),m=(i+(s-i)*u)*(1+.023*vi(17*u)+.012*vi(44*u));for(let x=0;x<=a;x++){let g=h*(a+1)+x;c.setXYZ(g,d.x+m*(c.getX(g)-d.x),d.y+m*(c.getY(g)-d.y),d.z+m*(c.getZ(g)-d.z))}}l.computeVertexNormals();let f=new Ct(l,e);return n.add(f),f}function Xi(n,e,t=!1){let i=e.skin("#391422",2.8,1.55,.37,.78,1,6),s=e.skin(t?"#793739":"#833639",2.5,1.6,.46,1,1,6),r=e.skin(t?"#c98379":"#aa5551",1.1,1.6,.76,1.12,1,4),a=e.skin("#a26d76",1.85,1.46,.6,1.17,1,4);Ge(n,i,[0,0,-6],[12,10,3.25],.13,.9,100);let o=t?1.17:1;Me(n,s,170,64).setShape((c,f)=>{let h=rt*c,u=(1.38+f*2.94+.071*eo(13*h+f*3)+.075*vi(9*h-5*f)+.032*vi(39*h+8*f))*o;return[eo(h)*u*1.14+.21*vi(f*7),vi(h)*u,-2.25+4.13*f+.36*eo(h*3+2*f)-(t?1.42*Math.max(0,vi(h))**3:0)+.14*vi(h*11+13*f)]});for(let c=0;c<10;c++){let f=rt*c/10,h=(3.88+.48*vi(c*19))*o,u=Ge(n,c%3?r:a,[eo(f)*h*1.26,vi(f)*h,.33+.82*vi(c*23)],[1.05+.2*vi(c),2.05,1.26],.13,.88,72);u.rotation.z=f+.26*eo(c*7)}}function Ye(n,e,t,i=20){let s=Me(n,e,6,i),r=new B,a=new B,o=new B,l=new B,c=new B(.46,.79,.39);return(f,h,u=[0,0,0],d=1)=>{if(s.visible=d>.001,!s.visible)return;let m=s.geometry.attributes.position,x=0;for(let g=0;g<=i;g++){let p=d*g/i,v=p*(1-p)*4;for(let b=0;b<3;b++)l.setComponent(b,f[b]*(1-p)+h[b]*p+v*u[b]),o.setComponent(b,h[b]-f[b]+(4-8*p)*u[b]);r.crossVectors(o,c).normalize().multiplyScalar(t),a.crossVectors(o,r).normalize().multiplyScalar(t);for(let b=0;b<=6;b++){let y=eo(b*rt/6),S=vi(b*rt/6);m.setXYZ(x++,l.x+r.x*y+a.x*S,l.y+r.y*y+a.y*S,l.z+r.z*y+a.z*S)}}m.needsUpdate=!0,s.geometry.computeVertexNormals()}}var{sin:wt,cos:yn,abs:tx,exp:mh,sqrt:jg,PI:nx}=Math,to=(n,e)=>Array.from({length:n},(t,i)=>e(i)),Yi=n=>{let e=new Et;return n.add(e),e};function ei(n,e,t,i,s,r,a,o){let l=new Ct(new Si(r,a,o),e);return l.position.set(t,i,s),n.add(l),l}function Qg(n,e){for(let{p:t,d:i}of n.contacts){let s=e[0]-t[0],r=e[1]-t[1],a=5.8*s*s+3.1*r*r;if(a>7)continue;let o=mh(-a);e[0]+=i[0]*o,e[1]+=i[1]*o,e[2]+=i[2]*o}return e}function ex(n,e,t){let i=new Vi(new En(1,9,7),e,t),s=new sn;return i.frustumCulled=!1,n.add(i),(r,a,o,l,c,f)=>{s.position.fromArray(a),s.scale.set(o,l,c),s.rotation.z=f,s.updateMatrix(),i.setMatrixAt(r,s.matrix),r===t-1&&(i.instanceMatrix.needsUpdate=!0)}}function ix(n,e){let t=Yi(n),i=e.steel("#dce4ea"),s=e.steel("#777d88"),r=e.skin("#d99274",1.32,2.16,.13,1.25,1,10),a=e.skin("#d69555",1.3,1.9,.27,.87,1,2),o=e.skin("#a2473c",1.24,2.5,.54,.85,1,6),l=e.skin("#8e272e",1.15,1.73,.34,.6,1,6),c=e.skin("#740f20",1.53,1.07,.18,.62,1,5),f=e.skin("#ded0aa",1.35,1.64,.16,.91,1,2),h=e.skin("#b5796d",1.36,1.34,.54,.97,1,4),u=e.skin("#256e76",2.35,2.25,0,1.45,1,11),d=e.skin("#d9e1d7",1.25,2,.02,1.3,1,2),m=e.skin("#420e1e",2,2,.34,.9,1,6);Me(t,m,2,2).setShape((P,w)=>[18*P-9,14*w-7,-.7]);let x=Yi(t),g=[-1,1].map(P=>{let w=P<0?"L":"R",C=[r,l,a,o,f,l,h].map((q,$)=>Me(x,q,[46,6,11,14,19,8,23][$],77)),R=ex(x,a,118),I=ex(x,c,93);Me(t,u,38,70).setShape((q,$)=>{let Q=($-.5)*9;return[P*(2.92-.091*Q*Q+4*q+.046*yn(Q*4)),Q,1.38+.08*wt(22*q+3*Q)+.05*yn(9*Q-9*q)+.032*wt(53*q+3*Q)+.096*mh(-84*(q-.025)**2)]});let D=Yi(x);ei(D,i,.11*P,0,.81,.2,3.46,.17);for(let q=-1;q<=1;q++)ei(D,s,.065*P,q*1.27,.69,.24,.54,.54),ei(D,i,.04*P,q*1.27,.98,.34,.53,.063),Ge(D,s,[.11*P,q*1.27,1.03],[.074,.074,.033],0,1,12);let N=Me(t,r,71,85),H=Me(t,l,8,85),j=Me(t,o,2,2);return j.setShape((q,$)=>[q*3-1.5,$*7-3.5,.62]),(q,$)=>{let Q=q.state,K=Q.wire0>0||["wires","twist","fascia"].includes(q.phase);if(N.visible=H.visible=j.visible=$,$){let X=(G,oe)=>{let ce=(oe-.5)*1.98+.5,te=at(z(ce),P>0?1:0),Ne=q.skin.m.point(te,G*5),_e=ce-z(ce);return Ne[0]-=Math.min(1,tx(_e)*24)*(Ne[0]-P*G*5),Ne[1]-=_e*3.52,Ne[2]+=.057*wt(G*13)-.18*G+.009*wt(oe*52+G*19),Ne};N.setShape(X),H.setShape((G,oe)=>Re(X(0,oe),-P*.067*G,0,-.18*G));return}let ie=Q["rack"+w];D.visible=!K&&Q.saw===1,D.position.x=P*(.31+1.66*ie);let pe=to(78,X=>{let G=(X/77-.5)*7.4,oe=(2.02-G)/4.04,ce=W=>ct((W-oe)*9+.35)*ct(oe*5.8)*ct((1-oe)*5.8),te=ce(Q.skin),Ne=ce(Q.divide),_e=ce(Q.saw),fe=z((1.6-G)/.8,0,4),he=Math.floor(fe),re=Q["twist"+he]+(Q["twist"+Math.min(4,he+1)]-Q["twist"+he])*ct(fe-he),ue=K?.27*(1-re):1.72*ie,O=_e*(.018+ue),Ce=O+Ne*(.54+.036*yn(G*4)+.056*G),ge=Ce+Ne*(.27+.046*wt(G*9)),De=ge+te*(.24+.05*yn(G*7)+.095*(1-Ne))+.016*te*wt(9*G+P),ye=Q["fascia"+w]||0,k=.11*ue,E=ct((Q.sac-(G+1.87)/3.76)*12)*.55;return{y:G,e:[De*(1-.71*ye),ge*(1-ye),Ce*(1-ye),O*(1-ye)],f:te,g:Ne,z:_e,lift:k,sacGap:E,h:ye}});function Z(X,G,oe){let{y:ce,e:[te,Ne,_e,fe],f:he,g:re,z:ue,lift:O,sacGap:Ce,h:ge}=pe[oe],De=.015*wt(29*ce+G*4)+.012*yn(16*G-17*ce),ye=wt(nx*G),k,E,W=1.075+.037*wt(2*ce)+O;switch(X){case 0:k=te*(1-G)**2+G*6.8,E=W-.093*k+.13*wt(.46*k)+.036*wt(k*6+ce*1.2)*G+.006*wt(k*17+5*ce)-.065*mh(-6*G)*he;break;case 1:k=te-.076*G*he,E=W-.093*te+.13*wt(.46*te)-.06*he-.14*G+De*.36;break;case 2:k=Ne*G+(te-.076*he)*(1-G),E=W-.21-.04*G+De+.068*ye;break;case 3:k=Ne*(1-G)+_e*G,E=W-.25+De-.12*G+.17*ge;break;case 4:k=_e*(1-G)+fe*G,E=.711+.035*yn(ce*4)+.024*yn(ce*13+G)+.042*ye+De*.42+O-.25*ge;break;case 5:k=fe+.018*ye,E=.73+O-.48*G+De-.25*ge;break;default:k=Ce+G*3.4,E=.28+.12*yn(ce*1.3)-.064*k*k+De+.064*q.beat+.015*wt(ce*14+G*11)}let se=X<3?"skin":X===3?"divide":X===6?"sac":"saw",xe=X===6?(ce+1.87)/3.76:(2.02-ce)/4.04,le=[P*k+(X===6?-1:1)*Li(q,se,xe)*mh(-k*k),ce,E];return X<4||X===6?Qg(q,le):le}C.forEach((X,G)=>{X.visible=G===0||G===1||G===2||G<5&&Q.divide>0||G>=5&&Q.saw>0,X.visible&&X.setShape((oe,ce)=>Z(G,oe,Math.round(ce*77)))});for(let X=0;X<118;X++){let G=18+X%42,oe=pe[G],ce=Z(2,.47+.35*yn(112*X+P),G),te=oe.f*(.034+.026*wt(41*X)**2);R(X,ce,te,te*1.61,te*.72,31*X)}for(let X=0;X<93;X++){let G=18+X%42,oe=pe[G],ce=Z(5,.27+.21*wt(57*X),G),te=oe.z*(.012+.018*wt(69*X)**2);I(X,ce,te,te*.88,te,9*X)}}}),p=Yi(x);ei(p,i,0,-1.93,1.19,5.38,.19,.17);for(let P=0;P<52;P++)ei(p,s,-2.5+P*.099,-1.81,1.19,.053,.067,.08);let v=Hl.map((P,w)=>{let C=Ye(x,s,.021),R=Ye(x,i,.026),I=[-1,1].map(()=>Ye(x,i,.025)),F=Me(x,i,8,30),D=Ye(x,i,.025);return N=>{let H=N["wire"+w],j=N["twist"+w],q=N["twist"+w+"Turn"]||0,$=.79-.29*j,Q=[-$,P,.84],K=[$,P,.84];D([-.91,P,1.12],[-1.26,P+.1,1.38],[0,.13,.08],N.flapL<.17&&N.sac>.8&&N.tubeR>.8?1-H:0),C(Q,K,[0,.06,-.61],H),R(Q,K,[0,-.02,.17-.094*j],H),F.visible=j>.02,F.visible&&F.setShape((ie,pe)=>[.038*yn(25*pe)+.025*yn(Qe*ie),P+.038*wt(25*pe)+.025*wt(Qe*ie),.93+pe*.26*j]),I.forEach((ie,pe)=>ie([0,P,.98+.17*j],[(pe?1:-1)*.31*yn(q),P+(pe?1:-1)*.31*wt(q),1.23],[0,.017,.02],H))}}),b=Yi(x),y=e.skin("#a13b37",1.5,1.6,.55,.7,1,5),S=Me(b,y,21,69),M=to(3,P=>{let w=1.09-P*1.09,C=Yi(b);ei(C,i,0,0,0,.061,.31,.076),ei(C,s,.06,0,0,.034,.31,.05);let R=Ye(b,y,.048);return I=>{C.position.set(1.48-.65*I["clip"+P],w,1.19),R([.71,w,1.09],[1.59,w-.046,1.09],[.03,.04,.033],1-I.freeL*.53)}}),T=Me(t,d,27,48),_=e.skin("#563d5e",1,1,.03,1,1,5),A=to(17,P=>Ye(x,_,.008,6));return P=>{let w=P.state;if(t.visible=P.chest,!P.chest)return;let C=P.skinSeam||P.phase==="dressing";x.visible=!C;for(let R of g)R(P,C);if(T.visible=w.dress>.02,T.visible&&T.setShape((R,I)=>[(R-.5)*1.25,1.79-3.58*I*w.dress,1.14+.033*wt(7*R)+.013*wt(15*I+7*R)]),!C){p.visible=w.saw>.8&&P.phase==="spread";for(let R of v)R(w);b.visible=["harvest","mobilize"].includes(P.phase),b.visible&&(S.setShape((R,I)=>{let F=Qe*R,D=ct((w.freeL-I)*9);return Qg(P,[.67+.034*wt(I*17)+.098*yn(F)-.42*D*(1-I),3.94*I-1.97,1.07+.1*wt(F)+.091*D])}),M.forEach(R=>R(w))),A.forEach((R,I)=>{let F=2-I*.25,D=I%2?.026:.065;R([-D,F,1.14],[D,F,1.14],[0,0,.003],w.skin<(2.014-F)/4.04?1:0)})}}}function sx(n,e,t){let i=Yi(n),s=e.steel("#d6d9d8"),r=e.steel("#54adcd"),a=e.steel("#e67d61"),o=e.skin("#bd2530",1,1,.1,.65,1,5),l=e.skin("#5e1a31",1,1,.13,.77,1,5),c=e.skin("#c1f0eb",1,1,.13,.67,1,5),f=e.skin("#f4ebd2",1,1,.07,.72,1,5),h=e.skin("#e7f3f8",1,.5,.09,.36,.23,4),u=new hn({color:13168639,transparent:!0,opacity:.74}),d=e.skin("#7f0a1b",.87,.85,.14,.45,1,5),m=Vh(t).map(([M,T,_,A])=>{let P=M==="A",w=M==="R",C=P||w?1:-1,R=P?a:w?s:r,I=Yi(i),F=Ge(I,R,[0,0,0],[.13,.103,.112],.01,1,16),D=w?.04:P?.083:.098,N=Ye(I,w?f:P?o:l,D,45),H=Ye(I,h,D+.017,45),j=Ye(I,R,D+.036),q=Me(i,c,6,56),$=Ye(i,c,.016),Q=Ye(i,c,.018),K=to(11,()=>Ge(I,w?u:P?a:r,[0,0,0],[.024,.024,.024],0,1,8));return ie=>{let pe=ie.state,Z=ie.pump,X=w?pe.inR:pe["purse"+M],G=pe["in"+M],oe=pe["out"+M],ce=ie.phase===(w?"root":P?"arterial":"venous");I.visible=(ce||G>.01)&&oe<.98,q.visible=X>.01,Q(Re(_,.32,0,.11),Re(_,.63,.23,.13),[0,-.104,.15],ie.phase==="purse"&&!w?1-X:0);let te=pe["purse"+M+"Turn"]||Qe,Ne=.32-.165*G-.115*oe;if(q.visible&&q.setShape((ue,O)=>{let Ce=te*O,ge=Ne+.014*yn(Qe*ue)+.018*wt(9*Ce);return Re(_,ge*yn(Ce),ge*wt(Ce),.053+.031*wt(12*Ce)+.015*wt(Qe*ue))}),$(Re(_,Ne,0,.07),Re(_,C*.53,.24,.19),[0,.11,.044],X&&!w?1-oe*.8:0),!I.visible)return;let _e=Fe(A,_,G-oe),fe=[4.9*C,A[1]+(w?-.73:C*.32),2.07],he=[-.14*C,w?-.42:P?.12:-.23,.51];F.position.fromArray(_e),N(_e,fe,he),H(_e,fe,he),j(_e,fe,he,.099);let re=ue=>Fe(_e,fe,ue).map((Ce,ge)=>Ce+4*ue*(1-ue)*he[ge]);K.forEach((ue,O)=>{if(ue.visible=w?Z.air>.01&&O<Math.ceil(Z.air*11):Z.flow>.015,!ue.visible)return;let Ce=(O/11+(w?ie.clock:Z.transit)*.54)%1,ge=re(P?1-Ce:Ce);ue.position.fromArray(Re(ge,0,0,D+.005))})}}),x=Yi(i);ei(x,s,1.27,0,0,2.96,.107,.14),ei(x,s,1.34,.16,.036,2.86,.119,.105),ei(x,r,.1,0,.01,.99,.126,.16),Ge(x,s,[.72,.09,.07],[.15,.16,.127],.02,1,14);let g=[-1,1].map(M=>{let T=Yi(i),_=Yi(T);ei(T,s,0,0,0,.075,1.8,.076);for(let C=0;C<11;C++)ei(T,s,.076*M,.166*(C-5),0,.078,.014,.021);ei(_,M<0?r:a,0,0,.12,.35,.17,.16);for(let C=-2;C<=2;C++)ei(_,s,.046*C,0,.21,.017,.14,.018);let A=Ye(i,f,.078),P=Ge(i,c,[0,0,0],[.12,.074,.065],.02,.72,20),w=[-.13,.13].map(()=>Ye(i,f,.034,32));return C=>{let R=C.handles.find(N=>Math.sign(N.base[0])===M&&/^(move|let)/.test(N.id));P.visible=!!R,R&&P.position.fromArray(R.point),w.forEach((N,H)=>N([M*(.56+.34*H),-1.19+.56*H,.85+.16*C.beat],R?.point,[M*.03,-.11,.2],R?1:0));let I=C.handles.find(N=>Math.sign(N.base[0])===M&&tx(N.base[0])>2.2&&N.delta[0]===0);T.visible=!!I,I&&(T.position.set(I.base[0],0,1.71),_.position.y=I.point[1]);let F=C.state[M<0?"tubeL":"tubeR"],D=C.phase==="drains"||F>.05;A([M*.61,-3.4,1.17],[M*(.67+.44*F),-2.19+F*1.15,1.02],[M*.19,.012,.063],D?1:0)}}),p=Ye(i,o,.077),v=Ye(i,d,.061),b=to(12,()=>Ge(i,u,[0,0,0],[.033,.034,.041],.05,1,9)),y=Me(n,d,52,9),S=to(18,()=>Ge(n,d,[0,0,0],[.04,.04,.05],.09,1,11));return M=>{let T=M.state,_=M.pump;i.visible=M.overview&&!M.chest,i.visible&&(m.forEach(w=>w(M)),g.forEach(w=>w(M)),x.visible=_.cross>.01||M.phase==="clamp",x.position.set(1.42-1.85*_.cross,1.74,1.18),p([1.74,3.6,1.46],[1.55-.5*T.divideL,-1.08-.87*T.divideL,1.16],[.23,.16,.28],M.cor&&!M.sites[0].ties.length?1:0),v([.96,1.35,1.07],[1.41,.32,.88],[.02,.005,.067],T.atrialCut&&!M.sites[2]?.ties.length?T.atrialCut:0),b.forEach((w,C)=>{w.visible=C<_.air*12,w.position.set(-.49+.23*wt(C*17+M.clock),1.04+(3*C+M.clock*2.6)%10/18,1.28+.13*yn(13*C))})),y.visible=M.overview&&M.pool>.007,y.visible&&y.setShape((w,C)=>{let R=Qe*w,I=jg(M.pool)*C*(1+.054*yn(7*R)+.093*wt(5*R+M.clock*.37));return[.15+1.18*I*yn(R),-1.59+.5*I*wt(R),1.04+.028*(1-C)+.01*wt(22*C-M.clock*8)]});let P=M.hand.find(w=>w?.grip?.kind==="cut")?.p||M.handles.find(w=>w.id==="pack")?.point||M.wounds.at(-1)?.p||[-.36,2.04,1];S.forEach((w,C)=>{if(w.visible=M.overview&&M.spill>.009&&C<M.spill*82,!w.visible)return;let R=(M.clock*1.21+C*.31)%1,I=Re(P,.094*wt(C*46),-.72*R*R,.124+.06*wt(R*nx));w.position.fromArray(I),w.scale.setScalar(.028+jg(M.spill)*.06*(1-R))})}}var{cos:Qd,sin:an}=Math;function gh(n,e,t=!1,i=!1){let s=i?[[1.78,3.7,1.02],[1.55,2.05,1.14],[1.44,1.39,1.23],[1.19,.46,1.39],[.81,-.32,1.38],ac.at(-1)]:ac;Xi(n,e,!0);let r=Ns(1478),a={value:0},o={value:0},l={value:0},c={value:new Le},f=new Et;n.add(f);let h={value:new B},u={value:new B},d={value:new B},m={value:new B},x={value:0},g={value:0},p={value:0},v=(...K)=>{let ie=e.skin(...K);return Object.assign(ie.uniforms,{pulse:a,late:o,stability:l,anchor:c,contactA:h,contactB:u,tugA:d,tugB:m,unload:x,remodel:g,lift:p}),ie.vertexShader=Hp+ie.vertexShader.replace("  if(tissue==1.",Wp+"  if(tissue==1."),ie},b=v("#a94f54",2.05,1.41,.67,1.09,1,9),y=v("#8b3840",1.47,1.29,.7,1.05,1,6),S=v("#983239",.57,.65,.51,.64,1,5),M=v("#c07767",1.4,.93,.68,.84,1,5),T=v("#623e53",.7,.64,.46,.68,1,5),_=v("#955966",1.1,.72,.78,.84,1,5),A=v("#d19372",1.06,.89,.72,1.09,1,2),P=v("#e5ad88",1.06,.89,.55,.97,1,2),w=v("#f7c7b2",1.28,.57,.69,.89,.18,4);Me(f,b,184,118).setShape((K,ie)=>Ir(ie,rt*K)),Pt(f,M,[[-.33,1.08,-.35],[-.45,1.91,-.16],[-.34,2.5,-.28],[.16,2.83,-.42],[.78,2.59,-.84],[.91,1.42,-1.47]],.495,.36,76,40);for(let K=0;K<3;K++){let ie=-.32+.31*K;Pt(f,M,[[ie,2.66,-.38],[ie+.02,3.11,-.45],[ie+.14*(K-1),3.62,-.54],[ie+.24*(K-1),4.5,-1.4]],.153,.098,28,18)}Pt(f,_,[[-.5,.64,.24],[-.19,1.19,.5],[.18,1.64,.36],[.58,2.07,-.18],[1.47,2.3,-.93],[2.74,2.38,-1.78]],.4,.263,54,34),Pt(f,_,[[.49,1.9,-.06],[.27,2.01,-.73],[-1.49,2.05,-.8],[-2.14,2.23,-1.37]],.26,.22,38),Pt(f,T,[[-1.54,-1.14,-1.08],[-1.54,.98,-.54],[-1.4,2.1,-.38],[-1.52,3.6,-.88]],.35,.27,40,28),Ge(f,y,[-1.66,.86,-.21],[.85,1.13,.87],.065,.87,92).rotation.z=-.27,Ge(f,y,[.96,1.25,-.48],[.92,.71,.93],.094,.91,85).rotation.z=.16,Ge(f,y,[-1.13,1.42,.39],[.71,.45,.37],.13,.74,70).rotation.z=-.25,Ge(f,y,[.89,1.33,.31],[.51,.33,.38],.17,.83,64).rotation.z=.44;let R=(K,ie,pe)=>{let Z=Ir(K,ie);return Z[2]+=pe,Z},I=(K,ie)=>Array.from({length:K},(pe,Z)=>ie(Z/(K-1))),F=I(54,K=>{let ie=.9-.862*K;return R(ie,ki(ie),.103-.045*K)});F.unshift([.27,1.48,.12],[.05,1.39,.56]),Pt(f,S,F,.085,.026,132,19);let D=K=>ki(K)-.145+.024*an(K*17);Pt(f,T,I(58,K=>{let ie=.09+K*.79;return R(ie,D(ie),.044)}),.022,.074,97,14);for(let K=0;K<14;K++){let ce=function(_e,fe){let he=(r()-.5)*.38;return I(26,re=>{let ue=_e+(1-_e)*re,O=Z*(1-ue*X)-.024*an(ue*5+K)*ue-.01*an(11*ue+K),Ce=te(O+fe*re+.008*an(8*re)),ge=(ie?ki(Z):D(Z))+pe*(.24+Z*G)*ue+.056*an(10*ue+K)*ue+he*re+.025*an(6*re)*re;return R(Ce,ge,.052-.034*ue)})},ie=K%2===0,pe=ie?1:-1,Z=.815-.05*K+.026*(r()-.5),X=.15+r()*.26,G=.57+.41*r(),oe=(_e,fe=0)=>{let he=Z*(1-_e*X)-.024*an(_e*5+K)*_e-.01*an(11*_e+K),re=(ie?ki(Z):D(Z))+pe*(.24+Z*G)*_e+.056*an(10*_e+K)*_e+fe;return R(he,re,.051-.038*_e)},te=_e=>Math.max(.03,Math.min(.875,_e)),Ne=ie?S:T;Pt(f,Ne,I(29,_e=>oe(_e)),.042,.004,39,10);for(let _e=1;_e<4;_e++)Pt(f,Ne,ce(.17*_e,(_e%2?1:-1)*(.05+r()*.09)),.018,.002,22,7)}for(let K of[-1,1])Pt(f,K<0?S:T,I(29,ie=>R(.838+.027*an(4*ie),K*ie*1.9,.056)),.079,.041,56,14),K<0&&Pt(f,S,I(27,ie=>R(.832-ie*.583,-1.25+.51*ie,.048)),.052,.014,48,10);let N=new sn;for(let K of[A,P]){let ie=new Vi(new En(1,11,8),K,490);ie.frustumCulled=!1;for(let pe=0;pe<ie.count;pe++){let Z=pe<184,X=r()<.5?-1:1,G=Z?.817+r()*.093:.14+.712*r()**.64,oe=Z?(r()-.5)*2.86:ki(G)+X*(.056+.165*r()**2),ce=Z?.04+.065*r():(.015+.053*r())*(.49+G),te=R(G,oe,.012+r()*.016);N.position.set(...te),N.rotation.set(.18*r(),oe,r()*3),N.scale.set(ce*1.82,ce*1.21,ce*.31),N.updateMatrix(),ie.setMatrixAt(pe,N.matrix)}f.add(ie)}Me(f,w,26,87).setShape((K,ie)=>{let pe=.19+.64*ie;return R(pe,ki(pe)+.45*(K-.54),.062+.13*an(K*Math.PI)**2+.012*an(31*K+76*ie))});for(let K of[-1,1])Me(f,P,34,125).setShape((ie,pe)=>{let Z=.104+.745*pe,X=ki(Z)+K*(.039+ie*(.182+.045*an(Z*28)+.046*Qd(Z*36)));return R(Z,X,.029+.018*an(65*pe+4*ie)+.017*Qd(29*ie+146*pe)-.094*ie**5-.013*(ie-.49)**2)});for(let K of[-1,1])Me(f,w,33,105).setShape((ie,pe)=>{let Z=.19+.654*pe,X=ki(Z)+K*(.073+ie*(.56+.061*an(Z*28)));return R(Z,X,.024+.086*(1-ie)**2+.009*an(pe*71+4*ie))});for(let K of[-1,1])Me(n,e.skin("#b68890",1.34,1.82,.88,1.2,1,4),46,100).setShape((pe,Z)=>{let X=(Z-.5)*8;return[K*(2.89+.18*X+.28*an(Z*5)+.069*an(29*Z)+1.49*pe),X,-.57+pe*2.35+.07*Qd(15*pe+5*Z)+.029*an(51*pe+21*Z)]});let H=v("#e4b36d",.44,.56,.44,.7,1,5);for(let K=0;K<6&&!t;K++){let ie=Ui(.583+K*.012);ie[2]+=.051,Ge(f,H,ie,[.076+.026*an(K*.75),.085,.048],.22,.88,19)}let j=Pt(f,v("#ce6763",.82,.95,.46,.81,1,5),s,i?.085:.127,i?.065:.106,86),q=v("#80ccd3",.4,.57,.11,.8,1,5),$=Array.from({length:12},(K,ie)=>{let pe=ie*Math.PI/6-.45;return{s:Ye(f,q,.012),a:pe,knot:Ge(f,q,$s(pe,1.21),[.029,.024,.038],.085,1,14)}}),Q=Array.from({length:11},()=>Ge(n,e.steel("#ffddac"),[0,0,0],[.029,.034,.029],0,1,10));return K=>{let ie=K.progress("graft");if(j.visible=!!ie||K.step.kind==="graft",j.visible){let pe=j.geometry.index.count/3;j.geometry.setDrawRange(0,Math.ceil(pe*(.35+.65*ie))*3)}$.forEach(({s:pe,a:Z,knot:X},G)=>{let oe=z(K.progress("pass"+Math.floor(G/3))*3-G%3),ce=$s(Z,.59),te=$s(Z,1.27-.22*K.progress("bind"));ce[2]+=.045,te[2]+=.062,pe(ce,te,[0,0,.123-.076*K.progress("bind")],oe),X.visible=oe>.9,X.position.fromArray(te)}),Q.forEach((pe,Z)=>{if(pe.visible=!!K.tracers&&K.graft>.12,!pe.visible)return;let X=It(s,(Z/11+K.transport*.54)%1);X[2]+=.132,pe.position.fromArray(K.pose(X))}),x.value=K.drain||0,g.value=K.remodel||0,p.value=K.lift||0,K.contacts&&(h.value.fromArray(K.contacts[0].p),u.value.fromArray(K.contacts[1].p),d.value.fromArray(K.contacts[0].d),m.value.fromArray(K.contacts[1].d)),a.value=K.beat,o.value=K.late,c.value.fromArray(K.anchor),l.value=K.stable}}var{sin:no,cos:io}=Math;function Ti(n,e,t,i){let s=Me(n,e,8,t),r=new B,a=new B,o=new B,l=new B;return c=>{if(s.visible=!!c,!c)return;let f=s.geometry.attributes.position;r.set(0,0,1);for(let h=0;h<=t;h++){o.fromArray(c[Math.min(h+1,t)]).sub(l.fromArray(c[Math.max(0,h-1)])).normalize(),Math.abs(o.dot(r))>.997&&r.set(0,1,0),a.crossVectors(o,r).normalize(),r.crossVectors(a,o).normalize();let u=i(h/t);for(let d=0;d<=8;d++)l.fromArray(c[h]).addScaledVector(r,u*io(rt*d/8)).addScaledVector(a,u*no(rt*d/8)),f.setXYZ(h*9+d,l.x,l.y,l.z)}f.needsUpdate=!0,s.geometry.computeVertexNormals()}}function rx(n,e,t){let i=new is(28),s=Ti(n,e.steel("#f1e5de",1),30,x=>.014*(.075+.925*ct(x*4))),r=Ti(n,t,i.n,()=>.0095),a=Ye(n,t,.009,28),o=Ti(n,t,64,()=>.012),l=Ti(n,t,24,()=>.011),c=Ti(n,t,18,()=>.009),f=new is(24),h=new is(18),u=-1,d=-1;function m(){o(null),l(null),c(null)}return(x,g,p,v,b,y)=>{let S=g[1];if(!x.sewing||S.name!=="needle"){m(),s(null),r(null),a([0,0,0],[0,0,0],[],0),u=-1;return}let M=x.stitchIndex,T=x.fraction,_=zn[M],A=Bm(T),P=p(_,.855),w=Xs(_,1.39,x);w[2]+=.079;let C=x.target,R=b||u!==M||d!==x.stitchStage;if(u=M,d=x.stitchStage,x.stitchStage){s(null);let G=x.stitchStage===2,oe=G?1:T,ce=G?ct(T):0,te=Fe(P,w,.44);te[2]=Math.max(P[2],w[2])+.048;let Ne=As(M),_e=g[0],he=x.traction||y||x.assisted?_e.pos:x.supportPoint,re=x.held||y?S.pos:C,ue=Fe(Ne,te,ce);ue[0]+=.16*(he[0]-x.supportPoint[0])*(1-ce),ue[1]+=.16*(he[1]-x.supportPoint[1])*(1-ce);let O=Array.from({length:65},(ye,k)=>{let E=k/64,W=oe*E,se=W*rt,xe=.275*(1-ce)+.038,le=.058*Math.sin(2*se)+.087*(E-.5);return[ue[0]+xe*Math.cos(se),ue[1]+xe*.89*Math.sin(se),ue[2]+le*(1-.68*ce)+.067*Math.sin(se+S.roll)*(1-ce)]});o(oe>.004?O:null);let Ce=O[0],ge=O.at(-1),De=1-ce;l(f.solve(te,he,.018+.12*De,v,R)),c(h.solve(w,Ce,.01+.081*De,v,R)),r(i.solve(ge,re,.009+.18*De,v,R)),a(P,te,[-.012,.012,.06*(1-ce)+.018]);return}m();let I=x.held&&ut(S.goal,C)<.48,F=T>.015&&!x.held&&!y,D=I||F?C:S.pos,N=_+.58*S.roll+.12,H=1.06-1.86*ct(T*2)+1.23*A,j=.254,q=Array.from({length:31},(G,oe)=>{let ce=2.59*oe/30,te=j*(no(H)-no(H+ce)),Ne=.093*no(ce)*io(S.roll);return[D[0]+te*io(N)-Ne*no(N),D[1]+te*no(N)+Ne*io(N),D[2]+j*(io(H)-io(H+ce))]});s(q);let $=q.at(-1),Q=q[21],K=p(_-.37,.81);K[2]+=.025;let ie=ct((T-.17)/.35),pe=Fe(K,P,ie),Z=$,X=Fe(pe,w,ct((T-.51)/.11));if(a(P,w,[0,0,-.185],ct((T-.13)/.42)),v||R){let G=i.solve(X,Z,.61*(1-A)+.006,v,R);r(G)}if(!F)return{handle:Q,roll:S.roll+H*.67}}}var{sin:Dt,cos:Xn,PI:pr,exp:ep,sqrt:hM}=Math;function ax(n,e,t){let i=e.skin(t.cor?"#ac5f55":"#a25252",1.68,2.76,.36,.74,1,6),s=e.skin(t.cor?"#d1987d":"#d77a69",1.63,1.33,.51,.88,1,6),r=e.skin("#883336",1.06,1.65,.45,.86,1,5),a=e.steel("#afbebc"),o=e.skin("#efe1cb",1,1,.11,.72,1,5),l=e.skin("#7ba4b1",1,1,.19,.57,1,7),c=e.skin("#85263a",.7,1.1,.37,.93,1,6),f=[];for(let m of[-1,1]){let x=m<0?"flapL":"flapR",g=Me(n,i,44,91),p=Me(n,s,13,91),v=Array.from({length:9},(S,M)=>Ye(n,M%3?c:r,M%3?.009:.015,19)),b=new Et;n.add(b),Pt(b,a,[[.057,0,.025],[0,0,.09],[.25,0,.12],[1.88,.17,.4]],.056,.046),Pt(b,a,[[.06,-.16,0],[0,-.12,.06],[0,.14,.06],[.06,.18,0]],.035,.037),b.rotation.z=m<0?pr:0;let y=Ye(n,o,.024,22);f.push(S=>{let M=S.state[x],_=S.hand.find(w=>w?.grip?.id===x)?.09:.015,A=(w,C)=>{let R=(C-.5)*7.75,I=ep(-.54*R*R),F=.48+1.67*M+.084*Xn(R*2.3+m)+.047*Dt(R*4.6+m)-.27*R*R*.23+.13*m*Dt(R*.73);return[m*(F+w*3.13+.09*Dt(4*R+7*w+m)*w),R,1.4+.1*M+_*I+.13*Dt(w*9+R*1.76)*w-.22*Dt(pr*w)+.016*Dt(43*w+6*R+m)+.012*Xn(18*R+4*w)+.025*S.beat]};g.setShape(A),p.setShape((w,C)=>{let R=A(.034*w,C);return Re(R,-m*.082*Dt(w*pr),0,.049*Dt(w*pr)-.25*(1-w)**4)});for(let w=0;w<v.length;w++){let C=.075+.095*w+.032*Dt(16*w+m);v[w](A(.06+.04*Xn(2*w),C),A(.34+.09*Xn(w),C+.054*Dt(w*23+m)),[0,.076*Dt(22*w+m),.01])}let P=A(.014,.51);b.position.fromArray(P),b.visible=S.phase==="expose"||S.phase==="close"||M<.76,y(P,[m*3.4,.91,1.81],[0,-.063,.09],M)})}let h=new Et;n.add(h);let u=f.length,d=Ye(n,l,.031,17);if(n=h,t.cor){let m=[-1,1].map(()=>Me(n,s,19,72)),x=Ye(n,c,.024,34),g=Me(n,i,40,52),p=Me(n,r,52,13),v=Ye(n,o,.041,21),b=[0,1].map(()=>({tape:Ye(n,l,.044,26),stem:Ye(n,a,.032,26),tab:Ge(n,l,[0,0,0],[.13,.062,.08],.035,1,12)}));f.push(y=>{let S=y.state,M=y.spec.angle+y.m.workingAngle,T=(w,C,R)=>[w*Xn(M)-C*Dt(M),C*Xn(M)+w*Dt(M),R],_=S.slit<.99&&y.phase!=="seam"&&!y.testing&&S.seat<.8;m.forEach((w,C)=>{w.visible=_,_&&w.setShape((R,I)=>{let F=(I-.5)*2.59,D=z(.5+F/1.82),N=ct(z((S.slit-D+.028)*12))*hM(Math.max(0,1-(F/1.26)**2)),H=Li(y,"slit",D)*N*(1-R)+(C?1:-1)*(.79*N+(.94-.79*N)*R);return T(H,F,.99-.196*H*H-.087*F*F+.039*y.beat+.016*Xn(19*F+8*H)+.018*Dt(17*H-6*F))})}),x(T(Li(y,"slit",S.slit),-.91+S.slit*1.82,1.02),T(0,.91,1.02),[.015,0,.045],_?1:0);let A=[1.14-.91*S.bridge-.23*S.seat+S.skew*(1-S.seat),1.42-.24*S.bridge-1.18*S.seat,1.24+.09*Dt(pr*S.seat)],P=S.seat<.84&&y.phase!=="expose";if(g.visible=p.visible=P,P){let w=function(C,R,I=.25){let F=Fe(A,[1.21,3.05,.93],R),D=C*Qe,N=(I+.018*Dt(17*R))*(1+.17*ep(-14*R));return Re(F,.35*Dt(pr*R)+N*Xn(D),.5*N*Dt(D),N*Dt(D)+.016*Dt(5*D+13*R))};g.setShape(w),p.setShape((C,R)=>w(C,0,.24*R))}v(Re(A,-.25,.06,.14),Re(A,.22,.02,.15),[.018,-.09,.156],P?1:0),b.forEach(({tab:w,tape:C,stem:R},I)=>{let F=I?S.proximal:S.distal,D=I?[.46+.78*F,1.36+.19*F,1.21]:[-1.21-.63*F,-1.07-.35*F,1.03],N=S.seat>.81&&y.phase!=="close";w.visible=N,w.position.fromArray(D),C(I?[.31,1.13,1.11]:[-.76,-1.29,.69],D,[.04,.13+.16*F,.2],N?1:0),R(D,Re(D,I?1:-1,.5,.24),[0,0,.074],N?1:0)})})}else{let m=[-1,1].map(()=>Ye(n,o,.019,35)),x=[-1,1].map(()=>Ye(n,o,.014,22)),g=Me(n,l,128,13),p=[-1,1].map(y=>({tip:Ge(n,l,[0,0,0],[.105,.063,.072],.04,1,15),pair:[0,1].map(()=>Ye(n,o,.017,21))})),v=Me(n,new hn({color:9420504,side:un,transparent:!0,opacity:.14,depthWrite:!1}),72,19),b=Ye(n,e.skin("#d1eefa",1,.5,.15,.58,.44,5),.057,28);f.push(y=>{let S=y.state,M=y.sites[0].m,T=y.sites[1].m,_=[-.76+.76*S.anchor+S.skew*.22,.05-.52*S.anchor,1.02+.013*Dt(3*y.clock)];m.forEach((P,w)=>{P([-.78+.064*w,-.24,-.48],Re(_,(w?1:-1)*.045),[(w?1:-1)*.19*(1-.84*S.anchor),.14,.07],y.phase==="anchor"||y.phase==="leaf"&&!y.sites[0].ties.length?1:0);let C=w?1:-1,R=S[w?"cordR":"cordL"],I=M.point(at(w?.76:.24,0));x[w](I,[C*(.27+.9*R),-.62-.24*R,1.12+.13*R],[0,.13*(1-R),.19*(1-R)],y.phase==="adjust"?1:0)}),g.visible=!!y.bandVisible||y.phase==="align",g.visible&&g.setShape((P,w)=>{let C=.087*Xn(Qe*w);return Re(T.point(at(P,1)),y.secondary?C*Xn(Qe*P):0,y.secondary?C*Dt(Qe*P):C,.059*Dt(Qe*w))}),p.forEach(({tip:P,pair:w},C)=>{let R=y.phase==="tether"||y.phase==="align",I=C?1:-1;P.visible=R;let F=R?y.handles[C]:null;R&&P.position.fromArray(F.point),w.forEach((D,N)=>{let H=y.phase==="tether"?M.papillary(I):T.point(at(T.norm((C?0:.5)+(N?1:-1)*.046),1));D(Re(H,.084*(2*N-1),.023,0),F?.point,[.12*I*(2*N-1),.06,.23],R?1:0)})}),v.visible=S.fill>.02&&y.phase!=="close",v.material.opacity=(.07+.18*S.fill)*(y.phase==="clear"?y.pool:.94),v.visible&&v.setShape((P,w)=>{let C=Math.sqrt(w*S.fill),R=P*Qe;return[C*1.75*Xn(R),C*1.12*Dt(R),.78+.21*S.fill+.027*Xn(18*C-7*y.clock)+.021*Dt(6*R+4*y.clock)*C]});let A=y.hand.find(P=>P?.grip?.id==="fill");b(A?.p||_,[.04,.13,.62],[.057,0,.05],A?1:0)})}return m=>{h.visible=!m.overview&&!m.closing;let x=m.state.atrium;d([.89,1.07,.85],[.95+.86*x,1.11+.48*x,1.1],[.07,-.056,.25],m.phase==="access"?1:0);for(let g=0;g<(h.visible?f.length:u);g++)f[g](m)}}function ox(n,e){let t=e.skin("#4e0c1b",.98,.9,.4,.63,1,6),i=e.skin("#a64849",1.71,1.63,.57,.84,1,6),s=e.skin("#c4746b",1.11,1.51,.7,.8,1,4),r=e.skin("#521e38",.51,.71,.06,.62,1,6);Me(n,t,101,32).setShape((l,c)=>[7*l-3.5,6*c-3,.13+.13*Dt(4*l)*Xn(5*c)]);let o=[0,1].map(l=>{let c=Me(n,i,112,40),f=Me(n,s,92,11),h=Array.from({length:9},(u,d)=>Ye(n,r,.009+d%3*.004,24));return u=>{function d(m,x){let g=(m-.5)*2.17+.5,p=z(g),v=g-p,b=u.point(at(p,l),x*3.1),y=ep(-Math.abs(v)*23);return[b[0]+v*2.89,b[1]*y+(1-y)*(l?1:-1)*(x*3.1-.03),b[2]+.13*Dt(4*pr*x)+.051*Dt(m*23+x*5)+.018*Xn(x*57+29*m)-x*.18]}c.setShape(d),f.setShape((m,x)=>Re(d(.5+(m-.5)/2.17,x*.041),0,0,.014+.07*Dt(pr*x)-.12*(1-x)**5)),h.forEach((m,x)=>{let g=.19+x*.075;m(d(g,.09),d(g+.087*Xn(9*x),.51),[.067*Dt(x*17),.12,.038])})}});return l=>o.forEach(c=>c(l))}var{sin:pt,cos:on,PI:Zi,exp:uM,abs:dM}=Math,bn=(n,e,t=4,i=1)=>n.skin(e,i,i*.81,.62,.87,1,t),lx=(n,e=40)=>Array.from({length:e+1},(t,i)=>n(i/e));function cx(n,e,t){Xi(n,e,!0);let i=Ns(1719),{width:s,length:r,angle:a}=t,o=bn(e,"#b85753",6,1.45),l=bn(e,"#d99581"),c=bn(e,"#59141e",8,.7),f=bn(e,t.vein?"#955265":"#cf796c",4,.91),h=bn(e,"#e6a48e",5,.71),u=bn(e,"#98403c",9,2.3),d=bn(e,"#e4ab84",2,.82),m=bn(e,"#6c3440",6,.61),x=bn(e,"#9f2332",5,.46),g=new Et;n.add(g),g.rotation.z=a,Me(g,u,138,106).setShape((I,F)=>{let D=10*(I-.5),N=9*(F-.5),H=-.33+.13*on(2*N+D)+.11*pt(4*D+3*N)+.047*on(15*N-3*D)+.029*pt(33*D+7*N);return[D,N,H-.14*uM(-D*D)]});for(let I of[-1,1]){for(let D=0;D<81;D++){let N=I*(s+.46+i()*1.41),H=(i()-.5)*6,j=.16+i()*.25,q=Ge(g,d,[N,H,-.196+.115*i()],[j,.78*j+.15*i(),j*.76],.107,.85,23);q.rotation.z=i()}let F=D=>[I*(s+.69+.27*pt(D*5+I)),(D-.5)*6,.229+.039*pt(19*D)];Pt(g,I===1?m:x,lx(F),.076,.041);for(let D=0;D<9;D++){let N=F(.09+D*.1);Pt(g,D%2?x:m,lx(H=>Re(N,I*H*1.48,.52*H+.067*pt(8*H),.024*pt(H*11)),12),.026,.002,19,7)}}t.branch&&Pt(g,o,[[s*.33,.87,.28],[s+.35,1.24,.28],[1.83,1.56,.29],[2.16,2.69,.14]],.226,.089);let v=e.steel("#b9c1bb"),b=e.steel("#537999"),y=new Et;g.add(y);for(let I of[-1,1]){let F=I*(s+1.08);Pt(y,v,[[F,-1.34,.38],[F-.037*I,0,.44],[F,1.37,.38]],.068,.072),Pt(y,b,[[F,1.37,.38],[F*.91,1.67,.42],[F*.46,1.94,.51],[0,1.99,.55]],.091,.087);for(let D=0;D<7;D++)Ge(y,v,[F,-1.24+.39*D,.41],[.096,.085,.091],.023,1,13)}let S=Me(n,c,120,13),M=Me(n,o,120,22),T=Me(n,f,120,22),_=Me(n,l,120,8),A=Me(n,h,120,8),P=Me(n,f,76,30),w=e.skin("#61141c",.67,.67,.02,.29,1,5),C=Me(n,w,120,14),R=Me(n,bn(e,t.vein?"#aa6b7e":"#c56d64",6,.75),72,36);return I=>{let F=I.m;if(I.operation){y.visible=I.phase!=="expose"&&I.phase!=="close",g.rotation.z=a+F.workingAngle;let q=(1-I.state.foot)*1.85;y.position.set(-.41*q,q,.15*q);for(let $ of[A,R,P,T])$.visible=I.state.seat>=.84;_.visible=I.state.slit>.05}let D=(q,$)=>F.point(at(q,$)),N=(q,$,Q)=>[q*on(a)-$*pt(a),q*pt(a)+$*on(a),Q],H=F.late*t.motion;g.position.set(.029*H,.042*H,.079*H),S.setShape((q,$)=>{let Q=Fe(D(q,0),D(q,1),$);return Q[2]-=.051+.126*pt($*Zi)-.093*F.at(at(q)).seal,Q}),M.setShape((q,$)=>{let Q=Qe*q,K=D(q,1),ie=(s+.69)*on(Q),pe=4.21*pt(Q),Z=N(ie,pe,-.18+.61*pt(Q)**2+.07*H),X=Fe(K,Z,$);return X[2]+=.146*pt(Zi*$)+$*(.042*pt(12*Q+$*9)+.036*on(43*Q+3*$)),X}),_.setShape((q,$)=>{let Q=F.point(at(q,1),.095*$);return Q[2]+=.009+.056*pt($*Zi)+.01*on(89*q),Q}),T.setShape((q,$)=>{let Q=D(q,0),K=q*Qe,ie=N(.17*on(K)-.074,.38*pt(K)+.13,-.87),pe=Fe(Q,ie,$);return pe[2]+=.043*pt($*Zi)+.007*pt(9*K+$*6),pe}),A.setShape((q,$)=>{let Q=F.point(at(q,0),.088*$);return Q[2]+=.014+.046*pt($*Zi)+.014*on(21*Qe*q),Q}),C.setShape((q,$)=>{let Q=Qe*q,K=D(q,0),ie=I.clock;return[K[0]*$,K[1]*$,.467+.034*F.beat+.006*pt(9*K[1]*$+3*K[0]*$-3*ie)+.003*on(17*K[0]*$+3*ie+2*pt(K[1]*$*8))+.009*$*pt(Q*5+4*ie)]});function j(q,$,Q){let K=D(.074+.352*q,0),ie=(q-.5)*Zi,pe=-.55*pt(ie)+(I.operation?.34:-1.99)*$+.173*pt(Zi*$),Z=r*.73+3.46*$-.54*dM(pt(ie))*(1-$),X=N(pe,Z,.81+.144*H+.24*$+(Q?-.37:.43)*on(ie)),G=z($*2.72),oe=Fe(K,X,G*(2-G));return oe[2]+=.018*pt(17*q+$*3)+.027*on(6*q+21*$),oe}P.setShape((q,$)=>j(q,$,!1)),R.setShape((q,$)=>j(q,$,!0))}}function fx(n,e,t){Xi(n,e);let i=bn(e,"#ab554e",6,1.89),s=bn(e,"#da9d87",4,1.4),r=bn(e,"#efbb9e",5,.89),a=bn(e,"#edcfb1",5,.372),o=bn(e,"#922e35",6,.81),l=bn(e,"#c97769",4,1.32),c=bn(e,"#521520",8,1.73);Ge(n,c,[0,0,-2.08],[2.5,2.17,1.03],.16,.96,50);let f=[];for(let m of[-1,1]){let x=m*.81,g=Ge(n,o,[x,-.29,-1.07],[.39,.48,.7],.12,.88,43);g.rotation.y=m*.32,f.push(p=>g.position.fromArray(Re(p.papillary(m),m*.02,-.03,-.5)));for(let p=0;p<6;p++)Pt(n,o,[[x,-.32,-.81],[x+.089*p,-.56,-1.24],[x+m*.53,-1.05,-1.98]],.065,.14,17,9)}Me(n,i,154,46).setShape((m,x)=>{let g=Qe*m,p=.974+1.46*x;return[1.89*on(g)*p,1.32*pt(g)*p-.094,.52+1.03*x*x+.168*pt(Zi*x)+x*(.113*pt(g*12+x*9)+.075*on(23*g-x*6)+.056*pt(43*g))]}),Me(n,l,132,15).setShape((m,x)=>{let g=Qe*m,p=.988+.23*x;return[1.89*on(g)*p,1.32*pt(g)*p-.091,.53+.113*pt(Zi*x)+.032*pt(14*g+3*x)+.031*on(26*g+3*x)]});let u=[];for(let m of[-1,1]){let x=t.shape==="cleft"&&m===-1;for(let g of x?[-1,1]:[0]){let p=g===1?t.center:-1.89,v=g===-1?t.center:1.89,b=Me(n,s,g?59:118,32),y=Me(n,r,g?54:108,6),S=Array.from({length:11},()=>Ye(n,l,.005,17)),M=Me(n,s,g?54:108,6),T=Array.from({length:g?9:18},(_,A)=>({stem:Ye(n,a,.011,13),fork:Ye(n,a,.007,8)}));u.push(_=>{let A=(P,w)=>_.leaf(p+P*(v-p),w,m,g);b.setShape((P,w)=>{let C=A(P,w);return C[2]+=.013*pt(59*P+w*7+pt(13*P))+.014*on(29*P+5*w)*pt(Zi*w),C}),M.setShape((P,w)=>Re(A(P,1),0,m*(.004+.035*w),-.082*w)),y.setShape((P,w)=>Re(A(P,.96+.04*w),0,0,.009+.011*pt(Zi*w))),S.forEach((P,w)=>{let C=.074+.084*w,R=A(C,.41+.12*pt(32*w)),I=A(C+.016*pt(w*17),.975),F=A(C+.012*pt(w*17),.7);P(R,I,F.map((D,N)=>D-(R[N]+I[N])*.5+(N===2?.022:0)))}),T.forEach(({stem:P,fork:w},C)=>{let R=(C+.55)/T.length,I=A(R,1),F=Re(_.papillary(I[0]<0?-1:1),.083*on(C*17),.13*m),D=Fe(F,I,.59);P(F,I,[.083*on(C*31),.126*m,.09*_.open]),w(D,A(z(R+.04),.974),[0,.04*m,.02])})})}}let d=t.shape==="band"&&Me(n,bn(e,"#83b5b6",7,.78),100,12);return m=>{f.forEach(x=>x(m.m)),u.forEach(x=>x(m.m)),d&&d.setShape((x,g)=>Re(m.m.point(at(x,1)),0,.083*on(Qe*g),.059*pt(Qe*g)))}}var{PI:Tl,sin:bt,cos:Mn,abs:tp,atan2:so,exp:hx,sqrt:xh}=Math,np=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),Yn=(n,e=.04)=>Re(n,0,0,e);function pM(n,e,t){let i=e.skin(t.id==="coronary"?"#283751":"#d3e3de",.35,.45,.16,.64,1,5),s=e.skin(t.id==="coronary"?"#425773":"#b2cdc8",.37,.34,.2,.69,1,5),r=e.steel("#f3eee5"),a=Ti(n,r,36,S=>.017*(.045+.955*ct(S*4.3))),o=Ti(n,i,28,()=>.0095),l=Ti(n,i,68,()=>.011),c=Ti(n,i,20,()=>.011),f=Ti(n,i,16,()=>.011),h=Ye(n,i,.011,19),u=new is(16),d=new is(28),m=new is(20),x=Ye(n,i,.012,29),g=Ti(n,s,36,()=>.014),p=[];function v(){return{connector:Ye(n,i,.011,28),thread:Ye(n,i,.012,18),loop:Ye(n,s,.01,16),pair:[0,1].map(()=>Ye(n,i,.009,17)),knot:Ge(n,s,[0,0,0],[.048,.032,.026],.19,.75,14),tips:[0,1].map(()=>Ye(n,i,.01,9))}}let b,y;return(S,M,T)=>{let _=S.driver??1,A=1-_,P=S.working,w=M[_],C=S.operation?(S.chest?[S.skin]:S.sites).filter(X=>S.closing===(X.m.spec.shape==="incision")).flatMap(X=>[...X.ties,...X.m===S.m?S.pending:[]].map(G=>({t:G,g:X.m}))):S.ties.map(X=>({t:X,g:S.m})),R=b!==P||y!==S.stage;for(b=P,y=S.stage;p.length<C.length;)p.push(v());p.forEach((X,G)=>{let{t:oe,g:ce}=C[G]||{};if(X.knot.visible=!!oe&&!oe.running,!oe){for(let re of[X.thread,X.loop,X.connector,...X.pair,...X.tips])re(null,null,[],0);return}let te=Yn(ce.point(oe.a)),Ne=Yn(ce.point(oe.b)),_e=Yn(Fe(te,Ne,.52),.079-.055*oe.load),fe=Bn(te,Ne);X.thread(te,_e,[.01,-.017,.041-.036*oe.load]),X.loop(_e,Ne,[-.01,.022,.035-.029*oe.load]),X.knot.position.fromArray(_e),X.knot.rotation.z=so(fe[1],fe[0]),X.tips.forEach((re,ue)=>re(_e,Re(_e,(ue?1:-1)*.085,.067*Mn(4*G+ue),.045),[0,.012,.029],oe.running?0:1));let he=C[G-1];if(S.operation&&he&&oe.chain===he.t.chain&&he.g===ce){let re=Yn(ce.point(he.t.b)),ue=oe.pending?.15-.127*z((oe.tension||0)*1.56):.045-.025*z(oe.load),O=ce.loop?Yn(ce.point(at(ce.norm(he.t.b.u+.5*ce.diff(oe.a.u,he.t.b.u)),oe.a.l))):Fe(te,re,.5);X.connector(re,te,Re(Bn(O,Fe(re,te,.5)),0,0,ue))}else X.connector(null,null,[],0);X.pair.forEach((re,ue)=>{let O=ue?Ne:te;if(ce.spec.shape==="chord")re(O,[(O[0]<0?-.76:.76)+ue*.037,-.19,-.51],[0,-.054,.16*(1-oe.load)]);else if(!S.operation&&t.id==="coronary"&&ue===0&&G){let Ce=S.ties[G-1],ge=ce.diff(oe.u,Ce.u);tp(ge)<.29?re(Yn(ce.point(Ce.b)),te,[0,0,.185*tp(ge)+.065]):re(null,null,[],0)}else re(null,null,[],0)})});let I=S.m,F=S.pending?.at(-1),D=P&&Yn(I.point(P.a),.033),N=P?.b&&Yn(I.point(P.b),.025);if(F&&D?x(Yn(I.point(F.b)),D,[0,.052,.16-.11*P.take]):x(null,null,[],0),P?.throws?.length){let X=Yn(Fe(D,N,.5),.059);g(np(36,G=>Re(X,.05*Mn(2*Qe*G),.041*bt(2*Qe*G),.045*G)))}else g(null);let H=S.stage===3||S.stage===4,j=(w.name==="needle"||S.operation&&!!P)&&!H&&S.stage!==5&&(!S.operation||S.inSeam),q=P?.pass||0,$,Q;if(j){let X=w.pos.slice(),G=.81,oe=.38+w.roll;if(P&&S.stage===1){let te=N||I.point({...P.a,l:1-P.a.l});oe=so(te[1]-D[1],te[0]-D[0])+.2*w.roll,X=Fe(D,te,q),X[2]+=-.164*bt(Tl*q)+P.depth*.27+.05,G=1.09-2.02*q}if(S.stage===2){if(X=P.end,oe=so(X[1]-N[1],X[0]-N[0])+.25*w.roll,S.operation){let te=so(N[1]-D[1],N[0]-D[0])+.2*P.twist;oe=te+so(bt(oe-te),Mn(oe-te))*ct(P.take*1.4)}G=-.94+1.67*P.take}let ce=np(36,te=>{let Ne=2.74*te,_e=.235,fe=_e*(bt(G)-bt(G+Ne)),he=.09*bt(Ne)*bt(w.roll+.41);return Re(X,fe*Mn(oe)-he*bt(oe),fe*bt(oe)+he*Mn(oe),_e*(Mn(G)-Mn(G+Ne)))});a(ce),$={side:_,handle:ce[S.operation&&S.stage===2?Math.round(6+18*P.take):24],roll:w.roll+G*.47},S.operation&&S.hand[A]?.kind==="receive"&&($.receive=ce[6]),S.operation&&S.hand[A]?.kind==="relay"&&($.receive=ce[Math.round(3+18*P.take)]),Q=ce.at(-1)}else a(null);if(!P)return h(null,null,[],0),f(null),c(null),l(null),o(Q?d.solve(F?Yn(I.point(F.b)):Re(Q,_?-.98:.98,.19,-.16),Q,F?.18:.38,T,R):null),$;let K=S.stage===4?z(S.force*1.6):0,ie=N||D,pe=S.pivot,Z=H?pe:S.leftTail;if(f(u.solve(D,Z,.014+.086*(1-K),T,R)),h(D,ie,[0,0,-.128],N?1:0),H){let X=P.angle,G=.2*(1-K)+.029,oe=Yn(Fe(D,N,.5),.085),ce=Fe(pe,oe,K),te=np(68,Ne=>{let _e=(Ne-1)*X+so(P.end[1]-pe[1],P.end[0]-pe[0]);return Re(ce,Mn(_e)*G,bt(_e)*G,(.15-.25*Ne)*(1-.8*K)+.028*bt(_e))});tp(X)>.075?l(te):l(null),c(m.solve(ie,te[0],.012+.118*(1-K),T,R)),o(d.solve(te.at(-1),P.end,.015+.215*(1-K),T,R))}else{l(null),c(null);let X=Q||P.end;o(d.solve(S.stage===1?D:ie,X,.023+.31*(1-P.take),T,R))}return S.held||$?.receive?$:void 0}}function mM(n,e,t){let i=e.skin("#861326",.56,.64,.12,.32,1,5),s=e.skin("#68101e",.52,.36,.13,.57,1,5),r=e.skin("#751620",.45,.54,.03,.33,.92,5);r.fragmentShader=r.fragmentShader.replace("gl_FragColor=vec4(col,alpha+","col=mix(col,col*vec3(.73,.65,.67),smoothstep(.52,.98,tex.y));gl_FragColor=vec4(col,alpha*(1.-smoothstep(.76,1.,tex.y))+");let a=e.skin("#93d9e9",1.33,.65,.05,.42,.31,5),o=Me(n,r,84,23);o.renderOrder=2;let l=Array.from({length:18},()=>({pore:Ge(n,s,[0,0,0],[1,1,1],.14,.82,13),tear:Me(n,s,13,2),track:Ye(n,i,.016,17),bead:Ge(n,i,[0,0,0],[1,1,1],.087,.92,16)})),c=Array.from({length:46},()=>Ge(n,i,[0,0,0],[1,1,1],.076,.91,10)),f=Me(n,new hn({color:16740428,transparent:!0,opacity:.64,side:un,depthWrite:!1}),18,24),h=Ye(n,i,.041,24),u=[...Array(6)].map(()=>Ye(n,i,.022,21)),d=new hn({color:16639909,transparent:!0,opacity:.86}),m=Array.from({length:24},()=>Ge(n,d,[0,0,0],[.016,.022,.016],0,1,9));return x=>{let g=x.m,p=x.clock,v=x.poolPoint,b=x.pool,y=x.operation&&!x.cor&&x.state.fill>.01&&!x.closing;o.material=y?a:r,f.material.color.setHex(y?11133695:16740428),o.visible=b>.006,o.visible&&o.setShape((w,C)=>{let R=w*Qe,I=(1+.044*Mn(8*R)+.108*bt(3*R+p*.18)+.036*bt(15*R-.27*p))*xh(b)*C;return Re(v,1.31*I*Mn(R),.11*I*Mn(R)+.67*I*bt(R),.009+xh(b)*(.038*(1-C**6)+.005*bt(16*C+2*bt(R)*C-p*6)+.006*C*Mn(R*7+C*6)-x.drain*.061*hx(-10*C*C)))});let S=(x.sources||x.punctures).slice().sort((w,C)=>C.rate-w.rate);l.forEach(({pore:w,track:C,bead:R,tear:I},F)=>{let D=S[F];if(I.visible=!!D&&D.damage>.09,I.visible&&I.setShape(($,Q)=>{let K=D.a.u*Qe,ie=g.loop?K+(g.spec.angle||0):x.skinSeam?0:1.38,pe=($-.22)*.31*D.damage*(D.a.l?1:-1),Z=(.012*bt(31*$)+.047*(Q-.5)*bt(Tl*$))*D.damage;return Re(D.point,pe*Mn(ie)-Z*bt(ie),Z*Mn(ie)+pe*bt(ie),.042-.034*$)}),w.visible=!!D&&(!D.edge||D.rate>.015),R.visible=!!D&&D.rate>.004,!D){C(null,null,[],0);return}let N=Yn(D.point||g.point(D.a),.046),H=(.024+.071*D.size)*(.61+.39*hx(-D.age));w.position.fromArray(N),w.scale.set(H,H*.62,.016),R.position.fromArray(N);let j=.017+xh(D.rate)*.122;R.scale.set(j,j*1.27,j*.71);let q=Re(v,.21*bt(28*D.a.u)*xh(b),.037,.027);C(N,q,[.093*bt(F*7+p*1.1),.045,.072+.028*x.beat],D.rate>.14?z(D.age*1.45):0)}),c.forEach((w,C)=>{let R=S[C%Math.max(1,Math.min(3,S.length))];if(w.visible=!!R&&R.rate>.06,!w.visible)return;let I=R.point||g.point(R.a),F=(R.age*1.7+C*.613)%1,D=Fe(I,v,F);D[0]+=(.081*bt(p*2)+.039*bt(C*13))*bt(Tl*F),D[1]+=.037*bt(C*8),D[2]+=.107*bt(Tl*F)+.05,w.position.fromArray(D),w.scale.setScalar((.011+.03*R.rate)*bt(Tl*F))});let M=x.stage===5&&(!x.operation||x.head>.05),T=x.operation&&x.testing&&!x.cor&&(x.secondary||x.sites[1].m.seal<g.seal)?x.sites[1].m:g,_=T.weakest(),A=Yn(T.point(_),.1),P=M?z(x.residual*1.55)*(x.head??1):0;f.visible=!g.loop&&P>.055,f.visible&&(f.material.opacity=(x.operation?.73:.085+.67*x.beat)*P,f.setShape((w,C)=>{let R=(.018+.19*C)*(.78+.22*Mn(29*C-8*p))*P;return Re(A,.33*C+Mn(w*Qe)*R,(A[1]>.7?-.91:1.09)*C+bt(w*Qe)*R,.99*C)})),h(A,Re(A,.28,-.55,.19),[.021,.027,.28],g.loop&&P>.1?P:0),u.forEach((w,C)=>{let R=at((C+.5)/6,1),I=g.loop&&M?z((.81-g.at(R).seal)*1.35)*(x.head??1):0,F=Yn(g.point(R));w(F,Re(F,.08*bt(C*7),-.53,.18),[0,0,.064+.093*x.beat],I)}),m.forEach((w,C)=>{if(w.visible=(x.tracers||M)&&(!x.operation||!x.chest&&!x.closing&&(!x.stopped||x.cor&&x.head>.05)),!w.visible)return;let R=(.57*(x.operation&&x.cor?x.pump.graftTransit:p)+C/24)%1,I=(1-2*R)*t.length,F=.093*bt(37*C);w.position.fromArray(g.loop?[F*Mn(t.angle)-I*bt(t.angle),F*bt(t.angle)+I*Mn(t.angle),1.05+.07*x.beat]:[.61*bt(11*C),.052+.068*bt(43*C),.24+1.04*R])})}}function ux(n,e,t){let i=()=>{let p=new Et;return n.add(p),p},s=i(),r=i(),a=i(),o=i(),l=t.m.loop?cx(s,e,t.spec):fx(s,e,t.spec),c=pM(a,e,t.spec),f=mM(a,e,t.spec),h=i(),u=t.operation&&ax(h,e,t),d=t.operation&&ix(n,e),m=t.operation&&sx(n,e,t),x=t.operation&&gh(r,e,!t.cor,!0),g=t.operation&&!t.cor&&ox(o,e);return(p,v,b,y)=>{if(u){if(h.visible=!p.chest,d(p),m(p),p.chest)return s.visible=r.visible=o.visible=!1,a.visible=p.skinSeam||p.phase==="dressing",a.visible?(f(p),c(p,b,y)):void 0;if(u(p),s.visible=!p.overview&&!p.closing,r.visible=p.overview,a.visible=!p.overview,o.visible=p.closing,p.overview){let S=p.cor&&p.sites[0].ties.length>0,M=p.beat,T=p.m.late,_=(p.state.moveL*(1-p.state.letL)+p.state.moveR*(1-p.state.letR))*.5;x({beat:M,late:T,lift:_,remodel:p.remodel,contacts:p.contacts,drain:p.pump.drain,anchor:[0,0],stable:0,step:{kind:"overview"},progress:A=>S?1:0,graft:S?1:0,tracers:S&&!p.stopped&&(p.tracers||p.phase==="review"),transport:p.pump.graftTransit||0,pose:A=>zl(A,M,[0,0],0,T,p.remodel,_,p.pump.drain)});return}p.closing&&g(p.m)}return s.visible&&l(p.operation&&!p.cor?p.sites[0]:p),f(p),c(p,b,y)}}var{PI:$i,sin:Yt,cos:Jt,exp:vh,abs:dx}=Math;function Rn(n,e,t=4,i=1.12){return n.skin(e,i,i*.85,.53,.83,1,t)}function mr(n,e,t,i){return Ge(n,e,t,i,.08,.93,34)}function px(n,e,t=22){let i=e.steel("#ffe5bf",.45),s=Array.from({length:t},()=>Ge(n,i,[0,0,0],[.031,.026,.032],0,1,9));return(r,a)=>s.forEach((o,l)=>{o.visible=!!r.tracers&&!r.stopped,o.visible&&o.position.fromArray(a((l/t+r.transport*.57+80)%1,l))})}function mx(n,e){Xi(n,e);let t=Rn(e,"#b65c50"),i=Rn(e,"#e6ac90"),s=Rn(e,"#dbaf8c"),r=Rn(e,"#f2d4aa",5,.65),a=e.steel("#bac8bc"),o=Rn(e,"#4b1320"),l=Rn(e,"#64b5bc",5,.38),c=Rn(e,"#acc7bc",7,.42),f=Rn(e,"#ecc5ac");Ge(n,o,[0,0,-1.8],[2.03,2,1.42],.15,1,70),Me(n,t,196,52).setShape((g,p)=>{let v=g*rt,b=1+p*2+.13*Yt($i*p)*Jt(3*v)+.043*Yt(v*16+6*p)*p,y=cn(v,b);return y[2]+=.38*Yt($i*p)+.92*p*p+.096*Yt(17*v+3*p)*p+.07*Yt(7*v-11*p)+.03*Jt(31*v+7*p),y}),Me(n,i,132,16).setShape((g,p)=>{let v=cn(g*rt,.925+.25*p);return v[2]+=.077*Yt($i*p)+.032*Jt(24*rt*g+6*p),v});for(let g of[.99,2.97]){let p=cn(g,1.31);p[2]+=.295,mr(n,i,p,[.188,.151,.073]),p[2]+=.052,mr(n,o,p,[.123,.103,.056])}let h=new Et;n.add(h);let u=Me(h,c,152,12),d=[];for(let g=0;g<3;g++){let p=rt*g/3,v=cn(p,.91),b=[v[0],v[1],v[2]+.47];Pt(h,a,[v,b],.061,.046),mr(h,c,b,[.086,.081,.064]),d.push(Ye(n,l,.017))}let m=Array.from({length:6},(g,p)=>{let v=p>=3,b=p%3,y=Me(v?h:n,v?f:s,53,21),S=v?[]:Array.from({length:14},(M,T)=>mr(n,r,[0,0,0],[.069+.034*Yt(13*T+b),.068+.034*Yt(23*T),.031+.022*Jt(7*T)]));return M=>{let T=v?0:M.progress("remove"+b);y.visible=T<.996;let _=v?M.beat*.88:.15+.24*M.beat;function A(P,w){let C=rt*(b+P)/3,R=Yt(P*$i),I=cn(C,v?.91:.988),F=cn(rt*(b+(P>.5?1:0))/3,dx(2*P-1)*(v?.9:.99)),D=Fe(F,I,_*(.85+.12*R)),N=Fe(I,D,w*(1-T));return N[2]=I[2]+(v?.41:.12)*w+.12*Yt(w*$i)*R+.025*Jt(27*P+w*5)*R+.13*T,N}y.visible&&y.setShape(A),S.forEach((P,w)=>{P.visible=T<.79,P.visible&&(P.position.fromArray(A(.11+.78*w/13,.69+.19*Yt(w*11+b))),P.position.z+=.013)})}}),x=px(n,e);return g=>{let p=g.progress("seat"),v=g.residual("cuff");h.visible=p>.002,h.visible&&(h.position.set(-1.46*(1-p),1.22*(1-p),.79*(1-p)),h.rotation.y=.42*(1-p),u.setShape((b,y)=>{let S=rt*b,M=cn(S,1+.093*Jt(rt*y));return M[2]+=.14+.104*Yt(rt*y)+.23*v*vh(21*(Jt(S-(g.incident?.site.cuff??0))-1))+.1*(1-g.progress("fasten")),M})),m.forEach(b=>b(g)),d.forEach((b,y)=>{let S=rt*(y+.5)/3,M=cn(S),T=cn(S,1.31-.21*g.progress("fasten"));T[2]+=.14+.6*(1-g.progress("fasten")),b(M,T,[.06,.035,.13],g.progress("anchor"+y))}),x(g,(b,y)=>[.29*Jt(y*9),.29*Yt(y*9),.9+1.12*b])}}function gx(n,e){Xi(n,e);let t=Rn(e,"#b75e57",6),i=Rn(e,"#952635"),s=Rn(e,"#efb57b",5),r=Rn(e,"#db8580"),a=e.steel("#d7e1e6",.22),o=e.steel("#ffe2a0"),l=e.skin("#9ad7d7",.62,.53,.15,.56,.65,5);Me(n,t,148,64).setShape((b,y)=>[9*(b-.5),7*(y-.5),-.93+.2*Yt(12*y+4*b)+.072*Jt(73*y-11*b)+.07*Yt(11*b+8*y)]);let f=(b,y,S)=>{let M=Tn(b);return[M[0],M[1]+S*Jt(y),M[2]+S*Yt(y)]},h=(b,y=98)=>Array.from({length:y+1},(S,M)=>b(M/y));Me(n,i,158,34).setShape((b,y)=>f(1.57*b-.285,-$i*y,.713+.031*Jt(45*b+4*y)));let d=[];for(let b of[-1,1]){Pt(n,r,h(S=>f(S*1.57-.285,b>0?0:$i,.786)),.12,.14,122),Pt(n,t,h(S=>f(S*1.57-.285,b>0?0:$i,1)),.14,.18,140);let y=Me(n,s,112,18);d.push((S,M)=>y.setShape((T,_)=>{let A=.13+.76*T,P=Tn(A),w=vh(-(((A-.5)/.163)**2)),C=w*(.51*(1-S)/.73+.064)*(1+.047*Jt(31*T+9*_)+.04*Yt(T*73));return P[1]+=b*(.735-C*Yt(_*$i)-.044*M*w),P[2]+=.28*Jt($i*_)-.035,P}))}let m=Pt(n,o,h(b=>{let y=Tn(.07+.84*b);return y[2]+=.13,y}),.026,.016,120),x=Me(n,l,44,48),g=Array.from({length:12},(b,y)=>Me(n,a,5,82)),p=[-1,1].map(()=>mr(n,o,[0,0,0],[.038,.109,.111])),v=px(n,e,29);return b=>{let y=F=>b.progress(F),S=y("wire")*(1-y("unlink"));m.visible=S>.001,m.geometry.setDrawRange(0,Math.ceil(120*S)*16*6),d.forEach(F=>F(b.lumen,b.beat));let M=y("deliver"),T=y("deploy"),_=y("withdraw"),A=y("cross")*(1-y("empty")),P=.07+(M?.45*M:.43*A),w=.096+.495*T,C=b.residual("mesh"),R=(F,D)=>w-.153*C*vh(-(((F-(b.incident?.site.axial??0))/.058)**2)+4*(Jt(D)-1));g.forEach((F,D)=>{F.visible=M>.001,F.visible&&F.setShape((N,H)=>{let j=P+(H-.5)*.413,q=rt*(D%6)/6+(D<6?1:-1)*H*5.5,$=f(j+.003*Jt(rt*N),q,R(j,q)+.015*Yt(rt*N));return $[2]+=.025,$})});let I=M?.45*M*(1-_):.43*A;if(x.visible=I>.001,x.visible){let F=.062+(M?.49*T*(1-z(_*6)):.24*y("expand")*(1-z(y("empty")*6)));x.setShape((D,N)=>f(.07+I+.375*(N-.5),rt*D,F*Yt($i*N)**.26))}p.forEach((F,D)=>{F.visible=x.visible,F.visible&&F.position.fromArray(Tn(.07+I+.175*(2*D-1)))}),v(b,(F,D)=>f(F,1.5+.91*Jt(7*D),.6+.055*Jt(D)))}}function xx(n,e){Xi(n,e);let t=Rn(e,"#aa4f49"),i=Rn(e,"#e59584"),s=Rn(e,"#561522",6),r=Rn(e,"#d69772",5,.41),a=Rn(e,"#863c34",5,.53),o=Me(n,t,148,91),l=(u,d)=>.31+.023*Jt(8*u+5*d)+.043*Yt(8*d+3*u)+.024*Yt(15*u-21*d)+.009*Jt(32*d+4*u)+.05*(u*u+d*d);o.setShape((u,d)=>{let m=7*(u-.5),x=5.7*(d-.5),g=0;for(let p of[-1,1])for(let v of[-1,1])g+=vh(-5*((m-1.05*p)**2+(x-.65*v)**2));return[m,x,l(m,x)-.61*g]});let c=[],f=[],h=[];for(let u of[-1,1]){for(let d of[-1,1]){let m=1.05*u,x=d*.65;Me(n,i,80,22).setShape((v,b)=>{let y=rt*v,S=.236+.35*b+.016*Jt(9*y);return[m+1.09*S*Jt(y),x+S*.88*Yt(y),-.29+1.03*b-.241*b**8+.036*Jt(5*y+3*b)]}),mr(n,s,[m,x,.03],[.36,.31,.22]);let p=mr(n,r,[m,x,.27],[.069,.066,.04]);h.push({focus:p,s:u,v:d});for(let v=0;v<3;v++){let b=new hn({color:16767382,transparent:!0,depthWrite:!1}),y=new Ct(new Hi(1,.013,5,64),b);n.add(y),y.position.set(m,x,.72),f.push({ring:y,s:u,v:d,j:v})}}for(let d=0;d<72;d++){let m=_r(u,d/72);m[2]=l(m[0],m[1])+.043;let x=mr(n,d%4?r:a,m,[.088,.087,.043]);c.push({s:u,j:d,o:x})}}return u=>{h.forEach(({focus:d,s:m,v:x})=>{let g=u.progress("map"+m+"_"+x);d.visible=g>.5,d.scale.setScalar(.078+.021*Yt(u.eddy*17))}),f.forEach(({ring:d,s:m,v:x,j:g})=>{let p=(u.eddy*1.32+g/3+(x+m)*.12+1)%1,v=u.isolation(m);d.visible=!!u.tracers||u.step.phase===3,d.scale.setScalar(.14+p*(v>.99?.21:1.08)),d.material.opacity=.85*(1-p)*(v>.99?.31:1)}),c.forEach(({s:d,j:m,o:x})=>{let g=d===u.incident?.site.side&&dx(m-u.incident.site.line)<2,p=u.progress(po(d,Math.floor(m/18)));x.visible=p>m%18/18&&!(g&&u.residual("wave")>.25);let v=1+.14*Jt(m*63);x.scale.set(.077*v,.103*v,.024*v),x.rotation.z=rt*m/72})}}var{sin:ti,cos:sa,sqrt:ip}=Math;function vx(n,e,t){let i=e.skin(t?"#960b23":"#a4a02c",.44,.67,.09,.38,1,5),s=e.skin(t?"#4a0813":"#564310",.4,.72,.08,.31,1,5),r=e.steel("#c4d6cd"),a=new Et;n.add(a);let o=Ge(a,s,[0,0,0],[1,1,1],.16,.86,28),l=Me(a,i,77,19),c=Ye(a,i,.045),f=Array.from({length:29},()=>Ge(a,i,[0,0,0],[1,1,1],.087,1,13)),h=Ge(n,r,[0,0,0],[.096,.027,.032],.05,.42,20),u=new hn({color:16746584,transparent:!0,opacity:.65,depthWrite:!1}),d=Me(a,u,16,20),m=new hn({color:16760195,transparent:!0}),x=new Ct(new Hi(.172,.014,8,44),m);return a.add(x),g=>{let p=g.incident,v=g.repairs.at(-1),b=p?["drain","verify"].includes(g.step.kind):v,y=p||v;if(h.visible=!!b&&["bile","bleed","seam","gap","cuff","valve"].includes(y.key)&&(t||g.step.phase<=3),h.visible&&(h.position.fromArray(y.uv?go(g,...y.uv):y.p),h.position.z+=.052,h.rotation.z=.89),a.visible=!!p,!p)return;let{age:S,p:M,key:T,level:_,source:A}=p,P=A>.005,w=["mesh","wave"].includes(T),C=t?T==="cuff"?1-g.beat:g.beat:.45,R=A*(.58+.42*C)*(T==="bile"?1-.93*g.depleted:1),I=["gap","valve","cuff"].includes(T),F=(T==="gap"?.59+.41*C:C)*A;if(d.visible=I&&F>.015,d.visible){let N=M[1]>.81?-1:1;u.opacity=.56*F,d.setShape((H,j)=>{let q=rt*H,$=(.018+.106*j)*(.85+.15*ti(31*j-S*11))*F;return[M[0]-.31*j+.021*ti(S*7+j*12)+sa(q)*$,M[1]+N*(.69*j+ti(q)*$),M[2]+.87*j+ti(q)*$]})}o.visible=P&&!w,o.position.fromArray(M),o.scale.set(.132*R,.049*A,.032),o.rotation.z=-.41,T==="mural"&&o.scale.set(.21*A,.135*A,.15*A),x.visible=P&&w,x.position.fromArray(M),x.position.z+=.16,x.scale.setScalar(1.1+.24*ti(S*7)),m.opacity=R,l.visible=p.wet&&_>.001,l.position.fromArray(p.pool),l.visible&&l.setShape((N,H)=>{let j=N*rt,q=H*(1+(.082*sa(5*j)+.061*sa(9*j+.27*S)+.08*ti(4*j)+.038*ti(16*j-S*.35))*H);return[q*sa(j),q*ti(j),.095*(1-H**5)+.005*sa(28*H-S*9)+.009*ti(24*H+sa(j*5)+S*4)+.02*Math.exp(-440*(H-.94)**2)]}),l.scale.set(.65*ip(_),.43*ip(_),ip(_)),l.rotation.z=.24+.04*ti(S*4);let D=z(S*2.6);c(M,p.pool,[-.048,.03,.085],p.wet&&P&&R>.093?D:0),f.forEach((N,H)=>{if(N.visible=P&&!w&&T!=="mural",!N.visible)return;let q=(S*(t?1.54:1.04)+H*.618)%1*D,$=p.wet?Fe(M,p.pool,q):[M[0]-.38*q,M[1]+(M[1]>.81?-.69:.69)*q,M[2]+.88*q];$[0]+=.118*q*ti(43*H)+(p.wet?-.06:0)*ti(Math.PI*q),$[1]+=.074*q*sa(H*19),$[2]+=.101*ti(Math.PI*q)+.033,N.position.fromArray($);let Q=(I?F:R)*(.018+.022*ti(H*33)**2);N.scale.set(Q,Q*1.3,Q*1.6)})}}function gM(n,e,t){let i={value:0},s={value:0},r={value:0},a={value:0},o=new rn({uniforms:{clock:i,phase:s,speed:r,pressure:a,light:e.power},vertexShader:`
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
    }`,side:un});return Me(n,o,96,48).setShape((c,f)=>[(t?.17:0)+(t?1.23:1.86)*Math.cos(rt*c)*f,(t?.03:-.1)+(t?1.14:1.35)*Math.sin(rt*c)*f,t?-.59:-1.19]),c=>{i.value=c.eddy,s.value=c.transport,r.value=c.flow,a.value=c.recoil}}function _x(n,e,t){let i=t==="coronary",s=t==="septum",r=!i&&gM(n,e,s),a=new hn({color:16766646,transparent:!0,opacity:.83,depthWrite:!1}),o=new Vi(new En(1,8,6),a,i?11:38);o.frustumCulled=!1,n.add(o);let l=new sn,c=new B(0,0,1),f=new B;return h=>{if(r&&r(h),o.visible=!!h.tracers&&!h.stopped&&(!s||h.progress("unroll")<.99),!o.visible)return;let u=h.flow<0;a.color.set(u?16741205:16769973),a.opacity=i?.85:z(Math.abs(h.flow)*2.9,.08,.9);for(let d=0;d<o.count;d++){let m=d*13/o.count+h.transport*(i?.48:1.05),x=m-Math.floor(m),g=d*2.4+.32*Math.sin(x*4+d),p=.19+.81*(d*29%41)/41,v,b;if(i){let S=M=>{let T=h.pose(Ui(.849-.75*M));return T[2]+=.104,T};v=S(x),b=S(x+.019)}else{let S=M=>{let T=s?.68*(.39+.61*M):.75*(.44+.56*M)*(.18+.82*h.opening);return[(s?.17:0)+Math.cos(g)*T*p,(s?.03:-.17)+Math.sin(g)*T*p*.68,s?-.39+M*1.58:1.48-M*2.4]};v=S(x),b=S(x+.035)}l.position.fromArray(v),f.fromArray(b).sub(l.position).normalize(),l.quaternion.setFromUnitVectors(c,f);let y=.018*z(Math.min(x,1-x)*12);l.scale.set(y,y,y*(1.5+Math.abs(h.flow)*3.2)),l.updateMatrix(),o.setMatrixAt(d,l.matrix)}o.instanceMatrix.needsUpdate=!0}}var{sin:_t,cos:ni,exp:ZR,PI:Os}=Math;function yx(n){let{position:e,uv:t}=n.geometry.attributes;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getY(i);t.setXY(i,.5+.123*s+.018*_t(r*3+s),.5+.136*r+.024*_t(s*3+r))}t.needsUpdate=!0}function bx(n,e){Xi(n,e);let t=e.skin("#651e27",1.6,.82,.41,.92,1,6),i=e.skin("#9e4139",1.3,.89,.53,1.13,1,6),s=e.skin("#9b4b40",.7,.9,.75,.93,1,6),r=e.skin("#ce806c",1.4,.95,.68,1.04,1,4),a=e.skin("#eacfb1",.35,.84,.42,.67,1,5);for(let o=0;o<25;o++){let l=rt*o/25,c=Ge(n,o%3?t:i,[1.05*ni(l),1.47*_t(l),-2.04+.24*_t(31*l)],[.24,.67,.42],.15,.79,40);c.rotation.z=l-1.48}return{deep:t,muscle:i,tissue:r,cords:a,ridges:s}}function Mx(n,e){let{deep:t,muscle:i,tissue:s,cords:r}=bx(n,e),a=e.skin("#360f18",1.4,1.3,.91,1.17,1,8);Ge(n,a,[0,0,-2.55],[1.22,1.2,.88],.19,.95,70);let o=e.skin("#e4b499",1.45,.61,.51,.97,1,4),l=e.skin("#edc4a3",.33,.28,.25,.85,1,5),c=e.skin("#81d4d1",.46,.32,.1,.82,1,5),f=(g,p)=>[1.73*ni(g)*p,1.14*_t(g)*p-.04-.1*_t(g)**2,.51-.095*ni(2*g)+.048*_t(3*g)],h=Me(n,i,168,56);h.setShape((g,p)=>{let v=rt*g,b=f(v,.962+1.68*p);return b[2]+=.21*_t(Os*p)+.87*p*p+.14*_t(10*v+4*p)*p+.076*_t(7*p+5*v)+.047*_t(19*p+8*v)*p+.1*ni(19*p+2*_t(7*v)+v)*p,b}),yx(h),Me(n,s,140,29).setShape((g,p)=>{let v=rt*g,b=f(v,.928+.31*p);return b[2]+=.118*_t(p*Os)-.032+.03*_t(15*v+3*p)+.015*ni(42*v+9*p)+.035*ni(5*v+3*p),b});for(let g of[-1,1]){let p=Ge(n,i,[g*.86,-.21,-1.39],[.41,.47,.81],.09,.9,65);p.rotation.y=g*.39,Ge(n,t,[g*1.46,.04,-.52],[.68,1.26,.77],.15,.78,64);for(let v=0;v<6;v++){let b=g*.76+.034*v;Pt(n,i,[[b,.05*v-.45,-.81],[b*1.12,.03*v-.54,-1.24],[b*1.46,-.85,-2.21]],.072,.13)}}let u=[-1,1].map(g=>{let p=Me(n,o,106,35),v=Me(n,l,92,7),b=Array.from({length:16},(y,S)=>({u:.078+.846*S/15,cord:Ye(n,r,.008+.005*(S%3)/2),fork:Ye(n,r,.007,11)}));return y=>{p.setShape((S,M)=>{let T=Jn(S,M,g,y);return T[2]+=.016*_t(33*S+M*5+ni(17*S))*_t(M*Os)+.007*_t(91*S+M*5)*_t(M*Os),T}),v.setShape((S,M)=>{let T=Jn(S,.947+.053*M,g,y);return T[2]+=.027*_t(Os*M),T}),b.forEach(({u:S,cord:M,fork:T},_)=>{let P=[(S<.5?-1:1)*(.79+.087*ni(_*7)),-.23+.16*g+.071*_t(11*_),-.76+.06*ni(_*3)],w=Jn(S,1,g,y),C=[.077*_t(_*31),.13*g,.11*y.opening];M(P,w,C),T(w.map((R,I)=>R*.59+P[I]*.41+.968*C[I]),Jn(S+.044,.97,g,y),[0,.04*g,.016])})}}),d=Me(n,e.skin("#91bcbe",.85,.72,.14,.73,1,7),128,10),m=Array.from({length:18},(g,p)=>{let v=oc(p*rt/18),b=Ge(n,c,v,[.037,.044,.082],.05,1,16);return b.position.z+=.05,b}),x=[.47,.55].map(g=>({u:g,draw:Ye(n,c,.019,22),knot:Ge(n,c,[0,0,0],[.048,.034,.03],.045,1,18)}));return g=>{u.forEach(b=>b(g));let p=g.compare&&g.step.kind==="review",v=p?0:g.progress("ring");d.visible=v>.001,d.visible&&d.setShape((b,y)=>{let S=rt*b,M=oc(S),T=1+.044*ni(y*rt);return[M[0]*T-1.34*(1-v),M[1]*T+1.17*(1-v),M[2]+.071*_t(rt*y)+.63*(1-v)]}),m.forEach((b,y)=>b.visible=!!v&&g.progress("cinch"+Math.floor(y/6))>y%6/6),x.forEach(({u:b,draw:y,knot:S},M)=>{let T=p?0:g.progress("chord"+M),_=Jn(b,.902,-1,g);S.position.fromArray(_),S.position.z+=.033,S.visible=T>.6,y([b>.5?.72:-.72,-.31,-.68],_,[.04,-.046,g.opening*.11+.24*(1-T)],T)})}}function Sx(n,e){let{deep:t,muscle:i,tissue:s,ridges:r}=bx(n,e),a=e.skin("#d6b4a3",1.72,1.47,.05,1.23,1,7),o=e.skin("#244458",.23,.63,.16,.74,1,5),l=e.skin("#dfc0b4",.28,.44,.15,.8,1,7),c=e.skin("#a5524e",2.12,1.41,.92,1.15,1,4),f=Ge(n,t,[.21,.07,-2.62],[2.02,2.06,1.06],.062,.87,92),h=Me(n,s,176,44),u=M=>h.setShape((T,_)=>{let A=rt*T,P=Xs(A,.926+.59*_*_+.045*_t(5*A+.4)+.026*_t(9*A+1.1),M);return P[2]+=.088*_t(_*Os)-.89*(1-_)**8+.023*_t(21*A+4*_)+.014*_t(17*_-42*A)+.04*_t(5*A-2*_),P}),d=Me(n,c,174,72);d.setShape((M,T)=>{let _=rt*M,A=Vn(_,1.13+3.9*T);return A[2]+=-.037+.16*_t(7*_+7*T)*T+.047*ni(16*T+5*_)+.071*_t(19*_+7*T)*_t(T*Os)+.068*ni(3*_+7*T)+1.19*T*T+.19*_t(Os*T),A}),yx(d);for(let M=0;M<11;M++){let T=2.18+.115*M,_=2.23+.37*_t(2*M),A=Array.from({length:14},(P,w)=>{let C=T+w*.088,R=Vn(C,_+.071*_t(C*11+M*.48)+.044*w);return R[2]+=.1+.16*ni(2*C+.3*M)+.03*w-.55*((w-6.5)/6.5)**6,R});Pt(n,M%3?r:i,A,.091,.046,20,11)}let m=Me(n,a,144,60),x=m.geometry.attributes.uv;for(let M=0;M<x.count;M++){let T=rt*x.getX(M),_=.5*x.getY(M);x.setXY(M,.5+_*ni(T),.5+_*_t(T))}x.needsUpdate=!0;let g=Me(n,l,112,6),p=zn,v=rx(n,e,o),b=p.map((M,T)=>({a:M,stitch:Ye(n,o,.012),loop:Ye(n,o,.009),knot:Ge(n,o,[0,0,0],[.042,.032,.027],.11,1,22),tails:[Ye(n,o,.011,12),Ye(n,o,.011,12)]})),y=e.skin("#811322",.57,.57,.23,.34,1,5),S=p.map(()=>Ge(n,y,[0,0,0],[1,1,1],.09,1,23));return(M,T,_,A,P,w)=>{f.position.z=-2.65+.14*M.beat;let C=Su(M);return u(M),m.setShape((R,I)=>C(rt*R,I)),g.setShape((R,I)=>{let F=C(rt*R,.946+.054*I);return F[2]+=.012+.018*_t(Os*I),F}),b.forEach(({a:R,stitch:I,loop:F,knot:D,tails:N},H)=>{let j=M.progress("stitch"+H),q=jl(M,H),$=C(R,.855),Q=Xs(R,1.39,M);$[2]+=.017,Q[2]+=.076;let K=.113+.097*(1-q),ie=M.stitchIndex>H,pe=$.map((oe,ce)=>oe*.56+Q[ce]*.44);pe[2]=Math.max($[2],Q[2])+.048;let Z=ie?1:z((j-.9)*10);I($,pe,[.007,.009,.35*K],Z),F(Q,pe,[-.013,.014,K*.47],Z),D.visible=ie,D.position.fromArray(pe),N.forEach((oe,ce)=>{let te=ce===0?-1:1;oe(pe,[pe[0]+.133*te,pe[1]+.056*te+.024*Math.cos(R),pe[2]+.062],[0,.025*te,.033],ie?1:0)});let X=S[H],G=z((j-.35)*4)*(.061-.039*q)*(.81+.19*M.recoil);X.visible=G>0,X.position.fromArray(Q),X.scale.set(G,G*1.39,G*.63)}),v(M,_,C,A,P,w)}}function wx(n,e){let t=new Hn(2,2,{depthTexture:new us(2,2,pi),samples:0}),i=new Le,s=new Gr,r=new Jr(-1,1,1,-1,0,2),a=new rn({uniforms:{rgb:{value:t.texture},depth:{value:t.depthTexture},size:{value:i},nearFar:{value:new Le(e.near,e.far)}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`});return s.add(new Ct(new Gi(2,2),a)),o=>{n.getDrawingBufferSize(i),(t.width!==i.x||t.height!==i.y)&&t.setSize(i.x,i.y),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),n.render(s,r)}}var Al=new B;function Ai(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Al.copy(e),Al[i]=0,Al.normalize();let c=.5*a/(a+o),f=1-Al.angleTo(n)/l;return Math.sign(Al[t])===1?f*c:o/(a+o)+c+c*(1-f)}var _h=class n extends Si{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,f=new B(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new B,g=.5/a;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=f.x*Math.sign(l.x)+c.x*r,h[p+1]=f.y*Math.sign(l.y)+c.y*r,h[p+2]=f.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[v+0]=Ai(x,c,"z","y",r,i),d[v+1]=1-Ai(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-Ai(x,c,"z","y",r,i),d[v+1]=1-Ai(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-Ai(x,c,"x","z",r,e),d[v+1]=Ai(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[v+0]=1-Ai(x,c,"x","z",r,e),d[v+1]=1-Ai(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[v+0]=1-Ai(x,c,"x","y",r,e),d[v+1]=1-Ai(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=Ai(x,c,"x","y",r,e),d[v+1]=1-Ai(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Tx(n,e,t,i,s=!1){let r=e.steel("#d8d0c9"),a=e.steel("#524859",.21),o=e.steel("#8b8c91"),l=e.steel("#fff6df",.12),c=e.steel("#252530",.26),f=new Et;n.add(f);let h={};function u(S,M,T,_,A,P){let w=new Ct(M,T);return w.position.set(_,A,P),S.add(w),w}function d(S,M,T,_,A,P){let w=new qr(A,_,T-M,36);return w.rotateX(Math.PI/2),u(S,w,P,0,0,(M+T)/2)}function m(S,M,T,_,A,P,w,C=r){return u(S,new _h(M,T,_,2,.012),C,A,P,w)}let x=new Et;if(i){let S=e.steel("#84cdca",.18);for(let M of[0,.92]){m(x,.16,.94,.086,M,0,-.032,S),m(x,.118,.93,.074,M,0,.038);for(let T=0;T<6;T++){let _=d(x,.072,.087,.034,.034,o);_.position.x=M,_.position.y=-.357+T*.143}}dr(x,[[0,.36,.045],[.086,.565,.128],[.54,.595,.16],[.87,.545,.12],[.92,.36,.045]],.041,r,36),n.add(x)}for(let S of i?["grasp","probe","needle","stabilizer","suction","catheter","scissors","saw","blade","clip"]:Object.keys(xo)){let M=new Et,T=[];if(f.add(M),h[S]={part:M,jaws:T},S==="blade"){m(M,.12,.28,6,0,0,3.56);for(let P=0;P<17;P++)m(M,.13,.294,.015,0,0,.85+P*.041,o);let _=new Yr;_.moveTo(-.07,.72),_.lineTo(-.07,0),_.quadraticCurveTo(.13,.23,.11,.46),_.lineTo(.035,.72);let A=u(M,new Wa(_,{depth:.035,bevelEnabled:!1}),l,0,0,0);A.rotation.x=Math.PI/2}else if(S==="saw"){d(M,.49,1.56,.2,.29,r),d(M,1.56,7,.32,.29,a);for(let _=0;_<6;_++)d(M,1.71+.09*_,1.76+.09*_,.326,.326,o);m(M,.064,.25,.54,0,0,.24),m(M,.09,.38,.045,0,.04,0,o);for(let _=0;_<8;_++)m(M,.069,.046,.036,0,.135,.058+_*.056)}else if(S==="catheter"){d(M,.04,12,.034,.047,e.steel("#338c92")),d(M,0,.124,.054,.054,r),u(M,new En(.054,20,12),l,0,0,0);for(let _=0;_<5;_++)d(M,.18+_*.125,.224+_*.125,.041,.041,r)}else if(S==="stabilizer"){d(M,.06,11,.066,.113,r),d(M,.53,10,.095,.122,a),u(M,new En(.104,22,16),o,0,0,.03);for(let _=0;_<4;_++)d(M,.25+_*.06,.28+_*.06,.072,.072,o)}else if(S==="hook"||S==="probe")d(M,.79,13,.109,.135,a),d(M,.78,.82,.115,.115,c),d(M,.27,.79,.039,.106,l),d(M,.14,.3,.029,.029,r),S==="hook"?dr(M,[[0,0,.17],[0,0,.055],[.024,0,.005],[.095,0,-.025],[.125,0,.06]],.028,r,26):(d(M,0,.18,.018,.028,r),u(M,new En(.044,18,12),r,0,0,0));else if(S==="suction"||S==="bag"){d(M,.04,12,.092,.108,r),d(M,0,.06,.099,.099,o),d(M,-.002,.001,.078,.078,c);for(let _=0;_<4;_++)d(M,.21+.047*_,.231+.047*_,.095,.095,o);if(S==="bag"){let _=u(M,new Hi(.41,.021,12,54),l,0,0,-.35);_.scale.x=1.2,_.rotation.x=1.35}}else{d(M,1.15,12,.107,.136,a),d(M,.52,1.17,.098,.11,r),d(M,.42,.56,.075,.097,o);for(let P of[.52,.58,1.1,1.17])d(M,P,P+.018,.11,.11,o);let _=d(M,-.088,.088,.067,.067,r);_.position.z=.46,_.rotation.x=Math.PI/2;let A=d(M,-.092,.092,.032,.032,c);A.position.z=.46,A.rotation.x=Math.PI/2;for(let P of[-1,1]){let w=new Et;if(M.add(w),T.push(w),w.position.set(.017*P,0,.46),S==="grasp"){let C=new Yr;C.moveTo(-.06,0),C.lineTo(-.065,.399),C.quadraticCurveTo(-.063,.47,0,.47),C.quadraticCurveTo(.063,.47,.065,.399),C.lineTo(.06,0),C.closePath();let R=new Xr;R.moveTo(-.031,.11),R.lineTo(.031,.11),R.lineTo(.031,.389),R.quadraticCurveTo(0,.455,-.031,.389),R.closePath(),C.holes.push(R);let I=new Wa(C,{depth:.024,bevelEnabled:!0,bevelSegments:3,bevelSize:.008,bevelThickness:.006});u(w,I,r,.012,0,0).rotation.set(-Math.PI/2,0,Math.PI/2,"ZXY");for(let D=0;D<10;D++)m(w,.014,.022,.014,-P*.016,.047,-.105-D*.031,o)}else S==="needle"?(m(w,.05,.087,.465,.006*P,0,-.224),m(w,.035,.064,.22,-.014*P,0,-.353,o),P>0&&!s&&i!=="septum"&&dr(w,[[0,0,-.45],[-.04,.146,-.49],[-.13,.189,-.52],[-.23,.12,-.53],[-.257,.025,-.525]],.013,r,22)):S==="scissors"?(m(w,.061,.04,.55,0,P*.023,-.22),m(w,.018,.042,.45,-P*.029,P*.023,-.267,l)):(m(w,.075,.122,.485,.03*P,0,-.19),m(w,.07,.116,.13,.016*P,0,-.449),m(w,.017,.085,.227,-.024*P,0,-.373,o))}}}let g=new B,p=new B,v=new B,b=new B,y=new Ot;return(S,M,T,_,A=0,P=0,w=0)=>{if(f.visible=!!S,x.visible=!!S&&M==="stabilizer",x.visible&&(x.position.fromArray(S),x.rotation.z=.13*A,x.rotation.y=.18),!S)return;let C=M==="hook"||M==="probe",R=C?1.73:M==="grasp"?1.36:1.27;f.scale.set(R,R,C?1.66:M==="grasp"?1.89:1.36),t===2?b.set(-6,.5,3.12):t?b.set(1.55-P*.59,5.6,3.95):b.set(-6+P*2.29-3.26*w,.78+P*3.46-1.15*w,3.26+2.46*w),i&&(b.set(t?5.8:-5.8,t?2.68:1.48,5.1),f.scale.multiplyScalar(s?.64:i==="coronary"?.72:.79)),f.position.fromArray(S);for(let F in h)h[F].part.visible=F===M;if(M==="bag"){let F=h.bag.part.children.at(-1);F.visible=!_}g.copy(b).sub(f.position).normalize(),p.set(-g.y,g.x,0).normalize(),v.crossVectors(g,p).normalize(),f.quaternion.setFromRotationMatrix(y.makeBasis(p,v,g)),f.rotateZ((M==="grasp"?.69:.13)+A);let I=(1-T)*(M==="needle"?.16:M==="clip"?.33:.51)+.018;h[M].jaws.forEach((F,D)=>F.rotation.y=(D===0?1:-1)*I),t!==2&&(t?e.markB:e.markA).fromArray(S)}}var Ax=[[0,.03,9.54],[-.12,-.25,5.94],[-.06,-.31,5.84],[-.64,1.19,7.15],[-.74,.69,9.35],[.19,.59,7.71],[0,1.28,10.38]];function Ex(n,e,t){let i=new hh({canvas:n,antialias:!0,powerPreference:"high-performance"}),s=new Gr,r=new kn(36,1,.08,50);s.background=new yt("#260d15");let a=wx(i,r),o=Vg(),l=t?ux(s,o,t):(e?{coronary:gh,mitral:Mx,septum:Sx,aortic:mx,pci:gx,pvi:xx}[e]:Kg)(s,o),c=!t&&vx(s,o,e),f=!t&&["coronary","mitral","septum"].includes(e)&&_x(s,o,e),h=[0,1,2].map(T=>Tx(s,o,T,e,!!t)),u=0,d=0,m={yaw:0,pitch:0,roll:0,zoom:1,light:1},x,g=Ax[0];function p(){x=n.getBoundingClientRect(),i.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2048/x.width)),i.setSize(x.width,x.height,!1),r.aspect=x.width/x.height,r.updateProjectionMatrix()}p(),new ResizeObserver(p).observe(n);let v=new B;function b(T){return v.fromArray(T).project(r),[(v.x+1)*.5*x.width,(1-v.y)*.5*x.height]}function y(T,_,A){return v.set(T/x.width*2-1,1-2*_/x.height,.5).unproject(r),v.sub(r.position),v.multiplyScalar((A-r.position.z)/v.z).add(r.position).toArray()}function S(T,_,A){let P=Math.min(x.width*.94,x.height*1.52);return y(x.width*.5+(T-.5)*P,x.height*_,A)}function M(T,_,A,P,w=!1,C=!1){let R=Ax[T.step.phase];if(!t&&T.index===1&&(R=[-.33,.63,8.68]),!t&&T.step.phase===0&&T.index===0&&(R=Fe(R,[-.24,.52,9.82],T.fraction)),t?R=[0,T.spec.shape==="band"?-.39:0,T.stage===5?8.36:T.id==="coronary"?7.65:7.71]:e&&(R=T.topic.views[T.step.phase]),T.operation&&(R=[0,T.phase==="band"&&!T.secondary?-.38:0,T.overview?10.67:T.inSeam?7.89:T.testing?8.86:9.51]),C&&T.sewing){let[G,oe]=As(T.stitchIndex);R=[.14+.59*G,.63*oe,5.64]}let I=w?1:1-Math.exp(-4.85*_);g=Fe(g,R,I);let[F,D,N]=g;d+=(Number(C)-d)*I;let H=(N-.52)*(1+d*.018*Math.sin(A*1.13))/m.zoom/Math.min(1,r.aspect/1.24),j=Math.PI/6,q=z(m.yaw+d*.052*Math.sin(A*.84)+Math.atan2(Math.sin(m.roll)*Math.sin(j),Math.cos(j)),-.89,.89),$=z(m.pitch+d*.033*Math.sin(A*1.53)+Math.asin(.5*Math.cos(m.roll))-j,-.74,.74);r.position.set(F+H*Math.sin(q)*Math.cos($),D+H*Math.sin($),.52+H*Math.cos(q)*Math.cos($)),r.lookAt(F,D,.52),r.rotateZ(m.roll),r.updateMatrixWorld(),o.power.value=m.light,c&&c(T);let Q=l(T,A,P,_,w,C);if(e){f&&f(T),P.forEach((G,oe)=>{let ce=oe===(Q?.side??1)?Q:Q?.receive?{handle:Q.receive,roll:G.roll}:null,te=T.operation&&T.hand[oe]?.grip,_e=te&&Math.abs(te.base[0])>2.2&&te.delta[0]===0?[G.pos[0],G.pos[1],1.92]:G.pos;h[oe](ce?ce.handle:_e,G.name,G.closure,!1,ce?ce.roll:G.roll)}),h[2](null),a(s);return}u+=(+(T.index>0&&T.step.phase<5)-u)*I,P.forEach((G,oe)=>h[oe](G.pos,G.name,G.closure,T.step.phase>4||T.progress("bag")>.001,G.roll||0,u,T.progress("release")));let K=T.progress("lift"),ie=z(T.progress("release")*3),pe=z((K-.52)/.48),Z=pe*pe*(3-2*pe)*(1-ie*ie),X=z((pe-.83)*6)*(1-z(ie*6));h[2](Z>.001?Fe([-5.05,.9,2.05],[-.57,2,1.32],Z):null,"grasp",X,!1,-.37,0),a(s)}return{frame:M,screen:b,world:y,pointFromVideo:S,options:m,rect:()=>x,reset(){Object.assign(m,{yaw:0,pitch:0,roll:0,zoom:1,light:1})}}}var xM=typeof document<"u"&&new URL("tracker.js",document.currentScript?.src||location.href),vM=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]],sp=()=>({x:.5,y:.5,closed:!1,last:-1/0,armed:!1,streak:0,scale:0,angle:0,rawX:0,rawY:0,vx:0,vy:0,label:0}),rp=n=>Math.atan2(Math.sin(n),Math.cos(n)),yh=(n,e)=>1-Math.exp(-Math.PI*2*n*e);function _M(n,e,t){let i=(c,f)=>Math.hypot((n[c].x-n[f].x)*e,n[c].y-n[f].y),s=c=>n[5][c]*.37+n[9][c]*.33+n[13][c]*.2+n[17][c]*.1,r=Math.max(.03,i(0,9),i(5,17),.94*i(0,5),.98*i(0,13)),a=Math.atan2((n[0].x-n[9].x)*e,n[0].y-n[9].y),o=t?.[0],l=o?(o.categoryName==="Left"?-1:1)*z((o.score-.54)/.36):0;return{x:1-s("x"),y:s("y"),angle:a,scale:r,ratio:i(4,8)/r,points:n,label:l}}var ap=class{constructor(){this.states=[sp(),sp()],this.dual=-1/0,this.zero=[null,null],this.singleZero=null,this.locked=!1,this.gain=1,this.mode="single"}calibrate(e){let t=this.states.filter(s=>e-s.last<220);if(!t.length)return!1;let i=s=>({x:s.x,y:s.y,scale:s.scale,angle:s.angle});if(t.length===2)this.zero=this.states.map(i);else{if(this.locked)return!1;this.singleZero=i(t[0])}return!0}read(e,t,i,s,r=[]){let a=e.map((u,d)=>_M(u,t,r[d])).sort((u,d)=>u.x-d.x),o=(u,d)=>{let m=this.states[d],x=i-m.last;if(x>850)return Math.abs(u.x-(d?.69:.31))+.075;let g=Math.min(.095,x*.001),p=Math.hypot(u.x-m.rawX-m.vx*g,u.y-m.rawY-m.vy*g),v=Math.max(0,-m.label*u.label),b=Math.min(1,Math.abs(Math.log(u.scale/m.scale)));return p+.19*v+.032*b+.027*Math.abs(rp(u.angle-m.angle))};a.length===2&&(this.dual=i,o(a[0],1)+o(a[1],0)<o(a[0],0)+o(a[1],1)&&a.reverse());let l=this.locked||i-this.dual<650,c=l?"dual":"single",f=c!==this.mode;this.mode=c;let h=[null,null];for(let[u,d]of a.entries()){let m=a.length===2?u:l?+(o(d,1)<o(d,0)):s,x=this.states[m],g=z((i-x.last)/1e3,.008,.095),p=i-x.last>260||f;p&&Object.assign(x,sp(),{x:d.x,y:d.y,rawX:d.x,rawY:d.y,scale:d.scale,angle:d.angle,label:d.label,initial:{x:d.x,y:d.y,angle:d.angle,scale:d.scale}});let v=yh(4,g);x.vx+=v*(z((d.x-x.rawX)/g,-3,3)-x.vx),x.vy+=v*(z((d.y-x.rawY)/g,-3,3)-x.vy);let b=Math.hypot(x.vx,x.vy),y=yh(1.07+Math.min(12,14*b),g);x.x+=(d.x-x.x)*y,x.y+=(d.y-x.y)*y,x.rawX=d.x,x.rawY=d.y,x.angle+=yh(3.3,g)*rp(d.angle-x.angle),x.scale+=yh(2.35,g)*(d.scale-x.scale),d.label&&(x.label+=v*(d.label-x.label)),x.last=i,d.ratio>.47&&(x.armed=!0);let S=x.armed&&d.ratio<(x.closed?.46:.285);x.streak=S!==x.closed?x.streak+1:0,x.streak>=2&&(x.closed=S,x.streak=0);let M=(l?this.zero[m]:this.singleZero)||{...x.initial,x:l?m?.67:.33:.5,y:.52},T=z((l?m?.57:.43:.5)+(x.x-M.x)*(l?1.48:1.27)*this.gain,.04,.96),_=z(.5+(x.y-M.y)*1.59*this.gain,.045,.955),A=z(Math.log(x.scale/M.scale)*1.26,-.29,.34),P=z(rp(x.angle-M.angle)*1.45,-1.38,1.38),w=x.armed?z((.86-d.ratio)/.62,0,x.closed?1:.86):0;h[m]={u:T,v:_,depth:A,roll:P,squeeze:w,closed:x.closed,points:d.points,ratio:d.ratio,returning:p}}return h}};function Cx(n,e){let t=n.getContext("2d"),i=n.width,s=n.height;t.clearRect(0,0,i,s),e.forEach((r,a)=>{if(!r)return;let o=f=>[(1-r.points[f].x)*i,r.points[f].y*s];t.strokeStyle=a?"#a1ceff":"#69ffe4",t.shadowBlur=6,t.shadowColor="#060914",t.lineWidth=4.5;for(let f of vM)t.beginPath(),f.forEach(h=>t.lineTo(...o(h))),t.stroke();let[l,c]=o(0);t.fillStyle=t.strokeStyle,t.textAlign="center",t.font="bold 31px system-ui",t.fillText(a?"R":"L",z(l,19,i-19),z(c+37,32,s-4)),t.fillStyle=r.closed?"#ffbc74":"#fff",r.points.forEach((f,h)=>{t.beginPath(),t.arc(...o(h),h===4||h===8?7:3,0,Math.PI*2),t.fill()})})}var bh=class{constructor(e,t,i,s,r){Object.assign(this,{video:e,canvas:t,active:i,receive:s,status:r}),this.generation=0}calibrate(){return this.gestures?.calibrate(performance.now())}async start(e){if(this.on)return;let t=++this.generation;this.gestures=new ap,this.on=!0,this.status("starting");let i=a=>{t===this.generation&&this.stop(a)},{video:s,canvas:r}=this;try{if(!navigator.mediaDevices?.getUserMedia){i("\u8BF7\u901A\u8FC7\u672C\u673A\u5730\u5740\u7528 Chrome \u6253\u5F00");return}let a=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:720},height:{ideal:480},frameRate:{ideal:30},...e?{deviceId:{exact:e}}:{facingMode:"user"}}});if(t!==this.generation){a.getTracks().forEach(u=>u.stop());return}if(this.stream=a,a.getVideoTracks()[0].onended=()=>i("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00"),s.srcObject=a,await s.play(),t!==this.generation)return;r.width=s.videoWidth,r.height=s.videoHeight,this.status("loading");let o=this.worker=new Worker(xM);o.onerror=()=>i("\u8FFD\u8E2A\u7EBF\u7A0B\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u7528\u65B0\u7248 Chrome \u91CD\u8BD5");let l=!1,c=-1,f=0,h=async u=>{if(t===this.generation&&(this.frame=requestAnimationFrame(h),!(l||s.readyState<2||c===s.currentTime||u-f<32||document.hidden))){l=!0,c=s.currentTime,f=u;try{let d=await createImageBitmap(s);if(t!==this.generation){d.close();return}o.postMessage({image:d,stamp:u},[d])}catch{i("\u6444\u50CF\u5934\u753B\u9762\u8BFB\u53D6\u5931\u8D25")}}};o.onmessage=({data:u})=>{if(t!==this.generation)return;if(u.error){console.error(u.error),i("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5728\u672C\u673A Chrome \u91CD\u8BD5");return}if(u.ready){this.status("ready"),this.frame=requestAnimationFrame(h);return}if(performance.now()-u.stamp>340){l=!1;return}let d=this.gestures.read(u.hands,r.width/r.height,u.stamp,this.active(),u.classes);Cx(r,d),this.receive(d,u.stamp),l=!1},o.postMessage({init:!0})}catch(a){i({NotAllowedError:"\u672A\u83B7\u6444\u50CF\u5934\u6743\u9650\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u5141\u8BB8\u540E\u91CD\u8BD5",NotFoundError:"\u6CA1\u6709\u53EF\u7528\u7684\u6444\u50CF\u5934",NotReadableError:"\u6444\u50CF\u5934\u53EF\u80FD\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528"}[a.name]||"\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u6743\u9650")}}stop(e){++this.generation,this.on=!1,this.worker?.terminate(),cancelAnimationFrame(this.frame),this.stream?.getTracks().forEach(t=>t.stop()),this.video.srcObject=null,Cx(this.canvas,[]),this.status("off",e)}};var Sh=new URL(".",document.currentScript.src),si=new URLSearchParams(location.search),wh=si.get("scene")||document.documentElement.dataset.defaultScene,Kt=Sm(si,wh),oo=Kt||dm(si,wh),Tt=!!oo,it=oo?.id||(Object.hasOwn(xa,wh)?wh:null),L=Kt?new Jl(oo):Tt?new ba(oo):it?new rc(it):new Hs,ao=L.topic?.phases||Fp,oa=L.topic?.rest||Up,Ix=Kt?{blade:"\u624B\u672F\u5200",saw:"\u80F8\u9AA8\u952F",clip:"\u65BD\u5939\u94B3",grasp:"\u6293\u94B3",needle:"\u6301\u9488\u94B3",probe:"\u63A2\u9488",catheter:"\u6CE8\u6C34\u7BA1",suction:"\u5438\u5F15\u5668",scissors:"\u526A\u5200"}:Tt?{grasp:"\u6293\u94B3",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668"}:it?{probe:"\u63A2\u9488",grasp:"\u6293\u94B3",stabilizer:"\u7A33\u5B9A\u5668",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668",catheter:"\u5BFC\u7BA1"}:xo;Dm();var Ei=V("#field"),In;try{In=Ex(Ei,it,Tt?L:null)}catch(n){throw V("#fault").showModal(),n}var yM=Um(In),Ue=oa.map((n,e)=>({pos:n.slice(),goal:n.slice(),name:e?"hook":"grasp",closed:!1,closure:0,tracked:!1,seen:0,depth:0,roll:0,twist:0,squeeze:0})),lp=["mouse","keyboard","hybrid"],Pe={guide:!0,labels:!!it,hidden:!1,demo:!1,mode:lp.includes(si.get("mode"))?si.get("mode"):"mouse"},Zn=$m({c:L,scope:In,arms:Ue,opts:Pe,setGoal:Mt,press:Eh,release:vs,takeOver:Pn}),Je=0,On=null,Pl=!1,ln=null,Rx,El=0,dp,pp,cp=performance.now(),op=0,fp=!0,ra=0,Lx=n=>!V(n).hidden,ii=()=>Pl||L.done||!!V("dialog[open]")||!!V(".panel:not([hidden])");function $n(n,e=!1,t=2100){let i=V("#toast");i.textContent=n,i.hidden=!1,i.classList.toggle("risk",e),clearTimeout(Rx),Rx=setTimeout(()=>i.hidden=!0,t)}function vs(n=On,e=!0){if(Tt&&n!=null){let t=L.done;if(L.release(n,e),Ue[n].closed=!1,Kt&&!t&&L.done){Ch();return}if(Kt&&(co(),L.device&&L.assisted&&!L.hand.some(Boolean))){let i=L.handles.find(s=>!ai(s));i&&Ue[Je].name!==i.tool&&(Je=1-Je)}return}n===0&&(L.traction=!1),n===On&&On!==null&&(On=null,la(L.up(e))),n!=null&&(Ue[n].closed=!1)}function Sn(){Zn.clear(),Tt&&(vs(0,!1),vs(1,!1)),vs(On,!1),L.traction=!1,Ue.forEach(n=>{n.closed=!1,n.depth=0,n.squeeze=0,n.twist=0}),ln=null}function Ah(n){n!==Je&&(vs(On,!1),Je=n),fa()}function Mt(n,e,t=!1){let i=Ue[n];t&&(i.follow=null),t&&L.started&&!Pe.demo&&(L.travel[n]+=ut(e,i.goal)),i.goal=e}var Px="";function co(n=!1){if(!Kt)return;let e=[L.serial,L.driver,L.drainMode].join("-");(e!==Px||n)&&(Je=L.preferred,Px=e,Ue.forEach((t,i)=>{t.name=L.instructions[i],L.hand[i]||(t.depth=0)}))}function bM(){let n=L.handles,e=Pe.mode!=="mouse";if(L.draining||L.drainMode){Je=0,Mt(0,L.poolPoint);return}if(!L.inSeam){if(L.device){let r=n.filter(o=>!L.hand.some(l=>l?.grip?.id===o.id)),a=[...r.filter(o=>!ai(o)),...r.filter(ai)];!e&&a.length&&Ue[Je].name!==a[0].tool&&(Je=1-Je);for(let o of e?[0,1]:[Je]){if(L.hand[o])continue;let l=a.find(c=>c.tool===Ue[o].name);l&&(Mt(o,l.point.slice()),a.splice(a.indexOf(l),1))}return}let s=n.filter(r=>L.phase==="close"?r.value>.15:["align","position","tether"].includes(L.phase)?r.value<.39||r.value>.9:r.value<.8)[0]||n[0];e&&n.length===2?n.forEach((r,a)=>{L.hand[a]||Mt(a,r.point)}):s&&!L.hand[Je]&&Mt(Je,s.point);return}if(!L.working){$n("\u6CBF\u4EFB\u4E00\u4FA7\u7684\u7EC4\u7EC7\u8FB9\u7F18\u81EA\u9009\u843D\u70B9");return}Je=L.driver;let t=L.support;L.hand[Je]||Mt(Je,L.strandEnd.slice()),L.hand[t]||(L.stage===2&&L.held&&Mt(t,L.working.end.slice()),L.stage===1&&L.working.b&&Mt(t,L.catchPoint),L.stage>=3&&Mt(t,L.leftTail))}function MM(){if(!L.done){if(Pe.demo&&Pn(),Kt)return bM();if(Tt){if(!L.working){$n("\u843D\u70B9\u7531\u4F60\u51B3\u5B9A\u3002\u6CBF\u4EFB\u4E00\u8FB9\u7F18\u6309\u4F4F\uFF0C\u62D6\u5230\u53E6\u4E00\u8FB9\u540E\u677E\u5F00\u3002");return}L.hand[1]||(Je=1,Ue[1].depth=0,Ue[1].name="needle",Mt(1,L.strandEnd.slice())),L.stage>=3&&!L.hand[0]&&(Ue[0].name="grasp",Ue[0].depth=0,Mt(0,L.leftTail));return}L.searching&&(L.incident.revealed=!0,L.hints++,L.events.push({title:"\u4F7F\u7528\u5B9A\u4F4D\u63D0\u793A",time:L.elapsed,hint:!0}),gr()),L.step.kind==="identify"&&!Pe.labels&&(Pe.labels=!0,ha()),Ah(L.step.side),Ue[Je].name=L.step.tool,Ue[Je].depth=0,Mt(Je,L.target),it&&(Ue[Je].follow=L.index),L.canSupport&&Zn.owns(0)&&!L.traction&&(Ue[0].depth=0,Ue[0].name=L.supportTool||"grasp",Mt(0,L.supportPoint)),fa()}}function Dx(){if(L.done){Ch();return}let{step:n}=L;L.canSupport&&(Ue[0].name=L.supportTool||"grasp"),it&&["review","avalve","entrance","cinch0","appose"].includes(n.kind)&&!Ue[0].tracked&&Mt(0,oa[0]),it&&n.kind==="liftP2"&&!Ue[1].tracked&&Mt(1,oa[1]),Je=n.side,Ue[Je].name=n.tool,Ue[Je].depth=0,!it&&!L.incident&&L.index===1&&(Ue[0].tracked||Mt(0,[-.45,.46,1.22]),Ue[1].tracked||Mt(1,[1.39,.18,1.55])),n.kind==="open"&&!Ue[0].tracked&&Mt(0,L.supportPoint),n.kind==="bag"&&Mt(0,[-2.68,.35,1.47]),n.kind==="clean"&&Mt(1,[1.69,.51,1.03]),n.kind==="extract"&&Mt(0,[-2.64,-.12,1.52]),Pe.demo&&(El=0,dp=Ue[Je].pos.slice(),pp=Ue[0].pos.slice()),gr()}function gr(){let n=L.step,e=Zn.owns(0);if(V("#keyGuide").hidden=!e||Pe.demo||L.done,V("#rightKeys").hidden=Pe.mode!=="keyboard",V("#phaseId").textContent="\u9636\u6BB5 "+Cr(n.phase+1)+" / "+Cr(ao.length),V("#phaseName").textContent=ao[n.phase],V("#segments").innerHTML=ao.map((t,i)=>'<span class="'+(i<=n.phase?"filled":"")+'"></span>').join(""),V("#title").textContent=L.done?"\u5DF2\u5B8C\u6210\u7EC3\u4E60":n.title,V("#hint").textContent=L.done?"\u70B9\u51FB\u67E5\u770B\u672C\u6B21\u590D\u76D8\u3002":Pe.demo&&n.kind==="identify"?"\u89C2\u5BDF\u4E24\u6761\u5206\u652F\u4E0E\u65C1\u4FA7\u4E3B\u80C6\u7BA1\u7684\u4F4D\u7F6E\u3002":n.hint,V("#taskMeta span").textContent=Pe.demo?"\u6F14\u793A\u4E2D":L.done?"\u7EC3\u4E60\u7ED3\u675F":"\u5F53\u524D\u4EFB\u52A1",V("#inputHint").hidden=Pe.demo||L.done,!L.done){let t=V("#inputHint"),i=n.path.length>1?"\u6309\u4F4F\u62D6\u52A8":n.hold?n.tool==="suction"?"\u6309\u4F4F\u5438\u5F15":"\u6309\u4F4F\u64CD\u4F5C":"\u5355\u51FB\u64CD\u4F5C";t.replaceChildren(Fi(Bt.on?"Hand":"Mouse"),Bt.on?n.path.length>1?"\u634F\u5408\u62D6\u52A8":"\u634F\u5408\u64CD\u4F5C":i);let s=document.createElement("span");s.textContent="\xB7";let r=document.createElement("kbd");r.textContent="F",Zn.owns(n.side)&&t.replaceChildren(Fi("Keyboard"),n.side?"Enter \u64CD\u4F5C \xB7 \u65B9\u5411\u952E\u79FB\u52A8":"\u7A7A\u683C\u64CD\u4F5C \xB7 WASD \u79FB\u52A8"),t.append(s,r,L.searching?"\u663E\u793A\u4F4D\u7F6E":"\u5BF9\u51C6\u76EE\u6807"),L.searching?V("#hint").textContent="\u89C2\u5BDF\u5F02\u5E38\u4FE1\u53F7\uFF0C\u627E\u5230\u6E90\u5934\u5E76\u6309\u4F4F\u3002\u6309 F \u53EF\u8BF7\u6C42\u5B9A\u4F4D\u63D0\u793A\u3002":L.paired&&!L.assisted&&!Pe.demo&&!L.sewing&&(V("#hint").textContent="\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\u3002"+n.hint)}V("#live").hidden=!Pe.demo,Ao("#demo",Pe.demo?"Hand":"CirclePlay",Pe.demo?"\u63A5\u7BA1\u64CD\u4F5C":"\u89C2\u770B\u6F14\u793A"),fa()}function fa(){Ue.forEach((n,e)=>{let t=V(e?"#right":"#left");t.classList.toggle("chosen",Je===e),t.querySelector(".select").setAttribute("aria-pressed",Je===e),t.dataset.tool!==n.name&&(t.dataset.tool=n.name,t.querySelector(".thumb").innerHTML=Fm(n.name,e),t.querySelector("strong").textContent=Ix[n.name]);let i=n.closed||n.closure>.65,s=i?n.name==="grasp"?"\u5939\u6301\u4E2D":"\u64CD\u4F5C\u4E2D":n.name==="grasp"||n.name==="clip"||n.name==="scissors"?"\u5F20\u5F00":"\u5C31\u7EEA";!Tt&&!i&&e===Je&&!L.done&&ut(n.pos,L.target)<.265&&(s="\u5DF2\u5BF9\u51C6"),e===0&&L.traction&&(s=L.sewing&&L.stitchStage?"\u5939\u4F4F\u7EBF\u5C3E":"\u7275\u5F15\u4E2D"),L.sewing&&L.stitchStage&&e===0&&L.assisted&&!Pe.demo&&(s="\u8F85\u52A9\u5939\u7EBF"),e===1&&L.sewing&&L.held&&(s=["\u6301\u9488\u4E2D","\u7ED5\u7EBF\u4E2D","\u6536\u7D27\u4E2D"][L.stitchStage]),n.name==="stabilizer"&&(i||L.stable>.5)&&(s=L.stable>.5?"\u5C40\u90E8\u7A33\u5B9A":"\u652F\u6491\u4E2D"),Tt&&L.hand[e]&&(s={brace:"\u5C40\u90E8\u7275\u5F15",device:"\u64CD\u4F5C\u4E2D",relay:"\u6362\u624B\u63A5\u7EBF",receive:"\u5171\u540C\u6301\u9488",control:"\u64CD\u4F5C\u4E2D",support:"\u7EC4\u7EC7\u7275\u5F15",tail:"\u5939\u4F4F\u7EBF\u5C3E",needle:"\u6301\u9488\u5F15\u7EBF",drain:"\u5438\u5F15\u4E2D"}[L.hand[e].kind]),Tt&&e===(L.support??0)&&L.assisted&&[3,4].includes(L.stage)&&!L.hand[e]&&(s="\u8F85\u52A9\u5939\u7EBF"),Kt&&L.inSeam&&!L.hand[e]&&e===L.driver&&!L.drainMode&&(s="\u4E3B\u63A7 \xB7 "+(L.stage<3?"\u6301\u9488":"\u957F\u7EBF")),n.tracked&&(s+=" \xB7 "+Math.round(n.roll*180/Math.PI)+"\xB0"),n.depth&&(s+=" "+(n.depth>0?"+":"")+Math.round(n.depth*10));let r=Tt&&L.stage===4?z(L.force/1.18):Tt&&L.hand[e]?.kind==="support"?z(ut(L.hand[e].start,L.hand[e].p)/.87):L.sewing&&L.stitchStage===2?L.loads.force:e===0&&L.traction?z(ut(L.shift,[0,0,0])/.4):n.closure,a=Math.round(r*100)+"%";t.style.getPropertyValue("--pressure")!==a&&t.style.setProperty("--pressure",a);let o=t.querySelector("small");o.textContent!==s&&(o.textContent=s)})}function ha(){V("#guide").setAttribute("aria-pressed",Pe.guide),V("#labels").setAttribute("aria-pressed",Pe.labels),document.body.classList.toggle("clean",Pe.hidden),V("#restore").hidden=!Pe.hidden}function mp(n){Sn(),Pl=n,V("#resume").hidden=!n,V("#pause").title=n?"\u7EE7\u7EED (P)":"\u6682\u505C (P)",Ao("#pause",n?"Play":"Pause")}function lo(n=0,e=!1){Sn(),ca(),V("#summary").close(),ra=0,V("#toast").hidden=!0,L.reset(n),In.reset(),Il(),L.challenge=si.get("challenge")==="1",L.practiceLeak=!it&&si.get("incident")==="1",it&&e&&!Tt&&(L.tracers=!0,V("#flow").setAttribute("aria-pressed","true")),Tt&&V("#flow").setAttribute("aria-pressed","false"),it&&V("#compareValve").setAttribute("aria-pressed","false"),Kt&&(L.assisted=!e&&Pe.mode==="mouse"),Pe.demo=e,L.playing=e,El=0,fp=!0,Ue.forEach((t,i)=>Object.assign(t,{pos:oa[i].slice(),goal:oa[i].slice(),follow:null,wrist:0,name:it?i?L.topic.right:L.topic.left:i?"hook":"grasp",closure:0})),!it&&n>0&&n<=3&&(Ue[0].pos=Ue[0].goal=[-1.15,.14,1.04]),e&&(L.started=!0),Kt&&n>0&&(wm(L,L.route[n],Ue),$n("\u63A5\u7EED\u6F14\u793A\u8FDB\u5EA6 \xB7 \u6B64\u524D\u6B65\u9AA4\u7531\u6A21\u62DF\u5B8C\u6210")),mp(!1),Dx(),co(!0),ha()}function Pn(){Pe.demo&&(Pe.demo=!1,L.playing=!1,Sn(),Tt?(Je=L.driver??1,Kt&&(L.assisted=Pe.mode==="mouse",co(!0)),L.working&&Mt(Je,L.strandEnd.slice())):!L.done&&L.step.path.length>1&&L.fraction>0&&Mt(Je,L.target),gr(),$n("\u5DF2\u63A5\u7BA1\uFF0C\u5F53\u524D\u8FDB\u5EA6\u5DF2\u4FDD\u7559",!1,1350))}function SM(n){let e=L.step;El+=n;let t=z(El/(L.sewing?qm[L.stitchStage]:e.seconds)),i=l=>(l=z(l),l*l*(3-2*l)),s=e.path.length>1?.27:.48,r=i(z((t-s)/(.95-s)));(e.path.length>1||e.hold)&&(L.fraction=r*(e.tune?e.center:1));let a=Ue[Je];a.closed=t>=s&&t<.96;let o=Fe(dp,L.target,i(z(t/s)));if(L.sewing&&t<s&&(o[2]+=.43*Math.sin(Math.PI*t/s)),Mt(Je,o),a.pos=o,L.sewing){let l=Math.sin(Math.PI*t),c=L.supportPoint;L.traction=t>=.2;let f=L.stitchStage?Pr(L.stitchIndex,L.stitchStage===2?L.fraction:0):[c[0]-.23*l,c[1]+.078*l,c[2]+.144*l],h=Fe(pp,f,i(t/.22));t<.22&&(h[2]+=.37*Math.sin(Math.PI*t/.22)),Mt(0,h),Ue[0].closed=L.traction,Ue[0].roll=-.44*l,a.roll=.64*Math.sin(Math.PI*L.fraction)}e.kind==="lift"&&Mt(1,Fe(oa[1],[1.39,.18,1.55],L.fraction)),t>=1&&(a.closed=!1,L.sewing?la(L.nextStage()):la(L.advance(!0)))}function la(n){if(n.detached&&(On=null,Ue[Je].closed=!1),n.advanced&&(Ue.forEach(e=>{e.follow=null,e.closed=!1}),L.traction=!1),(n.transition||n.advanced&&it==="septum")&&(Ue.forEach(e=>{e.closed=!1,e.follow=null}),L.traction=!1,On=null,n.transition)){Je=1,El=0,dp=Ue[1].pos.slice(),pp=Ue[0].pos.slice(),!Pe.demo&&Zn.owns(0)&&Mt(0,L.supportPoint),gr();return}n.advanced?(On=null,Ue[Je].closure=1,Ue[Je].closed=!1,Dx()):n.message&&$n(n.message,n.risk)}function Eh(n,e=!1){if(ii())return;Pe.demo&&Pn();let t=Ue[n];if(t.closed=!0,Tt){L.down(n,t.goal,t.name,t.roll,e?t.gestureDepth||0:t.depth),L.hand[n]||(t.closed=!1);return}if(n===0&&L.canSupport&&t.name===(L.supportTool||"grasp")){!L.gripSupport(t.goal)&&e&&$n(it?"\u5DE6\u624B\u5668\u68B0\u9760\u8FD1 L \u6807\u8BB0\u540E\u518D\u634F\u5408":"\u5DE6\u94B3\u9760\u8FD1\u80C6\u56CA\u9888\u540E\u518D\u634F\u5408\uFF0C\u53EF\u6301\u7EED\u7275\u5F15");return}if(On!==null||e&&n!==Je)return;Zn.owns(n)&&n===L.step.side&&(Je=n);let i=L.press(t.goal,n,t.name,e);i.holding&&(On=n),la(i)}function Ch(){let n=Pe.demo;if(Pe.demo=!1,L.playing=!1,Pe.hidden=!1,ha(),Sn(),gr(),V("#finish").textContent=n?"\u6F14\u793A\u7ED3\u675F":"\u7EC3\u4E60\u590D\u76D8",!Tt&&it&&!n&&L.start===0&&!L.demoSteps){try{localStorage.setItem("lab-v15-"+it,"1")}catch{}let s=V("#cards .current em");s&&!s.textContent.includes("\u5DF2\u7EC3")&&(s.textContent+=" \xB7 \u5DF2\u7EC3")}let e=L.events.filter(s=>!s.error&&!s.demo&&!s.hint).length,t=Tt?[["\u7528\u65F6",To(L.elapsed)],["\u81EA\u9009\u9488\u811A",L.manual.length],["\u6F14\u793A\u9488\u811A",L.demoSteps],["\u635F\u4F24",L.risks]]:[["\u7528\u65F6",To(L.elapsed)],["\u624B\u52A8\u64CD\u4F5C",e],["\u6F14\u793A\u64CD\u4F5C",L.demoSteps],["\u5904\u7406\u5F02\u5E38",L.repairs.length]];V("#stats").innerHTML=t.map(([s,r])=>"<div><strong>"+r+"</strong><small>"+s+"</small></div>").join("");let i=L.repairs.length?"\u5DF2\u590D\u67E5 "+L.repairs.length+" \u5904\u5F02\u5E38":"\u672A\u89E6\u53D1\u5F02\u5E38";if(V("#report").textContent=i+" \xB7 \u504F\u5DEE "+L.errors+" \u6B21 \xB7 \u5B9A\u4F4D\u63D0\u793A "+L.hints+" \u6B21",Tt){let s=L.m.zoneSeal.map(o=>Math.round(o*100)+"%"),r=L.spec.both?"\u540E\u53F6\u8D34\u5408 "+s[0]+" \xB7 \u524D\u53F6\u8D34\u5408 "+s[1]:"\u8D34\u5408 "+s[0],a=L.report.count?" \xB7 \u5E73\u5747\u9488\u811A\u8D28\u91CF "+Math.round(L.report.quality*100)+"%":"";V("#report").textContent=r+a+" \xB7 \u6B8B\u4F59\u4FE1\u53F7 "+Math.round(L.residual*100)+"% \xB7 \u4EC5\u4E3A\u6A21\u578B\u53CD\u9988"}Kt&&(V("#report").textContent=L.finalReport+" \xB7 \u4EC5\u4E3A\u6A21\u578B\u53CD\u9988",L.aborted&&(V("#finish").textContent="\u63D0\u524D\u7ED3\u675F \xB7 \u7EC3\u4E60\u590D\u76D8")),V("#log").innerHTML=L.events.map(s=>'<div class="'+(s.error?"error":"")+'"><time>'+To(s.time)+"</time>"+(s.demo?"\u6F14\u793A \xB7 ":"")+s.title+"</div>").join(""),ra=performance.now()+680}var Bt=new bh(V("video"),V("#landmarks"),()=>Je,TM,(n,e)=>{let t=n==="off";V("#preview").hidden=t,V("#camera").setAttribute("aria-pressed",!t),Ao("#camera",t?"Video":"VideoOff",t?"\u5F00\u542F\u6444\u50CF\u5934":"\u5173\u95ED\u6444\u50CF\u5934"),V("#camStatus").textContent={starting:"\u7B49\u5F85\u6444\u50CF\u5934\u6388\u6743",loading:"\u6B63\u5728\u52A0\u8F7D\u6A21\u578B",ready:"\u7B49\u5F85\u53CC\u624B"}[n]||"",n==="ready"&&(Bt.gestures.locked=V("#dualLock").checked,Bt.gestures.gain=Number(V("#sensitivity").value),wM()),t&&(Pe.mode==="camera"&&gp(Cl),V("#device").hidden=!0,Ue.forEach(i=>{i.tracked=!1,i.pinched=!1}),Sn(),e&&$n(e+"\uFF0C\u53EF\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807",!1,4500)),gr()});async function wM(){let n=Bt.generation;try{let e=(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="videoinput");if(n!==Bt.generation||e.length<2)return;let t=V("#device");t.replaceChildren(...e.map((i,s)=>new Option(i.label||"\u6444\u50CF\u5934 "+(s+1),i.deviceId))),t.value=Bt.stream.getVideoTracks()[0].getSettings().deviceId,t.hidden=!1}catch{}}V("#device").onchange=()=>{let n=V("#device").value;Bt.stop(),Bt.start(n)};function TM(n){let e=n.filter(Boolean).length;it&&!Pe.demo&&(!L.held||e===2)&&(L.assisted=!Bt.gestures.locked&&e<2);let t=Bt.gestures,i=e===2?"\u53CC\u624B\u8FFD\u8E2A\u4E2D":e===1?t.locked?"\u5355\u4FA7\u5165\u955C":"\u5355\u624B\u8FFD\u8E2A\u4E2D":"\u7B49\u5F85\u53CC\u624B";V("#camStatus").textContent!==i&&(V("#camStatus").textContent=i);let s=n.map((o,l)=>o?.closed?l?"\u53F3":"\u5DE6":"").join(""),r=Tt&&e?L.stage>=3?"\u5DE6\u624B\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u624B\u7ED5\u7EBF\u548C\u5BF9\u62C9":"\u5DE6\u624B\u53EF\u4EFB\u610F\u5939\u6301\u8FB9\u7F18\uFF0C\u53F3\u624B\u634F\u5408\u5E26\u52A8\u5F27\u9488":L.sewing&&L.stitchStage&&e===2?"\u5DE6\u94B3\u5939\u7262\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u6CBF\u865A\u7EBF\u79FB\u52A8":e===0?"\u624B\u638C\u671D\u5411\u955C\u5934\uFF0C\u5F20\u5F00\u62C7\u6307\u548C\u98DF\u6307":L.traction?it==="coronary"?"\u5DE6\u624B\u8C03\u8282\u7A33\u5B9A\u5668\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u94B3\u4FDD\u6301\u7275\u5F15\uFF0C\u53F3\u624B\u53EF\u72EC\u7ACB\u64CD\u4F5C":e===2&&L.canSupport?it==="coronary"?"\u5DE6\u624B\u634F\u5408\u8C03\u6574\u4F4D\u7F6E\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u624B\u634F\u5408\u7275\u5F15\uFF0C\u53F3\u624B\u6267\u884C\u5F53\u524D\u64CD\u4F5C":s?s+"\u4FA7\u5DF2\u634F\u5408 \xB7 \u5F20\u5F00\u624B\u6307\u677E\u5F00":"\u8F6C\u8155\u65CB\u8F6C\u5668\u68B0 \xB7 \u6309 K \u6821\u51C6";if(V("#camTip").textContent!==r&&(V("#camTip").textContent=r),ii()||Pe.demo||ln){Ue.forEach((o,l)=>{o.pinched=!!n[l]?.closed});return}let a=L.step;n.forEach((o,l)=>{if(!o)return;let c=Ue[l];(o.returning||!c.tracked)&&(vs(l,!1),c.pinched=o.closed),c.tracked=!0,c.seen=performance.now(),c.squeeze=o.squeeze,c.twist=o.roll;let f=l===0&&L.canSupport&&c.name===(L.supportTool||"grasp"),h=f?L.supportPoint:L.target;c.gestureDepth=o.depth;let u=(Tt||f||l===Je?h[2]:1.36)+o.depth,d=In.pointFromVideo(o.u,o.v,u),m=ut(d,h);if(f&&!L.traction&&(m<.32||it==="coronary"))d=h;else if(!Tt&&!f&&l===Je&&L.step.kind!=="identify"&&!L.held&&m<.34){let x=z((.34-m)/.15);d=Fe(d,h,x)}Mt(l,d,!0),c.pinched!==o.closed&&(c.pinched=o.closed,o.closed&&(Tt||a===L.step)&&Eh(l,!0),o.closed||vs(l))})}function ca(){An(".panel").forEach(n=>n.hidden=!0),V("#scope").classList.remove("on")}function Th(n){let e=!Lx(n);return ca(),V(n).hidden=!e,n==="#lens"&&V("#scope").classList.toggle("on",e),Sn(),e}function hp(n,e,t,i){let s=document.createElement("button");if(s.className="option"+(e?" active":""),i){let r=document.createElement("span");r.textContent=i,s.append(r)}return s.append(n),e&&s.append(Fi("Check")),s.onclick=()=>{ca(),t()},s}function AM(n){if(Kt){$n("\u5668\u68B0\u968F\u672F\u91CE\u5207\u6362\uFF0C\u7F1D\u5408\u9636\u6BB5\u6309 V \u5207\u6362\u5438\u5F15\u5668");return}let e=V("#picker");if(Lx("#picker")&&e.dataset.side===String(n)){ca();return}ca(),Th("#picker"),e.dataset.side=n,e.style.left=n?"auto":"var(--gap)",e.style.right=n?"var(--gap)":"auto",e.innerHTML="<h4>"+(n?"\u53F3":"\u5DE6")+"\u624B\u5668\u68B0</h4>";for(let[t,i]of Object.entries(Ix))Tt&&(n===0?t==="needle":t!=="needle")||e.append(hp(i,t===Ue[n].name,()=>{Pn(),Ah(n),Ue[n].name=t,fa()},L.step.tool===t&&L.step.side===n?"\u63A8\u8350":"\u2014"))}function Il(){for(let n of An("#lens input")){let e=n.dataset.prop,t=In.options[e];n.value=t,n.previousElementSibling.textContent=e==="roll"?Math.round(t*180/Math.PI)+"\xB0":e==="zoom"?t.toFixed(2)+"\xD7":Math.round(t*100)+"%"}V("#zoomReadout").textContent=In.options.zoom.toFixed(1)+"\xD7"}V("#phase").onclick=()=>{if(Kt){if(!Th("#phases"))return;let e=V("#phases");e.innerHTML="<h4>\u5206\u6BB5\u7EC3\u4E60 \xB7 \u9009\u62E9\u540E\u4ECE\u6F14\u793A\u72B6\u6001\u91CD\u5F00</h4>",ao.forEach((t,i)=>e.append(hp(t,i===L.step.phase,()=>lo(i,Pe.demo),Cr(i+1)))),e.querySelector(".active")?.scrollIntoView({block:"center"});return}if(Tt){V("#scenes").click();return}if(!Th("#phases"))return;let n=V("#phases");n.innerHTML="<h4>\u4ECE\u6240\u9009\u9636\u6BB5\u91CD\u65B0\u7EC3\u4E60</h4>",ao.forEach((e,t)=>n.append(hp(e,t===L.step.phase,()=>lo(t),Cr(t+1))))};var Cl=Pe.mode;function gp(n){Pe.mode=Cl=n,V("#mode").value=n,it&&(L.assisted=n==="mouse")}function xp(n){Pe.demo&&Pn(),Sn(),Bt.on&&n!=="camera"&&Bt.stop(),Ue.forEach(e=>{e.follow=null,e.wrist=0,e.closed=!1}),Je=L.step.side,n==="camera"?(Pe.mode="camera",V("#mode").value="camera",Bt.on||Bt.start()):(gp(n),L.canSupport&&Zn.owns(0)&&Mt(0,L.supportPoint)),gr(),Ei.focus({preventScroll:!0})}gp(Pe.mode);V("#mode").onchange=n=>xp(n.target.value);V("#camera").onclick=()=>xp(Bt.on?Cl:"camera");V("#calibrate").onclick=()=>$n(Bt.calibrate()?"\u5DF2\u6821\u51C6\uFF0C\u79FB\u52A8\u624B\u638C\u63A7\u5236\u5668\u68B0":"\u8BF7\u5148\u5C06\u624B\u638C\u653E\u5165\u955C\u5934");V("#dualLock").onchange=n=>{Bt.gestures&&(Bt.gestures.locked=n.target.checked),n.target.blur()};V("#sensitivity").oninput=n=>{let e=Number(n.target.value);Bt.gestures&&(Bt.gestures.gain=e),V("#gain").textContent=e.toFixed(1)+"\xD7"};V("#sensitivity").onchange=n=>n.target.blur();V("#guide").onclick=()=>{Pe.guide=!Pe.guide,ha()};V("#labels").onclick=()=>{Pe.labels=!Pe.labels,ha()};V("#scope").onclick=()=>{Il(),Th("#lens")};V("#hide").onclick=V("#restore").onclick=()=>{Pe.hidden=!Pe.hidden,ha()};V("#reset").onclick=V("#restart").onclick=()=>lo();V("#replay").onclick=()=>lo(0,!0);V("#pause").onclick=V("#resume").onclick=()=>{L.done?V("#summary").showModal():mp(!Pl)};V("#demo").onclick=()=>Pe.demo?Pn():lo(Kt?Math.max(0,L.route.indexOf(si.get("from"))):si.has("phase")?L.start:0,!0);V("#take").onclick=Pn;V("#help").onclick=()=>{Sn(),V("#manual").showModal()};V("#recenter").onclick=()=>{In.reset(),Il()};V("#fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{$n("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")}};document.onfullscreenchange=()=>Ao("#fullscreen",document.fullscreenElement?"Minimize":"Maximize");An(".dismiss").forEach(n=>n.onclick=()=>n.closest("dialog").close());An(".select").forEach((n,e)=>n.onclick=()=>{Pn(),Ah(e)});An(".swap").forEach((n,e)=>n.onclick=()=>AM(e));An("#lens input").forEach(n=>n.oninput=()=>{In.options[n.dataset.prop]=Number(n.value),Il()});document.addEventListener("pointerdown",n=>{n.target.closest(".panel,#phase,.swap,#scope,#scenes")||(V(".panel:not([hidden])")&&n.target===Ei&&(n.stopPropagation(),n.preventDefault()),ca())},!0);function Rl(n,e){let t=In.rect(),i=Ue[e],s=In.world(n.clientX-t.left,n.clientY-t.top,(Tt||L.step.side===e?L.target[2]:1.1)+i.depth);Mt(e,s,!0),Tt&&L.hand[e]&&L.motion(e,s,i.roll,i.depth)}Ei.oncontextmenu=n=>n.preventDefault();Ei.onpointerdown=n=>{if(L.done){ra=0,V("#summary").showModal();return}if(ii())return;let e=n.button===2||n.altKey;if(Ei.setPointerCapture(n.pointerId),!e&&Pe.demo){Pn();return}!e&&Zn.owns(Je)||(ln={id:n.pointerId,x:n.clientX,y:n.clientY,i:Je,orbit:e},e||(Rl(n,Je),Eh(Je)))};Ei.onpointermove=n=>{if(!ii())if(ln?.orbit){let e=In.options;e.yaw=z(e.yaw+(ln.x-n.clientX)*.003,-.63,.63),e.pitch=z(e.pitch+(n.clientY-ln.y)*.003,-.54,.54),ln.x=n.clientX,ln.y=n.clientY}else!Pe.demo&&!Zn.owns(Je)&&(!Ue[Je].tracked||ln)&&Rl(n,ln?.i??Je)};function EM(n){!ln||n.pointerId!==ln.id||(ln.orbit||(Tt&&n.type==="pointerup"&&Rl(n,ln.i),n.type==="pointerup"&&On===ln.i&&(Rl(n,ln.i),la(L.move(Ue[ln.i].goal,0))),vs(ln.i,n.type==="pointerup")),ln=null)}Ei.onpointerup=Ei.onpointercancel=Ei.onlostpointercapture=EM;Ei.addEventListener("wheel",n=>{if(n.preventDefault(),ii())return;let e=Ue[Je];n.shiftKey?(e.depth=z(e.depth-(n.deltaY||n.deltaX)*.002,-.65,1.25),Rl(n,Je)):(In.options.zoom=z(In.options.zoom*Math.exp(-n.deltaY*.0016),.82,1.65),Il())},{passive:!1});var CM={KeyG:"#guide",KeyA:"#labels",KeyB:"#labels",KeyP:"#pause",KeyH:"#hide",KeyR:"#reset",KeyC:"#scope",Slash:"#help"};document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||V("dialog[open]")||["INPUT","SELECT"].includes(n.target.tagName))return;if(n.code==="Space"&&n.preventDefault(),n.repeat){n.code==="Enter"&&Pe.mode==="keyboard"&&n.preventDefault();return}if(n.code==="Escape"){ca(),Pe.hidden=!1,ha();return}if(Kt&&!ii()&&n.code==="KeyY"){n.preventDefault(),Pn(),L.swapHands(),co(!0);return}if(Kt&&!ii()&&n.code==="KeyN"){n.preventDefault(),V("#continueLine").click();return}if(Tt&&!ii()&&["KeyT","KeyV","Backspace"].includes(n.code)){n.preventDefault();let t=V(n.code==="KeyT"?"#inspect":n.code==="KeyV"?"#suck":"#remove");t.hidden||t.click();return}if(n.code==="KeyM"){xp(lp[(lp.indexOf(Pe.mode)+1)%3]);return}if(!ii()&&(n.code.startsWith("Shift")&&Zn.modifier(n.code,!0),Zn.key(n.code,!0))){n.preventDefault();return}let e=CM[n.code];if(e){V(e).click();return}ii()||(n.code==="Space"&&Eh(Je),(n.code==="Digit1"||n.code==="Digit2")&&(Pn(),Ah(n.code==="Digit1"?0:1)),n.code==="KeyF"&&MM(),n.code==="KeyK"&&Bt.on&&V("#calibrate").click())});document.addEventListener("keyup",n=>{n.code.startsWith("Shift")&&Zn.modifier(n.code,!1),!Zn.key(n.code,!1)&&n.code==="Space"&&vs(On??Je)});window.addEventListener("blur",()=>{Sn()});window.addEventListener("pagehide",()=>{Bt.on&&Bt.stop()});document.addEventListener("visibilitychange",()=>{cp=performance.now(),document.hidden&&(Sn(),Bt.on&&Bt.stop("\u9875\u9762\u5207\u5230\u540E\u53F0\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"),L.started&&!L.done&&!Pl&&mp(!0))});function Fx(n){let e=z((n-cp)*.001,0,.1);if(cp=n,ra&&n>=ra&&(ra=0,L.done&&!V("#summary").open&&V("#summary").showModal()),!ii()){op+=e,Ip(L,e),it&&L.stepTime(e),L.started&&(L.elapsed+=e);for(let[i,s]of Ue.entries())s.tracked&&n-s.seen>255&&(s.tracked=!1,s.pinched=!1,s.twist=0,s.squeeze=0,ln||vs(i,!1),i===0&&L.canSupport&&Mt(0,L.supportPoint));if(Pe.demo||Zn.tick(e,On),!Tt&&it&&!Pe.demo&&Ue[Je].follow===L.index&&Mt(Je,L.target),Tt){if(Pe.demo&&Kt?(L.assisted=!1,jh(L,e,Ue),L.interrupted&&(L.interrupted=!1,Pn())):Pe.demo?Om(L,e,Ue):Ue.forEach((i,s)=>L.motion(s,i.goal,i.roll,i.tracked?i.gestureDepth:i.depth)),L.simulate(e),Kt){co();for(let[i,s]of Ue.entries())s.closed=!!L.hand[i];if(L.assisted&&!Pe.demo&&!L.drainMode&&!L.hand[L.support]&&L.inSeam){let i=Ue[L.support];L.stage===1&&L.working.b&&(i.goal=L.catchPoint,i.closed=!0),L.stage>=3&&L.stage<=4&&(i.goal=L.leftTail,i.closed=!0)}}else L.stage>=3&&L.stage<=4&&L.assisted&&!L.hand[0]&&!Pe.demo&&Ue[0].name==="grasp"?(Ue[0].goal=L.leftTail,Ue[0].closed=!0):!Pe.demo&&!L.hand[0]&&(Ue[0].closed=!1);!Kt&&!Pe.demo&&!L.hand[1]&&(Ue[1].closed=!1),L.done&&Ch()}else Pe.demo?SM(e):On!==null&&la(L.move(Ue[On].goal,e))}if(Ue.forEach((i,s)=>{let r=s===0&&i.name===(L.supportTool||"grasp")&&L.canSupport&&!i.tracked&&Je!==0&&(!Zn.owns(0)||Pe.demo)&&!(Pe.demo&&L.sewing);r&&!L.traction&&!ii()&&!(Pe.demo&&L.sewing)&&Mt(0,L.sewing&&L.stitchStage===2&&L.assisted?Pr(L.stitchIndex,L.fraction):L.supportPoint),i.pos=Fe(i.pos,i.goal,1-Math.exp(-e*(i.tracked?29:42))),i.roll+=((i.tracked?i.twist:i.wrist||0)-i.roll)*(1-Math.exp(-23*e));let a=i.tracked&&!Pe.demo?i.squeeze:0;i.closure+=((i.closed||r?1:a)-i.closure)*(1-Math.exp(-30*e))}),!Tt&&!ii()&&L.tension(Ue[0].pos,e,Ue[1]),In.frame(L,Pl?0:e,op,Ue,fp,Pe.demo),fp=!1,yM(L,Ue,Je,Pe,op),Tt){let i=Em(L,Pe,Ue);i&&!Pe.demo&&$n(i,!0,1900)}else it&&Ux(),RM();let t=To(L.elapsed);V("#timer time").textContent!==t&&(V("#timer time").textContent=t),fa(),requestAnimationFrame(Fx)}var up=[...Object.entries(xa).map(([n,e])=>[n,e.name,e.desc,e.group,e.type,Cu(n).length]),["biliary","\u8179\u8154\u955C\u80C6\u56CA\u5207\u9664\u672F","\u7275\u62C9\u3001\u5206\u79BB\u4E0E\u5939\u95ED\u3002\u9510\u5668\u89E6\u53CA\u56CA\u58C1\u65F6\u4F1A\u5916\u6EA2\u80C6\u6C41\u3002","\u8179\u8154\u955C","\u809D\u80C6",19]];for(let n of["\u5168\u90E8","\u5FC3\u810F\u5916\u79D1","\u7ECF\u5BFC\u7BA1\u4ECB\u5165","\u8179\u8154\u955C"]){let e=document.createElement("button");e.textContent=n,e.setAttribute("aria-pressed",n==="\u5168\u90E8"),e.onclick=()=>{An("#filters button").forEach(t=>t.setAttribute("aria-pressed",t===e)),An("#cards a").forEach(t=>t.parentElement.hidden=n!=="\u5168\u90E8"&&!n.endsWith(t.dataset.group))},V("#filters").append(e)}var aa=(n,e=!0)=>new URL((Sh.pathname==="/"?"try/play":"")+"?scene="+n+(e&&["coronary","mitral"].includes(n)?"&guided=1":"")+(Cl==="mouse"?"":"&mode="+Cl),Sh).href;for(let[n,e,t,i,s,r]of up){let a=document.createElement("a");a.href=aa(n),a.addEventListener("click",()=>{a.href=aa(n)});let o=!Tt&&(it||"biliary")===n;a.dataset.group=i;let l="";try{localStorage.getItem("lab-v15-"+n)==="1"&&(l=" \xB7 \u5DF2\u7EC3")}catch{}a.innerHTML='<img alt="" src="'+Sh.pathname+"scenes/"+n+'.jpg?v=15"><em>'+i+" / "+s+" \xB7 "+r+" \u9879"+l+"</em><strong>"+e+(o?" \xB7 \u5F53\u524D":"")+"</strong><span>"+t+"</span>",o&&(a.classList.add("current"),a.onclick=h=>{h.preventDefault(),V("#library").close()});let c=document.createElement("article");c.append(a);let f=document.createElement("button");f.append(Fi("CirclePlay"),"\u6F14\u793A"),f.setAttribute("aria-label","\u89C2\u770B"+e+"\u6F14\u793A"),f.onclick=()=>location.assign(aa(n)+"&demo=1"+(n==="biliary"?"&incident=1":"")),c.append(f),V("#cards").append(c)}Rm(L,Sh,n=>aa(n,!1),oo);V("#scenes").onclick=()=>{Sn(),V("#library").showModal()};if(it){let n=L.topic.name;it==="pvi"&&(V("#flow").title="\u663E\u793A\u6A21\u62DF\u6FC0\u52A8\u6CE2\u524D"),V("#scenes span").textContent=n,document.title="Laparo Lab \xB7 "+n,V("#field").setAttribute("aria-label","\u5FC3\u810F\u4E09\u7EF4\u6A21\u578B \xB7 "+n),V("#monitor").hidden=!1,V("#slow").onclick=()=>{L.speed=L.speed===1?.25:1,V("#slow").setAttribute("aria-pressed",L.speed!==1),V("#slow").textContent=L.speed===1?"\u6162\u653E \xD7 0.25":"\u6062\u590D\u539F\u901F \xD7 1"},V("#compareValve").onclick=()=>{L.compare=!L.compare,V("#compareValve").setAttribute("aria-pressed",L.compare),Ux()},V("#flow").onclick=()=>{L.tracers=!L.tracers,V("#flow").setAttribute("aria-pressed",String(L.tracers)),L.tracers&&$n(it==="pvi"?"\u6FC0\u52A8\u4F20\u64AD\u793A\u610F\uFF0C\u4EC5\u8868\u793A\u73AF\u7EBF\u5185\u5916\u7684\u76F8\u5BF9\u53D8\u5316\u3002":"\u793A\u610F\u6D41\u5411\u4E0E\u76F8\u5BF9\u901F\u5EA6\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6D41\u91CF",!1,2400)},V("#rate").oninput=t=>{L.bpm=Number(t.target.value)},V("#rate").onchange=t=>t.target.blur(),V("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u9760\u8FD1 L \u6807\u8BB0\u540E\u634F\u5408\u53EF\u8C03\u8282\u652F\u6491\uFF0C\u53F3\u624B\u72EC\u7ACB\u64CD\u4F5C\u3002\u53EA\u6709\u4E00\u53EA\u624B\u65F6\u53EF\u4F7F\u7528\u81EA\u52A8\u652F\u6491\u3002\u6A21\u62DF\u5FC3\u7387\u53EF\u5728\u5DE6\u4FA7\u8C03\u8282\u3002",V("#next").hidden=!1;let e=up[(up.findIndex(t=>t[0]===it)+1)%Object.keys(xa).length];V("#next").textContent="\u4E0B\u4E00\u573A\u666F \xB7 "+e[1],V("#next").onclick=()=>location.assign(aa(e[0]))}if(Tt){document.body.classList.add("practice"),V("#freeHelp").hidden=V("#workshop").hidden=!1,V("#compareValve").hidden=V("#challenge").hidden=V("#segments").hidden=!0,V("#phase").title="\u6253\u5F00\u75C5\u4F8B\u5E93",V("#guide").title="\u663E\u793A\u53EF\u64CD\u4F5C\u7EC4\u7EC7\u8FB9\u7F18 (G)",V("#guide span").textContent="\u8FB9\u7EBF";let n=V("#manual p:nth-of-type(1)");n.textContent=n.textContent.replace("F \u5BF9\u51C6\u5F53\u524D\u76EE\u6807","F \u627E\u56DE\u4E0A\u6B21\u653E\u5F00\u7684\u7EBF\u7AEF"),V("#manual .keys span:nth-of-type(6)").textContent="\u91CD\u65B0\u627E\u5230\u7EBF\u7AEF",V("#manual p:last-of-type").textContent="\u70B9\u51FB\u5DE6\u4E0A\u89D2\u53EF\u8FDB\u5165\u75C5\u4F8B\u5E93\u3002\u6F14\u793A\u4E2D\u70B9\u51FB\u300C\u63A5\u7BA1\u64CD\u4F5C\u300D\u4F1A\u4FDD\u7559\u8FDB\u5EA6\u3002\u7EC3\u4E60\u540E\u70B9\u300C\u7EC3\u4E60\u590D\u76D8\u300D\u67E5\u770B\u9488\u811A\u3001\u635F\u4F24\u548C\u6B8B\u4F59\u4FE1\u53F7\u3002",V("#manual p:nth-of-type(2)").textContent="\u81EA\u7531\u7F1D\u5408\u5141\u8BB8\u81EA\u9009\u843D\u70B9\u4E0E\u7ED5\u7EBF\u65B9\u5411\uFF0C\u7EBF\u7AEF\u7531\u4F60\u4E0A\u4E00\u6BB5\u52A8\u4F5C\u7684\u4F4D\u7F6E\u51B3\u5B9A\u3002",V("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u6309\u4F4F\u7EC4\u7EC7\u8FB9\u7F18\u53EF\u7275\u5F15\u6216\u538B\u8FEB\u3002\u53F3\u624B\u634F\u5408\u5E26\u52A8\u6301\u9488\u94B3\u3002\u4E24\u624B\u5206\u522B\u6293\u4F4F\u7EBF\u5C3E\u540E\u5BF9\u62C9\u3002",V("#remove").onclick=()=>{Pn();let t=L.undo();Sn(),t&&$n(t)},V("#inspect").onclick=()=>{Pn(),Sn();let t=L.examine(L.stage!==5);t&&$n(t),L.stage===5&&Ue.forEach((i,s)=>Mt(s,oa[s]))},V("#suck").onclick=()=>{Pn(),Sn();let t=Ue[0].name!=="suction";Ue[0].name=t?"suction":"grasp",Je=t?0:1,t&&Mt(0,L.poolPoint),fa()},V("#review").onclick=()=>{Pn(),Sn(),Kt&&(L.aborted=!0),L.final=!0,Ch(),ra=0,V("#summary").showModal()};let e=Tr[(Tr.indexOf(oo)+1)%Tr.length];V("#next").textContent="\u4E0B\u4E00\u75C5\u4F8B \xB7 "+e.name,V("#next").onclick=()=>location.assign(aa(e.id,!1)+"&case="+e.key)}Kt&&(V("#phase").title="\u9009\u62E9\u624B\u672F\u9636\u6BB5",Nm(()=>{Pn(),Sn()},()=>{co(!0),fa(),Ei.focus({preventScroll:!0})},L),V("#next").textContent="\u4E0B\u4E00\u672F\u5F0F \xB7 "+(L.cor?"\u4E8C\u5C16\u74E3\u6210\u5F62":"\u51A0\u8109\u642D\u6865"),V("#next").onclick=()=>location.assign(aa(L.cor?"mitral":"coronary",!1)));var ro=V("#challenge");ro.onclick=()=>{ii()||L.incident||(it?(Sn(),L.challenge=!L.challenge,gr(),$n(L.challenge?"\u8FDB\u9636\u6A21\u5F0F \xB7 \u590D\u67E5\u65F6\u81EA\u884C\u5B9A\u4F4D\u5F02\u5E38\uFF0C\u53CC\u624B\u6A21\u5F0F\u9700\u4FDD\u6301\u5DE6\u4FA7\u652F\u6491\u3002":"\u5DF2\u6062\u590D\u6309\u64CD\u4F5C\u8D28\u91CF\u5224\u5B9A\u3002",!1,3200)):(Sn(),la(bi(L))))};function RM(){let n=L.incident,e=L.step,t=e.tune;if(ro.hidden=!!n||L.done||(it?Pe.demo||!L.steps.slice(L.index).some(s=>s.finding):e.phase>3||L.depleted>.85),it){let s=L.challenge?"\u8FDB\u9636\u5DF2\u5F00":"\u8FDB\u9636\u7EC3\u4E60";ro.getAttribute("aria-pressed")!==String(L.challenge)&&ro.setAttribute("aria-pressed",L.challenge),ro.textContent!==s&&(ro.textContent=s)}if(V("#reaction").hidden=!n&&!t||L.done,!n&&!t||L.done)return;V("#reaction").classList.toggle("alert",!!n),V("#statusLine").textContent=n?n.name+" \xB7 "+(n.stage+1)+" / "+n.tasks.length:t+" \xB7 \u7EFF\u8272\u533A\u95F4\u677E\u5F00";let i=V("#band");i.classList.toggle("target",!!t),t&&i.style.setProperty("--mid",100*e.center+"%"),i.style.setProperty("--value",100*(t?L.fraction:n.level)+"%"),V("#amount").textContent=t?(Pe.demo?"\u8C03\u8282\u793A\u610F":L.fraction<e.center-.105?"\u6309\u4F4F\u589E\u52A0":L.fraction<=e.center+.105?"\u73B0\u5728\u677E\u5F00":"\u8FC7\u91CF")+" \xB7 "+Math.round(L.fraction*100)+"%":n.label+" \xB7 "+(n.level<.005?"\u5DF2\u6D88\u9000":Math.round(100*n.level)+"%")}function Ux(){let n=(t,i)=>{V(t).textContent!==i&&(V(t).textContent=i)},e=L.stopped?"\u6682\u505C":it==="coronary"?L.graft>.8?"\u6865\u8840\u7BA1\u704C\u6CE8":"\u8FDC\u7AEF\u704C\u6CE8\u51CF\u5F31":it==="mitral"?L.flow<-.01?"\u53CD\u6D41":L.opening<.1?"\u5BF9\u5408":"\u6D41\u5165\u5FC3\u5BA4":it==="pci"?L.lumen>.8?"\u7BA1\u8154\u6269\u5F20":"\u8840\u6D41\u53D7\u9650":it==="pvi"?"\u6FC0\u52A8\u6CE2":it==="aortic"?L.beat>.33?"\u5C04\u8840":"\u74E3\u53E3\u95ED\u5408":L.progress("unroll")>.99?L.residual("gap")?"\u6B8B\u4F59\u5206\u6D41":"\u5DF2\u8986\u76D6":"\u5DE6\u5411\u53F3\u5206\u6D41";if(n("#flow",L.tracers?"\u793A\u610F \xB7 "+e:it==="pvi"?"\u663E\u793A\u6FC0\u52A8\u6CE2":"\u663E\u793A\u8840\u6D41\u793A\u610F"),V("#sewing").hidden=!L.sewing,L.sewing){let t=L.stitchStage,i=L.fraction,s=t?t+1:i<.5?0:1,r=["\u8FDB\u9488","\u62C9\u7EBF","\u7ED5\u7EBF","\u6536\u7ED3"][s],a=L.loads.force;n("#stitchNote",r+" \xB7 "+Math.round((t?i:s?2*i-1:2*i)*100)+"%"),n("#stitchCount","\u7B2C "+(L.stitchIndex+1)+" / 4 \u9488"),An("#passes span").forEach((u,d)=>{u.classList.toggle("on",s===d),u.classList.toggle("ok",s>d)}),V("#strain").value=a,n("#load",a<.13?"\u677E\u5F1B":a<.55?"\u53D7\u529B":"\u7EF7\u7D27");let o=!L.assisted&&!Pe.demo,l=Pe.mode==="keyboard"?"\u6309\u4F4F Enter":Bt.on?"\u53F3\u624B\u634F\u5408":"\u6309\u4F4F\u5DE6\u952E",c=Bt.on?"\u5DE6\u624B\u634F\u5408 L \u7EBF\u5C3E":"\u7A7A\u683C\u5939\u4F4F L \u7EBF\u5C3E",f=o&&t?c+"\uFF0C":"",h=s<2?(o&&L.paired?"\u5DE6\u624B\u5939\u6301 L\uFF0C":"")+l+"\uFF0C\u6CBF\u865A\u7EBF\u7A7F\u8FC7\u8865\u7247\uFF0C\u5411\u5916\u62BD\u7EBF\u3002":s===2?f+l+"\uFF0C\u4ECE\u53F3\u4FA7\u6CBF\u7BAD\u5934\u9006\u65F6\u9488\u7ED5\u4E00\u5708\u3002":f+l+"\uFF0C"+(o?"\u53CC\u624B\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00\u3002":"\u5411\u53F3\u62C9\u7D27\uFF0C\u5DE6\u94B3\u81EA\u52A8\u5BF9\u62C9\u3002");if(Pe.mode==="keyboard"&&!Pe.demo){let u=L.path,d=In.screen(L.target),m=In.screen(u[Math.min(u.length-1,Math.floor(L.fraction*(u.length-1))+1)]),x=m[0]-d[0],g=m[1]-d[1],p=Math.abs(x)>Math.abs(g)?x>0?"\u2192":"\u2190":g>0?"\u2193":"\u2191",v=t===2?"A + \u2192 \u5BF9\u62C9":"\u65B9\u5411\u952E "+p;n("#inputHint","F \u5BF9\u51C6  \xB7  "+(Pe.guide?v:"\u81EA\u7531\u79FB\u52A8")+"  \xB7  Shift \u5FAE\u8C03")}n("#hint",Pe.demo?["\u5F27\u9488\u968F\u6301\u9488\u94B3\u8F6C\u52A8\uFF0C\u538B\u5165\u8865\u7247\u8FB9\u7F18\u3002","\u9488\u5C16\u9732\u51FA\uFF0C\u7EBF\u5C3E\u968F\u53F3\u94B3\u5411\u5916\u6ED1\u52A8\u3002","\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u5E26\u7EBF\u6210\u73AF\u3002","\u53CC\u7AEF\u5206\u79BB\uFF0C\u7EBF\u5708\u4E0B\u79FB\uFF0C\u8FB9\u7F18\u9010\u6E10\u805A\u62E2\u3002"][s]:h),n("#taskMeta span",Pe.demo?"\u6F14\u793A\u4E2D":L.needsLeft?"\u7B49\u5F85\u5DE6\u94B3\u5939\u7EBF":L.held?"\u64CD\u4F5C\u4E2D":t&&i===0?"\u677E\u5F00\u540E\u91CD\u65B0\u5939\u6301":"\u5F53\u524D\u4EFB\u52A1")}n("#bpm",L.stopped?"\u6682\u505C":L.bpm+" bpm"),n("#cycle",L.stopped?"\u9759\u6001\u64CD\u4F5C":L.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),n("#phys",it==="pvi"?"\u9694\u79BB "+[-1,1].filter(t=>L.isolation(t)>.99).length+" / 2":it==="pci"?L.progress("deploy")?"\u652F\u67B6\u5C55\u5F00":"\u5C40\u90E8\u72ED\u7A84":it==="aortic"?L.progress("seat")?"\u751F\u7269\u74E3":"\u539F\u751F\u74E3":it==="coronary"?L.stable>.4?"\u5C40\u90E8\u7A33\u5B9A":"\u81EA\u4E3B\u640F\u52A8":it==="mitral"?L.correction>.9?"\u5BF9\u5408\u590D\u770B":L.stopped?"\u540E\u53F6\u7275\u5F15":"\u74E3\u53F6\u5F00\u5408":"\u5DF2\u56FA\u5B9A "+[0,1,2,3].filter(t=>L.progress("stitch"+t)>=.99).length+" / 4"),V("#compareValve").hidden=it!=="mitral"||L.step.kind!=="review"||L.done,V("#compareValve").hidden||n("#compareValve",L.compare?"\u8FD4\u56DE\u8FDE\u63A5\u540E":"\u67E5\u770B\u8FDE\u63A5\u524D"),V("#wave").value=L.stopped?0:L.beat,V("#rate").disabled=V("#slow").disabled=L.stopped}var Mh=Number(si.get("phase"))-1;lo(Kt?Math.max(0,L.route.indexOf(si.get("from"))):Number.isInteger(Mh)&&Mh>=0&&Mh<ao.length?Mh:0,si.get("demo")==="1");si.get("library")==="1"&&V("#library").showModal();it&&si.get("flow")==="1"&&(L.tracers=!0,V("#flow").setAttribute("aria-pressed","true"));requestAnimationFrame(Fx);})();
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
