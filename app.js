(()=>{var fs=24,Is=20,su=fs*(Is+1),Hd=Math.PI*2,ta=(n,e)=>3*(n*fs+(e+fs)%fs),{sin:na,cos:ml,exp:qa,sqrt:Eg}=Math;function gl(n,e,t,i){let s=Math.max(0,na(Math.PI*n)),r=(1-n)**1.48,a=s**(.46-.053*t)*(.8+.18*n-.08*t-.14*t*r),o=.29-.15*s-.54*t*r-.78*i*r-.17*t*s+.045*na(5*n+.27)*t-.2*t*n,l=-.85+n*1.87+t*(.5+n*.94)+.3*i*r,c=.64+.22*s+.17*n+.09*t,f=1+.027*na(e*3+n*6)+.013*ml(e*5-n*13);return[o-a*ml(e)*f,l+.08*na(e)*s-.14*ml(e)*s*i,c+a*na(e)*.86*f]}var xl=class{constructor(){let e=()=>new Float32Array(3*su);this.ref=e(),this.q=e(),this.vel=e(),this.previous=e(),this.edges=[],this.weights=new Float32Array(su);for(let t=0;t<=Is;t++)for(let i=0;i<fs;i++){let s=ta(t,i);this.weights[s/3]=.12+.88*Math.min(1,t/3,(Is-t)/3);for(let[r,a,o]of[[0,1,.57],[1,0,.56],[1,1,.27],[1,-1,.27],[2,0,.14],[0,2,.17],[0,12,.24]])t+r>Is||a===12&&i>=12||this.edges.push(s,ta(t+r,i+a),o,0)}this.edges=Float32Array.from(this.edges),this.goal=new Float32Array(su*3),this.tension=0}reset(){this.vel.fill(0),this.q.set(this.ref)}shape(e,t){if(this.lift===e&&this.pull===t)return;this.lift=e,this.pull=t;let i=this.ref;for(let r=0;r<=Is;r++)for(let a=0;a<fs;a++){let o=gl(r/Is,a*Hd/fs,e,t),l=ta(r,a);for(let c=0;c<3;c++)this.q[l+c]+=o[c]-i[l+c],i[l+c]=o[c]}let s=this.edges;for(let r=0;r<s.length;r+=4){let a=s[r],o=s[r+1];s[r+3]=Math.hypot(i[a]-i[o],i[a+1]-i[o+1],i[a+2]-i[o+2])}}update(e,t,i,s,r=!1){this.shape(e,t),r&&this.reset();let{ref:a,q:o,vel:l,previous:c,goal:f,weights:u,edges:d}=this;if(f.fill(0),this.tension=0,i){let{point:x,strength:g,upper:m,roll:v=0}=i,M=ta(m?15:2,m?3:4),y=x[0]-a[M],b=x[1]-a[M+1],S=x[2]-a[M+2],T=Math.hypot(y,b,S);this.tension=Y(T/1.14)*g;let _=g*Math.min(1,.94/(T+1e-5));for(let w=0;w<o.length;w+=3){let R=a[w]-a[M],A=a[w+1]-a[M+1],F=a[w+2]-a[M+2],D=R*R+A*A+F*F,C=_*(.78*qa(-D*3.6)+.22*qa(-D*.94)),I=g*qa(-D*12),U=.64*v*g*qa(-D*4.2),N=ml(U)-1,H=na(U);f[w]=C*y-.52*R*I+N*R-H*A,f[w+1]=C*b-.78*A*I+N*A+H*R,f[w+2]=C*S-.54*F*I+.15*R*H}}let h=Math.max(1,Math.ceil(s*100)),p=s/h;if(p!==0)for(let x=0;x<h;x++){c.set(o);let g=qa(-16*p);for(let m=0;m<o.length;m++){let v=(a[m]+f[m]-o[m])*560;o[m]+=(l[m]+p*v)*g*p,Math.abs(f[m])>5e-4&&(o[m]+=(a[m]+f[m]-o[m])*Math.min(.32,Math.abs(f[m])*.85)*p*100)}for(let m=0;m<3;m++)for(let v=0;v<d.length;v+=4){let M=d[v],y=d[v+1],b=o[M]-o[y],S=o[M+1]-o[y+1],T=o[M+2]-o[y+2],_=Eg(b*b+S*S+T*T);if(_<1e-7)continue;let w=u[M/3],R=u[y/3],A=(_-d[v+3])/_*d[v+2]/(w+R),F=A*w,D=A*R;o[M]-=F*b,o[M+1]-=F*S,o[M+2]-=F*T,o[y]+=D*b,o[y+1]+=D*S,o[y+2]+=D*T}for(let m=0;m<o.length;m++)l[m]=Y((o[m]-c[m])/p,-5,5)}}displacement(e,t){let i=Y(e)*Is,s=Math.min(Is-1,Math.floor(i)),r=i-s,a=t*fs/Hd,o=Math.floor(a),l=a-o,c=ta(s,o),f=ta(s,o+1),u=3*fs,d=this.ref,h=this.q,p=[0,0,0];for(let x=0;x<3;x++){let g=c+x,m=f+x,v=g+u,M=m+u;p[x]=((h[g]-d[g])*(1-l)+(h[m]-d[m])*l)*(1-r)+((h[v]-d[v])*(1-l)+(h[M]-d[M])*l)*r}return p}point(e,t){let i=gl(e,t,this.lift,this.pull),s=this.displacement(e,t);return[i[0]+s[0],i[1]+s[1],i[2]+s[2]]}};var{sin:Za,cos:ia,PI:ui}=Math,Mi=(n,e=24)=>Array.from({length:e+1},(t,i)=>n(i/e)),ru=(n,e,t,i,s,r,a)=>Mi(o=>[n+s*ia(t+(i-t)*o),e+r*Za(t+(i-t)*o),a]),yn=n=>[-2.55+5.1*n,.39*Za(6*n-.4),.41+.08*Za(n*6)],cr=(n,e,t=1)=>[n*1.05+(.81+.08*ia(4*ui*e))*t*ia(2*ui*e),1.46*t*Za(2*ui*e),.64+.06*ia(6*ui*e)],sn=(n,e=1)=>[1.36*e*ia(n),1.28*e*Za(n),.6+.075*ia(3*n)],ht=(n,e,t,i,s,r,a,o=3.4,l=0)=>({phase:n,kind:e,tool:t,side:i,title:s,hint:r,path:a,seconds:o,hold:l}),Ls=(n,e,t,i,s,r,a=.67,o=1)=>({...ht(n,e,t,o,i,"\u5BF9\u51C6\u540E\u6309\u4F4F\u8C03\u8282"+r+"\uFF0C\u6307\u9488\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002",[s],3.9,2.65),tune:r,center:a}),hi=(n,e,t,i,s,r=!1)=>({...ht(n,e,"probe",1,t,s,[i],3.45,1.22),finding:r}),Ya={rest:[[-1.79,-.72,1.18],[1.9,-.43,1.29]],left:"grasp",right:"probe"},sa={coronary:{name:"\u51A0\u8109\u642D\u6865 \xB7 CABG",group:"\u5916\u79D1",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u640F\u52A8\u7684\u5FC3\u8868\u5B9A\u4F4D\u72ED\u7A84\uFF0C\u5C55\u5F00\u6865\u8840\u7BA1\uFF0C\u5B8C\u6210\u8FDC\u7AEF\u543B\u5408\u4E0E\u704C\u6CE8\u590D\u6838\u3002",phases:["\u5B9A\u4F4D\u72ED\u7A84","\u7A33\u5B9A\u5FC3\u8868","\u8FDC\u7AEF\u543B\u5408","\u6062\u590D\u704C\u6CE8"],views:[[0,.4,10.58],[.18,-.13,7.2],[.36,-.18,6.3],[0,.21,9.18]],rest:[[-2.86,.16,1.55],[1.68,-.68,1.65]],left:"stabilizer",right:"probe"},mitral:{...Ya,name:"\u4E8C\u5C16\u74E3\u6210\u5F62",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u89C2\u5BDF P2 \u8131\u5782\uFF0C\u8FDE\u63A5\u4E24\u7EC4\u4EBA\u5DE5\u8171\u7D22\uFF0C\u8C03\u6574\u6210\u5F62\u73AF\uFF0C\u590D\u770B\u74E3\u53F6\u5BF9\u5408\u3002",phases:["\u8BC4\u4F30\u8131\u5782","\u8171\u7D22\u4E0E\u6210\u5F62\u73AF","\u590D\u67E5\u53CD\u6D41"],views:[[0,0,8.6],[0,-.18,7.65],[0,0,8.24]]},aortic:{...Ya,name:"\u4E3B\u52A8\u8109\u74E3\u7F6E\u6362 \xB7 SAVR",group:"\u5916\u79D1",type:"\u74E3\u819C\u75C5",desc:"\u5206\u533A\u79FB\u9664\u9499\u5316\u74E3\u53F6\uFF0C\u68C0\u67E5\u74E3\u73AF\uFF0C\u843D\u5EA7\u751F\u7269\u74E3\u5E76\u590D\u67E5\u74E3\u5468\u3002",phases:["\u8BC4\u4F30\u72ED\u7A84","\u5904\u7406\u4E09\u74E3\u53F6","\u690D\u5165\u751F\u7269\u74E3","\u74E3\u5468\u590D\u67E5"],views:[[0,0,8.2],[0,0,7.56],[0,0,8.18],[0,0,7.95]]},septum:{...Ya,name:"\u623F\u95F4\u9694\u7F3A\u635F\u4FEE\u8865",group:"\u5916\u79D1",type:"\u5148\u5FC3\u75C5",desc:"\u6CBF\u7F3A\u635F\u8BC4\u4F30\u8FB9\u7F18\uFF0C\u5C55\u5E73\u8865\u7247\uFF0C\u53CC\u624B\u5B8C\u6210\u56DB\u7EC4\u8FDB\u9488\u3001\u62BD\u7EBF\u548C\u6536\u7ED3\uFF0C\u518D\u67E5\u5206\u6D41\u3002",phases:["\u6D4B\u7ED8\u7F3A\u635F","\u5C55\u5F00\u8865\u7247","\u53CC\u624B\u7F1D\u5408","\u68C0\u67E5\u5206\u6D41"],views:[[0,0,8.12],[0,0,7.78],[.16,.04,7.09],[0,0,7.81]]},pci:{...Ya,name:"\u51A0\u8109\u652F\u67B6 \xB7 PCI",group:"\u4ECB\u5165",type:"\u51A0\u5FC3\u75C5",desc:"\u5728\u8840\u7BA1\u5256\u9762\u8FFD\u8E2A\u5BFC\u4E1D\uFF0C\u89C2\u5BDF\u7403\u56CA\u3001\u652F\u67B6\u7F51\u548C\u6591\u5757\uFF0C\u68C0\u67E5\u8D34\u58C1\u4E0E\u8FDC\u7AEF\u8840\u6D41\u3002",phases:["\u75C5\u53D8\u6D4B\u7ED8","\u5BFC\u4E1D\u4E0E\u9884\u6269","\u652F\u67B6\u91CA\u653E","\u8D34\u58C1\u590D\u67E5"],views:[[0,0,8.5],[0,0,7.6],[.06,0,6.87],[0,0,8.5]],left:"catheter",right:"catheter"},pvi:{...Ya,name:"\u623F\u98A4\u6D88\u878D \xB7 PVI",group:"\u4ECB\u5165",type:"\u5FC3\u5F8B\u5931\u5E38",desc:"\u6807\u6D4B\u56DB\u4E2A\u80BA\u9759\u8109\u53E3\uFF0C\u5206\u6BB5\u5B8C\u6210\u5DE6\u53F3\u4E24\u5708\uFF0C\u5BFB\u627E\u4F20\u5BFC\u7F3A\u53E3\u5E76\u590D\u6D4B\u9694\u79BB\u3002",phases:["\u5DE6\u623F\u6807\u6D4B","\u5DE6\u4FA7\u73AF\u7EBF","\u53F3\u4FA7\u73AF\u7EBF","\u4F20\u5BFC\u590D\u6D4B"],views:[[0,0,8.55],[-.76,0,8.11],[.76,0,8.11],[0,0,8.55]],left:"catheter",right:"catheter"}},Wd=["\u53F3\u51A0\u74E3","\u5DE6\u51A0\u74E3","\u65E0\u51A0\u74E3"],Ja=(n,e)=>"line"+n+"_"+e;function Xd(n){if(n==="aortic")return[ht(0,"calc","probe",1,"\u5B9A\u4F4D\u9499\u5316\u7ED3\u8282","\u6CBF\u767D\u57A9\u8272\u75C5\u53D8\u626B\u8FC7\u53D7\u9650\u7684\u6E38\u79BB\u7F18\u3002",ru(0,0,.06,1.91,.84,.79,.88)),hi(0,"orifice","\u89C2\u5BDF\u53D7\u9650\u5F00\u53E3",[.03,.18,.66],"\u6309\u4F4F\u89C2\u5BDF\u74E3\u53E3\u968F\u5FC3\u640F\u53D8\u5316\u3002"),...Wd.map((i,s)=>ht(1,"remove"+s,"grasp",0,"\u79FB\u9664\u6A21\u62DF\u74E3\u53F6 \xB7 "+i,"\u6CBF\u74E3\u53F6\u6839\u90E8\u62D6\u52A8\uFF0C\u89C2\u5BDF\u8BE5\u6247\u533A\u6298\u53E0\u9000\u51FA\u3002",Mi(r=>sn((s+.05+.9*r)*2*ui/3,.91)))),ht(1,"size","probe",1,"\u6D4B\u91CF\u74E3\u73AF\u8DE8\u5EA6","\u6CBF\u76F4\u5F84\u626B\u8FC7\uFF0C\u6838\u5BF9\u4E24\u4FA7\u8FB9\u7F18\u3002",[sn(ui),[0,0,.71],sn(0)]),...Wd.map((i,s)=>ht(2,"anchor"+s,"needle",1,"\u653E\u7F6E\u7275\u5F15\u7EBF \xB7 "+(s+1)+"/3","\u6CBF\u5F15\u5BFC\u7EBF\u5411\u5916\u7275\u51FA\uFF0C\u4FDD\u7559\u5BF9\u5E94\u7684\u7F1D\u7EBF\u3002",[sn((s+.5)*2*ui/3),sn((s+.5)*2*ui/3,1.31)])),ht(2,"seat","grasp",0,"\u964D\u4E0B\u751F\u7269\u74E3","\u6CBF\u4E09\u7EC4\u7275\u5F15\u7EBF\u5411\u4E2D\u592E\u62D6\u52A8\uFF0C\u89C2\u5BDF\u7F1D\u5408\u73AF\u4E0B\u964D\u3002",[[-1.46,1.22,1.43],[-.81,.51,1.14],[0,0,.73]]),Ls(2,"fasten","needle","\u8C03\u6574\u7F1D\u5408\u73AF\u8D34\u5408\u5EA6",sn(ui*1.45),"\u8D34\u5408\u5EA6",.59),hi(3,"avalve","\u89C2\u5BDF\u751F\u7269\u74E3\u5F00\u95ED",[.13,.24,.71],"\u6309\u4F4F\u89C2\u5BDF\u6536\u7F29\u5F00\u653E\u4E0E\u8212\u5F20\u5173\u95ED\u3002",!0),ht(3,"edge","probe",1,"\u590D\u6838\u74E3\u5468\u5BC6\u5C01","\u6CBF\u7F1D\u5408\u73AF\u4E0B\u534A\u5468\u590D\u6838\u6709\u65E0\u6B8B\u4F59\u5C04\u6D41\u3002",ru(0,0,ui,2*ui,1.42,1.31,.8))];if(n==="pci"){let i=(s,r)=>Mi(a=>yn(s+a*(r-s)));return[ht(0,"stenosis","probe",1,"\u91CF\u53D6\u72ED\u7A84\u6BB5","\u4ECE\u8FD1\u7AEF\u5411\u8FDC\u7AEF\u626B\u63CF\u6591\u5757\u8986\u76D6\u8303\u56F4\u3002",i(.27,.74)),hi(0,"base","\u5BF9\u7167\u8FDC\u7AEF\u704C\u6CE8",yn(.81),"\u6309\u4F4F\u89C2\u5BDF\u72ED\u7A84\u5904\u7684\u8840\u6D41\u793A\u610F\u3002"),ht(1,"wire","catheter",1,"\u5BFC\u4E1D\u901A\u8FC7\u72ED\u7A84","\u6CBF\u5F2F\u66F2\u7BA1\u8154\u5411\u8FDC\u7AEF\u62D6\u52A8\uFF0C\u907F\u514D\u504F\u5411\u4FA7\u58C1\u3002",i(.07,.91),5),ht(1,"cross","catheter",0,"\u9001\u5165\u9884\u6269\u7403\u56CA","\u5DE6\u4FA7\u6CBF\u5BFC\u4E1D\u5411\u75C5\u53D8\u4E2D\u5FC3\u63A8\u8FDB\u3002",i(.07,.5)),Ls(1,"expand","catheter","\u7403\u56CA\u9884\u6269",yn(.5),"\u7403\u56CA\u5145\u76C8",.57,0),ht(1,"empty","catheter",0,"\u56DE\u7F29\u5E76\u64A4\u56DE\u7403\u56CA","\u6CBF\u5BFC\u4E1D\u53CD\u5411\u62D6\u56DE\uFF0C\u4FDD\u6301\u53F3\u4FA7\u5BFC\u4E1D\u4F4D\u7F6E\u3002",i(.5,.07)),ht(2,"deliver","catheter",0,"\u652F\u67B6\u8DE8\u8FC7\u75C5\u53D8","\u6CBF\u5BFC\u4E1D\u9001\u5165\u6298\u53E0\u652F\u67B6\uFF0C\u5BF9\u9F50\u4E24\u7AEF\u6807\u8BB0\u3002",i(.07,.52)),Ls(2,"deploy","catheter","\u5C55\u5F00\u652F\u67B6\u7F51",yn(.52),"\u6269\u5F20\u5E45\u5EA6",.73,0),ht(2,"withdraw","catheter",0,"\u56DE\u64A4\u8F93\u9001\u7CFB\u7EDF","\u56DE\u64A4\u7403\u56CA\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u7F51\u67B6\u7559\u5728\u539F\u4F4D\u3002",i(.52,.07)),hi(3,"appose","\u68C0\u6D4B\u652F\u67B6\u8D34\u58C1",yn(.61),"\u6309\u4F4F\u6BD4\u5BF9\u652F\u67B6\u5916\u7F18\u4E0E\u7BA1\u58C1\u95F4\u9699\u3002",!0),ht(3,"unlink","catheter",1,"\u64A4\u56DE\u5BFC\u4E1D","\u53F3\u4FA7\u6CBF\u7BA1\u8154\u64A4\u56DE\uFF0C\u89C2\u5BDF\u652F\u67B6\u5F62\u72B6\u3002",i(.91,.07)),hi(3,"patent","\u590D\u6838\u8FDC\u7AEF\u704C\u6CE8",yn(.8),"\u6309\u4F4F\u89C2\u5BDF\u901A\u8FC7\u652F\u67B6\u540E\u7684\u6D41\u5411\u3002")]}let e=[-1,1],t=i=>i<0?"\u5DE6":"\u53F3";return[...e.flatMap(i=>[1,-1].map(s=>ht(0,"map"+i+"_"+s,"catheter",1,"\u6807\u6D4B"+t(i)+(s>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109\u53E3","\u6CBF\u5165\u53E3\u8FB9\u7F18\u626B\u8FC7\uFF0C\u8BC6\u522B\u5411\u5916\u4F20\u64AD\u7684\u6FC0\u52A8\u3002",ru(1.05*i,.65*s,0,1.6*ui,.4,.34,.67)))),...e.flatMap((i,s)=>[Ls(s+1,"contact"+i,"catheter",t(i)+"\u4FA7\u5BFC\u7BA1\u8D34\u9760",cr(i,0),"\u63A5\u89E6",s?.61:.7),...["\u4E0A\u7F18","\u540E\u4E0A\u6BB5","\u540E\u4E0B\u6BB5","\u4E0B\u7F18"].map((r,a)=>ht(s+1,Ja(i,a),"catheter",1,t(i)+"\u4FA7\u73AF\u7EBF \xB7 "+r,"\u6CBF\u5F27\u7EBF\u8FDE\u7EED\u79FB\u52A8\uFF0C\u5B8C\u6210\u540E\u8BE5\u6BB5\u4F20\u5BFC\u51CF\u5F31\u3002",Mi(o=>cr(i,(a+o)/4)),3.85))]),hi(3,"entrance","\u68C0\u67E5\u6B8B\u4F59\u4F20\u5BFC",[-1.06,.68,.6],"\u89C2\u5BDF\u73AF\u7EBF\u5185\u5916\u7684\u6FC0\u52A8\u6CE2\uFF0C\u68C0\u67E5\u662F\u5426\u5B58\u5728\u901A\u9053\u3002",!0),hi(3,"exit","\u590D\u6838\u53CC\u4FA7\u9694\u79BB",[1.04,-.65,.6],"\u590D\u67E5\u56DB\u4E2A\u5165\u53E3\uFF0C\u786E\u8BA4\u6A21\u62DF\u6CE2\u524D\u662F\u5426\u8D8A\u8FC7\u73AF\u7EBF\u3002")]}var{sin:fr,cos:Ka,PI:qd}=Math;function $a(n,e,t){let i=gl(e,t,n.progress("lift"),n.progress("pull")),s=n.progress("release"),r=n.depleted*fr(qd*e);i[0]+=.24*r*Ka(t)-.9*s*e,i[2]-=r*(.38*fr(t)+.036*fr(t*9+e*13));let a=[i[0]*Ka(.17*s)-i[1]*fr(.17*s)-.57*s,i[1]*Ka(.17*s)+i[0]*fr(.17*s)+.06*s,i[2]+.31*s];return a.uv=[e,t],a}function au(n,e){if(n.id||n.step.phase>3||n.incident||n.depleted>.85)return;let t=.23,i;for(let s=4;s<=17;s++)for(let r=0;r<=16;r++){let a=$a(n,s/20,r*qd/16),o=ct(e.slice(0,2),a.slice(0,2));o<t&&e[2]>a[2]-.89&&e[2]<a[2]+.32&&(t=o,i=a)}return i}var Cg={bile:["\u80C6\u56CA\u58C1\u7A7F\u7834","\u80C6\u6C41\u5916\u6EA2","\u5939\u95ED\u6A21\u62DF\u7834\u53E3","clip"],mural:["\u5BFC\u7BA1\u63A5\u89E6\u635F\u4F24","\u5C40\u90E8\u58C1\u9762\u9686\u8D77","\u89E3\u9664\u6A21\u62DF\u58C1\u9762\u8D1F\u8377","catheter"],bleed:["\u7EC4\u7EC7\u635F\u4F24","\u672F\u91CE\u79EF\u8840","\u538B\u5408\u6A21\u62DF\u7834\u53E3","grasp"],seam:["\u543B\u5408\u53E3\u6E17\u6F0F","\u5C40\u90E8\u79EF\u8840","\u8865\u5F3A\u6E17\u6F0F\u70B9","needle"],gap:["\u8865\u7247\u8FB9\u7F18\u6B8B\u4F59\u5206\u6D41","\u5206\u6D41\u4FE1\u53F7","\u8865\u5F3A\u8FB9\u7F18\u7EBF\u7ED3","needle"],valve:["\u74E3\u53F6\u5BF9\u5408\u4E0D\u5168","\u53CD\u6D41\u4FE1\u53F7","\u5FAE\u8C03\u8171\u7D22\u5F20\u529B","needle"],cuff:["\u74E3\u5468\u5BC6\u5C01\u4E0D\u5168","\u74E3\u5468\u5C04\u6D41","\u6821\u6B63\u7F1D\u5408\u73AF","needle"],mesh:["\u652F\u67B6\u5C40\u90E8\u8D34\u58C1\u4E0D\u826F","\u8D34\u58C1\u95F4\u9699","\u4FEE\u6B63\u5C40\u90E8\u5C55\u5F00","catheter"],wave:["\u80BA\u9759\u8109\u6B8B\u4F59\u4F20\u5BFC","\u8D8A\u754C\u6FC0\u52A8","\u8865\u9F50\u73AF\u7EBF\u7F3A\u53E3","catheter"]},Rg={coronary:["seam",[.31,-.51,1.38]],mitral:["valve",[.02,-.24,1.08]],septum:["gap",[1.27,.46,.83]],aortic:["cuff",sn(-.73,1.04)],pci:["mesh",yn(.61)],pvi:["wave",cr(-1,.36)]};function di(n,e="\u6A21\u62DF\u4E8B\u4EF6",t,i=!1){if(n.done||n.incident||!n.id&&n.step.phase>3)return{};let s=n.topic?.group==="\u4ECB\u5165"?"mural":"bleed",[r,a]=n.id?i?[s,n.target]:Rg[n.id]:["bile",$a(n,.48,1.27)],[o,l,c,f]=Cg[r],u=(t||a).slice(),d=(t||a).uv,h=n.challenge&&!n.playing,p={angle:.33,side:-1,line:26,cuff:-.73,axial:.61};if(h){let M=Math.floor(Math.random()*4);p.angle=[0,1.43,3.04,4.62][M],p.side=M%2?1:-1,p.line=M<2?26:50,p.cuff=[-.73,-2.22,.89,2.52][M],p.axial=[.41,.46,.56,.61][M];let y=p.angle;r==="gap"&&u.splice(0,3,.17+1.17*(.98*Ka(y)-.16*fr(y)),.03+1.17*(.79*fr(y)+.107*Ka(y)),.83),r==="wave"&&u.splice(0,3,...cr(p.side,p.line/72)),r==="cuff"&&u.splice(0,3,...sn(p.cuff,1.04)),r==="mesh"&&u.splice(0,3,...yn(p.axial)),r==="valve"&&(u[0]=M%2?.22:-.21)}u[2]+=r==="bile"?.035:r==="cuff"?.35:r==="mesh"?.38:.09;let x=["bile","bleed","seam"].includes(r),g=[u[0]+(u[0]>1.5?-.39:.39),u[1]+(u[1]<-1.1?.54:-.59),u[2]+.08],m=(M,y,b,S,T,_,w)=>({phase:n.step.phase,kind:M,title:y,hint:b,path:[S],tool:T,side:_,seconds:3,hold:w}),v=[m("locate","\u5B9A\u4F4D \xB7 "+o,"\u89C2\u5BDF\u53D8\u5316\uFF0C\u6309\u4F4F\u5F02\u5E38\u6E90\uFF0C\u786E\u8BA4\u9700\u8981\u5904\u7406\u7684\u4F4D\u7F6E\u3002",u,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,.65),m("seal",c,"\u6309\u4F4F\u8C03\u8282\uFF0C\u8FDB\u5165\u7EFF\u8272\u533A\u95F4\u65F6\u677E\u5F00\u3002\u8FC7\u91CF\u4F1A\u91CD\u65B0\u6269\u5927\u5F02\u5E38\u3002",u,f,f==="grasp"?0:1,2.55),...x?[m("drain","\u5438\u9664"+(r==="bile"?"\u5916\u6EA2\u80C6\u6C41":"\u672F\u91CE\u79EF\u8840"),"\u5DE6\u624B\u6309\u4F4F\u79EF\u6DB2\u533A\u57DF\uFF0C\u89C2\u5BDF\u6DB2\u9762\u9010\u6E10\u4E0B\u964D\u3002",g,"suction",0,1.65)]:[],m("verify","\u590D\u67E5 \xB7 "+l,"\u6301\u7EED\u89C2\u5BDF\u5F02\u5E38\u4F4D\u7F6E\uFF0C\u786E\u8BA4\u4FE1\u53F7\u6D88\u9000\u518D\u8FD4\u56DE\u539F\u4EFB\u52A1\u3002",u,n.topic?.group==="\u4ECB\u5165"?"catheter":"probe",1,1.22)];return Object.assign(v[1],{tune:"\u4FEE\u6B63\u5E45\u5EA6",center:.62}),n.incident={site:p,uv:d,key:r,name:o,label:l,p:u,pool:g,wet:x,tasks:v,stage:0,saved:n.fraction,level:x?.13:.93,source:1,age:0},n.held=!1,n.traction=!1,n.fraction=0,n.started=!0,n.risks++,n.events.push({title:e+" \xB7 "+o,time:n.elapsed,error:!0}),{advanced:!0,interrupted:!0}}function Yd(n,e){let t=n.incident;if(!t)return;t.age+=e;let i=n.step.kind;if(t.source=i==="locate"?1:i==="seal"?1-Y(n.fraction/n.step.center):0,!t.wet){t.level=t.source;return}let s=e*t.source*(t.key==="bile"?.17*(1-n.depleted):.16+.36*n.beat);if(t.key==="bile"&&(n.depleted=Y(n.depleted+s*.68),t.uv)){let r=$a(n,...t.uv);for(let a=0;a<3;a++)t.p[a]=r[a]+(a===2?.035:0)}i==="drain"?t.level=t.beforeDrain*(1-n.fraction):t.level=Y(t.level+s)}function Zd(n){let e=n.incident;return n.step.kind==="seal"&&(e.source=0,e.beforeDrain=e.level,e.wet||(e.level=0)),n.step.kind==="drain"&&(e.level=0),n.held=!1,n.fraction=0,++e.stage===e.tasks.length&&(n.repairs.push({key:e.key,p:e.p,uv:e.uv}),n.fraction=e.saved,n.incident=null),{advanced:!0}}function Jd(n){let e=n.step,t=n.fraction;if(n.held=!1,n.needsLeft)return n.fraction=0,n.fail("\u5DE6\u4FA7\u652F\u6491\u5DF2\u677E\u5F00\uFF0C\u8BF7\u6062\u590D\u652F\u6491\u518D\u8C03\u8282");if(Math.abs(t-e.center)<=.105){let i=1-Math.abs(t-e.center)/.105;return n.incident||(n.fit=Math.min(n.fit,i)),n.advance()}return n.fraction=0,t<e.center?n.fail(e.tune+"\u4E0D\u8DB3\uFF0C\u5C1A\u672A\u56FA\u5B9A\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282"):n.incident?(n.incident.source=1,n.incident.level=1,n.fail("\u4FEE\u6B63\u8FC7\u91CF\uFF0C\u5F02\u5E38\u518D\u6B21\u6269\u5927\uFF0C\u8BF7\u91CD\u65B0\u8C03\u8282",!0)):di(n,e.tune+"\u8FC7\u91CF",n.target,!0)}var Kd=["\u66B4\u9732\u80C6\u56CA","\u5206\u79BB\u80C6\u56CA\u4E09\u89D2","\u5939\u95ED\u4E0E\u79BB\u65AD","\u5206\u79BB\u809D\u5E8A","\u88C5\u5165\u53D6\u7269\u888B","\u6E05\u7406\u672F\u91CE","\u53D6\u51FA\u6807\u672C"],ja={grasp:"\u6293\u94B3",hook:"\u7535\u94A9",probe:"\u63A2\u9488",clip:"\u65BD\u5939\u94B3",scissors:"\u526A\u5200",bag:"\u53D6\u7269\u888B",suction:"\u5438\u5F15\u5668"},Y=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Fe=(n,e,t)=>n.map((i,s)=>i+(e[s]-i)*t),ct=(n,e)=>Math.hypot(...n.map((t,i)=>t-e[i]));function Et(n,e){let t=Y(e)*(n.length-1),i=Math.min(Math.floor(t),n.length-2);return Fe(n[i],n[i+1],t-i)}var Qa=[[1.58,1.36,-.32],[1.48,.6,.08],[1.36,-.11,.28],[1.23,-.91,.4],[1.31,-1.45,.38],[1.65,-2.56,.1]],Pg=[[-1.044,.114,.73],[-.68,-.2,.75],[-.26,-.52,.67],[.21,-.78,.59],[.7,-.91,.51],[1.23,-.91,.4]],Ig=[[-.89,.28,.65],[-.52,.28,.68],[-.08,.24,.66],[.38,.12,.54],[.76,-.04,.39],[.98,-.22,-.25]],Oi=[Pg,Ig],ur=[.29,.66,.81],hr=.48,eo=[[-.53,.42,.86],[-.33,.73,.75],[-.26,1.14,.64],[-.22,1.47,.59],[-.31,1.82,.58],[-.52,2.06,.5]],ou=[[-.35,.66,.46],[-.05,1.45,.39],[.61,-.14,.32]],$d=[[-.45,-.24,1.62],[1.49,-1.46,1.96]],ra=[];function Bi(n,e,t,i,s,r,a={}){ra.push({phase:n,tool:e,title:t,hint:i,path:s,seconds:r,side:e==="grasp"||e==="suction"?0:1,...a})}Bi(0,"grasp","\u5939\u4F4F\u80C6\u56CA\u5E95\u5E76\u5411\u4E0A\u63D0\u8D77","\u6309\u4F4F\u5149\u5708\u5904\uFF0C\u6CBF\u865A\u7EBF\u5411\u4E0A\u62D6\u52A8\u3002",[[-.48,.4,1.53],[-.62,1.13,1.56],[-.9,1.98,1.39]],2.4,{kind:"lift"});Bi(0,"grasp","\u5411\u5DE6\u7275\u5F15\u80C6\u56CA\u9888","\u5939\u4F4F\u4E0B\u65B9\u6807\u8BB0\uFF0C\u5411\u5DE6\u4E0B\u65B9\u7275\u62C9\u3002",[[-.37,.29,1.04],[-.78,.16,1.06],[-1.15,.14,1.04]],1.9,{kind:"pull"});Bi(1,"hook","\u6253\u5F00\u8986\u76D6\u5C42","\u6309\u4F4F\u7535\u94A9\uFF0C\u6CBF\u6807\u8BB0\u8FDE\u7EED\u626B\u8FC7\u8986\u76D6\u5C42\u3002",[[-.77,-.16,1.06],[-.29,-.17,1.05],[.17,-.28,.98],[.62,-.46,.82],[.92,-.6,.72]],3,{kind:"open"});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())Bi(1,"probe","\u8FA8\u8BA4"+e,"\u7528\u63A2\u9488\u70B9\u9009"+e+"\u3002\u9700\u8981\u63D0\u793A\u65F6\u53EF\u5F00\u542F\u6807\u6CE8\u3002",[Et(Oi[n],.5)],1.2,{kind:"identify",branch:n});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())for(let[t,i]of ur.entries())Bi(2,"clip","\u5939\u95ED"+e+" \xB7 "+(t+1)+"/3","\u5BF9\u51C6\u6807\u8BB0\u5408\u62E2\u65BD\u5939\u94B3\uFF0C\u6BCF\u6B21\u5939\u95ED\u540E\u677E\u5F00\u3002",[Et(Oi[n],i)],.79,{kind:"clip",branch:n,slot:t});for(let[n,e]of["\u80C6\u56CA\u7BA1","\u80C6\u56CA\u52A8\u8109"].entries())Bi(2,"scissors","\u79BB\u65AD"+e,"\u5728\u4E24\u4FA7\u91D1\u5C5E\u5939\u4E4B\u95F4\u5408\u62E2\u526A\u5200\u3002",[Et(Oi[n],hr)],1.1,{kind:"cut",branch:n});Bi(3,"hook","\u5206\u79BB\u809D\u5E8A","\u6309\u4F4F\u7535\u94A9\uFF0C\u987A\u7740\u9644\u7740\u9762\u7684\u6807\u8BB0\u5411\u4E0A\u79FB\u52A8\u3002",eo,3.6,{kind:"release"});Bi(4,"bag","\u5C55\u5F00\u53D6\u7269\u888B","\u4ECE\u4E0B\u65B9\u6258\u8D77\u6807\u672C\uFF0C\u5411\u4E0A\u62D6\u52A8\u4EE5\u6536\u62E2\u888B\u53E3\u3002",[[-1.31,-.83,1.14],[-1.34,.23,1.38],[-1.44,1.27,1.45],[-1.54,1.93,1.3]],2.2,{kind:"bag"});ou.forEach((n,e)=>Bi(5,"suction","\u6E05\u7406\u672F\u91CE \xB7 "+(e+1)+"/3","\u5C06\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\uFF0C\u6309\u4F4F\u76F4\u5230\u5149\u5708\u586B\u6EE1\u3002",[n],.94,{kind:"clean",hold:.35,slot:e}));Bi(6,"bag","\u53D6\u51FA\u6807\u672C","\u6309\u4F4F\u888B\u53E3\u7684\u7275\u5F15\u7EBF\uFF0C\u5411\u53F3\u4E0A\u65B9\u62D6\u51FA\u3002",[[-1.43,2.96,1.6],[-.5,2.73,1.8],[.55,2.88,1.95],[1.7,3.38,2.1]],2.6,{kind:"extract"});var Lg=n=>ra.findIndex(e=>e.phase===n);function bi(n,e){let t=1/0,i=0;for(let s=1;s<e.length;s++){let r=e[s-1],a=e[s],o=a.map((f,u)=>f-r[u]),l=Y(o.reduce((f,u,d)=>f+u*(n[d]-r[d]),0)/(o.reduce((f,u)=>f+u*u,0)||1)),c=ct(n,Fe(r,a,l));c<t&&(t=c,i=(s-1+l)/(e.length-1))}return{distance:t,t:i}}var Ds=class{constructor(){this.reset()}reset(e=0){this.index=Lg(e),this.fraction=0,this.held=!1,this.errors=0,this.risks=0,this.elapsed=0,this.travel=[0,0],this.shift=[0,0,0],this.traction=!1,this.start=e,this.events=[],this.repairs=[],this.depleted=0,this.incident=null,this.fit=1,this.challenge=!1,this.hints=0,this.practiceLeak=!1,this.demoSteps=0,this.started=!1}get done(){return this.index===ra.length}get step(){return this.interruption||ra[Math.min(this.index,ra.length-1)]}get searching(){return!!(this.challenge&&!this.playing&&this.incident?.stage===0&&!this.incident.revealed)}get interruption(){return this.incident?.tasks[this.incident.stage]}get canSupport(){return!this.incident&&this.index>1&&this.step.phase<=3&&!this.done}get supportPoint(){let e=this.progress("release");return[-1.15-.78*e,.14-.14*e,1.04+.55*e]}gripSupport(e){return this.traction=this.canSupport&&ct(e,this.supportPoint)<.45,this.traction}tension(e,t){this.canSupport||(this.traction=!1);let i=this.supportPoint,s=ct(e,i);s>1.05&&(this.traction=!1);let r=this.traction?Math.min(.72,.4/Math.max(.01,s)):0,a=1-Math.exp(-t*(r?23:12));for(let o=0;o<3;o++){let l=(e[o]-i[o])*r;this.shift[o]+=(l-this.shift[o])*a,Math.abs(this.shift[o])<1e-4&&(this.shift[o]=0)}}branch(e){let t=this.progress("lift"),i=this.progress("pull"),s=1.29-.51*t-.78*i;return Oi[e].map((r,a)=>{let o=(1-a/(Oi[e].length-1))**1.66;return[r[0]+(this.shift[0]+s)*o,r[1]+(this.shift[1]-.61*(1-t)-.24*(1-i))*o,r[2]+(this.shift[2]-.6*(1-t)-.16*(1-i))*o]})}get path(){let{path:e,kind:t}=this.step;return t!=="open"?e:e.map((i,s)=>{let r=(1-s/(e.length-1))**1.65;return i.map((a,o)=>a+this.shift[o]*r)})}get target(){let{branch:e,kind:t,slot:i}=this.step,s=this.path;return e!==void 0?Et(this.branch(e),t==="clip"?ur[i]:t==="cut"?hr:.5):s.length>1?Et(s,this.fraction):s[0]}progress(e,t,i){let s=ra.findIndex(r=>r.kind===e&&(t==null||r.branch===t)&&(i==null||r.slot===i));return this.index>s?1:this.index<s?0:this.incident?.saved??this.fraction}fail(e,t=!1){return this.errors++,t&&this.risks++,this.events.push({title:e,time:this.elapsed,error:!0}),{message:e,risk:t}}press(e,t,i,s=!1){if(this.done||this.held)return{};this.started=!0;let r=this.step;if(["hook","scissors"].includes(i)&&(i!==r.tool||ct(e,this.target)>.48)){let a=au(this,e);if(a)return di(this,"\u9510\u5668\u63A5\u89E6\u56CA\u58C1",a)}if(["clip","cut","identify","open"].includes(r.kind)&&bi(e.slice(0,2),Qa.map(a=>a.slice(0,2))).distance<.245&&e[2]<1.27)return this.fail("\u9760\u8FD1\u4E3B\u80C6\u7BA1\uFF0C\u5DF2\u963B\u6B62\u64CD\u4F5C",!0);if(t!==r.side||i!==r.tool)return this.fail("\u8BF7\u9009\u62E9"+(r.side?"\u53F3":"\u5DE6")+"\u4FA7"+ja[r.tool]);if(r.kind==="identify"){let a=bi(e,this.branch(r.branch)),o=bi(e,this.branch(1-r.branch));if(o.distance<a.distance&&o.distance<.29)return this.fail("\u8FD9\u662F"+(r.branch?"\u80C6\u56CA\u7BA1":"\u80C6\u56CA\u52A8\u8109")+"\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21");if(a.distance>(s?.34:.24))return this.fail("\u8BF7\u70B9\u9009\u4E00\u6761\u8FDE\u63A5\u80C6\u56CA\u7684\u7ED3\u6784")}else if(ct(e,this.target)>(s?.36:.265))return this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u6807\u8BB0\u5904");return r.path.length===1&&!r.hold?this.advance():(this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};let i=this.step;if(!this.incident&&i.tool==="hook"&&bi(e,this.path).distance>.42){let s=au(this,e);if(s)return di(this,"\u9510\u5668\u504F\u79BB\u8DEF\u5F84",s)}if(i.hold)ct(e,this.target)<.39&&(this.fraction=Y(this.fraction+t/i.hold));else{let s=this.path,r=bi(e,s);r.distance<.46&&(this.fraction=Math.max(this.fraction,r.t)),ct(e,s.at(-1))<.16&&(this.fraction=1)}return i.tune?this.fraction>=1?this.up():{}:this.fraction>=.995?this.advance():{}}up(e=!0){if(this.held&&this.step.tune){if(e)return Jd(this);this.fraction=0}return this.held=!1,{}}advance(e=!1){if(this.events.push({title:this.step.title,time:this.elapsed,demo:e}),e&&this.demoSteps++,this.incident)return Zd(this);let t=this.step.finding,i=this.practiceLeak&&this.step.kind==="pull";return this.index++,this.held=!1,this.fraction=0,i?di(this,"\u610F\u5916\u7A7F\u7834"):t&&(e||this.challenge||this.fit<.53)?di(this,"\u529F\u80FD\u590D\u67E5"):{advanced:!0}}};var{sin:zi,cos:us,PI:lu,abs:_l,exp:dr,hypot:Dg}=Math,xt=2*lu,rt=(n,e=0,t=0)=>({u:n,l:e,z:t}),Si=(n,e)=>n.map((t,i)=>t-e[i]),pr=(n,e,t=1)=>n.map((i,s)=>i+t*e[s]),Je=(n,e=0,t=0,i=0)=>[n[0]+e,n[1]+t,n[2]+i],wt=(n,e)=>Dg(n[0]-e[0],n[1]-e[1]);var Jt=60,Fg=()=>({x:[0,0,0],v:[0,0,0],f:[0,0,0],seal:0,stress:0,goalSeal:0,goalStress:0}),jd=[0,0,0],Fs=class{constructor(e){this.spec=e,this.loop=e.id==="coronary",this.zones=e.both?2:1,this.rows=Array.from({length:2*this.zones},()=>Array.from({length:Jt+1},Fg)),this.beat=0,this.late=0,this.open=0,this.pressure=0,this.setTies([])}norm(e){return this.loop?e-Math.floor(e):Y(e)}diff(e,t){let i=e-t;return this.loop?i-Math.round(i):i}index(e){return this.loop?(e+Jt)%Jt:Y(e,0,Jt)}row({l:e,z:t}){return this.rows[2*t+e]}at(e){return this.row(e)[this.index(Math.round(e.u*Jt))]}displacement(e){let t=this.norm(e.u)*Jt,i=Math.floor(t),s=this.row(e);return Fe(s[i].x,s[this.index(i+1)].x,t-i)}setTies(e,t=!1){let{count:i}=this.spec;this.zoneSeal=[];for(let s=0;s<this.zones;s++){let r=0;for(let a=0;a<=Jt;a++){let o=0,l=0;for(let c of e){if(c.a.z!==s)continue;let f=this.diff(a/Jt,c.u)*i/this.zones,u=dr(-2.9*f*f);o+=u*c.quality,l+=u*c.load}for(let c=0;c<2;c++){let f=this.rows[s*2+c][a];f.goalSeal=Y(o),f.goalStress=l,t&&(f.seal=f.goalSeal,f.stress=f.goalStress)}a<Jt&&(r+=Y(o))}this.zoneSeal.push(r/Jt)}this.seal=this.zoneSeal.reduce((s,r)=>s+r,0)/this.zones}weakest(){let e=1/0,t;for(let i=0;i<this.zones;i++)for(let s=0;s<Jt;s++){let r=this.rows[2*i][s],a=r.seal-.012*zi(lu*s/Jt);a<e&&(e=a,t=rt(s/Jt,0,i))}return t}load(e,t,i=3.7){let s=this.row(e),r=Math.round(e.u*Jt);for(let a=-12;a<=12;a++){if(!this.loop&&(a+r<0||a+r>Jt))continue;let o=s[this.index(a+r)],l=dr(-((this.diff((a+r)/Jt,e.u)*Jt/i)**2));for(let c=0;c<3;c++)o.f[c]+=l*t[c]}}integrate(e){let t=Math.max(1,Math.ceil(e*150)),i=e/t,s=this.spec.frail,r=1-dr(-e*12);for(let a of this.rows){for(let o of a)o.seal+=(o.goalSeal-o.seal)*r,o.stress+=(o.goalStress-o.stress)*r;for(let o=0;o<t;o++){for(let l=0;l<(this.loop?Jt:Jt+1);l++){let c=a[l],f=a[this.index(l-1)].x,u=a[this.index(l+1)].x;for(let d=0;d<3;d++){let h=(1+.45*c.stress)*c.x[d],p=4*(f[d]+u[d]-2*c.x[d]);c.v[d]+=i*(395*(Y(c.f[d]*s,-.45,.45)+p-h)-31*c.v[d])}}for(let l of a)for(let c=0;c<3;c++)l.x[c]=Y(l.x[c]+l.v[c]*i,-.4,.4)}for(let o of a)o.f.fill(0);this.loop&&(a[Jt].x=a[0].x)}}vascular(e,t=0){let{width:i,length:s,motion:r,slope:a=0,diamond:o,vein:l}=this.spec,c=this.spec.angle+(this.workingAngle||0),f=e.u*xt,u=e.l?1:-1,d=zi(f),h=us(f),{seal:p,stress:x}=this.at(e),g=dr(-3*t),m=this.pressure*(1-p),v=.019+.159*(1-p)+.065*m+.022*(l?1:0)*zi(6*f),M=(o?1/(_l(h)+_l(d)+.04):1)+.019*zi(3*f)+.009*us(9*f),y=(M*i+u*(v+t))*h,b=(M*s+u*(v+t))*d,S=r*(this.mobility??1)*(this.beat*.68+this.late*.32),T=.75+.087*zi(f-.25)+a*b+S*(.13+.037*y)+.041*us(4*f)*g+.048*g*x*us(26*f)-.061*x*g-.076*u*g*(1-.79*p);return[y*us(c)-b*zi(c)+.066*S+(this.skew||0)*.2*g*(e.l?0:1),y*zi(c)+b*us(c)+.096*S,T]}side(e){return this.spec.both?e?1:-1:this.spec.anterior?1:-1}center(e){return this.spec.both?e?-.47:.46:this.spec.center}leaf(e,t,i,s=0){let{span:r,shape:a}=this.spec,o=Math.sqrt(Math.max(1e-4,1-(e/1.89)**2)),l=i===-1,c=i*o*(l?1.38:1.24)-.032,f=0,u=0,d=jd,h=this.spec.both&&i===1?1:0,p=(e-this.center(h))/(2*r)+.5,x=dr(-((Math.max(0,_l(p-.5)-.47)*7)**2));if(a==="chord"?this.side(h)===i:a==="band"?l:!0){let w=a==="chord"?t>.875?0:1:a==="band"?t>.07?0:1:l?0:1,R=rt(Y(p),w,h),A=this.at(R);f=x*(1-A.seal),u=A.stress*x;let F=x*(a==="band"?(1-t)**3:t*t),D=this.displacement(R);if(a==="chord"||a==="band"){let C=this.displacement(rt(R.u,1-w,h)),I=a==="band"?Y(t/.14):Y((t-.74)/.21);d=Fe(w?D:C,w?C:D,I).map(U=>U*F)}else d=D.map(C=>C*F)}a==="cleft"&&(f=0,d=jd,u=0);let m=a==="band"?this.seal:this.band?.seal||0;if(l&&this.band){let w=this.band,R=Y(e/(2*w.spec.span)+.5),A=w.displacement(rt(R,t>.08?0:1));d=pr(d,A,(1-t)**3)}let v=this.open,M=l?.073*us(5.1*e+.29):0,y=-.16+.094*zi(2.8*e)+.041*zi(8*e)+M*v+i*o*(.12+.29*v+.13*f*(1-v)+.112*this.pressure*f-.106*(1-v)*this.pressure),b=a==="edge"?x-f:0,S=(c+(l?.136*m:0))*(1-t)+(y-i*b*(.108+.29*v))*t,T=(a==="chord"?.33:.12)*f,_=.54-(this.lengthBias||0)*.31*t*t*u+.14*o+.124*zi(lu*t)+.042*us(4*e+3*t)+t*o*(.12-.58*v)+t*t*(T*(1-.49*v)-.107*u)+.047*u*us(e*34)*t;if(l&&a==="cleft"&&s){let w=Y((t-.29)/.71),R=rt(Y((t-.35)/.65),s<0?0:1),A=this.at(R),F=dr(-6*_l(e-this.spec.center)),D=w*(.052+.175*(1-A.seal)+this.pressure*.075*(1-A.seal)),C=this.displacement(R);d=[(s*D+C[0]*w)*F,C[1]*F*w,C[2]*F*w]}return[e+d[0],S+d[1],_+d[2]]}point(e,t=0){if(this.loop)return pr(this.vascular(e,t),this.displacement(e),dr(-4*t));let{shape:i,span:s,center:r}=this.spec,{u:a,l:o,z:l}=e,c=this.center(l)+(2*a-1)*s;if(i==="cleft")return this.leaf(r,.35+.65*a,-1,o?1:-1);if(i==="band"){let f=(this.leaflet||this).leaf(c,o?.018:.195,-1);return o&&(f[2]+=.12+.126*(1-this.at(e).seal)),f}return i==="edge"?this.leaf(c,.988,o?1:-1):this.leaf(c,o?.725:.975,this.side(l))}hit(e,t=()=>!0){let i=1/0,s;for(let r=0;r<this.zones;r++)for(let a=0;a<2;a++)if(t(a,r))for(let o=0;o<=Jt;o++){let l=rt(o/Jt,a,r),c=wt(e,this.point(l));c<i&&(i=c,s=l)}return{a:s,d:i}}contact(e,t){return ct(this.point(e),t)}};var{sin:cu,cos:Ug,exp:Ng,PI:kg}=Math,vl=class extends Fs{constructor(){super({id:"mitral",shape:"incision",count:4,frail:1.02})}point(e,t=0){let{u:i,l:s}=e,r=s?1:-1,a=this.at(e),o=Ng(-3*t),l=cu(i*kg),c=.017+(.115+.229*l)*(1-a.seal)*Math.min(1,17*i,17*(1-i)),f=(i-.5)*2.89,u=.19*f+.052*cu(6*i)+r*(c+t),d=.88+.089*l+.048*cu(16*i)-.08*a.stress*o+.028*o*Ug(i*49)+.049*this.beat;return pr([f,u,d],this.displacement(e),o)}};var{sin:Qd,cos:ep,exp:fu}=Math,pt=n=>(n=Y(n),n*n*(3-2*n));function hs(n){return n-=Math.floor(n),pt(n/.18)*(1-pt((n-.26)/.245))+.052*pt((n-.77)/.13)*(1-pt((n-.9)/.1))}function yl(n,e,t,i,s=e){let[r,a,o]=n,l=r-t[0],c=a-t[1],f=Y(.48-a*.24),u=Y((2.68-a)*.61),d=i*fu(-1.62*(l*l+c*c)),h=u*(1-.959*d),p=h*(s+(e-s)*f),x=(.205*f-.084)*h*s,g=r-.14+.34*a,m=o+.14,v=1-.089*p,M=i*fu(-47*(Math.abs(l)-.46)**2-6*c*c);return[r+v*(g*ep(x)+m*Qd(x))-g+p*.047,a+p*(.115-.079*a-.025*g)+.034*h*(s-e),o+v*(m*ep(x)-g*Qd(x))-m+p*(.228-.038*a)-.074*M]}var tp=`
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
}`,np=`
  vec3 n=normalize(norm)*mat3(viewMatrix);
  vec3 a=normalize(cross(n,abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0)));
  vec3 b=cross(n,a), warped=contract(pos);
  norm=mat3(viewMatrix)*normalize(cross(contract(pos+a*.007)-warped,contract(pos+b*.007)-warped));
  pos=warped;
`;function ip(n){if(n.stopped)return 0;let e=(t,i)=>fu(-(((n.cycle-t)/i)**2));return n.id==="coronary"||n.id==="pci"?(.15+.71*e(.535,.154)+.22*(1-n.beat))*(n.id==="pci"?n.lumen:.4+.6*n.graft):n.id==="aortic"?(.41+.59*n.progress("fasten"))*n.beat-.54*n.residual("cuff")*(1-n.beat):n.id==="pvi"?.15+.8*e(.59,.2):n.id==="mitral"?n.opening*(.08+.94*e(.54,.116)+.41*e(.888,.068))-.65*(1-n.correction)*n.beat*(1-n.opening):(.29+.36*e(.36,.2)+.19*e(.81,.12))*(1-pt(n.progress("unroll"))+.38*n.residual("gap"))}var{atan2:sp,hypot:Og,cos:Bg,sin:uu,abs:mr,exp:to}=Math,zg=["\u81EA\u7531\u9009\u70B9","\u5F27\u9488\u7A7F\u884C","\u5F15\u7EBF\u51FA\u9488","\u53CC\u624B\u7ED5\u7EBF","\u7275\u62C9\u6536\u7ED3","\u8D1F\u8377\u590D\u67E5"],Vg=["\u9009\u62E9\u843D\u9488\u4F4D\u7F6E","\u5E26\u52A8\u5F27\u9488\u8DE8\u8FC7\u8FB9\u7F18","\u62BD\u51FA\u957F\u7EBF","\u7ED5\u8FC7\u5DE6\u94B3","\u4E24\u7AEF\u62C9\u5F00\u540E\u677E\u624B","\u67E5\u770B\u8584\u5F31\u533A"];var aa=class extends Ds{constructor(e){super(),this.free=!0,this.spec=e,this.id=e.id,this.topic={name:e.name,phases:zg,rest:[[-1.49,-.24,1.18],[1.52,-.24,1.14]],left:"grasp",right:"needle"},this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(){if(super.reset(),!!this.spec&&(this.m=new Fs(this.spec),this.stage=0,this.cycle=.43,this.beat=0,this.force=0,this.hand=[null,null],this.travel=[0,0],this.punctures=[],this.ties=[],this.working=null,this.pool=0,this.collect=[.42,-1.13,.87],this.clock=0,this.spill=0,this.drain=0,this.test=0,this.cut=0,this.alert="",this.final=!1,this.demoIndex=0,this.automation=null,this.riskClock=0,this.held=!1,this.traction=!1,this.lastTool="needle",this.focus=null,this.guide=!0,this.tracers=!1,this.spec.revision)){for(let e of[.07,.213,.355,.64,.783])this.ties.push(this.tie(rt(e),rt(e,1),.66,!0));this.m.setTies(this.ties,!0),this.wound(rt(.49,1),.93),this.wound(rt(.927,0),.64)}}get done(){return!!this.final}get canSupport(){return!1}get paired(){return!this.assisted&&this.stage>=3&&this.stage<5}get step(){return{kind:"free",phase:this.stage,side:1,tool:"needle",path:[this.target],title:Vg[this.stage],hint:this.spec.note}}get target(){return[0,0,this.stage===3||this.stage===4?1.16:.86]}get stopped(){return this.id==="mitral"&&this.stage!==5}get leftTail(){let e=this.m.point(this.working.a);return Je(e,-.245,-.046,.25)}get pivot(){return this.hand[0]?.kind==="tail"?this.hand[0].p:this.leftTail}get residual(){return Y(1-this.m.seal)}get manual(){return this.ties.filter(e=>!e.pre&&!e.demo)}get poolPoint(){return this.collect.slice()}get strandEnd(){return this.working?.end}get report(){let e=this.ties.filter(i=>!i.pre),t=e.length?e.reduce((i,s)=>i+s.quality,0)/e.length:0;return{count:e.length,quality:t,damage:this.risks,residual:this.residual,flow:this.spill}}stepTime(e){this.clock+=e,this.stopped||(this.cycle=(this.cycle+e*this.bpm*this.speed/60)%1);let t=this.m;t.late=this.stopped?0:hs(this.cycle-.065),this.beat=t.beat=this.stopped?0:hs(this.cycle),t.open+=((this.stopped?.19:1-pt(t.beat*1.5))-t.open)*(1-to(-e*20)),t.pressure+=((this.stage===5?1:0)-t.pressure)*(1-to(-e*5)),this.stage===5&&(this.test+=e)}event(e,t=!1){this.events.push({title:e,error:t,demo:this.playing,time:this.elapsed}),t&&this.errors++}warn(e){return this.alert=e,this.event(e,!0),e}wound(e,t){if(this.punctures.length===0&&this.pool<.012){let s=this.m.point(e);this.collect=[Y(s[0]+.18,-.98,.98),Y(s[1]-.68,-1.48,-.67),Y(s[2]+.014,.78,1.02)]}let i=this.punctures.find(s=>s.a.z===e.z&&s.a.l===e.l&&mr(this.m.diff(s.a.u,e.u))<.05);i?(i.size=Y(i.size+t),i.age=0,i.control=0):this.punctures.push({a:e,size:Y(t),age:0,rate:0,control:0})}tear(e,t){return this.wound(e,.75*this.spec.frail),this.risks++,this.pool=Y(this.pool+.056),this.riskClock=this.clock+.78,this.warn(t+" \xB7 \u7EC4\u7EC7\u6E17\u8840\uFF0C\u53EF\u538B\u8FEB\u6216\u5438\u5F15")}tie(e,t,i,s=!1){let r=mr(this.m.diff(e.u,t.u))*this.m.spec.count/this.m.zones,a=Y(1-1.65*mr(i-.65)-.68*Math.max(0,r-.12));return{a:e,b:t,u:this.m.norm(e.u+this.m.diff(t.u,e.u)/2),load:i,quality:a,pre:s,demo:!!this.playing}}down(e,t,i,s=0,r=0){if(this.done||this.hand[e])return;this.started=!0,this.alert="",this.stage===5&&this.examine(!1);let a={p:t.slice(),start:t.slice(),roll:s,initialRoll:s,depth:r};if(i==="suction"){a.kind="drain",this.hand[e]=a;return}if(!e){if(this.working&&this.stage>=3&&wt(t,this.leftTail)<.48)a.kind="tail";else{let o=this.m.hit(t);if(o.d>.32)return this.warn("\u5DE6\u94B3\u672A\u5939\u5230\u7EC4\u7EC7\uFF0C\u53EF\u6CBF\u8FB9\u7F18\u91CD\u65B0\u5939\u6301");a.kind="support",a.a=o.a,this.traction=!0}this.hand[0]=a;return}if(i!=="needle")return this.warn("\u53F3\u624B\u6362\u56DE\u6301\u9488\u94B3\u540E\u53EF\u7EE7\u7EED\u7F1D\u5408");if(this.stage===0){let{a:o,d:l}=this.m.hit(t);if(l>.24)return this.warn("\u9488\u5C16\u672A\u63A5\u89E6\u53EF\u7F1D\u7EC4\u7EC7\uFF0C\u6CBF\u4EFB\u4E00\u7EC4\u7EC7\u8FB9\u7F18\u843D\u9488");if(r<-.33)return this.tear(o,"\u8FDB\u9488\u8FC7\u6DF1");this.working={a:o,b:null,end:t.slice(),angle:0,take:0,span:0,pass:0,depth:r,twist:s},this.wound(o,.117),this.ties.some(c=>c.a.z===o.z&&mr(this.m.diff(c.u,o.u))<.04)&&this.tear(o,"\u91CD\u590D\u7A7F\u523A"),this.stage=1}else if(this.stage===1){if(wt(t,this.strandEnd)>.51)return this.warn("\u8BF7\u5728\u4E0A\u4E00\u6B21\u8FDB\u9488\u5904\u91CD\u65B0\u5939\u9488\uFF0C\u6216\u7528\u9000\u9488\u64A4\u56DE")}else if(this.stage>=2){if(this.paired&&this.hand[0]?.kind!=="tail")return this.warn("\u5148\u7528\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53EF\u6309 F \u5C06\u4E24\u94B3\u79FB\u81F3\u5404\u81EA\u7EBF\u7AEF");if(wt(t,this.strandEnd)>.58)return this.warn("\u6301\u9488\u94B3\u672A\u5939\u4F4F\u7EBF\uFF0C\u79FB\u5230\u7EBF\u7AEF\u6216\u6309 F \u91CD\u65B0\u5939\u53D6")}a.kind="needle",this.hand[1]=a,this.held=!0,this.working.lastAngle=null,this.motion(e,t,s,r)}motion(e,t,i=0,s=0){let r=this.hand[e];if(!r)return;r.p=t.slice(),r.roll=i,r.depth=s;let a=this.working,o=this.m;if(!(!a||r.kind!=="needle"))if(this.stage===1){let l=a.a,c=o.point(l),f=o.point({...l,l:1-l.l}),u=Si(f,c),d=Math.max(.089,wt(c,f)),h=((t[0]-c[0])*u[0]+(t[1]-c[1])*u[1])/d,p=o.hit(t,(g,m)=>g!==l.l&&m===l.z),x=mr(o.diff(p.a.u,l.u))*this.spec.count/o.zones;a.depth=s,a.twist=i,a.pass=Y(h/d),h>d*.46&&p.d<.172&&x<.94?(a.b=p.a,a.pass=Math.max(.63,a.pass)):(h<d*.28||x>1.1)&&(a.b=null),a.end=t.slice()}else if(this.stage===2){let l=wt(o.point(a.b),t)+.46*Math.max(0,s);a.take=Y(l/.77),a.end=t.slice()}else if(this.stage===3){if(this.paired&&this.hand[0]?.kind!=="tail"){a.lastAngle=null;return}let l=this.pivot,c=wt(t,l),f=sp(t[1]-l[1],t[0]-l[0]);if(c<.127||c>1.45){a.lastAngle=null;return}if(a.lastAngle!==null){let u=f-a.lastAngle,d=sp(uu(u),Bg(u));mr(d)<1.18&&(a.angle+=d)}a.lastAngle=f,a.end=t.slice(),mr(a.angle)>xt-.34&&(a.angle=Math.sign(a.angle)*xt,this.stage=4,a.span=wt(t,l),a.origin=l.slice(),this.event("\u5B8C\u6210\u7ED5\u7EBF \xB7 "+(a.angle>0?"\u9006\u65F6\u9488":"\u987A\u65F6\u9488")))}else this.stage===4&&(a.end=t.slice())}release(e,t=!0){let i=this.hand[e],s=this.working;if(i){if(this.stage===4&&t&&this.hand[1]?.kind==="needle"&&(this.assisted||this.hand[0]?.kind==="tail")&&(i.kind==="needle"||i.kind==="tail")){if(this.force>=.33&&this.force<=1.02){let r=this.tie(s.a,s.b,this.force);this.ties.push(r),this.m.setTies(this.ties),this.event("\u7EBF\u7ED3 "+this.ties.length+" \xB7 \u5F20\u529B "+Math.round(r.load*100)+"% \xB7 "+(r.quality>.68?"\u8D34\u5408":"\u5C40\u90E8\u504F\u677E\u6216\u504F\u7D27")),this.playing&&this.demoSteps++,this.clearStitch();return}if(this.force>1.02){this.tear(s.b,"\u5BF9\u62C9\u8FC7\u5EA6"),this.clearStitch();return}e===1&&this.warn("\u7EBF\u5708\u672A\u6536\u7D27\uFF0C\u91CD\u65B0\u5939\u4F4F\u4E24\u7AEF\u7EE7\u7EED\u5BF9\u62C9")}if(this.hand[e]=null,!e){this.traction=!1;return}if(this.held=!1,!(i.kind!=="needle"||!s)&&t){if(this.stage===1){if(s.depth<-.32){this.tear(s.a,"\u9488\u5C16\u538B\u5165\u8FC7\u6DF1"),this.clearStitch();return}if(!s.b||s.pass<.5){this.warn("\u672A\u7A7F\u8FC7\u53E6\u4E00\u4FA7\uFF0C\u9488\u5DF2\u9000\u51FA\u3002\u6CBF\u4EFB\u610F\u4F4D\u7F6E\u91CD\u65B0\u843D\u9488"),this.clearStitch();return}this.wound(s.b,.093),this.stage=2,s.end=Je(this.m.point(s.b),0,0,.12),this.event("\u9009\u70B9\u7A7F\u884C \xB7 "+Math.round(s.a.u*100)+"% \u2192 "+Math.round(s.b.u*100)+"%")}else if(this.stage===2){if(s.take<.85){this.warn("\u7EBF\u4ECD\u6709\u4F59\u91CF\uFF0C\u7EE7\u7EED\u628A\u53F3\u94B3\u5411\u5916\u62C9\u5F00");return}this.stage=3,s.take=1,this.event("\u62BD\u51FA\u9488\u7EBF"),this.hand[0]=null,this.traction=!1}}}}clearStitch(){this.stage=0,this.working=null,this.hand=[null,null],this.held=!1,this.traction=!1,this.force=0}undo(){if(this.stage===5&&this.examine(!1),this.working){this.event("\u9000\u51FA\u5F53\u524D\u9488"),this.clearStitch();return}let e=this.ties.at(-1);if(!e||e.pre)return"\u6682\u65E0\u53EF\u62C6\u9664\u7684\u81EA\u9009\u9488\u811A";this.wound(e.a,.23),this.wound(e.b,.18),this.ties.pop(),this.m.setTies(this.ties),this.event("\u62C6\u9664\u4E0A\u4E00\u9488\uFF0C\u4FDD\u7559\u9488\u5B54")}examine(e=!0){if(this.working)return"\u8BF7\u5148\u5B8C\u6210\u6216\u64A4\u51FA\u5F53\u524D\u9488";this.hand=[null,null],this.traction=!1,this.stage=e?5:0,this.test=0,e&&this.event("\u8D1F\u8377\u590D\u67E5 \xB7 \u6B8B\u4F59\u4FE1\u53F7 "+Math.round(100*this.residual)+"%")}simulate(e){let t=this.m,i=this.working,s=this.hand[this.support??0],r=this.hand[this.driver??1];if(s?.kind==="support"){let o=Si(s.p,s.start);if(o[2]+=.065*uu(s.roll-s.initialRoll)-.042,Og(...o)>.87/Math.sqrt(this.spec.frail))this.tear(s.a,"\u7275\u62C9\u8FC7\u5EA6"),this.hand[this.support??0]=null,this.traction=!1;else{let l=Y(-s.depth*1.8+.17);o[2]-=.11*l,t.load(s.a,o.map(c=>c*.8),4.3),t.load({...s.a,l:1-s.a.l},o.map(c=>c*.26),3.5)}}let a=0;if(i&&r?.kind==="needle"){let o=t.point(i.a);if(this.stage===1)t.load(i.a,[0,0,-.153*uu(Math.PI*i.pass)-.057+.078*i.depth],3.6),i.b&&t.load(i.b,[0,0,.14*i.pass],2.7);else{let l=t.point(i.b),c=Si(i.end,l);if(this.stage===2)a=.59*i.take,wt(l,i.end)>1.65&&this.clock>this.riskClock&&(this.tear(i.b,"\u957F\u7EBF\u7275\u62C9\u8FC7\u5EA6"),this.clearStitch(),a=0);else if(this.stage===4&&(this.assisted||s?.kind==="tail")){let u=ct(i.end,this.pivot),d=wt(this.pivot,i.origin);a=Y((u-.48)/1.03,0,1.4),this.assisted||(a=Math.min(a,.23+d*2.1)),this.force>1.105&&(this.tear(i.b,"\u7EBF\u7ED3\u52D2\u5165\u7EC4\u7EC7"),this.clearStitch(),a=0)}let f=Si(l,o);t.load(i.a,pr(f.map(u=>u*.29*a),[0,0,.072*a]),3.4),t.load(i.b,pr(f.map(u=>-u*.32*a),[c[0]*.09*a,c[1]*.09*a,.13*a]),3.1)}}this.force+=(a-this.force)*(1-to(-e*14)),t.integrate(e),this.fluids(e)}fluids(e){let t=this.m;this.drain=0;let i=this.hand.filter(f=>f?.kind==="drain");i.some(f=>wt(f.p,this.poolPoint)<.74)&&(this.drain=1);let s=0,r=0,a=0,o=0,l=this.hand[0],c=this.id==="coronary"?.54+.46*this.beat:.41+.29*this.beat;for(let f of this.punctures){f.age+=e;let u=t.point(f.a),d=t.at(f.a).seal,h=l?.kind==="support"&&wt(u,l.p)<.29;h&&(f.control=Y(f.control+e*(.23+Y(-l.depth))));let p=f.size<.32?to(-.37*f.age):1;f.rate=f.size*c*p*(1-.97*d)*(1-.93*f.control)*(h?.07:1),s+=f.rate,r+=u[0]*f.rate,a+=u[1]*f.rate,o+=u[2]*f.rate,i.some(x=>wt(x.p,u)<.36)&&(this.drain=1)}if(this.punctures=this.punctures.filter(f=>f.size>.31||f.age<18),this.spill=s,s>.001){let f=[Y(r/s+.18,-.98,.98),Y(a/s-.68,-1.48,-.67),Y(o/s+.037,.8,.98)];this.collect=Fe(this.collect,f,1-to(-e*Y(s*2,.12,1.14)))}this.pool=Y(this.pool+e*(s*.176-this.drain*.73-.017*this.pool))}};var oa=(n,e,t,i,s,r,a,o,l,c={})=>({key:n,id:"coronary",name:e,note:t,angle:i,width:s,length:r,motion:a,frail:o,count:l,shape:"mouth",...c}),la=(n,e,t,i,s,r,a,o,l={})=>({key:n,id:"mitral",name:e,note:t,shape:i,center:s,span:r,frail:a,count:o,...l}),gr=[oa("lad","\u4E73\u5185\u52A8\u8109 \u2192 \u524D\u964D\u652F","\u5C40\u90E8\u7A33\u5B9A\u4E0B\u7684\u7AEF\u4FA7\u543B\u5408\u3002\u89C2\u5BDF\u7EBF\u5708\u5982\u4F55\u5E26\u52A8\u4E24\u5708\u8840\u7BA1\u58C1\u3002",-.35,.61,1.08,.42,.76,6),oa("diagonal","\u5BF9\u89D2\u652F \xB7 \u7EC6\u5C0F\u9776\u7BA1","\u5206\u652F\u9760\u8FD1\u5F00\u53E3\uFF0C\u7BA1\u5F84\u8F83\u5C0F\u3002\u504F\u659C\u7684\u9488\u811A\u5BB9\u6613\u5E26\u8D77\u8584\u58C1\u3002",.71,.43,.91,.63,1.23,6,{branch:!0}),oa("om","\u9759\u8109\u6865 \u2192 \u949D\u7F18\u652F","\u8F83\u5BBD\u7684\u9759\u8109\u6865\u4E0E\u4FA7\u58C1\u9776\u7BA1\u53E3\u5F84\u4E0D\u5339\u914D\uFF0C\u5C40\u90E8\u5BB9\u6613\u8D77\u8936\u3002",-1.06,.76,1.17,.54,.88,8,{vein:!0,branch:!0}),oa("pda","\u6861\u52A8\u8109 \u2192 \u540E\u964D\u652F","\u6DF1\u90E8\u659C\u89C6\uFF0C\u8FDC\u4FA7\u7EC4\u7EC7\u968F\u5FC3\u640F\u8D77\u4F0F\uFF0C\u652F\u6491\u5BF9\u843D\u70B9\u5F71\u54CD\u66F4\u5927\u3002",.26,.53,1.21,.93,1,7,{slope:.21}),oa("sequential","\u5E8F\u8D2F\u6865 \xB7 \u4FA7\u4FA7\u543B\u5408","\u83F1\u5F62\u5F00\u53E3\uFF0C\u4E24\u4FA7\u5F2F\u6298\u5904\u7684\u9488\u8DDD\u4F1A\u6539\u53D8\u5269\u4F59\u7F1D\u9699\u3002",1.28,.71,1.09,.56,1.1,8,{diamond:!0}),oa("revision","\u543B\u5408\u53E3 \xB7 \u5C40\u90E8\u8865\u7F1D","\u4FDD\u7559\u65E2\u6709\u7F1D\u7EBF\u3002\u5BFB\u627E\u6301\u7EED\u6E17\u8840\u7684\u8584\u5F31\u533A\uFF0C\u53EF\u6309\u538B\u3001\u5438\u5F15\u548C\u8865\u7F1D\u3002",-.58,.62,1.06,.7,1.32,7,{revision:!0}),la("p2","\u540E\u53F6 P2 \xB7 \u4EBA\u5DE5\u8171\u7D22","\u540E\u53F6\u4E2D\u592E\u5C40\u7076\u8131\u5782\uFF0C\u7EC3\u4E60\u5728\u540C\u4E00\u74E3\u53F6\u81EA\u7531\u9009\u62E9\u4E24\u4E2A\u7A7F\u523A\u70B9\u3002","chord",0,.48,.88,2),la("a2","\u524D\u53F6 A2 \xB7 \u4EBA\u5DE5\u8171\u7D22","\u524D\u53F6\u6E38\u79BB\u7F18\u9686\u8D77\uFF0C\u89C2\u5BDF\u7275\u5F15\u65B9\u5411\u4E0E\u4FEE\u590D\u540E\u5BF9\u5408\u9AD8\u5EA6\u3002","chord",-.12,.62,1.06,3,{anterior:!0}),la("bileaflet","\u53CC\u74E3\u53F6 \xB7 \u591A\u6BB5\u8131\u5782","\u524D\u540E\u53F6\u5404\u6709\u4E00\u5904\u5F02\u5E38\u3002\u4E24\u4FA7\u4FEE\u590D\u987A\u5E8F\u53EF\u81EA\u9009\uFF0C\u8D1F\u8377\u5206\u5F00\u8BA1\u7B97\u3002","chord",.49,.45,1.17,4,{both:!0}),la("cleft","\u540E\u53F6 P2\u2013P3 \xB7 \u88C2\u9699","\u5C40\u90E8\u7EB5\u5411\u88C2\u9699\u3002\u7275\u5F15\u88C2\u53E3\u4E24\u8FB9\uFF0C\u89C2\u5BDF\u7F1D\u5408\u540E\u7684\u5269\u4F59\u5F00\u53E3\u3002","cleft",.42,.53,1.26,3),la("band","\u540E\u74E3\u73AF \xB7 \u6210\u5F62\u5E26","\u6CBF\u540E\u74E3\u73AF\u5F27\u5EA6\u56FA\u5B9A\u9884\u7F6E\u6210\u5F62\u5E26\u3002\u5C40\u90E8\u53D7\u529B\u4E0D\u5747\u4F1A\u4F7F\u5E26\u7F18\u7FD8\u8D77\u3002","band",0,1.42,.94,6),la("edge","\u4E2D\u592E\u5BF9\u5408 \xB7 \u7F18\u5BF9\u7F18","\u4E2D\u592E\u5BF9\u5408\u4E0D\u8DB3\uFF0C\u8FDE\u63A5\u76F8\u5BF9\u74E3\u7F18\u3002\u590D\u67E5\u53CC\u5B54\u5F00\u5408\u4E0E\u6B8B\u4F59\u95F4\u9699\u3002","edge",0,.4,1.04,2)],Vi=Object.fromEntries(gr.map(n=>[n.key,n]));function rp(n,e){let t=n.get("case");return Object.hasOwn(Vi,t)?Vi[t]:n.has("phase")||n.get("guided")==="1"||n.has("challenge")?null:e==="coronary"?Vi.lad:e==="mitral"?Vi.p2:null}var ds={expose:"\u7275\u5F00\u672F\u91CE",locate:"\u9009\u62E9\u642D\u6865\u9776\u533A",access:"\u663E\u9732\u623F\u5185\u672F\u91CE",closure:"\u7F1D\u95ED\u5FC3\u623F\u5207\u53E3",dry:"\u5207\u53E3\u6B62\u8840\u590D\u67E5",review:"\u5168\u5FC3\u590D\u67E5",stabilize:"\u7A33\u5B9A\u4E0E\u6E38\u79BB",open:"\u5207\u5F00\u9776\u7BA1",seat:"\u6865\u7AEF\u5BF9\u4F4D",seam:"\u543B\u5408\u53E3\u7F1D\u5408",survey:"\u53CC\u53F6\u63A2\u67E5",anchor:"\u8171\u7D22\u5B9A\u4F4D",leaf:"\u74E3\u53F6\u4FEE\u590D",adjust:"\u8C03\u8282\u8171\u7D22",band:"\u56FA\u5B9A\u6210\u5F62\u5E26",flow:"\u5206\u6BB5\u8BD5\u6D41",saline:"\u6CE8\u6C34\u8BD5\u9A8C",clear:"\u6B62\u8840\u4E0E\u6E05\u573A",close:"\u64A4\u9664\u7275\u5F00"},ap={coronary:["expose","locate","stabilize","open","seat","seam","flow","clear","review","close"],mitral:["expose","access","survey","anchor","leaf","adjust","band","saline","clear","closure","dry","review","close"]},op=n=>["seam","leaf","band","closure"].includes(n),Ml=(n,e,t)=>Je(n,e[0]*t,e[1]*t,(e[2]||0)*t);function bl(n){let e=n.state,t=n.m.loop,i=[],s=(a,o,l,c,f="grasp",u=.35)=>{let d=e[a]||0;i.push({id:a,label:o,base:l,delta:c,tool:f,tolerance:u,value:d,point:Ml(l,c,d)})},r=a=>{for(let o of[-1,1])a(o,o<0?"L":"R")};if(n.phase==="expose"||n.phase==="close")r((a,o)=>s("flap"+o,a<0?"\u5DE6\u7275\u5F00\u7F18":"\u53F3\u7275\u5F00\u7F18",[a*.56,.03,1.23],[a*1.49,0,.04],"grasp",.57));else if(n.phase==="locate")s("mapping","\u524D\u964D\u652F",[.04,-.02,1.18],[.45,-1.06,-.28],"probe",.48);else if(n.phase==="access")s("atrium","\u5FC3\u623F\u7275\u5F15\u7EBF",[.94,1.09,.99],[.88,.45,.16],"grasp",.48);else if(n.phase==="review")s("review",t?"\u6865\u8840\u7BA1":"\u5FC3\u8868\u640F\u52A8",t?[-.79,.86,1.34]:[-.36,.72,1.27],t?[.95,-1.49,.06]:[.78,-1.74,-.14],"probe",.49);else if(n.phase==="stabilize")s("foot","\u7A33\u5B9A\u81C2",[-1.96,.61,1.07],[.6,-.49,-.22]),s("bridge","\u6865\u6BB5\u7CFB\u5E26",[1.14,1.42,1.15],[-.91,-.24,.06]);else if(n.phase==="open"){let a=n.spec.angle+n.m.workingAngle,o=[-Math.sin(a),Math.cos(a),0];s("slit","\u8840\u7BA1\u957F\u8F74",Ml([0,0,.91],o,-.91),o.map(l=>l*1.82),"scissors")}else n.phase==="seat"?s("seat","\u6865\u7AEF",[.23,1.18,1.21],[-.23,-1.18,-.26]):n.phase==="survey"?r((a,o)=>s("lift"+o,a===1?"\u524D\u53F6":"\u540E\u53F6",n.m.leaf(.19*a,.94,a),[a*.14,a*.48,.17],"probe",.44)):n.phase==="anchor"?s("anchor","\u9884\u7F6E\u8171\u7D22",[-.76,.05,.96],[.76,-.52,.07]):n.phase==="adjust"?r((a,o)=>s("cord"+o,"\u8C03\u8282\u7EBF\u5C3E",[a*.27,-.62,1.12],[a*.9,-.24,.13])):n.phase==="flow"?(s("distal","\u9776\u7BA1\u963B\u65AD\u5E26",[-1.21,-1.07,1.03],[-.63,-.35,.12]),s("proximal","\u6865\u6BB5\u963B\u65AD\u5E26",[.46,1.36,1.21],[.78,.19,.14])):n.phase==="saline"?s("fill","\u6CE8\u6C34\u53E3",[.06,.13,.87],[0,0,0],"catheter",.59):n.draining&&s("drained",t?"\u672F\u91CE\u79EF\u6DB2":"\u6B8B\u4F59\u6DB2\u4F53",n.poolPoint,[0,0,0],"suction",.74);return i}function lp(n){return n.drainMode||n.draining?["suction",n.inSeam?"needle":"grasp"]:n.inSeam?["needle","needle"]:n.phase==="open"?["grasp","scissors"]:n.phase==="saline"?["grasp","catheter"]:["survey","review","locate"].includes(n.phase)?["probe","probe"]:["grasp","grasp"]}function cp(n){let e=bl(n),t=n.state;return n.inSeam?n.m.seal:n.draining?t.drained?1:0:n.phase==="close"?1-(t.flapL+t.flapR)/2:n.phase==="adjust"?Y(1-(Math.abs(t.cordL-.62)+Math.abs(t.cordR-.62))/.94):e.reduce((i,s)=>i+s.value,0)/e.length}function fp(n,e,t,i,s,r){let o=bl(n).sort((l,c)=>wt(l.point,t)-wt(c.point,t)).find(l=>!n.hand.some(c=>c?.grip?.id===l.id)&&l.tool===i&&wt(l.point,t)<l.tolerance);if(!o)return i==="grasp"&&n.phase==="open"?n.supportAt(e,t,s,r):n.warn("\u672A\u89E6\u5230\u53EF\u64CD\u4F5C\u7684\u7EC4\u7EC7\u6216\u5668\u68B0\uFF0C\u9760\u8FD1\u6807\u6CE8\u540E\u91CD\u65B0\u5939\u6301");if(o.id==="proximal"&&n.state.distal<.78)return n.warn("\u5148\u677E\u5F00\u9776\u7BA1\u4FA7\uFF0C\u89C2\u5BDF\u5C40\u90E8\u56DE\u6D41");n.hand[e]={kind:"control",p:t.slice(),start:t.slice(),grip:o,roll:s,depth:r,initialRoll:s}}function up(n,e,t,i){let s=e.grip;if(e.p=t.slice(),s.id==="fill")return;let[r,a]=s.delta,o=t[0]-e.start[0],l=t[1]-e.start[1],c=(o*r+l*a)/(r*r+a*a);if(s.id==="mapping"||s.id==="review")Math.abs(o*a-l*r)/Math.hypot(r,a)<.41&&(n.state[s.id]=Y(s.value+c));else if(s.id==="slit"){let f=Math.abs(o*a-l*r)/Math.hypot(r,a);if((f>.36||i<-.32)&&!e.torn&&(n.tear(rt(.75+s.value*.4,1),"\u5207\u7F18\u53D7\u635F"),e.torn=!0),f>.47)return;n.state.slit=Math.max(n.state.slit,Y(s.value+c))}else{let f=s.value+c;(f>1.27||f<-.49||i<-.48)&&!e.torn&&n.phase!=="close"&&(n.tear(n.m.hit(s.point).a,"\u7EC4\u7EC7\u8FC7\u5EA6\u7275\u5F15"),e.torn=!0),n.state[s.id]=Y(f),(s.id==="seat"||s.id==="anchor")&&(n.state.skew=Y((o*a-l*r)/Math.hypot(r,a),-.56,.56))}}function Gi(n){let e=n.state;switch(n.phase){case"locate":return e.mapping>.46;case"access":return e.atrium>.74;case"review":return e.review>.74;case"expose":return Math.min(e.flapL,e.flapR)>.81;case"stabilize":return Math.min(e.foot,e.bridge)>.8;case"open":return e.slit>.81;case"seat":return e.seat>.85&&Math.abs(e.skew)<.28;case"survey":return Math.min(e.liftL,e.liftR)>.63;case"anchor":return e.anchor>.85&&Math.abs(e.skew)<.28;case"adjust":return[e.cordL,e.cordR].every(t=>t>.35&&t<.92);case"flow":return Math.min(e.distal,e.proximal)>.8;case"saline":return e.fill>.91;case"dry":case"clear":return e.drained&&n.pool<.09&&n.spill<.25;case"close":return Math.max(e.flapL,e.flapR)<.15;default:return!n.working&&!n.pending.length&&!!n.ties.length}}function hp(n,e){let t=n.state;["seat","anchor"].includes(e.grip.id)&&Math.abs(t.skew)>=.28&&(t[e.grip.id]*=.55,n.warn("\u4E24\u4FA7\u9519\u4F4D\uFF0C\u8F7B\u62C9\u56DE\u5BF9\u5408\u9762\u540E\u91CD\u8BD5")),n.phase==="adjust"&&t[e.grip.id]>.91&&n.tear(n.m.hit(e.grip.point).a,"\u7EBF\u5C3E\u8FC7\u7D27"),!(n.hand.some(i=>i?.kind==="control")||!Gi(n))&&(n.phase==="close"?(n.event("\u64A4\u9664\u7275\u5F00 \xB7 \u6838\u5FC3\u64CD\u4F5C\u7ED3\u675F"),n.final=!0):n.testing||n.advance())}function dp(n,e){let t=n.state;for(let s of n.hand){if(s?.kind!=="control")continue;let r=s.grip;if(r.id==="fill"&&wt(r.base,s.p)<.6&&(t.fill=Y(t.fill+e*.55)),r.id.startsWith("lift")){let a=n.m.hit(r.base).a;n.m.load(a,[.05*r.delta[0],r.delta[1]*t[r.id]*.46,.25*t[r.id]],6)}}let i=n.phase==="close"?Math.max(t.flapL,t.flapR):Math.min(t.flapL,t.flapR);n.exposure+=(i-n.exposure)*(1-Math.exp(-e*10)),n.head=n.m.loop?.48*t.distal+.52*t.proximal:t.fill,n.testing&&Gi(n)&&(n.test+=e),n.draining&&n.drain&&n.pool<.07&&(t.drained=1);for(let s of n.sites){let r=s.m;r.beat=n.m.beat,r.late=n.m.late,r.open=n.m.open,r.pressure+=(n.head-r.pressure)*(1-Math.exp(-e*7)),r.lengthBias=n.sites.length>=2?(t.cordL+t.cordR)*.5-.62:0,r!==n.m&&r.integrate(e)}if(n.inSeam&&n.pending.length){let s=n.m,r=n.working,a=r?.a,o=r?.1+.4*(n.force||0)+.12*r.take:.055;for(let l=n.pending.length-1;l>=0;l--){let c=n.pending[l].a,f=n.pending[l].b,u=s.point(c),d=s.point(f);if(a){let p=s.point(a),x=o*.25/Math.max(.64,Math.hypot(p[0]-d[0],p[1]-d[1])),g=p.map((m,v)=>(m-d[v])*x);s.load(f,g,3.4),s.load(a,g.map(m=>-m),3.4)}let h=d.map((p,x)=>(p-u[x])*o*.37);if(s.load(c,h),s.load(f,h.map(p=>-p)),o*=.68,a=c,o<.008)break}}}var{abs:ps,sin:hu,cos:Gg,exp:Sl,atan2:pp,hypot:Wb}=Math;function mp(n,e){return n.has("case")||n.has("phase")||n.has("challenge")||n.get("guided")==="1"?null:n.has("op")?n.get("op")==="mitral"?Vi.p2:Vi.lad:e==="coronary"?Vi.lad:e==="mitral"?Vi.p2:null}var du=n=>({m:n,ties:[],punctures:[]}),wl=class extends aa{reset(){if(super.reset(),!!this.spec){if(this.operation=!0,this.aborted=!1,this.interrupted=!1,this.route=ap[this.id],this.topic.name=this.m.loop?"\u51A0\u8109\u642D\u6865 \xB7 \u5168\u7A0B\u81EA\u7531":"\u4E8C\u5C16\u74E3\u6210\u5F62 \xB7 \u5168\u7A0B\u81EA\u7531",this.topic.phases=this.route.map(e=>ds[e]),this.state=Object.fromEntries("flapL flapR mapping atrium review foot bridge slit seat skew liftL liftR anchor cordL cordR distal proximal fill drained".split(" ").map(e=>[e,0])),this.sites=[du(this.m)],!this.m.loop){let e=new Fs(Vi.band);this.sites.push(du(e),du(new vl)),this.m.band=e,e.leaflet=this.m}this.pending=[],this.history=[],this.driver=1,this.exposure=0,this.head=0,this.handoffs=0,this.knots=0,this.turns=0,this.revisions=0,this.dropCount=0,this.chain=0,this.bandVisible=!1,this.returnToTest=!1,this.sources=[],this.drainMode=!1,this.serial=0,this.change("expose")}}get support(){return 1-this.driver}get cor(){return this.id==="coronary"}get inSeam(){return op(this.phase)}get testing(){return this.phase==="flow"||this.phase==="saline"}get overview(){return["expose","locate","access","review","close"].includes(this.phase)}get closing(){return this.phase==="closure"||this.phase==="dry"}get draining(){return this.phase==="clear"||this.phase==="dry"}get stopped(){return!this.cor&&!this.overview}get paired(){return!this.assisted&&this.stage>=2&&this.stage<5}get handles(){return bl(this)}get instructions(){return lp(this)}get measure(){return cp(this)}get target(){return[0,0,this.inSeam?this.stage>=3?1.16:.86:1.05]}get step(){return{kind:"free",phase:this.route.indexOf(this.phase),side:this.preferred,tool:this.instructions[this.preferred],path:[this.target],title:ds[this.phase],hint:""}}get preferred(){return this.drainMode||this.draining?0:this.phase==="open"||this.phase==="saline"?1:this.inSeam?this.driver:1}get leftTail(){let e=this.working.a,t=this.m.point(e);return Je(t,this.driver?-.246:.246,-.04,.24)}get pivot(){return this.hand[this.support]?.kind==="tail"?this.hand[this.support].p:this.leftTail}get all(){return this.sites.flatMap(e=>e.ties)}get manual(){return this.all.filter(e=>!e.demo)}get residual(){if(!this.sites)return 1;let e=this.state,t=.21*ps(e.skew);if(this.cor)return Y(1-this.m.seal+t+.18*(1-e.slit)+.09*(1-e.foot));let[i,s]=this.sites;return Y(1-.56*i.m.seal-.44*s.m.seal+t+.39*(ps(e.cordL-.62)+ps(e.cordR-.62)))}get sealed(){return this.residual<.31&&this.sites.slice(0,2).every(e=>e.m.seal>.57)&&this.spill<.3}get mayContinue(){return this.inSeam?Gi(this)&&(this.phase!=="closure"||this.m.seal>=.68&&this.spill<.29):this.testing&&Gi(this)&&this.test>1.3&&this.sealed}get finalReport(){return(this.cor?"\u543B\u5408\u53E3 "+Math.round(this.m.seal*100)+"%":"\u74E3\u53F6 "+Math.round(this.sites[0].m.seal*100)+"% \xB7 \u6210\u5F62\u5E26 "+Math.round(this.sites[1].m.seal*100)+"% \xB7 \u5207\u53E3 "+Math.round(this.sites[2].m.seal*100)+"%")+" \xB7 \u63A5\u9488 "+this.handoffs+" \u6B21 \xB7 "+this.knots+" \u7EC4\u7ED3 / "+this.turns+" \u5708 \xB7 \u8FD4\u4FEE "+this.revisions+" \u6B21 \xB7 \u6A21\u62DF\u6B8B\u4F59 "+Math.round(this.residual*100)+"%"}change(e){this.phase=e,this.serial++,this.hand=[null,null],this.drainMode=!1,this.traction=!1,this.held=!1,this.force=0,this.stage=this.testing?5:0,this.test=0;let t=e==="band"?1:this.closing?2:0,i=this.sites[t];this.m=i.m,this.ties=i.ties,this.punctures=i.punctures,e==="closure"&&(this.state.fill=0),e==="band"&&(this.bandVisible=!0),e==="dry"&&(this.state.drained=0),e==="clear"&&(this.state.drained=0,this.pool=Y(this.pool+.11)),e==="open"&&(this.state.slit=0),this.history.push(e),this.event(ds[e])}advance(){this.change(this.route[this.route.indexOf(this.phase)+1])}proceed(){if(this.inSeam){if(this.phase==="closure"&&!this.mayContinue)return this.warn("\u68C0\u67E5\u5FC3\u623F\u5207\u53E3\u7684\u8D34\u5408\u4E0E\u6E17\u8840");if(this.working||this.pending.length)return this.warn("\u5F53\u524D\u7EBF\u6BB5\u8FD8\u672A\u9501\u7ED3\uFF0C\u8BF7\u5B8C\u6210\u6216\u62C6\u9664\u540E\u518D\u7EE7\u7EED");if(!this.ties.length)return this.warn("\u5C1A\u65E0\u56FA\u5B9A\u9488\u811A");this.returnToTest?(this.returnToTest=!1,this.change(this.cor?"flow":"saline")):this.advance()}else if(this.testing){if(!Gi(this)||this.test<1.3)return this.warn("\u5B8C\u6210\u8D1F\u8377\u64CD\u4F5C\u540E\u518D\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F");if(!this.sealed)return this.warn("\u8D1F\u8377\u4E0B\u4ECD\u6709\u660E\u663E\u8584\u5F31\u533A\uFF0C\u9009\u62E9\u8FD4\u4FEE\u540E\u518D\u590D\u67E5");this.event("\u590D\u67E5\u901A\u8FC7 \xB7 \u6A21\u62DF\u6B8B\u4F59 "+Math.round(100*this.residual)+"%"),this.advance()}}revise(e){if(this.phase==="dry"){this.revisions++,this.change("closure");return}if(!this.testing&&this.phase!=="clear")return;this.revisions++,this.returnToTest=!0,this.state.distal=this.state.proximal=this.state.fill=0;let[t,i]=this.sites,s=this.cor?"seam":e||(t.m.seal<=i.m.seal?"leaf":"band");s==="adjust"&&(this.returnToTest=!1),this.change(s),this.event("\u8FD4\u56DE\u4FEE\u590D\uFF0C\u4FDD\u7559\u5DF2\u5B8C\u6210\u7684\u7EBF\u6BB5")}stepTime(e){this.clock+=e,this.stopped||(this.cycle=(this.cycle+e*this.bpm*this.speed/60)%1);let t=this.m;t.late=this.stopped?0:hs(this.cycle-.065),this.beat=t.beat=this.stopped?0:hs(this.cycle),t.open+=((this.stopped?.19-.17*this.state.fill:1-pt(t.beat*1.5))-t.open)*(1-Sl(-e*20)),this.cor&&(t.workingAngle=.37*(1-this.state.mapping),t.mobility=.87+.17*this.state.mapping+(1-this.state.foot)*1.36,t.skew=this.state.skew),dp(this,e)}supportAt(e,t,i,s){let r=this.m.hit(t);if(r.d>.38)return this.warn("\u672A\u5939\u5230\u7EC4\u7EC7\u8FB9\u7F18");this.hand[e]={kind:"support",a:r.a,start:t.slice(),p:t.slice(),roll:i,initialRoll:i,depth:s},this.traction=!0}down(e,t,i,s=0,r=0){if(this.final||this.hand[e])return;this.started=!0,this.alert="";let a={p:t.slice(),start:t.slice(),roll:s,depth:r,initialRoll:s};if(i==="suction"){this.hand[e]={...a,kind:"drain"};return}if(this.draining&&e===1)return this.supportAt(e,t,s,r);if(!this.inSeam)return fp(this,e,t,i,s,r);if(this.drainMode&&e===1)return this.supportAt(e,t,s,r);if(i!=="needle")return this.warn("\u5207\u6362\u56DE\u6301\u9488\u94B3");let o=this.working;if(e===this.support){if(this.stage===1&&o.b&&wt(t,this.catchPoint)<.32){this.hand[e]={...a,kind:"receive"};return}if(this.stage>=3&&wt(t,this.leftTail)<.4){this.hand[e]={...a,kind:"tail"};return}return this.supportAt(e,t,s,r)}if(this.stage===0){let{a:l,d:c}=this.m.hit(t);if(c>.218)return this.warn("\u5728\u53EF\u7F1D\u7684\u7EC4\u7EC7\u8FB9\u7F18\u4EFB\u9009\u4E00\u70B9\u843D\u9488");if(r<-.33)return this.tear(l,"\u8FDB\u9488\u8FC7\u6DF1");this.working={a:l,b:null,end:t.slice(),pass:0,depth:r,twist:s,angle:0,take:0,throws:[],lastAngle:null},this.wound(l,.116),[...this.ties,...this.pending].some(f=>ps(this.m.diff(f.u,l.u))<.036)&&this.tear(l,"\u91CD\u590D\u7A7F\u523A"),this.stage=1}else{if(wt(t,o.end)>.43)return this.warn("\u9760\u8FD1\u9488\u6216\u957F\u7EBF\u7AEF\u540E\u518D\u5939\u53D6\uFF0C\u53EF\u6309 F \u627E\u56DE\u7EBF\u7AEF");if(this.stage>=3&&!this.assisted&&this.hand[this.support]?.kind!=="tail")return this.warn("\u53E6\u4E00\u628A\u94B3\u987B\u5148\u5939\u4F4F\u77ED\u7EBF\u5C3E")}this.hand[e]={...a,kind:"needle"},this.held=!0,this.working.lastAngle=null,this.motion(e,t,s,r)}get catchPoint(){let e=this.working;return e?.b?Je(this.m.point(e.b),0,0,.09):e?.end}motion(e,t,i=0,s=0){let r=this.hand[e],a=this.working;if(!r)return;if(r.p=t.slice(),r.roll=i,r.depth=s,r.kind==="control"){up(this,r,t,s);return}if(r.kind==="receive"&&wt(t,this.catchPoint)>.44){this.hand[e]=null,this.warn("\u63A5\u9488\u94B3\u6ED1\u8131\uFF0C\u91CD\u65B0\u5939\u6301\u9732\u51FA\u7684\u5F27\u9488");return}if(r.kind!=="needle"||!a)return;let o=this.m;if(this.stage===1){if(this.hand[this.support]?.kind==="receive")return;let l=a.a,c=o.point(l),f=o.point({...l,l:1-l.l}),u=Si(f,c),d=Math.max(.072,wt(f,c)),h=((t[0]-c[0])*u[0]+(t[1]-c[1])*u[1])/(d*d),p=o.hit(t,x=>x!==l.l);a.pass=Y(h),a.depth=s,a.twist=i,a.end=t.slice(),p.d<.168&&h>.49&&ps(o.diff(p.a.u,l.u))*this.m.spec.count<.93?(a.b=p.a,a.pass=Math.max(.68,a.pass)):(h<.32||p.d>.29)&&(a.b=null)}else if(this.stage===2){let l=o.point(a.b);a.take=Y((wt(l,t)+.39*Math.max(0,s))/.76),a.end=t.slice()}else if(this.stage===3){if(!this.assisted&&this.hand[this.support]?.kind!=="tail"){a.lastAngle=null;return}let l=this.pivot,c=wt(t,l),f=pp(t[1]-l[1],t[0]-l[0]);if(c<.126||c>1.55){a.lastAngle=null;return}if(a.lastAngle!=null){let d=pp(hu(f-a.lastAngle),Gg(f-a.lastAngle));ps(d)<1.25&&(a.angle+=d)}a.lastAngle=f,a.end=t.slice();let u=a.throws.length?1:2;if(ps(a.angle)>u*xt-.29){let d=Math.sign(a.angle);if(a.throws.length&&d===a.throws[0].sign){a.angle=0,this.warn("\u540C\u5411\u5708\u6ED1\u5F00\uFF0C\u53CD\u5411\u7ED5\u4E00\u5708\u518D\u6536\u7D27");return}a.angle=d*u*xt,a.origin=l.slice(),this.stage=4,this.event((d===1?"\u9006\u65F6\u9488":"\u987A\u65F6\u9488")+"\u7ED5\u7EBF "+u+" \u5708")}}else this.stage===4&&(a.end=t.slice())}handover(){let e=this.working;this.wound(e.b,.107),this.driver=this.support,this.stage=2,this.handoffs++,this.traction=!1;let t=this.hand[this.driver];this.hand=[null,null],this.held=!1,e.end=this.catchPoint.slice(),t?.kind==="receive"&&(this.hand[this.driver]={...t,kind:"needle"},this.held=!0),this.event((this.driver?"\u53F3":"\u5DE6")+"\u94B3\u63A5\u9488")}release(e,t=!0){let i=this.hand[e],s=this.working;if(i){if(t&&this.stage===4&&this.held&&(i.kind==="needle"||i.kind==="tail")&&(this.assisted||this.hand[this.support]?.kind==="tail")){if(this.force>1.02){this.tear(s.b,"\u7EBF\u7ED3\u8FC7\u7D27"),this.clearStitch();return}if(this.force>=.33){this.seatThrow();return}this.warn("\u8FD8\u672A\u6536\u7D27\uFF0C\u91CD\u65B0\u5939\u6301\u4E24\u7AEF\u540E\u5BF9\u62C9")}if(this.hand[e]=null,i.kind==="support"&&(this.traction=!1),i.kind==="needle"&&(this.held=!1),!!t){if(i.kind==="control"){hp(this,i);return}if(i.kind==="drain"&&this.draining){Gi(this)?this.advance():this.warn(this.spill>=.25?"\u4ECD\u6709\u6D3B\u52A8\u6027\u6F0F\u70B9\uFF0C\u8FD4\u56DE\u4FEE\u590D":"\u9760\u8FD1\u79EF\u6DB2\u4E2D\u5FC3\u6301\u7EED\u5438\u5F15\u540E\u677E\u5F00");return}if(!(i.kind!=="needle"||!s)){if(this.stage===1){if(s.depth<-.32){this.tear(s.a,"\u8FDB\u9488\u8FC7\u6DF1"),this.clearStitch();return}if(!s.b){this.warn("\u5F27\u9488\u5C1A\u672A\u7A7F\u51FA\uFF0C\u5DF2\u9000\u9488"),this.clearStitch();return}this.hand[this.support]?.kind==="receive"||this.assisted?this.handover():(this.dropCount++,this.warn("\u539F\u94B3\u63D0\u524D\u677E\u5F00\uFF0C\u9488\u7559\u5728\u7EC4\u7EC7\u4E2D\u3002\u6309 F\uFF0C\u539F\u94B3\u91CD\u65B0\u5939\u9488\uFF0C\u53E6\u4E00\u94B3\u63A5\u4F4F\u518D\u653E\u624B"))}else if(this.stage===2){if(s.take<.85)return this.warn("\u7EBF\u8FD8\u677E\u5F1B\uFF0C\u5939\u4F4F\u9488\u7AEF\u5411\u5916\u7275\u62C9");s.take=1,this.stage=3,this.hand=[null,null],this.traction=!1,this.event("\u5F15\u7EBF\u5B8C\u6210")}}}}}more(){let e=this.working;if(this.stage!==3||e.throws.length||ps(e.angle)>.45||this.hand.some(Boolean))return this.warn("\u5728\u5F15\u7EBF\u5B8C\u6210\u3001\u672A\u5F00\u59CB\u7ED5\u5708\u65F6\u677E\u5F00\u4E24\u94B3\uFF0C\u518D\u9009\u62E9\u7EED\u9488");let t=this.tie(e.a,e.b,Y(.56+.12*this.force,.54,.74));t.running=!0,t.chain=this.chain,t.pending=!0,this.pending.push(t),this.clearStitch(),this.reseat(),this.event("\u4FDD\u7559\u8FDE\u7EED\u7EBF \xB7 "+this.pending.length+" \u6BB5")}seatThrow(){let e=this.working;if(e.throws.push({sign:Math.sign(e.angle),load:this.force}),this.turns+=e.throws.length===1?2:1,e.throws.length===1){this.stage=3,e.angle=0,e.lastAngle=null,e.end=Je(this.leftTail,this.driver?.49:-.49,0,.055),this.force=0,this.hand=[null,null],this.held=!1,this.event("\u53CC\u5708\u5DF2\u5750\u7A33 \xB7 \u7B49\u5F85\u53CD\u5411\u9501\u7ED3");return}let t=(e.throws[0].load+this.force)*.5,i=this.tie(e.a,e.b,t),s=[...this.pending,i];s.forEach((r,a)=>{let o=t*(.94+.06*Sl(-.28*(s.length-a-1))),l=this.tie(r.a,r.b,o);if(Object.assign(l,{chain:this.chain,running:a!==s.length-1,terminal:a===s.length-1}),a){let c=ps(this.m.diff(r.u,s[a-1].u))*this.m.spec.count;l.quality*=Y(1-.25*Math.max(0,c-1.4),.45,1)}this.ties.push(l)}),this.playing&&(this.demoSteps+=s.length),this.knots++,this.chain++,this.pending=[],this.reseat(),this.event("\u5B8C\u6210\u53CD\u5411\u9501\u7ED3 \xB7 "+s.length+" \u9488 \xB7 \u7275\u62C9 "+Math.round(t*100)+"%"),this.clearStitch()}reseat(){this.m.setTies([...this.ties,...this.pending.map(e=>({...e,quality:e.quality*.55}))])}undo(){if(this.inSeam){if(this.working){this.clearStitch(),this.event("\u9000\u9488 \xB7 \u9488\u5B54\u4FDD\u7559");return}if(this.pending.length){let e=this.pending.pop();this.wound(e.b,.21),this.event("\u64A4\u56DE\u8FDE\u7EED\u7EBF\u672B\u9488")}else if(this.ties.length){let e=this.ties.at(-1).chain;for(;this.ties.at(-1)?.chain===e;){let t=this.ties.pop();this.wound(t.b,.17),this.wound(t.a,.12)}this.event("\u62C6\u9664\u4E0A\u4E00\u6574\u7EC4\u7EBF\uFF0C\u4FDD\u7559\u9488\u5B54")}else return"\u5F53\u524D\u65E0\u53EF\u64A4\u9488\u811A";this.reseat()}}simulate(e){if(this.inSeam){if(this.drainMode){let s=this.hand[1];s?.kind==="support"&&this.m.load(s.a,[0,0,-.136],3.2)}let t=this.working,i=this.hand[this.driver];if(t&&this.stage===1&&i&&i.kind==="needle"){let s=hu(i.roll-i.initialRoll)*.064,r=this.m.point(t.a),a=this.m.point({...t.a,l:1-t.a.l}),o=Math.max(.094,wt(r,a)),l=[s*(a[1]-r[1])/o,s*(r[0]-a[0])/o,0];this.m.load(t.a,l,2.7),t.b&&this.m.load(t.b,l.map(c=>-c),2.7)}super.simulate(e)}else{let t=this.hand.find(i=>i?.kind==="support");t&&this.m.load(t.a,Si(t.p,t.start).map(i=>Y(i,-.25,.25)),3.1),this.m.integrate(e),this.fluids(e)}}fluids(e){let t=this.hand.find(f=>f?.kind==="support"),i=this.hand.filter(f=>f?.kind==="drain");this.drain=+i.some(f=>wt(f.p,this.poolPoint)<.75);let s=this.state,r=this.cor?.28+.37*this.head+.39*this.beat:.22+.34*this.head+.15*this.beat,a=[],o=0,l=[0,0,0],c=(f,u)=>{let d=f.point(u.a);i.some(g=>wt(d,g.p)<.32)&&(this.drain=1);let h=t&&wt(d,t.p)<.31;h?u.control=Y(u.control+e*(.35+Y(-t.depth))):u.size>=.32&&(u.control=Math.max(0,u.control-e*(.028+.041*this.head)));let p=f.at(u.a).seal,x=u.size<.32?Sl(-u.age*.31):1;u.rate=u.size*r*x*(1-.98*p)*(1-.96*u.control)*(h?.065:1),o+=u.rate,l=l.map((g,m)=>g+u.rate*d[m]),a.push({...u,point:d})};for(let f of this.sites)if(!(!this.cor&&this.closing&&f.m!==this.m)){for(let u of f.punctures)u.age+=e,c(f.m,u);for(let u=f.punctures.length-1;u>=0;u--){let d=f.punctures[u];d.size<.32&&d.age>21&&f.punctures.splice(u,1)}}if(this.closing)for(let f of[.14,.37,.64,.86])c(this.m,{a:rt(f,1),size:.153,age:.19,control:0,edge:!0});if(this.cor&&s.slit>.05)for(let f of[.08,.25,.415,.59,.76,.91])hu(f*xt)<s.slit*2-1+.18&&c(this.m,{a:rt(f,1),size:.044+.36*this.head,age:Math.max(.3,this.test),control:0,edge:!0});if(this.sources=a,this.spill=o,o>.002){let f=l.map(u=>u/o);this.collect=Fe(this.collect,[Y(f[0]+.14,-1,1),Y(f[1]-.8,-1.43,-.64),Y(f[2]+.06,.85,1.06)],1-Sl(-e*2))}this.pool=Y(this.pool+e*(.196*o-this.drain*.8-.014*this.pool))}};function*Hg(n,e){function t(c,f,u=0,d=0){let h=e[c];h.goal=f,h.wrist=u,h.depth=d,n.motion(c,f,u,d)}function i(c){let f=e[c];f.closed=!0,n.down(c,f.goal,n.instructions[c],f.wrist||0,f.depth||0)}function s(c){n.release(c),e[c].closed=!1}function*r(c,f=()=>{}){let u=0;for(;u<c;)u+=yield,f(pt(Y(u/c)))}function*a(c,f){let u=e.map(d=>d.goal.slice());yield*r(c,d=>f.forEach((h,p)=>{h&&t(p,Fe(u[p],typeof h=="function"?h():h,d))}))}let o=(c,f,u)=>c?[u,f]:[f,u],l=c=>{if(!c)throw Error(n.phase+" / "+n.stage+" / "+n.alert)};yield*r(.46);for(let c=0;c<22&&!n.final;c++){let f=n.phase;if(!n.inSeam){let h=n.handles,p=h.length===2&&f!=="flow";for(let x=0;x<h.length;x+=p?2:1){let g=p?h:o(n.instructions[0]===h[x].tool&&(!x||n.draining)?0:1,h[x],null);yield*a(.68,g.map((v,M)=>v?.point||n.topic.rest[M])),g.forEach((v,M)=>{v&&i(M)});let m=f==="saline"?2.18:n.draining?1.7:f==="open"?1.78:1.24;yield*r(m,v=>g.forEach((M,y)=>{if(!M)return;let b=f==="adjust"?.62:f==="close"?0:1,S=n.draining?n.poolPoint:Ml(M.base,M.delta,M.value*(1-v)+b*v);t(y,S,(y?1:-1)*.39*Math.sin(v*Math.PI))})),g.forEach((v,M)=>{v&&s(M)})}n.testing&&(yield*a(.77,n.topic.rest),yield*r(2.48),n.proceed()),l(n.final||n.phase!==f);continue}let u=n.m,d=u.spec.count;for(let h=0;h<d;h++){let p=n.driver,x=1-p,g=p?1:-1,m=(h+.5)/d,v=h%2,M=rt(m-.008,v),y=rt(m+.008,1-v),b=()=>u.point(M),S=()=>u.point(y),T=()=>u.point(rt(u.norm(m+(u.loop?.048:.15)),v));yield*a(.79,o(p,b,T)),i(x);let _=Je(T(),-.091*g,.052,.071);yield*r(.29,A=>{t(p,b()),t(x,Fe(T(),_,A),-.25*g)}),i(p),yield*r(.88,A=>{t(p,Je(Fe(b(),S(),A),0,0,-.125*Math.sin(Math.PI*A)),g*(.18+1.18*A)),t(x,_,-.23*g)}),l(n.working?.b),s(x);let w=e[x].goal.slice();yield*r(.46,A=>t(x,Fe(w,n.catchPoint,A),-.42*g*A)),i(x),l(n.hand[x]?.kind==="receive"),yield*r(.29),s(p),l(n.driver===x&&n.stage===2);let R=e[p].goal.slice();if(yield*r(.98,A=>{t(x,Je(S(),-g*.79*A,.13*A,.12+.22*A),-g*(.42-.88*A)),t(p,Fe(R,Je(b(),g*.46,.23,.34),A),g*(1-A))}),s(x),l(n.stage===3),yield*r(.29),h!==d-1){n.more(),l(!n.working);continue}for(let A of[1,-1]){let F=n.driver,D=1-F,C=F?1:-1;yield*a(.56,o(F,()=>n.strandEnd,()=>n.leftTail)),i(D),i(F),l(n.held);let I=e[F].goal.slice();yield*r(.42,N=>{t(D,n.leftTail,-.22),t(F,Fe(I,Je(n.pivot,C*.405,0,.07),N))});let U=(A===1?2:-1)*xt-n.working.angle;yield*r(A===1?3.4:1.9,N=>{let H=U*N;t(D,n.leftTail,-.23*gp(H)),t(F,Je(n.pivot,C*.405*gp(H),C*.35*pu(H),.08+.08*pu(H)),C*.65*pu(H))}),l(n.stage===4),yield*r(1.09,N=>{let H=n.leftTail;t(D,Je(H,-C*.34*N,-.073*N,.056*N),-.36*N),t(F,Je(H,C*(.405+.387*N),.08*N,.084*N),.39*N)}),s(F),s(D),yield*r(.36)}l(!n.working&&n.ties.length>=d)}yield*a(.56,n.topic.rest),n.proceed(),l(n.phase!==f)}l(n.final)}var{sin:pu,cos:gp}=Math;function xp(n,e,t){n.automation||(n.automation=Hg(n,t));try{n.automation.next(e)}catch(i){n.warn("\u6F14\u793A\u4E2D\u65AD\uFF0C\u53EF\u624B\u52A8\u63A5\u7BA1 \xB7 "+i.message),n.interrupted=!0}}var ca=n=>Math.round(n*100)+"%",fn=(n,e)=>{let t=z(n);t.textContent!==e&&(t.textContent=e)};function _p(n,e,t){let i=n.spec,s=n.stage,r=!n.assisted||e.demo,a=n.working,o=t.some(c=>c.name==="suction");if(!n.operation){let c=n.topic.phases[s],f=[i.shape==="chord"?"\u5728\u75C5\u53D8\u74E3\u53F6\u7684\u4EFB\u610F\u4F4D\u7F6E\u6309\u4E0B\uFF0C\u8DE8\u8FC7\u4E24\u6761\u8FB9\u7EBF\u540E\u677E\u5F00\u3002":"\u53F3\u94B3\u4EFB\u9009\u8FB9\u7F18\u843D\u9488\uFF0C\u62D6\u8FC7\u4E24\u4FA7\u7EC4\u7EC7\u540E\u677E\u5F00\u3002\u5DE6\u94B3\u53EF\u72EC\u7ACB\u7275\u5F15\u3002","\u6CBF\u81EA\u9009\u65B9\u5411\u8DE8\u5230\u53E6\u4E00\u4FA7\u8FB9\u7F18\u540E\u677E\u5F00\u3002\u8F6C\u8155\u6216\u6539\u53D8\u8FDB\u6DF1\u4F1A\u6539\u53D8\u9488\u7684\u59FF\u6001\u3002","\u91CD\u65B0\u5939\u4F4F\u51FA\u9488\u7AEF\uFF0C\u5411\u5916\u62C9\u5230\u7EBF\u53D8\u76F4\u540E\u677E\u5F00\u3002\u65B9\u5411\u81EA\u9009\u3002",(r?"\u5148\u5939\u4F4F\u5DE6\u4FA7\u77ED\u7EBF\u5C3E\uFF0C":"\u5DE6\u94B3\u8F85\u52A9\u5939\u7EBF\uFF0C")+"\u53F3\u94B3\u5E26\u7740\u957F\u7EBF\u7ED5\u5DE6\u94B3\u4E00\u5468\uFF0C\u65B9\u5411\u4E0D\u9650\u3002",(r?"\u4E24\u94B3\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00":"\u53F3\u94B3\u5411\u5916\u62C9\u5F00")+"\uFF0C\u5F20\u529B\u8FDB\u5165\u7EFF\u8272\u533A\u65F6\u677E\u5F00\u3002\u8FC7\u7D27\u4F1A\u6495\u88C2\u3002",n.m.loop?"\u89C2\u5BDF\u5C40\u90E8\u6E17\u6F0F\u548C\u6B8B\u4F59\u7F1D\u9699\u3002\u53EF\u56DE\u5230\u672F\u91CE\uFF0C\u8865\u7F1D\u6216\u62C6\u9664\u9488\u811A\u3002":"\u89C2\u5BDF\u74E3\u7F18\u968F\u5FC3\u640F\u5F00\u95ED\u548C\u6B8B\u4F59\u5C04\u6D41\u3002\u53EF\u56DE\u5230\u672F\u91CE\u8C03\u6574\u9488\u811A\u3002"],u=[n.ties.length+" \u9488",ca(a?.pass||0),ca(a?.take||0),Math.round(Math.abs(a?.angle||0)*360/xt)+"\xB0",ca(n.force),ca(n.residual)][s];if(fn("#phaseId",(n.m.loop?"\u51A0\u8109\u642D\u6865":"\u4E8C\u5C16\u74E3\u6210\u5F62")+"  /  \u81EA\u7531\u64CD\u4F5C"),fn("#phaseName",c),fn("#taskMeta span",e.demo?"\u53CC\u624B\u6F14\u793A":"\u81EA\u7531\u64CD\u4F5C"),fn("#title",n.step.title+" \xB7 "+u),fn("#hint",o?"\u6309\u4F4F\u79EF\u6DB2\u5904\u5438\u5F15\uFF0CV \u6362\u56DE\u6293\u94B3\u3002\u6301\u7EED\u6E17\u8840\u65F6\u7528\u5DE6\u94B3\u538B\u4F4F\u51FA\u8840\u70B9\u3002":f[s]),!e.demo){let d=e.mode==="keyboard"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 Enter":e.mode==="hybrid"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 \u9F20\u6807":e.mode==="camera"?"\u634F\u5408\u6293\u53D6 \xB7 \u5F20\u5F00\u677E\u624B":"\u6309\u4F4F\u5DE6\u952E \xB7 1 / 2 \u6362\u624B";fn("#inputHint",d+(s>=2&&s<5?" \xB7 F \u627E\u7EBF\u7AEF":" \xB7 G \u8FB9\u7EBF"))}}if(fn("#bpm",n.stopped?"\u9759\u6B62":n.bpm+" bpm"),fn("#cycle",n.stopped?"\u9759\u6001\u672F\u91CE":n.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),fn("#phys",s===5?"\u8D1F\u8377\u590D\u67E5":n.traction?"\u7EC4\u7EC7\u7275\u5F15":n.m.loop?"\u5C40\u90E8\u7A33\u5B9A":"\u74E3\u53F6\u4FEE\u590D"),fn("#flow",n.tracers?"\u9690\u85CF\u6D41\u5411":"\u663E\u793A\u6D41\u5411"),z("#wave").value=n.beat,z("#rate").disabled=z("#slow").disabled=n.stopped,n.operation||(fn("#signalLabel",s===5?"\u6B8B\u4F59\u4FE1\u53F7":"\u8FB9\u7F18\u8D34\u5408"),fn("#result",ca(s===5?n.residual:n.m.seal)),fn("#score",n.ties.length+" \u9488")),fn("#loss",n.spill>.18?"\u6301\u7EED\u6E17\u8840":n.spill>.025?"\u8F7B\u5FAE\u6E17\u8840":n.pool>.06?"\u79EF\u6DB2\u5F85\u6E05":"\u7A33\u5B9A"),z("#loss").classList.toggle("urgent",n.spill>.18),z("#volume").value=n.pool,z("#tensile").style.setProperty("--force",ca(Y(n.force/1.18))),fn("#tension",n.force<.1?"\u677E\u5F1B":n.force<.33?"\u53D7\u529B":n.force<.91?"\u7EF7\u7D27":"\u8FC7\u7D27"),n.operation?Mp(n,e):(fn("#inspect",s===5?"\u8FD4\u56DE\u8865\u7F1D":"\u8D1F\u8377\u590D\u67E5"),z("#inspect").disabled=!!a,z("#remove").disabled=!a&&!n.ties.some(c=>!c.pre),fn("#suck",o?"\u6362\u56DE\u6293\u94B3":"\u5438\u5F15\u79EF\u6DB2")),n.final)return;let l=n.alert;if(l)return n.alert="",l}function vp(n,e,t,i,s,r,a,o){let l=n.spec,c=n.m;if(n.operation&&bp(n,i,o),(!n.operation||n.inSeam)&&i.guide&&!i.demo&&n.stage<=1){r.save(),r.shadowBlur=2;for(let f=0;f<c.zones;f++)for(let u of[0,1]){let d=Array.from({length:61},(h,p)=>s(c.point(rt(p/60,u,f))));a(d,u?"#ffd891df":"#64efcde3",1.85)}r.restore()}if(!n.operation&&i.labels&&!i.demo&&n.stage===0&&!n.hand[0]){let f={mouth:["\u6865\u8840\u7BA1\u7F18","\u9776\u8840\u7BA1\u7F18"],cleft:["\u88C2\u9699\u5DE6\u7F18","\u88C2\u9699\u53F3\u7F18"],chord:["\u74E3\u53F6\u6E38\u79BB\u7F18","\u8171\u7D22\u56FA\u5B9A\u533A"],edge:["\u540E\u53F6","\u524D\u53F6"],band:["\u540E\u74E3\u73AF","\u6210\u5F62\u5E26"]}[l.shape];l.both?(o("\u524D\u53F6\u8131\u5782",c.point(rt(.52,0,1)),-92,-62),o("\u540E\u53F6\u8131\u5782",c.point(rt(.52,0,0)),95,58)):(o(f[0],c.point(rt(c.loop?.51:.12,0)),-80,-55),o(f[1],c.point(rt(c.loop?.03:.91,1)),79,52,"#ffdeb2"))}if(!i.demo){if(!n.operation&&n.stage===5&&i.labels&&n.ties.length&&n.residual>.15){let f=c.weakest(),u=c.point(f),d=c.loop?"\u543B\u5408\u53E3\u8584\u5F31\u533A":l.both?f.z?"\u524D\u53F6\u8584\u5F31\u533A":"\u540E\u53F6\u8584\u5F31\u533A":"\u5C40\u90E8\u8D34\u5408\u4E0D\u8DB3";o(d,u,u[0]>0?74:-74,u[1]>0?-50:50,"#ffd29e")}n.stage>=2&&n.stage<5&&i.guide&&(n.hand[n.driver??1]||o("\u957F\u7EBF\u7AEF",n.strandEnd,n.driver===0?-62:62,-42),!n.assisted&&n.stage>=3&&!n.hand[n.support??0]&&o("\u77ED\u7EBF\u5C3E",n.leftTail,n.driver===0?56:-56,42)),!(n.stage===5&&!n.operation||n.operation&&n.hand.some(f=>f?.kind==="receive"))&&e.forEach((f,u)=>{if(!f.tracked&&u!==t&&i.mode==="mouse")return;let[d,h]=s(f.goal),p=u?"#fbe8c6":"#77f8d6";r.save(),r.translate(d,h),r.rotate(f.roll);let x=f.closed?4:7;for(let g of[-1,1])a([[x*g,0],[(x+6)*g,0]],p,1.8),a([[0,x*g],[0,(x+6)*g]],p,1.8);r.restore()})}}function yp(n,e,t,i){let s=z("#variants"),r=z("#practiceCards");for(let[o,l,c,f]of[["coronary","cabg","\u51A0\u8109\u642D\u6865","10 \u9636\u6BB5 \xB7 \u9776\u533A\u9009\u62E9\u3001\u8FDE\u7EED\u543B\u5408\u4E0E\u5206\u6BB5\u8BD5\u6D41"],["mitral","mitral","\u4E8C\u5C16\u74E3\u6210\u5F62","13 \u9636\u6BB5 \xB7 \u8171\u7D22\u8C03\u8282\u3001\u6210\u5F62\u5E26\u4E0E\u5FC3\u623F\u5207\u53E3"]]){let u=document.createElement("div"),d=document.createElement("a"),h=document.createElement("button"),p=()=>t(o)+"&op="+l;d.href=p(),d.onclick=()=>{d.href=p()},d.innerHTML="<small>\u5168\u7A0B\u81EA\u7531</small><strong>"+c+" \u2197</strong><span>"+f+"</span>",h.append(Hi("CirclePlay"),"\u6F14\u793A"),h.setAttribute("aria-label","\u5168\u7A0B\u6F14\u793A \xB7 "+c),h.onclick=()=>location.assign(p()+"&demo=1"),u.append(d,h),z("#fullOps").append(u)}for(let o of gr){let l=document.createElement("article");l.dataset.id=o.id;let c=document.createElement("a"),f=()=>t(o.id)+"&case="+o.key;c.href=f(),c.onclick=()=>{c.href=f()},!n.operation&&i?.key===o.key&&c.classList.add("current"),c.innerHTML='<img alt="" src="'+e.pathname+"scenes/free-"+o.key+'.jpg?v=16"><em>'+(o.id==="coronary"?"\u51A0\u8109\u642D\u6865":"\u4E8C\u5C16\u74E3\u6210\u5F62")+" / \u81EA\u7531\u7F1D\u5408</em><strong>"+o.name+"</strong><span>"+o.note+"</span>";let u=document.createElement("button");u.append(Hi("CirclePlay"),"\u6F14\u793A"),u.setAttribute("aria-label","\u89C2\u770B"+o.name+"\u6F14\u793A"),u.onclick=()=>location.assign(f()+"&demo=1"),l.append(c,u),r.append(l)}let a=o=>{z("#filters").hidden=z("#cards").hidden=o!=="guided",r.hidden=o==="guided",Mn("#practiceCards article").forEach(l=>l.hidden=l.dataset.id!==o),Mn("#variants button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.id===o)),fn("#libHint",o==="guided"?"\u6309\u9636\u6BB5\u4E86\u89E3\u5B8C\u6574\u6D41\u7A0B\uFF0C\u9002\u5408\u7B2C\u4E00\u6B21\u4F53\u9A8C\u3002":"\u81EA\u7531\u9009\u62E9\u8FDB\u51FA\u9488\u4F4D\u7F6E\u548C\u987A\u5E8F\uFF0C\u6309\u5B9E\u9645\u624B\u52BF\u8BA1\u7B97\u5F20\u529B\u4E0E\u8D34\u5408\u3002")};for(let[o,l]of[["coronary","\u51A0\u8109\u642D\u6865 \xB7 6"],["mitral","\u4E8C\u5C16\u74E3\u6210\u5F62 \xB7 6"],["guided","\u5168\u7A0B\u5F15\u5BFC \xB7 7"]]){let c=document.createElement("button");c.dataset.id=o,c.textContent=l,c.onclick=()=>a(o),s.append(c)}a(n.operation?n.id:i?.id||"guided")}var Sp=(n,e,t=[])=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t.length&&t.forEach(s=>{let r=Sp(...s);i.appendChild(r)}),i},mu=([n,e,t])=>Sp(n,e,t);var Qe={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var gu=["svg",Qe,[["path",{d:"M20 6 9 17l-5-5"}]]];var xu=["svg",Qe,[["path",{d:"m6 9 6 6 6-6"}]]];var _u=["svg",Qe,[["path",{d:"m18 15-6-6-6 6"}]]];var Tl=["svg",Qe,[["circle",{cx:"12",cy:"12",r:"10"}],["polygon",{points:"10 8 16 12 10 16 10 8"}]]];var vu=["svg",Qe,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var yu=["svg",Qe,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];var Mu=["svg",Qe,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var bu=["svg",Qe,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Su=["svg",Qe,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];var wu=["svg",Qe,[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]]];var Tu=["svg",Qe,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var Au=["svg",Qe,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var Eu=["svg",Qe,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var Cu=["svg",Qe,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var Ru=["svg",Qe,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var Pu=["svg",Qe,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var Iu=["svg",Qe,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var Lu=["svg",Qe,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Du=["svg",Qe,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var Fu=["svg",Qe,[["path",{d:"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"}],["path",{d:"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"6.5",cy:"9.5",r:".5",fill:"currentColor"}]]];var Uu=["svg",Qe,[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]]];var Nu=["svg",Qe,[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]]];var ku=["svg",Qe,[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]]];var Ou=["svg",Qe,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var Wg={ChevronDown:xu,ChevronUp:_u,CirclePlay:Tl,Video:ku,VideoOff:Nu,Keyboard:wu,Maximize:Au,Minimize:Eu,Timer:Uu,Crosshair:vu,Mouse:Cu,Scan:Lu,Play:Pu,Pause:Ru,RotateCcw:Iu,Focus:bu,Tags:Fu,SlidersHorizontal:Du,EyeOff:yu,Eye:Mu,X:Ou,LockKeyhole:Tu,Check:gu,Hand:Su},Hi=n=>mu(Wg[n]),z=n=>document.querySelector(n),Mn=n=>Array.from(document.querySelectorAll(n)),fa=n=>String(n).padStart(2,"0"),no=n=>fa(Math.floor(n/60))+":"+fa(Math.floor(n%60)),wp=()=>Mn("[data-i]").forEach(n=>n.replaceWith(Hi(n.dataset.i)));function io(n,e,t=""){let i=z(n);if(i.replaceChildren(Hi(e)),t){let s=document.createElement("span");s.textContent=t,i.append(s)}}function Tp(n,e){let t="url(#steel"+e+")",i={grasp:'<path d="M60 18L72 12 95 9Q100 10 96 13L73 17 66 20M60 22L72 28 95 31Q100 30 96 27L73 23 66 20" stroke-width="2.6" stroke="'+t+'"/>',stabilizer:'<path stroke="'+t+'" stroke-width="6" d="M56 20H71M71 8V32M93 8V32M71 10Q81 4 93 10"/><path d="M67 8V32M89 8V32" stroke="#89c8c3" stroke-width="2"/>',needle:'<path d="M58 20L86 15M58 20L86 25" stroke-width="4" stroke="'+t+'"/><path d="M84 16C100 6 103 25 91 28" stroke="#fff"/>',hook:'<path fill="#d6d4c9" d="M46 14L77 18 77 22 46 26Z"/><path d="M77 20H93Q99 20 96 26L92 28" stroke="#eee" stroke-width="2.8"/>',clip:'<path d="M58 20L75 12H95M58 20L75 28H95" stroke="'+t+'" stroke-width="6"/>',scissors:'<path d="M58 20L94 7 91 12 61 22 92 28 97 33Z" fill="#e5e6e8"/>',catheter:'<path d="M55 20H73Q85 20 95 10" stroke="#82d8cd" stroke-width="3"/><path stroke="#ddd" stroke-width="4" d="M90 14L96 10"/>',probe:'<path stroke="#dde3e6" stroke-width="3" d="M61 20H94"/><circle fill="#def" cx="94" cy="20" r="3"/>',bag:'<ellipse cx="80" cy="20" rx="17" ry="12" stroke="#adced9" stroke-width="2" fill="#b6d1de55"/>',suction:'<rect x="53" y="15" width="41" height="10" fill="'+t+'"/>'};return'<svg viewBox="0 0 102 40" fill="none"><defs><linearGradient id="steel'+e+'" x2="0" y2="1"><stop stop-color="#818489"/><stop offset=".34" stop-color="#fffdf8"/><stop offset=".66" stop-color="#666970"/><stop offset="1" stop-color="#c2c5c8"/></linearGradient></defs><path d="M1 14H42V26H1" fill="#545760"/><path d="M1 17H40" stroke="#898d93" stroke-width="2"/><rect x="32" y="14" width="31" height="12" rx="3" fill="'+t+'"/><path d="M35 14V26M56 14V26" stroke="#34363a"/>'+i[n]+"</svg>"}function Ap(n){let e=z("#overlay"),t=e.getContext("2d"),i="#66ffdb",s="#a4d5ff";function r(l,c,f,u,d=2,h){t.beginPath(),t.arc(l,c,f,0,Math.PI*2),h&&(t.fillStyle=h,t.fill()),u&&(t.strokeStyle=u,t.lineWidth=d,t.stroke())}function a(l,c,f=1.5){t.beginPath();for(let u of l)t.lineTo(...u);t.strokeStyle=c,t.lineWidth=f,t.stroke()}function o(l,c,f,u,d=i){let[h,p]=n.screen(c),{width:x,height:g}=n.rect(),m=h+f,v=p+u;t.font="500 13px system-ui";let M=t.measureText(l).width+22;m-M/2<0||m+M/2>x||v<16||v>g-16||(a([[h,p],[h+f*.64,v],[m,v]],d,1.2),r(h,p,3,"#fff",1,d),t.beginPath(),t.roundRect(m-M/2,v-14,M,28,7),t.fillStyle="#0b1115ed",t.fill(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=d,t.fillText(l,m,v))}return(l,c,f,u,d)=>{let{width:h,height:p}=n.rect(),x=Math.min(devicePixelRatio,2);if((e.width!==Math.round(h*x)||e.height!==Math.round(p*x))&&(e.width=Math.round(h*x),e.height=Math.round(p*x),t.setTransform(x,0,0,x,0,0)),t.clearRect(0,0,h,p),l.done||u.hidden)return;if(t.lineCap="round",t.lineJoin="round",t.shadowColor="#0009",t.shadowBlur=4,l.free)return vp(l,c,f,u,n.screen,t,a,o);let{step:g}=l;if(l.id){if(u.labels||u.demo&&g.phase===0)for(let m of l.tags)o(...m)}else(u.labels||u.demo&&g.kind==="identify")&&(o("\u809D\u810F",[-2.23,.48,.24],-84,-49),g.phase<4&&o("\u80C6\u56CA",Fe([-.13,.69,1.5],[-1.15,1.2,1.5],l.progress("lift")),-114,-34),l.progress("open")>.84&&(o("\u80C6\u56CA\u7BA1",Et(l.branch(0),.68),-94,61),o("\u80C6\u56CA\u52A8\u8109",Et(l.branch(1),.71),56,-64),o("\u4E3B\u80C6\u7BA1 \xB7 \u4FDD\u62A4",Qa[2],110,42,"#ffb190")));if(u.guide&&!u.demo&&l.canSupport&&c[0].name===(l.supportTool||"grasp")&&(c.every(m=>m.tracked)||u.mode==="keyboard"||u.mode==="hybrid")&&!l.traction){let[m,v]=n.screen(l.supportPoint);r(m,v,16,i,1.5,"#0519176e"),t.save(),t.font="600 12px system-ui",t.textBaseline="middle",t.textAlign="center",t.fillStyle=i,t.fillText("L",m-23,v),t.restore()}if(u.guide&&!u.demo&&!l.searching&&g.kind!=="identify"){let[m,v]=n.screen(l.target),y=ct(l.target,c[f].pos)<.29&&g.side===f?i:"#fff";if(l.sewing&&l.stitchStage===2&&!l.assisted){let S=l.supportPoint,[T,_]=n.screen(S),w=n.screen([S[0]-.65,S[1]-.1,S[2]+.08]);t.setLineDash([5,5]),a([[T,_],w],i,2),t.setLineDash([]);let R=Math.atan2(w[1]-_,w[0]-T);t.save(),t.translate(...w),t.rotate(R),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}if(g.path.length>1){let S=l.path,T=[l.target,...S.filter((C,I)=>I/(S.length-1)>l.fraction)].map(n.screen);t.setLineDash([4,7]),t.lineDashOffset=-d*13,a(T,"#cefff5dc",1.8),t.setLineDash([]);let _=l.sewing&&l.stitchStage===1?Math.min(6,T.length-1):T.length-1,[w,R]=T[_],[A,F]=T[_-1]||[m,v],D=Math.atan2(R-F,w-A);t.save(),t.translate(w,R),t.rotate(D),a([[-9,-6],[0,0],[-9,6]],i,2.3),t.restore()}let b=2+2*Math.cos(d*4);r(m,v,17+b,i+"90",1.25,"#29b59f28"),r(m,v,12,y,2),r(m,v,2.6,null,0,i),g.hold&&l.fraction&&(t.beginPath(),t.arc(m,v,16,-Math.PI/2,(l.fraction*2-.5)*Math.PI),t.strokeStyle=i,t.lineWidth=4,t.stroke())}c.forEach((m,v)=>{if(!m.tracked&&!(u.guide&&!u.demo&&(u.mode==="keyboard"||u.mode==="hybrid"&&!v)))return;let[M,y]=n.screen(m.pos);r(M,y,m.closed?6:10,v?s:i,2.2,"#080d1466"),r(M,y,2,null,0,"white")})}}var Wi=n=>Math.round(100*n)+"%",so=n=>n?"\u53F3":"\u5DE6",un=(n,e)=>{let t=z(n);t.textContent!==e&&(t.textContent=e)},Xg={locate:["\u6CBF\u524D\u964D\u652F\u9009\u9776\u533A","\u6CBF\u5FC3\u8868\u8840\u7BA1\u5411\u5FC3\u5C16\u6ED1\u52A8\u63A2\u9488\u3002\u8D8A\u8FC7\u4E2D\u6BB5\u540E\u81EA\u9009\u677E\u624B\u4F4D\u7F6E\uFF0C\u5F71\u54CD\u5DE5\u4F5C\u89D2\u5EA6\u4E0E\u5C40\u90E8\u640F\u52A8\u3002"],access:["\u7275\u5F00\u9884\u7F6E\u5FC3\u623F\u5165\u8DEF","\u5939\u4F4F\u5FC3\u623F\u7275\u5F15\u7EBF\u5411\u53F3\u4E0A\u62C9\u5F00\uFF0C\u5207\u6362\u5230\u623F\u5185\u9759\u6001\u672F\u91CE\u3002"],review:["\u89C2\u5BDF\u590D\u8DF3\u4E0E\u704C\u6CE8","\u63A2\u9488\u4ECE\u6807\u6CE8\u5904\u5411\u5FC3\u5C16\u65B9\u5411\u626B\u8FC7\uFF0C\u89C2\u5BDF\u5FC3\u8868\u8FD0\u52A8\u548C\u4FEE\u590D\u533A\u57DF\u3002"],dry:["\u6E05\u7406\u5FC3\u623F\u5207\u7F18","\u5DE6\u624B\u5438\u9664\u5207\u53E3\u9644\u8FD1\u7684\u79EF\u6DB2\uFF0C\u6DB2\u9762\u56DE\u843D\u540E\u677E\u5F00\uFF0C\u518D\u89C2\u5BDF\u590D\u8DF3\u3002"],expose:["\u7275\u5F00\u4E24\u4FA7\u7EC4\u7EC7","\u5206\u522B\u5939\u4F4F\u5DE6\u53F3\u4E24\u4FA7\u7684\u7EC4\u7EC7\u8FB9\u7F18\u5411\u5916\u62C9\u5F00\u3002\u4E24\u624B\u53EF\u540C\u65F6\u7275\u5F00\uFF0C\u4E5F\u53EF\u4EE5\u5148\u540E\u64CD\u4F5C\u3002"],stabilize:["\u653E\u7A33\u652F\u67B6\uFF0C\u6E38\u79BB\u6865\u6BB5","\u5C06\u5DE6\u4FA7\u7A33\u5B9A\u81C2\u5411\u53F3\u4E0B\u653E\u7A33\u3002\u5939\u4F4F\u6865\u6BB5\u7CFB\u5E26\u5411\u5DE6\u4E0B\u7275\u5F15\uFF0C\u89C2\u5BDF\u5C40\u90E8\u640F\u52A8\u3002"],open:["\u6CBF\u9776\u7BA1\u6253\u5F00\u5207\u53E3","\u53F3\u624B\u5939\u4F4F\u8840\u7BA1\u4E0B\u7AEF\u7684\u6697\u7EBF\uFF0C\u6CBF\u957F\u8F74\u5411\u53F3\u4E0A\u62D6\u5F00\u3002\u5DE6\u94B3\u53EF\u7275\u5F15\u652F\u6491\uFF0C\u504F\u79BB\u7BA1\u58C1\u4F1A\u51FA\u8840\u3002"],seat:["\u5C06\u6865\u6BB5\u79FB\u81F3\u5F00\u53E3","\u5939\u4F4F\u6865\u7AEF\u5411\u4E0B\u62D6\u5230\u5F00\u53E3\u4E2D\u592E\uFF0C\u6CE8\u610F\u4E24\u4FA7\u9519\u4F4D\u3002"],survey:["\u5206\u522B\u7275\u8D77\u524D\u540E\u53F6","\u7528\u63A2\u9488\u5939\u4F4F\u524D\u540E\u53F6\u6E38\u79BB\u7F18\uFF0C\u5206\u522B\u5411\u4E0A\u548C\u5411\u4E0B\u7275\u8D77\uFF0C\u89C2\u5BDF\u5C40\u90E8\u9686\u8D77\u3002"],anchor:["\u7275\u51FA\u9884\u7F6E\u7EBF\u73AF","\u5C06\u8171\u7D22\u7EBF\u73AF\u4ECE\u5DE6\u4E0B\u65B9\u7684\u56FA\u5B9A\u7AEF\u62C9\u5411\u540E\u53F6\u4E2D\u592E\u3002"],adjust:["\u8C03\u8282\u4E24\u6839\u7EBF\u5C3E","\u5206\u522B\u5939\u4F4F\u4E24\u6839\u7EBF\u5C3E\u5411\u5916\u62C9\u5F00\uFF0C\u4FDD\u6301\u4E24\u4FA7\u8BFB\u6570\u63A5\u8FD1\uFF0C\u7EA6\u5728\u6761\u5E26\u4E2D\u90E8\u677E\u5F00\u3002"],flow:["\u4F9D\u6B21\u677E\u5F00\u4E24\u6761\u963B\u65AD\u5E26","\u5148\u5C06\u9776\u7BA1\u4FA7\u7684\u84DD\u5E26\u5411\u5DE6\u4E0B\u62C9\uFF0C\u518D\u5411\u53F3\u4E0A\u677E\u5F00\u6865\u6BB5\u4FA7\u3002\u89C2\u5BDF\u543B\u5408\u53E3\u6E17\u6F0F\u3002"],saline:["\u5411\u74E3\u53E3\u6CE8\u6C34","\u53F3\u624B\u5C06\u6CE8\u6C34\u7BA1\u79FB\u5230\u74E3\u53E3\uFF0C\u6301\u7EED\u6309\u4F4F\u81F3\u6DB2\u9762\u5347\u8D77\u3002\u677E\u5F00\u540E\u89C2\u5BDF\u6B8B\u4F59\u95F4\u9699\u3002"],clear:["\u6E05\u9664\u6B8B\u4F59\u79EF\u6DB2","\u5DE6\u4FA7\u5438\u5F15\u5668\u5BF9\u51C6\u79EF\u6DB2\u6301\u7EED\u6309\u4F4F\uFF0C\u6DB2\u9762\u56DE\u843D\u540E\u677E\u5F00\u3002\u4ECD\u6709\u6E17\u6F0F\u53EF\u8FD4\u56DE\u8865\u7F1D\u3002"],close:["\u677E\u5F00\u4E24\u4FA7\u7275\u5F00\u7F18","\u5939\u4F4F\u4E24\u4FA7\u7275\u5F00\u7F18\uFF0C\u5206\u522B\u5F80\u4E2D\u95F4\u9001\u56DE\uFF0C\u677E\u5F00\u540E\u8FDB\u5165\u590D\u76D8\u3002"]};function qg(n,e){if(n.drainMode)return["\u5438\u5F15\u4E0E\u538B\u8FEB","\u5DE6\u624B\u6309\u4F4F\u79EF\u6DB2\uFF0C\u53F3\u624B\u53EF\u5939\u4F4F\u51FA\u8840\u5904\u3002V \u6362\u56DE\u6301\u9488\u94B3\u3002"];if(n.testing&&Gi(n))return n.test<1.3?["\u8D1F\u8377\u89C2\u5BDF","\u7B49\u5F85\u4E00\u4E2A\u5FC3\u52A8\u5468\u671F\uFF0C\u89C2\u5BDF\u5C40\u90E8\u6E17\u6F0F\u4E0E\u5F00\u5408\u3002"]:n.sealed?["\u590D\u67E5\u901A\u8FC7","\u6309 T \u6E05\u573A\uFF0C\u6216\u8FD4\u56DE\u4FEE\u590D\u533A\u8C03\u6574\u3002\u7ED3\u679C\u53EA\u53CD\u6620\u6A21\u62DF\u72B6\u6001\u3002"]:["\u4ECD\u6709\u8584\u5F31\u533A","\u6309\u53F3\u4E0B\u65B9\u8FD4\u4FEE\u952E\uFF0C\u539F\u6709\u9488\u811A\u4F1A\u4FDD\u7559\u3002\u590D\u67E5\u65F6\u53EF\u89C2\u5BDF\u6B8B\u4F59\u4FE1\u53F7\u3002"];if(!n.inSeam)return Xg[n.phase]||[ds[n.phase],"\u89C2\u5BDF\u5F53\u524D\u672F\u91CE"];let t=so(n.driver),i=so(n.support),s=n.working;if(n.phase==="closure"&&n.stage===0&&n.ties.length&&!n.mayContinue)return["\u7EE7\u7EED\u8865\u7F1D","\u5207\u53E3\u4ECD\u6709\u8584\u5F31\u533A\u57DF\u3002\u6CBF\u95F4\u9699\u8865\u7F1D\uFF0C\u6216\u7528 V \u5207\u6362\u5668\u68B0\u538B\u8FEB\u548C\u5438\u5F15\u3002"];if(n.stage===0)return[t+"\u94B3"+(n.pending.length?"\u7EED\u9488":"\u9009\u70B9\u8FDB\u9488"),(n.ties.length&&!n.pending.length?"\u53EF\u7EE7\u7EED\u8865\u7F1D\uFF0C\u6309 T \u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5\u3002":"")+"\u6309\u4F4F"+t+"\u94B3\uFF0C\u4EFB\u9009\u4E00\u4FA7\u8FB9\u7F18\u8DE8\u5411\u53E6\u4E00\u4FA7\u3002"+(e?"\u7A7F\u51FA\u540E\u5148\u4E0D\u8981\u677E\u5F00\u3002":"\u677E\u5F00\u7531\u53E6\u4E00\u94B3\u63A5\u9488\u3002")];if(n.stage===1)return s.b?n.hand[n.support]?.kind==="receive"?["\u4E24\u94B3\u5171\u540C\u6301\u9488","\u4FDD\u6301"+i+"\u94B3\u5939\u6301\uFF0C\u677E\u5F00"+t+"\u94B3\u3002"]:[i+"\u94B3\u63A5\u9488",e?"\u4FDD\u6301"+t+"\u94B3\u5939\u6301\uFF0C"+i+"\u94B3\u5728\u51FA\u9488\u5904\u5939\u4F4F\u540C\u4E00\u6839\u9488\uFF0C\u518D\u677E\u5F00"+t+"\u94B3\u3002F \u53EF\u627E\u56DE\u9732\u51FA\u7684\u9488\u7AEF\u3002":"\u677E\u5F00"+t+"\u94B3\uFF0C\u8F85\u52A9\u94B3\u4F1A\u63A5\u9488\u3002"]:["\u5F27\u9488\u7A7F\u884C","\u4FDD\u6301\u5939\u6301\uFF0C\u8D8A\u8FC7\u5BF9\u4FA7\u7EC4\u7EC7\u8FB9\u7F18\uFF0C\u7B49\u5F85\u9488\u5C16\u9732\u51FA\u3002"];if(n.stage===2)return[t+"\u94B3\u5411\u5916\u62BD\u7EBF","\u7528"+t+"\u94B3\u5939\u6301\u9488\u7AEF\u5411\u5916\u62C9\uFF0C\u62BD\u51FA\u957F\u7EBF\u540E\u677E\u624B\u3002\u53EF\u6309 N \u8FDE\u7EED\u7F1D\u4E0B\u4E00\u9488\u3002"];if(n.stage===3){let r=s.throws[0],a=r?(r.sign>0?"\u987A\u65F6\u9488":"\u9006\u65F6\u9488")+"\u4E00\u5708":"\u4E24\u5708";return[r?"\u53CD\u5411\u9501\u7ED3 \xB7 "+a:"\u8FDE\u7EED\u7F1D\u5408\u6216\u7ED5\u4E24\u5708",(r?"":"N \u7EED\u9488\u3002")+(e?"\u5148\u7528"+i+"\u94B3\u5939\u4F4F\u77ED\u5C3E\uFF0C":"\u77ED\u5C3E\u81EA\u52A8\u5939\u6301\uFF0C")+"\u7528"+t+"\u94B3\u5E26\u957F\u7EBF\u7ED5"+i+"\u94B3"+a+"\u3002"]}return["\u53CC\u7AEF\u5BF9\u62C9 \xB7 "+Wi(n.force),(e?"\u4E24\u624B\u540C\u65F6\u5411\u4E24\u4FA7\u62C9\u5F00":"\u6301\u7EBF\u94B3\u5411\u5916\u62C9\u5F00")+"\uFF0C\u5F20\u529B\u8FDB\u5165\u7EFF\u8272\u533A\u57DF\u540E\u677E\u624B\u3002\u8FC7\u5EA6\u7275\u62C9\u4F1A\u635F\u4F24\u7EC4\u7EC7\u3002"]}function Mp(n,e){let[t,i]=qg(n,e.demo||!n.assisted),s=n.working,r=n.state,a=n.route.indexOf(n.phase);un("#phaseId","\u5168\u7A0B\u81EA\u7531  /  "+String(a+1).padStart(2,"0")+"  /  "+n.route.length),un("#phaseName",ds[n.phase]),z("#segments").dataset.key!==n.phase&&(z("#segments").dataset.key=n.phase,z("#segments").innerHTML=n.route.map((f,u)=>'<span title="'+ds[f]+'" class="'+(u<=a?"filled":"")+'"></span>').join("")),un("#title",t),un("#hint",i),un("#taskMeta span",(e.demo?"\u53CC\u624B\u6F14\u793A":"\u81EA\u7531\u64CD\u4F5C")+" \xB7 "+(n.inSeam?so(n.driver)+"\u624B\u4E3B\u63A7":Wi(n.measure))),un("#inputHint",e.mode==="keyboard"?"\u7A7A\u683C / Enter \u5939\u6301 \xB7 F \u627E\u56DE\u5668\u68B0":e.mode==="camera"?"\u634F\u5408\u5939\u6301 \xB7 K \u6821\u51C6":e.mode==="hybrid"?"\u5DE6 \u7A7A\u683C \xB7 \u53F3 \u9F20\u6807 \xB7 F \u5B9A\u4F4D":"\u6309\u4F4F\u62D6\u52A8 \xB7 1 / 2 \u6362\u624B \xB7 F \u5B9A\u4F4D"),un("#score",n.all.length+n.pending.length+" \u9488"),un("#signalLabel",n.testing?"\u6B8B\u4F59\u4FE1\u53F7":n.inSeam?"\u5C40\u90E8\u8D34\u5408":"\u64CD\u4F5C\u8FDB\u5EA6"),un("#result",Wi(n.testing?n.residual:n.measure));let o="\u63A5\u9488 "+n.handoffs+" \u6B21\u3000\xB7\u3000\u7EBF\u7ED3 "+n.knots+" \u7EC4";n.phase==="adjust"?o="\u5DE6\u5C3E "+Wi(r.cordL)+"\u3000\xB7\u3000\u53F3\u5C3E "+Wi(r.cordR):n.phase==="flow"?o="\u9776\u7BA1 "+Wi(r.distal)+"\u3000\xB7\u3000\u6865\u6BB5 "+Wi(r.proximal):n.phase==="saline"?o="\u74E3\u53F6 "+Wi(n.sites[0].m.seal)+"\u3000\xB7\u3000\u6210\u5F62\u5E26 "+Wi(n.sites[1].m.seal):n.stage===3||n.stage===4?o="\u7ED5\u7EBF "+(Math.abs(s.angle)/xt).toFixed(1)+" / "+(s.throws.length?1:2)+" \u5708\u3000\xB7\u3000"+(s.throws.length?"\u9501\u7ED3":"\u9996\u7ED3"):n.stage===2?o=so(n.driver)+"\u94B3\u63A5\u9488\u3000\xB7\u3000\u62BD\u7EBF "+Wi(s.take):n.pending.length&&(o="\u8FDE\u7EED\u7EBF "+n.pending.length+" \u9488\u3000\xB7\u3000\u5F85\u9501\u7ED3"),un("#opDetail",o),z("#continueLine").hidden=!n.inSeam,z("#continueLine").disabled=n.stage!==3||s.throws.length>0||Math.abs(s.angle)>.45,z("#remove").hidden=!n.inSeam,z("#remove").disabled=!s&&!n.pending.length&&!n.ties.length,un("#remove",s?"\u9000\u9488":n.pending.length?"\u64A4\u56DE\u672B\u9488":"\u62C6\u4E00\u7EC4\u7EBF"),z("#inspect").hidden=!(n.inSeam||n.testing),z("#inspect").disabled=!n.mayContinue,un("#inspect",{closure:"\u5168\u5FC3\u590D\u67E5",leaf:"\u8C03\u8282\u8171\u7D22",seam:"\u5206\u6BB5\u8BD5\u6D41",band:"\u6CE8\u6C34\u590D\u67E5"}[n.phase]&&!n.returnToTest?ds[n.route[a+1]]+" \xB7 T":n.testing?"\u6E05\u573A \xB7 T":"\u518D\u6B21\u590D\u67E5 \xB7 T"),z("#suck").hidden=!n.inSeam,un("#suck",n.drainMode?"\u6362\u56DE\u6301\u9488\u94B3":"\u5438\u5F15 \xB7 V");let l=n.testing||n.phase==="clear";z("#rework").hidden=!l&&n.phase!=="dry",un("#rework",n.phase==="dry"?"\u8FD4\u4FEE\u5207\u53E3":n.cor?"\u8FD4\u4FEE\u543B\u5408\u53E3":"\u8FD4\u4FEE\u74E3\u53F6"),z("#reband").hidden=z("#readjust").hidden=n.cor||!l,z("#tensile").hidden=z("#forceBox").hidden=!n.inSeam;let c=z("#workshop");c.dataset.phase!==n.phase&&(c.dataset.phase=n.phase),un("#phys",n.cor?r.foot>.78?"\u5C40\u90E8\u7A33\u5B9A":"\u5FC3\u8868\u640F\u52A8":n.stopped?n.closing?"\u5FC3\u623F\u5207\u7F18":"\u74E3\u53F6\u4FEE\u590D":"\u5FC3\u8868\u640F\u52A8"),n.closing&&un("#phys","\u5FC3\u623F\u5207\u7F18"),n.phase==="adjust"&&un("#phys","\u4E24\u4FA7\u7EBF\u5C3E"),e.mode==="camera"&&un("#camTip",t+" \xB7 \u5F20\u624B\u677E\u5F00\uFF0C\u634F\u5408\u5939\u6301")}function bp(n,e,t){if(!(e.demo||!e.labels)){if(n.inSeam){n.stage===1&&n.working.b&&n.hand[n.support]?.kind!=="receive"&&t(so(n.support)+"\u94B3\u63A5\u9488",n.catchPoint,n.support?83:-83,-53,"#ffd796"),n.stage===0&&!n.hand.some(Boolean)&&t({seam:"\u543B\u5408\u53E3",leaf:"\u540E\u53F6 P2",band:"\u6210\u5F62\u5E26",closure:"\u5FC3\u623F\u5207\u7F18"}[n.phase],n.m.point({u:.25,l:0,z:0}),-78,-55);return}if(n.testing&&Gi(n)&&!n.sealed){let i=n.sites.slice().sort((s,r)=>s.m.seal-r.m.seal)[0].m;t("\u8584\u5F31\u533A",i.point(i.weakest()),68,-41,"#ffd796");return}for(let i of n.handles){if(n.hand.some(a=>a?.grip?.id===i.id))continue;let s=i.point[0]<0?-71:71,r=n.phase==="close"?i.value<.15:i.value>.8;t(i.label,i.point,s,i.point[1]>.77?44:-44,r?"#8db5aa":"#9cffdf")}}}function Ep(n,e,t){document.body.classList.add("operation"),z("#segments").hidden=!1,z("#review").hidden=!1,z("#review").textContent="\u4E2D\u6B62\u590D\u76D8",z("#opDetail").hidden=!1,z("#guide span").textContent="\u8FB9\u7EBF",z("#freeHelp").innerHTML='<h3>\u5168\u7A0B\u81EA\u7531\u64CD\u4F5C</h3><div class="intro">\u7531\u7275\u5F00\u81F3\u6E05\u573A\uFF0C\u524D\u4E00\u9636\u6BB5\u7684\u9488\u811A\u3001\u7EC4\u7EC7\u53D7\u529B\u548C\u635F\u4F24\u4F1A\u4FDD\u7559\u3002\u5939\u4F4F\u6807\u6CE8\u7684\u7ED3\u6784\uFF0C\u6CBF\u7EC4\u7EC7\u65B9\u5411\u62D6\u52A8\u540E\u677E\u5F00\u3002F \u53EF\u5B9A\u4F4D\u975E\u7F1D\u5408\u5668\u68B0\u6216\u627E\u56DE\u9488\u7AEF\uFF0C\u843D\u9488\u70B9\u81EA\u884C\u51B3\u5B9A\u3002B \u9690\u85CF\u6807\u6CE8\uFF0CG \u9690\u85CF\u8FB9\u7EBF\u3002</div><div class="intro">\u53CC\u624B\u6A21\u5F0F\u4E0B\uFF0C\u4E00\u94B3\u7A7F\u8FC7\u7EC4\u7EC7\u5E76\u4FDD\u6301\u5939\u6301\uFF0C\u53E6\u4E00\u94B3\u5939\u4F4F\u9732\u51FA\u7684\u5F27\u9488\u3002\u539F\u94B3\u677E\u5F00\uFF0C\u7531\u63A5\u9488\u94B3\u5411\u5916\u62C9\u7EBF\u540E\u677E\u5F00\u3002\u9F20\u6807\u6A21\u5F0F\u81EA\u52A8\u63A5\u9488\u3001\u6362\u624B\u548C\u4EE3\u6301\u77ED\u5C3E\u3002N \u4FDD\u7559\u957F\u7EBF\u7EE7\u7EED\u4E0B\u4E00\u9488\u3002\u7ED3\u675F\u4E00\u7EC4\u65F6\uFF0C\u77ED\u5C3E\u94B3\u5939\u4F4F\u4E0D\u653E\uFF0C\u957F\u7EBF\u94B3\u7ED5\u4E24\u5708\uFF0C\u5BF9\u62C9\u81F3\u7EFF\u8272\u677E\u5F00\u3002\u518D\u53CD\u5411\u7ED5\u4E00\u5708\u3001\u5BF9\u62C9\u6536\u7D27\u3002Backspace \u9000\u9488\u6216\u62C6\u7EBF\u3002T \u8FDB\u5165\u4E0B\u4E00\u9636\u6BB5\uFF0CV \u5207\u6362\u5438\u5F15\u3002\u6570\u503C\u5747\u4E3A\u6A21\u62DF\u53CD\u9988\u3002</div>',z("#manual p:nth-of-type(2)").textContent="\u53CC\u624B\u952E\u76D8\u53EF\u4EE5\u5728\u4E3B\u94B3\u4FDD\u6301\u5939\u6301\u65F6\u6309 F\uFF0C\u8BA9\u7A7A\u95F2\u94B3\u79FB\u5230\u9732\u51FA\u7684\u9488\u7AEF\u3002\u6309\u4F4F\u7A7A\u95F2\u94B3\u7684\u5939\u6301\u952E\uFF0C\u518D\u653E\u5F00\u539F\u94B3\u3002",z("#manual p:nth-of-type(5)").textContent="\u4E24\u624B\u634F\u5408\u3001\u677E\u5F00\u53EF\u4EE5\u5148\u540E\u8FDB\u884C\uFF0C\u63A8\u8350\u5F00\u542F\u9501\u5B9A\u5DE6\u53F3\u624B\u3002\u5355\u624B\u6A21\u5F0F\u53EF\u8F85\u52A9\u63A5\u9488\u3002",z("#manual p:nth-of-type(7)").textContent="\u89C2\u770B\u6F14\u793A\u65F6\u53EF\u968F\u65F6\u63A5\u7BA1\u3002\u4E2D\u6B62\u590D\u76D8\u4F1A\u63D0\u524D\u7ED3\u675F\u672C\u6B21\u7EC3\u4E60\u3002",Mn("#manual h3").slice(-1)[0].hidden=!0,Mn("#manual > p").slice(-2).forEach(s=>s.hidden=!0);let i=(s,r)=>z(s).onclick=()=>{n(),r(),e()};i("#continueLine",()=>t.more()),i("#inspect",()=>t.proceed()),i("#rework",()=>t.revise("leaf")),i("#reband",()=>t.revise("band")),i("#readjust",()=>t.revise("adjust")),i("#suck",()=>{t.drainMode=!t.drainMode}),i("#remove",()=>t.undo())}function Cp(n,e,t){let{spec:i,m:s}=n;if(!n.automation){let T=i.revision?[.49,.927]:Array.from({length:i.count},(_,w)=>(w+.5)/i.count);n.automation={plan:T,t:0,phase:0,from:t.map(_=>_.goal.slice()),retries:0}}let r=n.automation,a=(T,_,w=0,R=0)=>{let A=t[T];A.goal=_,A.wrist=w,A.depth=R,n.motion(T,_,w,R)},o=T=>{let _=t[T];_.closed=!0,n.down(T,_.goal,_.name,_.wrist,_.depth)},l=T=>{n.release(T),t[T].closed=!1},c=(T=r.phase+1)=>{r.t=0,r.phase=T,r.from=t.map(_=>_.goal.slice())},f=r.plan[n.demoIndex],u=i.both&&f>=.5?1:0;if(f==null){!n.test&&n.stage!==5&&n.examine(!0);for(let T=0;T<2;T++)a(T,Fe(r.from[T],n.topic.rest[T],pt(n.test/.85)));n.test>4.8&&(n.final=!0);return}let d=i.both?f*2-u:f,h=rt(d-.011,0,u),p=rt(d+.011,1,u),x=s.point(h),g=s.point(p),m=s.point(rt(s.norm(d+(s.loop?.047:.118)),0,u)),v=Je(m,-.103,.066,.11),M=[1.2,1.38,.48,1.32,1.18,2.5,1.34,.74,1.47];r.t+=e;let y=Y(r.t/M[r.phase]),b=pt(y),S=()=>{r.retries++,n.clearStitch();for(let T of t)T.closed=!1;r.retries>2&&(n.event("\u6F14\u793A\u672A\u80FD\u7A33\u5B9A\u5939\u6301\uFF0C\u8BF7\u624B\u52A8\u7EE7\u7EED",!0),n.final=!0),c(0)};if(r.phase===0){if(a(0,Fe(r.from[0],m,pt(y*1.4)),-.39*b),a(1,Je(Fe(r.from[1],x,b),0,0,.28*Math.sin(y*Math.PI)),.36*b),y>.76&&!t[0].closed&&o(0),y===1){if(o(1),n.stage!==1)return S();c()}}else if(r.phase===1){a(0,v,-.39+.21*b);let T=Fe(x,g,b);if(a(1,Je(T,0,0,-.138*Math.sin(Math.PI*b)),.36+1.08*b),y===1){if(l(1),n.stage!==2)return S();c()}}else if(r.phase===2)a(1,Fe(r.from[1],n.strandEnd,b),1.44*(1-b)),y===1&&(o(1),c());else if(r.phase===3){if(a(1,Je(g,.85*b,.19*b,.32*b),-.42*b),a(0,Fe(v,m,b),.63*b),y===1){if(l(1),l(0),n.stage!==3)return S();c()}}else if(r.phase===4){let T=n.leftTail;a(0,Fe(r.from[0],T,pt(y*2)),.21*b),y>=.51&&!t[0].closed&&(o(0),o(1)),t[0].closed&&a(1,Fe(r.from[1],Je(T,.41,0,.04),pt((y-.51)/.49))),y===1&&(r.winding=(n.demoIndex%2?-1:1)*xt-n.working.angle,c())}else if(r.phase===5){let T=n.leftTail,_=r.winding*b;if(a(0,T,-.22*Math.cos(_)),a(1,Je(T,.41*Math.cos(_),.355*Math.sin(_),.074+.078*Math.sin(_)),.72*Math.sin(_)),y===1){if(n.stage!==4)return S();c()}}else if(r.phase===6){let T=n.leftTail;if(a(0,Je(T,-.338*b,-.09*b,.068*b),-.22-.43*b),a(1,Je(T,.41+.389*b,.073*b,.105*b),.47*b),y===1){let _=n.ties.length;if(l(1),l(0),n.ties.length!==_+1)return S();n.demoIndex++,r.retries=0,n.demoIndex===r.plan.length&&n.pool>.12?(n.demoIndex--,t[0].name="suction",c(8)):c()}}else r.phase===7?(a(0,Je(r.from[0],-.16*b,.07*b,.28*b)),a(1,Je(r.from[1],.15*b,.14*b,.17*b)),y===1&&c(0)):r.phase===8&&(a(0,Fe(r.from[0],n.poolPoint,pt(y*2.8))),y>.32&&!t[0].closed&&o(0),y===1&&(l(0),t[0].name="grasp",n.demoIndex++,c()))}var{sin:zt,cos:hn,exp:Us,PI:ro}=Math,Fn=[.68,2.18,3.9,5.36],Un=(n,e=1)=>[.17+e*(.98*hn(n)-.16*zt(n)),.03+e*(.79*zt(n)+.107*hn(n)),.45+.042*zt(3*n)],Rp=n=>pt((n-.53)/.47);function Al(n,e){return n.stitchIndex>e?.8:n.stitchIndex<e?0:n.loads.force}function Bu(n){let e=n.progress("unroll"),t=1-e,i=Et(n.steps.find(p=>p.kind==="unroll").path,e),s=Fn.map((p,x)=>Al(n,x)),r=Math.hypot(...n.shift),a=.11*n.recoil+.019*n.drift+.14*(n.mainStep.kind==="pressure"?n.progress("pressure"):0),o=n.residual("gap"),l=n.incident?.site.angle??0,c=n.sewing?Fn[n.stitchIndex]:0,{contact:f,force:u,shear:d}=n.loads,h=n.sewing&&n.stitchStage===0;return(p,x)=>{let g=.029*zt(3*p+.53)+.016*zt(5*p-1.4)+.007*hn(12*p),m=Un(p,x*(1.22+g*x*x)),v=m[0]-.17,M=m[1]-.03,y=0,b=0,S=0;for(let C=0;C<4;C++){if(!s[C])continue;let I=p-Fn[C],U=s[C]*Us(32*(hn(I)-1)-11*(x-.94)**2)*x;y+=U,b+=U*.027*hn(35*I-4*x),S+=U*.062}let T=p-c,_=n.sewing?Us(48*(hn(T)-1)-35*(x-.864)**2)*x:0,w=_*(.071*u-.032*f),R=_*((h?.169:.071)*u-.082*f+.048*u*hn(49*T-8*x)+.086*f*zt(21*T)),A=Us(-((v+.77)**2+M*M)*3.45)*Y(1-y),F=t*(.19*hn(v*11+1.6*M)+.08*zt(7*v))+e*(.018*zt(5*p+2*x)+.009*hn(19*p+5*x+zt(8*p)))*x*x,D=.037*_*(u+f)*hn(42*T+7*x+zt(9*T));return[i[0]+v*(.19+.81*e+S+w)+n.shift[0]*A-d*_*M,i[1]+M*(.63+.37*e+S+w)+n.shift[1]*A+d*_*v,i[2]+.08+o*.26*x**4*Us(36*(hn(p-l)-1))+F+D+R+(n.sewing?n.sheet.sample(p,x):0)+.027*zt(4*v+9*M)+a*(1-x*x)-.135*x*x-.069*y+b+.043*zt(9*p)*x**4*(1-y)+(n.shift[2]+r*(.17+.11*zt(25*M+7*v)))*A]}}function Ns(n,e,t){let i=Un(n,e),s=Fn.reduce((f,u,d)=>f+Al(t,d)*Us(26*(hn(n-u)-1)),0),r=Us(-9*(e-1.18)**2),a=t.sewing?Us(50*(hn(n-Fn[t.stitchIndex])-1)-59*(e-1.345)**2):0,{contact:o,force:l,shear:c}=t.loads;return i[2]+=a*(.148*l-.072*o+.04*l*zt(33*n)+(t.sewing?.47*t.sheet.sample(n,.98):0)),i[0]-=a*c*zt(n)+.089*s*r*hn(n),i[1]-=.089*s*r*zt(n)-a*c*hn(n),i[2]+=r*(.042*t.recoil-.045*s+.016*t.drift*zt(n*3)),i}function Pp(n,e){let t=Fn[e],i=Bu(n)(t,.855),s=Ns(t,1.39,n);s[2]+=.124;let r=[];for(let a=0;a<=6;a++){let o=a/6,l=Fe(i,s,o);l[0]-=.055*zt(ro*o)*zt(t),l[1]+=.055*zt(ro*o)*hn(t),l[2]+=.052-.181*zt(ro*o),r.push(l)}for(let a=1;a<=6;a++){let o=a/6;r.push([s[0]+.68*o*hn(t)-.27*o*o*zt(t),s[1]+.68*o*zt(t)+.27*o*o*hn(t),s[2]+.052+.62*o])}return r}var Xi=class{constructor(e=24){this.n=e}solve(e,t,i,s,r=!1){let a=this.n;(!this.p||r||ct(e,this.p[0])>.45||ct(t,this.p[a])>.55)&&(this.p=Array.from({length:a+1},(u,d)=>{let h=d/a,p=Fe(e,t,h);return p[1]-=.56*i*zt(ro*h),p[2]+=.46*i*zt(ro*h),p}),this.old=this.p.map(u=>u.slice()));let{p:o,old:l}=this,c=(ct(e,t)+i)/a,f=Math.max(1,Math.ceil(s*90));for(let u=0;u<f;u++){let d=s/f;for(let h=1;h<a;h++)for(let p=0;p<3;p++){let x=o[h][p];o[h][p]+=(x-l[h][p])*Us(-7*d)+(p===1?-5.7:p===2?-1.6:0)*d*d,l[h][p]=x}o[0]=e.slice(),o[a]=t.slice();for(let h=0;h<14;h++)for(let p=0;p<a;p++){let x=h%2?a-1-p:p,g=o[x],m=o[x+1],v=Math.hypot(g[0]-m[0],g[1]-m[1],g[2]-m[2])||1e-7,M=(1-c/v)*(x===0||x===a-1?1:.5);for(let y=0;y<3;y++){let b=(m[y]-g[y])*M;x>0&&(g[y]+=b),x+1<a&&(m[y]-=b)}if(x>0){let y=.76-.23*Y(Math.hypot(g[0]-.17,g[1]-.03)-.76);g[2]=Math.max(g[2],Math.min(y,e[2]+x*c*.65,t[2]+(a-x)*c*.65))}}}return o}};var{sin:xr,cos:Dp,PI:ao,hypot:Fp}=Math,Ip=n=>n.slice(0,2),Up=[3.75,3.95,2.65];function ms(n){let e=Un(Fn[n],1.125);return e[2]=1.11,e}function Lp(n,e){let[t,i,s]=ms(n),r=e*2*ao;return[t+.41*Dp(r),i+.36*xr(r),s+.092*xr(r-.8)+.12*e]}function _r(n,e){let[t,i,s]=ms(n);return[t-.235-.65*e,i-.04-.1*e,s-.07+.08*e]}function Np(n){let e=n.stitchIndex;if(n.stitchStage===0)return Pp(n,e);if(n.stitchStage===1)return Array.from({length:41},(r,a)=>Lp(e,a/40));let[t,i,s]=ms(e);return[Lp(e,1),[t+.76,i+.05,s+.12],[t+1.11,i+.12,s+.16]]}function kp(n,e){let t=n.path.map(Ip),i=Ip(e),s=t.length-1;if(n.stitchStage===1){let[r,a]=ms(n.stitchIndex),o=Math.atan2((i[1]-a)/.36,(i[0]-r)/.41),l=o-(n.orbitAngle??n.fraction*2*ao);n.orbitAngle=o;let c=Math.atan2(xr(l),Dp(l));if(c<=0||c>.86)return;let f=Math.max(0,Math.floor(n.fraction*s)-2),u=Math.min(s,Math.ceil(n.fraction*s)+6),d=bi(i,t.slice(f,u+1)),h=(f+d.t*(u-f))/s;d.distance<.182&&h-n.fraction<.14&&(n.fraction=Math.max(n.fraction,h)),n.fraction>.94&&ct(i,t[s])<.103&&(n.fraction=1)}else{let r=bi(i,t),a=n.stitchStage===2;if(r.distance<(a?.24:.265)&&r.t-n.fraction<.42){let o=Math.max(n.fraction,r.t);o>.78&&ct(i,t[s])<.103&&(o=1),a&&!n.assisted&&(o=Math.min(o,n.leftPull)),n.fraction=o}}}var oo=class{force=0;velocity=0;contact=0;shear=0;pullX=0;pullY=0;lift=0;step(e,t,i,s){let r=e.fraction,a=e.stitchStage,o=e.sewing&&(e.held||e.playing),l=a===0?.53*pt((r-.48)/.52):a===1?.21+.1*xr(ao*r):.24+.76*pt(r),c=ms(e.stitchIndex),f=s?.pos||e.target,d=a===2&&o&&!e.needsLeft?Y((ct(i,f)-.73)/1.14):0,h=a===0?Y((ct(f,c)-.51)/.75):d,p=o&&!e.needsLeft?Y(.73*l+.27*h):0,x=f[0]-c[0],g=f[1]-c[1],m=p/Math.max(.35,Fp(x,g)),v=s?.roll||0,M=1-Math.exp(-18*t);this.pullX+=(x*m-this.pullX)*M,this.pullY+=(g*m-this.pullY)*M,this.lift+=(p*Y((f[2]-.73)*1.6)-this.lift)*M;let y=o&&a===0?xr(ao*Y(r*1.88)):0,b=Math.ceil(t*150);for(let S=0;S<b;S++){let T=t/b;this.velocity+=T*(350*(p-this.force)-25*this.velocity),this.force=Y(this.force+T*this.velocity,0,1.08),this.contact+=(y-this.contact)*(1-Math.exp(-26*T));let _=o?(a===1?xr(r*ao*2)*.065:0)+.054*xr(v)*(y+p):0;this.shear+=(_-this.shear)*(1-Math.exp(-15*T))}}};function Op(n,e,t){let s=Et(n,e),r=Et(n,Math.min(1,e+.0125)),a=r[0]-s[0],o=r[1]-s[1],l=Fp(a,o);return l<1e-6?null:Et(n,e+Math.min(.05,t*.0125/l))}var zu=[{left:"KeyA",right:"KeyD",up:"KeyW",down:"KeyS",close:"Space",ccw:"KeyQ",cw:"KeyE",in:"KeyZ",out:"KeyX"},{left:"ArrowLeft",right:"ArrowRight",up:"ArrowUp",down:"ArrowDown",close:"Enter",ccw:"KeyJ",cw:"KeyL",in:"KeyU",out:"KeyI"}];function Bp({scope:n,c:e,arms:t,opts:i,setGoal:s,press:r,release:a,takeOver:o}){let l=new Set,c=p=>i.mode==="keyboard"||i.mode==="hybrid"&&p===0,f=new Map(zu.flatMap((p,x)=>Object.values(p).map(g=>[g,x]))),u=(p,x)=>{let g=f.get(p);return g===void 0||!c(g)?!1:(x&&i.demo&&o(),x?l.add(p):l.delete(p),zu[g].close===p&&(x?r(g):a(g)),!0)},d=(p,x)=>Number(l.has(p))-Number(l.has(x));function h(p,x){if(l.size)for(let[g,m]of zu.entries()){if(!c(g))continue;let v=t[g],M=!l.has("ShiftLeft")&&!l.has("ShiftRight"),y=d(m.right,m.left),b=d(m.up,m.down),S=d(m.out,m.in),T=d(m.cw,m.ccw),_=M?1:.37;if(T&&(v.wrist=Y((v.wrist||0)+T*p*2.5*_,-2.8,2.8)),!y&&!b&&!S)continue;let w=Math.min(p,.045)*_,R=Math.hypot(y,b)||1;if(!g&&e.sewing&&e.stitchStage===2&&e.traction&&i.guide){let H=(e.supportPoint[0]-v.goal[0])/.65;s(0,_r(e.stitchIndex,Y(H-y*w*2.5)),!0);continue}let F=!e.free&&x===g&&e.held&&!e.step.hold&&i.guide&&ct(v.goal,e.target)<.42&&e.path;if(F&&F.length>1&&!S&&(y||b)){let H=Et(F,Math.min(1,e.fraction+.0125)),[Z,X]=n.screen(e.target),[q,ne]=n.screen(H),_e=Math.hypot(q-Z,ne-X);if(((q-Z)*y+(X-ne)*b)/(_e*R)>.45){let Oe=Op(F,e.fraction,w*(e.sewing?1.41:1.84));Oe&&s(g,Oe,!0)}continue}let[D,C]=n.screen(v.goal),I=n.rect(),U=I.height*.52*w/R;v.depth=Y(v.depth+S*1.4*w,-.67,.93);let N=(e.free?e.target[2]:e.canSupport&&!g?e.supportPoint[2]:g===e.step.side?e.target[2]:1.1)+v.depth;s(g,n.world(Y(D+y*U,13,I.width-13),Y(C-b*U,13,I.height-13),N),!0)}}return{tick:h,owns:c,key:u,clear(){l.clear()},modifier(p,x){x?l.add(p):l.delete(p)}}}var{sin:El,cos:lo,exp:Cl,PI:Yg,floor:Vu}=Math,$t=96,ks=12,Rl=$t*(ks+1),Pl=Yg*2,Il=class{h=new Float32Array(Rl);speed=new Float32Array(Rl);push=new Float32Array(Rl);pin=new Float32Array($t);constructor(e){this.sites=e,this.basis=e.map(t=>Array.from({length:$t},(i,s)=>{let r=s*Pl/$t-t;return[Cl(38*(lo(r)-1)),El(r),lo(19*r)]}))}step(e,t,i,s,r){if(!s)return;let{h:a,speed:o,push:l,pin:c,basis:f}=this;for(let h=0;h<$t;h++){let[p,x,g]=f[e][h],m=h*Pl/$t,v=0;for(let _=0;_<e;_++)v+=f[_][h][0];c[h]=Y(v);let M=t.pullX*lo(m)+t.pullY*El(m),y=t.pullY*lo(m)-t.pullX*El(m),b=t.force,S=(r===0?.22:.1)*M+.088*t.lift,T=.055*b*g+y*x*.42;for(let _=1;_<=ks;_++){let w=_/ks,R=1.18*w*lo(m),A=.98*w*El(m),F=Cl(-9*((R+.77)**2+A*A)),D=p*Cl(-20*(w-.9)**2)*(S+b*.062+T),C=p*t.contact*Cl(-80*(w-.84)**2);l[h+_*$t]=D-.124*C+F*(.31*i[2]-.24*i[0])-.056*c[h]*w**5}}let u=Math.ceil(s*135),d=s/u;for(let h=0;h<u;h++){for(let p=1;p<=ks;p++)for(let x=0;x<$t;x++){let g=x+p*$t,m=a[g],v=a[x===0?g+$t-1:g-1]+a[x===$t-1?g-$t+1:g+1]-2*m,M=a[g-$t]+(p===ks?m:a[g+$t])-2*m,y=p>=ks-2?c[x]:0,b=525*v+342*M+191*(l[g]-m)-550*y*m;o[g]+=(b-18.5*o[g])*d}for(let p=$t;p<Rl;p++)a[p]=Y(a[p]+o[p]*d,-.18,.21)}}sample(e,t){let i=$t*(e/Pl-Vu(e/Pl)),s=Y(t)*ks,r=Vu(i),a=Math.min(ks-1,Vu(s)),o=a*$t+r,l=r===$t-1?o-$t+1:o+1,c=i-r,f=s-a,{h:u}=this;return(u[o]*(1-c)+u[l]*c)*(1-f)+(u[o+$t]*(1-c)+u[l+$t]*c)*f}};var{sin:Xt,cos:qi,PI:jn,exp:Os,sqrt:Zg}=Math;var Ti=n=>-.1+.14*Xt(4.7*n)+.036*Xt(14*n)+.013*Xt(32*n);function vr(n,e){let t=Xt(jn*n)**.54*(1.16+.92*n),i=.96-1.57*n+.09*Xt(jn*n),s=-2.34+4.04*n,r=1+.042*qi(3*e-3*n)+.027*Xt(6*e+4*n)+.011*qi(15*e+8*n),a=.086*Os(-(Xt((e-Ti(n))*.5)**2)*178),o=t*(r-a);return[i+o*Xt(e),s+.28*o*Xt(e),-.14+.76*o*qi(e)]}function wi(n){let e=vr(n,Ti(n));return e[2]+=.112,e}var Ll=wi(.545),Hu=[Ll[0]-.47,Ll[1],Ll[2]+.11],zp=[[-1.3,-.35,.95],[-.78,-.32,.98],[-.3,-.16,.97],[.16,.04,.76]];function Hn(n,e,t,i){let{opening:s,correction:r,tractionAmount:a,shift:o,drift:l=0}=i,c=2*n-1,f=Zg(Math.max(0,1-c*c)),u=Os(-c*c*10),d=t<0?.088*qi(3*jn*c)*f:0,h=t>0?1.04*f-.04:-1.24*f-.04+d,p=(1-r)*u*(1-s),g=-.018-.23*f+.119*Xt(4*c)+.034*Xt(11*c+.4)+t*(.65*s+.16*p)*f+(t<0?d*.91*s:0)-.022*t*f*(1-s),m=(t<0?Os(-((c+.15)**2)*12):0)*e*e,v=f*l*(.15*t*Xt(jn*e)+.067*qi(7*c+t)*e),M=.075*m*Math.hypot(...o)*qi(30*c+4*e);return[1.73*c+.083*f*Xt(jn*e)*Xt(3*c)+m*o[0],h+(g-h)*e+m*(a*.454+o[1]),.54+v+M+.15*qi(jn*c)*f+.09*Xt(jn*e)*f+e*f*(.24-.93*s)+.041*Xt(16*c+3*e+Xt(6*c))*f*(.25+e)+(t<0?.48*p*e*e:0)+m*(a*.307+o[2])]}var Gu=wi(.43),Bs=(n,e=1)=>[Gu[0]+.162*e*qi(n),Gu[1]+.236*e*Xt(n),Gu[2]+.137+.047*Xt(n)],Fl=[[-.62,2.27,.36],[-.91,1.73,.88],[-.84,1.14,1.32],[-.64,.36,1.39],[-.33,-.5,1.4],Bs(Math.PI,.28)],Ul=n=>[1.75*qi(n),1.15*Xt(n)-.04-.1*Xt(n)**2,.69-.095*qi(2*n)+.048*Xt(3*n)];function Wu(n){return n==="coronary"?[ht(0,"apex","probe",1,"\u8DDF\u968F\u5FC3\u5C16","\u53F3\u4FA7\u63A2\u9488\u70B9\u9009\u5FC3\u5C16\uFF0C\u89C2\u5BDF\u5B83\u968F\u5FC3\u640F\u79FB\u52A8\u3002",[vr(.055,.18)],2.1),ht(0,"lad","probe",1,"\u8FA8\u8BA4\u524D\u964D\u652F","\u627E\u5230\u524D\u5BA4\u95F4\u6C9F\u5185\u7684\u7EA2\u8272\u8840\u7BA1\uFF0C\u70B9\u9009\u5149\u5708\u3002",[wi(.71)],2.25),hi(0,"plaque","\u6BD4\u8F83\u72ED\u7A84\u4E0B\u6E38\u8840\u6D41",wi(.49),"\u5BF9\u7167\u9EC4\u8272\u72ED\u7A84\u533A\u4E0E\u8FDC\u7AEF\u793A\u610F\u6D41\u901F\u3002"),ht(1,"fix","stabilizer",0,"\u653E\u7F6E\u7A33\u5B9A\u5668","\u5DE6\u624B\u5728\u6807\u8BB0\u5904\u6309\u4F4F\uFF0C\u89C2\u5BDF\u5C40\u90E8\u640F\u52A8\u51CF\u5F31\u3002",[Hu],2.8,.68),ht(2,"trace","probe",1,"\u6CBF\u524D\u964D\u652F\u79FB\u52A8","\u53F3\u624B\u6309\u4F4F\u5E76\u6CBF\u8840\u7BA1\u62D6\u52A8\u3002\u5DE6\u624B\u53EF\u5FAE\u8C03\u652F\u6491\u4F4D\u7F6E\u3002",Array.from({length:12},(e,t)=>wi(.72-t*.036)),4.4),ht(2,"graft","grasp",1,"\u5F15\u5165\u6865\u8840\u7BA1","\u8FD1\u7AEF\u5DF2\u9884\u7F6E\u3002\u6CBF\u5FC3\u8868\u5C06\u6E38\u79BB\u7AEF\u62D6\u81F3\u72ED\u7A84\u4E0B\u6E38\u3002",Fl.slice(2),4.3),...["\u8DDF\u7AEF","\u4FA7\u7F18","\u8DBE\u7AEF","\u5BF9\u4FA7\u7F18"].map((e,t)=>ht(2,"pass"+t,"needle",1,"\u543B\u5408 \xB7 "+e,"\u6CBF\u6865\u8840\u7BA1\u4E0E\u51A0\u8109\u4EA4\u754C\u7684\u5F27\u7EBF\u8FDB\u9488\uFF0C\u5411\u5916\u62BD\u7EBF\u3002",Mi(i=>Bs(t*jn/2-.67+1.34*i,.72+.62*i)),3.32)),Ls(2,"bind","needle","\u6536\u62E2\u543B\u5408\u53E3",Bs(.5),"\u7275\u62C9\u5F20\u529B"),ht(3,"free","stabilizer",0,"\u79FB\u5F00\u7A33\u5B9A\u5668","\u5DE6\u624B\u4ECE\u5149\u5708\u5411\u5DE6\u62D6\u52A8\uFF0C\u89C2\u5BDF\u5FC3\u8868\u6062\u590D\u640F\u52A8\u3002",[Hu,[-1.1,.17,1.5],[-1.89,.41,1.78]],2.85),hi(3,"perfusion","\u68C0\u67E5\u543B\u5408\u53E3",Bs(.34),"\u89C2\u5BDF\u6865\u8840\u7BA1\u5145\u76C8\uFF0C\u68C0\u67E5\u6709\u65E0\u6E17\u6F0F\u3002",!0),ht(3,"runoff","probe",1,"\u590D\u67E5\u8FDC\u7AEF\u704C\u6CE8","\u6CBF\u4E0B\u6E38\u62D6\u52A8\uFF0C\u89C2\u5BDF\u6062\u590D\u640F\u52A8\u540E\u7684\u6D41\u5411\u3002",Mi(e=>wi(.4-.24*e)))]:n==="mitral"?[ht(0,"anterior","probe",1,"\u8FA8\u8BA4\u524D\u53F6 A2","\u4ECE\u5DE6\u623F\u4FA7\u89C2\u5BDF\u74E3\u53F6\u5F00\u5408\uFF0C\u70B9\u9009\u524D\u53F6\u4E2D\u6BB5\u3002",[[0,.7,.62]],2.8),ht(0,"prolapse","probe",1,"\u89C2\u5BDF\u540E\u53F6 P2","\u70B9\u9009\u540E\u53F6\u4E2D\u6BB5\uFF0C\u89C2\u5BDF\u6536\u7F29\u65F6\u7684\u9686\u8D77\u3002",[[0,-.71,.71]],2.6),ht(0,"scan","probe",1,"\u626B\u63CF\u540E\u53F6\u6247\u533A","\u4ECE\u4E00\u4FA7\u4EA4\u754C\u62D6\u81F3\u53E6\u4E00\u4FA7\uFF0C\u6BD4\u8F83 P1\u3001P2 \u548C P3 \u7684\u6D3B\u52A8\u3002",Mi(e=>[2.7*e-1.35,-.59-.18*Xt(e*jn),.74])),ht(1,"liftP2","grasp",0,"\u63D0\u8D77\u540E\u53F6\u8FB9\u7F18","\u6A21\u578B\u6682\u65F6\u505C\u640F\u3002\u5DE6\u624B\u6CBF\u6807\u8BB0\u5411\u4E0A\u7275\u5F15\u3002",[[-.27,-.72,.75],[-.27,-.46,.95],[-.28,-.22,1.11]],3.2),...[.47,.55].map((e,t)=>Ls(1,"chord"+t,"needle","\u8C03\u8282\u4EBA\u5DE5\u8171\u7D22 \xB7 "+(t+1)+"/2",[0,0,0],"\u8171\u7D22\u5F20\u529B",t?.58:.72)),ht(1,"ring","grasp",0,"\u653E\u7F6E\u6210\u5F62\u73AF","\u5DE6\u4FA7\u6CBF\u5F15\u5BFC\u7EBF\u5C06\u6210\u5F62\u73AF\u964D\u81F3\u74E3\u73AF\u5E73\u9762\u3002",[[-1.34,1.17,1.38],[-.66,.59,1.12],[0,0,.78]],3.27),...[0,1,2].map(e=>ht(1,"cinch"+e,"needle",1,"\u56FA\u5B9A\u6210\u5F62\u73AF \xB7 "+(e+1)+"/3","\u6CBF\u73AF\u6BB5\u7275\u5F15\u7F1D\u7EBF\uFF0C\u5B8C\u6210\u5206\u533A\u56FA\u5B9A\u3002",Mi(t=>Ul(jn*(e+t)*2/3)),3.48)),ht(2,"review","probe",1,"\u590D\u770B\u74E3\u53F6\u5BF9\u5408","\u5FC3\u640F\u6062\u590D\u3002\u6309\u4F4F\u524D\u53F6\u6807\u8BB0\u89C2\u5BDF\u4E00\u4E2A\u5468\u671F\u3002",[[0,.6,.7]],3.5,.95),hi(2,"leak","\u590D\u6D4B\u6536\u7F29\u671F\u53CD\u6D41",[0,-.21,1],"\u89C2\u5BDF\u74E3\u7F18\u4E4B\u95F4\u662F\u5426\u51FA\u73B0\u9006\u5411\u5C04\u6D41\u3002",!0),ht(2,"final","probe",1,"\u68C0\u67E5\u74E3\u53F6\u6D3B\u52A8","\u6CBF\u5BF9\u5408\u7EBF\u62D6\u52A8\uFF0C\u6BD4\u8F83\u5DE6\u53F3\u4E24\u4FA7\u3002",[[-1.03,-.18,.88],[0,-.23,.97],[1.08,-.14,.78]],3.26)]:n!=="septum"?Xd(n):[ht(0,"rim","probe",1,"\u8FA8\u8BA4\u7F3A\u635F\u8FB9\u7F18","\u4ECE\u53F3\u623F\u4FA7\u89C2\u5BDF\uFF0C\u70B9\u9009\u7F3A\u635F\u7684\u4E0A\u7F18\u3002",[Un(1.66)],2.15),...[0,1].map(e=>ht(0,"boundary"+e,"probe",1,"\u6D4B\u7ED8\u7F3A\u635F \xB7 "+(e?"\u4E0B\u7F18":"\u4E0A\u7F18"),"\u6CBF\u7F3A\u635F\u8FB9\u7F18\u62D6\u52A8\uFF0C\u6838\u5BF9\u53EF\u8986\u76D6\u7684\u8303\u56F4\u3002",Mi(t=>Un((t+e)*jn,1.1)),3.6)),ht(1,"unroll","grasp",0,"\u5411\u53F3\u5C55\u5F00\u8865\u7247","\u5DE6\u624B\u4ECE\u6298\u53E0\u8FB9\u7F18\u5411\u53F3\u62D6\u52A8\uFF0C\u8986\u76D6\u4E2D\u592E\u7F3A\u635F\u3002",zp,3.8),...Fn.map((e,t)=>ht(2,"stitch"+t,"needle",1,"\u56FA\u5B9A\u8865\u7247 \xB7 "+(t+1)+"/4","\u5DE6\u624B\u7275\u5F15\u8865\u7247\uFF0C\u53F3\u624B\u634F\u5408\u6216\u6309\u4F4F\u9F20\u6807\uFF0C\u6CBF\u5F27\u7EBF\u5411\u5916\u62D6\u81F3\u7BAD\u5934\u3002",Array.from({length:13},(i,s)=>Un(e,.995+s*.08)),3.75)),Ls(3,"pressure","probe","\u8865\u7247\u8D1F\u8377\u6D4B\u8BD5",Un(1.37,1.18),"\u6A21\u62DF\u8D1F\u8377",.65),hi(3,"shunt","\u68C0\u67E5\u6B8B\u4F59\u5206\u6D41",Un(.5,1.12),"\u68C0\u67E5\u56FA\u5B9A\u70B9\u4E4B\u95F4\u7684\u6D41\u52A8\u4FE1\u53F7\u3002",!0),ht(3,"margin","probe",1,"\u590D\u67E5\u8865\u7247\u4E0B\u7F18","\u6CBF\u8865\u7247\u8FB9\u7F18\u68C0\u67E5\u8D34\u5408\u60C5\u51B5\u3002",Mi(e=>Un(jn+e*jn,1.23)))]}var Dl=class extends Ds{constructor(e){super(),this.id=e,this.topic=sa[e],this.steps=Wu(e),this.firstStitch=this.steps.findIndex(t=>t.kind==="stitch0"),this.bpm=72,this.speed=1,this.assisted=!0,this.reset()}reset(e=0){super.reset(),this.id&&(this.start=e,this.index=this.steps.findIndex(t=>t.phase===e),this.stitchStage=0,this.leftPull=0,this.playing=!1,this.loads=new oo,this.id==="septum"&&(this.sheet=new Il(Fn)),this.cycle=.54,this.compare=!1,this.beat=0,this.late=0,this.flow=0,this.transport=0,this.eddy=0,this.drift=0,this.recoil=0,this.velocity=0,this.shift=[0,0,0],this.stable=this.progress("fix"),this.opening=this.id==="mitral"&&e===1?.42:1)}get done(){return this.index>=this.steps.length}get step(){return this.interruption||this.mainStep}get mainStep(){return this.steps[Math.min(this.index,this.steps.length-1)]}progress(e){let t=this.steps.findIndex(s=>s.kind===e);if(t<0||t>this.index)return 0;if(t<this.index)return 1;let i=this.incident?.saved??this.fraction;return this.mainStep.tune?Y(i/this.mainStep.center):e.startsWith("stitch")?[.5*i,.5+.3*i,.8+.2*i][this.stitchStage]:i}get anchor(){return Ll.map((e,t)=>e+this.shift[t])}get stopped(){return this.id==="mitral"&&this.step.phase===1||this.id==="aortic"&&[1,2].includes(this.step.phase)}get correction(){return this.compare&&this.step.kind==="review"?0:(.36*this.progress("chord0")+.36*this.progress("chord1")+.28*this.progress("cinch2"))*(1-.69*this.residual("valve"))}residual(e){return this.incident?.key===e?this.incident.source:0}get graft(){return this.progress("bind")*(1-.73*this.residual("seam"))}get lumen(){return .27+.23*this.progress("expand")+.5*this.progress("deploy")-.23*this.residual("mesh")-.12*this.residual("mural")}isolation(e){let t=e===this.incident?.site.side?.18*this.residual("wave"):0;return[0,1,2,3].reduce((i,s)=>i+this.progress(Ja(e,s)),0)/4-t}get tractionAmount(){return this.stopped?this.progress("liftP2")*(1-this.correction):0}get canSupport(){return!this.incident&&!this.done&&(this.id==="coronary"&&this.step.phase===2||this.step.kind.startsWith("chord")||this.step.kind.startsWith("stitch"))}get stitchIndex(){return this.index-this.firstStitch}get sewing(){return this.step.kind.startsWith("stitch")&&!this.done}get supportTool(){return this.topic.left}get supportPoint(){return this.id==="coronary"?Hu:this.id==="mitral"?Hn(.414,.94,-1,this).map((t,i)=>t-this.shift[i]*.64):this.sewing&&this.stitchStage?_r(this.stitchIndex,0):[-.6,-.02,.8]}tension(e,t,i){this.sewing&&this.stitchStage?(ct(e,this.supportPoint)>1.25&&(this.traction=!1),this.leftPull=this.traction?Y((this.supportPoint[0]-e[0])/.54):0,this.shift=this.shift.map(s=>s*Os(-t*15))):super.tension(e,t),this.sewing&&(this.loads.step(this,t,e,i),this.sheet.step(this.stitchIndex,this.loads,this.shift,t,this.stitchStage))}get paired(){return this.challenge&&this.canSupport&&(this.step.kind.startsWith("pass")||this.step.kind.startsWith("chord")||this.step.kind==="bind"||this.sewing)}get needsLeft(){return(this.sewing&&this.stitchStage>0||this.paired)&&!this.assisted&&!this.traction}nextStage(){return this.traction=!1,this.leftPull=0,this.held=!1,this.fraction=0,this.stitchStage++,this.stitchStage===3?(this.stitchStage=0,this.loads=new oo,this.advance(this.playing)):{transition:!0}}stepTime(e){this.sewing&&this.stitchStage===2&&!this.playing&&(!this.held||this.needsLeft)&&(this.fraction*=Os(-e*4.2),this.fraction<.01&&(this.fraction=0)),this.stopped||(this.cycle=(this.cycle+this.bpm*e*this.speed/60)%1),this.beat=this.stopped?0:hs(this.cycle),this.late=this.stopped?0:hs(this.cycle-.047),this.drift=this.beat-this.late,this.flow=ip(this)*(1-.58*this.residual("bleed")),this.transport+=e*this.speed*(this.bpm/72)*this.flow,this.stopped||(this.eddy+=e*this.speed*(.13+Math.abs(this.flow)));let t=Math.ceil(e*120);for(let i=0;i<t;i++)this.velocity+=(470*(this.beat-this.recoil)-36*this.velocity)*e/t,this.recoil+=this.velocity*e/t;this.opening+=((this.stopped?.42:1-pt(this.beat*1.62))-this.opening)*(1-Os(-e*46)),this.stable=this.progress("fix")*(1-this.progress("free"))}pose(e){return yl(e,this.beat,this.anchor,this.stable,this.late)}get path(){let{kind:e,path:t}=this.step;if(this.id==="coronary"&&!this.incident&&!["fix","free"].includes(e))return t.map(i=>this.pose(i));if(e==="anterior"||e==="review")return[Hn(.5,.31,1,this)];if(e==="prolapse")return[Hn(.5,.63,-1,this)];if(e==="liftP2"){let i=Hn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:0,shift:[0,0,0]}),s=Hn(.414,.94,-1,{opening:.42,correction:0,tractionAmount:1,shift:[0,0,0]});return[i,[i[0],(i[1]+s[1])*.5,(i[2]+s[2])*.5],s]}return e==="rim"?[Ns(1.66,1.03,this)]:this.sewing?Np(this):e.startsWith("chord")?[Hn(e==="chord0"?.47:.55,.9,-1,this)]:t}get target(){let e=this.path;return e.length===1?e[0]:Et(e,this.fraction)}press(e,t,i,s=!1){if(this.done||this.held)return{};this.started=!0;let r=ct(e,this.target);return!this.incident&&i==="needle"&&r<.69&&e[2]<this.target[2]-.265?di(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):this.needsLeft?{message:this.sewing&&this.stitchStage?"\u5148\u7528\u5DE6\u94B3\u5939\u4F4F L \u5904\u7684\u77ED\u7EBF\u5C3E\uFF0C\u518D\u5408\u62E2\u53F3\u94B3":"\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\uFF0C\u518D\u64CD\u4F5C\u53F3\u624B"}:t!==this.step.side||i!==this.step.tool?this.fail("\u8BF7\u5207\u6362\u5230\u63A8\u8350\u5668\u68B0\uFF0C\u6309 F \u53EF\u5BF9\u51C6\u76EE\u6807"):ct(e,this.target)>(s?.39:.3)?this.fail("\u8BF7\u5C06\u5668\u68B0\u5C16\u7AEF\u79FB\u5230\u5149\u5708\u5185"):this.step.path.length===1&&!this.step.hold?this.advance():(this.orbitAngle=void 0,this.held=!0,{holding:!0})}move(e,t){if(!this.held||this.done)return{};if(this.needsLeft)return this.step.tune&&(this.fraction*=Os(-t*3)),{};if(this.sewing)return!this.stitchStage&&e[2]<this.target[2]-.49&&ct(e,this.target)<.86?di(this,"\u9488\u5C16\u8FC7\u6DF1",this.target,!0):(kp(this,e),this.fraction>=.995?this.nextStage():{});if(this.step.hold){if(ct(e,this.target)<.48&&(this.fraction=Y(this.fraction+t/this.step.hold)),this.step.tune)return this.fraction>=1?this.up():{}}else{let i=this.path,s=bi(e,i);if(this.step.kind==="wire"){let r=bi(e.slice(0,2),i.map(o=>o.slice(0,2))),a=.64-.31*Os(-(((r.t-.52)/.21)**2));if(r.t>0&&r.t<1&&r.distance>a&&r.distance<a+.4)return di(this,"\u5BFC\u4E1D\u504F\u51FA\u7BA1\u8154",e,!0)}if(this.step.kind.startsWith("line")&&s.distance>.24)return s.distance>.43?(this.fit=Math.min(this.fit,.32),this.held=!1,{...this.fail("\u5BFC\u7BA1\u79BB\u5F00\u8868\u9762\uFF0C\u677E\u5F00\u540E\u4ECE\u65AD\u70B9\u91CD\u65B0\u8D34\u9760"),detached:!0}):{};s.distance<.51&&s.t-this.fraction<(i.length>9?.22:.54)&&(this.fraction=Math.max(this.fraction,s.t)),this.fraction>(i.length>9?.88:.62)&&ct(e,i.at(-1))<.13&&(this.fraction=1)}return this.fraction>=.995?this.advance():{}}get tags(){return this.searching?[]:this.incident?[[this.incident.name,this.incident.p,-86,-64]]:this.id==="aortic"?[["\u4E3B\u52A8\u8109\u6839\u90E8",[-1.55,.58,.57],-68,-54],[this.progress("seat")?"\u751F\u7269\u74E3":"\u74E3\u73AF",[1.26,-.41,.78],69,38]]:this.id==="pci"?[["\u8FD1\u7AEF",yn(.19),-63,-52],[this.progress("deploy")?"\u652F\u67B6":"\u6591\u5757",[.25,.39,.56],62,-55],["\u8FDC\u7AEF",yn(.82),49,48]]:this.id==="pvi"?[-1,1].flatMap(e=>[1,-1].map(t=>[(e<0?"\u5DE6":"\u53F3")+(t>0?"\u4E0A":"\u4E0B")+"\u80BA\u9759\u8109",[1.05*e,.65*t,.44],e*85,-t*36])):this.id==="coronary"?[["\u5DE6\u524D\u964D\u652F",this.pose(wi(.57)),123,35],["\u5FC3\u5C16",this.pose(vr(.057,.12)),94,4],["\u4E3B\u52A8\u8109",this.pose([-.33,1.99,.08]),-103,-20],["\u53F3\u5FC3\u5BA4",this.pose(vr(.59,-.7)),-93,54]]:this.id==="mitral"?[["\u524D\u53F6 A2",Hn(.5,.32,1,this),98,-49],["\u540E\u53F6 P2",Hn(.5,.42,-1,this),-95,44],["\u74E3\u73AF",[1.68,.34,.48],82,-36]]:this.sewing?[]:[["\u623F\u95F4\u9694",[-1.5,1,.38],-84,-40],["\u7F3A\u635F\u8FB9\u7F18",Un(.8,1.17),85,-54],[this.progress("unroll")>=1?"\u8865\u7247":"\u6298\u53E0\u8865\u7247",this.progress("unroll")>=1?[.02,-.44,.69]:Et(zp,this.progress("unroll")),-84,57]]}};var fm=0,Eh=1,um=2;var Xo=1,hm=2,Ia=3,bs=0,zn=1,an=2,ns=0,Ar=1,Ch=2,Rh=3,Ph=4,dm=5;var Ys=100,pm=101,mm=102,gm=103,xm=104,_m=200,vm=201,ym=202,Mm=203,oc=204,lc=205,bm=206,Sm=207,wm=208,Tm=209,Am=210,Em=211,Cm=212,Rm=213,Pm=214,cc=0,fc=1,uc=2,Er=3,hc=4,dc=5,pc=6,mc=7,Ih=0,Im=1,Lm=2,Li=0,Lh=1,Dh=2,Fh=3,Uh=4,Nh=5,kh=6,Oh=7;var Bh=300,Qs=301,Or=302,Wc=303,Xc=304,qo=306,Cr=1e3,Ji=1001,gc=1002,pn=1003,Dm=1004;var Yo=1005;var rn=1006,qc=1007;var is=1008;var si=1009,zh=1010,Vh=1011,La=1012,Yc=1013,ri=1014,mi=1015,ss=1016,Zc=1017,Jc=1018,Da=1020,Gh=35902,Hh=35899,Wh=1021,Xh=1022,qn=1023,Ki=1026,er=1027,Kc=1028,$c=1029,Br=1030,jc=1031;var Qc=1033,Zo=33776,Jo=33777,Ko=33778,$o=33779,ef=35840,tf=35841,nf=35842,sf=35843,rf=36196,af=37492,of=37496,lf=37488,cf=37489,ff=37490,uf=37491,hf=37808,df=37809,pf=37810,mf=37811,gf=37812,xf=37813,_f=37814,vf=37815,yf=37816,Mf=37817,bf=37818,Sf=37819,wf=37820,Tf=37821,Af=36492,Ef=36494,Cf=36495,Rf=36283,Pf=36284,If=36285,Lf=36286;var yo=2300,xc=2301,ac=2302,xh=2303,_h=2400,vh=2401,yh=2402;var Fm=3200;var Um=0,Nm=1,Ts="",ti="srgb",Rr="srgb-linear",Mo="linear",Rt="srgb";var wr=7680;var Mh=519,km=512,Om=513,Bm=514,Df=515,zm=516,Vm=517,Ff=518,Gm=519,bh=35044;var qh="300 es",Ri=2e3,bo=2001;function Jg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Kg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hm(){let n=So("canvas");return n.style.display="block",n}var Vp={},Ta=null;function Yh(...n){let e="THREE."+n.shift();Ta?Ta("log",e,...n):console.log(e,...n)}function Wm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Wm(n);let e="THREE."+n.shift();if(Ta)Ta("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Wm(n);let e="THREE."+n.shift();if(Ta)Ta("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wo(...n){let e=n.join(" ");e in Vp||(Vp[e]=!0,et(...n))}function Xm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var qm={[cc]:fc,[uc]:pc,[hc]:mc,[Er]:dc,[fc]:cc,[pc]:uc,[mc]:hc,[dc]:Er},Ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xu=Math.PI/180,_c=180/Math.PI;function Fa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function $g(n,e){return(n%e+e)%e}function qu(n,e,t){return(1-t)*n+t*e}function co(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$i=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3],d=r[a+0],h=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==h||f!==p){let g=l*d+c*h+f*p+u*x;g<0&&(d=-d,h=-h,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+d*o,c=c*m+h*o,f=f*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+h*o,f=f*m+p*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=v,c*=v,f*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[a],d=r[a+1],h=r[a+2],p=r[a+3];return e[t]=o*p+f*u+l*h-c*d,e[t+1]=l*p+f*d+c*u-o*h,e[t+2]=c*p+f*h+o*d-l*u,e[t+3]=f*p-o*u-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),u=o(r/2),d=l(i/2),h=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*f*u+c*h*p,this._y=c*h*u-d*f*p,this._z=c*f*p+d*h*u,this._w=c*f*u-d*h*p;break;case"YXZ":this._x=d*f*u+c*h*p,this._y=c*h*u-d*f*p,this._z=c*f*p-d*h*u,this._w=c*f*u+d*h*p;break;case"ZXY":this._x=d*f*u-c*h*p,this._y=c*h*u+d*f*p,this._z=c*f*p+d*h*u,this._w=c*f*u-d*h*p;break;case"ZYX":this._x=d*f*u-c*h*p,this._y=c*h*u+d*f*p,this._z=c*f*p-d*h*u,this._w=c*f*u+d*h*p;break;case"YZX":this._x=d*f*u+c*h*p,this._y=c*h*u+d*f*p,this._z=c*f*p-d*h*u,this._w=c*f*u-d*h*p;break;case"XZY":this._x=d*f*u-c*h*p,this._y=c*h*u-d*f*p,this._z=c*f*p+d*h*u,this._w=c*f*u+d*h*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=i+o+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>u){let h=2*Math.sqrt(1+i-o-u);this._w=(f-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>u){let h=2*Math.sqrt(1+o-i-u);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+u-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*f,this.y=i+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new B,Gp=new $i,ot=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],h=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],M=s[4],y=s[7],b=s[2],S=s[5],T=s[8];return r[0]=a*x+o*v+l*b,r[3]=a*g+o*M+l*S,r[6]=a*m+o*y+l*T,r[1]=c*x+f*v+u*b,r[4]=c*g+f*M+u*S,r[7]=c*m+f*y+u*T,r[2]=d*x+h*v+p*b,r[5]=d*g+h*M+p*S,r[8]=d*m+h*y+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,d=o*l-f*r,h=c*r-a*l,p=t*u+i*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zu.makeScale(e,t)),this}rotate(e){return this.premultiply(Zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zu=new ot,Hp=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wp=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=wa(s.r),s.g=wa(s.g),s.b=wa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:e,whitePoint:i,transfer:Mo,toXYZ:Hp,fromXYZ:Wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:Hp,fromXYZ:Wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}var yt=jg();function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ua,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ua===void 0&&(ua=So("canvas")),ua.width=e.width,ua.height=e.height;let s=ua.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ua}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ms(t[i]/255)*255):t[i]=Ms(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qg=0,Aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Fa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ju(s[a].image)):r.push(Ju(s[a]))}else r=Ju(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ju(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var ex=0,Ku=new B,Nn=class n extends Ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=rn,a=is,o=qn,l=si,c=n.DEFAULT_ANISOTROPY,f=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Fa(),this.name="",this.source=new Aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ku).x}get height(){return this.source.getSize(Ku).y}get depth(){return this.source.getSize(Ku).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cr:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cr:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Bh;Nn.DEFAULT_ANISOTROPY=1;var Gt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],h=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(h+1)/2,b=(m+1)/2,S=(f+d)/4,T=(u+x)/4,_=(p+g)/4;return M>y&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=T/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=_/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(d-f)/v,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Nn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Aa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends yc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},To=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ut=class n{constructor(e,t,i,s,r,a,o,l,c,f,u,d,h,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,u,d,h,p,x,g)}set(e,t,i,s,r,a,o,l,c,f,u,d,h,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=d,m[3]=h,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ha.setFromMatrixColumn(e,0).length(),r=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*f,h=a*u,p=o*f,x=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=h+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,h=l*u,p=c*f,x=c*u;t[0]=d+x*o,t[4]=p*o-h,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=h*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,h=l*u,p=c*f,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+h*o,t[1]=h+p*o,t[5]=a*f,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,h=a*u,p=o*f,x=o*u;t[0]=l*f,t[4]=p*c-h,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=h*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,p=o*l,x=o*c;t[0]=l*f,t[4]=x-d*u,t[8]=p*u+h,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,h=a*c,p=o*l,x=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+x,t[5]=a*f,t[9]=h*u-p,t[2]=p*u-h,t[6]=o*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tx,e,nx)}lookAt(e,t,i){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),zs.crossVectors(i,Qn),zs.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),zs.crossVectors(i,Qn)),zs.normalize(),Nl.crossVectors(Qn,zs),s[0]=zs.x,s[4]=Nl.x,s[8]=Qn.x,s[1]=zs.y,s[5]=Nl.y,s[9]=Qn.y,s[2]=zs.z,s[6]=Nl.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],h=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],M=i[7],y=i[11],b=i[15],S=s[0],T=s[4],_=s[8],w=s[12],R=s[1],A=s[5],F=s[9],D=s[13],C=s[2],I=s[6],U=s[10],N=s[14],H=s[3],Z=s[7],X=s[11],q=s[15];return r[0]=a*S+o*R+l*C+c*H,r[4]=a*T+o*A+l*I+c*Z,r[8]=a*_+o*F+l*U+c*X,r[12]=a*w+o*D+l*N+c*q,r[1]=f*S+u*R+d*C+h*H,r[5]=f*T+u*A+d*I+h*Z,r[9]=f*_+u*F+d*U+h*X,r[13]=f*w+u*D+d*N+h*q,r[2]=p*S+x*R+g*C+m*H,r[6]=p*T+x*A+g*I+m*Z,r[10]=p*_+x*F+g*U+m*X,r[14]=p*w+x*D+g*N+m*q,r[3]=v*S+M*R+y*C+b*H,r[7]=v*T+M*A+y*I+b*Z,r[11]=v*_+M*F+y*U+b*X,r[15]=v*w+M*D+y*N+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],h=e[14],p=e[3],x=e[7],g=e[11],m=e[15],v=l*h-c*d,M=o*h-c*u,y=o*d-l*u,b=a*h-c*f,S=a*d-l*f,T=a*u-o*f;return t*(x*v-g*M+m*y)-i*(p*v-g*b+m*S)+s*(p*M-x*b+m*T)-r*(p*y-x*S+g*T)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],h=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=t*o-i*a,M=t*l-s*a,y=t*c-r*a,b=i*l-s*o,S=i*c-r*o,T=s*c-r*l,_=f*x-u*p,w=f*g-d*p,R=f*m-h*p,A=u*g-d*x,F=u*m-h*x,D=d*m-h*g,C=v*D-M*F+y*A+b*R-S*w+T*_;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=(o*D-l*F+c*A)*I,e[1]=(s*F-i*D-r*A)*I,e[2]=(x*T-g*S+m*b)*I,e[3]=(d*S-u*T-h*b)*I,e[4]=(l*R-a*D-c*w)*I,e[5]=(t*D-s*R+r*w)*I,e[6]=(g*y-p*T-m*M)*I,e[7]=(f*T-d*y+h*M)*I,e[8]=(a*F-o*R+c*_)*I,e[9]=(i*R-t*F-r*_)*I,e[10]=(p*S-x*y+m*v)*I,e[11]=(u*y-f*S-h*v)*I,e[12]=(o*w-a*A-l*_)*I,e[13]=(t*A-i*w+s*_)*I,e[14]=(x*M-p*b-g*v)*I,e[15]=(f*b-u*M+d*v)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,u=o+o,d=r*c,h=r*f,p=r*u,x=a*f,g=a*u,m=o*u,v=l*c,M=l*f,y=l*u,b=i.x,S=i.y,T=i.z;return s[0]=(1-(x+m))*b,s[1]=(h+y)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(h-y)*S,s[5]=(1-(d+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+M)*T,s[9]=(g-v)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ha.set(s[0],s[1],s[2]).length(),o=ha.set(s[4],s[5],s[6]).length(),l=ha.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,f=1/o,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=f,Ai.elements[5]*=f,Ai.elements[6]*=f,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,t.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ri,l=!1){let c=this.elements,f=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===bo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ri,l=!1){let c=this.elements,f=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===bo)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ha=new B,Ai=new Ut,tx=new B(0,0,0),nx=new B(1,1,1),zs=new B,Nl=new B,Qn=new B,Xp=new Ut,qp=new $i,ji=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qp.setFromEuler(this),this.setFromQuaternion(qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ix=0,Yp=new B,da=new $i,gs=new Ut,kl=new B,fo=new B,sx=new B,rx=new $i,Zp=new B(1,0,0),Jp=new B(0,1,0),Kp=new B(0,0,1),$p={type:"added"},ax={type:"removed"},pa={type:"childadded",child:null},$u={type:"childremoved",child:null},mn=class n extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new ji,i=new $i,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new ot}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.multiply(da),this}rotateOnWorldAxis(e,t){return da.setFromAxisAngle(e,t),this.quaternion.premultiply(da),this}rotateX(e){return this.rotateOnAxis(Zp,e)}rotateY(e){return this.rotateOnAxis(Jp,e)}rotateZ(e){return this.rotateOnAxis(Kp,e)}translateOnAxis(e,t){return Yp.copy(e).applyQuaternion(this.quaternion),this.position.add(Yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zp,e)}translateY(e){return this.translateOnAxis(Jp,e)}translateZ(e){return this.translateOnAxis(Kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kl.copy(e):kl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(fo,kl,this.up):gs.lookAt(kl,fo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),da.setFromRotationMatrix(gs),this.quaternion.premultiply(da.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($p),pa.child=e,this.dispatchEvent(pa),pa.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($p),pa.child=e,this.dispatchEvent(pa),pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),h=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};mn.DEFAULT_UP=new B(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ox={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function ju(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var vt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=$g(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ju(a,r,e+1/3),this.g=ju(a,r,e),this.b=ju(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=ti){function i(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){let i=Ym[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return yt.workingToColorSpace(En.copy(this),e),Math.round(mt(En.r*255,0,255))*65536+Math.round(mt(En.g*255,0,255))*256+Math.round(mt(En.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=ti){yt.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vs),this.setHSL(Vs.h+e,Vs.s+t,Vs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vs),e.getHSL(Ol);let i=qu(Vs.h,Ol.h,t),s=qu(Vs.s,Ol.s,t),r=qu(Vs.l,Ol.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new vt;vt.NAMES=Ym;var Pr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new B,xs=new B,Qu=new B,_s=new B,ma=new B,ga=new B,jp=new B,eh=new B,th=new B,nh=new B,ih=new Gt,sh=new Gt,rh=new Gt,qs=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ei.subVectors(s,t),xs.subVectors(i,t),Qu.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(xs),l=Ei.dot(Qu),c=xs.dot(xs),f=xs.dot(Qu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,h=(c*l-o*f)*d,p=(a*f-o*l)*d;return r.set(1-h-p,p,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(a,_s.y),l.addScaledVector(o,_s.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,i),rh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(e,t,i,s){return Ei.subVectors(i,t),xs.subVectors(e,t),Ei.cross(xs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Ei.cross(xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ma.subVectors(s,i),ga.subVectors(r,i),eh.subVectors(e,i);let l=ma.dot(eh),c=ga.dot(eh);if(l<=0&&c<=0)return t.copy(i);th.subVectors(e,s);let f=ma.dot(th),u=ga.dot(th);if(f>=0&&u<=f)return t.copy(s);let d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(ma,a);nh.subVectors(e,r);let h=ma.dot(nh),p=ga.dot(nh);if(p>=0&&h<=p)return t.copy(r);let x=h*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ga,o);let g=f*p-h*u;if(g<=0&&u-f>=0&&h-p>=0)return jp.subVectors(r,s),o=(u-f)/(u-f+(h-p)),t.copy(s).addScaledVector(jp,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(ma,a).addScaledVector(ga,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),zl.subVectors(this.max,uo),xa.subVectors(e.a,uo),_a.subVectors(e.b,uo),va.subVectors(e.c,uo),Gs.subVectors(_a,xa),Hs.subVectors(va,_a),yr.subVectors(xa,va);let t=[0,-Gs.z,Gs.y,0,-Hs.z,Hs.y,0,-yr.z,yr.y,Gs.z,0,-Gs.x,Hs.z,0,-Hs.x,yr.z,0,-yr.x,-Gs.y,Gs.x,0,-Hs.y,Hs.x,0,-yr.y,yr.x,0];return!ah(t,xa,_a,va,zl)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,xa,_a,va,zl))?!1:(Vl.crossVectors(Gs,Hs),t=[Vl.x,Vl.y,Vl.z],ah(t,xa,_a,va,zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new B,new B,new B,new B,new B,new B,new B,new B],Ci=new B,Bl=new Qi,xa=new B,_a=new B,va=new B,Gs=new B,Hs=new B,yr=new B,uo=new B,zl=new B,Vl=new B,Mr=new B;function ah(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Mr.fromArray(n,r);let o=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),l=e.dot(Mr),c=t.dot(Mr),f=i.dot(Mr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var jt=new B,Gl=new Ae,lx=0,Xn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bh,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gl.fromBufferAttribute(this,t),Gl.applyMatrix3(e),this.setXY(t,Gl.x,Gl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=co(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=co(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=co(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=co(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=co(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),s=Wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),s=Wn(s,this.array),r=Wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bh&&(e.usage=this.usage),e}};var Eo=class extends Xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Co=class extends Xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Bt=class extends Xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},cx=new Qi,ho=new B,oh=new B,Zs=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(oh)),this.expandByPoint(ho.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fx=0,pi=new Ut,lh=new mn,ya=new B,ei=new Qi,po=new Qi,dn=new B,On=class n extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jg(e)?Co:Eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];po.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(ei.min,po.min),ei.expandByPoint(dn),dn.addVectors(ei.max,po.max),ei.expandByPoint(dn)):(ei.expandByPoint(po.min),ei.expandByPoint(po.max))}ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)dn.fromBufferAttribute(o,c),l&&(ya.fromBufferAttribute(e,c),dn.add(ya)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new B,l[_]=new B;let c=new B,f=new B,u=new B,d=new Ae,h=new Ae,p=new Ae,x=new B,g=new B;function m(_,w,R){c.fromBufferAttribute(i,_),f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,R),d.fromBufferAttribute(r,_),h.fromBufferAttribute(r,w),p.fromBufferAttribute(r,R),f.sub(c),u.sub(c),h.sub(d),p.sub(d);let A=1/(h.x*p.y-p.x*h.y);isFinite(A)&&(x.copy(f).multiplyScalar(p.y).addScaledVector(u,-h.y).multiplyScalar(A),g.copy(u).multiplyScalar(h.x).addScaledVector(f,-p.x).multiplyScalar(A),o[_].add(x),o[w].add(x),o[R].add(x),l[_].add(g),l[w].add(g),l[R].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,w=v.length;_<w;++_){let R=v[_],A=R.start,F=R.count;for(let D=A,C=A+F;D<C;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new B,y=new B,b=new B,S=new B;function T(_){b.fromBufferAttribute(s,_),S.copy(b);let w=o[_];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(S,w);let A=y.dot(l[_])<0?-1:1;a.setXYZW(_,M.x,M.y,M.z,A)}for(let _=0,w=v.length;_<w;++_){let R=v[_],A=R.start,F=R.count;for(let D=A,C=A+F;D<C;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,f=new B,u=new B;if(e)for(let d=0,h=e.count;d<h;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f),h=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*f;for(let m=0;m<f;m++)d[p++]=c[h++]}return new Xn(d,f,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let d=c[f],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){let h=c[u];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],u=r[c];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ux=0,Ir=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Fa(),this.name="",this.type="Material",this.blending=Ar,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=lc,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(i.blending=this.blending),this.side!==bs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oc&&(i.blendSrc=this.blendSrc),this.blendDst!==lc&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ys=new B,ch=new B,Hl=new B,Ws=new B,fh=new B,Wl=new B,uh=new B,bc=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ch.copy(e).add(t).multiplyScalar(.5),Hl.copy(t).sub(e).normalize(),Ws.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hl),o=Ws.dot(this.direction),l=-Ws.dot(Hl),c=Ws.lengthSq(),f=Math.abs(1-a*a),u,d,h,p;if(f>0)if(u=a*l-o,d=a*o-l,p=r*f,u>=0)if(d>=-p)if(d<=p){let x=1/f;u*=x,d*=x,h=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),h=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),h=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ch).addScaledVector(Hl,d),h}intersectSphere(e,t){ys.subVectors(e.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,i,s,r){fh.subVectors(t,e),Wl.subVectors(i,e),uh.crossVectors(fh,Wl);let a=this.direction.dot(uh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ws.subVectors(this.origin,e);let l=o*this.direction.dot(Wl.crossVectors(Ws,Wl));if(l<0)return null;let c=o*this.direction.dot(fh.cross(Ws));if(c<0||l+c>a)return null;let f=-o*Ws.dot(uh);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qp=new Ut,br=new bc,Xl=new Zs,em=new B,ql=new B,Yl=new B,Zl=new B,hh=new B,Jl=new B,tm=new B,Kl=new B,Pt=class extends mn{constructor(e=new On,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Jl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],u=r[l];f!==0&&(hh.fromBufferAttribute(u,e),a?Jl.addScaledVector(hh,f):Jl.addScaledVector(hh.sub(t),f))}t.add(Jl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(Xl.containsPoint(br.origin)===!1&&(br.intersectSphere(Xl,em)===null||br.origin.distanceToSquared(em)>(e.far-e.near)**2))&&(Qp.copy(r).invert(),br.copy(e.ray).applyMatrix4(Qp),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,h.start),M=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=v,b=M;y<b;y+=3){let S=o.getX(y),T=o.getX(y+1),_=o.getX(y+2);s=$l(this,m,e,i,c,f,u,S,T,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=$l(this,a,e,i,c,f,u,v,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,h.start),M=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=v,b=M;y<b;y+=3){let S=y,T=y+1,_=y+2;s=$l(this,m,e,i,c,f,u,S,T,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let v=g,M=g+1,y=g+2;s=$l(this,a,e,i,c,f,u,v,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hx(n,e,t,i,s,r,a,o){let l;if(e.side===zn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===bs,o),l===null)return null;Kl.copy(o),Kl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kl);return c<t.near||c>t.far?null:{distance:c,point:Kl.clone(),object:n}}function $l(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ql),n.getVertexPosition(l,Yl),n.getVertexPosition(c,Zl);let f=hx(n,e,t,i,ql,Yl,Zl,tm);if(f){let u=new B;qs.getBarycoord(tm,ql,Yl,Zl,u),s&&(f.uv=qs.getInterpolatedAttribute(s,o,l,c,u,new Ae)),r&&(f.uv1=qs.getInterpolatedAttribute(r,o,l,c,u,new Ae)),a&&(f.normal=qs.getInterpolatedAttribute(a,o,l,c,u,new B),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};qs.getNormal(ql,Yl,Zl,d.normal),f.face=d,f.barycoord=u}return f}var Lr=class extends Nn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=pn,f=pn,u,d){super(null,a,o,l,c,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ro=class extends Xn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ma=new Ut,nm=new Ut,jl=[],im=new Qi,dx=new Ut,mo=new Pt,go=new Zs,ws=class extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ro(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ma),im.copy(e.boundingBox).applyMatrix4(Ma),this.boundingBox.union(im)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ma),go.copy(e.boundingSphere).applyMatrix4(Ma),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(i),e.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ma),nm.multiplyMatrices(i,Ma),mo.matrixWorld=nm,mo.raycast(e,jl);for(let a=0,o=jl.length;a<o;a++){let l=jl[a];l.instanceId=r,l.object=this,t.push(l)}jl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Kc,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dh=new B,px=new B,mx=new ot,Zi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=dh.subVectors(i,t).cross(px.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(dh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||mx.getNormalMatrix(e),s=this.coplanarPoint(dh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new Zs,gx=new Ae(.5,.5),Ql=new B,Po=class{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],d=r[6],h=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,h-f,m-p,b-v).normalize(),s[1].setComponents(c+a,h+f,m+p,b+v).normalize(),s[2].setComponents(c+o,h+u,m+x,b+M).normalize(),s[3].setComponents(c-o,h-u,m-x,b-M).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,h-d,m-g,b-y).normalize();else if(s[4].setComponents(c-l,h-d,m-g,b-y).normalize(),t===Ri)s[5].setComponents(c+l,h+d,m+g,b+y).normalize();else if(t===bo)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=gx.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ql.x=s.normal.x>0?e.max.x:e.min.x,Ql.y=s.normal.y>0?e.max.y:e.min.y,Ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Io=class extends Nn{constructor(e=[],t=Qs,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lo=class extends Nn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},es=class extends Nn{constructor(e,t,i=ri,s,r,a,o=pn,l=pn,c,f=Ki,u=1){if(f!==Ki&&f!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sc=class extends es{constructor(e,t=ri,i=Qs,s,r,a=pn,o=pn,l,c=Ki){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Do=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ts=class n extends On{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],d=0,h=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2));function p(x,g,m,v,M,y,b,S,T,_,w){let R=y/T,A=b/_,F=y/2,D=b/2,C=S/2,I=T+1,U=_+1,N=0,H=0,Z=new B;for(let X=0;X<U;X++){let q=X*A-D;for(let ne=0;ne<I;ne++){let _e=ne*R-F;Z[x]=_e*v,Z[g]=q*M,Z[m]=C,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[m]=S>0?1:-1,f.push(Z.x,Z.y,Z.z),u.push(ne/T),u.push(1-X/_),N+=1}}for(let X=0;X<_;X++)for(let q=0;q<T;q++){let ne=d+q+I*X,_e=d+q+I*(X+1),Se=d+(q+1)+I*(X+1),Oe=d+(q+1)+I*X;l.push(ne,_e,Oe),l.push(_e,Se,Oe),H+=6}o.addGroup(h,H,w),h+=H,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Dr=class n extends On{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],h=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(h,2));function v(){let y=new B,b=new B,S=0,T=(t-e)/i;for(let _=0;_<=r;_++){let w=[],R=_/r,A=R*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,C=D*l+o,I=Math.sin(C),U=Math.cos(C);b.x=A*I,b.y=-R*i+g,b.z=A*U,u.push(b.x,b.y,b.z),y.set(I,T,U).normalize(),d.push(y.x,y.y,y.z),h.push(D,1-R),w.push(p++)}x.push(w)}for(let _=0;_<s;_++)for(let w=0;w<r;w++){let R=x[w][_],A=x[w+1][_],F=x[w+1][_+1],D=x[w][_+1];(e>0||w!==0)&&(f.push(R,A,D),S+=3),(t>0||w!==r-1)&&(f.push(A,F,D),S+=3)}c.addGroup(m,S,0),m+=S}function M(y){let b=p,S=new Ae,T=new B,_=0,w=y===!0?e:t,R=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*R,0),d.push(0,R,0),h.push(.5,.5),p++;let A=p;for(let F=0;F<=s;F++){let C=F/s*l+o,I=Math.cos(C),U=Math.sin(C);T.x=w*U,T.y=g*R,T.z=w*I,u.push(T.x,T.y,T.z),d.push(0,R,0),S.x=I*.5+.5,S.y=U*.5*R+.5,h.push(S.x,S.y),p++}for(let F=0;F<s;F++){let D=b+F,C=A+F;y===!0?f.push(C,C+1,D):f.push(C+1,C,D),_+=3}c.addGroup(m,_,y===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,h=(a-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Ut;for(let h=0;h<=e;h++){let p=h/e;s[h]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(mt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(mt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ca=class extends ni{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*u+this.aX,c=d*u+h*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wc=class extends Ca{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,u){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+u)+(l-o)/u;d*=f,h*=f,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ec=new B,ph=new Zh,mh=new Zh,gh=new Zh,Js=class extends ni{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(ec.subVectors(s[0],s[1]).add(s[0]),c=ec);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ec.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ec),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ph.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,p,x,g),mh.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,p,x,g),gh.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,p,x,g)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),mh.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),gh.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return i.set(ph.calc(l),mh.calc(l),gh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function xx(n,e){let t=1-n;return t*t*e}function _x(n,e){return 2*(1-n)*n*e}function vx(n,e){return n*n*e}function _o(n,e,t,i){return xx(n,e)+_x(n,t)+vx(n,i)}function yx(n,e){let t=1-n;return t*t*t*e}function Mx(n,e){let t=1-n;return 3*t*t*n*e}function bx(n,e){return 3*(1-n)*n*n*e}function Sx(n,e){return n*n*n*e}function vo(n,e,t,i,s){return yx(n,e)+Mx(n,t)+bx(n,i)+Sx(n,s)}var Fo=class extends ni{constructor(e=new Ae,t=new Ae,i=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ae){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vo(e,s.x,r.x,a.x,o.x),vo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends ni{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vo(e,s.x,r.x,a.x,o.x),vo(e,s.y,r.y,a.y,o.y),vo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends ni{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends ni{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends ni{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(_o(e,s.x,r.x,a.x),_o(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends ni{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(_o(e,s.x,r.x,a.x),_o(e,s.y,r.y,a.y),_o(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(sm(o,l.x,c.x,f.x,u.x),sm(o,l.y,c.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Js,CubicBezierCurve:Fo,CubicBezierCurve3:Tc,EllipseCurve:Ca,LineCurve:Uo,LineCurve3:Ac,QuadraticBezierCurve:No,QuadraticBezierCurve3:ko,SplineCurve:Oo}),Cc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ec[s.type]().fromJSON(s))}return this}},Fr=class extends Cc{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Uo(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new No(this.currentPoint.clone(),new Ae(e,t),new Ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Fo(this.currentPoint.clone(),new Ae(e,t),new Ae(i,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Oo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ca(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ra=class extends Fr{constructor(e){super(e),this.uuid=Fa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Fr().fromJSON(s))}return this}};function wx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Zm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Rx(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,u=l;for(let d=t;d<s;d+=t){let h=n[d],p=n[d+1];h<o&&(o=h),p<l&&(l=p),h>f&&(f=h),p>u&&(u=p)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return Bo(r,a,t,o,l,c,0),a}function Zm(n,e,t,i,s){let r;if(s===zx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=rm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=rm(a/i|0,n[a],n[a+1],r);return r&&Pa(r,r.next)&&(Vo(r),r=r.next),r}function Ur(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Pa(t,t.next)||qt(t.prev,t,t.next)===0)){if(Vo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Bo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Fx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ax(n,i,s,r):Tx(n)){e.push(l.i,n.i,c.i),Vo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ex(Ur(n),e),Bo(n,e,t,i,s,r,2)):a===2&&Cx(n,e,t,i,s,r):Bo(Ur(n),e,t,i,s,r,1);break}}}function Tx(n){let e=n.prev,t=n,i=n.next;if(qt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=d&&p.y>=u&&p.y<=h&&xo(s,o,r,l,a,c,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ax(n,e,t,i){let s=n.prev,r=n,a=n.next;if(qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,d=a.y,h=Math.min(o,l,c),p=Math.min(f,u,d),x=Math.max(o,l,c),g=Math.max(f,u,d),m=Sh(h,p,e,t,i),v=Sh(x,g,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=m&&y&&y.z<=v;){if(M.x>=h&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&xo(o,f,l,u,c,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=h&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&xo(o,f,l,u,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=h&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&xo(o,f,l,u,c,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&xo(o,f,l,u,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ex(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Pa(i,s)&&Km(i,t,t.next,s)&&zo(i,s)&&zo(s,i)&&(e.push(i.i,t.i,s.i),Vo(t),Vo(t.next),t=n=s),t=t.next}while(t!==n);return Ur(t)}function Cx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kx(a,o)){let l=$m(a,o);a=Ur(a,a.next),l=Ur(l,l.next),Bo(a,e,t,i,s,r,0),Bo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Rx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Zm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Nx(c))}s.sort(Px);for(let r=0;r<s.length;r++)t=Ix(s[r],t);return t}function Px(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ix(n,e){let t=Lx(n,e);if(!t)return e;let i=$m(t,n);return Ur(i,i.next),Ur(t,t.next)}function Lx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Pa(n,t))return t;do{if(Pa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Jm(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);zo(t,n)&&(u<f||u===f&&(t.x>a.x||t.x===a.x&&Dx(a,t)))&&(a=t,f=u)}t=t.next}while(t!==o);return a}function Dx(n,e){return qt(n.prev,n,e.prev)<0&&qt(e.next,n,n.next)<0}function Fx(n,e,t,i){let s=n;do s.z===0&&(s.z=Sh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ux(s)}function Ux(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Sh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Nx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Jm(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function xo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Jm(n,e,t,i,s,r,a,o)}function kx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ox(n,e)&&(zo(n,e)&&zo(e,n)&&Bx(n,e)&&(qt(n.prev,n,e.prev)||qt(n,e.prev,e))||Pa(n,e)&&qt(n.prev,n,n.next)>0&&qt(e.prev,e,e.next)>0)}function qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Pa(n,e){return n.x===e.x&&n.y===e.y}function Km(n,e,t,i){let s=nc(qt(n,e,t)),r=nc(qt(n,e,i)),a=nc(qt(t,i,n)),o=nc(qt(t,i,e));return!!(s!==r&&a!==o||s===0&&tc(n,t,e)||r===0&&tc(n,i,e)||a===0&&tc(t,n,i)||o===0&&tc(t,e,i))}function tc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function nc(n){return n>0?1:n<0?-1:0}function Ox(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Km(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function zo(n,e){return qt(n.prev,n,n.next)<0?qt(n,e,n.next)>=0&&qt(n,n.prev,e)>=0:qt(n,e,n.prev)<0||qt(n,n.next,e)<0}function Bx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function $m(n,e){let t=wh(n.i,n.x,n.y),i=wh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function rm(n,e,t,i){let s=wh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Th=class{static triangulate(e,t,i=2){return wx(e,t,i)}},Tr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];am(e),om(i,e);let a=e.length;t.forEach(am);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,om(i,t[l]);let o=Th.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function am(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function om(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Go=class n extends On{constructor(e=new Ra([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Vx,M,y=!1,b,S,T,_;if(m){M=m.getSpacedPoints(f),y=!0,d=!1;let le=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(f,le),S=new B,T=new B,_=new B}d||(g=0,h=0,p=0,x=0);let w=o.extractPoints(c),R=w.shape,A=w.holes;if(!Tr.isClockWise(R)){R=R.reverse();for(let le=0,fe=A.length;le<fe;le++){let se=A[le];Tr.isClockWise(se)&&(A[le]=se.reverse())}}function D(le){let se=10000000000000001e-36,he=le[0];for(let O=1;O<=le.length;O++){let Ve=O%le.length,de=le[Ve],Ne=de.x-he.x,xe=de.y-he.y,k=Ne*Ne+xe*xe,E=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(he.x),Math.abs(he.y)),V=se*E*E;if(k<=V){le.splice(Ve,1),O--;continue}he=de}}D(R),A.forEach(D);let C=A.length,I=R;for(let le=0;le<C;le++){let fe=A[le];R=R.concat(fe)}function U(le,fe,se){return fe||je("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(fe,se)}let N=R.length;function H(le,fe,se){let he,O,Ve,de=le.x-fe.x,Ne=le.y-fe.y,xe=se.x-le.x,k=se.y-le.y,E=de*de+Ne*Ne,V=de*k-Ne*xe;if(Math.abs(V)>Number.EPSILON){let Q=Math.sqrt(E),ce=Math.sqrt(xe*xe+k*k),ie=fe.x-Ne/Q,ke=fe.y+de/Q,ve=se.x-k/ce,We=se.y+xe/ce,be=((ve-ie)*k-(We-ke)*xe)/(de*k-Ne*xe);he=ie+de*be-le.x,O=ke+Ne*be-le.y;let ue=he*he+O*O;if(ue<=2)return new Ae(he,O);Ve=Math.sqrt(ue/2)}else{let Q=!1;de>Number.EPSILON?xe>Number.EPSILON&&(Q=!0):de<-Number.EPSILON?xe<-Number.EPSILON&&(Q=!0):Math.sign(Ne)===Math.sign(k)&&(Q=!0),Q?(he=-Ne,O=de,Ve=Math.sqrt(E)):(he=de,O=Ne,Ve=Math.sqrt(E/2))}return new Ae(he/Ve,O/Ve)}let Z=[];for(let le=0,fe=I.length,se=fe-1,he=le+1;le<fe;le++,se++,he++)se===fe&&(se=0),he===fe&&(he=0),Z[le]=H(I[le],I[se],I[he]);let X=[],q,ne=Z.concat();for(let le=0,fe=C;le<fe;le++){let se=A[le];q=[];for(let he=0,O=se.length,Ve=O-1,de=he+1;he<O;he++,Ve++,de++)Ve===O&&(Ve=0),de===O&&(de=0),q[he]=H(se[he],se[Ve],se[de]);X.push(q),ne=ne.concat(q)}let _e;if(g===0)_e=Tr.triangulateShape(I,A);else{let le=[],fe=[];for(let se=0;se<g;se++){let he=se/g,O=h*Math.cos(he*Math.PI/2),Ve=p*Math.sin(he*Math.PI/2)+x;for(let de=0,Ne=I.length;de<Ne;de++){let xe=U(I[de],Z[de],Ve);pe(xe.x,xe.y,-O),he===0&&le.push(xe)}for(let de=0,Ne=C;de<Ne;de++){let xe=A[de];q=X[de];let k=[];for(let E=0,V=xe.length;E<V;E++){let Q=U(xe[E],q[E],Ve);pe(Q.x,Q.y,-O),he===0&&k.push(Q)}he===0&&fe.push(k)}}_e=Tr.triangulateShape(le,fe)}let Se=_e.length,Oe=p+x;for(let le=0;le<N;le++){let fe=d?U(R[le],ne[le],Oe):R[le];y?(T.copy(b.normals[0]).multiplyScalar(fe.x),S.copy(b.binormals[0]).multiplyScalar(fe.y),_.copy(M[0]).add(T).add(S),pe(_.x,_.y,_.z)):pe(fe.x,fe.y,0)}for(let le=1;le<=f;le++)for(let fe=0;fe<N;fe++){let se=d?U(R[fe],ne[fe],Oe):R[fe];y?(T.copy(b.normals[le]).multiplyScalar(se.x),S.copy(b.binormals[le]).multiplyScalar(se.y),_.copy(M[le]).add(T).add(S),pe(_.x,_.y,_.z)):pe(se.x,se.y,u/f*le)}for(let le=g-1;le>=0;le--){let fe=le/g,se=h*Math.cos(fe*Math.PI/2),he=p*Math.sin(fe*Math.PI/2)+x;for(let O=0,Ve=I.length;O<Ve;O++){let de=U(I[O],Z[O],he);pe(de.x,de.y,u+se)}for(let O=0,Ve=A.length;O<Ve;O++){let de=A[O];q=X[O];for(let Ne=0,xe=de.length;Ne<xe;Ne++){let k=U(de[Ne],q[Ne],he);y?pe(k.x,k.y+M[f-1].y,M[f-1].x+se):pe(k.x,k.y,u+se)}}}te(),$();function te(){let le=s.length/3;if(d){let fe=0,se=N*fe;for(let he=0;he<Se;he++){let O=_e[he];me(O[2]+se,O[1]+se,O[0]+se)}fe=f+g*2,se=N*fe;for(let he=0;he<Se;he++){let O=_e[he];me(O[0]+se,O[1]+se,O[2]+se)}}else{for(let fe=0;fe<Se;fe++){let se=_e[fe];me(se[2],se[1],se[0])}for(let fe=0;fe<Se;fe++){let se=_e[fe];me(se[0]+N*f,se[1]+N*f,se[2]+N*f)}}i.addGroup(le,s.length/3-le,0)}function $(){let le=s.length/3,fe=0;j(I,fe),fe+=I.length;for(let se=0,he=A.length;se<he;se++){let O=A[se];j(O,fe),fe+=O.length}i.addGroup(le,s.length/3-le,1)}function j(le,fe){let se=le.length;for(;--se>=0;){let he=se,O=se-1;O<0&&(O=le.length-1);for(let Ve=0,de=f+g*2;Ve<de;Ve++){let Ne=N*Ve,xe=N*(Ve+1),k=fe+he+Ne,E=fe+O+Ne,V=fe+O+xe,Q=fe+he+xe;oe(k,E,V,Q)}}}function pe(le,fe,se){l.push(le),l.push(fe),l.push(se)}function me(le,fe,se){Ke(le),Ke(fe),Ke(se);let he=s.length/3,O=v.generateTopUV(i,s,he-3,he-2,he-1);De(O[0]),De(O[1]),De(O[2])}function oe(le,fe,se,he){Ke(le),Ke(fe),Ke(he),Ke(fe),Ke(se),Ke(he);let O=s.length/3,Ve=v.generateSideWallUV(i,s,O-6,O-3,O-2,O-1);De(Ve[0]),De(Ve[1]),De(Ve[3]),De(Ve[1]),De(Ve[2]),De(Ve[3])}function Ke(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function De(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Gx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ec[s.type]().fromJSON(s)),new n(i,e.options)}},Vx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],u=e[i*3+2],d=e[s*3],h=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-u),new Ae(d,1-p),new Ae(x,1-m)]:[new Ae(o,1-l),new Ae(f,1-u),new Ae(h,1-p),new Ae(g,1-m)]}};function Gx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pi=class n extends On{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,u=e/o,d=t/l,h=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let v=m*d-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+c*m,y=v+c*(m+1),b=v+1+c*(m+1),S=v+1+c*m;h.push(M,y,S),h.push(y,b,S)}this.setIndex(h),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bn=class n extends On{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new B,d=new B,h=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],M=m/i,y=0;m===0&&a===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(s+S*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+S*r)*Math.sin(a+M*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(S+y,1-M),v.push(c++)}f.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let M=f[m][v+1],y=f[m][v],b=f[m+1][v],S=f[m+1][v+1];(m!==0||a>0)&&h.push(M,y,S),(m!==i-1||l<Math.PI)&&h.push(y,b,S)}this.setIndex(h),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ii=class n extends On{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],u=[],d=new B,h=new B,p=new B;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let v=m/s*r;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),c.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(h,d).normalize(),f.push(p.x,p.y,p.z),u.push(m/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(m,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Nr=class n extends On{constructor(e=new ko(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Ae,f=new B,u=[],d=[],h=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(h,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),v(),m()}function g(M){f=e.getPointAt(M/t,f);let y=a.normals[M],b=a.binormals[M];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,_=Math.sin(T),w=-Math.cos(T);l.x=w*y.x+_*b.x,l.y=w*y.y+_*b.y,l.z=w*y.z+_*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let b=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),T=(s+1)*M+y,_=(s+1)*(M-1)+y;p.push(b,S,_),p.push(S,T,_)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ec[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function zr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=zr(n[t]);for(let s in i)e[s]=i[s]}return e}function Hx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var jm={clone:zr,merge:Rn},Wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wx,this.fragmentShader=Xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=Hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Rc=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pc=class extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ic(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var Ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends Ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=e,o=2*t-i;break;case yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=e,l=2*i-t;break;case yh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-h)*g+(1.5+h)*x+.5*p,y=h*g-h*x;for(let b=0;b!==o;++b)r[b]=m*a[f+b]+v*a[c+b]+M*a[l+b]+y*a[u+b];return r}},Dc=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),u=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*f;return r}},Fc=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Uc=class extends Ks{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.settings||this.DefaultSettings_,u=f.inTangents,d=f.outTangents;if(!u||!d){let x=(i-t)/(s-t),g=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*x;return r}let h=o*2,p=e-1;for(let x=0;x!==o;++x){let g=a[c+x],m=a[l+x],v=p*h+x*2,M=d[v],y=d[v+1],b=e*h+x*2,S=u[b],T=u[b+1],_=(i-t)/(s-t),w,R,A,F,D;for(let C=0;C<8;C++){w=_*_,R=w*_,A=1-_,F=A*A,D=F*A;let U=D*t+3*F*_*M+3*A*w*S+R*s-i;if(Math.abs(U)<1e-10)break;let N=3*F*(M-t)+6*A*_*(S-M)+3*w*(s-S);if(Math.abs(N)<1e-10)break;_=_-U/N,_=Math.max(0,Math.min(1,_))}r[x]=D*g+3*F*_*y+3*A*w*T+R*m}return r}},ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ic(t,this.TimeBufferType),this.values=ic(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ic(e.times,Array),values:ic(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break;case xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ac,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,h=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[h+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[u+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=xc;var $s=class extends ii{constructor(e,t,i){super(e,t,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=yo;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="color";var kc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="number";var Oc=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)$i.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ho=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends ii{constructor(e,t,i){super(e,t,i)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=yo;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends ii{constructor(e,t,i,s){super(e,t,i,s)}};Bc.prototype.ValueTypeName="vector";var zc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){let h=c[u],p=c[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qm=new zc,Vc=class{constructor(e){this.manager=e!==void 0?e:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var sc=new B,rc=new $i,Yi=new B,Wo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,rc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(sc,rc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xs=new B,lm=new Ae,cm=new Ae,Cn=class extends Wo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_c*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,lm,cm),t.subVectors(cm,lm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var kr=class extends Wo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ba=-90,Sa=1,Gc=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(ba,Sa,e,t);s.layers=this.layers,this.add(s);let r=new Cn(ba,Sa,e,t);r.layers=this.layers,this.add(r);let a=new Cn(ba,Sa,e,t);a.layers=this.layers,this.add(a);let o=new Cn(ba,Sa,e,t);o.layers=this.layers,this.add(o);let l=new Cn(ba,Sa,e,t);l.layers=this.layers,this.add(l);let c=new Cn(ba,Sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Hc=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Kh="\\[\\]\\.:\\/",qx=new RegExp("["+Kh+"]","g"),$h="[^"+Kh+"]",Yx="[^"+Kh.replace("\\.","")+"]",Zx=/((?:WC+[\/:])*)/.source.replace("WC",$h),Jx=/(WCOD+)?/.source.replace("WCOD",Yx),Kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),$x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),jx=new RegExp("^"+Zx+Jx+Kx+$x+"$"),Qx=["material","materials","bones","map"],Ah=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qx,"")}static parseTrackName(e){let t=jx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Ah;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sw=new Float32Array(1);function jh(n,e,t,i){let s=e1(i);switch(t){case Wh:return n*e;case Kc:return n*e/s.components*s.byteLength;case $c:return n*e/s.components*s.byteLength;case Br:return n*e*2/s.components*s.byteLength;case jc:return n*e*2/s.components*s.byteLength;case Xh:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case Qc:return n*e*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ko:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tf:case sf:return Math.max(n,16)*Math.max(e,8)/4;case ef:case nf:return Math.max(n,8)*Math.max(e,8)/2;case rf:case af:case lf:case cf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case of:case ff:case uf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case df:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _f:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Af:case Ef:case Cf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rf:case Pf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case If:case Lf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e1(n){switch(n){case si:case zh:return{byteLength:1,components:1};case La:case Vh:case ss:return{byteLength:2,components:1};case Zc:case Jc:return{byteLength:2,components:4};case ri:case Yc:case mi:return{byteLength:4,components:1};case Gh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function b0(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function n1(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let f=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,f);else{u.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<u.length;h++){let p=u[d],x=u[h];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let h=0,p=u.length;h<p;h++){let x=u[h];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var i1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,f1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u1=`#ifdef USE_BATCHING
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
#endif`,h1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g1=`#ifdef USE_IRIDESCENCE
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
#endif`,x1=`#ifdef USE_BUMPMAP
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,E1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C1=`vec3 transformedNormal = objectNormal;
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
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D1="gl_FragColor = linearToOutputTexel( gl_FragColor );",F1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,X1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z1=`uniform bool receiveShadow;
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
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,K1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h_=`#if defined( USE_POINTS_UV )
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
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,fv=`#define DISTANCE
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
}`,uv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define MATCAP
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
}`,bv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Cv=`#define TOON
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
}`,Rv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Fv=`uniform float rotation;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:i1,alphahash_pars_fragment:s1,alphamap_fragment:r1,alphamap_pars_fragment:a1,alphatest_fragment:o1,alphatest_pars_fragment:l1,aomap_fragment:c1,aomap_pars_fragment:f1,batching_pars_vertex:u1,batching_vertex:h1,begin_vertex:d1,beginnormal_vertex:p1,bsdfs:m1,iridescence_fragment:g1,bumpmap_pars_fragment:x1,clipping_planes_fragment:_1,clipping_planes_pars_fragment:v1,clipping_planes_pars_vertex:y1,clipping_planes_vertex:M1,color_fragment:b1,color_pars_fragment:S1,color_pars_vertex:w1,color_vertex:T1,common:A1,cube_uv_reflection_fragment:E1,defaultnormal_vertex:C1,displacementmap_pars_vertex:R1,displacementmap_vertex:P1,emissivemap_fragment:I1,emissivemap_pars_fragment:L1,colorspace_fragment:D1,colorspace_pars_fragment:F1,envmap_fragment:U1,envmap_common_pars_fragment:N1,envmap_pars_fragment:k1,envmap_pars_vertex:O1,envmap_physical_pars_fragment:J1,envmap_vertex:B1,fog_vertex:z1,fog_pars_vertex:V1,fog_fragment:G1,fog_pars_fragment:H1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:X1,lights_lambert_fragment:q1,lights_lambert_pars_fragment:Y1,lights_pars_begin:Z1,lights_toon_fragment:K1,lights_toon_pars_fragment:$1,lights_phong_fragment:j1,lights_phong_pars_fragment:Q1,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:o_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:f_,map_particle_fragment:u_,map_particle_pars_fragment:h_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:x_,morphtarget_pars_vertex:__,morphtarget_vertex:v_,normal_fragment_begin:y_,normal_fragment_maps:M_,normal_pars_fragment:b_,normal_pars_vertex:S_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:R_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:F_,dithering_pars_fragment:U_,roughnessmap_fragment:N_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:O_,shadowmap_pars_vertex:B_,shadowmap_vertex:z_,shadowmask_pars_fragment:V_,skinbase_vertex:G_,skinning_pars_vertex:H_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:Z_,tonemapping_pars_fragment:J_,transmission_fragment:K_,transmission_pars_fragment:$_,uv_pars_fragment:j_,uv_pars_vertex:Q_,uv_vertex:ev,worldpos_vertex:tv,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:av,cube_frag:ov,depth_vert:lv,depth_frag:cv,distance_vert:fv,distance_frag:uv,equirect_vert:hv,equirect_frag:dv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:xv,meshlambert_vert:_v,meshlambert_frag:vv,meshmatcap_vert:yv,meshmatcap_frag:Mv,meshnormal_vert:bv,meshnormal_frag:Sv,meshphong_vert:wv,meshphong_frag:Tv,meshphysical_vert:Av,meshphysical_frag:Ev,meshtoon_vert:Cv,meshtoon_frag:Rv,points_vert:Pv,points_frag:Iv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Fv,sprite_frag:Uv},Ce={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},as={basic:{uniforms:Rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Rn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Rn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new vt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Rn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Rn([Ce.points,Ce.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Rn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Rn([Ce.common,Ce.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Rn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Rn([Ce.sprite,Ce.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Rn([Ce.common,Ce.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Rn([Ce.lights,Ce.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};as.physical={uniforms:Rn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Uf={r:0,b:0,g:0},Vr=new ji,Nv=new Ut;function kv(n,e,t,i,s,r){let a=new vt(0),o=s===!0?0:1,l,c,f=null,u=0,d=null;function h(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(v){let M=!1,y=h(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,M){let y=h(M);y&&(y.isCubeTexture||y.mapping===qo)?(c===void 0&&(c=new Pt(new ts(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:zr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Vr.copy(M.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(Vr)),c.material.toneMapped=yt.getTransfer(y.colorSpace)!==Rt,(f!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Pt(new Pi(2,2),new Qt({name:"BackgroundMaterial",uniforms:zr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=yt.getTransfer(y.colorSpace)!==Rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(Uf,Jh(n)),t.buffers.color.setClear(Uf.r,Uf.g,Uf.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:x,dispose:m}}function Ov(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(A,F,D,C,I){let U=!1,N=u(A,C,D,F);r!==N&&(r=N,c(r.object)),U=h(A,C,D,I),U&&p(A,C,D,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(A,F,D,C),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function f(A){return n.deleteVertexArray(A)}function u(A,F,D,C){let I=C.wireframe===!0,U=i[F.id];U===void 0&&(U={},i[F.id]=U);let N=A.isInstancedMesh===!0?A.id:0,H=U[N];H===void 0&&(H={},U[N]=H);let Z=H[D.id];Z===void 0&&(Z={},H[D.id]=Z);let X=Z[I];return X===void 0&&(X=d(l()),Z[I]=X),X}function d(A){let F=[],D=[],C=[];for(let I=0;I<t;I++)F[I]=0,D[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:C,object:A,attributes:{},index:null}}function h(A,F,D,C){let I=r.attributes,U=F.attributes,N=0,H=D.getAttributes();for(let Z in H)if(H[Z].location>=0){let q=I[Z],ne=U[Z];if(ne===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(ne=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(ne=A.instanceColor)),q===void 0||q.attribute!==ne||ne&&q.data!==ne.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function p(A,F,D,C){let I={},U=F.attributes,N=0,H=D.getAttributes();for(let Z in H)if(H[Z].location>=0){let q=U[Z];q===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let ne={};ne.attribute=q,q&&q.data&&(ne.data=q.data),I[Z]=ne,N++}r.attributes=I,r.attributesNum=N,r.index=C}function x(){let A=r.newAttributes;for(let F=0,D=A.length;F<D;F++)A[F]=0}function g(A){m(A,0)}function m(A,F){let D=r.newAttributes,C=r.enabledAttributes,I=r.attributeDivisors;D[A]=1,C[A]===0&&(n.enableVertexAttribArray(A),C[A]=1),I[A]!==F&&(n.vertexAttribDivisor(A,F),I[A]=F)}function v(){let A=r.newAttributes,F=r.enabledAttributes;for(let D=0,C=F.length;D<C;D++)F[D]!==A[D]&&(n.disableVertexAttribArray(D),F[D]=0)}function M(A,F,D,C,I,U,N){N===!0?n.vertexAttribIPointer(A,F,D,I,U):n.vertexAttribPointer(A,F,D,C,I,U)}function y(A,F,D,C){x();let I=C.attributes,U=D.getAttributes(),N=F.defaultAttributeValues;for(let H in U){let Z=U[H];if(Z.location>=0){let X=I[H];if(X===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),X!==void 0){let q=X.normalized,ne=X.itemSize,_e=e.get(X);if(_e===void 0)continue;let Se=_e.buffer,Oe=_e.type,te=_e.bytesPerElement,$=Oe===n.INT||Oe===n.UNSIGNED_INT||X.gpuType===Yc;if(X.isInterleavedBufferAttribute){let j=X.data,pe=j.stride,me=X.offset;if(j.isInstancedInterleavedBuffer){for(let oe=0;oe<Z.locationSize;oe++)m(Z.location+oe,j.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let oe=0;oe<Z.locationSize;oe++)g(Z.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let oe=0;oe<Z.locationSize;oe++)M(Z.location+oe,ne/Z.locationSize,Oe,q,pe*te,(me+ne/Z.locationSize*oe)*te,$)}else{if(X.isInstancedBufferAttribute){for(let j=0;j<Z.locationSize;j++)m(Z.location+j,X.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let j=0;j<Z.locationSize;j++)g(Z.location+j);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let j=0;j<Z.locationSize;j++)M(Z.location+j,ne/Z.locationSize,Oe,q,ne*te,ne/Z.locationSize*j*te,$)}}else if(N!==void 0){let q=N[H];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(Z.location,q);break;case 3:n.vertexAttrib3fv(Z.location,q);break;case 4:n.vertexAttrib4fv(Z.location,q);break;default:n.vertexAttrib1fv(Z.location,q)}}}}v()}function b(){w();for(let A in i){let F=i[A];for(let D in F){let C=F[D];for(let I in C){let U=C[I];for(let N in U)f(U[N].object),delete U[N];delete C[I]}}delete i[A]}}function S(A){if(i[A.id]===void 0)return;let F=i[A.id];for(let D in F){let C=F[D];for(let I in C){let U=C[I];for(let N in U)f(U[N].object),delete U[N];delete C[I]}}delete i[A.id]}function T(A){for(let F in i){let D=i[F];for(let C in D){let I=D[C];if(I[A.id]===void 0)continue;let U=I[A.id];for(let N in U)f(U[N].object),delete U[N];delete I[A.id]}}}function _(A){for(let F in i){let D=i[F],C=A.isInstancedMesh===!0?A.id:0,I=D[C];if(I!==void 0){for(let U in I){let N=I[U];for(let H in N)f(N[H].object),delete N[H];delete I[U]}delete D[C],Object.keys(D).length===0&&delete i[F]}}}function w(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Bv(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function a(c,f,u){u!==0&&(n.drawArraysInstanced(i,c,f,u),t.update(f,i,u))}function o(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,u);let h=0;for(let p=0;p<u;p++)h+=f[p];t.update(h,i,1)}function l(c,f,u,d){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<c.length;p++)a(c[p],f[p],d[p]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x]*d[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==qn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let _=T===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==si&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mi&&!_)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(et("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:S}}function Vv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Zi,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||i!==0||s;return s=d,i=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let v=r?0:i,M=v*4,y=m.clippingState||null;l.value=y,y=f(p,d,M,h);for(let b=0;b!==M;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,h,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=h+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=h;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var tr=4,e0=[.125,.215,.35,.446,.526,.582],Hr=20,Gv=256,jo=new kr,t0=new vt,Qh=null,ed=0,td=0,nd=!1,Hv=new B,kf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Hv}=r;Qh=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Qh,ed,td),this._renderer.xr.enabled=nd,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qh=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:ss,format:qn,colorSpace:Rr,depthBuffer:!1},s=n0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=n0(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Wv(r)),this._blurMaterial=qv(r,e,t),this._ggxMaterial=Xv(r,e,t)}return s}_compileMaterial(e){let t=new Pt(new On,e);this._renderer.compile(t,jo)}_sceneToCubeUV(e,t,i,s,r){let l=new Cn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(t0),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pt(new ts,new bn({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,m=!0):(g.color.copy(t0),m=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[M]));let b=this._cubeSize;Ua(s,y*b,M>2?b:0,b,b),u.setRenderTarget(s),m&&u.render(x,l),u.render(e,l)}u.toneMapping=h,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Qs||e.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=i0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ua(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,jo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),d=0+c*1.25,h=u*d,{_lodMax:p}=this,x=this._sizeLods[i],g=3*x*(i>p-tr?i-p+tr:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=p-t,Ua(r,g,m,3*x,2*x),s.setRenderTarget(r),s.render(o,jo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,Ua(e,g,m,3*x,2*x),s.setRenderTarget(e),s.render(o,jo)}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&je("blur direction must be either latitudinal or longitudinal!");let f=3,u=this._lodMeshes[s];u.material=c;let d=c.uniforms,h=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Hr-1),x=r/p,g=isFinite(r)?1+Math.floor(f*x):Hr;g>Hr&&et(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hr}`);let m=[],v=0;for(let T=0;T<Hr;++T){let _=T/x,w=Math.exp(-_*_/2);m.push(w),T===0?v+=w:T<g&&(v+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=p,d.mipInt.value=M-i;let y=this._sizeLods[s],b=3*y*(s>M-tr?s-M+tr:0),S=4*(this._cubeSize-y);Ua(t,b,S,3*y,2*y),l.setRenderTarget(t),l.render(u,jo)}};function Wv(n){let e=[],t=[],i=[],s=n,r=n-tr+1+e0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-tr?l=e0[a-n+tr-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*h),M=new Float32Array(g*p*h),y=new Float32Array(m*p*h);for(let S=0;S<h;S++){let T=S%3*2/3-1,_=S>2?0:-1,w=[T,_,0,T+2/3,_,0,T+2/3,_+1,0,T,_,0,T+2/3,_+1,0,T,_+1,0];v.set(w,x*p*S),M.set(d,g*p*S);let R=[S,S,S,S,S,S];y.set(R,m*p*S)}let b=new On;b.setAttribute("position",new Xn(v,x)),b.setAttribute("uv",new Xn(M,g)),b.setAttribute("faceIndex",new Xn(y,m)),i.push(new Pt(b,null)),s>tr&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function n0(n,e,t){let i=new kn(n,e,t);return i.texture.mapping=qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ua(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Xv(n,e,t){return new Qt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Gv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zf(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function qv(n,e,t){let i=new Float32Array(Hr),s=new B(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zf(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function i0(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zf(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function s0(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function zf(){return`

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
	`}var Of=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:ns});r.uniforms.tEquirect.value=t;let a=new Pt(s,r),o=t.minFilter;return t.minFilter===is&&(t.minFilter=rn),new Gc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function Yv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Wc||h===Xc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Of(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,p=h===Wc||h===Xc,x=h===Qs||h===Or;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new kf(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new kf(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,h){return h===Wc?d.mapping=Qs:h===Xc&&(d.mapping=Or),d}function l(d){let h=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Zv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wo("WebGLRenderer: "+i+" extension not supported."),s}}}function Jv(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function c(u){let d=[],h=u.index,p=u.attributes.position,x=0;if(p===void 0)return;if(h!==null){let v=h.array;x=h.version;for(let M=0,y=v.length;M<y;M+=3){let b=v[M+0],S=v[M+1],T=v[M+2];d.push(b,S,S,T,T,b)}}else{let v=p.array;x=p.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let b=M+0,S=M+1,T=M+2;d.push(b,S,S,T,T,b)}}let g=new(p.count>=65535?Co:Eo)(d,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function f(u){let d=r.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function Kv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,d*a,p),t.update(h,i,p))}function f(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=h[m];t.update(g,i,1)}function u(d,h,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,h[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=h[v]*x[v];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function $v(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jv(n,e,t){let i=new WeakMap,s=new Gt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;h===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*u),T=new To(S,y,b,u);T.type=mi,T.needsUpdate=!0;let _=M*4;for(let R=0;R<u;R++){let A=g[R],F=m[R],D=v[R],C=y*b*4*R;for(let I=0;I<A.count;I++){let U=I*_;h===!0&&(s.fromBufferAttribute(A,I),S[C+U+0]=s.x,S[C+U+1]=s.y,S[C+U+2]=s.z,S[C+U+3]=0),p===!0&&(s.fromBufferAttribute(F,I),S[C+U+4]=s.x,S[C+U+5]=s.y,S[C+U+6]=s.z,S[C+U+7]=0),x===!0&&(s.fromBufferAttribute(D,I),S[C+U+8]=s.x,S[C+U+9]=s.y,S[C+U+10]=s.z,S[C+U+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Ae(y,b)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Qv(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var ey={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Fh]:"CINEON_TONE_MAPPING",[Uh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function ty(n,e,t,i,s){let r=new kn(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),a=new kn(e,t,{type:ss,depthBuffer:!1,stencilBuffer:!1}),o=new On;o.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let l=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Pt(o,l),f=new kr(-1,1,1,-1,0,1),u=null,d=null,h=!1,p,x=null,g=[],m=!1;this.setSize=function(v,M){r.setSize(v,M),a.setSize(v,M);for(let y=0;y<g.length;y++){let b=g[y];b.setSize&&b.setSize(v,M)}},this.setEffects=function(v){g=v,m=g.length>0&&g[0].isRenderPass===!0;let M=r.width,y=r.height;for(let b=0;b<g.length;b++){let S=g[b];S.setSize&&S.setSize(M,y)}},this.begin=function(v,M){if(h||v.toneMapping===Li&&g.length===0)return!1;if(x=M,M!==null){let y=M.width,b=M.height;(r.width!==y||r.height!==b)&&this.setSize(y,b)}return m===!1&&v.setRenderTarget(r),p=v.toneMapping,v.toneMapping=Li,!0},this.hasRenderPass=function(){return m},this.end=function(v,M){v.toneMapping=p,h=!0;let y=r,b=a;for(let S=0;S<g.length;S++){let T=g[S];if(T.enabled!==!1&&(T.render(v,b,y,M),T.needsSwap!==!1)){let _=y;y=b,b=_}}if(u!==v.outputColorSpace||d!==v.toneMapping){u=v.outputColorSpace,d=v.toneMapping,l.defines={},yt.getTransfer(u)===Rt&&(l.defines.SRGB_TRANSFER="");let S=ey[d];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(x),v.render(c,f),x=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var S0=new Nn,rd=new es(1,1),w0=new To,T0=new Mc,A0=new Io,r0=[],a0=[],o0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function ka(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=r0[s];if(r===void 0&&(r=new Float32Array(s),r0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vf(n,e){let t=a0[e];t===void 0&&(t=new Int32Array(e),a0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function ay(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;c0.set(i),n.uniformMatrix2fv(this.addr,!1,c0),ln(t,i)}}function oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;l0.set(i),n.uniformMatrix3fv(this.addr,!1,l0),ln(t,i)}}function ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;o0.set(i),n.uniformMatrix4fv(this.addr,!1,o0),ln(t,i)}}function cy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function dy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rd.compareFunction=t.isReversedDepthBuffer()?Ff:Df,r=rd):r=S0,t.setTexture2D(e||r,s)}function _y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||T0,s)}function vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||A0,s)}function yy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||w0,s)}function My(n){switch(n){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return ay;case 35675:return oy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return fy;case 35668:case 35672:return uy;case 35669:case 35673:return hy;case 5125:return dy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return yy}}function by(n,e){n.uniform1fv(this.addr,e)}function Sy(n,e){let t=ka(e,this.size,2);n.uniform2fv(this.addr,t)}function wy(n,e){let t=ka(e,this.size,3);n.uniform3fv(this.addr,t)}function Ty(n,e){let t=ka(e,this.size,4);n.uniform4fv(this.addr,t)}function Ay(n,e){let t=ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ey(n,e){let t=ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cy(n,e){let t=ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ry(n,e){n.uniform1iv(this.addr,e)}function Py(n,e){n.uniform2iv(this.addr,e)}function Iy(n,e){n.uniform3iv(this.addr,e)}function Ly(n,e){n.uniform4iv(this.addr,e)}function Dy(n,e){n.uniform1uiv(this.addr,e)}function Fy(n,e){n.uniform2uiv(this.addr,e)}function Uy(n,e){n.uniform3uiv(this.addr,e)}function Ny(n,e){n.uniform4uiv(this.addr,e)}function ky(n,e,t){let i=this.cache,s=e.length,r=Vf(t,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=rd:a=S0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Oy(n,e,t){let i=this.cache,s=e.length,r=Vf(t,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||T0,r[a])}function By(n,e,t){let i=this.cache,s=e.length,r=Vf(t,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||A0,r[a])}function zy(n,e,t){let i=this.cache,s=e.length,r=Vf(t,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||w0,r[a])}function Vy(n){switch(n){case 5126:return by;case 35664:return Sy;case 35665:return wy;case 35666:return Ty;case 35674:return Ay;case 35675:return Ey;case 35676:return Cy;case 5124:case 35670:return Ry;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Fy;case 36295:return Uy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}var ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=My(t.type)}},od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vy(t.type)}},ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},id=/(\w+)(\])?(\[|\.)?/g;function f0(n,e){n.seq.push(e),n.map[e.id]=e}function Gy(n,e,t){let i=n.name,s=i.length;for(id.lastIndex=0;;){let r=id.exec(i),a=id.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){f0(t,c===void 0?new ad(o,n,e):new od(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new ld(o),f0(t,u)),t=u}}}var Na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Gy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function u0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Hy=37297,Wy=0;function Xy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var h0=new ot;function qy(n){yt._getMatrix(h0,yt.workingColorSpace,n);let e=`mat3( ${h0.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Mo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function d0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Xy(n.getShaderSource(e),o)}else return r}function Yy(n,e){let t=qy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Zy={[Lh]:"Linear",[Dh]:"Reinhard",[Fh]:"Cineon",[Uh]:"ACESFilmic",[kh]:"AgX",[Oh]:"Neutral",[Nh]:"Custom"};function Jy(n,e){let t=Zy[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nf=new B;function Ky(){yt.getLuminanceCoefficients(Nf);let n=Nf.x.toFixed(4),e=Nf.y.toFixed(4),t=Nf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $y(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function jy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function el(n){return n!==""}function p0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function m0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(n){return n.replace(eM,nM)}var tM=new Map;function nM(n,e){let t=ft[e];if(t===void 0){let i=tM.get(e);if(i!==void 0)t=ft[i],et('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return cd(t)}var iM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(n){return n.replace(iM,sM)}function sM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function x0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var rM={[Xo]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function aM(n){return rM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oM={[Qs]:"ENVMAP_TYPE_CUBE",[Or]:"ENVMAP_TYPE_CUBE",[qo]:"ENVMAP_TYPE_CUBE_UV"};function lM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":oM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var cM={[Or]:"ENVMAP_MODE_REFRACTION"};function fM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uM={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[Im]:"ENVMAP_BLENDING_MIX",[Lm]:"ENVMAP_BLENDING_ADD"};function hM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":uM[n.combine]||"ENVMAP_BLENDING_NONE"}function dM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function pM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=aM(t),c=lM(t),f=fM(t),u=hM(t),d=dM(t),h=$y(t),p=jy(r),x=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(el).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(el).join(`
`),m.length>0&&(m+=`
`)):(g=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),m=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ft.tonemapping_pars_fragment:"",t.toneMapping!==Li?Jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Yy("linearToOutputTexel",t.outputColorSpace),Ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),a=cd(a),a=p0(a,t),a=m0(a,t),o=cd(o),o=p0(o,t),o=m0(o,t),a=g0(a),o=g0(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=v+g+a,y=v+m+o,b=u0(s,s.VERTEX_SHADER,M),S=u0(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(S)||"",I=F.trim(),U=D.trim(),N=C.trim(),H=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,S);else{let X=d0(s,b,"vertex"),q=d0(s,S,"fragment");je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+X+`
`+q)}else I!==""?et("WebGLProgram: Program Info Log:",I):(U===""||N==="")&&(Z=!1);Z&&(A.diagnostics={runnable:H,programLog:I,vertexShader:{log:U,prefix:g},fragmentShader:{log:N,prefix:m}})}s.deleteShader(b),s.deleteShader(S),_=new Na(s,x),w=Qy(s,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Hy)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var mM=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ud(e),t.set(e,i)),i}},ud=class{constructor(e){this.id=mM++,this.code=e,this.usedTimes=0}};function gM(n,e,t,i,s,r){let a=new Ao,o=new fd,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,d=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,w,R,A,F){let D=A.fog,C=F.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||I,U),H=N&&N.mapping===qo?N.image.height:null,Z=h[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=X!==void 0?X.length:0,ne=0;C.morphAttributes.position!==void 0&&(ne=1),C.morphAttributes.normal!==void 0&&(ne=2),C.morphAttributes.color!==void 0&&(ne=3);let _e,Se,Oe,te;if(Z){let It=as[Z];_e=It.vertexShader,Se=It.fragmentShader}else _e=_.vertexShader,Se=_.fragmentShader,o.update(_),Oe=o.getVertexShaderID(_),te=o.getFragmentShaderID(_);let $=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),pe=F.isInstancedMesh===!0,me=F.isBatchedMesh===!0,oe=!!_.map,Ke=!!_.matcap,De=!!N,le=!!_.aoMap,fe=!!_.lightMap,se=!!_.bumpMap,he=!!_.normalMap,O=!!_.displacementMap,Ve=!!_.emissiveMap,de=!!_.metalnessMap,Ne=!!_.roughnessMap,xe=_.anisotropy>0,k=_.clearcoat>0,E=_.dispersion>0,V=_.iridescence>0,Q=_.sheen>0,ce=_.transmission>0,ie=xe&&!!_.anisotropyMap,ke=k&&!!_.clearcoatMap,ve=k&&!!_.clearcoatNormalMap,We=k&&!!_.clearcoatRoughnessMap,be=V&&!!_.iridescenceMap,ue=V&&!!_.iridescenceThicknessMap,ae=Q&&!!_.sheenColorMap,we=Q&&!!_.sheenRoughnessMap,Ue=!!_.specularMap,Te=!!_.specularColorMap,nt=!!_.specularIntensityMap,G=ce&&!!_.transmissionMap,ye=ce&&!!_.thicknessMap,Me=!!_.gradientMap,ze=!!_.alphaMap,ge=_.alphaTest>0,re=!!_.alphaHash,Ge=!!_.extensions,st=Li;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(st=n.toneMapping);let Ot={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:Se,defines:_.defines,customVertexShaderID:Oe,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:me,batchingColor:me&&F._colorsTexture!==null,instancing:pe,instancingColor:pe&&F.instanceColor!==null,instancingMorph:pe&&F.morphTexture!==null,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Rr,alphaToCoverage:!!_.alphaToCoverage,map:oe,matcap:Ke,envMap:De,envMapMode:De&&N.mapping,envMapCubeUVHeight:H,aoMap:le,lightMap:fe,bumpMap:se,normalMap:he,displacementMap:O,emissiveMap:Ve,normalMapObjectSpace:he&&_.normalMapType===Nm,normalMapTangentSpace:he&&_.normalMapType===Um,metalnessMap:de,roughnessMap:Ne,anisotropy:xe,anisotropyMap:ie,clearcoat:k,clearcoatMap:ke,clearcoatNormalMap:ve,clearcoatRoughnessMap:We,dispersion:E,iridescence:V,iridescenceMap:be,iridescenceThicknessMap:ue,sheen:Q,sheenColorMap:ae,sheenRoughnessMap:we,specularMap:Ue,specularColorMap:Te,specularIntensityMap:nt,transmission:ce,transmissionMap:G,thicknessMap:ye,gradientMap:Me,opaque:_.transparent===!1&&_.blending===Ar&&_.alphaToCoverage===!1,alphaMap:ze,alphaTest:ge,alphaHash:re,combine:_.combine,mapUv:oe&&p(_.map.channel),aoMapUv:le&&p(_.aoMap.channel),lightMapUv:fe&&p(_.lightMap.channel),bumpMapUv:se&&p(_.bumpMap.channel),normalMapUv:he&&p(_.normalMap.channel),displacementMapUv:O&&p(_.displacementMap.channel),emissiveMapUv:Ve&&p(_.emissiveMap.channel),metalnessMapUv:de&&p(_.metalnessMap.channel),roughnessMapUv:Ne&&p(_.roughnessMap.channel),anisotropyMapUv:ie&&p(_.anisotropyMap.channel),clearcoatMapUv:ke&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(_.sheenRoughnessMap.channel),specularMapUv:Ue&&p(_.specularMap.channel),specularColorMapUv:Te&&p(_.specularColorMap.channel),specularIntensityMapUv:nt&&p(_.specularIntensityMap.channel),transmissionMapUv:G&&p(_.transmissionMap.channel),thicknessMapUv:ye&&p(_.thicknessMap.channel),alphaMapUv:ze&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(he||xe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!C.attributes.uv&&(oe||ze),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&he===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:F.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:oe&&_.map.isVideoTexture===!0&&yt.getTransfer(_.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ve&&_.emissiveMap.isVideoTexture===!0&&yt.getTransfer(_.emissiveMap.colorSpace)===Rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===zn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ge&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&_.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function g(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)w.push(R),w.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(w,_),v(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function v(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let w=h[_.type],R;if(w){let A=as[w];R=jm.clone(A.uniforms)}else R=_.uniforms;return R}function y(_,w){let R=f.get(w);return R!==void 0?++R.usedTimes:(R=new pM(n,w,_,s),c.push(R),f.set(w,R)),R}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:T}}function xM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _M(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function _0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function v0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,x,g,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,h,p,x,g,m){let v=o(d,h,p,x,g,m);p.transmission>0?i.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(d,h,p,x,g,m){let v=o(d,h,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,h){t.length>1&&t.sort(d||_M),i.length>1&&i.sort(h||_0),s.length>1&&s.sort(h||_0)}function u(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function vM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new v0,n.set(i,[a])):s>=r.length?(a=new v0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function yM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new vt};break;case"SpotLight":t={position:new B,direction:new B,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function MM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bM=0;function SM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wM(n){let e=new yM,t=MM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Ut,a=new Ut;function o(c){let f=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let h=0,p=0,x=0,g=0,m=0,v=0,M=0,y=0,b=0,S=0,T=0;c.sort(SM);for(let w=0,R=c.length;w<R;w++){let A=c[w],F=A.color,D=A.intensity,C=A.distance,I=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Br?I=A.shadow.map.texture:I=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)f+=F.r*D,u+=F.g*D,d+=F.b*D;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],D);T++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,H=t.get(A);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,i.directionalShadow[h]=H,i.directionalShadowMap[h]=I,i.directionalShadowMatrix[h]=A.shadow.matrix,v++}i.directional[h]=U,h++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(F).multiplyScalar(D),U.distance=C,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[x]=U;let N=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,N.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=N.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=I,y++}x++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(F).multiplyScalar(D),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=U,g++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let N=A.shadow,H=t.get(A);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,H.shadowCameraNear=N.camera.near,H.shadowCameraFar=N.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=I,i.pointShadowMatrix[p]=A.shadow.matrix,M++}i.point[p]=U,p++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(D),U.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[m]=U,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let _=i.hash;(_.directionalLength!==h||_.pointLength!==p||_.spotLength!==x||_.rectAreaLength!==g||_.hemiLength!==m||_.numDirectionalShadows!==v||_.numPointShadows!==M||_.numSpotShadows!==y||_.numSpotMaps!==b||_.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,_.directionalLength=h,_.pointLength=p,_.spotLength=x,_.rectAreaLength=g,_.hemiLength=m,_.numDirectionalShadows=v,_.numPointShadows=M,_.numSpotShadows=y,_.numSpotMaps=b,_.numLightProbes=T,i.version=bM++)}function l(c,f){let u=0,d=0,h=0,p=0,x=0,g=f.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let M=c[m];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(M.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function y0(n){let e=new wM(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function TM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new y0(n),e.set(s,[o])):r>=a.length?(o=new y0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EM=`uniform sampler2D shadow_pass;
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
}`,CM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],RM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],M0=new Ut,Qo=new B,sd=new B;function PM(n,e,t){let i=new Po,s=new Ae,r=new Ae,a=new Gt,o=new Pc,l=new Ic,c={},f=t.maxTextureSize,u={[bs]:zn,[zn]:bs,[an]:an},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:AM,fragmentShader:EM}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new On;p.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let m=this.type;this.render=function(S,T,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===hm&&(et("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Xo);let w=n.getRenderTarget(),R=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ns),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=m!==this.type;D&&T.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(I=>I.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,I=S.length;C<I;C++){let U=S[C],N=U.shadow;if(N===void 0){et("WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();s.multiply(H),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,N.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=Z,N.map===null||D===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ia){if(U.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new kn(s.x,s.y,{format:Br,type:ss,minFilter:rn,magFilter:rn,generateMipmaps:!1}),N.map.texture.name=U.name+".shadowMap",N.map.depthTexture=new es(s.x,s.y,mi),N.map.depthTexture.name=U.name+".shadowMapDepth",N.map.depthTexture.format=Ki,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn}else U.isPointLight?(N.map=new Of(s.x),N.map.depthTexture=new Sc(s.x,ri)):(N.map=new kn(s.x,s.y),N.map.depthTexture=new es(s.x,s.y,ri)),N.map.depthTexture.name=U.name+".shadowMap",N.map.depthTexture.format=Ki,this.type===Xo?(N.map.depthTexture.compareFunction=Z?Ff:Df,N.map.depthTexture.minFilter=rn,N.map.depthTexture.magFilter=rn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn);N.camera.updateProjectionMatrix()}let X=N.map.isWebGLCubeRenderTarget?6:1;for(let q=0;q<X;q++){if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,q),n.clear();else{q===0&&(n.setRenderTarget(N.map),n.clear());let ne=N.getViewport(q);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),F.viewport(a)}if(U.isPointLight){let ne=N.camera,_e=N.matrix,Se=U.distance||ne.far;Se!==ne.far&&(ne.far=Se,ne.updateProjectionMatrix()),Qo.setFromMatrixPosition(U.matrixWorld),ne.position.copy(Qo),sd.copy(ne.position),sd.add(CM[q]),ne.up.copy(RM[q]),ne.lookAt(sd),ne.updateMatrixWorld(),_e.makeTranslation(-Qo.x,-Qo.y,-Qo.z),M0.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),N._frustum.setFromProjectionMatrix(M0,ne.coordinateSystem,ne.reversedDepth)}else N.updateMatrices(U);i=N.getFrustum(),y(T,_,N.camera,U,this.type)}N.isPointLightShadow!==!0&&this.type===Ia&&v(N,_),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,R,A)};function v(S,T){let _=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new kn(s.x,s.y,{format:Br,type:ss})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,_,d,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,_,h,x,null)}function M(S,T,_,w){let R=null,A=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)R=A;else if(R=_.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=R.uuid,D=T.uuid,C=c[F];C===void 0&&(C={},c[F]=C);let I=C[D];I===void 0&&(I=R.clone(),C[D]=I,T.addEventListener("dispose",b)),R=I}if(R.visible=T.visible,R.wireframe=T.wireframe,w===Ia?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:u[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=_}return R}function y(S,T,_,w,R){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Ia)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let D=e.update(S),C=S.material;if(Array.isArray(C)){let I=D.groups;for(let U=0,N=I.length;U<N;U++){let H=I[U],Z=C[H.materialIndex];if(Z&&Z.visible){let X=M(S,Z,w,R);S.onBeforeShadow(n,S,T,_,D,X,H),n.renderBufferDirect(_,null,D,X,S,H),S.onAfterShadow(n,S,T,_,D,X,H)}}}else if(C.visible){let I=M(S,C,w,R);S.onBeforeShadow(n,S,T,_,D,I,null),n.renderBufferDirect(_,null,D,I,S,null),S.onAfterShadow(n,S,T,_,D,I,null)}}let F=S.children;for(let D=0,C=F.length;D<C;D++)y(F[D],T,_,w,R)}function b(S){S.target.removeEventListener("dispose",b);for(let _ in c){let w=c[_],R=S.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function IM(n,e){function t(){let G=!1,ye=new Gt,Me=null,ze=new Gt(0,0,0,0);return{setMask:function(ge){Me!==ge&&!G&&(n.colorMask(ge,ge,ge,ge),Me=ge)},setLocked:function(ge){G=ge},setClear:function(ge,re,Ge,st,Ot){Ot===!0&&(ge*=st,re*=st,Ge*=st),ye.set(ge,re,Ge,st),ze.equals(ye)===!1&&(n.clearColor(ge,re,Ge,st),ze.copy(ye))},reset:function(){G=!1,Me=null,ze.set(-1,0,0,0)}}}function i(){let G=!1,ye=!1,Me=null,ze=null,ge=null;return{setReversed:function(re){if(ye!==re){let Ge=e.get("EXT_clip_control");re?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ye=re;let st=ge;ge=null,this.setClear(st)}},getReversed:function(){return ye},setTest:function(re){re?$(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(re){Me!==re&&!G&&(n.depthMask(re),Me=re)},setFunc:function(re){if(ye&&(re=qm[re]),ze!==re){switch(re){case cc:n.depthFunc(n.NEVER);break;case fc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ze=re}},setLocked:function(re){G=re},setClear:function(re){ge!==re&&(ge=re,ye&&(re=1-re),n.clearDepth(re))},reset:function(){G=!1,Me=null,ze=null,ge=null,ye=!1}}}function s(){let G=!1,ye=null,Me=null,ze=null,ge=null,re=null,Ge=null,st=null,Ot=null;return{setTest:function(It){G||(It?$(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(It){ye!==It&&!G&&(n.stencilMask(It),ye=It)},setFunc:function(It,ls,cs){(Me!==It||ze!==ls||ge!==cs)&&(n.stencilFunc(It,ls,cs),Me=It,ze=ls,ge=cs)},setOp:function(It,ls,cs){(re!==It||Ge!==ls||st!==cs)&&(n.stencilOp(It,ls,cs),re=It,Ge=ls,st=cs)},setLocked:function(It){G=It},setClear:function(It){Ot!==It&&(n.clearStencil(It),Ot=It)},reset:function(){G=!1,ye=null,Me=null,ze=null,ge=null,re=null,Ge=null,st=null,Ot=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},u={},d=new WeakMap,h=[],p=null,x=!1,g=null,m=null,v=null,M=null,y=null,b=null,S=null,T=new vt(0,0,0),_=0,w=!1,R=null,A=null,F=null,D=null,C=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,N=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=N>=1):H.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=N>=2);let Z=null,X={},q=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),_e=new Gt().fromArray(q),Se=new Gt().fromArray(ne);function Oe(G,ye,Me,ze){let ge=new Uint8Array(4),re=n.createTexture();n.bindTexture(G,re),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<Me;Ge++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ye+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return re}let te={};te[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(Er),se(!1),he(Eh),$(n.CULL_FACE),le(ns);function $(G){f[G]!==!0&&(n.enable(G),f[G]=!0)}function j(G){f[G]!==!1&&(n.disable(G),f[G]=!1)}function pe(G,ye){return u[G]!==ye?(n.bindFramebuffer(G,ye),u[G]=ye,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ye),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function me(G,ye){let Me=h,ze=!1;if(G){Me=d.get(ye),Me===void 0&&(Me=[],d.set(ye,Me));let ge=G.textures;if(Me.length!==ge.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Ge=ge.length;re<Ge;re++)Me[re]=n.COLOR_ATTACHMENT0+re;Me.length=ge.length,ze=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,ze=!0);ze&&n.drawBuffers(Me)}function oe(G){return p!==G?(n.useProgram(G),p=G,!0):!1}let Ke={[Ys]:n.FUNC_ADD,[pm]:n.FUNC_SUBTRACT,[mm]:n.FUNC_REVERSE_SUBTRACT};Ke[gm]=n.MIN,Ke[xm]=n.MAX;let De={[_m]:n.ZERO,[vm]:n.ONE,[ym]:n.SRC_COLOR,[oc]:n.SRC_ALPHA,[Am]:n.SRC_ALPHA_SATURATE,[wm]:n.DST_COLOR,[bm]:n.DST_ALPHA,[Mm]:n.ONE_MINUS_SRC_COLOR,[lc]:n.ONE_MINUS_SRC_ALPHA,[Tm]:n.ONE_MINUS_DST_COLOR,[Sm]:n.ONE_MINUS_DST_ALPHA,[Em]:n.CONSTANT_COLOR,[Cm]:n.ONE_MINUS_CONSTANT_COLOR,[Rm]:n.CONSTANT_ALPHA,[Pm]:n.ONE_MINUS_CONSTANT_ALPHA};function le(G,ye,Me,ze,ge,re,Ge,st,Ot,It){if(G===ns){x===!0&&(j(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),G!==dm){if(G!==g||It!==w){if((m!==Ys||y!==Ys)&&(n.blendEquation(n.FUNC_ADD),m=Ys,y=Ys),It)switch(G){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ch:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",G);break}else switch(G){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ch:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",G);break}v=null,M=null,b=null,S=null,T.set(0,0,0),_=0,g=G,w=It}return}ge=ge||ye,re=re||Me,Ge=Ge||ze,(ye!==m||ge!==y)&&(n.blendEquationSeparate(Ke[ye],Ke[ge]),m=ye,y=ge),(Me!==v||ze!==M||re!==b||Ge!==S)&&(n.blendFuncSeparate(De[Me],De[ze],De[re],De[Ge]),v=Me,M=ze,b=re,S=Ge),(st.equals(T)===!1||Ot!==_)&&(n.blendColor(st.r,st.g,st.b,Ot),T.copy(st),_=Ot),g=G,w=!1}function fe(G,ye){G.side===an?j(n.CULL_FACE):$(n.CULL_FACE);let Me=G.side===zn;ye&&(Me=!Me),se(Me),G.blending===Ar&&G.transparent===!1?le(ns):le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let ze=G.stencilWrite;o.setTest(ze),ze&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ve(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(G){R!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),R=G)}function he(G){G!==fm?($(n.CULL_FACE),G!==A&&(G===Eh?n.cullFace(n.BACK):G===um?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),A=G}function O(G){G!==F&&(U&&n.lineWidth(G),F=G)}function Ve(G,ye,Me){G?($(n.POLYGON_OFFSET_FILL),(D!==ye||C!==Me)&&(D=ye,C=Me,a.getReversed()&&(ye=-ye),n.polygonOffset(ye,Me))):j(n.POLYGON_OFFSET_FILL)}function de(G){G?$(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function Ne(G){G===void 0&&(G=n.TEXTURE0+I-1),Z!==G&&(n.activeTexture(G),Z=G)}function xe(G,ye,Me){Me===void 0&&(Z===null?Me=n.TEXTURE0+I-1:Me=Z);let ze=X[Me];ze===void 0&&(ze={type:void 0,texture:void 0},X[Me]=ze),(ze.type!==G||ze.texture!==ye)&&(Z!==Me&&(n.activeTexture(Me),Z=Me),n.bindTexture(G,ye||te[G]),ze.type=G,ze.texture=ye)}function k(){let G=X[Z];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function Q(){try{n.texSubImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function ce(){try{n.texSubImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function ve(){try{n.texStorage2D(...arguments)}catch(G){je("WebGLState:",G)}}function We(){try{n.texStorage3D(...arguments)}catch(G){je("WebGLState:",G)}}function be(){try{n.texImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function ue(){try{n.texImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function ae(G){_e.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),_e.copy(G))}function we(G){Se.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Se.copy(G))}function Ue(G,ye){let Me=c.get(ye);Me===void 0&&(Me=new WeakMap,c.set(ye,Me));let ze=Me.get(G);ze===void 0&&(ze=n.getUniformBlockIndex(ye,G.name),Me.set(G,ze))}function Te(G,ye){let ze=c.get(ye).get(G);l.get(ye)!==ze&&(n.uniformBlockBinding(ye,ze,G.__bindingPointIndex),l.set(ye,ze))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Z=null,X={},u={},d=new WeakMap,h=[],p=null,x=!1,g=null,m=null,v=null,M=null,y=null,b=null,S=null,T=new vt(0,0,0),_=0,w=!1,R=null,A=null,F=null,D=null,C=null,_e.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:j,bindFramebuffer:pe,drawBuffers:me,useProgram:oe,setBlending:le,setMaterial:fe,setFlipSided:se,setCullFace:he,setLineWidth:O,setPolygonOffset:Ve,setScissorTest:de,activeTexture:Ne,bindTexture:xe,unbindTexture:k,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:be,texImage3D:ue,updateUBOMapping:Ue,uniformBlockBinding:Te,texStorage2D:ve,texStorage3D:We,texSubImage2D:Q,texSubImage3D:ce,compressedTexSubImage2D:ie,compressedTexSubImage3D:ke,scissor:ae,viewport:we,reset:nt}}function LM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,f=new WeakMap,u,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,E){return h?new OffscreenCanvas(k,E):So("canvas")}function x(k,E,V){let Q=1,ce=xe(k);if((ce.width>V||ce.height>V)&&(Q=V/Math.max(ce.width,ce.height)),Q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let ie=Math.floor(Q*ce.width),ke=Math.floor(Q*ce.height);u===void 0&&(u=p(ie,ke));let ve=E?p(ie,ke):u;return ve.width=ie,ve.height=ke,ve.getContext("2d").drawImage(k,0,0,ie,ke),et("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ie+"x"+ke+")."),ve}else return"data"in k&&et("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),k;return k}function g(k){return k.generateMipmaps}function m(k){n.generateMipmap(k)}function v(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(k,E,V,Q,ce=!1){if(k!==null){if(n[k]!==void 0)return n[k];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ie=E;if(E===n.RED&&(V===n.FLOAT&&(ie=n.R32F),V===n.HALF_FLOAT&&(ie=n.R16F),V===n.UNSIGNED_BYTE&&(ie=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ie=n.R8UI),V===n.UNSIGNED_SHORT&&(ie=n.R16UI),V===n.UNSIGNED_INT&&(ie=n.R32UI),V===n.BYTE&&(ie=n.R8I),V===n.SHORT&&(ie=n.R16I),V===n.INT&&(ie=n.R32I)),E===n.RG&&(V===n.FLOAT&&(ie=n.RG32F),V===n.HALF_FLOAT&&(ie=n.RG16F),V===n.UNSIGNED_BYTE&&(ie=n.RG8)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ie=n.RG8UI),V===n.UNSIGNED_SHORT&&(ie=n.RG16UI),V===n.UNSIGNED_INT&&(ie=n.RG32UI),V===n.BYTE&&(ie=n.RG8I),V===n.SHORT&&(ie=n.RG16I),V===n.INT&&(ie=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),V===n.UNSIGNED_INT&&(ie=n.RGB32UI),V===n.BYTE&&(ie=n.RGB8I),V===n.SHORT&&(ie=n.RGB16I),V===n.INT&&(ie=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),V===n.UNSIGNED_INT&&(ie=n.RGBA32UI),V===n.BYTE&&(ie=n.RGBA8I),V===n.SHORT&&(ie=n.RGBA16I),V===n.INT&&(ie=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),E===n.RGBA){let ke=ce?Mo:yt.getTransfer(Q);V===n.FLOAT&&(ie=n.RGBA32F),V===n.HALF_FLOAT&&(ie=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ie=ke===Rt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(k,E){let V;return k?E===null||E===ri||E===Da?V=n.DEPTH24_STENCIL8:E===mi?V=n.DEPTH32F_STENCIL8:E===La&&(V=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ri||E===Da?V=n.DEPTH_COMPONENT24:E===mi?V=n.DEPTH_COMPONENT32F:E===La&&(V=n.DEPTH_COMPONENT16),V}function b(k,E){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==pn&&k.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function S(k){let E=k.target;E.removeEventListener("dispose",S),_(E),E.isVideoTexture&&f.delete(E)}function T(k){let E=k.target;E.removeEventListener("dispose",T),R(E)}function _(k){let E=i.get(k);if(E.__webglInit===void 0)return;let V=k.source,Q=d.get(V);if(Q){let ce=Q[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&w(k),Object.keys(Q).length===0&&d.delete(V)}i.remove(k)}function w(k){let E=i.get(k);n.deleteTexture(E.__webglTexture);let V=k.source,Q=d.get(V);delete Q[E.__cacheKey],a.memory.textures--}function R(k){let E=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ce=0;ce<E.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(E.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=k.textures;for(let Q=0,ce=V.length;Q<ce;Q++){let ie=i.get(V[Q]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),a.memory.textures--),i.remove(V[Q])}i.remove(k)}let A=0;function F(){A=0}function D(){let k=A;return k>=s.maxTextures&&et("WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),A+=1,k}function C(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function I(k,E){let V=i.get(k);if(k.isVideoTexture&&de(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&V.__version!==k.version){let Q=k.image;if(Q===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{te(V,k,E);return}}else k.isExternalTexture&&(V.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function U(k,E){let V=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&V.__version!==k.version){te(V,k,E);return}else k.isExternalTexture&&(V.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function N(k,E){let V=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&V.__version!==k.version){te(V,k,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function H(k,E){let V=i.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&V.__version!==k.version){$(V,k,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let Z={[Cr]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},X={[pn]:n.NEAREST,[Dm]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[qc]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},q={[km]:n.NEVER,[Gm]:n.ALWAYS,[Om]:n.LESS,[Df]:n.LEQUAL,[Bm]:n.EQUAL,[Ff]:n.GEQUAL,[zm]:n.GREATER,[Vm]:n.NOTEQUAL};function ne(k,E){if(E.type===mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===rn||E.magFilter===qc||E.magFilter===Yo||E.magFilter===is||E.minFilter===rn||E.minFilter===qc||E.minFilter===Yo||E.minFilter===is)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,Z[E.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,Z[E.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,Z[E.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,X[E.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pn||E.minFilter!==Yo&&E.minFilter!==is||E.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function _e(k,E){let V=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",S));let Q=E.source,ce=d.get(Q);ce===void 0&&(ce={},d.set(Q,ce));let ie=C(E);if(ie!==k.__cacheKey){ce[ie]===void 0&&(ce[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[ie].usedTimes++;let ke=ce[k.__cacheKey];ke!==void 0&&(ce[k.__cacheKey].usedTimes--,ke.usedTimes===0&&w(E)),k.__cacheKey=ie,k.__webglTexture=ce[ie].texture}return V}function Se(k,E,V){return Math.floor(Math.floor(k/V)/E)}function Oe(k,E,V,Q){let ie=k.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,Q,E.data);else{ie.sort((ue,ae)=>ue.start-ae.start);let ke=0;for(let ue=1;ue<ie.length;ue++){let ae=ie[ke],we=ie[ue],Ue=ae.start+ae.count,Te=Se(we.start,E.width,4),nt=Se(ae.start,E.width,4);we.start<=Ue+1&&Te===nt&&Se(we.start+we.count-1,E.width,4)===Te?ae.count=Math.max(ae.count,we.start+we.count-ae.start):(++ke,ie[ke]=we)}ie.length=ke+1;let ve=n.getParameter(n.UNPACK_ROW_LENGTH),We=n.getParameter(n.UNPACK_SKIP_PIXELS),be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ue=0,ae=ie.length;ue<ae;ue++){let we=ie[ue],Ue=Math.floor(we.start/4),Te=Math.ceil(we.count/4),nt=Ue%E.width,G=Math.floor(Ue/E.width),ye=Te,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,nt,G,ye,Me,V,Q,E.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function te(k,E,V){let Q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=n.TEXTURE_3D);let ce=_e(k,E),ie=E.source;t.bindTexture(Q,k.__webglTexture,n.TEXTURE0+V);let ke=i.get(ie);if(ie.version!==ke.__version||ce===!0){t.activeTexture(n.TEXTURE0+V);let ve=yt.getPrimaries(yt.workingColorSpace),We=E.colorSpace===Ts?null:yt.getPrimaries(E.colorSpace),be=E.colorSpace===Ts||ve===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ue=x(E.image,!1,s.maxTextureSize);ue=Ne(E,ue);let ae=r.convert(E.format,E.colorSpace),we=r.convert(E.type),Ue=M(E.internalFormat,ae,we,E.colorSpace,E.isVideoTexture);ne(Q,E);let Te,nt=E.mipmaps,G=E.isVideoTexture!==!0,ye=ke.__version===void 0||ce===!0,Me=ie.dataReady,ze=b(E,ue);if(E.isDepthTexture)Ue=y(E.format===er,E.type),ye&&(G?t.texStorage2D(n.TEXTURE_2D,1,Ue,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Ue,ue.width,ue.height,0,ae,we,null));else if(E.isDataTexture)if(nt.length>0){G&&ye&&t.texStorage2D(n.TEXTURE_2D,ze,Ue,nt[0].width,nt[0].height);for(let ge=0,re=nt.length;ge<re;ge++)Te=nt[ge],G?Me&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Te.width,Te.height,ae,we,Te.data):t.texImage2D(n.TEXTURE_2D,ge,Ue,Te.width,Te.height,0,ae,we,Te.data);E.generateMipmaps=!1}else G?(ye&&t.texStorage2D(n.TEXTURE_2D,ze,Ue,ue.width,ue.height),Me&&Oe(E,ue,ae,we)):t.texImage2D(n.TEXTURE_2D,0,Ue,ue.width,ue.height,0,ae,we,ue.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Ue,nt[0].width,nt[0].height,ue.depth);for(let ge=0,re=nt.length;ge<re;ge++)if(Te=nt[ge],E.format!==qn)if(ae!==null)if(G){if(Me)if(E.layerUpdates.size>0){let Ge=jh(Te.width,Te.height,E.format,E.type);for(let st of E.layerUpdates){let Ot=Te.data.subarray(st*Ge/Te.data.BYTES_PER_ELEMENT,(st+1)*Ge/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,st,Te.width,Te.height,1,ae,Ot)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Te.width,Te.height,ue.depth,ae,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,Ue,Te.width,Te.height,ue.depth,0,Te.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Te.width,Te.height,ue.depth,ae,we,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,Ue,Te.width,Te.height,ue.depth,0,ae,we,Te.data)}else{G&&ye&&t.texStorage2D(n.TEXTURE_2D,ze,Ue,nt[0].width,nt[0].height);for(let ge=0,re=nt.length;ge<re;ge++)Te=nt[ge],E.format!==qn?ae!==null?G?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,Te.width,Te.height,ae,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,Ue,Te.width,Te.height,0,Te.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Me&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Te.width,Te.height,ae,we,Te.data):t.texImage2D(n.TEXTURE_2D,ge,Ue,Te.width,Te.height,0,ae,we,Te.data)}else if(E.isDataArrayTexture)if(G){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Ue,ue.width,ue.height,ue.depth),Me)if(E.layerUpdates.size>0){let ge=jh(ue.width,ue.height,E.format,E.type);for(let re of E.layerUpdates){let Ge=ue.data.subarray(re*ge/ue.data.BYTES_PER_ELEMENT,(re+1)*ge/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,ue.width,ue.height,1,ae,we,Ge)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ae,we,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,ue.width,ue.height,ue.depth,0,ae,we,ue.data);else if(E.isData3DTexture)G?(ye&&t.texStorage3D(n.TEXTURE_3D,ze,Ue,ue.width,ue.height,ue.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ae,we,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,ue.width,ue.height,ue.depth,0,ae,we,ue.data);else if(E.isFramebufferTexture){if(ye)if(G)t.texStorage2D(n.TEXTURE_2D,ze,Ue,ue.width,ue.height);else{let ge=ue.width,re=ue.height;for(let Ge=0;Ge<ze;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Ue,ge,re,0,ae,we,null),ge>>=1,re>>=1}}else if(nt.length>0){if(G&&ye){let ge=xe(nt[0]);t.texStorage2D(n.TEXTURE_2D,ze,Ue,ge.width,ge.height)}for(let ge=0,re=nt.length;ge<re;ge++)Te=nt[ge],G?Me&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,ae,we,Te):t.texImage2D(n.TEXTURE_2D,ge,Ue,ae,we,Te);E.generateMipmaps=!1}else if(G){if(ye){let ge=xe(ue);t.texStorage2D(n.TEXTURE_2D,ze,Ue,ge.width,ge.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,we,ue)}else t.texImage2D(n.TEXTURE_2D,0,Ue,ae,we,ue);g(E)&&m(Q),ke.__version=ie.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function $(k,E,V){if(E.image.length!==6)return;let Q=_e(k,E),ce=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+V);let ie=i.get(ce);if(ce.version!==ie.__version||Q===!0){t.activeTexture(n.TEXTURE0+V);let ke=yt.getPrimaries(yt.workingColorSpace),ve=E.colorSpace===Ts?null:yt.getPrimaries(E.colorSpace),We=E.colorSpace===Ts||ke===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let be=E.isCompressedTexture||E.image[0].isCompressedTexture,ue=E.image[0]&&E.image[0].isDataTexture,ae=[];for(let re=0;re<6;re++)!be&&!ue?ae[re]=x(E.image[re],!0,s.maxCubemapSize):ae[re]=ue?E.image[re].image:E.image[re],ae[re]=Ne(E,ae[re]);let we=ae[0],Ue=r.convert(E.format,E.colorSpace),Te=r.convert(E.type),nt=M(E.internalFormat,Ue,Te,E.colorSpace),G=E.isVideoTexture!==!0,ye=ie.__version===void 0||Q===!0,Me=ce.dataReady,ze=b(E,we);ne(n.TEXTURE_CUBE_MAP,E);let ge;if(be){G&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,nt,we.width,we.height);for(let re=0;re<6;re++){ge=ae[re].mipmaps;for(let Ge=0;Ge<ge.length;Ge++){let st=ge[Ge];E.format!==qn?Ue!==null?G?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ge,0,0,st.width,st.height,Ue,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ge,nt,st.width,st.height,0,st.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ge,0,0,st.width,st.height,Ue,Te,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ge,nt,st.width,st.height,0,Ue,Te,st.data)}}}else{if(ge=E.mipmaps,G&&ye){ge.length>0&&ze++;let re=xe(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,nt,re.width,re.height)}for(let re=0;re<6;re++)if(ue){G?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ae[re].width,ae[re].height,Ue,Te,ae[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,nt,ae[re].width,ae[re].height,0,Ue,Te,ae[re].data);for(let Ge=0;Ge<ge.length;Ge++){let Ot=ge[Ge].image[re].image;G?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ge+1,0,0,Ot.width,Ot.height,Ue,Te,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ge+1,nt,Ot.width,Ot.height,0,Ue,Te,Ot.data)}}else{G?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ue,Te,ae[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,nt,Ue,Te,ae[re]);for(let Ge=0;Ge<ge.length;Ge++){let st=ge[Ge];G?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ge+1,0,0,Ue,Te,st.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ge+1,nt,Ue,Te,st.image[re])}}}g(E)&&m(n.TEXTURE_CUBE_MAP),ie.__version=ce.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function j(k,E,V,Q,ce,ie){let ke=r.convert(V.format,V.colorSpace),ve=r.convert(V.type),We=M(V.internalFormat,ke,ve,V.colorSpace),be=i.get(E),ue=i.get(V);if(ue.__renderTarget=E,!be.__hasExternalTextures){let ae=Math.max(1,E.width>>ie),we=Math.max(1,E.height>>ie);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ie,We,ae,we,E.depth,0,ke,ve,null):t.texImage2D(ce,ie,We,ae,we,0,ke,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Ve(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ce,ue.__webglTexture,0,O(E)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ce,ue.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(k,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,k),E.depthBuffer){let Q=E.depthTexture,ce=Q&&Q.isDepthTexture?Q.type:null,ie=y(E.stencilBuffer,ce),ke=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(E),ie,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(E),ie,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ie,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,k)}else{let Q=E.textures;for(let ce=0;ce<Q.length;ce++){let ie=Q[ce],ke=r.convert(ie.format,ie.colorSpace),ve=r.convert(ie.type),We=M(ie.internalFormat,ke,ve,ie.colorSpace);Ve(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(E),We,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(E),We,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,We,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(k,E,V){let Q=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=i.get(E.depthTexture);if(ce.__renderTarget=E,(!ce.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Q){if(ce.__webglInit===void 0&&(ce.__webglInit=!0,E.depthTexture.addEventListener("dispose",S)),ce.__webglTexture===void 0){ce.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E.depthTexture);let be=r.convert(E.depthTexture.format),ue=r.convert(E.depthTexture.type),ae;E.depthTexture.format===Ki?ae=n.DEPTH_COMPONENT24:E.depthTexture.format===er&&(ae=n.DEPTH24_STENCIL8);for(let we=0;we<6;we++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ae,E.width,E.height,0,be,ue,null)}}else I(E.depthTexture,0);let ie=ce.__webglTexture,ke=O(E),ve=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,We=E.depthTexture.format===er?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ki)Ve(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,We,ve,ie,0,ke):n.framebufferTexture2D(n.FRAMEBUFFER,We,ve,ie,0);else if(E.depthTexture.format===er)Ve(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,We,ve,ie,0,ke):n.framebufferTexture2D(n.FRAMEBUFFER,We,ve,ie,0);else throw new Error("Unknown depthTexture format")}function oe(k){let E=i.get(k),V=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let Q=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",ce)};Q.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=Q}if(k.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let Q=0;Q<6;Q++)me(E.__webglFramebuffer[Q],k,Q);else{let Q=k.texture.mipmaps;Q&&Q.length>0?me(E.__webglFramebuffer[0],k,0):me(E.__webglFramebuffer,k,0)}else if(V){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=n.createRenderbuffer(),pe(E.__webglDepthbuffer[Q],k,!1);else{let ce=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ie)}}else{let Q=k.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),pe(E.__webglDepthbuffer,k,!1);else{let ce=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(k,E,V){let Q=i.get(k);E!==void 0&&j(Q.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&oe(k)}function De(k){let E=k.texture,V=i.get(k),Q=i.get(E);k.addEventListener("dispose",T);let ce=k.textures,ie=k.isWebGLCubeRenderTarget===!0,ke=ce.length>1;if(ke||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=E.version,a.memory.textures++),ie){V.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ve]=[];for(let We=0;We<E.mipmaps.length;We++)V.__webglFramebuffer[ve][We]=n.createFramebuffer()}else V.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ve=0;ve<E.mipmaps.length;ve++)V.__webglFramebuffer[ve]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ke)for(let ve=0,We=ce.length;ve<We;ve++){let be=i.get(ce[ve]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&Ve(k)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ve=0;ve<ce.length;ve++){let We=ce[ve];V.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ve]);let be=r.convert(We.format,We.colorSpace),ue=r.convert(We.type),ae=M(We.internalFormat,be,ue,We.colorSpace,k.isXRRenderTarget===!0),we=O(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,we,ae,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,V.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(V.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0)for(let We=0;We<E.mipmaps.length;We++)j(V.__webglFramebuffer[ve][We],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We);else j(V.__webglFramebuffer[ve],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(E)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ve=0,We=ce.length;ve<We;ve++){let be=ce[ve],ue=i.get(be),ae=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ae=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,ue.__webglTexture),ne(ae,be),j(V.__webglFramebuffer,k,be,n.COLOR_ATTACHMENT0+ve,ae,0),g(be)&&m(ae)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ve=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,Q.__webglTexture),ne(ve,E),E.mipmaps&&E.mipmaps.length>0)for(let We=0;We<E.mipmaps.length;We++)j(V.__webglFramebuffer[We],k,E,n.COLOR_ATTACHMENT0,ve,We);else j(V.__webglFramebuffer,k,E,n.COLOR_ATTACHMENT0,ve,0);g(E)&&m(ve),t.unbindTexture()}k.depthBuffer&&oe(k)}function le(k){let E=k.textures;for(let V=0,Q=E.length;V<Q;V++){let ce=E[V];if(g(ce)){let ie=v(k),ke=i.get(ce).__webglTexture;t.bindTexture(ie,ke),m(ie),t.unbindTexture()}}}let fe=[],se=[];function he(k){if(k.samples>0){if(Ve(k)===!1){let E=k.textures,V=k.width,Q=k.height,ce=n.COLOR_BUFFER_BIT,ie=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(k),ve=E.length>1;if(ve)for(let be=0;be<E.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let We=k.texture.mipmaps;We&&We.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let be=0;be<E.length;be++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[be]);let ue=i.get(E[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,V,Q,0,0,V,Q,ce,n.NEAREST),l===!0&&(fe.length=0,se.length=0,fe.push(n.COLOR_ATTACHMENT0+be),k.depthBuffer&&k.resolveDepthBuffer===!1&&(fe.push(ie),se.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let be=0;be<E.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,ke.__webglColorRenderbuffer[be]);let ue=i.get(E[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let E=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function O(k){return Math.min(s.maxSamples,k.samples)}function Ve(k){let E=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function de(k){let E=a.render.frame;f.get(k)!==E&&(f.set(k,E),k.update())}function Ne(k,E){let V=k.colorSpace,Q=k.format,ce=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||V!==Rr&&V!==Ts&&(yt.getTransfer(V)===Rt?(Q!==qn||ce!==si)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",V)),E}function xe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=N,this.setTextureCube=H,this.rebindTextures=Ke,this.setupRenderTarget=De,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function DM(n,e){function t(i,s=Ts){let r,a=yt.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zh)return n.BYTE;if(i===Vh)return n.SHORT;if(i===La)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===ss)return n.HALF_FLOAT;if(i===Wh)return n.ALPHA;if(i===Xh)return n.RGB;if(i===qn)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===er)return n.DEPTH_STENCIL;if(i===Kc)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===Br)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===Zo||i===Jo||i===Ko||i===$o)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ef||i===tf||i===nf||i===sf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ef)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rf||i===af||i===of||i===lf||i===cf||i===ff||i===uf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rf||i===af)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===of)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lf)return r.COMPRESSED_R11_EAC;if(i===cf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ff)return r.COMPRESSED_RG11_EAC;if(i===uf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hf||i===df||i===pf||i===mf||i===gf||i===xf||i===_f||i===vf||i===yf||i===Mf||i===bf||i===Sf||i===wf||i===Tf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===df)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_f)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tf)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Af||i===Ef||i===Cf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Af)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ef)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rf||i===Pf||i===If||i===Lf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===If)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Da?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UM=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Do(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:FM,fragmentShader:UM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends Ss{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,p=null,x=typeof XRWebGLBinding<"u",g=new hd,m={},v=t.getContextAttributes(),M=null,y=null,b=[],S=[],T=new Ae,_=null,w=new Cn;w.viewport=new Gt;let R=new Cn;R.viewport=new Gt;let A=[w,R],F=new Hc,D=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let $=b[te];return $===void 0&&($=new Ea,b[te]=$),$.getTargetRaySpace()},this.getControllerGrip=function(te){let $=b[te];return $===void 0&&($=new Ea,b[te]=$),$.getGripSpace()},this.getHand=function(te){let $=b[te];return $===void 0&&($=new Ea,b[te]=$),$.getHandSpace()};function I(te){let $=S.indexOf(te.inputSource);if($===-1)return;let j=b[$];j!==void 0&&(j.update(te.inputSource,te.frame,c||a),j.dispatchEvent({type:te.type,data:te.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",N);for(let te=0;te<b.length;te++){let $=S[te];$!==null&&(S[te]=null,b[te].disconnect($))}D=null,C=null,g.reset();for(let te in m)delete m[te];e.setRenderTarget(M),h=null,d=null,u=null,s=null,y=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,pe=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=v.stencil?er:Ki,pe=v.stencil?Da:ri);let oe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new kn(d.textureWidth,d.textureHeight,{format:qn,type:si,depthTexture:new es(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new kn(h.framebufferWidth,h.framebufferHeight,{format:qn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(te){for(let $=0;$<te.removed.length;$++){let j=te.removed[$],pe=S.indexOf(j);pe>=0&&(S[pe]=null,b[pe].disconnect(j))}for(let $=0;$<te.added.length;$++){let j=te.added[$],pe=S.indexOf(j);if(pe===-1){for(let oe=0;oe<b.length;oe++)if(oe>=S.length){S.push(j),pe=oe;break}else if(S[oe]===null){S[oe]=j,pe=oe;break}if(pe===-1)break}let me=b[pe];me&&me.connect(j)}}let H=new B,Z=new B;function X(te,$,j){H.setFromMatrixPosition($.matrixWorld),Z.setFromMatrixPosition(j.matrixWorld);let pe=H.distanceTo(Z),me=$.projectionMatrix.elements,oe=j.projectionMatrix.elements,Ke=me[14]/(me[10]-1),De=me[14]/(me[10]+1),le=(me[9]+1)/me[5],fe=(me[9]-1)/me[5],se=(me[8]-1)/me[0],he=(oe[8]+1)/oe[0],O=Ke*se,Ve=Ke*he,de=pe/(-se+he),Ne=de*-se;if($.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ne),te.translateZ(de),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),me[10]===-1)te.projectionMatrix.copy($.projectionMatrix),te.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let xe=Ke+de,k=De+de,E=O-Ne,V=Ve+(pe-Ne),Q=le*De/k*xe,ce=fe*De/k*xe;te.projectionMatrix.makePerspective(E,V,Q,ce,xe,k),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function q(te,$){$===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices($.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let $=te.near,j=te.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(j=g.depthFar)),F.near=R.near=w.near=$,F.far=R.far=w.far=j,(D!==F.near||C!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,C=F.far),F.layers.mask=te.layers.mask|6,w.layers.mask=F.layers.mask&-5,R.layers.mask=F.layers.mask&-3;let pe=te.parent,me=F.cameras;q(F,pe);for(let oe=0;oe<me.length;oe++)q(me[oe],pe);me.length===2?X(F,w,R):F.projectionMatrix.copy(w.projectionMatrix),ne(te,F,pe)};function ne(te,$,j){j===null?te.matrix.copy($.matrixWorld):(te.matrix.copy(j.matrixWorld),te.matrix.invert(),te.matrix.multiply($.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy($.projectionMatrix),te.projectionMatrixInverse.copy($.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=_c*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(te){return m[te]};let _e=null;function Se(te,$){if(f=$.getViewerPose(c||a),p=$,f!==null){let j=f.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let pe=!1;j.length!==F.cameras.length&&(F.cameras.length=0,pe=!0);for(let De=0;De<j.length;De++){let le=j[De],fe=null;if(h!==null)fe=h.getViewport(le);else{let he=u.getViewSubImage(d,le);fe=he.viewport,De===0&&(e.setRenderTargetTextures(y,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(y))}let se=A[De];se===void 0&&(se=new Cn,se.layers.enable(De),se.viewport=new Gt,A[De]=se),se.matrix.fromArray(le.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(le.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(fe.x,fe.y,fe.width,fe.height),De===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),pe===!0&&F.cameras.push(se)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let De=u.getDepthInformation(j[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let De=0;De<j.length;De++){let le=j[De].camera;if(le){let fe=m[le];fe||(fe=new Do,m[le]=fe);let se=u.getCameraImage(le);fe.sourceTexture=se}}}}for(let j=0;j<b.length;j++){let pe=S[j],me=b[j];pe!==null&&me!==void 0&&me.update(pe,$,c||a)}_e&&_e(te,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),p=null}let Oe=new b0;Oe.setAnimationLoop(Se),this.setAnimationLoop=function(te){_e=te},this.dispose=function(){}}},Gr=new ji,NM=new Ut;function kM(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Jh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,M,y){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===zn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===zn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,Gr.copy(y),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),g.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(Gr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let y=M.program;i.uniformBlockBinding(v,y)}function c(v,M){let y=s[v.id];y===void 0&&(p(v),y=f(v),s[v.id]=y,v.addEventListener("dispose",g));let b=M.program;i.updateUBOMapping(v,b);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function f(v){let M=u();v.__bindingPointIndex=M;let y=n.createBuffer(),b=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=s[v.id],y=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,T=y.length;S<T;S++){let _=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,R=_.length;w<R;w++){let A=_[w];if(h(A,S,w,b)===!0){let F=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],C=0;for(let I=0;I<D.length;I++){let U=D[I],N=x(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,F+C,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,C),C+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,y,b){let S=v.value,T=M+"_"+y;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let _=b[T];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return b[T]=S,!0}else if(_.equals(S)===!1)return _.copy(S),!0}return!1}function p(v){let M=v.uniforms,y=0,b=16;for(let T=0,_=M.length;T<_;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let R=0,A=w.length;R<A;R++){let F=w[R],D=Array.isArray(F.value)?F.value:[F.value];for(let C=0,I=D.length;C<I;C++){let U=D[C],N=x(U),H=y%b,Z=H%N.boundary,X=H+Z;y+=Z,X!==0&&b-X<N.storage&&(y+=b-X),F.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=N.storage}}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):et("WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){let M=v.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var BM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function zM(){return rs===null&&(rs=new Lr(BM,16,16,Br,ss),rs.name="DFG_LUT",rs.minFilter=rn,rs.magFilter=rn,rs.wrapS=Ji,rs.wrapT=Ji,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Bf=class{constructor(e={}){let{canvas:t=Hm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=si}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=h,g=new Set([Qc,jc,$c]),m=new Set([si,ri,La,Da,Zc,Jc]),v=new Uint32Array(4),M=new Int32Array(4),y=null,b=null,S=[],T=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1;this._outputColorSpace=ti;let A=0,F=0,D=null,C=-1,I=null,U=new Gt,N=new Gt,H=null,Z=new vt(0),X=0,q=t.width,ne=t.height,_e=1,Se=null,Oe=null,te=new Gt(0,0,q,ne),$=new Gt(0,0,q,ne),j=!1,pe=new Po,me=!1,oe=!1,Ke=new Ut,De=new B,le=new Gt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function he(){return D===null?_e:1}let O=i;function Ve(L,W){return t.getContext(L,W)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Ot,!1),O===null){let W="webgl2";if(O=Ve(W,L),O===null)throw Ve(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw je("WebGLRenderer: "+L.message),L}let de,Ne,xe,k,E,V,Q,ce,ie,ke,ve,We,be,ue,ae,we,Ue,Te,nt,G,ye,Me,ze;function ge(){de=new Zv(O),de.init(),ye=new DM(O,de),Ne=new zv(O,de,e,ye),xe=new IM(O,de),Ne.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),k=new $v(O),E=new xM,V=new LM(O,de,xe,E,Ne,ye,k),Q=new Yv(w),ce=new n1(O),Me=new Ov(O,ce),ie=new Jv(O,ce,k,Me),ke=new Qv(O,ie,ce,Me,k),Te=new jv(O,Ne,V),ae=new Vv(E),ve=new gM(w,Q,de,Ne,Me,ae),We=new kM(w,E),be=new vM,ue=new TM(de),Ue=new kv(w,Q,xe,ke,p,l),we=new PM(w,ke,Ne),ze=new OM(O,k,Ne,xe),nt=new Bv(O,de,k),G=new Kv(O,de,k),k.programs=ve.programs,w.capabilities=Ne,w.extensions=de,w.properties=E,w.renderLists=be,w.shadowMap=we,w.state=xe,w.info=k}ge(),x!==si&&(_=new ty(x,t.width,t.height,s,r));let re=new dd(w,O);this.xr=re,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let L=de.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=de.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(L){L!==void 0&&(_e=L,this.setSize(q,ne,!1))},this.getSize=function(L){return L.set(q,ne)},this.setSize=function(L,W,ee=!0){if(re.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}q=L,ne=W,t.width=Math.floor(L*_e),t.height=Math.floor(W*_e),ee===!0&&(t.style.width=L+"px",t.style.height=W+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(q*_e,ne*_e).floor()},this.setDrawingBufferSize=function(L,W,ee){q=L,ne=W,_e=ee,t.width=Math.floor(L*ee),t.height=Math.floor(W*ee),this.setViewport(0,0,L,W)},this.setEffects=function(L){if(x===si){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let W=0;W<L.length;W++)if(L[W].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(U)},this.getViewport=function(L){return L.copy(te)},this.setViewport=function(L,W,ee,K){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,W,ee,K),xe.viewport(U.copy(te).multiplyScalar(_e).round())},this.getScissor=function(L){return L.copy($)},this.setScissor=function(L,W,ee,K){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,W,ee,K),xe.scissor(N.copy($).multiplyScalar(_e).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(L){xe.setScissorTest(j=L)},this.setOpaqueSort=function(L){Se=L},this.setTransparentSort=function(L){Oe=L},this.getClearColor=function(L){return L.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,ee=!0){let K=0;if(L){let J=!1;if(D!==null){let Pe=D.texture.format;J=g.has(Pe)}if(J){let Pe=D.texture.type,Be=m.has(Pe),Ie=Ue.getClearColor(),He=Ue.getClearAlpha(),Ye=Ie.r,at=Ie.g,ut=Ie.b;Be?(v[0]=Ye,v[1]=at,v[2]=ut,v[3]=He,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Ye,M[1]=at,M[2]=ut,M[3]=He,O.clearBufferiv(O.COLOR,0,M))}else K|=O.COLOR_BUFFER_BIT}W&&(K|=O.DEPTH_BUFFER_BIT),ee&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ot,!1),Ue.dispose(),be.dispose(),ue.dispose(),E.dispose(),Q.dispose(),ke.dispose(),Me.dispose(),ze.dispose(),ve.dispose(),re.dispose(),re.removeEventListener("sessionstart",Ud),re.removeEventListener("sessionend",Nd),or.stop()};function Ge(L){L.preventDefault(),Yh("WebGLRenderer: Context Lost."),R=!0}function st(){Yh("WebGLRenderer: Context Restored."),R=!1;let L=k.autoReset,W=we.enabled,ee=we.autoUpdate,K=we.needsUpdate,J=we.type;ge(),k.autoReset=L,we.enabled=W,we.autoUpdate=ee,we.needsUpdate=K,we.type=J}function Ot(L){je("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function It(L){let W=L.target;W.removeEventListener("dispose",It),ls(W)}function ls(L){cs(L),E.remove(L)}function cs(L){let W=E.get(L).programs;W!==void 0&&(W.forEach(function(ee){ve.releaseProgram(ee)}),L.isShaderMaterial&&ve.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,ee,K,J,Pe){W===null&&(W=fe);let Be=J.isMesh&&J.matrixWorld.determinant()<0,Ie=Mg(L,W,ee,K,J);xe.setMaterial(K,Be);let He=ee.index,Ye=1;if(K.wireframe===!0){if(He=ie.getWireframeAttribute(ee),He===void 0)return;Ye=2}let at=ee.drawRange,ut=ee.attributes.position,Ze=at.start*Ye,Dt=(at.start+at.count)*Ye;Pe!==null&&(Ze=Math.max(Ze,Pe.start*Ye),Dt=Math.min(Dt,(Pe.start+Pe.count)*Ye)),He!==null?(Ze=Math.max(Ze,0),Dt=Math.min(Dt,He.count)):ut!=null&&(Ze=Math.max(Ze,0),Dt=Math.min(Dt,ut.count));let Kt=Dt-Ze;if(Kt<0||Kt===1/0)return;Me.setup(J,K,Ie,ee,He);let Zt,Ft=nt;if(He!==null&&(Zt=ce.get(He),Ft=G,Ft.setIndex(Zt)),J.isMesh)K.wireframe===!0?(xe.setLineWidth(K.wireframeLinewidth*he()),Ft.setMode(O.LINES)):Ft.setMode(O.TRIANGLES);else if(J.isLine){let Tn=K.linewidth;Tn===void 0&&(Tn=1),xe.setLineWidth(Tn*he()),J.isLineSegments?Ft.setMode(O.LINES):J.isLineLoop?Ft.setMode(O.LINE_LOOP):Ft.setMode(O.LINE_STRIP)}else J.isPoints?Ft.setMode(O.POINTS):J.isSprite&&Ft.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)wo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Ft.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Tn=J._multiDrawStarts,Xe=J._multiDrawCounts,$n=J._multiDrawCount,St=He?ce.get(He).bytesPerElement:1,yi=E.get(K).currentProgram.getUniforms();for(let ki=0;ki<$n;ki++)yi.setValue(O,"_gl_DrawID",ki),Ft.render(Tn[ki]/St,Xe[ki])}else if(J.isInstancedMesh)Ft.renderInstances(Ze,Kt,J.count);else if(ee.isInstancedBufferGeometry){let Tn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Xe=Math.min(ee.instanceCount,Tn);Ft.renderInstances(Ze,Kt,Xe)}else Ft.render(Ze,Kt)};function Fd(L,W,ee){L.transparent===!0&&L.side===an&&L.forceSinglePass===!1?(L.side=zn,L.needsUpdate=!0,pl(L,W,ee),L.side=bs,L.needsUpdate=!0,pl(L,W,ee),L.side=an):pl(L,W,ee)}this.compile=function(L,W,ee=null){ee===null&&(ee=L),b=ue.get(ee),b.init(W),T.push(b),ee.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),L!==ee&&L.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights();let K=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pe=J.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){let Ie=Pe[Be];Fd(Ie,ee,J),K.add(Ie)}else Fd(Pe,ee,J),K.add(Pe)}),b=T.pop(),K},this.compileAsync=function(L,W,ee=null){let K=this.compile(L,W,ee);return new Promise(J=>{function Pe(){if(K.forEach(function(Be){E.get(Be).currentProgram.isReady()&&K.delete(Be)}),K.size===0){J(L);return}setTimeout(Pe,10)}de.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let nu=null;function yg(L){nu&&nu(L)}function Ud(){or.stop()}function Nd(){or.start()}let or=new b0;or.setAnimationLoop(yg),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(L){nu=L,re.setAnimationLoop(L),L===null?or.stop():or.start()},re.addEventListener("sessionstart",Ud),re.addEventListener("sessionend",Nd),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;let ee=re.enabled===!0&&re.isPresenting===!0,K=_!==null&&(D===null||ee)&&_.begin(w,D);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(W),W=re.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,W,D),b=ue.get(L,T.length),b.init(W),T.push(b),Ke.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),pe.setFromProjectionMatrix(Ke,Ri,W.reversedDepth),oe=this.localClippingEnabled,me=ae.init(this.clippingPlanes,oe),y=be.get(L,S.length),y.init(),S.push(y),re.enabled===!0&&re.isPresenting===!0){let Be=w.xr.getDepthSensingMesh();Be!==null&&iu(Be,W,-1/0,w.sortObjects)}iu(L,W,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(Se,Oe),se=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,se&&Ue.addToRenderList(y,L),this.info.render.frame++,me===!0&&ae.beginShadows();let J=b.state.shadowsArray;if(we.render(J,L,W),me===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),(K&&_.hasRenderPass())===!1){let Be=y.opaque,Ie=y.transmissive;if(b.setupLights(),W.isArrayCamera){let He=W.cameras;if(Ie.length>0)for(let Ye=0,at=He.length;Ye<at;Ye++){let ut=He[Ye];Od(Be,Ie,L,ut)}se&&Ue.render(L);for(let Ye=0,at=He.length;Ye<at;Ye++){let ut=He[Ye];kd(y,L,ut,ut.viewport)}}else Ie.length>0&&Od(Be,Ie,L,W),se&&Ue.render(L),kd(y,L,W)}D!==null&&F===0&&(V.updateMultisampleRenderTarget(D),V.updateRenderTargetMipmap(D)),K&&_.end(w),L.isScene===!0&&L.onAfterRender(w,L,W),Me.resetDefaultState(),C=-1,I=null,T.pop(),T.length>0?(b=T[T.length-1],me===!0&&ae.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function iu(L,W,ee,K){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)ee=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||pe.intersectsSprite(L)){K&&le.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ke);let Be=ke.update(L),Ie=L.material;Ie.visible&&y.push(L,Be,Ie,ee,le.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||pe.intersectsObject(L))){let Be=ke.update(L),Ie=L.material;if(K&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),le.copy(L.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),le.copy(Be.boundingSphere.center)),le.applyMatrix4(L.matrixWorld).applyMatrix4(Ke)),Array.isArray(Ie)){let He=Be.groups;for(let Ye=0,at=He.length;Ye<at;Ye++){let ut=He[Ye],Ze=Ie[ut.materialIndex];Ze&&Ze.visible&&y.push(L,Be,Ze,ee,le.z,ut)}}else Ie.visible&&y.push(L,Be,Ie,ee,le.z,null)}}let Pe=L.children;for(let Be=0,Ie=Pe.length;Be<Ie;Be++)iu(Pe[Be],W,ee,K)}function kd(L,W,ee,K){let{opaque:J,transmissive:Pe,transparent:Be}=L;b.setupLightsView(ee),me===!0&&ae.setGlobalState(w.clippingPlanes,ee),K&&xe.viewport(U.copy(K)),J.length>0&&dl(J,W,ee),Pe.length>0&&dl(Pe,W,ee),Be.length>0&&dl(Be,W,ee),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Od(L,W,ee,K){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let Ze=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new kn(1,1,{generateMipmaps:!0,type:Ze?ss:si,minFilter:is,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Pe=b.state.transmissionRenderTarget[K.id],Be=K.viewport||U;Pe.setSize(Be.z*w.transmissionResolutionScale,Be.w*w.transmissionResolutionScale);let Ie=w.getRenderTarget(),He=w.getActiveCubeFace(),Ye=w.getActiveMipmapLevel();w.setRenderTarget(Pe),w.getClearColor(Z),X=w.getClearAlpha(),X<1&&w.setClearColor(16777215,.5),w.clear(),se&&Ue.render(ee);let at=w.toneMapping;w.toneMapping=Li;let ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),me===!0&&ae.setGlobalState(w.clippingPlanes,K),dl(L,ee,K),V.updateMultisampleRenderTarget(Pe),V.updateRenderTargetMipmap(Pe),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Dt=0,Kt=W.length;Dt<Kt;Dt++){let Zt=W[Dt],{object:Ft,geometry:Tn,material:Xe,group:$n}=Zt;if(Xe.side===an&&Ft.layers.test(K.layers)){let St=Xe.side;Xe.side=zn,Xe.needsUpdate=!0,Bd(Ft,ee,K,Tn,Xe,$n),Xe.side=St,Xe.needsUpdate=!0,Ze=!0}}Ze===!0&&(V.updateMultisampleRenderTarget(Pe),V.updateRenderTargetMipmap(Pe))}w.setRenderTarget(Ie,He,Ye),w.setClearColor(Z,X),ut!==void 0&&(K.viewport=ut),w.toneMapping=at}function dl(L,W,ee){let K=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Pe=L.length;J<Pe;J++){let Be=L[J],{object:Ie,geometry:He,group:Ye}=Be,at=Be.material;at.allowOverride===!0&&K!==null&&(at=K),Ie.layers.test(ee.layers)&&Bd(Ie,W,ee,He,at,Ye)}}function Bd(L,W,ee,K,J,Pe){L.onBeforeRender(w,W,ee,K,J,Pe),L.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(w,W,ee,K,L,Pe),J.transparent===!0&&J.side===an&&J.forceSinglePass===!1?(J.side=zn,J.needsUpdate=!0,w.renderBufferDirect(ee,W,K,J,L,Pe),J.side=bs,J.needsUpdate=!0,w.renderBufferDirect(ee,W,K,J,L,Pe),J.side=an):w.renderBufferDirect(ee,W,K,J,L,Pe),L.onAfterRender(w,W,ee,K,J,Pe)}function pl(L,W,ee){W.isScene!==!0&&(W=fe);let K=E.get(L),J=b.state.lights,Pe=b.state.shadowsArray,Be=J.state.version,Ie=ve.getParameters(L,J.state,Pe,W,ee),He=ve.getProgramCacheKey(Ie),Ye=K.programs;K.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let at=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;K.envMap=Q.get(L.envMap||K.environment,at),K.envMapRotation=K.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Ye===void 0&&(L.addEventListener("dispose",It),Ye=new Map,K.programs=Ye);let ut=Ye.get(He);if(ut!==void 0){if(K.currentProgram===ut&&K.lightsStateVersion===Be)return Vd(L,Ie),ut}else Ie.uniforms=ve.getUniforms(L),L.onBeforeCompile(Ie,w),ut=ve.acquireProgram(Ie,He),Ye.set(He,ut),K.uniforms=Ie.uniforms;let Ze=K.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ze.clippingPlanes=ae.uniform),Vd(L,Ie),K.needsLights=Sg(L),K.lightsStateVersion=Be,K.needsLights&&(Ze.ambientLightColor.value=J.state.ambient,Ze.lightProbe.value=J.state.probe,Ze.directionalLights.value=J.state.directional,Ze.directionalLightShadows.value=J.state.directionalShadow,Ze.spotLights.value=J.state.spot,Ze.spotLightShadows.value=J.state.spotShadow,Ze.rectAreaLights.value=J.state.rectArea,Ze.ltc_1.value=J.state.rectAreaLTC1,Ze.ltc_2.value=J.state.rectAreaLTC2,Ze.pointLights.value=J.state.point,Ze.pointLightShadows.value=J.state.pointShadow,Ze.hemisphereLights.value=J.state.hemi,Ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ze.spotLightMatrix.value=J.state.spotLightMatrix,Ze.spotLightMap.value=J.state.spotLightMap,Ze.pointShadowMatrix.value=J.state.pointShadowMatrix),K.currentProgram=ut,K.uniformsList=null,ut}function zd(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Na.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Vd(L,W){let ee=E.get(L);ee.outputColorSpace=W.outputColorSpace,ee.batching=W.batching,ee.batchingColor=W.batchingColor,ee.instancing=W.instancing,ee.instancingColor=W.instancingColor,ee.instancingMorph=W.instancingMorph,ee.skinning=W.skinning,ee.morphTargets=W.morphTargets,ee.morphNormals=W.morphNormals,ee.morphColors=W.morphColors,ee.morphTargetsCount=W.morphTargetsCount,ee.numClippingPlanes=W.numClippingPlanes,ee.numIntersection=W.numClipIntersection,ee.vertexAlphas=W.vertexAlphas,ee.vertexTangents=W.vertexTangents,ee.toneMapping=W.toneMapping}function Mg(L,W,ee,K,J){W.isScene!==!0&&(W=fe),V.resetTextureUnits();let Pe=W.fog,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Ie=D===null?w.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Rr,He=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ye=Q.get(K.envMap||Be,He),at=K.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ut=!!ee.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ze=!!ee.morphAttributes.position,Dt=!!ee.morphAttributes.normal,Kt=!!ee.morphAttributes.color,Zt=Li;K.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Zt=w.toneMapping);let Ft=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Tn=Ft!==void 0?Ft.length:0,Xe=E.get(K),$n=b.state.lights;if(me===!0&&(oe===!0||L!==I)){let cn=L===I&&K.id===C;ae.setState(K,L,cn)}let St=!1;K.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==$n.state.version||Xe.outputColorSpace!==Ie||J.isBatchedMesh&&Xe.batching===!1||!J.isBatchedMesh&&Xe.batching===!0||J.isBatchedMesh&&Xe.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Xe.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Xe.instancing===!1||!J.isInstancedMesh&&Xe.instancing===!0||J.isSkinnedMesh&&Xe.skinning===!1||!J.isSkinnedMesh&&Xe.skinning===!0||J.isInstancedMesh&&Xe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Xe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Xe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Xe.instancingMorph===!1&&J.morphTexture!==null||Xe.envMap!==Ye||K.fog===!0&&Xe.fog!==Pe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ae.numPlanes||Xe.numIntersection!==ae.numIntersection)||Xe.vertexAlphas!==at||Xe.vertexTangents!==ut||Xe.morphTargets!==Ze||Xe.morphNormals!==Dt||Xe.morphColors!==Kt||Xe.toneMapping!==Zt||Xe.morphTargetsCount!==Tn)&&(St=!0):(St=!0,Xe.__version=K.version);let yi=Xe.currentProgram;St===!0&&(yi=pl(K,W,J));let ki=!1,lr=!1,Qr=!1,kt=yi.getUniforms(),vn=Xe.uniforms;if(xe.useProgram(yi.program)&&(ki=!0,lr=!0,Qr=!0),K.id!==C&&(C=K.id,lr=!0),ki||I!==L){xe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),kt.setValue(O,"projectionMatrix",L.projectionMatrix),kt.setValue(O,"viewMatrix",L.matrixWorldInverse);let Ps=kt.map.cameraPosition;Ps!==void 0&&Ps.setValue(O,De.setFromMatrixPosition(L.matrixWorld)),Ne.logarithmicDepthBuffer&&kt.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&kt.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),I!==L&&(I=L,lr=!0,Qr=!0)}if(Xe.needsLights&&($n.state.directionalShadowMap.length>0&&kt.setValue(O,"directionalShadowMap",$n.state.directionalShadowMap,V),$n.state.spotShadowMap.length>0&&kt.setValue(O,"spotShadowMap",$n.state.spotShadowMap,V),$n.state.pointShadowMap.length>0&&kt.setValue(O,"pointShadowMap",$n.state.pointShadowMap,V)),J.isSkinnedMesh){kt.setOptional(O,J,"bindMatrix"),kt.setOptional(O,J,"bindMatrixInverse");let cn=J.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),kt.setValue(O,"boneTexture",cn.boneTexture,V))}J.isBatchedMesh&&(kt.setOptional(O,J,"batchingTexture"),kt.setValue(O,"batchingTexture",J._matricesTexture,V),kt.setOptional(O,J,"batchingIdTexture"),kt.setValue(O,"batchingIdTexture",J._indirectTexture,V),kt.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&kt.setValue(O,"batchingColorTexture",J._colorsTexture,V));let Rs=ee.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&Te.update(J,ee,yi),(lr||Xe.receiveShadow!==J.receiveShadow)&&(Xe.receiveShadow=J.receiveShadow,kt.setValue(O,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(vn.envMapIntensity.value=W.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=zM()),lr&&(kt.setValue(O,"toneMappingExposure",w.toneMappingExposure),Xe.needsLights&&bg(vn,Qr),Pe&&K.fog===!0&&We.refreshFogUniforms(vn,Pe),We.refreshMaterialUniforms(vn,K,_e,ne,b.state.transmissionRenderTarget[L.id]),Na.upload(O,zd(Xe),vn,V)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Na.upload(O,zd(Xe),vn,V),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&kt.setValue(O,"center",J.center),kt.setValue(O,"modelViewMatrix",J.modelViewMatrix),kt.setValue(O,"normalMatrix",J.normalMatrix),kt.setValue(O,"modelMatrix",J.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let cn=K.uniformsGroups;for(let Ps=0,ea=cn.length;Ps<ea;Ps++){let Gd=cn[Ps];ze.update(Gd,yi),ze.bind(Gd,yi)}}return yi}function bg(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Sg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,W,ee){let K=E.get(L);K.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),E.get(L.texture).__webglTexture=W,E.get(L.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ee,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let ee=E.get(L);ee.__webglFramebuffer=W,ee.__useDefaultFramebuffer=W===void 0};let wg=O.createFramebuffer();this.setRenderTarget=function(L,W=0,ee=0){D=L,A=W,F=ee;let K=null,J=!1,Pe=!1;if(L){let Ie=E.get(L);if(Ie.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(O.FRAMEBUFFER,Ie.__webglFramebuffer),U.copy(L.viewport),N.copy(L.scissor),H=L.scissorTest,xe.viewport(U),xe.scissor(N),xe.setScissorTest(H),C=-1;return}else if(Ie.__webglFramebuffer===void 0)V.setupRenderTarget(L);else if(Ie.__hasExternalTextures)V.rebindTextures(L,E.get(L.texture).__webglTexture,E.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let at=L.depthTexture;if(Ie.__boundDepthTexture!==at){if(at!==null&&E.has(at)&&(L.width!==at.image.width||L.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(L)}}let He=L.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Pe=!0);let Ye=E.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?K=Ye[W][ee]:K=Ye[W],J=!0):L.samples>0&&V.useMultisampledRTT(L)===!1?K=E.get(L).__webglMultisampledFramebuffer:Array.isArray(Ye)?K=Ye[ee]:K=Ye,U.copy(L.viewport),N.copy(L.scissor),H=L.scissorTest}else U.copy(te).multiplyScalar(_e).floor(),N.copy($).multiplyScalar(_e).floor(),H=j;if(ee!==0&&(K=wg),xe.bindFramebuffer(O.FRAMEBUFFER,K)&&xe.drawBuffers(L,K),xe.viewport(U),xe.scissor(N),xe.setScissorTest(H),J){let Ie=E.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,ee)}else if(Pe){let Ie=W;for(let He=0;He<L.textures.length;He++){let Ye=E.get(L.textures[He]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+He,Ye.__webglTexture,ee,Ie)}}else if(L!==null&&ee!==0){let Ie=E.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,ee)}C=-1},this.readRenderTargetPixels=function(L,W,ee,K,J,Pe,Be,Ie=0){if(!(L&&L.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=E.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(He=He[Be]),He){xe.bindFramebuffer(O.FRAMEBUFFER,He);try{let Ye=L.textures[Ie],at=Ye.format,ut=Ye.type;if(L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie),!Ne.textureFormatReadable(at)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(ut)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-K&&ee>=0&&ee<=L.height-J&&O.readPixels(W,ee,K,J,ye.convert(at),ye.convert(ut),Pe)}finally{let Ye=D!==null?E.get(D).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(L,W,ee,K,J,Pe,Be,Ie=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=E.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(He=He[Be]),He)if(W>=0&&W<=L.width-K&&ee>=0&&ee<=L.height-J){xe.bindFramebuffer(O.FRAMEBUFFER,He);let Ye=L.textures[Ie],at=Ye.format,ut=Ye.type;if(L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie),!Ne.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.bufferData(O.PIXEL_PACK_BUFFER,Pe.byteLength,O.STREAM_READ),O.readPixels(W,ee,K,J,ye.convert(at),ye.convert(ut),0);let Dt=D!==null?E.get(D).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Dt);let Kt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xm(O,Kt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Pe),O.deleteBuffer(Ze),O.deleteSync(Kt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,ee=0){let K=Math.pow(2,-ee),J=Math.floor(L.image.width*K),Pe=Math.floor(L.image.height*K),Be=W!==null?W.x:0,Ie=W!==null?W.y:0;V.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,ee,0,0,Be,Ie,J,Pe),xe.unbindTexture()};let Tg=O.createFramebuffer(),Ag=O.createFramebuffer();this.copyTextureToTexture=function(L,W,ee=null,K=null,J=0,Pe=0){let Be,Ie,He,Ye,at,ut,Ze,Dt,Kt,Zt=L.isCompressedTexture?L.mipmaps[Pe]:L.image;if(ee!==null)Be=ee.max.x-ee.min.x,Ie=ee.max.y-ee.min.y,He=ee.isBox3?ee.max.z-ee.min.z:1,Ye=ee.min.x,at=ee.min.y,ut=ee.isBox3?ee.min.z:0;else{let vn=Math.pow(2,-J);Be=Math.floor(Zt.width*vn),Ie=Math.floor(Zt.height*vn),L.isDataArrayTexture?He=Zt.depth:L.isData3DTexture?He=Math.floor(Zt.depth*vn):He=1,Ye=0,at=0,ut=0}K!==null?(Ze=K.x,Dt=K.y,Kt=K.z):(Ze=0,Dt=0,Kt=0);let Ft=ye.convert(W.format),Tn=ye.convert(W.type),Xe;W.isData3DTexture?(V.setTexture3D(W,0),Xe=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(V.setTexture2DArray(W,0),Xe=O.TEXTURE_2D_ARRAY):(V.setTexture2D(W,0),Xe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let $n=O.getParameter(O.UNPACK_ROW_LENGTH),St=O.getParameter(O.UNPACK_IMAGE_HEIGHT),yi=O.getParameter(O.UNPACK_SKIP_PIXELS),ki=O.getParameter(O.UNPACK_SKIP_ROWS),lr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Zt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Zt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ye),O.pixelStorei(O.UNPACK_SKIP_ROWS,at),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ut);let Qr=L.isDataArrayTexture||L.isData3DTexture,kt=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let vn=E.get(L),Rs=E.get(W),cn=E.get(vn.__renderTarget),Ps=E.get(Rs.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,cn.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let ea=0;ea<He;ea++)Qr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,E.get(L).__webglTexture,J,ut+ea),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,E.get(W).__webglTexture,Pe,Kt+ea)),O.blitFramebuffer(Ye,at,Be,Ie,Ze,Dt,Be,Ie,O.DEPTH_BUFFER_BIT,O.NEAREST);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||E.has(L)){let vn=E.get(L),Rs=E.get(W);xe.bindFramebuffer(O.READ_FRAMEBUFFER,Tg),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ag);for(let cn=0;cn<He;cn++)Qr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vn.__webglTexture,J,ut+cn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vn.__webglTexture,J),kt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rs.__webglTexture,Pe,Kt+cn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rs.__webglTexture,Pe),J!==0?O.blitFramebuffer(Ye,at,Be,Ie,Ze,Dt,Be,Ie,O.COLOR_BUFFER_BIT,O.NEAREST):kt?O.copyTexSubImage3D(Xe,Pe,Ze,Dt,Kt+cn,Ye,at,Be,Ie):O.copyTexSubImage2D(Xe,Pe,Ze,Dt,Ye,at,Be,Ie);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else kt?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(Xe,Pe,Ze,Dt,Kt,Be,Ie,He,Ft,Tn,Zt.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Xe,Pe,Ze,Dt,Kt,Be,Ie,He,Ft,Zt.data):O.texSubImage3D(Xe,Pe,Ze,Dt,Kt,Be,Ie,He,Ft,Tn,Zt):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Pe,Ze,Dt,Be,Ie,Ft,Tn,Zt.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Pe,Ze,Dt,Zt.width,Zt.height,Ft,Zt.data):O.texSubImage2D(O.TEXTURE_2D,Pe,Ze,Dt,Be,Ie,Ft,Tn,Zt);O.pixelStorei(O.UNPACK_ROW_LENGTH,$n),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St),O.pixelStorei(O.UNPACK_SKIP_PIXELS,yi),O.pixelStorei(O.UNPACK_SKIP_ROWS,ki),O.pixelStorei(O.UNPACK_SKIP_IMAGES,lr),Pe===0&&W.generateMipmaps&&O.generateMipmap(Xe),xe.unbindTexture()},this.initRenderTarget=function(L){E.get(L).__webglFramebuffer===void 0&&V.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?V.setTextureCube(L,0):L.isData3DTexture?V.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?V.setTexture2DArray(L,0):V.setTexture2D(L,0),xe.unbindTexture()},this.resetState=function(){A=0,F=0,D=null,xe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var{sin:As,cos:E0,PI:Oa,exp:pd}=Math,tl=(n,e)=>Et(n,Y(e));function C0(n,e,t,i,s,r){let a=i?t.skin("#a5373e",.55,.68,.4,.89,1,5):t.skin("#d09f99",.62,.84,.53,.92,1,5),o=i?.068:.113,l=46,c=22;function f(b){let S=new Pi(1,1,c,l),T=new Pt(S,a);return T.frustumCulled=!1,b.add(T),T}let u=[f(n),f(e),f(n)],d=new B,h=new B,p=new B,x=new Ut,g=[0,0,0],m=0;function v(b,S){d.fromArray(tl(b,S+.033)).sub(new B(...tl(b,S-.033))).normalize(),h.set(-d.y,d.x,0).normalize(),p.crossVectors(d,h)}function M(b,S,T,_,w){let R=b.geometry,A=R.attributes.position,F=0;for(let D=0;D<=l;D++){let C=T+(_-T)*D/l,I=tl(S,C);v(S,C);let U=pd(-((C-hr)**2)*92),N=As(C*Oa)*As(C*Oa*2.1+i)*.033+w*.027*m*U,H=0;for(let X=0;X<3;X++)H+=g[X]*pd(-((C-ur[X])**2)*1550);let Z=o*(1+.29*E0(Oa*C*2)+.043*As(31*C+i)+.037*As(49*C));for(let X=0;X<=c;X++){let q=X*Oa*2/c,ne=Z*(1+.035*As(3*q+C*19)+.014*As(7*q+39*C)),_e=E0(q)*ne*(1+.23*H)+N,Se=As(q)*ne*(1-.57*H);A.setXYZ(F++,I[0]+_e*h.x+Se*p.x,I[1]+_e*h.y+Se*p.y,I[2]+Se*p.z)}}A.needsUpdate=!0,R.computeVertexNormals()}let y="";return(b,S,T)=>{let _=b.branch(i),w=b.progress("cut",i)>0,R=T?1:1-pd(-S*21);m+=(Number(w)-m)*R;for(let D=0;D<3;D++)g[D]+=(+(b.progress("clip",i,D)>0)-g[D])*R;let A=_[0].concat(g,m,Number(w)).map(D=>D.toFixed(3)).join();if(A===y&&!T)return;y=A,u[0].visible=!w,u[1].visible=u[2].visible=w,w||M(u[0],_,0,1,0);let F=.006+.061*m;w&&(M(u[1],_,0,hr-F,-1),M(u[2],_,hr+F,1,1)),s.forEach((D,C)=>{if(D.visible=w,!w)return;let I=hr+(C?F:-F);D.position.fromArray(tl(_,I)),v(_,I),D.quaternion.setFromRotationMatrix(x.makeBasis(d,h,p)),D.scale.set(.018,o*.71,o*.7)}),r.forEach((D,C)=>{let I=ur[C];D.visible=g[C]>.015,D.visible&&(v(_,I),D.position.fromArray(tl(_,I)).addScaledVector(h,As(I*Oa)*As(I*Oa*2.1+i)*.033),D.quaternion.setFromRotationMatrix(x.makeBasis(d,h,p)),D.scale.z=1.15-.54*g[C])})}}function Es(n=74){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var ai=Es();function VM(){let e=new Uint8Array(4194304);for(let i=0;i<4;i++){let s=[12,55,210,740][i],r=Float32Array.from({length:s*s},ai),a=o=>o*o*(3-2*o);for(let o=0;o<1024;o++){let l=o*s/1024,c=l|0,f=a(l-c),u=c*s,d=(c+1)%s*s;for(let h=0;h<1024;h++){let p=h*s/1024,x=p|0,g=(x+1)%s,m=a(p-x);e[(o*1024+h)*4+i]=255*((r[u+x]*(1-m)+r[u+g]*m)*(1-f)+(r[d+x]*(1-m)+r[d+g]*m)*f)}}}let t=new Lr(e,1024,1024,qn);return t.wrapS=t.wrapT=Cr,t.generateMipmaps=!0,t.magFilter=rn,t.minFilter=is,t.needsUpdate=!0,t}function GM(){let n=document.createElement("canvas"),e=2048;n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="white",t.fillRect(0,0,e,e),t.lineCap="round";function i(r,a,o,l,c,f){let u=Math.ceil(c/10),d=0;for(let h=0;h<u;h++){let p=l*(1-h/u*.84);d=d*.61+(ai()-.5)*.19,o+=d+(ai()-.5)*.24;let x=r+Math.cos(o)*10,g=a+Math.sin(o)*10;t.beginPath(),t.moveTo(r,a),t.lineTo(x,g),t.lineWidth=p*2.7,t.strokeStyle="rgba(80,20,10,.095)",t.stroke(),t.lineWidth=p,t.strokeStyle="rgba(40,0,0,.48)",t.stroke(),r=x,a=g,f&&h>2&&ai()<.1&&i(r,a,o+(ai()<.5?1:-1)*(.46+ai()*.82),p*.67,(.2+.55*ai())*c,f-1)}}for(let r=0;r<95;r++)i(ai()*e,ai()*e,ai()*6.28,1.7+ai()*7.2,170+390*ai(),3);let s=new Lo(n);return s.wrapS=s.wrapT=Cr,s.anisotropy=4,s}var P0=`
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
}`,HM=P0.replace("void main()",`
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
  gl_Position=`),WM=`varying vec3 pos, norm;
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
`,XM=`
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
}`,R0=n=>new vt(n).convertLinearToSRGB();function I0(){let n=VM(),e=GM(),t=new B,i=new B,s=new B,r={value:1};function a(l,c=1,f=1,u=.4,d=1,h=1,p=0){let x={strength:r};for(let[g,m]of Object.entries({noiseTex:n,veins:e,tint:R0(l),style:new Gt(c,f,u,d),seed:ai(),mid:t,markA:i,markB:s,alpha:h,tissue:p,film:h<1?1:0}))x[g]={value:m};return new Qt({vertexShader:HM,fragmentShader:WM,uniforms:x,side:an,transparent:h<1,depthWrite:h===1})}function o(l="#ecedf1",c=.97){return new Qt({vertexShader:P0,fragmentShader:XM,uniforms:{tint:{value:R0(l)},polish:{value:c}},side:an})}return{skin:a,steel:o,mid:t,markA:i,markB:s,power:r}}var{sin:dt,cos:nr,PI:oi,exp:Ba}=Math,nl=n=>(n=Y(n),n*n*(3-2*n)),li=Es(83);function Re(n,e,t,i){let s=new Pi(1,1,t,i),r=new Pt(s,e);return r.frustumCulled=!1,n.add(r),r.setShape=a=>{let o=s.attributes.position,l=0;for(let c=0;c<=i;c++)for(let f=0;f<=t;f++)o.setXYZ(l++,...a(f/t,1-c/i));o.needsUpdate=!0,s.computeVertexNormals()},r}function D0(n,e){let t=Re(n,e,224,90),i=Array.from({length:65},()=>[li()*8-4,li()*2.4,.055+.28*li(),.04+.07*li()]);return t.setShape((s,r)=>{let a=-4.15+8.48*s,o=(r-.59)*oi*1.48,l=Math.sin(o),c=Math.cos(o),f=.045*dt(6*a+3*c)+.065*nr(4*a+l*2)+.036*dt(14*a+c*2+l),u=1+.023*dt(a*9+dt(l*6))+.02*nr(13*a+2*l)*dt(22*l+7*a)+.024*dt(24*a+3*l+dt(l*7)),d=0;for(let[p,x,g,m]of i)d+=m*Ba(-((p-a)**2+(x-o)**2)/(g*g));let h=u+d;return[a+.065*dt(o*3+a*1.6),-2.56-.116*a+.9*h*l+f,.74+.84*h*c]}),t}function L0(n,e,t){let i=Et(n,e),s=(1-e)**1.65;return i.map((r,a)=>r+s*t[a])}function F0(n,e){let t=e.skin("#d99683",1.28,.46,1.11,1.12,1,4),i=e.skin("#e9af86",1.1,.53,.87,1.06,1,4),s=e.skin("#f9ccb2",1.1,.53,.85,.93,.38,4),r=e.skin("#efb178",1.1,.74,.42,.7,1,2),a=[i,t].map(m=>[Re(n,m,84,23),Re(n,s,80,6)]),o=new ws(new Bn(1,10,8),r,106),l=new mn,c=Array.from({length:o.count},()=>[li(),li(),li()*.031+.012,li()>.48?1:0]);o.frustumCulled=!1,n.add(o);let f=Array.from({length:20},(m,v)=>({t:.08+.84*(v+.3*li())/20,width:.002+li()*.006,mesh:Re(n,s,2,7)})),u=(m,v,M,y=0)=>{let b=Y(m*.995),S=L0(Oi[0],b,d),T=L0(Oi[1],b,d),_=M?1:-1,w=dt(oi*b)**.46,R=nl((h*1.32-b+.075)/.29)*nl((b-.03)*12)*nl((.974-b)*10),A=.018*dt(21*m+2*v)*nr(15*v+34*m)+.011*dt(49*m+13*v)+.013*dt(67*m-5*v),F=R*(.57+.038*dt(13*m)+A),D=.5+_*(F+v*(.59-.29*R)+y*.032),C=Fe(S,T,D),I=.15*Ba(-((m-h)**2)*90)*dt(h*oi),U=Ba(-150*(m-.09)**2)+Ba(-70*(m-.86)**2),N=(1-R)*w*(.42+.06*nr(b*18))+.27*U;C[0]+=-.11+m*.18+_*(.12*v+.044*R)*w+A*.73,C[1]+=_*((.68-.39*M)*v+R*(-.014+.021*U+.011*dt(29*m)))*w,C[2]+=(N+.14+I)*(1-v)-v*v*.44+A*w*.87+.017*dt(14*v+7*b)+.014*y,C[2]+=.31*v*(1-M)+.087*v*M,C[0]+=(1-M)*v*.64,C[1]-=.29*v*(1-M),C[2]-=.15*R*M*nl((m-.7)*6),C[1]-=(1-x)*(.44+.23*m),C[0]+=(1-p)*.82*(1-m),C[2]-=(1-x)*.68;let H=g*(1-nl(m));return C[0]+=1.19*H,C[1]-=H*(.68+.31*M),C[2]-=H*.53+R*(.24+.12*M)*dt(oi*m),C[0]+=.075*R*dt(oi*m)*dt(7*m+v),C[1]+=R*w*(.048*dt(32*m+M)+.038*nr(13*m+v)),C},d=[0,0,0],h=0,p=0,x=0,g=0;return(m,v)=>{d=v,h=m.progress("open"),p=m.progress("pull"),x=m.progress("lift"),g=m.progress("release");let M=1-g;for(let y=0;y<2;y++){let[b,S]=a[y];b.setShape((T,_)=>u(T,_,y)),S.visible=h>.015,S.visible&&S.setShape((T,_)=>u(T,-.22*(1-_)*dt(oi*T),y,1));for(let T of[b,S])T.position.y=-(1-M)*.46,T.position.z=-(1-M)*.19}for(let{t:y,width:b,mesh:S}of f)S.visible=h>.018&&h<.978&&y<h+.09&&y>h-.17,S.visible&&S.setShape((T,_)=>{let w=Fe(u(y,-.02,0),u(y+.021,-.02,1),_);return w[0]+=(T-.5)*b*2+.018*dt(oi*_),w[2]+=.055*dt(oi*_),w});c.forEach(([y,b,S,T],_)=>{let w=u(y,.13+.47*b,T);l.position.set(w[0],w[1]-(1-M)*.46,w[2]-(1-M)*.19),l.scale.set(S*1.72,S,S*.62),l.rotation.z=5*y+8*b,l.updateMatrix(),o.setMatrixAt(_,l.matrix)}),o.instanceMatrix.needsUpdate=!0}}function U0(n,e){let t=e.skin("#b76b61",.67,.63,.72,1.22,1,4),i=e.skin("#ffd6b6",.57,.7,.3,1.02,.54,4),s=e.skin("#981d23",.5,.31,.54,1.2,1,5),r=Re(n,t,54,28),a=Array.from({length:38},(c,f)=>({t:(f+.5)/38,width:li()*.05+.01,mesh:Re(n,i,10,3)})),o=(c,f)=>{let u=Et(eo,c),d=dt(oi*c)**.54*(.325+.046*dt(41*c));return u[0]+=(f*2-1)*d+.026*dt(12*f+28*c),u[1]+=.04*dt(9*f+32*c),u[2]=.34+.09*dt(c*oi)+.024*dt(37*c+8*f)+.018*nr(31*f-15*c),u},l=Array.from({length:10},(c,f)=>{let u=.04+.092*f,d=.19+li()*.6,h=Re(n,s,9,10),p=.036+li()*.048;return h.setShape((x,g)=>{let m=2*oi*x,v=(1+.15*dt(m*4+.38))*p*g,M=o(u,d);return[M[0]+nr(m)*v,M[1]+dt(m)*v*1.28,M[2]+.032*(1-g*g)+.006]}),{blood:h,t:u}});return c=>{r.visible=c>0,r.visible&&r.setShape((f,u)=>o(f*c,u)),l.forEach(({blood:f,t:u})=>f.visible=c>u);for(let{t:f,width:u,mesh:d}of a)d.visible=c>0&&f>c-.125&&f<c+.14&&c<.995,d.visible&&d.setShape((h,p)=>{let x=o(f,p*.16+.41);return x[0]-=(.25+.81*c)*h,x[1]+=(p-.5)*u*2+.075*dt(4*h+f*6),x[2]+=.51*h+.12*dt(oi*h),x})}}function N0(n,e){let t=e.skin("#ac6f59",.78,.96,.68,1.02,.62,4),i=Re(n,t,36,72);return i.setShape((s,r)=>{let a=-1.37+2.25*r,o=s*2-1,l=.33+.092*nr(5*r)+.14*r,c=Ba(-((r-.72)**2)*26),f=.94+.06*dt(29*s+11*r)+.038*dt(41*r-s*15);return[1.21+.32*r+o*l+.036*dt(a*9+s*2),a+.041*dt(s*15+r*7)+.13*o*o,-.065+(.57-.49*r+.28*c)*f*Ba(-o*o*2.65)+.11*dt(oi*r)-.46*o*o-.26*r**15]}),i}var{sin:Ht,cos:Di,PI:Wr,sqrt:qM,pow:O0,exp:k0}=Math,NA=Es(592),il=(n,e,t)=>{let i=new Pt(e,t);return n.add(i),i},B0=n=>new B(...n);function ir(n,e,t,i,s=28){let r=new Js(e.map(B0));return il(n,new Nr(r,s,t,14,!1),i)}function Gf(n,e,t=72,i=48){let s=new Bn(1,t,i),r=il(n,s,e);r.frustumCulled=!1;let a=s.attributes.position;return r.reshape=o=>{let l=0;for(let f=0;f<=i;f++)for(let u=0;u<=t;u++)a.setXYZ(l++,...o(1-f/i,u/t*2*Wr));a.needsUpdate=!0,s.computeVertexNormals();let c=s.attributes.normal;for(let f=0;f<=i;f++){let u=f*(t+1),d=u+t;for(let h=0;h<3;h++){let p=(c.array[3*u+h]+c.array[3*d+h])*.5;c.array[3*u+h]=c.array[3*d+h]=p}}},r}function z0(n,e,t){return .4*Ht(5*n+2*Ht(e*5)+t*2)*Di(5*t-e*3)+.32*Ht(e*10+n*7)*Ht(n*4+t*12)+.19*Di(e*15+t*17)*Ht(21*n+e*8)+.09*Ht(41*n+24*t)*Di(37*e-t*11)}function qe(n,e,t,i,s=.06,r=1,a=80){let o=Gf(n,e,a,Math.round(a*.66));return o.reshape((l,c)=>{let f=-Di(Wr*l),u=-Ht(Wr*l)*Di(c),d=Ht(Wr*l)*Ht(c),h=1+s*z0(u,f,d),p=x=>Math.sign(x)*O0(Math.abs(x),r)*h;return[p(u),p(f),p(d)]}),o.position.set(...t),o.scale.set(...i),o}function V0(n,e){let{skin:t,steel:i}=e,s=t("#763c43",3.9,1.88,.4,.85,1,1),r=t("#6c3540",3.2,1.78,.46,.83,1,1),a=t("#ca8073",1,1,.82,1.21),o=t("#ffbf69",1.6,.89,.82,.96,1,2),l=t("#e4a278",.83,.59,.7,1.37),c=t("#61352e",2.1,1.67,.64,.7),f=t("#9d7560",.65,.42,.64,1.09,1,5),u=t("#cec1bf",1.21,.64,1.08,.95,1,3),d=t("#cb9993",.7,.46,.48,.88,1,5),h=t("#8b111c",.56,.43,.4,.97),p=t("#942831",.82,.32,.47,.97,1,5),x=t("#c9d6df",1,.7,.03,1.23,.31),g=i("#f2f1e9"),m=i("#c4eeee",.1),v=new Ct;n.add(v),qe(v,c,[0,.1,-5],[13,9,3.08],.12,.86,148),qe(v,c,[-5.25,-.4,-1.92],[2.73,5,2.7],.1,.86,132).rotation.z=.28,qe(v,a,[5.6,-.9,-2.3],[2.22,5.7,3.33],.08,.89,140).rotation.z=-.29;let M=qe(n,s,[-.74,1.84,-1.01],[2.78,3.34,1.33],.036,.735,158);M.rotation.z=-.32;let y=qe(n,r,[2.14,1.31,-.95],[1.72,3.64,1.22],.072,.76,146);y.rotation.z=-.46;let b=qe(n,s,[1.05,2.22,.91],[.72,2.59,.81],.049,.88,112);b.rotation.z=-.115;let S=qe(n,r,[-1.69,-.15,-.62],[1.92,1.22,1],.056,.8,140);S.rotation.z=.5,qe(v,a,[2.31,-1.68,-1.03],[2.39,1.31,1.38],.079,.84,120).rotation.z=.7,qe(v,l,[3.87,1.76,.06],[1.32,2.7,1.47],.094,.79,110).rotation.z=.57,qe(v,o,[3.67,2.64,.44],[.91,3.29,1.51],.05,.87,116).rotation.z=.42,qe(v,a,[-.63,-3.19,-.83],[3.89,1.71,1.48],.08,.89,108).rotation.z=-.16,D0(v,o);let T=F0(n,e),_=U0(n,e),w=new xl;qe(v,l,[1.35,-1.65,-.12],[1.46,.76,.84],.12,.9,98).rotation.z=-.43,ir(n,Qa,.131,f,56);let R=qe(n,r,[1.57,.64,-.07],[.42,.86,.42],.09,.91,56);R.rotation.z=-.19,N0(n,e);let A=qe(n,l,[1.62,-1.71,.19],[1.41,.86,.61],.12,.94,92);A.rotation.z=-.16;let F=new Ct;n.add(F);let D=Gf(F,u,100,72),C=Gf(F,x,72,54);C.renderOrder=3;let I=il(F,new Ii(1,.023,10,84),m),U=il(n,new Dr(.036,.029,1,16),g),N=new B,H=new B,Z=new B(0,1,0);function X(oe){U.visible=I.visible&&oe.name==="bag"&&I.scale.x>.21,U.visible&&(H.fromArray(oe.pos),N.copy(H),I.worldToLocal(N),N.z=0,N.normalize(),I.localToWorld(N),U.position.copy(H).lerp(N,.5),N.sub(H),U.scale.y=N.length(),U.quaternion.setFromUnitVectors(Z,N.normalize()))}let q=ir(F,[[0,0,0],[.14,.18,.19],[.57,.2,.47]],.017,m),ne=Gf(n,d,44,34),_e=Oi.map((oe,Ke)=>{let De=Ke?.068:.109,le=[F,n].map(se=>qe(se,h,[0,0,0],[1,1,1],.09,1,24)),fe=ur.map((se,he)=>{let O=Et(oe,se),Ve=Et(oe,se-.04),de=new Ct;de.position.set(...O),de.rotation.z=Math.atan2(O[1]-Ve[1],O[0]-Ve[0]),de.rotation.y=.24;let Ne=De*1.46;ir(de,[[0,-Ne,De],[0,Ne,De],[0,Ne,-De],[0,-Ne,-De]],.027,g,20);let xe=il(de,new ts(.046,Ne*2,.04),g);return xe.position.z=De+.018,(he===0?F:n).add(de),de});return C0(n,F,e,Ke,le,fe)}),Se=ou.map(([oe,Ke,De])=>qe(n,h,[oe,Ke,De],[.22,.152,.052],.21,.89,50)),Oe="",te="",$=-1,j=0,pe=-1;function me(oe,Ke,De,le,fe,se){let he=oe.progress("lift"),O=oe.progress("pull"),Ve=oe.progress("open"),de=oe.progress("release"),Ne=oe.progress("bag"),xe=oe.progress("extract"),k=.024*Ht(1.5*Ke);v.position.y=k,M.position.y=2.88-he*.66+k,M.position.x=-.2-.54*he,y.position.y=1.31+he*.21+k,S.position.y=1.39-he*1.09+k,S.position.x=-.09-he*1.6,b.position.y=1.68+he*3.24+k,b.position.x=1.02+.89*he,b.position.z=.98-.96*he,_e.forEach(be=>be(oe,le,fe));let E=De[0],V=E.name==="grasp"&&oe.step.phase<=3&&E.closure>.018&&(oe.step.phase===0&&(oe.held||se&&E.closed)||oe.traction||oe.index>1&&!E.tracked&&E.pos[0]<-.7&&E.pos[0]>-2.1);(pe!==oe.index||V&&E.tracked)&&(j=.68),pe=oe.index;let Q=[oe.index,oe.depleted.toFixed(3),oe.fraction.toFixed(4),...oe.shift.map(be=>be.toFixed(3)),...V?E.pos.concat(E.closure,E.roll).map(be=>be.toFixed(3)):[]].join("/");if(Q===Oe&&j<=0&&!fe){X(De[1]);return}Oe=Q,j-=le;let ce=null;if(V){let be=E.pos.slice();if(de){let ue=be[0]+.57*de,ae=be[1]-.06*de,we=.17*de;be[0]=ue*Di(we)+ae*Ht(we),be[1]=ae*Di(we)-ue*Ht(we),be[2]-=.31*de}ce={point:be,strength:E.closure,upper:oe.index===0,roll:E.roll}}w.update(he,O,ce,le,fe),E.tension=w.tension;let ie=[-.57*de,.06*de,.31*de];F.rotation.z=.17*de-.94*xe;let ke=Y((xe-.68)/.32),ve=1-ke*ke*.965;if(F.scale.setScalar(ve),oe.step.kind==="extract"){let be=new B(-.35,3,1.29).applyEuler(F.rotation).multiplyScalar(ve);B0(oe.target).sub(be).toArray(ie)}F.position.set(...ie),F.visible=xe<.99,e.mid.set(.15-he*.58+ie[0],.04+he*.99+ie[1],.82+ie[2]),D.reshape((be,ue)=>{let ae=w.point(be,ue);if(oe.depleted){let we=oe.depleted*Ht(Wr*be);ae[0]+=.24*we*Di(ue),ae[2]-=we*(.38*Ht(ue)+.036*Ht(ue*9+be*13))}if(ae[0]-=.9*de*be,O>0&&de<.7){let we=(ae[0]+.6)**2+(ae[1]-2)**2+(ae[2]-1.35)**2,Ue=k0(-we*10)*O*(1-de/.7);ae[0]-=.11*Ue,ae[2]-=.076*Ue}if(ce){let[we,Ue,Te]=ce.point,nt=[ae[0]-we,ae[1]-Ue,ae[2]-Te],G=nt[0]**2+nt[1]**2+nt[2]**2,ye=k0(-G*9.7)*ce.strength;ae[0]-=.68*ye*nt[0],ae[1]-=.73*ye*nt[1],ae[2]-=.098*ye+.66*ye*nt[2]}return ae});let We=[he,O,Ve,de,...oe.shift].map(be=>be.toFixed(4)).join();if(We!==te&&(T(oe,oe.shift),te=We),de!==$&&(_(de),$=de),ne.visible=he>.68&&de<1,ne.visible&&ne.reshape((be,ue)=>{let[ae,we,Ue]=Et(eo,de+be*(1-de)),Te=Ht(Wr*be)**.48;return[ae+.28*Te*Di(ue)-.08+.037*Ht(17*be+4*ue)*Te,we,Ue-.22+.21*Te*Ht(ue)]}),Se.forEach((be,ue)=>{let ae=1-oe.progress("clean",void 0,ue);be.visible=de>.7&&ae>0,be.scale.set(.22*ae,.152*ae,.052*ae)}),C.visible=I.visible=Ne>0,q.visible=Ne>=.98,Ne>0){let be=-.65+Ne*3.45,ue=1.32-1.13*Y((Ne-.82)/.18);C.reshape((ae,we)=>{let Ue=1+Ht(Wr*ae)**.5*(.042*Ht(we*13+4*ae)+.027*Ht(we*19-6*ae)+.057*z0(Di(we),Ht(we),ae)+.027*Ht(33*ae+4*we)),Te=Math.min(1,qM(ae*6))*(1.32-(1.32-ue)*O0(ae,10))*Ue;return[-.92+.39*(1-ae)-Te*Di(we),-1.07+(be+1.07)*ae,.82+Te*Ht(we)*1.04]}),I.position.set(-.92,be,.82),I.rotation.x=1.48,I.scale.set(ue,ue,1),q.position.set(-.92,be,.82)}X(De[1])}return me}var YM=n=>new B(...n),it=2*Math.PI,{sin:ci,cos:za}=Math;function Tt(n,e,t,i,s=i,r=32,a=16){let o=new Js(t.map(YM)),l=new Nr(o,r,1,a,!1),c=l.attributes.position;for(let u=0;u<=r;u++){let d=u/r,h=o.getPointAt(d),p=(i+(s-i)*d)*(1+.023*ci(17*d)+.012*ci(44*d));for(let x=0;x<=a;x++){let g=u*(a+1)+x;c.setXYZ(g,h.x+p*(c.getX(g)-h.x),h.y+p*(c.getY(g)-h.y),h.z+p*(c.getZ(g)-h.z))}}l.computeVertexNormals();let f=new Pt(l,e);return n.add(f),f}function Fi(n,e,t=!1){let i=e.skin("#391422",2.8,1.55,.37,.78,1,6),s=e.skin(t?"#793739":"#833639",2.5,1.6,.46,1,1,6),r=e.skin(t?"#c98379":"#aa5551",1.1,1.6,.76,1.12,1,4),a=e.skin("#a26d76",1.85,1.46,.6,1.17,1,4);qe(n,i,[0,0,-6],[12,10,3.25],.13,.9,100);let o=t?1.17:1;Re(n,s,170,64).setShape((c,f)=>{let u=it*c,d=(1.38+f*2.94+.071*za(13*u+f*3)+.075*ci(9*u-5*f)+.032*ci(39*u+8*f))*o;return[za(u)*d*1.14+.21*ci(f*7),ci(u)*d,-2.25+4.13*f+.36*za(u*3+2*f)-(t?1.42*Math.max(0,ci(u))**3:0)+.14*ci(u*11+13*f)]});for(let c=0;c<10;c++){let f=it*c/10,u=(3.88+.48*ci(c*19))*o,d=qe(n,c%3?r:a,[za(f)*u*1.26,ci(f)*u,.33+.82*ci(c*23)],[1.05+.2*ci(c),2.05,1.26],.13,.88,72);d.rotation.z=f+.26*za(c*7)}}function lt(n,e,t,i=20){let s=Re(n,e,6,i),r=new B,a=new B,o=new B,l=new B,c=new B(.46,.79,.39);return(f,u,d=[0,0,0],h=1)=>{if(s.visible=h>.001,!s.visible)return;let p=s.geometry.attributes.position,x=0;for(let g=0;g<=i;g++){let m=h*g/i,v=m*(1-m)*4;for(let M=0;M<3;M++)l.setComponent(M,f[M]*(1-m)+u[M]*m+v*d[M]),o.setComponent(M,u[M]-f[M]+(4-8*m)*d[M]);r.crossVectors(o,c).normalize().multiplyScalar(t),a.crossVectors(o,r).normalize().multiplyScalar(t);for(let M=0;M<=6;M++){let y=za(M*it/6),b=ci(M*it/6);p.setXYZ(x++,l.x+r.x*y+a.x*b,l.y+r.y*y+a.y*b,l.z+r.z*y+a.z*b)}}p.needsUpdate=!0,s.geometry.computeVertexNormals()}}var{cos:md,sin:en}=Math;function Hf(n,e,t=!1){Fi(n,e,!0);let i=Es(1478),s={value:0},r={value:0},a={value:0},o={value:new Ae},l=new Ct;n.add(l);let c=(...C)=>{let I=e.skin(...C);return Object.assign(I.uniforms,{pulse:s,late:r,stability:a,anchor:o}),I.vertexShader=tp+I.vertexShader.replace("  if(tissue==1.",np+"  if(tissue==1."),I},f=c("#a94f54",2.05,1.41,.67,1.09,1,9),u=c("#8b3840",1.47,1.29,.7,1.05,1,6),d=c("#983239",.57,.65,.51,.64,1,5),h=c("#c07767",1.4,.93,.68,.84,1,5),p=c("#623e53",.7,.64,.46,.68,1,5),x=c("#955966",1.1,.72,.78,.84,1,5),g=c("#d19372",1.06,.89,.72,1.09,1,2),m=c("#e5ad88",1.06,.89,.55,.97,1,2),v=c("#f7c7b2",1.28,.57,.69,.89,.18,4);Re(l,f,184,118).setShape((C,I)=>vr(I,it*C)),Tt(l,h,[[-.33,1.08,-.35],[-.45,1.91,-.16],[-.34,2.5,-.28],[.16,2.83,-.42],[.78,2.59,-.84],[.91,1.42,-1.47]],.495,.36,76,40);for(let C=0;C<3;C++){let I=-.32+.31*C;Tt(l,h,[[I,2.66,-.38],[I+.02,3.11,-.45],[I+.14*(C-1),3.62,-.54],[I+.24*(C-1),4.5,-1.4]],.153,.098,28,18)}Tt(l,x,[[-.5,.64,.24],[-.19,1.19,.5],[.18,1.64,.36],[.58,2.07,-.18],[1.47,2.3,-.93],[2.74,2.38,-1.78]],.4,.263,54,34),Tt(l,x,[[.49,1.9,-.06],[.27,2.01,-.73],[-1.49,2.05,-.8],[-2.14,2.23,-1.37]],.26,.22,38),Tt(l,p,[[-1.54,-1.14,-1.08],[-1.54,.98,-.54],[-1.4,2.1,-.38],[-1.52,3.6,-.88]],.35,.27,40,28),qe(l,u,[-1.66,.86,-.21],[.85,1.13,.87],.065,.87,92).rotation.z=-.27,qe(l,u,[.96,1.25,-.48],[.92,.71,.93],.094,.91,85).rotation.z=.16,qe(l,u,[-1.13,1.42,.39],[.71,.45,.37],.13,.74,70).rotation.z=-.25,qe(l,u,[.89,1.33,.31],[.51,.33,.38],.17,.83,64).rotation.z=.44;let y=(C,I,U)=>{let N=vr(C,I);return N[2]+=U,N},b=(C,I)=>Array.from({length:C},(U,N)=>I(N/(C-1))),S=b(54,C=>{let I=.9-.862*C;return y(I,Ti(I),.103-.045*C)});S.unshift([.27,1.48,.12],[.05,1.39,.56]),Tt(l,d,S,.085,.026,132,19);let T=C=>Ti(C)-.145+.024*en(C*17);Tt(l,p,b(58,C=>{let I=.09+C*.79;return y(I,T(I),.044)}),.022,.074,97,14);for(let C=0;C<14;C++){let q=function(Se,Oe){let te=(i()-.5)*.38;return b(26,$=>{let j=Se+(1-Se)*$,pe=N*(1-j*H)-.024*en(j*5+C)*j-.01*en(11*j+C),me=ne(pe+Oe*$+.008*en(8*$)),oe=(I?Ti(N):T(N))+U*(.24+N*Z)*j+.056*en(10*j+C)*j+te*$+.025*en(6*$)*$;return y(me,oe,.052-.034*j)})},I=C%2===0,U=I?1:-1,N=.815-.05*C+.026*(i()-.5),H=.15+i()*.26,Z=.57+.41*i(),X=(Se,Oe=0)=>{let te=N*(1-Se*H)-.024*en(Se*5+C)*Se-.01*en(11*Se+C),$=(I?Ti(N):T(N))+U*(.24+N*Z)*Se+.056*en(10*Se+C)*Se+Oe;return y(te,$,.051-.038*Se)},ne=Se=>Math.max(.03,Math.min(.875,Se)),_e=I?d:p;Tt(l,_e,b(29,Se=>X(Se)),.042,.004,39,10);for(let Se=1;Se<4;Se++)Tt(l,_e,q(.17*Se,(Se%2?1:-1)*(.05+i()*.09)),.018,.002,22,7)}for(let C of[-1,1])Tt(l,C<0?d:p,b(29,I=>y(.838+.027*en(4*I),C*I*1.9,.056)),.079,.041,56,14),C<0&&Tt(l,d,b(27,I=>y(.832-I*.583,-1.25+.51*I,.048)),.052,.014,48,10);let _=new mn;for(let C of[g,m]){let I=new ws(new Bn(1,11,8),C,490);I.frustumCulled=!1;for(let U=0;U<I.count;U++){let N=U<184,H=i()<.5?-1:1,Z=N?.817+i()*.093:.14+.712*i()**.64,X=N?(i()-.5)*2.86:Ti(Z)+H*(.056+.165*i()**2),q=N?.04+.065*i():(.015+.053*i())*(.49+Z),ne=y(Z,X,.012+i()*.016);_.position.set(...ne),_.rotation.set(.18*i(),X,i()*3),_.scale.set(q*1.82,q*1.21,q*.31),_.updateMatrix(),I.setMatrixAt(U,_.matrix)}l.add(I)}Re(l,v,26,87).setShape((C,I)=>{let U=.19+.64*I;return y(U,Ti(U)+.45*(C-.54),.062+.13*en(C*Math.PI)**2+.012*en(31*C+76*I))});for(let C of[-1,1])Re(l,m,34,125).setShape((I,U)=>{let N=.104+.745*U,H=Ti(N)+C*(.039+I*(.182+.045*en(N*28)+.046*md(N*36)));return y(N,H,.029+.018*en(65*U+4*I)+.017*md(29*I+146*U)-.094*I**5-.013*(I-.49)**2)});for(let C of[-1,1])Re(l,v,33,105).setShape((I,U)=>{let N=.19+.654*U,H=Ti(N)+C*(.073+I*(.56+.061*en(N*28)));return y(N,H,.024+.086*(1-I)**2+.009*en(U*71+4*I))});for(let C of[-1,1])Re(n,e.skin("#b68890",1.34,1.82,.88,1.2,1,4),46,100).setShape((U,N)=>{let H=(N-.5)*8;return[C*(2.89+.18*H+.28*en(N*5)+.069*en(29*N)+1.49*U),H,-.57+U*2.35+.07*md(15*U+5*N)+.029*en(51*U+21*N)]});let w=c("#e4b36d",.44,.56,.44,.7,1,5);for(let C=0;C<6&&!t;C++){let I=wi(.583+C*.012);I[2]+=.051,qe(l,w,I,[.076+.026*en(C*.75),.085,.048],.22,.88,19)}let R=Tt(l,c("#ce6763",.82,.95,.46,.81,1,5),Fl,.127,.106,86),A=c("#80ccd3",.4,.57,.11,.8,1,5),F=Array.from({length:12},(C,I)=>{let U=I*Math.PI/6-.45;return{s:lt(l,A,.012),a:U,knot:qe(l,A,Bs(U,1.21),[.029,.024,.038],.085,1,14)}}),D=Array.from({length:11},()=>qe(n,e.steel("#ffddac"),[0,0,0],[.029,.034,.029],0,1,10));return C=>{let I=C.progress("graft");if(R.visible=!!I||C.step.kind==="graft",R.visible){let U=R.geometry.index.count/3;R.geometry.setDrawRange(0,Math.ceil(U*(.35+.65*I))*3)}F.forEach(({s:U,a:N,knot:H},Z)=>{let X=Y(C.progress("pass"+Math.floor(Z/3))*3-Z%3),q=Bs(N,.59),ne=Bs(N,1.27-.22*C.progress("bind"));q[2]+=.045,ne[2]+=.062,U(q,ne,[0,0,.123-.076*C.progress("bind")],X),H.visible=X>.9,H.position.fromArray(ne)}),D.forEach((U,N)=>{if(U.visible=!!C.tracers&&C.graft>.12,!U.visible)return;let H=Et(Fl,(N/11+C.transport*.54)%1);H[2]+=.132,U.position.fromArray(C.pose(H))}),s.value=C.beat,r.value=C.late,o.value.fromArray(C.anchor),a.value=C.stable}}var{sin:Va,cos:Ga}=Math;function gi(n,e,t,i){let s=Re(n,e,8,t),r=new B,a=new B,o=new B,l=new B;return c=>{if(s.visible=!!c,!c)return;let f=s.geometry.attributes.position;r.set(0,0,1);for(let u=0;u<=t;u++){o.fromArray(c[Math.min(u+1,t)]).sub(l.fromArray(c[Math.max(0,u-1)])).normalize(),Math.abs(o.dot(r))>.997&&r.set(0,1,0),a.crossVectors(o,r).normalize(),r.crossVectors(a,o).normalize();let d=i(u/t);for(let h=0;h<=8;h++)l.fromArray(c[u]).addScaledVector(r,d*Ga(it*h/8)).addScaledVector(a,d*Va(it*h/8)),f.setXYZ(u*9+h,l.x,l.y,l.z)}f.needsUpdate=!0,s.geometry.computeVertexNormals()}}function G0(n,e,t){let i=new Xi(28),s=gi(n,e.steel("#f1e5de",1),30,x=>.014*(.075+.925*pt(x*4))),r=gi(n,t,i.n,()=>.0095),a=lt(n,t,.009,28),o=gi(n,t,64,()=>.012),l=gi(n,t,24,()=>.011),c=gi(n,t,18,()=>.009),f=new Xi(24),u=new Xi(18),d=-1,h=-1;function p(){o(null),l(null),c(null)}return(x,g,m,v,M,y)=>{let b=g[1];if(!x.sewing||b.name!=="needle"){p(),s(null),r(null),a([0,0,0],[0,0,0],[],0),d=-1;return}let S=x.stitchIndex,T=x.fraction,_=Fn[S],w=Rp(T),R=m(_,.855),A=Ns(_,1.39,x);A[2]+=.079;let F=x.target,D=M||d!==S||h!==x.stitchStage;if(d=S,h=x.stitchStage,x.stitchStage){s(null);let j=x.stitchStage===2,pe=j?1:T,me=j?pt(T):0,oe=Fe(R,A,.44);oe[2]=Math.max(R[2],A[2])+.048;let Ke=ms(S),De=g[0],fe=x.traction||y||x.assisted?De.pos:x.supportPoint,se=x.held||y?b.pos:F,he=Fe(Ke,oe,me);he[0]+=.16*(fe[0]-x.supportPoint[0])*(1-me),he[1]+=.16*(fe[1]-x.supportPoint[1])*(1-me);let O=Array.from({length:65},(xe,k)=>{let E=k/64,V=pe*E,Q=V*it,ce=.275*(1-me)+.038,ie=.058*Math.sin(2*Q)+.087*(E-.5);return[he[0]+ce*Math.cos(Q),he[1]+ce*.89*Math.sin(Q),he[2]+ie*(1-.68*me)+.067*Math.sin(Q+b.roll)*(1-me)]});o(pe>.004?O:null);let Ve=O[0],de=O.at(-1),Ne=1-me;l(f.solve(oe,fe,.018+.12*Ne,v,D)),c(u.solve(A,Ve,.01+.081*Ne,v,D)),r(i.solve(de,se,.009+.18*Ne,v,D)),a(R,oe,[-.012,.012,.06*(1-me)+.018]);return}p();let C=x.held&&ct(b.goal,F)<.48,I=T>.015&&!x.held&&!y,U=C||I?F:b.pos,N=_+.58*b.roll+.12,H=1.06-1.86*pt(T*2)+1.23*w,Z=.254,X=Array.from({length:31},(j,pe)=>{let me=2.59*pe/30,oe=Z*(Va(H)-Va(H+me)),Ke=.093*Va(me)*Ga(b.roll);return[U[0]+oe*Ga(N)-Ke*Va(N),U[1]+oe*Va(N)+Ke*Ga(N),U[2]+Z*(Ga(H)-Ga(H+me))]});s(X);let q=X.at(-1),ne=X[21],_e=m(_-.37,.81);_e[2]+=.025;let Se=pt((T-.17)/.35),Oe=Fe(_e,R,Se),te=q,$=Fe(Oe,A,pt((T-.51)/.11));if(a(R,A,[0,0,-.185],pt((T-.13)/.42)),v||D){let j=i.solve($,te,.61*(1-w)+.006,v,D);r(j)}if(!I)return{handle:ne,roll:b.roll+H*.67}}}var{sin:Lt,cos:Yn,PI:sr,exp:gd,sqrt:ZM}=Math;function H0(n,e,t){let i=e.skin(t.cor?"#ac5f55":"#a25252",1.68,2.76,.36,.74,1,6),s=e.skin(t.cor?"#d1987d":"#d77a69",1.63,1.33,.51,.88,1,6),r=e.skin("#883336",1.06,1.65,.45,.86,1,5),a=e.steel("#afbebc"),o=e.skin("#efe1cb",1,1,.11,.72,1,5),l=e.skin("#7ba4b1",1,1,.19,.57,1,7),c=e.skin("#85263a",.7,1.1,.37,.93,1,6),f=[];for(let p of[-1,1]){let x=p<0?"flapL":"flapR",g=Re(n,i,44,91),m=Re(n,s,13,91),v=Array.from({length:9},(b,S)=>lt(n,S%3?c:r,S%3?.009:.015,19)),M=new Ct;n.add(M),Tt(M,a,[[.057,0,.025],[0,0,.09],[.25,0,.12],[1.88,.17,.4]],.056,.046),Tt(M,a,[[.06,-.16,0],[0,-.12,.06],[0,.14,.06],[.06,.18,0]],.035,.037),M.rotation.z=p<0?sr:0;let y=lt(n,o,.024,22);f.push(b=>{let S=b.state[x],_=b.hand.find(A=>A?.grip?.id===x)?.09:.015,w=(A,F)=>{let D=(F-.5)*7.75,C=gd(-.54*D*D),I=.48+1.67*S+.084*Yn(D*2.3+p)+.047*Lt(D*4.6+p)-.27*D*D*.23+.13*p*Lt(D*.73);return[p*(I+A*3.13+.09*Lt(4*D+7*A+p)*A),D,1.4+.1*S+_*C+.13*Lt(A*9+D*1.76)*A-.22*Lt(sr*A)+.016*Lt(43*A+6*D+p)+.012*Yn(18*D+4*A)+.025*b.beat]};g.setShape(w),m.setShape((A,F)=>{let D=w(.034*A,F);return Je(D,-p*.082*Lt(A*sr),0,.049*Lt(A*sr)-.25*(1-A)**4)});for(let A=0;A<v.length;A++){let F=.075+.095*A+.032*Lt(16*A+p);v[A](w(.06+.04*Yn(2*A),F),w(.34+.09*Yn(A),F+.054*Lt(A*23+p)),[0,.076*Lt(22*A+p),.01])}let R=w(.014,.51);M.position.fromArray(R),M.visible=b.phase==="expose"||b.phase==="close"||S<.76,y(R,[p*3.4,.91,1.81],[0,-.063,.09],S)})}let u=new Ct;n.add(u);let d=f.length,h=lt(n,l,.031,17);if(n=u,t.cor){let p=[-1,1].map(()=>Re(n,s,19,72)),x=lt(n,c,.024,34),g=Re(n,i,40,52),m=Re(n,r,52,13),v=lt(n,o,.041,21),M=[0,1].map(()=>({tape:lt(n,l,.044,26),stem:lt(n,a,.032,26),tab:qe(n,l,[0,0,0],[.13,.062,.08],.035,1,12)}));f.push(y=>{let b=y.state,S=y.spec.angle+y.m.workingAngle,T=(A,F,D)=>[A*Yn(S)-F*Lt(S),F*Yn(S)+A*Lt(S),D],_=b.slit<.99&&y.phase!=="seam"&&!y.testing&&b.seat<.8;p.forEach((A,F)=>{A.visible=_,_&&A.setShape((D,C)=>{let I=(C-.5)*2.59,U=pt(Y((b.slit-C+.028)*12))*ZM(Math.max(0,1-(I/1.26)**2)),N=(F?1:-1)*(.79*U+(.94-.79*U)*D);return T(N,I,.99-.196*N*N-.087*I*I+.039*y.beat+.016*Yn(19*I+8*N)+.018*Lt(17*N-6*I))})}),x(T(0,-.91+b.slit*1.82,1.02),T(0,.91,1.02),[.015,0,.045],_?1:0);let w=[1.14-.91*b.bridge-.23*b.seat+b.skew*(1-b.seat),1.42-.24*b.bridge-1.18*b.seat,1.24+.09*Lt(sr*b.seat)],R=b.seat<.84&&y.phase!=="expose";if(g.visible=m.visible=R,R){let A=function(F,D,C=.25){let I=Fe(w,[-1.21,3.05,.93],D),U=F*xt,N=(C+.018*Lt(17*D))*(1+.17*gd(-14*D));return Je(I,.35*Lt(sr*D)+N*Yn(U),.5*N*Lt(U),N*Lt(U)+.016*Lt(5*U+13*D))};g.setShape(A),m.setShape((F,D)=>A(F,0,.24*D))}v(Je(w,-.25,.06,.14),Je(w,.22,.02,.15),[.018,-.09,.156],R?1:0),M.forEach(({tab:A,tape:F,stem:D},C)=>{let I=C?b.proximal:b.distal,U=C?[.46+.78*I,1.36+.19*I,1.21]:[-1.21-.63*I,-1.07-.35*I,1.03],N=b.seat>.81&&y.phase!=="close";A.visible=N,A.position.fromArray(U),F(C?[.31,1.13,1.11]:[-.76,-1.29,.69],U,[.04,.13+.16*I,.2],N?1:0),D(U,Je(U,C?1:-1,.5,.24),[0,0,.074],N?1:0)})})}else{let p=[-1,1].map(()=>lt(n,o,.019,35)),x=[-1,1].map(()=>lt(n,o,.014,22)),g=Re(n,l,104,13),m=Re(n,new bn({color:9420504,side:an,transparent:!0,opacity:.14,depthWrite:!1}),72,19),v=lt(n,e.skin("#d1eefa",1,.5,.15,.58,.44,5),.057,28);f.push(M=>{let y=M.state,b=M.sites[0].m,S=M.sites[1].m,T=[-.76+.76*y.anchor+y.skew*.22,.05-.52*y.anchor,1.02+.013*Lt(3*M.clock)];p.forEach((w,R)=>{w([-.78+.064*R,-.24,-.48],Je(T,(R?1:-1)*.045),[(R?1:-1)*.19*(1-.84*y.anchor),.14,.07],M.phase==="anchor"||M.phase==="leaf"&&!M.sites[0].ties.length?1:0);let A=R?1:-1,F=y[R?"cordR":"cordL"],D=b.point(rt(R?.76:.24,0));x[R](D,[A*(.27+.9*F),-.62-.24*F,1.12+.13*F],[0,.13*(1-F),.19*(1-F)],M.phase==="adjust"?1:0)}),g.visible=!!M.bandVisible,g.visible&&g.setShape((w,R)=>Je(S.point(rt(w,1)),0,.087*Yn(xt*R),.059*Lt(xt*R))),m.visible=y.fill>.02&&M.phase!=="close",m.material.opacity=(.07+.18*y.fill)*(M.phase==="clear"?M.pool:.94),m.visible&&m.setShape((w,R)=>{let A=Math.sqrt(R*y.fill),F=w*xt;return[A*1.75*Yn(F),A*1.12*Lt(F),.78+.21*y.fill+.027*Yn(18*A-7*M.clock)+.021*Lt(6*F+4*M.clock)*A]});let _=M.hand.find(w=>w?.grip?.id==="fill");v(_?.p||T,[.04,.13,.62],[.057,0,.05],_?1:0)})}return p=>{u.visible=!p.overview&&!p.closing;let x=p.state.atrium;h([.89,1.07,.85],[.95+.86*x,1.11+.48*x,1.1],[.07,-.056,.25],p.phase==="access"?1:0);for(let g=0;g<(u.visible?f.length:d);g++)f[g](p)}}function W0(n,e){let t=e.skin("#4e0c1b",.98,.9,.4,.63,1,6),i=e.skin("#a64849",1.71,1.63,.57,.84,1,6),s=e.skin("#c4746b",1.11,1.51,.7,.8,1,4),r=e.skin("#521e38",.51,.71,.06,.62,1,6);Re(n,t,101,32).setShape((l,c)=>[7*l-3.5,6*c-3,.13+.13*Lt(4*l)*Yn(5*c)]);let o=[0,1].map(l=>{let c=Re(n,i,112,40),f=Re(n,s,92,11),u=Array.from({length:9},(d,h)=>lt(n,r,.009+h%3*.004,24));return d=>{function h(p,x){let g=(p-.5)*2.17+.5,m=Y(g),v=g-m,M=d.point(rt(m,l),x*3.1),y=gd(-Math.abs(v)*23);return[M[0]+v*2.89,M[1]*y+(1-y)*(l?1:-1)*(x*3.1-.03),M[2]+.13*Lt(4*sr*x)+.051*Lt(p*23+x*5)+.018*Yn(x*57+29*p)-x*.18]}c.setShape(h),f.setShape((p,x)=>Je(h(.5+(p-.5)/2.17,x*.041),0,0,.014+.07*Lt(sr*x)-.12*(1-x)**5)),u.forEach((p,x)=>{let g=.19+x*.075;p(h(g,.09),h(g+.087*Yn(9*x),.51),[.067*Lt(x*17),.12,.038])})}});return l=>o.forEach(c=>c(l))}var{sin:gt,cos:tn,PI:Ui,exp:JM,abs:KM}=Math,gn=(n,e,t=4,i=1)=>n.skin(e,i,i*.81,.62,.87,1,t),X0=(n,e=40)=>Array.from({length:e+1},(t,i)=>n(i/e));function q0(n,e,t){Fi(n,e,!0);let i=Es(1719),{width:s,length:r,angle:a}=t,o=gn(e,"#b85753",6,1.45),l=gn(e,"#d99581"),c=gn(e,"#59141e",8,.7),f=gn(e,t.vein?"#955265":"#cf796c",4,.91),u=gn(e,"#e6a48e",5,.71),d=gn(e,"#98403c",9,2.3),h=gn(e,"#e4ab84",2,.82),p=gn(e,"#6c3440",6,.61),x=gn(e,"#9f2332",5,.46),g=new Ct;n.add(g),g.rotation.z=a,Re(g,d,138,106).setShape((C,I)=>{let U=10*(C-.5),N=9*(I-.5),H=-.33+.13*tn(2*N+U)+.11*gt(4*U+3*N)+.047*tn(15*N-3*U)+.029*gt(33*U+7*N);return[U,N,H-.14*JM(-U*U)]});for(let C of[-1,1]){for(let U=0;U<81;U++){let N=C*(s+.46+i()*1.41),H=(i()-.5)*6,Z=.16+i()*.25,X=qe(g,h,[N,H,-.196+.115*i()],[Z,.78*Z+.15*i(),Z*.76],.107,.85,23);X.rotation.z=i()}let I=U=>[C*(s+.69+.27*gt(U*5+C)),(U-.5)*6,.229+.039*gt(19*U)];Tt(g,C===1?p:x,X0(I),.076,.041);for(let U=0;U<9;U++){let N=I(.09+U*.1);Tt(g,U%2?x:p,X0(H=>Je(N,C*H*1.48,.52*H+.067*gt(8*H),.024*gt(H*11)),12),.026,.002,19,7)}}t.branch&&Tt(g,o,[[s*.33,.87,.28],[s+.35,1.24,.28],[1.83,1.56,.29],[2.16,2.69,.14]],.226,.089);let v=e.steel("#b9c1bb"),M=e.steel("#537999"),y=new Ct;g.add(y);for(let C of[-1,1]){let I=C*(s+1.08);Tt(y,v,[[I,-1.34,.38],[I-.037*C,0,.44],[I,1.37,.38]],.068,.072),Tt(y,M,[[I,1.37,.38],[I*.91,1.67,.42],[I*.46,1.94,.51],[0,1.99,.55]],.091,.087);for(let U=0;U<7;U++)qe(y,v,[I,-1.24+.39*U,.41],[.096,.085,.091],.023,1,13)}let b=Re(n,c,120,13),S=Re(n,o,120,22),T=Re(n,f,120,22),_=Re(n,l,120,8),w=Re(n,u,120,8),R=Re(n,f,76,30),A=e.skin("#61141c",.67,.67,.02,.29,1,5),F=Re(n,A,120,14),D=Re(n,gn(e,t.vein?"#aa6b7e":"#c56d64",6,.75),72,36);return C=>{let I=C.m;if(C.operation){y.visible=C.phase!=="expose"&&C.phase!=="close",g.rotation.z=a+I.workingAngle;let X=(1-C.state.foot)*1.85;y.position.set(-.41*X,X,.15*X);for(let q of[w,D,R,T])q.visible=C.state.seat>=.84;_.visible=C.state.slit>.05}let U=(X,q)=>I.point(rt(X,q)),N=(X,q,ne)=>[X*tn(a)-q*gt(a),X*gt(a)+q*tn(a),ne],H=I.late*t.motion;g.position.set(.029*H,.042*H,.079*H),b.setShape((X,q)=>{let ne=Fe(U(X,0),U(X,1),q);return ne[2]-=.051+.126*gt(q*Ui)-.093*I.at(rt(X)).seal,ne}),S.setShape((X,q)=>{let ne=xt*X,_e=U(X,1),Se=(s+.69)*tn(ne),Oe=4.21*gt(ne),te=N(Se,Oe,-.18+.61*gt(ne)**2+.07*H),$=Fe(_e,te,q);return $[2]+=.146*gt(Ui*q)+q*(.042*gt(12*ne+q*9)+.036*tn(43*ne+3*q)),$}),_.setShape((X,q)=>{let ne=I.point(rt(X,1),.095*q);return ne[2]+=.009+.056*gt(q*Ui)+.01*tn(89*X),ne}),T.setShape((X,q)=>{let ne=U(X,0),_e=X*xt,Se=N(.17*tn(_e)-.074,.38*gt(_e)+.13,-.87),Oe=Fe(ne,Se,q);return Oe[2]+=.043*gt(q*Ui)+.007*gt(9*_e+q*6),Oe}),w.setShape((X,q)=>{let ne=I.point(rt(X,0),.088*q);return ne[2]+=.014+.046*gt(q*Ui)+.014*tn(21*xt*X),ne}),F.setShape((X,q)=>{let ne=xt*X,_e=U(X,0),Se=C.clock;return[_e[0]*q,_e[1]*q,.467+.034*I.beat+.006*gt(9*_e[1]*q+3*_e[0]*q-3*Se)+.003*tn(17*_e[0]*q+3*Se+2*gt(_e[1]*q*8))+.009*q*gt(ne*5+4*Se)]});function Z(X,q,ne){let _e=U(.074+.352*X,0),Se=(X-.5)*Ui,Oe=-.55*gt(Se)-1.99*q+.173*gt(Ui*q),te=r*.73+3.46*q-.54*KM(gt(Se))*(1-q),$=N(Oe,te,.81+.144*H+.24*q+(ne?-.37:.43)*tn(Se)),j=Y(q*2.72),pe=Fe(_e,$,j*(2-j));return pe[2]+=.018*gt(17*X+q*3)+.027*tn(6*X+21*q),pe}R.setShape((X,q)=>Z(X,q,!1)),D.setShape((X,q)=>Z(X,q,!0))}}function Y0(n,e,t){Fi(n,e);let i=gn(e,"#ab554e",6,1.89),s=gn(e,"#da9d87",4,1.4),r=gn(e,"#efbb9e",5,.89),a=gn(e,"#edcfb1",5,.372),o=gn(e,"#922e35",6,.81),l=gn(e,"#c97769",4,1.32),c=gn(e,"#521520",8,1.73);qe(n,c,[0,0,-2.08],[2.5,2.17,1.03],.16,.96,50);for(let h of[-1,1]){let p=h*.81,x=qe(n,o,[p,-.29,-1.07],[.39,.48,.7],.12,.88,43);x.rotation.y=h*.32;for(let g=0;g<6;g++)Tt(n,o,[[p,-.32,-.81],[p+.089*g,-.56,-1.24],[p+h*.53,-1.05,-1.98]],.065,.14,17,9)}Re(n,i,154,46).setShape((h,p)=>{let x=xt*h,g=.974+1.46*p;return[1.89*tn(x)*g,1.32*gt(x)*g-.094,.52+1.03*p*p+.168*gt(Ui*p)+p*(.113*gt(x*12+p*9)+.075*tn(23*x-p*6)+.056*gt(43*x))]}),Re(n,l,132,15).setShape((h,p)=>{let x=xt*h,g=.988+.23*p;return[1.89*tn(x)*g,1.32*gt(x)*g-.091,.53+.113*gt(Ui*p)+.032*gt(14*x+3*p)+.031*tn(26*x+3*p)]});let u=[];for(let h of[-1,1]){let p=t.shape==="cleft"&&h===-1;for(let x of p?[-1,1]:[0]){let g=x===1?t.center:-1.89,m=x===-1?t.center:1.89,v=Re(n,s,x?59:118,32),M=Re(n,r,x?54:108,6),y=Array.from({length:x?9:18},(b,S)=>({stem:lt(n,a,.011,13),fork:lt(n,a,.007,8)}));u.push(b=>{let S=(T,_)=>b.leaf(g+T*(m-g),_,h,x);v.setShape((T,_)=>{let w=S(T,_);return w[2]+=.013*gt(59*T+_*7+gt(13*T))+.014*tn(29*T+5*_)*gt(Ui*_),w}),M.setShape((T,_)=>Je(S(T,.946+.054*_),0,0,.013+.018*gt(Ui*_))),y.forEach(({stem:T,fork:_},w)=>{let R=(w+.55)/y.length,A=S(R,1),F=[(A[0]<0?-.79:.79)+.083*tn(w*17),-.26+.13*h,-.57],D=Fe(F,A,.59);T(F,A,[.083*tn(w*31),.126*h,.09*b.open]),_(D,S(Y(R+.04),.974),[0,.04*h,.02])})})}}let d=t.shape==="band"&&Re(n,gn(e,"#83b5b6",7,.78),100,12);return h=>{u.forEach(p=>p(h.m)),d&&d.setShape((p,x)=>Je(h.m.point(rt(p,1)),0,.083*tn(xt*x),.059*gt(xt*x)))}}var{PI:Xf,sin:At,cos:In,abs:xd,atan2:Ha,exp:Z0,sqrt:Wf}=Math,_d=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),Vn=(n,e=.04)=>Je(n,0,0,e);function $M(n,e,t){let i=e.skin(t.id==="coronary"?"#283751":"#d3e3de",.35,.45,.16,.64,1,5),s=e.skin(t.id==="coronary"?"#425773":"#b2cdc8",.37,.34,.2,.69,1,5),r=e.steel("#f3eee5"),a=gi(n,r,36,b=>.017*(.045+.955*pt(b*4.3))),o=gi(n,i,28,()=>.0095),l=gi(n,i,68,()=>.011),c=gi(n,i,20,()=>.011),f=gi(n,i,16,()=>.011),u=lt(n,i,.011,19),d=new Xi(16),h=new Xi(28),p=new Xi(20),x=lt(n,i,.012,29),g=gi(n,s,36,()=>.014),m=[];function v(){return{connector:lt(n,i,.011,28),thread:lt(n,i,.012,18),loop:lt(n,s,.01,16),pair:[0,1].map(()=>lt(n,i,.009,17)),knot:qe(n,s,[0,0,0],[.048,.032,.026],.19,.75,14),tips:[0,1].map(()=>lt(n,i,.01,9))}}let M,y;return(b,S,T)=>{let _=b.driver??1,w=1-_,R=b.working,A=S[_],F=b.operation?b.sites.filter($=>b.closing===($.m.spec.shape==="incision")).flatMap($=>[...$.ties,...$.m===b.m?b.pending:[]].map(j=>({t:j,g:$.m}))):b.ties.map($=>({t:$,g:b.m})),D=M!==R||y!==b.stage;for(M=R,y=b.stage;m.length<F.length;)m.push(v());m.forEach(($,j)=>{let{t:pe,g:me}=F[j]||{};if($.knot.visible=!!pe&&!pe.running,!pe){for(let se of[$.thread,$.loop,$.connector,...$.pair,...$.tips])se(null,null,[],0);return}let oe=Vn(me.point(pe.a)),Ke=Vn(me.point(pe.b)),De=Vn(Fe(oe,Ke,.52),.079-.055*pe.load),le=Si(oe,Ke);$.thread(oe,De,[.01,-.017,.041-.036*pe.load]),$.loop(De,Ke,[-.01,.022,.035-.029*pe.load]),$.knot.position.fromArray(De),$.knot.rotation.z=Ha(le[1],le[0]),$.tips.forEach((se,he)=>se(De,Je(De,(he?1:-1)*.085,.067*In(4*j+he),.045),[0,.012,.029],pe.running?0:1));let fe=F[j-1];if(b.operation&&fe&&pe.chain===fe.t.chain&&fe.g===me){let se=Vn(me.point(fe.t.b)),he=pe.pending?.105:.03,O=me.loop?Vn(me.point(rt(me.norm(fe.t.b.u+.5*me.diff(pe.a.u,fe.t.b.u)),pe.a.l))):Fe(oe,se,.5);$.connector(se,oe,Je(Si(O,Fe(se,oe,.5)),0,0,he))}else $.connector(null,null,[],0);$.pair.forEach((se,he)=>{let O=he?Ke:oe;if(me.spec.shape==="chord")se(O,[(O[0]<0?-.76:.76)+he*.037,-.19,-.51],[0,-.054,.16*(1-pe.load)]);else if(!b.operation&&t.id==="coronary"&&he===0&&j){let Ve=b.ties[j-1],de=me.diff(pe.u,Ve.u);xd(de)<.29?se(Vn(me.point(Ve.b)),oe,[0,0,.185*xd(de)+.065]):se(null,null,[],0)}else se(null,null,[],0)})});let C=b.m,I=b.pending?.at(-1),U=R&&Vn(C.point(R.a),.033),N=R?.b&&Vn(C.point(R.b),.025);if(I&&U?x(Vn(C.point(I.b)),U,[0,.052,.16-.11*R.take]):x(null,null,[],0),R?.throws?.length){let $=Vn(Fe(U,N,.5),.059);g(_d(36,j=>Je($,.05*In(2*xt*j),.041*At(2*xt*j),.045*j)))}else g(null);let H=b.stage===3||b.stage===4,Z=(A.name==="needle"||b.operation&&!!R)&&!H&&b.stage!==5&&(!b.operation||b.inSeam),X=R?.pass||0,q,ne;if(Z){let $=A.pos.slice(),j=.81,pe=.38+A.roll;if(R&&b.stage===1){let oe=N||C.point({...R.a,l:1-R.a.l});pe=Ha(oe[1]-U[1],oe[0]-U[0])+.2*A.roll,$=Fe(U,oe,X),$[2]+=-.164*At(Xf*X)+R.depth*.27+.05,j=1.09-2.02*X}if(b.stage===2){if($=R.end,pe=Ha($[1]-N[1],$[0]-N[0])+.25*A.roll,b.operation){let oe=Ha(N[1]-U[1],N[0]-U[0])+.2*R.twist;pe=oe+Ha(At(pe-oe),In(pe-oe))*pt(R.take*1.4)}j=-.94+1.67*R.take}let me=_d(36,oe=>{let Ke=2.74*oe,De=.235,le=De*(At(j)-At(j+Ke)),fe=.09*At(Ke)*At(A.roll+.41);return Je($,le*In(pe)-fe*At(pe),le*At(pe)+fe*In(pe),De*(In(j)-In(j+Ke)))});a(me),q={side:_,handle:me[b.operation&&b.stage===2?Math.round(6+18*R.take):24],roll:A.roll+j*.47},b.operation&&b.hand[w]?.kind==="receive"&&(q.receive=me[6]),ne=me.at(-1)}else a(null);if(!R)return u(null,null,[],0),f(null),c(null),l(null),o(ne?h.solve(I?Vn(C.point(I.b)):Je(ne,_?-.98:.98,.19,-.16),ne,I?.18:.38,T,D):null),q;let _e=b.stage===4?Y(b.force*1.6):0,Se=N||U,Oe=b.pivot,te=H?Oe:b.leftTail;if(f(d.solve(U,te,.014+.086*(1-_e),T,D)),u(U,Se,[0,0,-.128],N?1:0),H){let $=R.angle,j=.2*(1-_e)+.029,pe=Vn(Fe(U,N,.5),.085),me=Fe(Oe,pe,_e),oe=_d(68,Ke=>{let De=(Ke-1)*$+Ha(R.end[1]-Oe[1],R.end[0]-Oe[0]);return Je(me,In(De)*j,At(De)*j,(.15-.25*Ke)*(1-.8*_e)+.028*At(De))});xd($)>.075?l(oe):l(null),c(p.solve(Se,oe[0],.012+.118*(1-_e),T,D)),o(h.solve(oe.at(-1),R.end,.015+.215*(1-_e),T,D))}else{l(null),c(null);let $=ne||R.end;o(h.solve(b.stage===1?U:Se,$,.023+.31*(1-R.take),T,D))}return b.held||q?.receive?q:void 0}}function jM(n,e,t){let i=e.skin("#861326",.56,.64,.12,.32,1,5),s=e.skin("#68101e",.52,.36,.13,.57,1,5),r=e.skin("#751620",.45,.54,.03,.33,.92,5);r.fragmentShader=r.fragmentShader.replace("gl_FragColor=vec4(col,alpha+","col=mix(col,col*vec3(.73,.65,.67),smoothstep(.52,.98,tex.y));gl_FragColor=vec4(col,alpha*(1.-smoothstep(.76,1.,tex.y))+");let a=Re(n,r,84,23);a.renderOrder=2;let o=Array.from({length:18},()=>({pore:qe(n,s,[0,0,0],[1,1,1],.14,.82,13),track:lt(n,i,.016,17),bead:qe(n,i,[0,0,0],[1,1,1],.087,.92,16)})),l=Array.from({length:46},()=>qe(n,i,[0,0,0],[1,1,1],.076,.91,10)),c=Re(n,new bn({color:16740428,transparent:!0,opacity:.64,side:an,depthWrite:!1}),18,24),f=lt(n,i,.041,24),u=[...Array(6)].map(()=>lt(n,i,.022,21)),d=new bn({color:16639909,transparent:!0,opacity:.86}),h=Array.from({length:24},()=>qe(n,d,[0,0,0],[.016,.022,.016],0,1,9));return p=>{let x=p.m,g=p.clock,m=p.poolPoint,v=p.pool;a.visible=v>.006,a.visible&&a.setShape((w,R)=>{let A=w*xt,F=(1+.044*In(8*A)+.108*At(3*A+g*.18)+.036*At(15*A-.27*g))*Wf(v)*R;return Je(m,1.31*F*In(A),.11*F*In(A)+.67*F*At(A),.009+Wf(v)*(.038*(1-R**6)+.005*At(16*R+2*At(A)*R-g*6)+.006*R*In(A*7+R*6)-p.drain*.061*Z0(-10*R*R)))});let M=(p.sources||p.punctures).slice().sort((w,R)=>R.rate-w.rate);o.forEach(({pore:w,track:R,bead:A},F)=>{let D=M[F];if(w.visible=!!D&&(!D.edge||D.rate>.015),A.visible=!!D&&D.rate>.004,!D){R(null,null,[],0);return}let C=Vn(D.point||x.point(D.a),.046),I=(.024+.071*D.size)*(.61+.39*Z0(-D.age));w.position.fromArray(C),w.scale.set(I,I*.62,.016),A.position.fromArray(C);let U=.017+Wf(D.rate)*.122;A.scale.set(U,U*1.27,U*.71);let N=Je(m,.21*At(28*D.a.u)*Wf(v),.037,.027);R(C,N,[.093*At(F*7+g*1.1),.045,.072+.028*p.beat],D.rate>.14?Y(D.age*1.45):0)}),l.forEach((w,R)=>{let A=M[R%Math.max(1,Math.min(3,M.length))];if(w.visible=!!A&&A.rate>.06,!w.visible)return;let F=A.point||x.point(A.a),D=(A.age*1.7+R*.613)%1,C=Fe(F,m,D);C[0]+=(.081*At(g*2)+.039*At(R*13))*At(Xf*D),C[1]+=.037*At(R*8),C[2]+=.107*At(Xf*D)+.05,w.position.fromArray(C),w.scale.setScalar((.011+.03*A.rate)*At(Xf*D))});let y=p.stage===5&&(!p.operation||p.head>.05),b=p.operation&&p.testing&&!p.cor&&p.sites[1].m.seal<x.seal?p.sites[1].m:x,S=b.weakest(),T=Vn(b.point(S),.1),_=y?Y(p.residual*1.55)*(p.head??1):0;c.visible=!x.loop&&_>.055,c.visible&&(c.material.opacity=(p.operation?.73:.085+.67*p.beat)*_,c.setShape((w,R)=>{let A=(.018+.19*R)*(.78+.22*In(29*R-8*g))*_;return Je(T,.33*R+In(w*xt)*A,(T[1]>.7?-.91:1.09)*R+At(w*xt)*A,.99*R)})),f(T,Je(T,.28,-.55,.19),[.021,.027,.28],x.loop&&_>.1?_:0),u.forEach((w,R)=>{let A=rt((R+.5)/6,1),F=x.loop&&y?Y((.81-x.at(A).seal)*1.35)*(p.head??1):0,D=Vn(x.point(A));w(D,Je(D,.08*At(R*7),-.53,.18),[0,0,.064+.093*p.beat],F)}),h.forEach((w,R)=>{if(w.visible=(p.tracers||y)&&(!p.operation||!p.stopped),!w.visible)return;let A=(.57*g+R/24)%1,F=(1-2*A)*t.length,D=.093*At(37*R);w.position.fromArray(x.loop?[D*In(t.angle)-F*At(t.angle),D*At(t.angle)+F*In(t.angle),1.05+.07*p.beat]:[.61*At(11*R),.052+.068*At(43*R),.24+1.04*A])})}}function J0(n,e,t){let i=()=>{let p=new Ct;return n.add(p),p},s=i(),r=i(),a=i(),o=i(),l=t.m.loop?q0(s,e,t.spec):Y0(s,e,t.spec),c=$M(a,e,t.spec),f=jM(a,e,t.spec),u=t.operation&&H0(n,e,t),d=t.operation&&Hf(r,e,!t.cor),h=t.operation&&!t.cor&&W0(o,e);return(p,x,g,m)=>{if(u){if(u(p),s.visible=!p.overview&&!p.closing,r.visible=p.overview,a.visible=!p.overview,o.visible=p.closing,p.overview){let v=p.cor&&["review","close"].includes(p.phase),M=p.beat,y=p.m.late;d({beat:M,late:y,anchor:[0,0],stable:0,step:{kind:"overview"},progress:b=>v?1:0,graft:v?1:0,tracers:v&&(p.tracers||p.phase==="review"),transport:p.clock,pose:b=>yl(b,M,[0,0],0,y)});return}p.closing&&h(p.m)}return s.visible&&l(p.operation&&!p.cor?p.sites[0]:p),f(p),c(p,g,m)}}var{PI:Ni,sin:Wt,cos:Yt,exp:qf,abs:K0}=Math;function Sn(n,e,t=4,i=1.12){return n.skin(e,i,i*.85,.53,.83,1,t)}function rr(n,e,t,i){return qe(n,e,t,i,.08,.93,34)}function $0(n,e,t=22){let i=e.steel("#ffe5bf",.45),s=Array.from({length:t},()=>qe(n,i,[0,0,0],[.031,.026,.032],0,1,9));return(r,a)=>s.forEach((o,l)=>{o.visible=!!r.tracers&&!r.stopped,o.visible&&o.position.fromArray(a((l/t+r.transport*.57+80)%1,l))})}function j0(n,e){Fi(n,e);let t=Sn(e,"#b65c50"),i=Sn(e,"#e6ac90"),s=Sn(e,"#dbaf8c"),r=Sn(e,"#f2d4aa",5,.65),a=e.steel("#bac8bc"),o=Sn(e,"#4b1320"),l=Sn(e,"#64b5bc",5,.38),c=Sn(e,"#acc7bc",7,.42),f=Sn(e,"#ecc5ac");qe(n,o,[0,0,-1.8],[2.03,2,1.42],.15,1,70),Re(n,t,196,52).setShape((g,m)=>{let v=g*it,M=1+m*2+.13*Wt(Ni*m)*Yt(3*v)+.043*Wt(v*16+6*m)*m,y=sn(v,M);return y[2]+=.38*Wt(Ni*m)+.92*m*m+.096*Wt(17*v+3*m)*m+.07*Wt(7*v-11*m)+.03*Yt(31*v+7*m),y}),Re(n,i,132,16).setShape((g,m)=>{let v=sn(g*it,.925+.25*m);return v[2]+=.077*Wt(Ni*m)+.032*Yt(24*it*g+6*m),v});for(let g of[.99,2.97]){let m=sn(g,1.31);m[2]+=.295,rr(n,i,m,[.188,.151,.073]),m[2]+=.052,rr(n,o,m,[.123,.103,.056])}let u=new Ct;n.add(u);let d=Re(u,c,152,12),h=[];for(let g=0;g<3;g++){let m=it*g/3,v=sn(m,.91),M=[v[0],v[1],v[2]+.47];Tt(u,a,[v,M],.061,.046),rr(u,c,M,[.086,.081,.064]),h.push(lt(n,l,.017))}let p=Array.from({length:6},(g,m)=>{let v=m>=3,M=m%3,y=Re(v?u:n,v?f:s,53,21),b=v?[]:Array.from({length:14},(S,T)=>rr(n,r,[0,0,0],[.069+.034*Wt(13*T+M),.068+.034*Wt(23*T),.031+.022*Yt(7*T)]));return S=>{let T=v?0:S.progress("remove"+M);y.visible=T<.996;let _=v?S.beat*.88:.15+.24*S.beat;function w(R,A){let F=it*(M+R)/3,D=Wt(R*Ni),C=sn(F,v?.91:.988),I=sn(it*(M+(R>.5?1:0))/3,K0(2*R-1)*(v?.9:.99)),U=Fe(I,C,_*(.85+.12*D)),N=Fe(C,U,A*(1-T));return N[2]=C[2]+(v?.41:.12)*A+.12*Wt(A*Ni)*D+.025*Yt(27*R+A*5)*D+.13*T,N}y.visible&&y.setShape(w),b.forEach((R,A)=>{R.visible=T<.79,R.visible&&(R.position.fromArray(w(.11+.78*A/13,.69+.19*Wt(A*11+M))),R.position.z+=.013)})}}),x=$0(n,e);return g=>{let m=g.progress("seat"),v=g.residual("cuff");u.visible=m>.002,u.visible&&(u.position.set(-1.46*(1-m),1.22*(1-m),.79*(1-m)),u.rotation.y=.42*(1-m),d.setShape((M,y)=>{let b=it*M,S=sn(b,1+.093*Yt(it*y));return S[2]+=.14+.104*Wt(it*y)+.23*v*qf(21*(Yt(b-(g.incident?.site.cuff??0))-1))+.1*(1-g.progress("fasten")),S})),p.forEach(M=>M(g)),h.forEach((M,y)=>{let b=it*(y+.5)/3,S=sn(b),T=sn(b,1.31-.21*g.progress("fasten"));T[2]+=.14+.6*(1-g.progress("fasten")),M(S,T,[.06,.035,.13],g.progress("anchor"+y))}),x(g,(M,y)=>[.29*Yt(y*9),.29*Wt(y*9),.9+1.12*M])}}function Q0(n,e){Fi(n,e);let t=Sn(e,"#b75e57",6),i=Sn(e,"#952635"),s=Sn(e,"#efb57b",5),r=Sn(e,"#db8580"),a=e.steel("#d7e1e6",.22),o=e.steel("#ffe2a0"),l=e.skin("#9ad7d7",.62,.53,.15,.56,.65,5);Re(n,t,148,64).setShape((M,y)=>[9*(M-.5),7*(y-.5),-.93+.2*Wt(12*y+4*M)+.072*Yt(73*y-11*M)+.07*Wt(11*M+8*y)]);let f=(M,y,b)=>{let S=yn(M);return[S[0],S[1]+b*Yt(y),S[2]+b*Wt(y)]},u=(M,y=98)=>Array.from({length:y+1},(b,S)=>M(S/y));Re(n,i,158,34).setShape((M,y)=>f(1.57*M-.285,-Ni*y,.713+.031*Yt(45*M+4*y)));let h=[];for(let M of[-1,1]){Tt(n,r,u(b=>f(b*1.57-.285,M>0?0:Ni,.786)),.12,.14,122),Tt(n,t,u(b=>f(b*1.57-.285,M>0?0:Ni,1)),.14,.18,140);let y=Re(n,s,112,18);h.push((b,S)=>y.setShape((T,_)=>{let w=.13+.76*T,R=yn(w),A=qf(-(((w-.5)/.163)**2)),F=A*(.51*(1-b)/.73+.064)*(1+.047*Yt(31*T+9*_)+.04*Wt(T*73));return R[1]+=M*(.735-F*Wt(_*Ni)-.044*S*A),R[2]+=.28*Yt(Ni*_)-.035,R}))}let p=Tt(n,o,u(M=>{let y=yn(.07+.84*M);return y[2]+=.13,y}),.026,.016,120),x=Re(n,l,44,48),g=Array.from({length:12},(M,y)=>Re(n,a,5,82)),m=[-1,1].map(()=>rr(n,o,[0,0,0],[.038,.109,.111])),v=$0(n,e,29);return M=>{let y=I=>M.progress(I),b=y("wire")*(1-y("unlink"));p.visible=b>.001,p.geometry.setDrawRange(0,Math.ceil(120*b)*16*6),h.forEach(I=>I(M.lumen,M.beat));let S=y("deliver"),T=y("deploy"),_=y("withdraw"),w=y("cross")*(1-y("empty")),R=.07+(S?.45*S:.43*w),A=.096+.495*T,F=M.residual("mesh"),D=(I,U)=>A-.153*F*qf(-(((I-(M.incident?.site.axial??0))/.058)**2)+4*(Yt(U)-1));g.forEach((I,U)=>{I.visible=S>.001,I.visible&&I.setShape((N,H)=>{let Z=R+(H-.5)*.413,X=it*(U%6)/6+(U<6?1:-1)*H*5.5,q=f(Z+.003*Yt(it*N),X,D(Z,X)+.015*Wt(it*N));return q[2]+=.025,q})});let C=S?.45*S*(1-_):.43*w;if(x.visible=C>.001,x.visible){let I=.062+(S?.49*T*(1-Y(_*6)):.24*y("expand")*(1-Y(y("empty")*6)));x.setShape((U,N)=>f(.07+C+.375*(N-.5),it*U,I*Wt(Ni*N)**.26))}m.forEach((I,U)=>{I.visible=x.visible,I.visible&&I.position.fromArray(yn(.07+C+.175*(2*U-1)))}),v(M,(I,U)=>f(I,1.5+.91*Yt(7*U),.6+.055*Yt(U)))}}function eg(n,e){Fi(n,e);let t=Sn(e,"#aa4f49"),i=Sn(e,"#e59584"),s=Sn(e,"#561522",6),r=Sn(e,"#d69772",5,.41),a=Sn(e,"#863c34",5,.53),o=Re(n,t,148,91),l=(d,h)=>.31+.023*Yt(8*d+5*h)+.043*Wt(8*h+3*d)+.024*Wt(15*d-21*h)+.009*Yt(32*h+4*d)+.05*(d*d+h*h);o.setShape((d,h)=>{let p=7*(d-.5),x=5.7*(h-.5),g=0;for(let m of[-1,1])for(let v of[-1,1])g+=qf(-5*((p-1.05*m)**2+(x-.65*v)**2));return[p,x,l(p,x)-.61*g]});let c=[],f=[],u=[];for(let d of[-1,1]){for(let h of[-1,1]){let p=1.05*d,x=h*.65;Re(n,i,80,22).setShape((v,M)=>{let y=it*v,b=.236+.35*M+.016*Yt(9*y);return[p+1.09*b*Yt(y),x+b*.88*Wt(y),-.29+1.03*M-.241*M**8+.036*Yt(5*y+3*M)]}),rr(n,s,[p,x,.03],[.36,.31,.22]);let m=rr(n,r,[p,x,.27],[.069,.066,.04]);u.push({focus:m,s:d,v:h});for(let v=0;v<3;v++){let M=new bn({color:16767382,transparent:!0,depthWrite:!1}),y=new Pt(new Ii(1,.013,5,64),M);n.add(y),y.position.set(p,x,.72),f.push({ring:y,s:d,v:h,j:v})}}for(let h=0;h<72;h++){let p=cr(d,h/72);p[2]=l(p[0],p[1])+.043;let x=rr(n,h%4?r:a,p,[.088,.087,.043]);c.push({s:d,j:h,o:x})}}return d=>{u.forEach(({focus:h,s:p,v:x})=>{let g=d.progress("map"+p+"_"+x);h.visible=g>.5,h.scale.setScalar(.078+.021*Wt(d.eddy*17))}),f.forEach(({ring:h,s:p,v:x,j:g})=>{let m=(d.eddy*1.32+g/3+(x+p)*.12+1)%1,v=d.isolation(p);h.visible=!!d.tracers||d.step.phase===3,h.scale.setScalar(.14+m*(v>.99?.21:1.08)),h.material.opacity=.85*(1-m)*(v>.99?.31:1)}),c.forEach(({s:h,j:p,o:x})=>{let g=h===d.incident?.site.side&&K0(p-d.incident.site.line)<2,m=d.progress(Ja(h,Math.floor(p/18)));x.visible=m>p%18/18&&!(g&&d.residual("wave")>.25);let v=1+.14*Yt(p*63);x.scale.set(.077*v,.103*v,.024*v),x.rotation.z=it*p/72})}}var{sin:Zn,cos:Xr,sqrt:vd}=Math;function tg(n,e,t){let i=e.skin(t?"#960b23":"#a4a02c",.44,.67,.09,.38,1,5),s=e.skin(t?"#4a0813":"#564310",.4,.72,.08,.31,1,5),r=e.steel("#c4d6cd"),a=new Ct;n.add(a);let o=qe(a,s,[0,0,0],[1,1,1],.16,.86,28),l=Re(a,i,77,19),c=lt(a,i,.045),f=Array.from({length:29},()=>qe(a,i,[0,0,0],[1,1,1],.087,1,13)),u=qe(n,r,[0,0,0],[.096,.027,.032],.05,.42,20),d=new bn({color:16746584,transparent:!0,opacity:.65,depthWrite:!1}),h=Re(a,d,16,20),p=new bn({color:16760195,transparent:!0}),x=new Pt(new Ii(.172,.014,8,44),p);return a.add(x),g=>{let m=g.incident,v=g.repairs.at(-1),M=m?["drain","verify"].includes(g.step.kind):v,y=m||v;if(u.visible=!!M&&["bile","bleed","seam","gap","cuff","valve"].includes(y.key)&&(t||g.step.phase<=3),u.visible&&(u.position.fromArray(y.uv?$a(g,...y.uv):y.p),u.position.z+=.052,u.rotation.z=.89),a.visible=!!m,!m)return;let{age:b,p:S,key:T,level:_,source:w}=m,R=w>.005,A=["mesh","wave"].includes(T),F=t?T==="cuff"?1-g.beat:g.beat:.45,D=w*(.58+.42*F)*(T==="bile"?1-.93*g.depleted:1),C=["gap","valve","cuff"].includes(T),I=(T==="gap"?.59+.41*F:F)*w;if(h.visible=C&&I>.015,h.visible){let N=S[1]>.81?-1:1;d.opacity=.56*I,h.setShape((H,Z)=>{let X=it*H,q=(.018+.106*Z)*(.85+.15*Zn(31*Z-b*11))*I;return[S[0]-.31*Z+.021*Zn(b*7+Z*12)+Xr(X)*q,S[1]+N*(.69*Z+Zn(X)*q),S[2]+.87*Z+Zn(X)*q]})}o.visible=R&&!A,o.position.fromArray(S),o.scale.set(.132*D,.049*w,.032),o.rotation.z=-.41,T==="mural"&&o.scale.set(.21*w,.135*w,.15*w),x.visible=R&&A,x.position.fromArray(S),x.position.z+=.16,x.scale.setScalar(1.1+.24*Zn(b*7)),p.opacity=D,l.visible=m.wet&&_>.001,l.position.fromArray(m.pool),l.visible&&l.setShape((N,H)=>{let Z=N*it,X=H*(1+(.082*Xr(5*Z)+.061*Xr(9*Z+.27*b)+.08*Zn(4*Z)+.038*Zn(16*Z-b*.35))*H);return[X*Xr(Z),X*Zn(Z),.095*(1-H**5)+.005*Xr(28*H-b*9)+.009*Zn(24*H+Xr(Z*5)+b*4)+.02*Math.exp(-440*(H-.94)**2)]}),l.scale.set(.65*vd(_),.43*vd(_),vd(_)),l.rotation.z=.24+.04*Zn(b*4);let U=Y(b*2.6);c(S,m.pool,[-.048,.03,.085],m.wet&&R&&D>.093?U:0),f.forEach((N,H)=>{if(N.visible=R&&!A&&T!=="mural",!N.visible)return;let X=(b*(t?1.54:1.04)+H*.618)%1*U,q=m.wet?Fe(S,m.pool,X):[S[0]-.38*X,S[1]+(S[1]>.81?-.69:.69)*X,S[2]+.88*X];q[0]+=.118*X*Zn(43*H)+(m.wet?-.06:0)*Zn(Math.PI*X),q[1]+=.074*X*Xr(H*19),q[2]+=.101*Zn(Math.PI*X)+.033,N.position.fromArray(q);let ne=(C?I:D)*(.018+.022*Zn(H*33)**2);N.scale.set(ne,ne*1.3,ne*1.6)})}}function QM(n,e,t){let i={value:0},s={value:0},r={value:0},a={value:0},o=new Qt({uniforms:{clock:i,phase:s,speed:r,pressure:a,light:e.power},vertexShader:`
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
    }`,side:an});return Re(n,o,96,48).setShape((c,f)=>[(t?.17:0)+(t?1.23:1.86)*Math.cos(it*c)*f,(t?.03:-.1)+(t?1.14:1.35)*Math.sin(it*c)*f,t?-.59:-1.19]),c=>{i.value=c.eddy,s.value=c.transport,r.value=c.flow,a.value=c.recoil}}function ng(n,e,t){let i=t==="coronary",s=t==="septum",r=!i&&QM(n,e,s),a=new bn({color:16766646,transparent:!0,opacity:.83,depthWrite:!1}),o=new ws(new Bn(1,8,6),a,i?11:38);o.frustumCulled=!1,n.add(o);let l=new mn,c=new B(0,0,1),f=new B;return u=>{if(r&&r(u),o.visible=!!u.tracers&&!u.stopped&&(!s||u.progress("unroll")<.99),!o.visible)return;let d=u.flow<0;a.color.set(d?16741205:16769973),a.opacity=i?.85:Y(Math.abs(u.flow)*2.9,.08,.9);for(let h=0;h<o.count;h++){let p=h*13/o.count+u.transport*(i?.48:1.05),x=p-Math.floor(p),g=h*2.4+.32*Math.sin(x*4+h),m=.19+.81*(h*29%41)/41,v,M;if(i){let b=S=>{let T=u.pose(wi(.849-.75*S));return T[2]+=.104,T};v=b(x),M=b(x+.019)}else{let b=S=>{let T=s?.68*(.39+.61*S):.75*(.44+.56*S)*(.18+.82*u.opening);return[(s?.17:0)+Math.cos(g)*T*m,(s?.03:-.17)+Math.sin(g)*T*m*.68,s?-.39+S*1.58:1.48-S*2.4]};v=b(x),M=b(x+.035)}l.position.fromArray(v),f.fromArray(M).sub(l.position).normalize(),l.quaternion.setFromUnitVectors(c,f);let y=.018*Y(Math.min(x,1-x)*12);l.scale.set(y,y,y*(1.5+Math.abs(u.flow)*3.2)),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}o.instanceMatrix.needsUpdate=!0}}var{sin:_t,cos:Jn,exp:GE,PI:Cs}=Math;function ig(n){let{position:e,uv:t}=n.geometry.attributes;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getY(i);t.setXY(i,.5+.123*s+.018*_t(r*3+s),.5+.136*r+.024*_t(s*3+r))}t.needsUpdate=!0}function sg(n,e){Fi(n,e);let t=e.skin("#651e27",1.6,.82,.41,.92,1,6),i=e.skin("#9e4139",1.3,.89,.53,1.13,1,6),s=e.skin("#9b4b40",.7,.9,.75,.93,1,6),r=e.skin("#ce806c",1.4,.95,.68,1.04,1,4),a=e.skin("#eacfb1",.35,.84,.42,.67,1,5);for(let o=0;o<25;o++){let l=it*o/25,c=qe(n,o%3?t:i,[1.05*Jn(l),1.47*_t(l),-2.04+.24*_t(31*l)],[.24,.67,.42],.15,.79,40);c.rotation.z=l-1.48}return{deep:t,muscle:i,tissue:r,cords:a,ridges:s}}function rg(n,e){let{deep:t,muscle:i,tissue:s,cords:r}=sg(n,e),a=e.skin("#360f18",1.4,1.3,.91,1.17,1,8);qe(n,a,[0,0,-2.55],[1.22,1.2,.88],.19,.95,70);let o=e.skin("#e4b499",1.45,.61,.51,.97,1,4),l=e.skin("#edc4a3",.33,.28,.25,.85,1,5),c=e.skin("#81d4d1",.46,.32,.1,.82,1,5),f=(g,m)=>[1.73*Jn(g)*m,1.14*_t(g)*m-.04-.1*_t(g)**2,.51-.095*Jn(2*g)+.048*_t(3*g)],u=Re(n,i,168,56);u.setShape((g,m)=>{let v=it*g,M=f(v,.962+1.68*m);return M[2]+=.21*_t(Cs*m)+.87*m*m+.14*_t(10*v+4*m)*m+.076*_t(7*m+5*v)+.047*_t(19*m+8*v)*m+.1*Jn(19*m+2*_t(7*v)+v)*m,M}),ig(u),Re(n,s,140,29).setShape((g,m)=>{let v=it*g,M=f(v,.928+.31*m);return M[2]+=.118*_t(m*Cs)-.032+.03*_t(15*v+3*m)+.015*Jn(42*v+9*m)+.035*Jn(5*v+3*m),M});for(let g of[-1,1]){let m=qe(n,i,[g*.86,-.21,-1.39],[.41,.47,.81],.09,.9,65);m.rotation.y=g*.39,qe(n,t,[g*1.46,.04,-.52],[.68,1.26,.77],.15,.78,64);for(let v=0;v<6;v++){let M=g*.76+.034*v;Tt(n,i,[[M,.05*v-.45,-.81],[M*1.12,.03*v-.54,-1.24],[M*1.46,-.85,-2.21]],.072,.13)}}let d=[-1,1].map(g=>{let m=Re(n,o,106,35),v=Re(n,l,92,7),M=Array.from({length:16},(y,b)=>({u:.078+.846*b/15,cord:lt(n,r,.008+.005*(b%3)/2),fork:lt(n,r,.007,11)}));return y=>{m.setShape((b,S)=>{let T=Hn(b,S,g,y);return T[2]+=.016*_t(33*b+S*5+Jn(17*b))*_t(S*Cs)+.007*_t(91*b+S*5)*_t(S*Cs),T}),v.setShape((b,S)=>{let T=Hn(b,.947+.053*S,g,y);return T[2]+=.027*_t(Cs*S),T}),M.forEach(({u:b,cord:S,fork:T},_)=>{let R=[(b<.5?-1:1)*(.79+.087*Jn(_*7)),-.23+.16*g+.071*_t(11*_),-.76+.06*Jn(_*3)],A=Hn(b,1,g,y),F=[.077*_t(_*31),.13*g,.11*y.opening];S(R,A,F),T(A.map((D,C)=>D*.59+R[C]*.41+.968*F[C]),Hn(b+.044,.97,g,y),[0,.04*g,.016])})}}),h=Re(n,e.skin("#91bcbe",.85,.72,.14,.73,1,7),128,10),p=Array.from({length:18},(g,m)=>{let v=Ul(m*it/18),M=qe(n,c,v,[.037,.044,.082],.05,1,16);return M.position.z+=.05,M}),x=[.47,.55].map(g=>({u:g,draw:lt(n,c,.019,22),knot:qe(n,c,[0,0,0],[.048,.034,.03],.045,1,18)}));return g=>{d.forEach(M=>M(g));let m=g.compare&&g.step.kind==="review",v=m?0:g.progress("ring");h.visible=v>.001,h.visible&&h.setShape((M,y)=>{let b=it*M,S=Ul(b),T=1+.044*Jn(y*it);return[S[0]*T-1.34*(1-v),S[1]*T+1.17*(1-v),S[2]+.071*_t(it*y)+.63*(1-v)]}),p.forEach((M,y)=>M.visible=!!v&&g.progress("cinch"+Math.floor(y/6))>y%6/6),x.forEach(({u:M,draw:y,knot:b},S)=>{let T=m?0:g.progress("chord"+S),_=Hn(M,.902,-1,g);b.position.fromArray(_),b.position.z+=.033,b.visible=T>.6,y([M>.5?.72:-.72,-.31,-.68],_,[.04,-.046,g.opening*.11+.24*(1-T)],T)})}}function ag(n,e){let{deep:t,muscle:i,tissue:s,ridges:r}=sg(n,e),a=e.skin("#d6b4a3",1.72,1.47,.05,1.23,1,7),o=e.skin("#244458",.23,.63,.16,.74,1,5),l=e.skin("#dfc0b4",.28,.44,.15,.8,1,7),c=e.skin("#a5524e",2.12,1.41,.92,1.15,1,4),f=qe(n,t,[.21,.07,-2.62],[2.02,2.06,1.06],.062,.87,92),u=Re(n,s,176,44),d=S=>u.setShape((T,_)=>{let w=it*T,R=Ns(w,.926+.59*_*_+.045*_t(5*w+.4)+.026*_t(9*w+1.1),S);return R[2]+=.088*_t(_*Cs)-.89*(1-_)**8+.023*_t(21*w+4*_)+.014*_t(17*_-42*w)+.04*_t(5*w-2*_),R}),h=Re(n,c,174,72);h.setShape((S,T)=>{let _=it*S,w=Un(_,1.13+3.9*T);return w[2]+=-.037+.16*_t(7*_+7*T)*T+.047*Jn(16*T+5*_)+.071*_t(19*_+7*T)*_t(T*Cs)+.068*Jn(3*_+7*T)+1.19*T*T+.19*_t(Cs*T),w}),ig(h);for(let S=0;S<11;S++){let T=2.18+.115*S,_=2.23+.37*_t(2*S),w=Array.from({length:14},(R,A)=>{let F=T+A*.088,D=Un(F,_+.071*_t(F*11+S*.48)+.044*A);return D[2]+=.1+.16*Jn(2*F+.3*S)+.03*A-.55*((A-6.5)/6.5)**6,D});Tt(n,S%3?r:i,w,.091,.046,20,11)}let p=Re(n,a,144,60),x=p.geometry.attributes.uv;for(let S=0;S<x.count;S++){let T=it*x.getX(S),_=.5*x.getY(S);x.setXY(S,.5+_*Jn(T),.5+_*_t(T))}x.needsUpdate=!0;let g=Re(n,l,112,6),m=Fn,v=G0(n,e,o),M=m.map((S,T)=>({a:S,stitch:lt(n,o,.012),loop:lt(n,o,.009),knot:qe(n,o,[0,0,0],[.042,.032,.027],.11,1,22),tails:[lt(n,o,.011,12),lt(n,o,.011,12)]})),y=e.skin("#811322",.57,.57,.23,.34,1,5),b=m.map(()=>qe(n,y,[0,0,0],[1,1,1],.09,1,23));return(S,T,_,w,R,A)=>{f.position.z=-2.65+.14*S.beat;let F=Bu(S);return d(S),p.setShape((D,C)=>F(it*D,C)),g.setShape((D,C)=>{let I=F(it*D,.946+.054*C);return I[2]+=.012+.018*_t(Cs*C),I}),M.forEach(({a:D,stitch:C,loop:I,knot:U,tails:N},H)=>{let Z=S.progress("stitch"+H),X=Al(S,H),q=F(D,.855),ne=Ns(D,1.39,S);q[2]+=.017,ne[2]+=.076;let _e=.113+.097*(1-X),Se=S.stitchIndex>H,Oe=q.map((pe,me)=>pe*.56+ne[me]*.44);Oe[2]=Math.max(q[2],ne[2])+.048;let te=Se?1:Y((Z-.9)*10);C(q,Oe,[.007,.009,.35*_e],te),I(ne,Oe,[-.013,.014,_e*.47],te),U.visible=Se,U.position.fromArray(Oe),N.forEach((pe,me)=>{let oe=me===0?-1:1;pe(Oe,[Oe[0]+.133*oe,Oe[1]+.056*oe+.024*Math.cos(D),Oe[2]+.062],[0,.025*oe,.033],Se?1:0)});let $=b[H],j=Y((Z-.35)*4)*(.061-.039*X)*(.81+.19*S.recoil);$.visible=j>0,$.position.fromArray(ne),$.scale.set(j,j*1.39,j*.63)}),v(S,_,F,w,R,A)}}function og(n,e){let t=new kn(2,2,{depthTexture:new es(2,2,ri),samples:0}),i=new Ae,s=new Pr,r=new kr(-1,1,1,-1,0,2),a=new Qt({uniforms:{rgb:{value:t.texture},depth:{value:t.depthTexture},size:{value:i},nearFar:{value:new Ae(e.near,e.far)}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
    }`});return s.add(new Pt(new Pi(2,2),a)),o=>{n.getDrawingBufferSize(i),(t.width!==i.x||t.height!==i.y)&&t.setSize(i.x,i.y),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),n.render(s,r)}}var sl=new B;function xi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;sl.copy(e),sl[i]=0,sl.normalize();let c=.5*a/(a+o),f=1-sl.angleTo(n)/l;return Math.sign(sl[t])===1?f*c:o/(a+o)+c+c*(1-f)}var Yf=class n extends ts{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,f=new B(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,x=new B,g=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=f.x*Math.sign(l.x)+c.x*r,u[m+1]=f.y*Math.sign(l.y)+c.y*r,u[m+2]=f.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),h[v+0]=xi(x,c,"z","y",r,i),h[v+1]=1-xi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),h[v+0]=1-xi(x,c,"z","y",r,i),h[v+1]=1-xi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),h[v+0]=1-xi(x,c,"x","z",r,e),h[v+1]=xi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),h[v+0]=1-xi(x,c,"x","z",r,e),h[v+1]=1-xi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),h[v+0]=1-xi(x,c,"x","y",r,e),h[v+1]=1-xi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),h[v+0]=xi(x,c,"x","y",r,e),h[v+1]=1-xi(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function lg(n,e,t,i,s=!1){let r=e.steel("#d8d0c9"),a=e.steel("#524859",.21),o=e.steel("#8b8c91"),l=e.steel("#fff6df",.12),c=e.steel("#252530",.26),f=new Ct;n.add(f);let u={};function d(b,S,T,_,w,R){let A=new Pt(S,T);return A.position.set(_,w,R),b.add(A),A}function h(b,S,T,_,w,R){let A=new Dr(w,_,T-S,36);return A.rotateX(Math.PI/2),d(b,A,R,0,0,(S+T)/2)}function p(b,S,T,_,w,R,A,F=r){return d(b,new Yf(S,T,_,2,.012),F,w,R,A)}let x=new Ct;if(i){let b=e.steel("#84cdca",.18);for(let S of[0,.92]){p(x,.16,.94,.086,S,0,-.032,b),p(x,.118,.93,.074,S,0,.038);for(let T=0;T<6;T++){let _=h(x,.072,.087,.034,.034,o);_.position.x=S,_.position.y=-.357+T*.143}}ir(x,[[0,.36,.045],[.086,.565,.128],[.54,.595,.16],[.87,.545,.12],[.92,.36,.045]],.041,r,36),n.add(x)}for(let b of i?["grasp","probe","needle","stabilizer","suction","catheter","scissors"]:Object.keys(ja)){let S=new Ct,T=[];if(f.add(S),u[b]={part:S,jaws:T},b==="catheter"){h(S,.04,12,.034,.047,e.steel("#338c92")),h(S,0,.124,.054,.054,r),d(S,new Bn(.054,20,12),l,0,0,0);for(let _=0;_<5;_++)h(S,.18+_*.125,.224+_*.125,.041,.041,r)}else if(b==="stabilizer"){h(S,.06,11,.066,.113,r),h(S,.53,10,.095,.122,a),d(S,new Bn(.104,22,16),o,0,0,.03);for(let _=0;_<4;_++)h(S,.25+_*.06,.28+_*.06,.072,.072,o)}else if(b==="hook"||b==="probe")h(S,.79,13,.109,.135,a),h(S,.78,.82,.115,.115,c),h(S,.27,.79,.039,.106,l),h(S,.14,.3,.029,.029,r),b==="hook"?ir(S,[[0,0,.17],[0,0,.055],[.024,0,.005],[.095,0,-.025],[.125,0,.06]],.028,r,26):(h(S,0,.18,.018,.028,r),d(S,new Bn(.044,18,12),r,0,0,0));else if(b==="suction"||b==="bag"){h(S,.04,12,.092,.108,r),h(S,0,.06,.099,.099,o),h(S,-.002,.001,.078,.078,c);for(let _=0;_<4;_++)h(S,.21+.047*_,.231+.047*_,.095,.095,o);if(b==="bag"){let _=d(S,new Ii(.41,.021,12,54),l,0,0,-.35);_.scale.x=1.2,_.rotation.x=1.35}}else{h(S,1.15,12,.107,.136,a),h(S,.52,1.17,.098,.11,r),h(S,.42,.56,.075,.097,o);for(let R of[.52,.58,1.1,1.17])h(S,R,R+.018,.11,.11,o);let _=h(S,-.088,.088,.067,.067,r);_.position.z=.46,_.rotation.x=Math.PI/2;let w=h(S,-.092,.092,.032,.032,c);w.position.z=.46,w.rotation.x=Math.PI/2;for(let R of[-1,1]){let A=new Ct;if(S.add(A),T.push(A),A.position.set(.017*R,0,.46),b==="grasp"){let F=new Ra;F.moveTo(-.06,0),F.lineTo(-.065,.399),F.quadraticCurveTo(-.063,.47,0,.47),F.quadraticCurveTo(.063,.47,.065,.399),F.lineTo(.06,0),F.closePath();let D=new Fr;D.moveTo(-.031,.11),D.lineTo(.031,.11),D.lineTo(.031,.389),D.quadraticCurveTo(0,.455,-.031,.389),D.closePath(),F.holes.push(D);let C=new Go(F,{depth:.024,bevelEnabled:!0,bevelSegments:3,bevelSize:.008,bevelThickness:.006});d(A,C,r,.012,0,0).rotation.set(-Math.PI/2,0,Math.PI/2,"ZXY");for(let U=0;U<10;U++)p(A,.014,.022,.014,-R*.016,.047,-.105-U*.031,o)}else b==="needle"?(p(A,.05,.087,.465,.006*R,0,-.224),p(A,.035,.064,.22,-.014*R,0,-.353,o),R>0&&!s&&i!=="septum"&&ir(A,[[0,0,-.45],[-.04,.146,-.49],[-.13,.189,-.52],[-.23,.12,-.53],[-.257,.025,-.525]],.013,r,22)):b==="scissors"?(p(A,.061,.04,.55,0,R*.023,-.22),p(A,.018,.042,.45,-R*.029,R*.023,-.267,l)):(p(A,.075,.122,.485,.03*R,0,-.19),p(A,.07,.116,.13,.016*R,0,-.449),p(A,.017,.085,.227,-.024*R,0,-.373,o))}}}let g=new B,m=new B,v=new B,M=new B,y=new Ut;return(b,S,T,_,w=0,R=0,A=0)=>{if(f.visible=!!b,x.visible=!!b&&S==="stabilizer",x.visible&&(x.position.fromArray(b),x.rotation.z=.13*w,x.rotation.y=.18),!b)return;let F=S==="hook"||S==="probe",D=F?1.73:S==="grasp"?1.36:1.27;f.scale.set(D,D,F?1.66:S==="grasp"?1.89:1.36),t===2?M.set(-6,.5,3.12):t?M.set(1.55-R*.59,5.6,3.95):M.set(-6+R*2.29-3.26*A,.78+R*3.46-1.15*A,3.26+2.46*A),i&&(M.set(t?5.8:-5.8,t?2.68:1.48,5.1),f.scale.multiplyScalar(s?.64:i==="coronary"?.72:.79)),f.position.fromArray(b);for(let I in u)u[I].part.visible=I===S;if(S==="bag"){let I=u.bag.part.children.at(-1);I.visible=!_}g.copy(M).sub(f.position).normalize(),m.set(-g.y,g.x,0).normalize(),v.crossVectors(g,m).normalize(),f.quaternion.setFromRotationMatrix(y.makeBasis(m,v,g)),f.rotateZ((S==="grasp"?.69:.13)+w);let C=(1-T)*(S==="needle"?.16:S==="clip"?.33:.51)+.018;u[S].jaws.forEach((I,U)=>I.rotation.y=(U===0?1:-1)*C),t!==2&&(t?e.markB:e.markA).fromArray(b)}}var cg=[[0,.03,9.54],[-.12,-.25,5.94],[-.06,-.31,5.84],[-.64,1.19,7.15],[-.74,.69,9.35],[.19,.59,7.71],[0,1.28,10.38]];function fg(n,e,t){let i=new Bf({canvas:n,antialias:!0,powerPreference:"high-performance"}),s=new Pr,r=new Cn(36,1,.08,50);s.background=new vt("#260d15");let a=og(i,r),o=I0(),l=t?J0(s,o,t):(e?{coronary:Hf,mitral:rg,septum:ag,aortic:j0,pci:Q0,pvi:eg}[e]:V0)(s,o),c=!t&&tg(s,o,e),f=!t&&["coronary","mitral","septum"].includes(e)&&ng(s,o,e),u=[0,1,2].map(T=>lg(s,o,T,e,!!t)),d=0,h=0,p={yaw:0,pitch:0,roll:0,zoom:1,light:1},x,g=cg[0];function m(){x=n.getBoundingClientRect(),i.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2048/x.width)),i.setSize(x.width,x.height,!1),r.aspect=x.width/x.height,r.updateProjectionMatrix()}m(),new ResizeObserver(m).observe(n);let v=new B;function M(T){return v.fromArray(T).project(r),[(v.x+1)*.5*x.width,(1-v.y)*.5*x.height]}function y(T,_,w){return v.set(T/x.width*2-1,1-2*_/x.height,.5).unproject(r),v.sub(r.position),v.multiplyScalar((w-r.position.z)/v.z).add(r.position).toArray()}function b(T,_,w){let R=Math.min(x.width*.94,x.height*1.52);return y(x.width*.5+(T-.5)*R,x.height*_,w)}function S(T,_,w,R,A=!1,F=!1){let D=cg[T.step.phase];if(!t&&T.index===1&&(D=[-.33,.63,8.68]),!t&&T.step.phase===0&&T.index===0&&(D=Fe(D,[-.24,.52,9.82],T.fraction)),t?D=[0,T.spec.shape==="band"?-.39:0,T.stage===5?8.36:T.id==="coronary"?7.65:7.71]:e&&(D=T.topic.views[T.step.phase]),T.operation&&(D=[0,T.phase==="band"?-.38:0,T.overview?10.67:T.inSeam?7.89:T.testing?8.86:9.51]),F&&T.sewing){let[j,pe]=ms(T.stitchIndex);D=[.14+.59*j,.63*pe,5.64]}let C=A?1:1-Math.exp(-4.85*_);g=Fe(g,D,C);let[I,U,N]=g;h+=(Number(F)-h)*C;let H=(N-.52)*(1+h*.018*Math.sin(w*1.13))/p.zoom/Math.min(1,r.aspect/1.24),Z=Math.PI/6,X=Y(p.yaw+h*.052*Math.sin(w*.84)+Math.atan2(Math.sin(p.roll)*Math.sin(Z),Math.cos(Z)),-.89,.89),q=Y(p.pitch+h*.033*Math.sin(w*1.53)+Math.asin(.5*Math.cos(p.roll))-Z,-.74,.74);r.position.set(I+H*Math.sin(X)*Math.cos(q),U+H*Math.sin(q),.52+H*Math.cos(X)*Math.cos(q)),r.lookAt(I,U,.52),r.rotateZ(p.roll),r.updateMatrixWorld(),o.power.value=p.light,c&&c(T);let ne=l(T,w,R,_,A,F);if(e){f&&f(T),R.forEach((j,pe)=>{let me=pe===(ne?.side??1)?ne:ne?.receive?{handle:ne.receive,roll:j.roll}:null;u[pe](me?me.handle:j.pos,j.name,j.closure,!1,me?me.roll:j.roll)}),u[2](null),a(s);return}d+=(+(T.index>0&&T.step.phase<5)-d)*C,R.forEach((j,pe)=>u[pe](j.pos,j.name,j.closure,T.step.phase>4||T.progress("bag")>.001,j.roll||0,d,T.progress("release")));let _e=T.progress("lift"),Se=Y(T.progress("release")*3),Oe=Y((_e-.52)/.48),te=Oe*Oe*(3-2*Oe)*(1-Se*Se),$=Y((Oe-.83)*6)*(1-Y(Se*6));u[2](te>.001?Fe([-5.05,.9,2.05],[-.57,2,1.32],te):null,"grasp",$,!1,-.37,0),a(s)}return{frame:S,screen:M,world:y,pointFromVideo:b,options:p,rect:()=>x,reset(){Object.assign(p,{yaw:0,pitch:0,roll:0,zoom:1,light:1})}}}var eb=typeof document<"u"&&new URL("tracker.js",document.currentScript?.src||location.href),tb=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]],yd=()=>({x:.5,y:.5,closed:!1,last:-1/0,armed:!1,streak:0,scale:0,angle:0,rawX:0,rawY:0,vx:0,vy:0,label:0}),Md=n=>Math.atan2(Math.sin(n),Math.cos(n)),Zf=(n,e)=>1-Math.exp(-Math.PI*2*n*e);function nb(n,e,t){let i=(c,f)=>Math.hypot((n[c].x-n[f].x)*e,n[c].y-n[f].y),s=c=>n[5][c]*.37+n[9][c]*.33+n[13][c]*.2+n[17][c]*.1,r=Math.max(.03,i(0,9),i(5,17),.94*i(0,5),.98*i(0,13)),a=Math.atan2((n[0].x-n[9].x)*e,n[0].y-n[9].y),o=t?.[0],l=o?(o.categoryName==="Left"?-1:1)*Y((o.score-.54)/.36):0;return{x:1-s("x"),y:s("y"),angle:a,scale:r,ratio:i(4,8)/r,points:n,label:l}}var bd=class{constructor(){this.states=[yd(),yd()],this.dual=-1/0,this.zero=[null,null],this.singleZero=null,this.locked=!1,this.gain=1,this.mode="single"}calibrate(e){let t=this.states.filter(s=>e-s.last<220);if(!t.length)return!1;let i=s=>({x:s.x,y:s.y,scale:s.scale,angle:s.angle});if(t.length===2)this.zero=this.states.map(i);else{if(this.locked)return!1;this.singleZero=i(t[0])}return!0}read(e,t,i,s,r=[]){let a=e.map((d,h)=>nb(d,t,r[h])).sort((d,h)=>d.x-h.x),o=(d,h)=>{let p=this.states[h],x=i-p.last;if(x>850)return Math.abs(d.x-(h?.69:.31))+.075;let g=Math.min(.095,x*.001),m=Math.hypot(d.x-p.rawX-p.vx*g,d.y-p.rawY-p.vy*g),v=Math.max(0,-p.label*d.label),M=Math.min(1,Math.abs(Math.log(d.scale/p.scale)));return m+.19*v+.032*M+.027*Math.abs(Md(d.angle-p.angle))};a.length===2&&(this.dual=i,o(a[0],1)+o(a[1],0)<o(a[0],0)+o(a[1],1)&&a.reverse());let l=this.locked||i-this.dual<650,c=l?"dual":"single",f=c!==this.mode;this.mode=c;let u=[null,null];for(let[d,h]of a.entries()){let p=a.length===2?d:l?+(o(h,1)<o(h,0)):s,x=this.states[p],g=Y((i-x.last)/1e3,.008,.095),m=i-x.last>260||f;m&&Object.assign(x,yd(),{x:h.x,y:h.y,rawX:h.x,rawY:h.y,scale:h.scale,angle:h.angle,label:h.label,initial:{x:h.x,y:h.y,angle:h.angle,scale:h.scale}});let v=Zf(4,g);x.vx+=v*(Y((h.x-x.rawX)/g,-3,3)-x.vx),x.vy+=v*(Y((h.y-x.rawY)/g,-3,3)-x.vy);let M=Math.hypot(x.vx,x.vy),y=Zf(1.07+Math.min(12,14*M),g);x.x+=(h.x-x.x)*y,x.y+=(h.y-x.y)*y,x.rawX=h.x,x.rawY=h.y,x.angle+=Zf(3.3,g)*Md(h.angle-x.angle),x.scale+=Zf(2.35,g)*(h.scale-x.scale),h.label&&(x.label+=v*(h.label-x.label)),x.last=i,h.ratio>.47&&(x.armed=!0);let b=x.armed&&h.ratio<(x.closed?.46:.285);x.streak=b!==x.closed?x.streak+1:0,x.streak>=2&&(x.closed=b,x.streak=0);let S=(l?this.zero[p]:this.singleZero)||{...x.initial,x:l?p?.67:.33:.5,y:.52},T=Y((l?p?.57:.43:.5)+(x.x-S.x)*(l?1.48:1.27)*this.gain,.04,.96),_=Y(.5+(x.y-S.y)*1.59*this.gain,.045,.955),w=Y(Math.log(x.scale/S.scale)*1.26,-.29,.34),R=Y(Md(x.angle-S.angle)*1.45,-1.38,1.38),A=x.armed?Y((.86-h.ratio)/.62,0,x.closed?1:.86):0;u[p]={u:T,v:_,depth:w,roll:R,squeeze:A,closed:x.closed,points:h.points,ratio:h.ratio,returning:m}}return u}};function ug(n,e){let t=n.getContext("2d"),i=n.width,s=n.height;t.clearRect(0,0,i,s),e.forEach((r,a)=>{if(!r)return;let o=f=>[(1-r.points[f].x)*i,r.points[f].y*s];t.strokeStyle=a?"#a1ceff":"#69ffe4",t.shadowBlur=6,t.shadowColor="#060914",t.lineWidth=4.5;for(let f of tb)t.beginPath(),f.forEach(u=>t.lineTo(...o(u))),t.stroke();let[l,c]=o(0);t.fillStyle=t.strokeStyle,t.textAlign="center",t.font="bold 31px system-ui",t.fillText(a?"R":"L",Y(l,19,i-19),Y(c+37,32,s-4)),t.fillStyle=r.closed?"#ffbc74":"#fff",r.points.forEach((f,u)=>{t.beginPath(),t.arc(...o(u),u===4||u===8?7:3,0,Math.PI*2),t.fill()})})}var Jf=class{constructor(e,t,i,s,r){Object.assign(this,{video:e,canvas:t,active:i,receive:s,status:r}),this.generation=0}calibrate(){return this.gestures?.calibrate(performance.now())}async start(e){if(this.on)return;let t=++this.generation;this.gestures=new bd,this.on=!0,this.status("starting");let i=a=>{t===this.generation&&this.stop(a)},{video:s,canvas:r}=this;try{if(!navigator.mediaDevices?.getUserMedia){i("\u8BF7\u901A\u8FC7\u672C\u673A\u5730\u5740\u7528 Chrome \u6253\u5F00");return}let a=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:720},height:{ideal:480},frameRate:{ideal:30},...e?{deviceId:{exact:e}}:{facingMode:"user"}}});if(t!==this.generation){a.getTracks().forEach(d=>d.stop());return}if(this.stream=a,a.getVideoTracks()[0].onended=()=>i("\u6444\u50CF\u5934\u5DF2\u65AD\u5F00"),s.srcObject=a,await s.play(),t!==this.generation)return;r.width=s.videoWidth,r.height=s.videoHeight,this.status("loading");let o=this.worker=new Worker(eb);o.onerror=()=>i("\u8FFD\u8E2A\u7EBF\u7A0B\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u7528\u65B0\u7248 Chrome \u91CD\u8BD5");let l=!1,c=-1,f=0,u=async d=>{if(t===this.generation&&(this.frame=requestAnimationFrame(u),!(l||s.readyState<2||c===s.currentTime||d-f<32||document.hidden))){l=!0,c=s.currentTime,f=d;try{let h=await createImageBitmap(s);if(t!==this.generation){h.close();return}o.postMessage({image:h,stamp:d},[h])}catch{i("\u6444\u50CF\u5934\u753B\u9762\u8BFB\u53D6\u5931\u8D25")}}};o.onmessage=({data:d})=>{if(t!==this.generation)return;if(d.error){console.error(d.error),i("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5728\u672C\u673A Chrome \u91CD\u8BD5");return}if(d.ready){this.status("ready"),this.frame=requestAnimationFrame(u);return}if(performance.now()-d.stamp>340){l=!1;return}let h=this.gestures.read(d.hands,r.width/r.height,d.stamp,this.active(),d.classes);ug(r,h),this.receive(h,d.stamp),l=!1},o.postMessage({init:!0})}catch(a){i({NotAllowedError:"\u672A\u83B7\u6444\u50CF\u5934\u6743\u9650\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u5141\u8BB8\u540E\u91CD\u8BD5",NotFoundError:"\u6CA1\u6709\u53EF\u7528\u7684\u6444\u50CF\u5934",NotReadableError:"\u6444\u50CF\u5934\u53EF\u80FD\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528"}[a.name]||"\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u6743\u9650")}}stop(e){++this.generation,this.on=!1,this.worker?.terminate(),cancelAnimationFrame(this.frame),this.stream?.getTracks().forEach(t=>t.stop()),this.video.srcObject=null,ug(this.canvas,[]),this.status("off",e)}};var $f=new URL(".",document.currentScript.src),vi=new URLSearchParams(location.search),jf=vi.get("scene")||document.documentElement.dataset.defaultScene,_n=mp(vi,jf),Xa=_n||rp(vi,jf),Mt=!!Xa,tt=Xa?.id||(Object.hasOwn(sa,jf)?jf:null),P=_n?new wl(Xa):Mt?new aa(Xa):tt?new Dl(tt):new Ds,rl=P.topic?.phases||Kd,Zr=P.topic?.rest||$d,pg=_n?{grasp:"\u6293\u94B3",needle:"\u6301\u9488\u94B3",probe:"\u63A2\u9488",catheter:"\u6CE8\u6C34\u7BA1",suction:"\u5438\u5F15\u5668",scissors:"\u526A\u5200"}:Mt?{grasp:"\u6293\u94B3",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668"}:tt?{probe:"\u63A2\u9488",grasp:"\u6293\u94B3",stabilizer:"\u7A33\u5B9A\u5668",needle:"\u6301\u9488\u94B3",suction:"\u5438\u5F15\u5668",catheter:"\u5BFC\u7BA1"}:ja;wp();var _i=z("#field"),wn;try{wn=fg(_i,tt,Mt?P:null)}catch(n){throw z("#fault").showModal(),n}var ib=Ap(wn),Le=Zr.map((n,e)=>({pos:n.slice(),goal:n.slice(),name:e?"hook":"grasp",closed:!1,closure:0,tracked:!1,seen:0,depth:0,roll:0,twist:0,squeeze:0})),wd=["mouse","keyboard","hybrid"],Ee={guide:!0,labels:!!tt,hidden:!1,demo:!1,mode:wd.includes(vi.get("mode"))?vi.get("mode"):"mouse"},Gn=Bp({c:P,scope:wn,arms:Le,opts:Ee,setGoal:bt,press:eu,release:os,takeOver:Dn}),$e=0,Ln=null,cl=!1,nn=null,hg,al=0,Cd,Rd,Td=performance.now(),Sd=0,Ad=!0,qr=0,mg=n=>!z(n).hidden,fi=()=>cl||P.done||!!z("dialog[open]")||!!z(".panel:not([hidden])");function Kn(n,e=!1,t=2100){let i=z("#toast");i.textContent=n,i.hidden=!1,i.classList.toggle("risk",e),clearTimeout(hg),hg=setTimeout(()=>i.hidden=!0,t)}function os(n=Ln,e=!0){if(Mt&&n!=null){let t=P.done;if(P.release(n,e),Le[n].closed=!1,_n&&!t&&P.done){tu();return}_n&&fl();return}n===0&&(P.traction=!1),n===Ln&&Ln!==null&&(Ln=null,Jr(P.up(e))),n!=null&&(Le[n].closed=!1)}function xn(){Gn.clear(),Mt&&(os(0,!1),os(1,!1)),os(Ln,!1),P.traction=!1,Le.forEach(n=>{n.closed=!1,n.depth=0,n.squeeze=0,n.twist=0}),nn=null}function Qf(n){n!==$e&&(os(Ln,!1),$e=n),$r()}function bt(n,e,t=!1){let i=Le[n];t&&(i.follow=null),t&&P.started&&!Ee.demo&&(P.travel[n]+=ct(e,i.goal)),i.goal=e}var dg="";function fl(n=!1){if(!_n)return;let e=[P.serial,P.driver,P.drainMode].join("-");(e!==dg||n)&&($e=P.preferred,dg=e,Le.forEach((t,i)=>{t.name=P.instructions[i],P.hand[i]||(t.depth=0)}))}function sb(){let n=P.handles,e=Ee.mode!=="mouse";if(P.draining||P.drainMode){$e=0,bt(0,P.poolPoint);return}if(!P.inSeam){let s=n.filter(r=>P.phase==="close"?r.value>.15:r.value<.8)[0]||n[0];e&&n.length===2?n.forEach((r,a)=>{P.hand[a]||bt(a,r.point)}):s&&!P.hand[$e]&&bt($e,s.point);return}if(!P.working){Kn("\u6CBF\u4EFB\u4E00\u4FA7\u7684\u7EC4\u7EC7\u8FB9\u7F18\u81EA\u9009\u843D\u70B9");return}$e=P.driver;let t=P.support;P.hand[$e]||bt($e,P.strandEnd.slice()),P.hand[t]||(P.stage===1&&P.working.b&&bt(t,P.catchPoint),P.stage>=3&&bt(t,P.leftTail))}function rb(){if(!P.done){if(Ee.demo&&Dn(),_n)return sb();if(Mt){if(!P.working){Kn("\u843D\u70B9\u7531\u4F60\u51B3\u5B9A\u3002\u6CBF\u4EFB\u4E00\u8FB9\u7F18\u6309\u4F4F\uFF0C\u62D6\u5230\u53E6\u4E00\u8FB9\u540E\u677E\u5F00\u3002");return}P.hand[1]||($e=1,Le[1].depth=0,Le[1].name="needle",bt(1,P.strandEnd.slice())),P.stage>=3&&!P.hand[0]&&(Le[0].name="grasp",Le[0].depth=0,bt(0,P.leftTail));return}P.searching&&(P.incident.revealed=!0,P.hints++,P.events.push({title:"\u4F7F\u7528\u5B9A\u4F4D\u63D0\u793A",time:P.elapsed,hint:!0}),ar()),P.step.kind==="identify"&&!Ee.labels&&(Ee.labels=!0,jr()),Qf(P.step.side),Le[$e].name=P.step.tool,Le[$e].depth=0,bt($e,P.target),tt&&(Le[$e].follow=P.index),P.canSupport&&Gn.owns(0)&&!P.traction&&(Le[0].depth=0,Le[0].name=P.supportTool||"grasp",bt(0,P.supportPoint)),$r()}}function gg(){if(P.done){tu();return}let{step:n}=P;P.canSupport&&(Le[0].name=P.supportTool||"grasp"),tt&&["review","avalve","entrance","cinch0","appose"].includes(n.kind)&&!Le[0].tracked&&bt(0,Zr[0]),tt&&n.kind==="liftP2"&&!Le[1].tracked&&bt(1,Zr[1]),$e=n.side,Le[$e].name=n.tool,Le[$e].depth=0,!tt&&!P.incident&&P.index===1&&(Le[0].tracked||bt(0,[-.45,.46,1.22]),Le[1].tracked||bt(1,[1.39,.18,1.55])),n.kind==="open"&&!Le[0].tracked&&bt(0,P.supportPoint),n.kind==="bag"&&bt(0,[-2.68,.35,1.47]),n.kind==="clean"&&bt(1,[1.69,.51,1.03]),n.kind==="extract"&&bt(0,[-2.64,-.12,1.52]),Ee.demo&&(al=0,Cd=Le[$e].pos.slice(),Rd=Le[0].pos.slice()),ar()}function ar(){let n=P.step,e=Gn.owns(0);if(z("#keyGuide").hidden=!e||Ee.demo||P.done,z("#rightKeys").hidden=Ee.mode!=="keyboard",z("#phaseId").textContent="\u9636\u6BB5 "+fa(n.phase+1)+" / "+fa(rl.length),z("#phaseName").textContent=rl[n.phase],z("#segments").innerHTML=rl.map((t,i)=>'<span class="'+(i<=n.phase?"filled":"")+'"></span>').join(""),z("#title").textContent=P.done?"\u5DF2\u5B8C\u6210\u7EC3\u4E60":n.title,z("#hint").textContent=P.done?"\u70B9\u51FB\u67E5\u770B\u672C\u6B21\u590D\u76D8\u3002":Ee.demo&&n.kind==="identify"?"\u89C2\u5BDF\u4E24\u6761\u5206\u652F\u4E0E\u65C1\u4FA7\u4E3B\u80C6\u7BA1\u7684\u4F4D\u7F6E\u3002":n.hint,z("#taskMeta span").textContent=Ee.demo?"\u6F14\u793A\u4E2D":P.done?"\u7EC3\u4E60\u7ED3\u675F":"\u5F53\u524D\u4EFB\u52A1",z("#inputHint").hidden=Ee.demo||P.done,!P.done){let t=z("#inputHint"),i=n.path.length>1?"\u6309\u4F4F\u62D6\u52A8":n.hold?n.tool==="suction"?"\u6309\u4F4F\u5438\u5F15":"\u6309\u4F4F\u64CD\u4F5C":"\u5355\u51FB\u64CD\u4F5C";t.replaceChildren(Hi(Nt.on?"Hand":"Mouse"),Nt.on?n.path.length>1?"\u634F\u5408\u62D6\u52A8":"\u634F\u5408\u64CD\u4F5C":i);let s=document.createElement("span");s.textContent="\xB7";let r=document.createElement("kbd");r.textContent="F",Gn.owns(n.side)&&t.replaceChildren(Hi("Keyboard"),n.side?"Enter \u64CD\u4F5C \xB7 \u65B9\u5411\u952E\u79FB\u52A8":"\u7A7A\u683C\u64CD\u4F5C \xB7 WASD \u79FB\u52A8"),t.append(s,r,P.searching?"\u663E\u793A\u4F4D\u7F6E":"\u5BF9\u51C6\u76EE\u6807"),P.searching?z("#hint").textContent="\u89C2\u5BDF\u5F02\u5E38\u4FE1\u53F7\uFF0C\u627E\u5230\u6E90\u5934\u5E76\u6309\u4F4F\u3002\u6309 F \u53EF\u8BF7\u6C42\u5B9A\u4F4D\u63D0\u793A\u3002":P.paired&&!P.assisted&&!Ee.demo&&!P.sewing&&(z("#hint").textContent="\u5148\u4FDD\u6301\u5DE6\u624B L \u70B9\u652F\u6491\u3002"+n.hint)}z("#live").hidden=!Ee.demo,io("#demo",Ee.demo?"Hand":"CirclePlay",Ee.demo?"\u63A5\u7BA1\u64CD\u4F5C":"\u89C2\u770B\u6F14\u793A"),$r()}function $r(){Le.forEach((n,e)=>{let t=z(e?"#right":"#left");t.classList.toggle("chosen",$e===e),t.querySelector(".select").setAttribute("aria-pressed",$e===e),t.dataset.tool!==n.name&&(t.dataset.tool=n.name,t.querySelector(".thumb").innerHTML=Tp(n.name,e),t.querySelector("strong").textContent=pg[n.name]);let i=n.closed||n.closure>.65,s=i?n.name==="grasp"?"\u5939\u6301\u4E2D":"\u64CD\u4F5C\u4E2D":n.name==="grasp"||n.name==="clip"||n.name==="scissors"?"\u5F20\u5F00":"\u5C31\u7EEA";!Mt&&!i&&e===$e&&!P.done&&ct(n.pos,P.target)<.265&&(s="\u5DF2\u5BF9\u51C6"),e===0&&P.traction&&(s=P.sewing&&P.stitchStage?"\u5939\u4F4F\u7EBF\u5C3E":"\u7275\u5F15\u4E2D"),P.sewing&&P.stitchStage&&e===0&&P.assisted&&!Ee.demo&&(s="\u8F85\u52A9\u5939\u7EBF"),e===1&&P.sewing&&P.held&&(s=["\u6301\u9488\u4E2D","\u7ED5\u7EBF\u4E2D","\u6536\u7D27\u4E2D"][P.stitchStage]),n.name==="stabilizer"&&(i||P.stable>.5)&&(s=P.stable>.5?"\u5C40\u90E8\u7A33\u5B9A":"\u652F\u6491\u4E2D"),Mt&&P.hand[e]&&(s={receive:"\u5171\u540C\u6301\u9488",control:"\u64CD\u4F5C\u4E2D",support:"\u7EC4\u7EC7\u7275\u5F15",tail:"\u5939\u4F4F\u7EBF\u5C3E",needle:"\u6301\u9488\u5F15\u7EBF",drain:"\u5438\u5F15\u4E2D"}[P.hand[e].kind]),Mt&&e===(P.support??0)&&P.assisted&&[3,4].includes(P.stage)&&!P.hand[e]&&(s="\u8F85\u52A9\u5939\u7EBF"),_n&&P.inSeam&&!P.hand[e]&&e===P.driver&&!P.drainMode&&(s="\u4E3B\u63A7 \xB7 "+(P.stage<3?"\u6301\u9488":"\u957F\u7EBF")),n.tracked&&(s+=" \xB7 "+Math.round(n.roll*180/Math.PI)+"\xB0"),n.depth&&(s+=" "+(n.depth>0?"+":"")+Math.round(n.depth*10));let r=Mt&&P.stage===4?Y(P.force/1.18):Mt&&P.hand[e]?.kind==="support"?Y(ct(P.hand[e].start,P.hand[e].p)/.87):P.sewing&&P.stitchStage===2?P.loads.force:e===0&&P.traction?Y(ct(P.shift,[0,0,0])/.4):n.closure,a=Math.round(r*100)+"%";t.style.getPropertyValue("--pressure")!==a&&t.style.setProperty("--pressure",a);let o=t.querySelector("small");o.textContent!==s&&(o.textContent=s)})}function jr(){z("#guide").setAttribute("aria-pressed",Ee.guide),z("#labels").setAttribute("aria-pressed",Ee.labels),document.body.classList.toggle("clean",Ee.hidden),z("#restore").hidden=!Ee.hidden}function Pd(n){xn(),cl=n,z("#resume").hidden=!n,z("#pause").title=n?"\u7EE7\u7EED (P)":"\u6682\u505C (P)",io("#pause",n?"Play":"Pause")}function ul(n=0,e=!1){xn(),Kr(),z("#summary").close(),qr=0,z("#toast").hidden=!0,P.reset(n),wn.reset(),hl(),P.challenge=vi.get("challenge")==="1",P.practiceLeak=!tt&&vi.get("incident")==="1",tt&&e&&!Mt&&(P.tracers=!0,z("#flow").setAttribute("aria-pressed","true")),Mt&&z("#flow").setAttribute("aria-pressed","false"),tt&&z("#compareValve").setAttribute("aria-pressed","false"),_n&&(P.assisted=!e&&Ee.mode==="mouse"),Ee.demo=e,P.playing=e,al=0,Ad=!0,Le.forEach((t,i)=>Object.assign(t,{pos:Zr[i].slice(),goal:Zr[i].slice(),follow:null,wrist:0,name:tt?i?P.topic.right:P.topic.left:i?"hook":"grasp",closure:0})),!tt&&n>0&&n<=3&&(Le[0].pos=Le[0].goal=[-1.15,.14,1.04]),e&&(P.started=!0),Pd(!1),gg(),fl(!0),jr()}function Dn(){Ee.demo&&(Ee.demo=!1,P.playing=!1,xn(),Mt?($e=P.driver??1,_n&&(P.assisted=Ee.mode==="mouse",fl(!0)),P.working&&bt($e,P.strandEnd.slice())):!P.done&&P.step.path.length>1&&P.fraction>0&&bt($e,P.target),ar(),Kn("\u5DF2\u63A5\u7BA1\uFF0C\u5F53\u524D\u8FDB\u5EA6\u5DF2\u4FDD\u7559",!1,1350))}function ab(n){let e=P.step;al+=n;let t=Y(al/(P.sewing?Up[P.stitchStage]:e.seconds)),i=l=>(l=Y(l),l*l*(3-2*l)),s=e.path.length>1?.27:.48,r=i(Y((t-s)/(.95-s)));(e.path.length>1||e.hold)&&(P.fraction=r*(e.tune?e.center:1));let a=Le[$e];a.closed=t>=s&&t<.96;let o=Fe(Cd,P.target,i(Y(t/s)));if(P.sewing&&t<s&&(o[2]+=.43*Math.sin(Math.PI*t/s)),bt($e,o),a.pos=o,P.sewing){let l=Math.sin(Math.PI*t),c=P.supportPoint;P.traction=t>=.2;let f=P.stitchStage?_r(P.stitchIndex,P.stitchStage===2?P.fraction:0):[c[0]-.23*l,c[1]+.078*l,c[2]+.144*l],u=Fe(Rd,f,i(t/.22));t<.22&&(u[2]+=.37*Math.sin(Math.PI*t/.22)),bt(0,u),Le[0].closed=P.traction,Le[0].roll=-.44*l,a.roll=.64*Math.sin(Math.PI*P.fraction)}e.kind==="lift"&&bt(1,Fe(Zr[1],[1.39,.18,1.55],P.fraction)),t>=1&&(a.closed=!1,P.sewing?Jr(P.nextStage()):Jr(P.advance(!0)))}function Jr(n){if(n.detached&&(Ln=null,Le[$e].closed=!1),n.advanced&&(Le.forEach(e=>{e.follow=null,e.closed=!1}),P.traction=!1),(n.transition||n.advanced&&tt==="septum")&&(Le.forEach(e=>{e.closed=!1,e.follow=null}),P.traction=!1,Ln=null,n.transition)){$e=1,al=0,Cd=Le[1].pos.slice(),Rd=Le[0].pos.slice(),!Ee.demo&&Gn.owns(0)&&bt(0,P.supportPoint),ar();return}n.advanced?(Ln=null,Le[$e].closure=1,Le[$e].closed=!1,gg()):n.message&&Kn(n.message,n.risk)}function eu(n,e=!1){if(fi())return;Ee.demo&&Dn();let t=Le[n];if(t.closed=!0,Mt){P.down(n,t.goal,t.name,t.roll,e?t.gestureDepth||0:t.depth),P.hand[n]||(t.closed=!1);return}if(n===0&&P.canSupport&&t.name===(P.supportTool||"grasp")){!P.gripSupport(t.goal)&&e&&Kn(tt?"\u5DE6\u624B\u5668\u68B0\u9760\u8FD1 L \u6807\u8BB0\u540E\u518D\u634F\u5408":"\u5DE6\u94B3\u9760\u8FD1\u80C6\u56CA\u9888\u540E\u518D\u634F\u5408\uFF0C\u53EF\u6301\u7EED\u7275\u5F15");return}if(Ln!==null||e&&n!==$e)return;Gn.owns(n)&&n===P.step.side&&($e=n);let i=P.press(t.goal,n,t.name,e);i.holding&&(Ln=n),Jr(i)}function tu(){let n=Ee.demo;if(Ee.demo=!1,P.playing=!1,Ee.hidden=!1,jr(),xn(),ar(),z("#finish").textContent=n?"\u6F14\u793A\u7ED3\u675F":"\u7EC3\u4E60\u590D\u76D8",!Mt&&tt&&!n&&P.start===0&&!P.demoSteps){try{localStorage.setItem("lab-v15-"+tt,"1")}catch{}let s=z("#cards .current em");s&&!s.textContent.includes("\u5DF2\u7EC3")&&(s.textContent+=" \xB7 \u5DF2\u7EC3")}let e=P.events.filter(s=>!s.error&&!s.demo&&!s.hint).length,t=Mt?[["\u7528\u65F6",no(P.elapsed)],["\u81EA\u9009\u9488\u811A",P.manual.length],["\u6F14\u793A\u9488\u811A",P.demoSteps],["\u635F\u4F24",P.risks]]:[["\u7528\u65F6",no(P.elapsed)],["\u624B\u52A8\u64CD\u4F5C",e],["\u6F14\u793A\u64CD\u4F5C",P.demoSteps],["\u5904\u7406\u5F02\u5E38",P.repairs.length]];z("#stats").innerHTML=t.map(([s,r])=>"<div><strong>"+r+"</strong><small>"+s+"</small></div>").join("");let i=P.repairs.length?"\u5DF2\u590D\u67E5 "+P.repairs.length+" \u5904\u5F02\u5E38":"\u672A\u89E6\u53D1\u5F02\u5E38";if(z("#report").textContent=i+" \xB7 \u504F\u5DEE "+P.errors+" \u6B21 \xB7 \u5B9A\u4F4D\u63D0\u793A "+P.hints+" \u6B21",Mt){let s=P.m.zoneSeal.map(o=>Math.round(o*100)+"%"),r=P.spec.both?"\u540E\u53F6\u8D34\u5408 "+s[0]+" \xB7 \u524D\u53F6\u8D34\u5408 "+s[1]:"\u8D34\u5408 "+s[0],a=P.report.count?" \xB7 \u5E73\u5747\u9488\u811A\u8D28\u91CF "+Math.round(P.report.quality*100)+"%":"";z("#report").textContent=r+a+" \xB7 \u6B8B\u4F59\u4FE1\u53F7 "+Math.round(P.residual*100)+"% \xB7 \u4EC5\u4E3A\u6A21\u578B\u53CD\u9988"}_n&&(z("#report").textContent=P.finalReport+" \xB7 \u4EC5\u4E3A\u6A21\u578B\u53CD\u9988",P.aborted&&(z("#finish").textContent="\u63D0\u524D\u7ED3\u675F \xB7 \u7EC3\u4E60\u590D\u76D8")),z("#log").innerHTML=P.events.map(s=>'<div class="'+(s.error?"error":"")+'"><time>'+no(s.time)+"</time>"+(s.demo?"\u6F14\u793A \xB7 ":"")+s.title+"</div>").join(""),qr=performance.now()+680}var Nt=new Jf(z("video"),z("#landmarks"),()=>$e,lb,(n,e)=>{let t=n==="off";z("#preview").hidden=t,z("#camera").setAttribute("aria-pressed",!t),io("#camera",t?"Video":"VideoOff",t?"\u5F00\u542F\u6444\u50CF\u5934":"\u5173\u95ED\u6444\u50CF\u5934"),z("#camStatus").textContent={starting:"\u7B49\u5F85\u6444\u50CF\u5934\u6388\u6743",loading:"\u6B63\u5728\u52A0\u8F7D\u6A21\u578B",ready:"\u7B49\u5F85\u53CC\u624B"}[n]||"",n==="ready"&&(Nt.gestures.locked=z("#dualLock").checked,Nt.gestures.gain=Number(z("#sensitivity").value),ob()),t&&(Ee.mode==="camera"&&Ld(ol),z("#device").hidden=!0,Le.forEach(i=>{i.tracked=!1,i.pinched=!1}),xn(),e&&Kn(e+"\uFF0C\u53EF\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807",!1,4500)),ar()});async function ob(){let n=Nt.generation;try{let e=(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="videoinput");if(n!==Nt.generation||e.length<2)return;let t=z("#device");t.replaceChildren(...e.map((i,s)=>new Option(i.label||"\u6444\u50CF\u5934 "+(s+1),i.deviceId))),t.value=Nt.stream.getVideoTracks()[0].getSettings().deviceId,t.hidden=!1}catch{}}z("#device").onchange=()=>{let n=z("#device").value;Nt.stop(),Nt.start(n)};function lb(n){let e=n.filter(Boolean).length;tt&&!Ee.demo&&(!P.held||e===2)&&(P.assisted=!Nt.gestures.locked&&e<2);let t=Nt.gestures,i=e===2?"\u53CC\u624B\u8FFD\u8E2A\u4E2D":e===1?t.locked?"\u5355\u4FA7\u5165\u955C":"\u5355\u624B\u8FFD\u8E2A\u4E2D":"\u7B49\u5F85\u53CC\u624B";z("#camStatus").textContent!==i&&(z("#camStatus").textContent=i);let s=n.map((o,l)=>o?.closed?l?"\u53F3":"\u5DE6":"").join(""),r=Mt&&e?P.stage>=3?"\u5DE6\u624B\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u624B\u7ED5\u7EBF\u548C\u5BF9\u62C9":"\u5DE6\u624B\u53EF\u4EFB\u610F\u5939\u6301\u8FB9\u7F18\uFF0C\u53F3\u624B\u634F\u5408\u5E26\u52A8\u5F27\u9488":P.sewing&&P.stitchStage&&e===2?"\u5DE6\u94B3\u5939\u7262\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u6CBF\u865A\u7EBF\u79FB\u52A8":e===0?"\u624B\u638C\u671D\u5411\u955C\u5934\uFF0C\u5F20\u5F00\u62C7\u6307\u548C\u98DF\u6307":P.traction?tt==="coronary"?"\u5DE6\u624B\u8C03\u8282\u7A33\u5B9A\u5668\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u94B3\u4FDD\u6301\u7275\u5F15\uFF0C\u53F3\u624B\u53EF\u72EC\u7ACB\u64CD\u4F5C":e===2&&P.canSupport?tt==="coronary"?"\u5DE6\u624B\u634F\u5408\u8C03\u6574\u4F4D\u7F6E\uFF0C\u53F3\u624B\u8FFD\u8E2A":"\u5DE6\u624B\u634F\u5408\u7275\u5F15\uFF0C\u53F3\u624B\u6267\u884C\u5F53\u524D\u64CD\u4F5C":s?s+"\u4FA7\u5DF2\u634F\u5408 \xB7 \u5F20\u5F00\u624B\u6307\u677E\u5F00":"\u8F6C\u8155\u65CB\u8F6C\u5668\u68B0 \xB7 \u6309 K \u6821\u51C6";if(z("#camTip").textContent!==r&&(z("#camTip").textContent=r),fi()||Ee.demo||nn){Le.forEach((o,l)=>{o.pinched=!!n[l]?.closed});return}let a=P.step;n.forEach((o,l)=>{if(!o)return;let c=Le[l];(o.returning||!c.tracked)&&(os(l,!1),c.pinched=o.closed),c.tracked=!0,c.seen=performance.now(),c.squeeze=o.squeeze,c.twist=o.roll;let f=l===0&&P.canSupport&&c.name===(P.supportTool||"grasp"),u=f?P.supportPoint:P.target;c.gestureDepth=o.depth;let d=(Mt||f||l===$e?u[2]:1.36)+o.depth,h=wn.pointFromVideo(o.u,o.v,d),p=ct(h,u);if(f&&!P.traction&&(p<.32||tt==="coronary"))h=u;else if(!Mt&&!f&&l===$e&&P.step.kind!=="identify"&&!P.held&&p<.34){let x=Y((.34-p)/.15);h=Fe(h,u,x)}bt(l,h,!0),c.pinched!==o.closed&&(c.pinched=o.closed,o.closed&&(Mt||a===P.step)&&eu(l,!0),o.closed||os(l))})}function Kr(){Mn(".panel").forEach(n=>n.hidden=!0),z("#scope").classList.remove("on")}function Id(n){let e=!mg(n);return Kr(),z(n).hidden=!e,n==="#lens"&&z("#scope").classList.toggle("on",e),xn(),e}function xg(n,e,t,i){let s=document.createElement("button");if(s.className="option"+(e?" active":""),i){let r=document.createElement("span");r.textContent=i,s.append(r)}return s.append(n),e&&s.append(Hi("Check")),s.onclick=()=>{Kr(),t()},s}function cb(n){if(_n){Kn("\u5668\u68B0\u968F\u672F\u91CE\u5207\u6362\uFF0C\u7F1D\u5408\u9636\u6BB5\u6309 V \u5207\u6362\u5438\u5F15\u5668");return}let e=z("#picker");if(mg("#picker")&&e.dataset.side===String(n)){Kr();return}Kr(),Id("#picker"),e.dataset.side=n,e.style.left=n?"auto":"var(--gap)",e.style.right=n?"var(--gap)":"auto",e.innerHTML="<h4>"+(n?"\u53F3":"\u5DE6")+"\u624B\u5668\u68B0</h4>";for(let[t,i]of Object.entries(pg))Mt&&(n===0?t==="needle":t!=="needle")||e.append(xg(i,t===Le[n].name,()=>{Dn(),Qf(n),Le[n].name=t,$r()},P.step.tool===t&&P.step.side===n?"\u63A8\u8350":"\u2014"))}function hl(){for(let n of Mn("#lens input")){let e=n.dataset.prop,t=wn.options[e];n.value=t,n.previousElementSibling.textContent=e==="roll"?Math.round(t*180/Math.PI)+"\xB0":e==="zoom"?t.toFixed(2)+"\xD7":Math.round(t*100)+"%"}z("#zoomReadout").textContent=wn.options.zoom.toFixed(1)+"\xD7"}z("#phase").onclick=()=>{if(Mt){z("#scenes").click();return}if(!Id("#phases"))return;let n=z("#phases");n.innerHTML="<h4>\u4ECE\u6240\u9009\u9636\u6BB5\u91CD\u65B0\u7EC3\u4E60</h4>",rl.forEach((e,t)=>n.append(xg(e,t===P.step.phase,()=>ul(t),fa(t+1))))};var ol=Ee.mode;function Ld(n){Ee.mode=ol=n,z("#mode").value=n,tt&&(P.assisted=n==="mouse")}function Dd(n){Ee.demo&&Dn(),xn(),Nt.on&&n!=="camera"&&Nt.stop(),Le.forEach(e=>{e.follow=null,e.wrist=0,e.closed=!1}),$e=P.step.side,n==="camera"?(Ee.mode="camera",z("#mode").value="camera",Nt.on||Nt.start()):(Ld(n),P.canSupport&&Gn.owns(0)&&bt(0,P.supportPoint)),ar(),_i.focus({preventScroll:!0})}Ld(Ee.mode);z("#mode").onchange=n=>Dd(n.target.value);z("#camera").onclick=()=>Dd(Nt.on?ol:"camera");z("#calibrate").onclick=()=>Kn(Nt.calibrate()?"\u5DF2\u6821\u51C6\uFF0C\u79FB\u52A8\u624B\u638C\u63A7\u5236\u5668\u68B0":"\u8BF7\u5148\u5C06\u624B\u638C\u653E\u5165\u955C\u5934");z("#dualLock").onchange=n=>{Nt.gestures&&(Nt.gestures.locked=n.target.checked),n.target.blur()};z("#sensitivity").oninput=n=>{let e=Number(n.target.value);Nt.gestures&&(Nt.gestures.gain=e),z("#gain").textContent=e.toFixed(1)+"\xD7"};z("#sensitivity").onchange=n=>n.target.blur();z("#guide").onclick=()=>{Ee.guide=!Ee.guide,jr()};z("#labels").onclick=()=>{Ee.labels=!Ee.labels,jr()};z("#scope").onclick=()=>{hl(),Id("#lens")};z("#hide").onclick=z("#restore").onclick=()=>{Ee.hidden=!Ee.hidden,jr()};z("#reset").onclick=z("#restart").onclick=()=>ul();z("#replay").onclick=()=>ul(0,!0);z("#pause").onclick=z("#resume").onclick=()=>{P.done?z("#summary").showModal():Pd(!cl)};z("#demo").onclick=()=>Ee.demo?Dn():ul(vi.has("phase")?P.start:0,!0);z("#take").onclick=Dn;z("#help").onclick=()=>{xn(),z("#manual").showModal()};z("#recenter").onclick=()=>{wn.reset(),hl()};z("#fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Kn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")}};document.onfullscreenchange=()=>io("#fullscreen",document.fullscreenElement?"Minimize":"Maximize");Mn(".dismiss").forEach(n=>n.onclick=()=>n.closest("dialog").close());Mn(".select").forEach((n,e)=>n.onclick=()=>{Dn(),Qf(e)});Mn(".swap").forEach((n,e)=>n.onclick=()=>cb(e));Mn("#lens input").forEach(n=>n.oninput=()=>{wn.options[n.dataset.prop]=Number(n.value),hl()});document.addEventListener("pointerdown",n=>{n.target.closest(".panel,#phase,.swap,#scope,#scenes")||(z(".panel:not([hidden])")&&n.target===_i&&(n.stopPropagation(),n.preventDefault()),Kr())},!0);function ll(n,e){let t=wn.rect(),i=Le[e],s=wn.world(n.clientX-t.left,n.clientY-t.top,(Mt||P.step.side===e?P.target[2]:1.1)+i.depth);bt(e,s,!0),Mt&&P.hand[e]&&P.motion(e,s,i.roll,i.depth)}_i.oncontextmenu=n=>n.preventDefault();_i.onpointerdown=n=>{if(P.done){qr=0,z("#summary").showModal();return}if(fi())return;let e=n.button===2||n.altKey;if(_i.setPointerCapture(n.pointerId),!e&&Ee.demo){Dn();return}!e&&Gn.owns($e)||(nn={id:n.pointerId,x:n.clientX,y:n.clientY,i:$e,orbit:e},e||(ll(n,$e),eu($e)))};_i.onpointermove=n=>{if(!fi())if(nn?.orbit){let e=wn.options;e.yaw=Y(e.yaw+(nn.x-n.clientX)*.003,-.63,.63),e.pitch=Y(e.pitch+(n.clientY-nn.y)*.003,-.54,.54),nn.x=n.clientX,nn.y=n.clientY}else!Ee.demo&&!Gn.owns($e)&&(!Le[$e].tracked||nn)&&ll(n,nn?.i??$e)};function fb(n){!nn||n.pointerId!==nn.id||(nn.orbit||(Mt&&n.type==="pointerup"&&ll(n,nn.i),n.type==="pointerup"&&Ln===nn.i&&(ll(n,nn.i),Jr(P.move(Le[nn.i].goal,0))),os(nn.i,n.type==="pointerup")),nn=null)}_i.onpointerup=_i.onpointercancel=_i.onlostpointercapture=fb;_i.addEventListener("wheel",n=>{if(n.preventDefault(),fi())return;let e=Le[$e];n.shiftKey?(e.depth=Y(e.depth-(n.deltaY||n.deltaX)*.002,-.65,1.25),ll(n,$e)):(wn.options.zoom=Y(wn.options.zoom*Math.exp(-n.deltaY*.0016),.82,1.65),hl())},{passive:!1});var ub={KeyG:"#guide",KeyA:"#labels",KeyB:"#labels",KeyP:"#pause",KeyH:"#hide",KeyR:"#reset",KeyC:"#scope",Slash:"#help"};document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||z("dialog[open]")||["INPUT","SELECT"].includes(n.target.tagName))return;if(n.code==="Space"&&n.preventDefault(),n.repeat){n.code==="Enter"&&Ee.mode==="keyboard"&&n.preventDefault();return}if(n.code==="Escape"){Kr(),Ee.hidden=!1,jr();return}if(_n&&!fi()&&n.code==="KeyN"){n.preventDefault(),z("#continueLine").click();return}if(Mt&&!fi()&&["KeyT","KeyV","Backspace"].includes(n.code)){n.preventDefault();let t=z(n.code==="KeyT"?"#inspect":n.code==="KeyV"?"#suck":"#remove");t.hidden||t.click();return}if(n.code==="KeyM"){Dd(wd[(wd.indexOf(Ee.mode)+1)%3]);return}if(!fi()&&(n.code.startsWith("Shift")&&Gn.modifier(n.code,!0),Gn.key(n.code,!0))){n.preventDefault();return}let e=ub[n.code];if(e){z(e).click();return}fi()||(n.code==="Space"&&eu($e),(n.code==="Digit1"||n.code==="Digit2")&&(Dn(),Qf(n.code==="Digit1"?0:1)),n.code==="KeyF"&&rb(),n.code==="KeyK"&&Nt.on&&z("#calibrate").click())});document.addEventListener("keyup",n=>{n.code.startsWith("Shift")&&Gn.modifier(n.code,!1),!Gn.key(n.code,!1)&&n.code==="Space"&&os(Ln??$e)});window.addEventListener("blur",()=>{xn()});window.addEventListener("pagehide",()=>{Nt.on&&Nt.stop()});document.addEventListener("visibilitychange",()=>{Td=performance.now(),document.hidden&&(xn(),Nt.on&&Nt.stop("\u9875\u9762\u5207\u5230\u540E\u53F0\uFF0C\u6444\u50CF\u5934\u5DF2\u5173\u95ED"),P.started&&!P.done&&!cl&&Pd(!0))});function _g(n){let e=Y((n-Td)*.001,0,.1);if(Td=n,qr&&n>=qr&&(qr=0,P.done&&!z("#summary").open&&z("#summary").showModal()),!fi()){Sd+=e,Yd(P,e),tt&&P.stepTime(e),P.started&&(P.elapsed+=e);for(let[i,s]of Le.entries())s.tracked&&n-s.seen>255&&(s.tracked=!1,s.pinched=!1,s.twist=0,s.squeeze=0,nn||os(i,!1),i===0&&P.canSupport&&bt(0,P.supportPoint));if(Ee.demo||Gn.tick(e,Ln),!Mt&&tt&&!Ee.demo&&Le[$e].follow===P.index&&bt($e,P.target),Mt){if(Ee.demo&&_n?(P.assisted=!1,xp(P,e,Le),P.interrupted&&(P.interrupted=!1,Dn())):Ee.demo?Cp(P,e,Le):Le.forEach((i,s)=>P.motion(s,i.goal,i.roll,i.tracked?i.gestureDepth:i.depth)),P.simulate(e),_n){fl();for(let[i,s]of Le.entries())s.closed=!!P.hand[i];if(P.assisted&&!Ee.demo&&!P.drainMode&&!P.hand[P.support]&&P.inSeam){let i=Le[P.support];P.stage===1&&P.working.b&&(i.goal=P.catchPoint,i.closed=!0),P.stage>=3&&P.stage<=4&&(i.goal=P.leftTail,i.closed=!0)}}else P.stage>=3&&P.stage<=4&&P.assisted&&!P.hand[0]&&!Ee.demo&&Le[0].name==="grasp"?(Le[0].goal=P.leftTail,Le[0].closed=!0):!Ee.demo&&!P.hand[0]&&(Le[0].closed=!1);!_n&&!Ee.demo&&!P.hand[1]&&(Le[1].closed=!1),P.done&&tu()}else Ee.demo?ab(e):Ln!==null&&Jr(P.move(Le[Ln].goal,e))}if(Le.forEach((i,s)=>{let r=s===0&&i.name===(P.supportTool||"grasp")&&P.canSupport&&!i.tracked&&$e!==0&&(!Gn.owns(0)||Ee.demo)&&!(Ee.demo&&P.sewing);r&&!P.traction&&!fi()&&!(Ee.demo&&P.sewing)&&bt(0,P.sewing&&P.stitchStage===2&&P.assisted?_r(P.stitchIndex,P.fraction):P.supportPoint),i.pos=Fe(i.pos,i.goal,1-Math.exp(-e*(i.tracked?29:42))),i.roll+=((i.tracked?i.twist:i.wrist||0)-i.roll)*(1-Math.exp(-23*e));let a=i.tracked&&!Ee.demo?i.squeeze:0;i.closure+=((i.closed||r?1:a)-i.closure)*(1-Math.exp(-30*e))}),!Mt&&!fi()&&P.tension(Le[0].pos,e,Le[1]),wn.frame(P,cl?0:e,Sd,Le,Ad,Ee.demo),Ad=!1,ib(P,Le,$e,Ee,Sd),Mt){let i=_p(P,Ee,Le);i&&!Ee.demo&&Kn(i,!0,1900)}else tt&&vg(),hb();let t=no(P.elapsed);z("#timer time").textContent!==t&&(z("#timer time").textContent=t),$r(),requestAnimationFrame(_g)}var Ed=[...Object.entries(sa).map(([n,e])=>[n,e.name,e.desc,e.group,e.type,Wu(n).length]),["biliary","\u8179\u8154\u955C\u80C6\u56CA\u5207\u9664\u672F","\u7275\u62C9\u3001\u5206\u79BB\u4E0E\u5939\u95ED\u3002\u9510\u5668\u89E6\u53CA\u56CA\u58C1\u65F6\u4F1A\u5916\u6EA2\u80C6\u6C41\u3002","\u8179\u8154\u955C","\u809D\u80C6",19]];for(let n of["\u5168\u90E8","\u5FC3\u810F\u5916\u79D1","\u7ECF\u5BFC\u7BA1\u4ECB\u5165","\u8179\u8154\u955C"]){let e=document.createElement("button");e.textContent=n,e.setAttribute("aria-pressed",n==="\u5168\u90E8"),e.onclick=()=>{Mn("#filters button").forEach(t=>t.setAttribute("aria-pressed",t===e)),Mn("#cards a").forEach(t=>t.parentElement.hidden=n!=="\u5168\u90E8"&&!n.endsWith(t.dataset.group))},z("#filters").append(e)}var Yr=(n,e=!0)=>new URL(($f.pathname==="/"?"try/play":"")+"?scene="+n+(e&&["coronary","mitral"].includes(n)?"&guided=1":"")+(ol==="mouse"?"":"&mode="+ol),$f).href;for(let[n,e,t,i,s,r]of Ed){let a=document.createElement("a");a.href=Yr(n),a.addEventListener("click",()=>{a.href=Yr(n)});let o=!Mt&&(tt||"biliary")===n;a.dataset.group=i;let l="";try{localStorage.getItem("lab-v15-"+n)==="1"&&(l=" \xB7 \u5DF2\u7EC3")}catch{}a.innerHTML='<img alt="" src="'+$f.pathname+"scenes/"+n+'.jpg?v=15"><em>'+i+" / "+s+" \xB7 "+r+" \u9879"+l+"</em><strong>"+e+(o?" \xB7 \u5F53\u524D":"")+"</strong><span>"+t+"</span>",o&&(a.classList.add("current"),a.onclick=u=>{u.preventDefault(),z("#library").close()});let c=document.createElement("article");c.append(a);let f=document.createElement("button");f.append(Hi("CirclePlay"),"\u6F14\u793A"),f.setAttribute("aria-label","\u89C2\u770B"+e+"\u6F14\u793A"),f.onclick=()=>location.assign(Yr(n)+"&demo=1"+(n==="biliary"?"&incident=1":"")),c.append(f),z("#cards").append(c)}yp(P,$f,n=>Yr(n,!1),Xa);z("#scenes").onclick=()=>{xn(),z("#library").showModal()};if(tt){let n=P.topic.name;tt==="pvi"&&(z("#flow").title="\u663E\u793A\u6A21\u62DF\u6FC0\u52A8\u6CE2\u524D"),z("#scenes span").textContent=n,document.title="Laparo Lab \xB7 "+n,z("#field").setAttribute("aria-label","\u5FC3\u810F\u4E09\u7EF4\u6A21\u578B \xB7 "+n),z("#monitor").hidden=!1,z("#slow").onclick=()=>{P.speed=P.speed===1?.25:1,z("#slow").setAttribute("aria-pressed",P.speed!==1),z("#slow").textContent=P.speed===1?"\u6162\u653E \xD7 0.25":"\u6062\u590D\u539F\u901F \xD7 1"},z("#compareValve").onclick=()=>{P.compare=!P.compare,z("#compareValve").setAttribute("aria-pressed",P.compare),vg()},z("#flow").onclick=()=>{P.tracers=!P.tracers,z("#flow").setAttribute("aria-pressed",String(P.tracers)),P.tracers&&Kn(tt==="pvi"?"\u6FC0\u52A8\u4F20\u64AD\u793A\u610F\uFF0C\u4EC5\u8868\u793A\u73AF\u7EBF\u5185\u5916\u7684\u76F8\u5BF9\u53D8\u5316\u3002":"\u793A\u610F\u6D41\u5411\u4E0E\u76F8\u5BF9\u901F\u5EA6\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6D41\u91CF",!1,2400)},z("#rate").oninput=t=>{P.bpm=Number(t.target.value)},z("#rate").onchange=t=>t.target.blur(),z("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u9760\u8FD1 L \u6807\u8BB0\u540E\u634F\u5408\u53EF\u8C03\u8282\u652F\u6491\uFF0C\u53F3\u624B\u72EC\u7ACB\u64CD\u4F5C\u3002\u53EA\u6709\u4E00\u53EA\u624B\u65F6\u53EF\u4F7F\u7528\u81EA\u52A8\u652F\u6491\u3002\u6A21\u62DF\u5FC3\u7387\u53EF\u5728\u5DE6\u4FA7\u8C03\u8282\u3002",z("#next").hidden=!1;let e=Ed[(Ed.findIndex(t=>t[0]===tt)+1)%Object.keys(sa).length];z("#next").textContent="\u4E0B\u4E00\u573A\u666F \xB7 "+e[1],z("#next").onclick=()=>location.assign(Yr(e[0]))}if(Mt){document.body.classList.add("practice"),z("#freeHelp").hidden=z("#workshop").hidden=!1,z("#compareValve").hidden=z("#challenge").hidden=z("#segments").hidden=!0,z("#phase").title="\u6253\u5F00\u75C5\u4F8B\u5E93",z("#guide").title="\u663E\u793A\u53EF\u64CD\u4F5C\u7EC4\u7EC7\u8FB9\u7F18 (G)",z("#guide span").textContent="\u8FB9\u7EBF";let n=z("#manual p:nth-of-type(1)");n.textContent=n.textContent.replace("F \u5BF9\u51C6\u5F53\u524D\u76EE\u6807","F \u627E\u56DE\u4E0A\u6B21\u653E\u5F00\u7684\u7EBF\u7AEF"),z("#manual .keys span:nth-of-type(6)").textContent="\u91CD\u65B0\u627E\u5230\u7EBF\u7AEF",z("#manual p:last-of-type").textContent="\u70B9\u51FB\u5DE6\u4E0A\u89D2\u53EF\u8FDB\u5165\u75C5\u4F8B\u5E93\u3002\u6F14\u793A\u4E2D\u70B9\u51FB\u300C\u63A5\u7BA1\u64CD\u4F5C\u300D\u4F1A\u4FDD\u7559\u8FDB\u5EA6\u3002\u7EC3\u4E60\u540E\u70B9\u300C\u7EC3\u4E60\u590D\u76D8\u300D\u67E5\u770B\u9488\u811A\u3001\u635F\u4F24\u548C\u6B8B\u4F59\u4FE1\u53F7\u3002",z("#manual p:nth-of-type(2)").textContent="\u81EA\u7531\u7F1D\u5408\u5141\u8BB8\u81EA\u9009\u843D\u70B9\u4E0E\u7ED5\u7EBF\u65B9\u5411\uFF0C\u7EBF\u7AEF\u7531\u4F60\u4E0A\u4E00\u6BB5\u52A8\u4F5C\u7684\u4F4D\u7F6E\u51B3\u5B9A\u3002",z("#manual p:nth-of-type(5)").textContent="\u5DE6\u624B\u6309\u4F4F\u7EC4\u7EC7\u8FB9\u7F18\u53EF\u7275\u5F15\u6216\u538B\u8FEB\u3002\u53F3\u624B\u634F\u5408\u5E26\u52A8\u6301\u9488\u94B3\u3002\u4E24\u624B\u5206\u522B\u6293\u4F4F\u7EBF\u5C3E\u540E\u5BF9\u62C9\u3002",z("#remove").onclick=()=>{Dn();let t=P.undo();xn(),t&&Kn(t)},z("#inspect").onclick=()=>{Dn(),xn();let t=P.examine(P.stage!==5);t&&Kn(t),P.stage===5&&Le.forEach((i,s)=>bt(s,Zr[s]))},z("#suck").onclick=()=>{Dn(),xn();let t=Le[0].name!=="suction";Le[0].name=t?"suction":"grasp",$e=t?0:1,t&&bt(0,P.poolPoint),$r()},z("#review").onclick=()=>{Dn(),xn(),_n&&(P.aborted=!0),P.final=!0,tu(),qr=0,z("#summary").showModal()};let e=gr[(gr.indexOf(Xa)+1)%gr.length];z("#next").textContent="\u4E0B\u4E00\u75C5\u4F8B \xB7 "+e.name,z("#next").onclick=()=>location.assign(Yr(e.id,!1)+"&case="+e.key)}_n&&(Ep(()=>{Dn(),xn()},()=>{fl(!0),$r(),_i.focus({preventScroll:!0})},P),z("#next").textContent="\u4E0B\u4E00\u672F\u5F0F \xB7 "+(P.cor?"\u4E8C\u5C16\u74E3\u6210\u5F62":"\u51A0\u8109\u642D\u6865"),z("#next").onclick=()=>location.assign(Yr(P.cor?"mitral":"coronary",!1)));var Wa=z("#challenge");Wa.onclick=()=>{fi()||P.incident||(tt?(xn(),P.challenge=!P.challenge,ar(),Kn(P.challenge?"\u8FDB\u9636\u6A21\u5F0F \xB7 \u590D\u67E5\u65F6\u81EA\u884C\u5B9A\u4F4D\u5F02\u5E38\uFF0C\u53CC\u624B\u6A21\u5F0F\u9700\u4FDD\u6301\u5DE6\u4FA7\u652F\u6491\u3002":"\u5DF2\u6062\u590D\u6309\u64CD\u4F5C\u8D28\u91CF\u5224\u5B9A\u3002",!1,3200)):(xn(),Jr(di(P))))};function hb(){let n=P.incident,e=P.step,t=e.tune;if(Wa.hidden=!!n||P.done||(tt?Ee.demo||!P.steps.slice(P.index).some(s=>s.finding):e.phase>3||P.depleted>.85),tt){let s=P.challenge?"\u8FDB\u9636\u5DF2\u5F00":"\u8FDB\u9636\u7EC3\u4E60";Wa.getAttribute("aria-pressed")!==String(P.challenge)&&Wa.setAttribute("aria-pressed",P.challenge),Wa.textContent!==s&&(Wa.textContent=s)}if(z("#reaction").hidden=!n&&!t||P.done,!n&&!t||P.done)return;z("#reaction").classList.toggle("alert",!!n),z("#statusLine").textContent=n?n.name+" \xB7 "+(n.stage+1)+" / "+n.tasks.length:t+" \xB7 \u7EFF\u8272\u533A\u95F4\u677E\u5F00";let i=z("#band");i.classList.toggle("target",!!t),t&&i.style.setProperty("--mid",100*e.center+"%"),i.style.setProperty("--value",100*(t?P.fraction:n.level)+"%"),z("#amount").textContent=t?(Ee.demo?"\u8C03\u8282\u793A\u610F":P.fraction<e.center-.105?"\u6309\u4F4F\u589E\u52A0":P.fraction<=e.center+.105?"\u73B0\u5728\u677E\u5F00":"\u8FC7\u91CF")+" \xB7 "+Math.round(P.fraction*100)+"%":n.label+" \xB7 "+(n.level<.005?"\u5DF2\u6D88\u9000":Math.round(100*n.level)+"%")}function vg(){let n=(t,i)=>{z(t).textContent!==i&&(z(t).textContent=i)},e=P.stopped?"\u6682\u505C":tt==="coronary"?P.graft>.8?"\u6865\u8840\u7BA1\u704C\u6CE8":"\u8FDC\u7AEF\u704C\u6CE8\u51CF\u5F31":tt==="mitral"?P.flow<-.01?"\u53CD\u6D41":P.opening<.1?"\u5BF9\u5408":"\u6D41\u5165\u5FC3\u5BA4":tt==="pci"?P.lumen>.8?"\u7BA1\u8154\u6269\u5F20":"\u8840\u6D41\u53D7\u9650":tt==="pvi"?"\u6FC0\u52A8\u6CE2":tt==="aortic"?P.beat>.33?"\u5C04\u8840":"\u74E3\u53E3\u95ED\u5408":P.progress("unroll")>.99?P.residual("gap")?"\u6B8B\u4F59\u5206\u6D41":"\u5DF2\u8986\u76D6":"\u5DE6\u5411\u53F3\u5206\u6D41";if(n("#flow",P.tracers?"\u793A\u610F \xB7 "+e:tt==="pvi"?"\u663E\u793A\u6FC0\u52A8\u6CE2":"\u663E\u793A\u8840\u6D41\u793A\u610F"),z("#sewing").hidden=!P.sewing,P.sewing){let t=P.stitchStage,i=P.fraction,s=t?t+1:i<.5?0:1,r=["\u8FDB\u9488","\u62C9\u7EBF","\u7ED5\u7EBF","\u6536\u7ED3"][s],a=P.loads.force;n("#stitchNote",r+" \xB7 "+Math.round((t?i:s?2*i-1:2*i)*100)+"%"),n("#stitchCount","\u7B2C "+(P.stitchIndex+1)+" / 4 \u9488"),Mn("#passes span").forEach((d,h)=>{d.classList.toggle("on",s===h),d.classList.toggle("ok",s>h)}),z("#strain").value=a,n("#load",a<.13?"\u677E\u5F1B":a<.55?"\u53D7\u529B":"\u7EF7\u7D27");let o=!P.assisted&&!Ee.demo,l=Ee.mode==="keyboard"?"\u6309\u4F4F Enter":Nt.on?"\u53F3\u624B\u634F\u5408":"\u6309\u4F4F\u5DE6\u952E",c=Nt.on?"\u5DE6\u624B\u634F\u5408 L \u7EBF\u5C3E":"\u7A7A\u683C\u5939\u4F4F L \u7EBF\u5C3E",f=o&&t?c+"\uFF0C":"",u=s<2?(o&&P.paired?"\u5DE6\u624B\u5939\u6301 L\uFF0C":"")+l+"\uFF0C\u6CBF\u865A\u7EBF\u7A7F\u8FC7\u8865\u7247\uFF0C\u5411\u5916\u62BD\u7EBF\u3002":s===2?f+l+"\uFF0C\u4ECE\u53F3\u4FA7\u6CBF\u7BAD\u5934\u9006\u65F6\u9488\u7ED5\u4E00\u5708\u3002":f+l+"\uFF0C"+(o?"\u53CC\u624B\u540C\u65F6\u5411\u4E24\u8FB9\u62C9\u5F00\u3002":"\u5411\u53F3\u62C9\u7D27\uFF0C\u5DE6\u94B3\u81EA\u52A8\u5BF9\u62C9\u3002");if(Ee.mode==="keyboard"&&!Ee.demo){let d=P.path,h=wn.screen(P.target),p=wn.screen(d[Math.min(d.length-1,Math.floor(P.fraction*(d.length-1))+1)]),x=p[0]-h[0],g=p[1]-h[1],m=Math.abs(x)>Math.abs(g)?x>0?"\u2192":"\u2190":g>0?"\u2193":"\u2191",v=t===2?"A + \u2192 \u5BF9\u62C9":"\u65B9\u5411\u952E "+m;n("#inputHint","F \u5BF9\u51C6  \xB7  "+(Ee.guide?v:"\u81EA\u7531\u79FB\u52A8")+"  \xB7  Shift \u5FAE\u8C03")}n("#hint",Ee.demo?["\u5F27\u9488\u968F\u6301\u9488\u94B3\u8F6C\u52A8\uFF0C\u538B\u5165\u8865\u7247\u8FB9\u7F18\u3002","\u9488\u5C16\u9732\u51FA\uFF0C\u7EBF\u5C3E\u968F\u53F3\u94B3\u5411\u5916\u6ED1\u52A8\u3002","\u5DE6\u94B3\u5939\u4F4F\u77ED\u7EBF\u5C3E\uFF0C\u53F3\u94B3\u5E26\u7EBF\u6210\u73AF\u3002","\u53CC\u7AEF\u5206\u79BB\uFF0C\u7EBF\u5708\u4E0B\u79FB\uFF0C\u8FB9\u7F18\u9010\u6E10\u805A\u62E2\u3002"][s]:u),n("#taskMeta span",Ee.demo?"\u6F14\u793A\u4E2D":P.needsLeft?"\u7B49\u5F85\u5DE6\u94B3\u5939\u7EBF":P.held?"\u64CD\u4F5C\u4E2D":t&&i===0?"\u677E\u5F00\u540E\u91CD\u65B0\u5939\u6301":"\u5F53\u524D\u4EFB\u52A1")}n("#bpm",P.stopped?"\u6682\u505C":P.bpm+" bpm"),n("#cycle",P.stopped?"\u9759\u6001\u64CD\u4F5C":P.cycle<.39?"\u6536\u7F29\u671F":"\u8212\u5F20\u671F"),n("#phys",tt==="pvi"?"\u9694\u79BB "+[-1,1].filter(t=>P.isolation(t)>.99).length+" / 2":tt==="pci"?P.progress("deploy")?"\u652F\u67B6\u5C55\u5F00":"\u5C40\u90E8\u72ED\u7A84":tt==="aortic"?P.progress("seat")?"\u751F\u7269\u74E3":"\u539F\u751F\u74E3":tt==="coronary"?P.stable>.4?"\u5C40\u90E8\u7A33\u5B9A":"\u81EA\u4E3B\u640F\u52A8":tt==="mitral"?P.correction>.9?"\u5BF9\u5408\u590D\u770B":P.stopped?"\u540E\u53F6\u7275\u5F15":"\u74E3\u53F6\u5F00\u5408":"\u5DF2\u56FA\u5B9A "+[0,1,2,3].filter(t=>P.progress("stitch"+t)>=.99).length+" / 4"),z("#compareValve").hidden=tt!=="mitral"||P.step.kind!=="review"||P.done,z("#compareValve").hidden||n("#compareValve",P.compare?"\u8FD4\u56DE\u8FDE\u63A5\u540E":"\u67E5\u770B\u8FDE\u63A5\u524D"),z("#wave").value=P.stopped?0:P.beat,z("#rate").disabled=z("#slow").disabled=P.stopped}var Kf=Number(vi.get("phase"))-1;ul(Number.isInteger(Kf)&&Kf>=0&&Kf<rl.length?Kf:0,vi.get("demo")==="1");vi.get("library")==="1"&&z("#library").showModal();tt&&vi.get("flow")==="1"&&(P.tracers=!0,z("#flow").setAttribute("aria-pressed","true"));requestAnimationFrame(_g);})();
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
