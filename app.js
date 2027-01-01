/* fflate 0.8.2
MIT License

Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(f):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,t=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads").Worker}catch(e){}exports.default=e?function(r,n,o,a,s){var u=!1,i=new e(r+t,{eval:!0}).on("error",(function(e){return s(e,null)})).on("message",(function(e){return s(null,e)})).on("exit",(function(e){e&&!u&&s(Error("exited with code "+e),null)}));return i.postMessage(o,a),i.terminate=function(){return u=!0,e.prototype.terminate.call(i)},i}:function(e,t,r,n,o){setImmediate((function(){return o(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)}));var a=function(){};return{terminate:a,postMessage:a}};return _f}:function(_f){"use strict";var e={};_f.default=function(r,t,s,a,n){var o=new Worker(e[t]||(e[t]=URL.createObjectURL(new Blob([r+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return o.onmessage=function(e){var r=e.data,t=r.$e$;if(t){var s=Error(t[0]);s.code=t[1],s.stack=t[2],n(s,null)}else n(null,r)},o.postMessage(s,a),o};return _f})({}),n=Uint8Array,r=Uint16Array,e=Int32Array,i=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,n){for(var i=new r(31),o=0;o<31;++o)i[o]=n+=1<<t[o-1];var s=new e(i[30]);for(o=1;o<30;++o)for(var a=i[o];a<i[o+1];++a)s[a]=a-i[o]<<5|o;return{b:i,r:s}},u=a(i,2),h=u.b,f=u.r;h[28]=258,f[258]=28;for(var l=a(o,0),c=l.b,p=l.r,v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>2|(13107&g)<<2))>>4|(3855&g)<<4))>>8|(255&g)<<8)>>1}var y=function(t,n,e){for(var i=t.length,o=0,s=new r(n);o<i;++o)t[o]&&++s[t[o]-1];var a,u=new r(n);for(o=1;o<n;++o)u[o]=u[o-1]+s[o-1]<<1;if(e){a=new r(1<<n);var h=15-n;for(o=0;o<i;++o)if(t[o])for(var f=o<<4|t[o],l=n-t[o],c=u[t[o]-1]++<<l,p=c|(1<<l)-1;c<=p;++c)a[v[c]>>h]=f}else for(a=new r(i),o=0;o<i;++o)t[o]&&(a[o]=v[u[t[o]-1]++]>>15-t[o]);return a},m=new n(288);for(d=0;d<144;++d)m[d]=8;for(d=144;d<256;++d)m[d]=9;for(d=256;d<280;++d)m[d]=7;for(d=280;d<288;++d)m[d]=8;var b=new n(32);for(d=0;d<32;++d)b[d]=5;var w=y(m,9,0),x=y(m,9,1),z=y(b,5,0),k=y(b,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},S=function(t,n,r){var e=n/8|0;return(t[e]|t[e+1]<<8)>>(7&n)&r},A=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},T=function(t){return(t+7)/8|0},D=function(t,r,e){return(null==r||r<0)&&(r=0),(null==e||e>t.length)&&(e=t.length),new n(t.subarray(r,e))};_e.FlateErrorCode={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14};var C=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],I=function(t,n,r){var e=Error(n||C[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,I),!r)throw e;return e},U=function(t,r,e,a){var u=t.length,f=a?a.length:0;if(!u||r.f&&!r.l)return e||new n(0);var l=!e,p=l||2!=r.i,v=r.i;l&&(e=new n(3*u));var d=function(t){var r=e.length;if(t>r){var i=new n(Math.max(2*r,t));i.set(e),e=i}},g=r.f||0,m=r.p||0,b=r.b||0,w=r.l,z=r.d,C=r.m,U=r.n,F=8*u;do{if(!w){g=S(t,m,1);var E=S(t,m+1,3);if(m+=3,!E){var Z=t[(J=T(m)+4)-4]|t[J-3]<<8,q=J+Z;if(q>u){v&&I(0);break}p&&d(b+Z),e.set(t.subarray(J,q),b),r.b=b+=Z,r.p=m=8*q,r.f=g;continue}if(1==E)w=x,z=k,C=9,U=5;else if(2==E){var O=S(t,m,31)+257,G=S(t,m+10,15)+4,L=O+S(t,m+5,31)+1;m+=14;for(var H=new n(L),j=new n(19),N=0;N<G;++N)j[s[N]]=S(t,m+3*N,7);m+=3*G;var P=M(j),B=(1<<P)-1,Y=y(j,P,1);for(N=0;N<L;){var J,K=Y[S(t,m,B)];if(m+=15&K,(J=K>>4)<16)H[N++]=J;else{var Q=0,R=0;for(16==J?(R=3+S(t,m,3),m+=2,Q=H[N-1]):17==J?(R=3+S(t,m,7),m+=3):18==J&&(R=11+S(t,m,127),m+=7);R--;)H[N++]=Q}}var V=H.subarray(0,O),W=H.subarray(O);C=M(V),U=M(W),w=y(V,C,1),z=y(W,U,1)}else I(1);if(m>F){v&&I(0);break}}p&&d(b+131072);for(var X=(1<<C)-1,$=(1<<U)-1,_=m;;_=m){var tt=(Q=w[A(t,m)&X])>>4;if((m+=15&Q)>F){v&&I(0);break}if(Q||I(2),tt<256)e[b++]=tt;else{if(256==tt){_=m,w=null;break}var nt=tt-254;tt>264&&(nt=S(t,m,(1<<(it=i[N=tt-257]))-1)+h[N],m+=it);var rt=z[A(t,m)&$],et=rt>>4;if(rt||I(3),m+=15&rt,W=c[et],et>3){var it=o[et];W+=A(t,m)&(1<<it)-1,m+=it}if(m>F){v&&I(0);break}p&&d(b+131072);var ot=b+nt;if(b<W){var st=f-W,at=Math.min(W,ot);for(st+b<0&&I(3);b<at;++b)e[b]=a[st+b]}for(;b<ot;++b)e[b]=e[b-W]}}r.l=w,r.p=_,r.b=b,r.f=g,w&&(g=1,r.m=C,r.d=z,r.n=U)}while(!g);return b!=e.length&&l?D(e,0,b):e.subarray(0,b)},F=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8},E=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8,t[e+2]|=r>>16},Z=function(t,e){for(var i=[],o=0;o<t.length;++o)t[o]&&i.push({s:o,f:t[o]});var s=i.length,a=i.slice();if(!s)return{t:N,l:0};if(1==s){var u=new n(i[0].s+1);return u[i[0].s]=1,{t:u,l:1}}i.sort((function(t,n){return t.f-n.f})),i.push({s:-1,f:25001});var h=i[0],f=i[1],l=0,c=1,p=2;for(i[0]={s:-1,f:h.f+f.f,l:h,r:f};c!=s-1;)h=i[i[l].f<i[p].f?l++:p++],f=i[l!=c&&i[l].f<i[p].f?l++:p++],i[c++]={s:-1,f:h.f+f.f,l:h,r:f};var v=a[0].s;for(o=1;o<s;++o)a[o].s>v&&(v=a[o].s);var d=new r(v+1),g=q(i[c-1],d,0);if(g>e){o=0;var y=0,m=g-e,b=1<<m;for(a.sort((function(t,n){return d[n.s]-d[t.s]||t.f-n.f}));o<s;++o){var w=a[o].s;if(!(d[w]>e))break;y+=b-(1<<g-d[w]),d[w]=e}for(y>>=m;y>0;){var x=a[o].s;d[x]<e?y-=1<<e-d[x]++-1:++o}for(;o>=0&&y;--o){var z=a[o].s;d[z]==e&&(--d[z],++y)}g=e}return{t:new n(d),l:g}},q=function(t,n,r){return-1==t.s?Math.max(q(t.l,n,r+1),q(t.r,n,r+1)):n[t.s]=r},O=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,o=t[0],s=1,a=function(t){e[i++]=t},u=1;u<=n;++u)if(t[u]==o&&u!=n)++s;else{if(!o&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(o),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(o);s=1,o=t[u]}return{c:e.subarray(0,i),n:n}},G=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},L=function(t,n,r){var e=r.length,i=T(n+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var o=0;o<e;++o)t[i+o+4]=r[o];return 8*(i+4+e)},H=function(t,n,e,a,u,h,f,l,c,p,v){F(n,v++,e),++u[256];for(var d=Z(u,15),g=d.t,x=d.l,k=Z(h,15),M=k.t,S=k.l,A=O(g),T=A.c,D=A.n,C=O(M),I=C.c,U=C.n,q=new r(19),H=0;H<T.length;++H)++q[31&T[H]];for(H=0;H<I.length;++H)++q[31&I[H]];for(var j=Z(q,7),N=j.t,P=j.l,B=19;B>4&&!N[s[B-1]];--B);var Y,J,K,Q,R=p+5<<3,V=G(u,m)+G(h,b)+f,W=G(u,g)+G(h,M)+f+14+3*B+G(q,N)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&R<=V&&R<=W)return L(n,v,t.subarray(c,c+p));if(F(n,v,1+(W<V)),v+=2,W<V){Y=y(g,x,0),J=g,K=y(M,S,0),Q=M;var X=y(N,P,0);for(F(n,v,D-257),F(n,v+5,U-1),F(n,v+10,B-4),v+=14,H=0;H<B;++H)F(n,v+3*H,N[s[H]]);v+=3*B;for(var $=[T,I],_=0;_<2;++_){var tt=$[_];for(H=0;H<tt.length;++H)F(n,v,X[rt=31&tt[H]]),v+=N[rt],rt>15&&(F(n,v,tt[H]>>5&127),v+=tt[H]>>12)}}else Y=w,J=m,K=z,Q=b;for(H=0;H<l;++H){var nt=a[H];if(nt>255){var rt;E(n,v,Y[257+(rt=nt>>18&31)]),v+=J[rt+257],rt>7&&(F(n,v,nt>>23&31),v+=i[rt]);var et=31&nt;E(n,v,K[et]),v+=Q[et],et>3&&(E(n,v,nt>>5&8191),v+=o[et])}else E(n,v,Y[nt]),v+=J[nt]}return E(n,v,Y[256]),v+J[256]},j=new e([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),N=new n(0),P=function(t,s,a,u,h,l){var c=l.z||t.length,v=new n(u+c+5*(1+Math.ceil(c/7e3))+h),d=v.subarray(u,v.length-h),g=l.l,y=7&(l.r||0);if(s){y&&(d[0]=l.r>>3);for(var m=j[s-1],b=m>>13,w=8191&m,x=(1<<a)-1,z=l.p||new r(32768),k=l.h||new r(x+1),M=Math.ceil(a/3),S=2*M,A=function(n){return(t[n]^t[n+1]<<M^t[n+2]<<S)&x},C=new e(25e3),I=new r(288),U=new r(32),F=0,E=0,Z=l.i||0,q=0,O=l.w||0,G=0;Z+2<c;++Z){var N=A(Z),P=32767&Z,B=k[N];if(z[P]=B,k[N]=P,O<=Z){var Y=c-Z;if((F>7e3||q>24576)&&(Y>423||!g)){y=H(t,d,0,C,I,U,E,q,G,Z-G,y),q=F=E=0,G=Z;for(var J=0;J<286;++J)I[J]=0;for(J=0;J<30;++J)U[J]=0}var K=2,Q=0,R=w,V=P-B&32767;if(Y>2&&N==A(Z-V))for(var W=Math.min(b,Y)-1,X=Math.min(32767,Z),$=Math.min(258,Y);V<=X&&--R&&P!=B;){if(t[Z+K]==t[Z+K-V]){for(var _=0;_<$&&t[Z+_]==t[Z+_-V];++_);if(_>K){if(K=_,Q=V,_>W)break;var tt=Math.min(V,_-2),nt=0;for(J=0;J<tt;++J){var rt=Z-V+J&32767,et=rt-z[rt]&32767;et>nt&&(nt=et,B=rt)}}}V+=(P=B)-(B=z[P])&32767}if(Q){C[q++]=268435456|f[K]<<18|p[Q];var it=31&f[K],ot=31&p[Q];E+=i[it]+o[ot],++I[257+it],++U[ot],O=Z+K,++F}else C[q++]=t[Z],++I[t[Z]]}}for(Z=Math.max(Z,O);Z<c;++Z)C[q++]=t[Z],++I[t[Z]];y=H(t,d,g,C,I,U,E,q,G,Z-G,y),g||(l.r=7&y|d[y/8|0]<<3,y-=7,l.h=k,l.p=z,l.i=Z,l.w=O)}else{for(Z=l.w||0;Z<c+g;Z+=65535){var st=Z+65535;st>=c&&(d[y/8|0]=g,st=c),y=L(d,y+1,t.subarray(Z,st))}l.i=c}return D(v,0,u+T(y)+h)},B=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),Y=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=B[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}},J=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,o=0|r.length,s=0;s!=o;){for(var a=Math.min(s+2655,o);s<a;++s)i+=e+=r[s];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},K=function(t,r,e,i,o){if(!o&&(o={l:1},r.dictionary)){var s=r.dictionary.subarray(-32768),a=new n(s.length+t.length);a.set(s),a.set(t,s.length),t=a,o.w=s.length}return P(t,null==r.level?6:r.level,null==r.mem?o.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):20:12+r.mem,e,i,o)},Q=function(t,n){var r={};for(var e in t)r[e]=t[e];for(var e in n)r[e]=n[e];return r},R=function(t,n,r){for(var e=t(),i=""+t,o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<e.length;++s){var a=e[s],u=o[s];if("function"==typeof a){n+=";"+u+"=";var h=""+a;if(a.prototype)if(-1!=h.indexOf("[native code]")){var f=h.indexOf(" ",8)+1;n+=h.slice(f,h.indexOf("(",f))}else for(var l in n+=h,a.prototype)n+=";"+u+".prototype."+l+"="+a.prototype[l];else n+=h}else r[u]=a}return n},V=[],W=function(t){var n=[];for(var r in t)t[r].buffer&&n.push((t[r]=new t[r].constructor(t[r])).buffer);return n},X=function(n,r,e,i){if(!V[e]){for(var o="",s={},a=n.length-1,u=0;u<a;++u)o=R(n[u],o,s);V[e]={c:R(n[a],o,s),e:s}}var h=Q({},V[e].e);return(0,t.default)(V[e].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+r+"}",e,h,W(h),i)},$=function(){return[n,r,e,i,o,s,h,c,x,k,v,C,y,M,S,A,T,D,I,U,Tt,it,ot]},_=function(){return[n,r,e,i,o,s,f,p,w,m,z,b,v,j,N,y,F,E,Z,q,O,G,L,H,T,D,P,K,kt,it]},tt=function(){return[pt,gt,ct,Y,B]},nt=function(){return[vt,dt]},rt=function(){return[yt,ct,J]},et=function(){return[mt]},it=function(t){return postMessage(t,[t.buffer])},ot=function(t){return t&&{out:t.size&&new n(t.size),dictionary:t.dictionary}},st=function(t,n,r,e,i,o){var s=X(r,e,i,(function(t,n){s.terminate(),o(t,n)}));return s.postMessage([t,n],n.consume?[t.buffer]:[]),function(){s.terminate()}},at=function(t){return t.ondata=function(t,n){return postMessage([t,n],[t.buffer])},function(n){n.data.length?(t.push(n.data[0],n.data[1]),postMessage([n.data[0].length])):t.flush()}},ut=function(t,n,r,e,i,o,s){var a,u=X(t,e,i,(function(t,r){t?(u.terminate(),n.ondata.call(n,t)):Array.isArray(r)?1==r.length?(n.queuedSize-=r[0],n.ondrain&&n.ondrain(r[0])):(r[1]&&u.terminate(),n.ondata.call(n,t,r[0],r[1])):s(r)}));u.postMessage(r),n.queuedSize=0,n.push=function(t,r){n.ondata||I(5),a&&n.ondata(I(4,0,1),null,!!r),n.queuedSize+=t.length,u.postMessage([t,a=r],[t.buffer])},n.terminate=function(){u.terminate()},o&&(n.flush=function(){u.postMessage([])})},ht=function(t,n){return t[n]|t[n+1]<<8},ft=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},lt=function(t,n){return ft(t,n)+4294967296*ft(t,n+4)},ct=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},pt=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&ct(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}},vt=function(t){31==t[0]&&139==t[1]&&8==t[2]||I(6,"invalid gzip data");var n=t[3],r=10;4&n&&(r+=2+(t[10]|t[11]<<8));for(var e=(n>>3&1)+(n>>4&1);e>0;e-=!t[r++]);return r+(2&n)},dt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},gt=function(t){return 10+(t.filename?t.filename.length+1:0)},yt=function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=J();i.p(n.dictionary),ct(t,2,i.d())}},mt=function(t,n){return(8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31)&&I(6,"invalid zlib data"),(t[1]>>5&1)==+!n&&I(6,"invalid zlib data: "+(32&t[1]?"need":"unexpected")+" dictionary"),2+(t[1]>>3&4)};function bt(t,n){return"function"==typeof t&&(n=t,t={}),this.ondata=n,t}var wt=function(){function t(t,r){if("function"==typeof t&&(r=t,t={}),this.ondata=r,this.o=t||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new n(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return t.prototype.p=function(t,n){this.ondata(K(t,this.o,0,0,this.s),n)},t.prototype.push=function(t,r){this.ondata||I(5),this.s.l&&I(4);var e=t.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new n(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var o=this.b.length-this.s.z;this.b.set(t.subarray(0,o),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(o),32768),this.s.z=t.length-o+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2)},t.prototype.flush=function(){this.ondata||I(5),this.s.l&&I(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},t}();_e.Deflate=wt;var xt=function(){return function(t,n){ut([_,function(){return[at,wt]}],this,bt.call(this,t,n),(function(t){var n=new wt(t.data);onmessage=at(n)}),6,1)}}();function zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_],(function(t){return it(kt(t.data[0],t.data[1]))}),0,r)}function kt(t,n){return K(t,n||{},0,0)}_e.AsyncDeflate=xt,_e.deflate=zt,_e.deflateSync=kt;var Mt=function(){function t(t,r){"function"==typeof t&&(r=t,t={}),this.ondata=r;var e=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:e?e.length:0},this.o=new n(32768),this.p=new n(0),e&&this.o.set(e)}return t.prototype.e=function(t){if(this.ondata||I(5),this.d&&I(4),this.p.length){if(t.length){var r=new n(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}}else this.p=t},t.prototype.c=function(t){this.s.i=+(this.d=t||!1);var n=this.s.b,r=U(this.p,this.s,this.o);this.ondata(D(r,n,this.s.b),this.d),this.o=D(r,this.s.b-32768),this.s.b=this.o.length,this.p=D(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=Mt;var St=function(){return function(t,n){ut([$,function(){return[at,Mt]}],this,bt.call(this,t,n),(function(t){var n=new Mt(t.data);onmessage=at(n)}),7,0)}}();function At(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$],(function(t){return it(Tt(t.data[0],ot(t.data[1])))}),1,r)}function Tt(t,n){return U(t,{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncInflate=St,_e.inflate=At,_e.inflateSync=Tt;var Dt=function(){function t(t,n){this.c=Y(),this.l=0,this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),this.l+=t.length,wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=K(t,this.o,this.v&&gt(this.o),n&&8,this.s);this.v&&(pt(r,this.o),this.v=0),n&&(ct(r,r.length-8,this.c.d()),ct(r,r.length-4,this.l)),this.ondata(r,n)},t.prototype.flush=function(){wt.prototype.flush.call(this)},t}();_e.Gzip=Dt,_e.Compress=Dt;var Ct=function(){return function(t,n){ut([_,tt,function(){return[at,wt,Dt]}],this,bt.call(this,t,n),(function(t){var n=new Dt(t.data);onmessage=at(n)}),8,1)}}();function It(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,tt,function(){return[Ut]}],(function(t){return it(Ut(t.data[0],t.data[1]))}),2,r)}function Ut(t,n){n||(n={});var r=Y(),e=t.length;r.p(t);var i=K(t,n,gt(n),8),o=i.length;return pt(i,n),ct(i,o-8,r.d()),ct(i,o-4,e),i}_e.AsyncGzip=Ct,_e.AsyncCompress=Ct,_e.gzip=It,_e.compress=It,_e.gzipSync=Ut,_e.compressSync=Ut;var Ft=function(){function t(t,n){this.v=1,this.r=0,Mt.call(this,t,n)}return t.prototype.push=function(t,r){if(Mt.prototype.e.call(this,t),this.r+=t.length,this.v){var e=this.p.subarray(this.v-1),i=e.length>3?vt(e):4;if(i>e.length){if(!r)return}else this.v>1&&this.onmember&&this.onmember(this.r-e.length);this.p=e.subarray(i),this.v=0}Mt.prototype.c.call(this,r),!this.s.f||this.s.l||r||(this.v=T(this.s.p)+9,this.s={i:0},this.o=new n(0),this.push(new n(0),r))},t}();_e.Gunzip=Ft;var Et=function(){return function(t,n){var r=this;ut([$,nt,function(){return[at,Mt,Ft]}],this,bt.call(this,t,n),(function(t){var n=new Ft(t.data);n.onmember=function(t){return postMessage(t)},onmessage=at(n)}),9,0,(function(t){return r.onmember&&r.onmember(t)}))}}();function Zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,nt,function(){return[qt]}],(function(t){return it(qt(t.data[0],t.data[1]))}),3,r)}function qt(t,r){var e=vt(t);return e+8>t.length&&I(6,"invalid gzip data"),U(t.subarray(e,-8),{i:2},r&&r.out||new n(dt(t)),r&&r.dictionary)}_e.AsyncGunzip=Et,_e.gunzip=Zt,_e.gunzipSync=qt;var Ot=function(){function t(t,n){this.c=J(),this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=K(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(yt(r,this.o),this.v=0),n&&ct(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(){wt.prototype.flush.call(this)},t}();_e.Zlib=Ot;var Gt=function(){return function(t,n){ut([_,rt,function(){return[at,wt,Ot]}],this,bt.call(this,t,n),(function(t){var n=new Ot(t.data);onmessage=at(n)}),10,1)}}();function Lt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,rt,function(){return[Ht]}],(function(t){return it(Ht(t.data[0],t.data[1]))}),4,r)}function Ht(t,n){n||(n={});var r=J();r.p(t);var e=K(t,n,n.dictionary?6:2,4);return yt(e,n),ct(e,e.length-4,r.d()),e}_e.AsyncZlib=Gt,_e.zlib=Lt,_e.zlibSync=Ht;var jt=function(){function t(t,n){Mt.call(this,t,n),this.v=t&&t.dictionary?2:1}return t.prototype.push=function(t,n){if(Mt.prototype.e.call(this,t),this.v){if(this.p.length<6&&!n)return;this.p=this.p.subarray(mt(this.p,this.v-1)),this.v=0}n&&(this.p.length<4&&I(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Mt.prototype.c.call(this,n)},t}();_e.Unzlib=jt;var Nt=function(){return function(t,n){ut([$,et,function(){return[at,Mt,jt]}],this,bt.call(this,t,n),(function(t){var n=new jt(t.data);onmessage=at(n)}),11,0)}}();function Pt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,et,function(){return[Bt]}],(function(t){return it(Bt(t.data[0],ot(t.data[1])))}),5,r)}function Bt(t,n){return U(t.subarray(mt(t,n&&n.dictionary),-4),{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncUnzlib=Nt,_e.unzlib=Pt,_e.unzlibSync=Bt;var Yt=function(){function t(t,n){this.o=bt.call(this,t,n)||{},this.G=Ft,this.I=Mt,this.Z=jt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r){t.ondata(n,r)}},t.prototype.push=function(t,r){if(this.ondata||I(5),this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length)}else this.p=t;this.p.length>2&&(this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(this.o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,r),this.p=null)}},t}();_e.Decompress=Yt;var Jt=function(){function t(t,n){Yt.call(this,t,n),this.queuedSize=0,this.G=Et,this.I=St,this.Z=Nt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r,e){t.ondata(n,r,e)},this.s.ondrain=function(n){t.queuedSize-=n,t.ondrain&&t.ondrain(n)}},t.prototype.push=function(t,n){this.queuedSize+=t.length,Yt.prototype.push.call(this,t,n)},t}();function Kt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),31==t[0]&&139==t[1]&&8==t[2]?Zt(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n,r):Pt(t,n,r)}function Qt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?qt(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?Tt(t,n):Bt(t,n)}_e.AsyncDecompress=Jt,_e.decompress=Kt,_e.decompressSync=Qt;var Rt=function(t,r,e,i){for(var o in t){var s=t[o],a=r+o,u=i;Array.isArray(s)&&(u=Q(i,s[1]),s=s[0]),s instanceof n?e[a]=[s,u]:(e[a+="/"]=[new n(0),u],Rt(s,a,e,i))}},Vt="undefined"!=typeof TextEncoder&&new TextEncoder,Wt="undefined"!=typeof TextDecoder&&new TextDecoder,Xt=0;try{Wt.decode(N,{stream:!0}),Xt=1}catch(t){}var $t=function(t){for(var n="",r=0;;){var e=t[r++],i=(e>127)+(e>223)+(e>239);if(r+i>t.length)return{s:n,r:D(t,r-1)};i?3==i?(e=((15&e)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|e>>10,56320|1023&e)):n+=String.fromCharCode(1&i?(31&e)<<6|63&t[r++]:(15&e)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(e)}},_t=function(){function t(t){this.ondata=t,Xt?this.t=new TextDecoder:this.p=N}return t.prototype.push=function(t,r){if(this.ondata||I(5),r=!!r,this.t)return this.ondata(this.t.decode(t,{stream:!0}),r),void(r&&(this.t.decode().length&&I(8),this.t=null));this.p||I(4);var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length);var i=$t(e),o=i.s,s=i.r;r?(s.length&&I(8),this.p=null):this.p=s,this.ondata(o,r)},t}();_e.DecodeUTF8=_t;var tn=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||I(5),this.d&&I(4),this.ondata(nn(t),this.d=n||!1)},t}();function nn(t,r){if(r){for(var e=new n(t.length),i=0;i<t.length;++i)e[i]=t.charCodeAt(i);return e}if(Vt)return Vt.encode(t);var o=t.length,s=new n(t.length+(t.length>>1)),a=0,u=function(t){s[a++]=t};for(i=0;i<o;++i){if(a+5>s.length){var h=new n(a+8+(o-i<<1));h.set(s),s=h}var f=t.charCodeAt(i);f<128||r?u(f):f<2048?(u(192|f>>6),u(128|63&f)):f>55295&&f<57344?(u(240|(f=65536+(1047552&f)|1023&t.charCodeAt(++i))>>18),u(128|f>>12&63),u(128|f>>6&63),u(128|63&f)):(u(224|f>>12),u(128|f>>6&63),u(128|63&f))}return D(s,0,a)}function rn(t,n){if(n){for(var r="",e=0;e<t.length;e+=16384)r+=String.fromCharCode.apply(null,t.subarray(e,e+16384));return r}if(Wt)return Wt.decode(t);var i=$t(t),o=i.s;return(r=i.r).length&&I(8),o}_e.EncodeUTF8=tn,_e.strToU8=nn,_e.strFromU8=rn;var en=function(t){return 1==t?3:t<6?2:9==t?1:0},on=function(t,n){return n+30+ht(t,n+26)+ht(t,n+28)},sn=function(t,n,r){var e=ht(t,n+28),i=rn(t.subarray(n+46,n+46+e),!(2048&ht(t,n+8))),o=n+46+e,s=ft(t,n+20),a=r&&4294967295==s?an(t,o):[s,ft(t,n+24),ft(t,n+42)],u=a[0],h=a[1],f=a[2];return[ht(t,n+10),u,h,i,o+ht(t,n+30)+ht(t,n+32),f]},an=function(t,n){for(;1!=ht(t,n);n+=4+ht(t,n+2));return[lt(t,n+12),lt(t,n+4),lt(t,n+20)]},un=function(t){var n=0;if(t)for(var r in t){var e=t[r].length;e>65535&&I(9),n+=e+4}return n},hn=function(t,n,r,e,i,o,s,a){var u=e.length,h=r.extra,f=a&&a.length,l=un(h);ct(t,n,null!=s?33639248:67324752),n+=4,null!=s&&(t[n++]=20,t[n++]=r.os),t[n]=20,n+=2,t[n++]=r.flag<<1|(o<0&&8),t[n++]=i&&8,t[n++]=255&r.compression,t[n++]=r.compression>>8;var c=new Date(null==r.mtime?Date.now():r.mtime),p=c.getFullYear()-1980;if((p<0||p>119)&&I(10),ct(t,n,p<<25|c.getMonth()+1<<21|c.getDate()<<16|c.getHours()<<11|c.getMinutes()<<5|c.getSeconds()>>1),n+=4,-1!=o&&(ct(t,n,r.crc),ct(t,n+4,o<0?-o-2:o),ct(t,n+8,r.size)),ct(t,n+12,u),ct(t,n+14,l),n+=16,null!=s&&(ct(t,n,f),ct(t,n+6,r.attrs),ct(t,n+10,s),n+=14),t.set(e,n),n+=u,l)for(var v in h){var d=h[v],g=d.length;ct(t,n,+v),ct(t,n+2,g),t.set(d,n+4),n+=4+g}return f&&(t.set(a,n),n+=f),n},fn=function(t,n,r,e,i){ct(t,n,101010256),ct(t,n+8,r),ct(t,n+10,r),ct(t,n+12,e),ct(t,n+16,i)},ln=function(){function t(t){this.filename=t,this.c=Y(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){this.ondata||I(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=ln;var cn=function(){function t(t,n){var r=this;n||(n={}),ln.call(this,t),this.d=new wt(n,(function(t,n){r.ondata(null,t,n)})),this.compression=8,this.flag=en(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,n)}},t.prototype.push=function(t,n){ln.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=cn;var pn=function(){function t(t,n){var r=this;n||(n={}),ln.call(this,t),this.d=new xt(n,(function(t,n,e){r.ondata(t,n,e)})),this.compression=8,this.flag=en(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){ln.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=pn;var vn=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;if(this.ondata||I(5),2&this.d)this.ondata(I(4+8*(1&this.d),0,1),null,!1);else{var e=nn(t.filename),i=e.length,o=t.comment,s=o&&nn(o),a=i!=t.filename.length||s&&o.length!=s.length,u=i+un(t.extra)+30;i>65535&&this.ondata(I(11,0,1),null,!1);var h=new n(u);hn(h,0,t,e,a,-1);var f=[h],l=function(){for(var t=0,n=f;t<n.length;t++)r.ondata(null,n[t],!1);f=[]},c=this.d;this.d=0;var p=this.u.length,v=Q(t,{f:e,u:a,o:s,t:function(){t.terminate&&t.terminate()},r:function(){if(l(),c){var t=r.u[p+1];t?t.r():r.d=1}c=1}}),d=0;t.ondata=function(e,i,o){if(e)r.ondata(e,i,o),r.terminate();else if(d+=i.length,f.push(i),o){var s=new n(16);ct(s,0,134695760),ct(s,4,t.crc),ct(s,8,d),ct(s,12,t.size),f.push(s),v.c=d,v.b=u+d+16,v.crc=t.crc,v.size=t.size,c&&v.r(),c=1}else c&&l()},this.u.push(v)}},t.prototype.end=function(){var t=this;2&this.d?this.ondata(I(4+8*(1&this.d),0,1),null,!0):(this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,r=0,e=0,i=0,o=this.u;i<o.length;i++)e+=46+(h=o[i]).f.length+un(h.extra)+(h.o?h.o.length:0);for(var s=new n(e+22),a=0,u=this.u;a<u.length;a++){var h;hn(s,t,h=u[a],h.f,h.u,-h.c-2,r,h.o),t+=46+h.f.length+un(h.extra)+(h.o?h.o.length:0),r+=h.b}fn(s,t,this.u.length,e,r),this.ondata(null,s,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function dn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i={};Rt(t,"",i,r);var o=Object.keys(i),s=o.length,a=0,u=0,h=s,f=Array(s),l=[],c=function(){for(var t=0;t<l.length;++t)l[t]()},p=function(t,n){xn((function(){e(t,n)}))};xn((function(){p=e}));var v=function(){var t=new n(u+22),r=a,e=u-a;u=0;for(var i=0;i<h;++i){var o=f[i];try{var s=o.c.length;hn(t,u,o,o.f,o.u,s);var l=30+o.f.length+un(o.extra),c=u+l;t.set(o.c,c),hn(t,a,o,o.f,o.u,s,u,o.m),a+=16+l+(o.m?o.m.length:0),u=c+s}catch(t){return p(t,null)}}fn(t,a,f.length,e,r),p(null,t)};s||v();for(var d=function(t){var n=o[t],r=i[n],e=r[0],h=r[1],d=Y(),g=e.length;d.p(e);var y=nn(n),m=y.length,b=h.comment,w=b&&nn(b),x=w&&w.length,z=un(h.extra),k=0==h.level?0:8,M=function(r,e){if(r)c(),p(r,null);else{var i=e.length;f[t]=Q(h,{size:g,crc:d.d(),c:e,f:y,m:w,u:m!=n.length||w&&b.length!=x,compression:k}),a+=30+m+z+i,u+=76+2*(m+z)+(x||0)+i,--s||v()}};if(m>65535&&M(I(11,0,1),null),k)if(g<16e4)try{M(null,kt(e,h))}catch(t){M(t,null)}else l.push(zt(e,h,M));else M(null,e)},g=0;g<h;++g)d(g);return c}function gn(t,r){r||(r={});var e={},i=[];Rt(t,"",e,r);var o=0,s=0;for(var a in e){var u=e[a],h=u[0],f=u[1],l=0==f.level?0:8,c=(M=nn(a)).length,p=f.comment,v=p&&nn(p),d=v&&v.length,g=un(f.extra);c>65535&&I(11);var y=l?kt(h,f):h,m=y.length,b=Y();b.p(h),i.push(Q(f,{size:h.length,crc:b.d(),c:y,f:M,m:v,u:c!=a.length||v&&p.length!=d,o:o,compression:l})),o+=30+c+g+m,s+=76+2*(c+g)+(d||0)+m}for(var w=new n(s+22),x=o,z=s-o,k=0;k<i.length;++k){var M;hn(w,(M=i[k]).o,M,M.f,M.u,M.c.length);var S=30+M.f.length+un(M.extra);w.set(M.c,M.o+S),hn(w,o,M,M.f,M.u,M.c.length,M.o,M.m),o+=16+S+(M.m?M.m.length:0)}return fn(w,o,i.length,z,x),w}_e.Zip=vn,_e.zip=dn,_e.zipSync=gn;var yn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=yn;var mn=function(){function t(){var t=this;this.i=new Mt((function(n,r){t.ondata(null,n,r)}))}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(t){this.ondata(t,null,n)}},t.compression=8,t}();_e.UnzipInflate=mn;var bn=function(){function t(t,n){var r=this;n<32e4?this.i=new Mt((function(t,n){r.ondata(null,t,n)})):(this.i=new St((function(t,n,e){r.ondata(t,n,e)})),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=D(t,0)),this.i.push(t,n)},t.compression=8,t}();_e.AsyncUnzipInflate=bn;var wn=function(){function t(t){this.onfile=t,this.k=[],this.o={0:yn},this.p=N}return t.prototype.push=function(t,r){var e=this;if(this.onfile||I(5),this.p||I(4),this.c>0){var i=Math.min(this.c,t.length),o=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(o,!this.c):this.k[0].push(o),(t=t.subarray(i)).length)return this.push(t,r)}else{var s=0,a=0,u=void 0,h=void 0;this.p.length?t.length?((h=new n(this.p.length+t.length)).set(this.p),h.set(t,this.p.length)):h=this.p:h=t;for(var f=h.length,l=this.c,c=l&&this.d,p=function(){var t,n=ft(h,a);if(67324752==n){s=1,u=a,v.d=null,v.c=0;var r=ht(h,a+6),i=ht(h,a+8),o=2048&r,c=8&r,p=ht(h,a+26),d=ht(h,a+28);if(f>a+30+p+d){var g=[];v.k.unshift(g),s=2;var y,m=ft(h,a+18),b=ft(h,a+22),w=rn(h.subarray(a+30,a+=30+p),!o);4294967295==m?(t=c?[-2]:an(h,a),m=t[0],b=t[1]):c&&(m=-1),a+=d,v.c=m;var x={name:w,compression:i,start:function(){if(x.ondata||I(5),m){var t=e.o[i];t||x.ondata(I(14,"unknown compression type "+i,1),null,!1),(y=m<0?new t(w):new t(w,m,b)).ondata=function(t,n,r){x.ondata(t,n,r)};for(var n=0,r=g;n<r.length;n++)y.push(r[n],!1);e.k[0]==g&&e.c?e.d=y:y.push(N,!0)}else x.ondata(null,N,!0)},terminate:function(){y&&y.terminate&&y.terminate()}};m>=0&&(x.size=m,x.originalSize=b),v.onfile(x)}return"break"}if(l){if(134695760==n)return u=a+=12+(-2==l&&8),s=3,v.c=0,"break";if(33639248==n)return u=a-=4,s=3,v.c=0,"break"}},v=this;a<f-4&&"break"!==p();++a);if(this.p=N,l<0){var d=h.subarray(0,s?u-12-(-2==l&&8)-(134695760==ft(h,u-16)&&4):a);c?c.push(d,!!s):this.k[+(2==s)].push(d)}if(2&s)return this.push(h.subarray(a),r);this.p=h.subarray(a)}r&&(this.c&&I(13),this.p=null)},t.prototype.register=function(t){this.o[t.compression]=t},t}();_e.Unzip=wn;var xn="function"==typeof queueMicrotask?queueMicrotask:"function"==typeof setTimeout?setTimeout:function(t){t()};function zn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i=[],o=function(){for(var t=0;t<i.length;++t)i[t]()},s={},a=function(t,n){xn((function(){e(t,n)}))};xn((function(){a=e}));for(var u=t.length-22;101010256!=ft(t,u);--u)if(!u||t.length-u>65558)return a(I(13,0,1),null),o;var h=ht(t,u+8);if(h){var f=h,l=ft(t,u+16),c=4294967295==l||65535==f;if(c){var p=ft(t,u-12);(c=101075792==ft(t,p))&&(f=h=ft(t,p+32),l=ft(t,p+48))}for(var v=r&&r.filter,d=function(r){var e=sn(t,l,c),u=e[0],f=e[1],p=e[2],d=e[3],g=e[4],y=on(t,e[5]);l=g;var m=function(t,n){t?(o(),a(t,null)):(n&&(s[d]=n),--h||a(null,s))};if(!v||v({name:d,size:f,originalSize:p,compression:u}))if(u)if(8==u){var b=t.subarray(y,y+f);if(p<524288||f>.8*p)try{m(null,Tt(b,{out:new n(p)}))}catch(t){m(t,null)}else i.push(At(b,{size:p},m))}else m(I(14,"unknown compression type "+u,1),null);else m(null,D(t,y,y+f));else m(null,null)},g=0;g<f;++g)d()}else a(null,{});return o}function kn(t,r){for(var e={},i=t.length-22;101010256!=ft(t,i);--i)(!i||t.length-i>65558)&&I(13);var o=ht(t,i+8);if(!o)return{};var s=ft(t,i+16),a=4294967295==s||65535==o;if(a){var u=ft(t,i-12);(a=101075792==ft(t,u))&&(o=ft(t,u+32),s=ft(t,u+48))}for(var h=r&&r.filter,f=0;f<o;++f){var l=sn(t,s,a),c=l[0],p=l[1],v=l[2],d=l[3],g=l[4],y=on(t,l[5]);s=g,h&&!h({name:d,size:p,originalSize:v,compression:c})||(c?8==c?e[d]=Tt(t.subarray(y,y+p),{out:new n(v)}):I(14,"unknown compression type "+c):e[d]=D(t,y,y+p))}return e}_e.unzip=zn,_e.unzipSync=kn;return _e});;
'use strict';
let data={employees:[],tasks:[],attendance:[]},token='',factor='',rev=0,timer,expiry
const endpoint='https://dlfeyfmfjrvbggagmylz.supabase.co',key='sb_publishable_unB4Fs4CEcc1V20AdAWBOQ_auO3eH5q'
async function request(path,body,method=body?'POST':'GET'){
const headers={apikey:key,'Content-Type':'application/json',Prefer:'return=representation'}
if(token)headers.Authorization='Bearer '+token
let res=await fetch(endpoint+path,{method,body:body?JSON.stringify(body):undefined,headers,cache:'no-store',redirect:'error',credentials:'omit',signal:AbortSignal.timeout(18000)})
if(!res.ok)throw Error('Request failed')
return res.status===204?null:res.json()}
const table='/rest/v1/hrms_owner_v1'
async function save(){
draftVersion=-1;
$('work').inert=true;$('sync').textContent='Saving…'
try{let rows=await request(table+'?revision=eq.'+rev,{payload:data,revision:rev+1},'PATCH')
if(rows.length!==1||rows[0].revision!==rev+1)throw Error()
rev++;$('sync').textContent='Saved · '+new Date().toLocaleTimeString()}
catch{alert('Save not confirmed. Sign in again and check the latest records before retrying.');location.reload()}
finally{$('work').inert=false}}
function valid(x){return x&&(!Object.hasOwn(x,'opening26')||Array.isArray(x.opening26)&&x.opening26.every(r=>r&&typeof r.id==='string'&&typeof r.at==='string'&&typeof r.ref==='string'&&typeof r.year==='string'&&['SL','CL','EL','PL','CO'].includes(r.kind)&&Number.isFinite(r.days)&&r.days>=0&&r.days<=9999))&&loans23.valid(x)&&(!Object.hasOwn(x,'rules20')||Array.isArray(x.rules20)&&x.rules20.every(r=>r&&validDate(r.from)&&['on','off'].includes(r.enabled)&&['off','flag'].includes(r.sandwich)&&Number.isInteger(r.window)&&r.window>=0&&r.window<=240&&Number.isInteger(r.ot)&&r.ot>=0&&r.ot<=720))&&code15.valid(x)&&policy13.valid(x)&&(!x.policyDraft||policy13.valid({...x,policyHistory:[x.policyDraft]}))&&(!Object.hasOwn(x,'leaves')||Array.isArray(x.leaves)&&x.leaves.every(r=>r&&typeof r.id==='string'&&typeof r.employeeId==='string'&&validDate(r.start)&&validDate(r.end)&&duration(r)>=1&&duration(r)<=90))&&(!Object.hasOwn(x,'units')||(Array.isArray(x.units)&&x.units.every(u=>u&&['company','unit','code','type'].every(k=>typeof u[k]==='string'))))&&Array.isArray(x.employees)&&Array.isArray(x.attendance)&&Array.isArray(x.tasks)&&x.employees.length<10000&&x.attendance.length<100000&&x.tasks.length<10000}const $=id=>document.getElementById(id);const td=(tr,value)=>{let c=tr.insertCell();c.textContent=String(value??'');return c};const btn=(tr,label,fn)=>{let c=tr.insertCell(),b=document.createElement('button');b.className='secondary';b.textContent=label;b.onclick=fn;c.append(b)};const today=()=>{let d=new Date(Date.now()+19800000);return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`};$('attDate').value=today();document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('main section').forEach(s=>s.hidden=s.id!==b.dataset.tab);render()});const add=(el,html)=>el.insertAdjacentHTML('beforeend',html)
add(document.head,`<style>
body{background:#f4f7fa;color:#132f42}header{padding:16px max(5%,calc(50% - 576px));border:0}header strong{letter-spacing:-1px}header strong:before{content:'DS';display:inline-grid;place-items:center;background:#94e7ce;color:#123849;border-radius:10px;font-size:16px;width:38px;height:38px;margin-right:12px}header small{display:none}
body:has(#work:not([hidden])) header+.wrap{display:none}
#sync{font-size:12px;color:#446276}.tabs{display:grid;grid-template-columns:repeat(4,1fr);padding:5px;background:#e6edf2;border-radius:14px}.tabs button{font-weight:600;background:transparent;padding:13px 4px}.tabs button.active,.primary{background:#096e67}.primary:hover{background:#095551}
.hero{background:radial-gradient(circle at 83% 140%,transparent 120px,#ffffff15 121px,transparent 123px,transparent 165px,#ffffff18 166px,transparent 168px),linear-gradient(115deg,#112f47,#116c6b);padding:26px;border-radius:19px;color:white;margin-bottom:16px}.hero h1{font-size:clamp(23px,3vw,34px);margin:7px 0;letter-spacing:-1px}.hero small,.eyebrow{font-size:11px;letter-spacing:1.4px;font-weight:700;text-transform:uppercase;color:#9be8d2}.hero button{background:#b5f3dd;color:#103c40;font-weight:bold}.hero button:hover{background:white}
.cards{grid-template-columns:repeat(4,1fr)}.card{color:#51687b;font-size:14px;font-weight:600;position:relative}.card b{font-size:32px;color:#16344b}.card:before{content:'';display:inline-block;width:9px;height:9px;border-radius:50%;background:#588ee8;margin-right:7px}.card:nth-child(2):before{background:#14a686}.card:nth-child(3):before{background:#ed806d}.card:last-child:before{background:#d49e36}
.split{display:grid;grid-template-columns:1fr 1fr;gap:16px}.panel,.card{box-shadow:0 3px 9px #10304105}.panel h2{font-size:18px}.line{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:14px 0 6px;font-size:14px;overflow-wrap:anywhere}.line span{flex:1}.line small{color:#597185}.line .late{color:#ae4132}progress{appearance:none;display:block;width:100%;height:8px;border:0;border-radius:9px;overflow:hidden;background:#edf2f6}progress::-webkit-progress-bar{background:#edf2f6}progress::-webkit-progress-value{background:#169b88;border-radius:9px}progress::-moz-progress-bar{background:#169b88}
#deptBars,#soon{max-height:245px;overflow:auto}.trend{height:155px;display:flex;gap:5%;align-items:end}.trend div{flex:1;text-align:center;font-size:12px;color:#516579}.trend i{display:block;background:#309f94;border-radius:6px 6px 0 0;margin:6px auto;max-width:40px}
#empForm{display:block}fieldset{border:0;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,225px),1fr));gap:12px;min-width:0}legend{padding:12px 0;border-top:1px solid #dde6ed;width:100%;font-weight:bold;color:#106b65}input,select,button{font:inherit;font-size:14px;min-width:0}input,select{margin-top:5px;color:#142c42;min-height:42px}input[readonly]{background:#edf2f6}input[type=checkbox]{width:auto;min-height:auto;accent-color:#096e67}.filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:15px}.filters>*{flex:1;min-width:135px}.secondary{color:#16485a}.secondary:hover{background:#dbe8ef}td{overflow-wrap:anywhere;max-width:240px}#directory td:first-child{font-weight:650}#directory td small{display:block;color:#62778a;font-weight:400;margin-top:3px}.pill{color:#11705f;background:#e4f7f0;font-size:12px}.muted{font-size:14px}.eyebrow{color:#126f69}#directory h2{margin:0}#employeeCount{margin:10px 0}
@media(max-width:760px){.cards{grid-template-columns:1fr 1fr;gap:10px}.card{padding:14px;font-size:13px}.split{display:block}.tabs{grid-template-columns:1fr 1fr;gap:2px}.hero{padding:19px}.panel{margin-top:12px}#directory table,#directory tbody,#directory tr{display:block;min-width:0}#directory thead{display:none}#directory tr{border-top:1px solid #dce6ed;padding:10px 0}#directory td{display:block;border:0;padding:5px;max-width:none}#directory td:last-child{display:inline-block}input,select{font-size:16px}}
</style>`)
document.title='DS PeoplePro | HRMS'
document.querySelector('header strong').textContent='PeoplePro HRMS'
document.querySelector('#login small').textContent='DS PEOPLEPRO  /  OWNER ACCESS'
const nav=id=>document.querySelector('[data-tab="'+id+'"]')
nav('employees').textContent='Employee Master'
$('dashboard').insertAdjacentHTML('afterbegin',`<div class="hero toolbar"><div><small id="day"></small><h1>Workforce overview</h1>Dharmendra Shukla · Owner workspace</div><button class="primary" id="quick">+ Add employee</button></div>`)
document.querySelector('.card').firstChild.textContent='Active employees'
document.querySelector('.cards').insertAdjacentHTML('afterend',`<div class="split"><div class="panel"><h2>Attendance today</h2><div id="breakdown"></div><button id="mark" class="secondary">Mark attendance →</button></div><div class="panel"><h2>Present · Last 7 days</h2><div class="trend" id="trend"></div></div><div class="panel"><h2>Active employees by department</h2><div id="deptBars"></div></div><div class="panel"><h2>Upcoming & overdue tasks</h2><div id="soon"></div><button class="secondary" id="manage">Manage tasks →</button></div></div>`)
$('mark').onclick=()=>nav('attendance').click()
$('manage').onclick=()=>nav('tasks').click()
const groups=[
['Employment',['id','Employee ID*'],['name','Full name*'],['dept','Department*'],['designation','Designation*'],['doj','Joining date*','date'],['site','Workplace',['Plant','Corporate','Other']],['location','Location'],['manager','Reporting manager'],['grade','Grade'],['contract','Employment type',['Permanent','Probation','Fixed term','Contract','Trainee']],['shift','Shift'],['state','Status',['Active','Inactive','Exited']],['exit','Last working day','date']],
['Contact & personal details',['email','Work email','email'],['mobile','Mobile','tel'],['dob','Date of birth','date'],['address','Address'],['education','Qualification'],['emergency','Emergency contact'],['phone','Emergency phone','tel']],
['Monthly salary · INR',['basic','Basic','number'],['hra','HRA','number'],['da','DA','number'],['other','Other allowances','number'],['deductions','Total deductions','number'],['employer','Employer contributions','number']],
['Document checklist · mark received only',['offer','Offer letter','checkbox'],['appointment','Appointment letter','checkbox'],['identity','Identity proof','checkbox'],['qual','Qualifications','checkbox'],['exp','Experience letters','checkbox'],['joining','Joining forms','checkbox']]]
$('employees').innerHTML=`<div class="toolbar"><div><small class="eyebrow">Employee master</small><h2 style="margin:4px 0">People directory</h2></div><button id="newEmp" class="primary">+ Add employee</button></div><p class="muted">Owner-only pilot · Use fictional details only. Do not enter identity numbers or upload documents.</p>
<div class="panel" id="editor" hidden><h2 id="editTitle"></h2><form id="empForm" autocomplete="off"><small>* Required fields</small><div id="groups"></div><button class="primary">Save employee</button> <button type="button" class="secondary" id="cancel">Cancel</button></form></div>
<div class="panel" id="directory"><div class="filters"><input aria-label="Search employees" id="empSearch" placeholder="Search name, ID or role"><select id="dep" aria-label="Department"></select><select id="siteFilter" aria-label="Workplace"><option value="">All workplaces</option><option>Plant</option><option>Corporate</option><option>Other</option></select><select id="stateFilter" aria-label="Status"><option value="">All statuses</option><option>Active</option><option>Inactive</option><option>Exited</option></select></div><div class="muted" id="employeeCount"></div><table><thead><tr><th>Employee</th><th>Department / Role</th><th>Workplace</th><th>Joined</th><th>Status</th><th>Profile</th></tr></thead><tbody id="empRows"></tbody></table></div>`
let editing=null
const form=$('empForm'),field=k=>form.elements.namedItem(k),active=e=>(e.state||'Active')==='Active'
for(const [title,...items] of groups){
add($('groups'),'<fieldset><legend>'+title+'</legend>'+items.map(([k,label,type='text'])=>{
let ctl=Array.isArray(type)?'<select name="'+k+'">'+(k==='state'?'':'<option value="">Select</option>')+type.map(v=>'<option>'+v+'</option>').join('')+'</select>':'<input name="'+k+'" type="'+type+'" '+(label.endsWith('*')?'required ':'')+(type==='number'?'min="0" max="99999999" step="0.01"':k==='id'?'maxlength="30"':'maxlength="180"')+'>'
return '<label>'+(type==='checkbox'?ctl+' '+label:label+ctl)+'</label>'}).join('')+'</fieldset>')
if(title.startsWith('Monthly'))add($('groups'),'<output class="eyebrow" id="pay"></output>')}
function pay(){
const amount=k=>Math.round(Number(field(k).value)*100)
let gross=['basic','hra','da','other'].reduce((a,k)=>a+amount(k),0),net=gross-amount('deductions')
const fmt=v=>'₹'+(v/100).toLocaleString('en-IN')
$('pay').textContent='Gross '+fmt(gross)+' · Net '+fmt(net)+' · Monthly cost '+fmt(gross+amount('employer'))
return net}
form.oninput=pay
function edit(emp){
editing=emp;form.reset()
for(let el of form.elements)if(el.name&&emp&&Object.hasOwn(emp,el.name)){if(el.type==='checkbox')el.checked=!!emp[el.name];else el.value=emp[el.name]??''}
field('id').readOnly=!!emp
$('editor').hidden=false;$('directory').hidden=true;$('newEmp').hidden=true
$('editTitle').textContent=emp?'Edit profile · '+emp.name:'New employee'
pay();$('editor').scrollIntoView();field(emp?'name':'id').focus({preventScroll:true})}
function closeEdit(){editing=null;form.reset();$('editor').hidden=true;$('directory').hidden=false;$('newEmp').hidden=false}
$('cancel').onclick=closeEdit
$('quick').onclick=()=>{nav('employees').click();if($('editor').hidden)edit(null)}
$('newEmp').onclick=()=>edit(null)
form.onsubmit=ev=>{
ev.preventDefault()
let v=fields(form)
for(let k in v)v[k]=v[k].trim()
for(let el of form.elements)if(el.type==='checkbox')v[el.name]=el.checked
if(!v.id||!v.name||!v.dept||!v.designation)return alert('Complete the required fields.')
if(data.employees.some(e=>e!==editing&&e.id.toLowerCase()===v.id.toLowerCase()))return alert('Employee ID already exists')
if(v.dob&&v.dob>=v.doj||v.exit&&v.exit<v.doj||v.state==='Exited'&&!v.exit||v.exit&&v.state==='Active')return alert('Check birth, joining and exit dates and employment status.')
if(pay()<0)return alert('Deductions cannot exceed gross pay.')
if(editing)Object.assign(editing,v);else data.employees.push(v)
closeEdit();for(let k of ['empSearch','dep','siteFilter','stateFilter','unitFilter'])$(k).value=''
save();render()}
function directory(){
let q=$('empSearch').value.toLowerCase().trim(),rows=$('empRows');rows.replaceChildren()
for(let e of data.employees){
let selected=$('unitFilter').value
if(selected && selected!==(e.unitCode||'-'))continue
let state=e.state||'Active'
if(['dept','site','state'].some((k,i)=>{let s=$(['dep','siteFilter','stateFilter'][i]).value;return s&&s!==(k==='state'?state:e[k])})||![e.id,e.name,e.dept,e.designation,e.location].some(x=>String(x||'').toLowerCase().includes(q)))continue
let tr=rows.insertRow()
for(let [a,b] of [[e.name,e.id],[e.dept,e.designation],[unitOf(e)?.company||e.site||'Unassigned',unitOf(e)?.unit||e.location]]){let c=td(tr,a),s=document.createElement('small');s.textContent=b||'';c.append(s)}
td(tr,e.doj);td(tr,state);btn(tr,'View / edit',()=>edit(e))}
$('employeeCount').textContent=rows.rows.length+' of '+data.employees.length+' employees'+(!rows.rows.length?' · No matching records':'')}
for(let k of ['empSearch','dep','siteFilter','stateFilter'])$(k).oninput=directory
function line(id,label,val,late=false){
let row=document.createElement('div');row.className='line'
let a=document.createElement('span'),b=document.createElement('small');a.textContent=label;b.textContent=val;if(late)b.className='late';row.append(a,b);$(id).append(row)}
function bar(id,label,n,total){line(id,label,n);let p=document.createElement('progress');p.max=total||1;p.value=n;p.setAttribute('aria-label',label);$(id).append(p)}
add(document.head,`<style>
#work{max-width:1500px;display:grid;grid-template-columns:222px minmax(0,1fr);gap:14px 28px;align-items:start;padding:24px 3%}
header{padding:16px 3%}#work section,#sync{grid-column:2;min-width:0}#sync{margin:0}#work section{grid-row:2}
.tabs{grid-row:1/4;grid-column:1;display:flex;flex-direction:column;background:#102e42;padding:18px 12px;border-radius:19px;position:sticky;top:16px;min-height:75vh}
.tabs:before,.tabs:after{content:'WORKSPACE';letter-spacing:2px;font-size:10px;font-weight:700;color:#9cb9c9;padding:10px 13px}
.tabs:after{content:'OWNER  /  PILOT';margin-top:auto}
.tabs button{display:flex;align-items:center;gap:10px;background:none;color:#dae9f4;text-align:left;padding:14px 11px}
.tabs button:hover{background:#20475c}.tabs button.active{background:#aff2dd;color:#0d3940}
.tabs svg{width:19px;height:19px;flex:none}
#companies .panel,#bulk .panel{margin-top:14px}
#units{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:12px}
#units article{overflow-wrap:anywhere}#units h2{margin:10px 0}.notice{padding:14px;background:#e8f2fb;border-radius:12px;font-size:14px;line-height:1.55}
#preview{max-height:380px;overflow:auto;margin:12px 0}#preview th{position:sticky;top:0}button:disabled{opacity:.5;cursor:default}
#errors{color:#983525;white-space:pre-line;overflow-wrap:anywhere;max-height:180px;overflow:auto}
#work .panel{min-width:0}.hero h1{letter-spacing:-.7px}#work h1{margin:6px 0}
@media(max-width:970px){#work{display:block;padding:14px}.tabs{position:static;display:grid;grid-template-columns:repeat(3,1fr);min-height:0;padding:6px;gap:4px;border-radius:14px;margin:12px 0}.tabs:before,.tabs:after{display:none}.tabs button{flex-direction:column;padding:10px 1px;font-size:12px;gap:5px;text-align:center}.tabs svg{width:18px;height:18px}}
@media(min-width:971px) and (max-width:1150px){.cards{grid-template-columns:1fr 1fr}}
</style>`)
const menu=document.querySelector('.tabs')
add(menu,'<button data-tab="companies">Company Master</button><button data-tab="bulk">Excel Import</button>')
menu.insertBefore(nav('companies'),nav('employees'))
const icons={dashboard:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',companies:'M2 21h20M5 21V3h10v18M15 9h5v12M8 7h4M8 11h4M8 15h4',employees:'M16 21v-2a6 6 0 0 0-12 0v2M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M18 5q5 3 0 6M19 14q3 1 3 6',attendance:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M8 15l3 3 5-5',tasks:'M3 6l2 2 4-5M12 6h9M3 15l2 2 4-5M12 15h9',bulk:'M12 16V3M6 9l6-6 6 6M3 15v6h18v-6'}
add($('work'),`<section id="companies" hidden><small class="eyebrow">Organisation</small><h1>Company Master</h1>
<p class="muted">Create one record per company and unit. All units share this owner workspace. Use fictional data only.</p>
<div class="panel"><h2 id="unitTitle">Add a company or unit</h2><form id="unitForm">
<label>Company name<input required name="company" maxlength="100" list="names"></label><datalist id="names"></datalist>
<label>Unit / branch name<input name="unit" required maxlength="90"></label>
<label>Unit code (letters, digits, _) <input name="code" required pattern="[a-zA-Z0-9_]{1,20}" placeholder="PLANT01"></label>
<label>Workplace<select name="type"><option>Plant</option><option>Corporate</option><option>Branch</option><option>Other</option></select></label>
<label>City<input name="city" maxlength="80"></label><label>Address<input name="office" maxlength="180"></label>
<button class="primary">Save unit</button><button type="button" class="secondary" id="undoUnit" hidden>Cancel</button></form></div>
<div id="units"></div></section>
<section id="bulk" hidden><small class="eyebrow">Employee master</small><h1>Excel bulk import</h1>
<div class="panel"><h2>1 · Prepare your spreadsheet</h2><p class="notice">Pilot workspace · Fictional employees only. Use the single sheet in the template with its original headings. Enter dates as YYYY-MM-DD and monthly amounts in INR. Unit code is optional. No formulas or additional columns.</p>
<button class="secondary" id="template">↓ Download Excel template</button></div>
<div class="panel"><h2>2 · Review new employees</h2><label>Excel workbook (.xlsx) · Up to 500 rows and 2 MB<input type="file" id="book" accept=".xlsx"></label><p id="summary" role="status"></p><div id="errors" role="alert"></div><div id="preview"></div><button disabled class="primary" id="apply">Import employees</button> <button class="secondary" id="resetBook">Clear</button></div></section>`)
for(let b of menu.querySelectorAll('button')){
 b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[b.dataset.tab]+'"/></svg>')
 b.onclick=()=>{for(let t of menu.querySelectorAll('button'))t.classList.toggle('active',t===b)
 for(let s of document.querySelectorAll('main section'))s.hidden=s.id!==b.dataset.tab
 render();window.scrollTo(0,0)}
}
$('groups').insertAdjacentHTML('afterbegin','<label>Company / unit<select name="unitCode" id="unitPick"></select></label>')
add(document.querySelector('.filters'),'<select id="unitFilter" aria-label="Company or unit"></select>')
const units=()=>data.units||[],unitOf=e=>units().find(u=>u.code===e.unitCode),unitName=u=>u.company+' · '+u.unit+' ('+u.code+')'
let editingUnit=null
const uf=$('unitForm')
function resetUnit(){editingUnit=null;uf.reset();uf.elements.code.readOnly=false;$('undoUnit').hidden=true;$('unitTitle').textContent='Add a company or unit'}
$('undoUnit').onclick=resetUnit
function companyView(){
 for(let id of ['unitPick','unitFilter']){
 let sel=$(id),prev=sel.value;sel.replaceChildren(new Option(id==='unitPick'?'Unassigned':'All companies & units',''))
 if(id==='unitFilter')sel.add(new Option('Unassigned','-'))
 for(let u of units())sel.add(new Option(unitName(u),u.code))
 sel.value=prev;if(sel.selectedIndex<0)sel.selectedIndex=0}
 $('units').replaceChildren();$('names').replaceChildren()
 for(let name of new Set(units().map(u=>u.company)))$('names').append(new Option(name,name))
 if(!units().length)line('units','No units yet. Existing employees remain unassigned.','')
 for(let u of units()){
 let card=document.createElement('article');card.className='panel'
 add(card,'<small class="eyebrow"></small><h2></h2><div></div><p class="muted"></p><button class="secondary">Edit unit</button> <button class="secondary">Employees</button>')
 let [tag,h,sub,p,editBtn,people]=card.children
 tag.textContent=u.code+' · '+u.type;h.textContent=u.company;sub.textContent=[u.unit,u.city,u.office].filter(Boolean).join(' · ')
 p.textContent=data.employees.filter(e=>e.unitCode===u.code&&active(e)).length+' active employees'
 editBtn.onclick=()=>{editingUnit=u;for(let el of uf.elements)if(el.name)el.value=u[el.name]||''
 uf.elements.code.readOnly=true;$('undoUnit').hidden=false;$('unitTitle').textContent='Edit unit';uf.scrollIntoView()}
 people.onclick=()=>{if(!$('editor').hidden)return alert('Finish or cancel the open employee profile first.')
 nav('employees').click();for(let id of ['empSearch','dep','siteFilter','stateFilter'])$(id).value='';$('unitFilter').value=u.code;directory()}
 $('units').append(card)}
}
function setSite(v){let u=unitOf(v);if(u){v.site=u.type==='Branch'?'Other':u.type;v.location=u.city||v.location||''}return v}
$('unitPick').onchange=()=>{let v=setSite(fields(form));field('site').value=v.site;field('location').value=v.location}
$('unitFilter').onchange=directory
uf.onsubmit=ev=>{
 ev.preventDefault();let v=fields(uf);for(let k in v)v[k]=v[k].trim()
 v.code=v.code.toUpperCase()
 if(!v.company||!v.unit||units().some(u=>u!==editingUnit&&(u.code===v.code||(u.company.toLowerCase()===v.company.toLowerCase()&&u.unit.toLowerCase()===v.unit.toLowerCase()))))return alert('Enter unique company and unit details with a unique code.')
 if(editingUnit)Object.assign(editingUnit,v);else(data.units??=[]).push(v)
 resetUnit();clearBook();save();render()}
const cols=['id','name','dept','designation','doj','unitCode','email','mobile','manager','grade','shift','basic','hra','da','other','deductions','employer']
const titles=['Employee ID*','Full name*','Department*','Designation*','Joining date*','Unit code','Work email','Mobile','Reporting manager','Grade','Shift','Basic','HRA','DA','Other allowances','Deductions','Employer contributions']
$('template').onclick=()=>{let a=document.createElement('a');a.download='PeoplePro-Employees.xlsx';a.href=URL.createObjectURL(new Blob([Uint8Array.from(atob('UEsDBBQAAAAIAMGznF1Gx01IlQAAAM0AAAAQAAAAZG9jUHJvcHMvYXBwLnhtbE3PTQvCMAwG4L9SdreZih6kDkQ9ip68zy51hbYpbYT67+0EP255ecgboi6JIia2mEXxLuRtMzLHDUDWI/o+y8qhiqHke64x3YGMsRoPpB8eA8OibdeAhTEMOMzit7Dp1C5GZ3XPlkJ3sjpRJsPiWDQ6sScfq9wcChDneiU+ixNLOZcrBf+LU8sVU57mym/8ZAW/B7oXUEsDBBQAAAAIAMGznF3UYntx7gAAACsCAAARAAAAZG9jUHJvcHMvY29yZS54bWzNks9KxDAQh19Fcm+nTWGR0M1F8aQguKB4C8nsbrD5QzLS7tub1t0uog/gMTO/fPMNTK+j0CHhcwoRE1nMN5MbfBY6btmRKAqArI/oVK5LwpfmPiSnqDzTAaLSH+qAwJtmAw5JGUUKZmAVVyKTvdFCJ1QU0hlv9IqPn2lYYEYDDujQU4a2boHJeWI8TUMPV8AMI0wufxfQrMSl+id26QA7J6ds19Q4jvXYLbmyQwtvT48vy7qV9ZmU11h+ZSvoFHHLLpNfu7v73QOTvOGbquUVv91xLrpGNN377PrD7yrsgrF7+4+NL4Kyh193Ib8AUEsDBBQAAAAIAMGznF2ZXJwjEAYAAJwnAAATAAAAeGwvdGhlbWUvdGhlbWUxLnhtbO1aW3PaOBR+76/QeGf2bQvGNoG2tBNzaXbbtJmE7U4fhRFYjWx5ZJGEf79HNhDLlg3tkk26mzwELOn7zkVH5+g4efPuLmLohoiU8nhg2S/b1ru3L97gVzIkEUEwGaev8MAKpUxetVppAMM4fckTEsPcgosIS3gUy9Zc4FsaLyPW6rTb3VaEaWyhGEdkYH1eLGhA0FRRWm9fILTlHzP4FctUjWWjARNXQSa5iLTy+WzF/NrePmXP6TodMoFuMBtYIH/Ob6fkTlqI4VTCxMBqZz9Wa8fR0kiAgsl9lAW6Sfaj0xUIMg07Op1YznZ89sTtn4zK2nQ0bRrg4/F4OLbL0otwHATgUbuewp30bL+kQQm0o2nQZNj22q6RpqqNU0/T933f65tonAqNW0/Ta3fd046Jxq3QeA2+8U+Hw66JxqvQdOtpJif9rmuk6RZoQkbj63oSFbXlQNMgAFhwdtbM0gOWXin6dZQa2R273UFc8FjuOYkR/sbFBNZp0hmWNEZynZAFDgA3xNFMUHyvQbaK4MKS0lyQ1s8ptVAaCJrIgfVHgiHF3K/99Ze7yaQzep19Os5rlH9pqwGn7bubz5P8c+jkn6eT101CznC8LAnx+yNbYYcnbjsTcjocZ0J8z/b2kaUlMs/v+QrrTjxnH1aWsF3Pz+SejHIju932WH32T0duI9epwLMi15RGJEWfyC265BE4tUkNMhM/CJ2GmGpQHAKkCTGWoYb4tMasEeATfbe+CMjfjYj3q2+aPVehWEnahPgQRhrinHPmc9Fs+welRtH2Vbzco5dYFQGXGN80qjUsxdZ4lcDxrZw8HRMSzZQLBkGGlyQmEqk5fk1IE/4rpdr+nNNA8JQvJPpKkY9psyOndCbN6DMawUavG3WHaNI8ev4F+Zw1ChyRGx0CZxuzRiGEabvwHq8kjpqtwhErQj5iGTYacrUWgbZxqYRgWhLG0XhO0rQR/FmsNZM+YMjszZF1ztaRDhGSXjdCPmLOi5ARvx6GOEqa7aJxWAT9nl7DScHogstm/bh+htUzbCyO90fUF0rkDyanP+kyNAejmlkJvYRWap+qhzQ+qB4yCgXxuR4+5Xp4CjeWxrxQroJ7Af/R2jfCq/iCwDl/Ln3Ppe+59D2h0rc3I31nwdOLW95GblvE+64x2tc0LihjV3LNyMdUr5Mp2DmfwOz9aD6e8e362SSEr5pZLSMWkEuBs0EkuPyLyvAqxAnoZFslCctU02U3ihKeQhtu6VP1SpXX5a+5KLg8W+Tpr6F0PizP+Txf57TNCzNDt3JL6raUvrUmOEr0scxwTh7LDDtnPJIdtnegHTX79l125COlMFOXQ7gaQr4Dbbqd3Do4npiRuQrTUpBvw/npxXga4jnZBLl9mFdt59jR0fvnwVGwo+88lh3HiPKiIe6hhpjPw0OHeXtfmGeVxlA0FG1srCQsRrdguNfxLBTgZGAtoAeDr1EC8lJVYDFbxgMrkKJ8TIxF6HDnl1xf49GS49umZbVuryl3GW0iUjnCaZgTZ6vK3mWxwVUdz1Vb8rC+aj20FU7P/lmtyJ8MEU4WCxJIY5QXpkqi8xlTvucrScRVOL9FM7YSlxi84+bHcU5TuBJ2tg8CMrm7Oal6ZTFnpvLfLQwJLFuIWRLiTV3t1eebnK56Inb6l3fBYPL9cMlHD+U751/0XUOufvbd4/pukztITJx5xREBdEUCI5UcBhYXMuRQ7pKQBhMBzZTJRPACgmSmHICY+gu98gy5KRXOrT45f0Usg4ZOXtIlEhSKsAwFIRdy4+/vk2p3jNf6LIFthFQyZNUXykOJwT0zckPYVCXzrtomC4Xb4lTNuxq+JmBLw3punS0n/9te1D20Fz1G86OZ4B6zh3OberjCRaz/WNYe+TLfOXDbOt4DXuYTLEOkfsF9ioqAEativrqvT/klnDu0e/GBIJv81tuk9t3gDHzUq1qlZCsRP0sHfB+SBmOMW/Q0X48UYq2msa3G2jEMeYBY8wyhZjjfh0WaGjPVi6w5jQpvQdVA5T/b1A1o9g00HJEFXjGZtjaj5E4KPNz+7w2wwsSO4e2LvwFQSwMEFAAAAAgAwbOcXSKjqC3cAgAAmwoAABgAAAB4bC93b3Jrc2hlZXRzL3NoZWV0MS54bWydltty2jAQhl9F48texNg5QDLATAI5NmkImTTXwl5AE1lyJVFCn74rWfZkGsWMewOWtN/uSv692uFWqje9BjDkveBCj6K1MeVZHOtsDQXVB7IEgStLqQpqcKhWsS4V0NxBBY/TXu8kLigT0Xjo5mZqPJQbw5mAmSJ6UxRU7S6Ay+0oSqJ6Ys5Wa2Mn4vGwpCt4BvNSzhSO4sZLzgoQmklBFCxH0Xly9uTsncFPBlv94ZnYnSykfLOD23wU9SLrWQB5fy45w1hpRHb+EfMwsryHpZkA56Nogms0M+w3zJAYRQtpjCxcjpixoQbnlkr+AeHiAwc0xrxKZ42uKtPAWuXJRvp61cepEqgSOrcn9ctvO2pOxe7t43N9AFfu9eBxL6iGieSvLDfrUTSISA5LuuFmLrc34I/82PrLJNful2wr27QXkWyjMR0P2wzMjoN7Kpio/um7f2nd0NSjaXf00KOH3dEjjx51R489etwdPfHoSXe079F+d3Tg0cG/aLoXPfXoafeoSa/WRO8/4EZQHRSV1nAtqaSDphq4FlXSQVUNXMsq+aSrZD9cCyvpoKwGrqWVfNJWfz9ciytx6oqrCuDKx5QaOh4quSXKkbZMpIPaY1M4sKBm1sIVJ/dh4iwTttI/G4WrDB2a8WVRcrkDILfTb8PYYCg7H2eevminrzacE0ELCLGTdnYKJVUGLw0Tgqf7YM1WgtrqHKIv2+k7yQQTK5LjXRHCryr86Av8RTBDMplDAL1uR1/x3iN4VzMeYG/a2Qe5YDwU87adm0MplbH7LajA21sFXNy1u7hWNLjb7+3Y85otTQC7b8cuqGZZAHtox27m5wHoRzs0DTGP7cyjWYMilGOXREUGOuBhticq5BvXWoTYp3bWf7EKFSiMYotNwE+M5aFuPap6Ydu2B6pWTGjCscHBluugj+VNVeWiGmBv5EpK1elU1QW7R1DWANeXUpp6YKtS04+O/wJQSwMEFAAAAAgAwbOcXauaP0ieAgAASQwAAA0AAAB4bC9zdHlsZXMueG1s3VfBjpswEP0VxAeUAFkaqiSHol2pUluttHvo1QSTWDI2NWaV9OvrsQmQjWfVbpVLQQF7nt+b8XhslHWnT5w+HSjVwbHhotuEB63bT1HU7Q60Id0H2VJhkFqqhmjTVfuoaxUlVQekhkfJYpFFDWEi3K5F3zw0ugt2shd6Ey7CaLuupZgsSegMZihpaPBC+CYsCGelYnYsaRg/OXMChp3kUgXahEI3YQyW7peDY9eDKAedhgmpwBg5D+5ZDsMnNbUvTWiLB3vNxttXZ3iM8zHgZegM23VLtKZKPJiO5VjjFRQM7edTayLeK3KKk7vwjwmd5KwCl/tiHusiz+6zj1ZmRv1H0XiR3C8TVNS+TDpKqSqqxoTE4dm0XXNaa0NXbH+At5ZtBKDWsjGNipG9FMRm68wYGkZ2Rzl/guL7UV9oH+vAVdGXCgoogEU5N01AQ9PJuA7oz9Wc9kz27l2yQctepP7cm9kI2//ZS00fFa3Z0faP9ej/Qn2Z31b+puqz1MSTenJT9fT96tGw1LN6uqim0RrAebMJv8MxxieJoOwZ10wMvQOrKiquisrIa1Kac/JC34yvaE16rp9HcBNO7W+0Yn2Tj6MeYVrDqKn9FTZPnI3Hk/HFREWPtCqGrtmul4eBvYDwGpmOtGsE4zjMjwCG+cEiwDiOhfn5n+azQufjMCy2lRdZoZwVynEsH1LYG/Pj5+Tm8s80z9M0y7CMFoU3ggLLW5bBz6+GxQYMzA94+rtc46uNV8jbdYCt6VsVgs0Ur0RspniuAfHnDRh57l9tzA8wsFXAagf8+/1ATfk5aQqrisWG7WAcyXMMgVr012iWIdnJ4PavD7ZL0jTP/Qhg/gjSFENgN+IIFgHEgCFpar+Dr75H0fk7FU1/Hra/AVBLAwQUAAAACADBs5xdl4q7HMAAAAATAgAACwAAAF9yZWxzLy5yZWxznZK5bsMwDEB/xdCeMAfQIYgzZfEWBPkBVqIP2BIFikWdv6/apXGQCxl5PTwS3B5pQO04pLaLqRj9EFJpWtW4AUi2JY9pzpFCrtQsHjWH0kBE22NDsFosPkAuGWa3vWQWp3OkV4hc152lPdsvT0FvgK86THFCaUhLMw7wzdJ/MvfzDDVF5UojlVsaeNPl/nbgSdGhIlgWmkXJ06IdpX8dx/aQ0+mvYyK0elvo+XFoVAqO3GMljHFitP41gskP7H4AUEsDBBQAAAAIAMGznF3hj25TNwEAACYCAAAPAAAAeGwvd29ya2Jvb2sueG1sjVHLbsIwEPyVyB/QBNQiFZFeSh9IVYtKxd0kG7LC9kbrDRS+vptEUZF66cme2dV4Zrw4ER92RIfk27sQc1OLNPM0jUUN3sYbaiDopCL2VhTyPo0Ngy1jDSDepdMsm6XeYjAPi1Frzek1IIFCkIKSHbFFOMXfeQeTI0bcoUM556a/OzCJx4AeL1DmJjNJrOn0SowXCmLdpmByLjeTYbAFFiz+0JvO5JfdxZ4Ru/u0aiQ3s0wFK+Qo/Uavb9XjEXR5QK3QMzoBXlqBF6a2wbDvZDRFehWj72E8hxLn/J8aqaqwgCUVrYcgQ48MrjMYYo1NNEmwHnLz5BtHZ4DYZdJHVuWQT9TYVVs8Rx3wqhwsjr5KqDBA+a5SUXntqFhz0h29zvT2bnKvXbTOPSr3Ed7IlmPM8YsefgBQSwMEFAAAAAgAwbOcXSQem6KtAAAA+AEAABoAAAB4bC9fcmVscy93b3JrYm9vay54bWwucmVsc7WRPQ6DMAyFrxLlADVQqUMFTF1YKy4QBfMjEhLFrgq3L4UBkDp0YbKeLX/vyU6faBR3bqC28yRGawbKZMvs7wCkW7SKLs7jME9qF6ziWYYGvNK9ahCSKLpB2DNknu6Zopw8/kN0dd1pfDj9sjjwDzC8XeipRWQpShUa5EzCaLY2wVLiy0yWoqgyGYoqlnBaIOLJIG1pVn2wT06053kXN/dFrs3jCa7fDHB4dP4BUEsDBBQAAAAIAMGznF1lkHmSGQEAAM8DAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbK2TTU7DMBCFrxJlWyUuLFigphtgC11wAWNPGqv+k2da0tszTtpKoBIVhU2seN68z56XrN6PEbDonfXYlB1RfBQCVQdOYh0ieK60ITlJ/Jq2Ikq1k1sQ98vlg1DBE3iqKHuU69UztHJvqXjpeRtN8E2ZwGJZPI3CzGpKGaM1ShLXxcHrH5TqRKi5c9BgZyIuWFCKq4Rc+R1w6ns7QEpGQ7GRiV6lY5XorUA6WsB62uLKGUPbGgU6qL3jlhpjAqmxAyBn69F0MU0mnjCMz7vZ/MFmCsjKTQoRObEEf8edI8ndVWQjSGSmr3ghsvXs+0FOW4O+kc3j/QxpN+SBYljmz/h7xhf/G87xEcLuvz+xvNZOGn/mi+E/Xn8BUEsBAhQDFAAAAAgAwbOcXUbHTUiVAAAAzQAAABAAAAAAAAAAAAAAAIABAAAAAGRvY1Byb3BzL2FwcC54bWxQSwECFAMUAAAACADBs5xd1GJ7ce4AAAArAgAAEQAAAAAAAAAAAAAAgAHDAAAAZG9jUHJvcHMvY29yZS54bWxQSwECFAMUAAAACADBs5xdmVycIxAGAACcJwAAEwAAAAAAAAAAAAAAgAHgAQAAeGwvdGhlbWUvdGhlbWUxLnhtbFBLAQIUAxQAAAAIAMGznF0io6gt3AIAAJsKAAAYAAAAAAAAAAAAAACAgSEIAAB4bC93b3Jrc2hlZXRzL3NoZWV0MS54bWxQSwECFAMUAAAACADBs5xdq5o/SJ4CAABJDAAADQAAAAAAAAAAAAAAgAEzCwAAeGwvc3R5bGVzLnhtbFBLAQIUAxQAAAAIAMGznF2XirscwAAAABMCAAALAAAAAAAAAAAAAACAAfwNAABfcmVscy8ucmVsc1BLAQIUAxQAAAAIAMGznF3hj25TNwEAACYCAAAPAAAAAAAAAAAAAACAAeUOAAB4bC93b3JrYm9vay54bWxQSwECFAMUAAAACADBs5xdJB6boq0AAAD4AQAAGgAAAAAAAAAAAAAAgAFJEAAAeGwvX3JlbHMvd29ya2Jvb2sueG1sLnJlbHNQSwECFAMUAAAACADBs5xdZZB5khkBAADPAwAAEwAAAAAAAAAAAAAAgAEuEQAAW0NvbnRlbnRfVHlwZXNdLnhtbFBLBQYAAAAACQAJAD4CAAB4EgAAAAA='),c=>c.charCodeAt(0))],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
let staged=[],batch=0
function clearBook(){
 batch++;staged=[];$('apply').disabled=true;$('book').value='';$('preview').replaceChildren();$('summary').textContent='';$('errors').textContent=''}
$('resetBook').onclick=clearBook
const fold=x=>x.trim().toLowerCase()
function validateBatch(list){
 let ids=new Set(data.employees.map(e=>fold(e.id))),issues=[]
 for(let [n,e] of list){
 let err=[]
 for(let [i,k] of cols.entries()){
 let v=e[k]
 if(i<5&&!v)err.push(titles[i]+' required')
 if(k==='unitCode'){if(v&&!unitOf(e))err.push('unknown unit code');continue}
 let ctl=field(k)
 if(v.length>(ctl.maxLength>0?ctl.maxLength:180))err.push(titles[i]+' too long')
 if(ctl.type==='number'&&v&&(!/^\d{1,8}(\.\d{1,2})?$/.test(v)||+v>99999999))err.push('invalid '+titles[i])
 }
 if(ids.has(fold(e.id)))err.push('duplicate ID '+e.id)
 ids.add(fold(e.id))
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.doj)||isNaN(Date.parse(e.doj))||new Date(e.doj).toISOString().slice(0,10)!==e.doj)err.push('invalid joining date')
 if(e.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.email))err.push('invalid email')
 if(+e.deductions>+e.basic + +e.hra + +e.da + +e.other+0.0001)err.push('deductions exceed gross')
 if(err.length)issues.push('Row '+n+' · '+err.join(', '))}
 if(list.length+data.employees.length>=10000)issues.push('Workspace employee limit reached')
 return issues}
function readSheet(bytes){
 let total=0
 const files=fflate.unzipSync(bytes,{filter:f=>{
 if(!/^xl\/(workbook|sharedStrings|worksheets\/sheet1)\.xml$/.test(f.name))return false
 if(!f.originalSize||f.originalSize>2000000||(total+=f.originalSize)>6000000)throw Error('Workbook too large. Use a fresh template.')
 return true}})
 function xml(name){
 let b=files['xl/'+name+'.xml'];if(!b)throw Error('Please use the downloaded Excel template.')
 let raw=new TextDecoder().decode(b)
 if(/<!DOCTYPE|<!ENTITY/i.test(raw))throw Error('Unsupported workbook')
 let doc=new DOMParser().parseFromString(raw,'application/xml')
 if(doc.querySelector('parsererror'))throw Error('Invalid Excel workbook')
 return doc}
 const all=(x,k)=>Array.from(x.getElementsByTagNameNS('*',k))
 let wb=xml('workbook')
 if(all(wb,'sheet').length!==1||/^(1|true)$/.test(all(wb,'workbookPr')[0]?.getAttribute('date1904')))throw Error('Use the original single-sheet template.')
 const rich=x=>all(x,'t').map(t=>t.textContent).join('')
 let ss=files['xl/sharedStrings.xml']?all(xml('sharedStrings'),'si').map(rich):[],sheet=xml('worksheets/sheet1'),list=[],header=false
 for(let row of all(sheet,'row')){
 let n=Number(row.getAttribute('r')),e=Object.fromEntries(cols.map(k=>[k,'']))
 for(let c of all(row,'c')){
 let r=c.getAttribute('r'),type=c.getAttribute('t')
 if(all(c,'f').length||type==='e')throw Error('Remove formulas or errors at '+r)
 let val=all(c,'v')[0]?.textContent||''
 if(type==='inlineStr')val=rich(c)
 if(type==='s')val=ss[Number(val)]??''
 if(!val.trim())continue
 if(!/^[A-Q][0-9]+$/.test(r))throw Error('Unexpected column at '+r)
 let k=cols[r.charCodeAt(0)-65]
 if(k==='doj'&&/^\d{1,6}$/.test(val)&&Number(val)>60)val=new Date((+val-25569)*86400000).toISOString().slice(0,10)
 e[k]=val.trim()}
 if(n===1){header=cols.every((k,i)=>e[k]===titles[i]);continue}
 if(!Object.values(e).some(Boolean))continue
 e.unitCode=e.unitCode.toUpperCase();e.state='Active';list.push([n,e])
 if(list.length>500)throw Error('Maximum 500 employees per file.')}
 if(!header||!list.length)throw Error('Keep the original headers and fill in at least one employee.')
 return list}
$('book').onchange=async ev=>{
 const file=ev.target.files[0];clearBook();let current=batch;if(!file)return
 try{
 if(!/\.xlsx$/i.test(file.name)||file.size>2000000)throw Error('Choose an .xlsx file up to 2 MB.')
 let bytes=new Uint8Array(await file.arrayBuffer());if(current!==batch)return
 let list=readSheet(bytes),issues=validateBatch(list)
 $('summary').textContent=file.name+' · '+list.length+' employees · '+(issues.length?'Fix errors and reselect the file':'Ready for review')
 $('errors').textContent=issues.join('\n')
 let table=document.createElement('table'),head=table.createTHead().insertRow()
 for(let label of ['Row',...titles]){let th=document.createElement('th');th.textContent=label;head.append(th)}
 let body=table.createTBody()
 for(let [n,e] of list){let r=body.insertRow();td(r,n);for(let k of cols)td(r,e[k])}
 $('preview').append(table)
 if(!issues.length){staged=list;$('apply').disabled=false}
 }catch(err){$('errors').textContent=err.message||'Unable to read workbook.'}}
$('apply').onclick=()=>{
 if(!staged.length)return
 let issues=validateBatch(staged);if(issues.length){$('errors').textContent=issues.join('\n');$('apply').disabled=true;return}
 if(!$('editor').hidden)return alert('Finish or cancel the open employee profile before importing.')
 if(!confirm('Add '+staged.length+' new employees to this workspace? Existing records will be retained.'))return
 let n=staged.length;data.employees.push(...staged.map(([,e])=>setSite(e)));clearBook();save();render();$('summary').textContent=n+' employees added. Check the save status above.'}

const ops=[['leaves','Leave','M4 13a8 8 0 1 1 16 0H4M12 13v6q-1 4-4 0M12 3V1'],['punch','Punch Import','M12 3a9 9 0 1 0 .01 0M12 7v6l4 2'],['salary','Payroll','M5 4h14M5 8h14M7 4c9 0 9 9 0 9l8 8']]
for(let [k,label,path] of ops){
 add(menu,'<button data-tab="'+k+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="'+path+'"/></svg>'+label+'</button>')
 nav(k).onclick=()=>{for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===nav(k))
 for(let s of document.querySelectorAll('main section'))s.hidden=s.id!==k
 render();window.scrollTo(0,0)}
}
add(document.head,'<style>.tabs{max-height:95vh;overflow:auto}.opsNote{font-size:14px;color:#526777;line-height:1.6}.opsSum{display:flex;gap:18px;flex-wrap:wrap;margin:16px 0;color:#10695f;font-weight:650}.opsScroll{overflow:auto;max-height:440px}.opsScroll th{position:sticky;top:0}.opsScroll td{white-space:nowrap;max-width:none}.opsScroll button{margin:3px}#salary input{max-width:200px}#payBody input{width:78px}#payBody input:invalid{border:2px solid #bb352f}@media(max-width:970px){.tabs{max-height:none}}</style>')
add($('work'),`
<section id="leaves" hidden><small class="eyebrow">Time off</small><h1>Leave register</h1>
<div class="panel"><form id="leaveEntry"><label>Employee<select required id="leaveEmp" name="employeeId"></select></label><label>Type<select name="kind"><option>CL</option><option>SL</option><option>PL</option><option value="CO">CO (Comp off)</option><option value="OD">OD (On duty)</option><option>Unpaid</option></select></label><label>From<input required name="start" type="date"></label><label>Through<input required name="end" type="date"></label><button class="primary">Add request</button></form>
<p class="opsNote">Owner entry · Full calendar days, including weekends, up to 90 days. Approval marks Leave only on unmarked dates. Cancel an approval here to release its dates. Approved paid days reduce the annual balance. Cancel to restore days.</p></div>
<div class="panel"><div id="leaveSum" class="opsSum"></div><div class="opsScroll"><table><thead><tr><th>Employee</th><th>Type</th><th>Dates</th><th>Days</th><th>Status</th><th>Review</th></tr></thead><tbody id="leaveBody"></tbody></table></div></div></section>
<section id="punch" hidden><small class="eyebrow">Attendance</small><h1>Biometric punch import</h1>
<div class="panel"><button id="samplePunch" class="secondary">↓ CSV template</button><p class="opsNote">Use the daily summary exported from your machine. One line per employee per day. Keep the template headers. Enter dates as YYYY-MM-DD and times as HH:MM (24-hour IST). For night shifts use the shift start date and add +1 after the next-day out time, e.g. 22:00,06:00+1. Both times are required. No biometric images or identifiers beyond employee ID.</p>
<label>CSV · 2 MB maximum · 2,000 rows<input type="file" id="punchFile" accept=".csv,text/csv"></label>
<p id="punchMsg" role="status"></p><div class="opsScroll"><table><thead><tr><th>Employee ID</th><th>Date</th><th>In</th><th>Out</th><th>Elapsed</th><th>Result</th></tr></thead><tbody id="punchBody"></tbody></table></div><p class="opsNote">Each valid row will mark Present. Existing attendance is protected. Resolve all errors before importing.</p><button id="commitPunch" class="primary" disabled>Import punches</button> <button id="discardPunch" class="secondary">Clear</button></div></section>
<section id="salary" hidden><small class="eyebrow">Planning only · INR</small><h1>Monthly payroll preview</h1>
<div class="panel"><div class="toolbar"><label>Salary month<input type="month" id="payMonth" required></label><button class="secondary" id="payExport">↓ Export draft CSV</button></div>
<p class="notice">For testing only. Active employees with a joining date in or before this month. Paid days start with Present, Holiday and Weekly Off entries plus approved CL, SL, PL, CO and OD. Review unmarked days and manually entered leave before using a draft.</p>
<p class="opsNote">Gross = current monthly earnings × paid days ÷ calendar days. Employee Master deductions apply unless adjusted in PF / ESIC. Select PF / ESIC per employee to estimate contributions. No new deduction until you apply settings. Verify the proposed rates and remove duplicates. No payments or statutory filing. Draft settings reset on month change, data update or sign-out.</p>
<div id="paySum" class="opsSum"></div><div class="opsScroll"><table><thead><tr><th>Employee</th><th>Unmarked</th><th>Leave to review</th><th>Paid days</th><th>Actions</th><th>Monthly gross</th><th>Earned gross</th><th>Deductions</th><th>Net draft</th><th>Employee share</th></tr></thead><tbody id="payBody"></tbody></table></div></div></section>`)
$('payMonth').value=today().slice(0,7)
const leaveList=()=>data.leaves||[],who=id=>data.employees.find(e=>e.id===id)
const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
const duration=r=>(Date.parse(r.end)-Date.parse(r.start))/86400000+1
const hits=(r,a)=>r.employeeId===a.employeeId&&r.start<=a.date&&r.end>=a.date
const leave26=(()=>{
const kinds=['SL','CL','PL','CO']
const panel=document.createElement('div')
panel.className='panel'
$('leaveSum').parentElement.before(panel)
panel.innerHTML=`<h2>Leave balance · days</h2>
<p>Choose the employee above. Opening on 1 January + posted credits − approved days in the selected calendar year. Future approvals reserve days. Cancellation releases them. Unpaid leave is excluded.</p>
<div class="filters"><label>Calendar year<input id="year26" type="number" min="1900" max="2200"></label><button id="csv26" class="secondary">Balance CSV</button></div>
<div class="opsScroll"><table><thead><tr><th>Type</th><th>Opening</th><th>Posted</th><th>Approved</th><th>Remaining</th></tr></thead><tbody id="rows26"></tbody></table></div>
<p id="note26" role="status"></p>
<details><summary>Set or correct opening days</summary><form id="open26"><label>Type<select id="kind26"><option>SL</option><option>CL</option><option>PL</option><option>CO</option></select></label><label>Opening days<input id="days26" type="number" min="0" max="9999" step="0.01" required></label><label>Approval reference<input id="ref26" maxlength="100" required></label><button class="primary">Save opening</button></form><p id="history26"></p></details>
<p class="opsNote">Enter the verified opening before this year’s credits and use. PL includes historical EL usage. Enter verified CO credits in the opening. OD does not reduce leave.</p>`
const year=$('year26'),emp=$('leaveEmp')
year.value=today().slice(0,4)
const opening=(id,y,k)=>(data.opening26||[]).findLast(x=>x.id===id&&x.year===y&&sessions29.base(x.kind)===k)
const round=n=>Math.round(n*100)/100
function values(id,y,k){
 const base=opening(id,y,k)?.days
 const i=kinds.indexOf(k)
 const earned=i===3?0:round((data.creditLog||[]).filter(x=>x.id===id&&x.month.slice(0,4)===y).reduce((n,x)=>n+x.rates[i],0))
 const from=y+'-01-01',to=y+'-12-31'
 const used=leaveList().filter(x=>x.employeeId===id&&sessions29.base(x.kind)===k&&x.status==='Approved'&&x.start<=to&&x.end>=from).reduce((n,x)=>n+sessions29.units(x.kind)*duration({start:x.start<from?from:x.start,end:x.end>to?to:x.end}),0)
 return [k,base??'Not set',earned,used,base==null?'Verify opening':round(base+earned-used)]
}
function draw(){
 const y=year.value,id=emp.value
 $('rows26').replaceChildren();$('history26').textContent=''
 const ok=!!who(id)&&/^[0-9]{4}$/.test(y)&&year.checkValidity()
 $('csv26').disabled=!ok
 if(!ok){$('note26').textContent='Select an employee and a valid year.';return}
 const rows=kinds.map(k=>values(id,y,k))
 for(const a of rows){const row=$('rows26').insertRow();for(const v of a)td(row,v);if(a[4]<0)row.style.color='#ab3030'}
 $('note26').textContent=id+' · '+y+(rows.some(a=>a[4]<0)?' · Negative balance. Review before further approvals.':'')
 $('history26').textContent=(data.opening26||[]).filter(x=>x.id===id&&x.year===y).slice(-8).reverse().map(x=>x.kind+' '+x.days+' · '+x.ref+' · '+x.at.slice(0,10)).join(' / ')
 $('csv26').onclick=()=>csvOut('Leave-balances-'+y,[['Employee','Year','Type','Opening','Posted','Approved','Remaining'],...rows.map(a=>[id,y,...a])])
}
emp.addEventListener('change',()=>{$('open26').reset();draw()})
year.oninput=()=>{$('open26').reset();draw()}
$('open26').onsubmit=async e=>{
 e.preventDefault()
 const id=emp.value,y=year.value,k=$('kind26').value,n=$('days26').valueAsNumber,ref=$('ref26').value.trim()
 if(!who(id)||!/^[0-9]{4}$/.test(y)||!year.checkValidity()||!ref)return alert('Check employee, year and reference.')
 if(code15.guard(y+'-01'))return
 if(!confirm(id+' · '+y+' · '+k+' opening '+(opening(id,y,k)?.days??'not set')+' → '+n+' days. Save?'))return
 ;(data.opening26??=[]).push({id,year:y,kind:k,days:n,ref,at:new Date().toISOString()})
 await save();$('open26').reset();draw()
}
function check(items){
 const totals=new Map()
 for(const l of items){
 if(['Unpaid','OD'].includes(sessions29.base(l.kind)))continue
 if(!kinds.includes(sessions29.base(l.kind)))return 'Unknown paid leave type'
 for(let i=0;i<duration(l);i++){
 const y=new Date(Date.parse(l.start)+86400000*i).toISOString().slice(0,4)
 const key=JSON.stringify([l.employeeId,y,sessions29.base(l.kind)])
 totals.set(key,(totals.get(key)||0)+sessions29.units(l.kind))
 }}
 for(const [key,count] of totals){
 const [id,y,k]=JSON.parse(key),left=values(id,y,k)[4]
 if(typeof left!=='number'||left<count)return id+' · '+y+' · '+k+' · '+left+' · requested '+count
 }
 return ''
}
return {draw,check}
})()
async function review(r,status,quick=false){
 if(['Approved','Cancelled'].includes(status)&&validDate(r.start)&&validDate(r.end))for(let i=0;i<Math.min(90,duration(r));i++)if(code15.guard(new Date(Date.parse(r.start)+86400000*i).toISOString()))return
 if(status==='Approved'){
 let e=who(r.employeeId)
 if(!e||!active(e)||e.doj>r.start||!validDate(r.start)||!validDate(r.end)||duration(r)>90||duration(r)<1)return alert('Check employee status and leave dates.')
 const balanceWarning=leave26.check([r]);if(balanceWarning&&!confirm(balanceWarning+". Continue with individual approval after manual verification?"))return
 let warning=policy13.leave(r)
 if(warning&&!confirm(warning+'. Record an HR exception and continue?'))return
 if(data.attendance.some(a=>hits(r,a)))return alert('Attendance already exists in this period. Review it first.')
 if(data.attendance.length+duration(r)>=100000)return alert('Attendance limit reached.')
 }
 if(!confirm('Set leave for '+r.employeeId+' to '+status+'?'))return
 if(status==='Approved')for(let i=0;i<duration(r);i++)data.attendance.push({employeeId:r.employeeId,date:new Date(Date.parse(r.start)+86400000*i).toISOString().slice(0,10),status:'Leave',leaveId:r.id})
 if(status==='Cancelled'&&data.attendance.some(a=>a.leaveId===r.id&&a.otherPresent29))return alert('Review and undo other-half attendance before cancelling.')
 if(status==='Cancelled')data.attendance=data.attendance.filter(a=>!(a.leaveId===r.id&&hits(r,a)&&a.status==='Leave'))
 if(status==='Approved'&&policy13.leave(r))r.policyException=policy13.leave(r)
 if(quick&&!leaveList().includes(r))(data.leaves??=[]).push(r)
 r.status=status;let previous=rev;await save();render();return rev===previous+1}
const lf29=$('leaveEntry').elements, pick29=sessions29.setup($('leaveEntry'),lf29.kind,lf29.start,lf29.end)
$('leaveEntry').onsubmit=ev=>{
 ev.preventDefault();let kind29=pick29(),r=fields(ev.target),e=who(r.employeeId);r.kind=kind29;if(!sessions29.valid(r.kind,r.start,r.end))return alert('Check session and date.')
 if(!e||!active(e)||r.start<e.doj||duration(r)<1||duration(r)>90)return alert('Choose 1–90 days from the joining date onwards.')
 if(leaveList().some(x=>['Pending','Approved'].includes(x.status)&&x.employeeId===r.employeeId&&r.start<=x.end&&x.start<=r.end))return alert('Leave overlaps an existing request.')
 ;(data.leaves??=[]).push({...r,id:crypto.randomUUID(),status:'Pending'});ev.target.reset();save();render()}
function refreshOps(){
 let sel=$('leaveEmp'),old=sel.value;sel.replaceChildren(new Option('Select employee',''))
 for(let e of data.employees.filter(active))sel.add(new Option(e.name+' · '+e.id,e.id))
 if(who(old)&&active(who(old)))sel.value=old
 leave26.draw();$('leaveBody').replaceChildren()
 $('leaveSum').textContent=['Pending','Approved','Declined','Cancelled'].map(k=>k+' '+leaveList().filter(r=>r.status===k).length).join('   ·   ')
 for(let r of [...leaveList()].reverse()){
 let row=$('leaveBody').insertRow()
 for(let v of [r.employeeId+' · '+(who(r.employeeId)?.name||''),sessions29.label(r.kind),r.start+' / '+r.end,duration(r)*sessions29.units(r.kind),r.status+(r.policyException?" · Exception: "+r.policyException:r.status==="Pending"&&policy13.leave(r)?" · "+policy13.leave(r):"")])td(row,v)
 let statusCell=row.cells[4];pp28.paint(statusCell,r.status);statusCell.prepend((statusCell.dataset.mark28||'')+' ')
 let cell=row.insertCell()
 for(let [title,k] of r.status==='Pending'?[['Approve','Approved'],['Decline','Declined']]:r.status==='Approved'?[['Cancel','Cancelled']]:[]){
 let b=document.createElement('button');b.className='secondary';b.textContent=title;b.onclick=()=>review(r,k);cell.append(b)}}
 if(!$('salary').hidden)payrollView()
 if(punchStage.length)previewPunch()}
function csvOut(name,rows){
 let body=rows.map(row=>row.map(v=>{let s=String(v??'');if(typeof v==='string'&&/^\s*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+body],{type:'text/csv;charset=utf-8'}));a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const punchHeaders=['Employee ID','Date','In','Out']
$('samplePunch').onclick=()=>csvOut('PeoplePro-Punches',[punchHeaders])
let punchStage=[],ticket=0
function clearPunch(msg=''){ticket++;punchStage=[];$('punchFile').value='';$('punchBody').replaceChildren();$('commitPunch').disabled=true;$('punchMsg').textContent=msg}
$('discardPunch').onclick=()=>clearPunch()
$('punchFile').onchange=async ev=>{
 let file=ev.target.files[0];clearPunch();let n=ticket
 if(!file)return
 if(file.size>2000000)return clearPunch('File exceeds 2 MB.')
 try{
 let rows=(await file.text()).trim().split(/\r?\n/).filter(r=>r.trim()).map(r=>r.split(',').map(s=>s.trim().replace(/^"(.*)"$/,'$1')))
 if(ticket!==n)return
 if(rows.shift()?.join(',')!==punchHeaders.join(',')||!rows.length||rows.length>2000||rows.some(r=>r.length!==4))return clearPunch('Use the four template headers and 1–2,000 data rows.')
 punchStage=rows.map(([employeeId,date,clockIn,clockOut])=>({employeeId,date,clockIn,clockOut,status:'Present'}));previewPunch()
 }catch{clearPunch('Could not read file. Use the CSV template.')}}
function previewPunch(){
 let intervals=new Map()
 function overlap(a){
 if(!a.clockIn||!a.clockOut)return false
 let stamp=Date.parse(a.date)/60000,minute=x=>Number(x.slice(0,2))*60+Number(x.slice(3,5)),s=stamp+minute(a.clockIn),end=stamp+minute(a.clockOut)+(a.clockOut.endsWith('+1')?1440:0)
 let spans=intervals.get(a.employeeId)||[],conflict=spans.some(([l,h])=>l<end&&h>s)
 spans.push([s,end]);intervals.set(a.employeeId,spans);return conflict}
 for(let a of data.attendance)if(a.clockIn)overlap(a)
 let seen=new Set(data.attendance.map(a=>JSON.stringify([a.employeeId,a.date]))),bad=0
 $('punchBody').replaceChildren()
 for(let a of punchStage){
 let {employeeId:id,date:d,clockIn:i,clockOut:o}=a,e=who(id),key=JSON.stringify([id,d])
 let overnight=o.endsWith('+1'),out=overnight?o.slice(0,-2):o
 let error=code15.locked(d)?'Month locked':!e||!active(e)?'Unknown or inactive ID':!validDate(d)||d<e.doj||d>today()?'Check date':![i,out].every(v=>/^([01]\d|2[0-3]):[0-5]\d$/.test(v))||(overnight?out>=i:out<=i)?'Check times':seen.has(key)?'Duplicate or existing date':overlap(a)?'Overlapping shift':''
 seen.add(key);if(error)bad++
 let row=$('punchBody').insertRow(),mins=v=>Number(v.slice(0,2))*60+Number(v.slice(3)),elapsed=mins(out)-mins(i)+(overnight?1440:0)
 for(let v of [id,d,i,o,error?'—':Math.floor(elapsed/60)+'h '+elapsed%60+'m',error||'Ready'])td(row,v)
 if(error)row.className='danger'}
 let full=data.attendance.length+punchStage.length>=100000
 $('punchMsg').textContent=full?'Attendance limit reached':punchStage.length+' rows · '+bad+' errors'
 $('commitPunch').disabled=full||!!bad||!punchStage.length}
$('commitPunch').onclick=()=>{
 previewPunch();if($('commitPunch').disabled||!confirm('Mark '+punchStage.length+' dates Present?'))return
 data.attendance.push(...punchStage);clearPunch('Batch added. Check save status above.');save();render()}
let draft=[],monthNow='',draftVersion=-1
$('payMonth').onchange=payrollView
function payrollView(){
 let month=$('payMonth').value
 if(month===monthNow&&draftVersion===rev)return
 monthNow=month;draftVersion=rev;draft=[];$('payBody').replaceChildren();$('payExport').disabled=true
 if(!validDate(month+'-01')){$('paySum').textContent='Select a month';return}
 let days=new Date(Date.UTC(+month.slice(0,4),+month.slice(5),0)).getUTCDate(),last=month+'-'+days
 let paidLeave=new Map(leaveList().filter(r=>r.status==='Approved').map(r=>[r.id,r.kind]))
 for(let original of data.employees.filter(e=>active(e)&&e.doj<=last)){
 let e=code15.pay(original,month)
 let log=data.attendance.filter(a=>a.employeeId===e.id&&a.date.startsWith(month+'-')&&a.date>=e.doj)
 let eligible=days-(e.doj.startsWith(month)?Number(e.doj.slice(-2))-1:0),paid=log.reduce((sum,a)=>{
 const k=paidLeave.get(a.leaveId)
 if(k)return sum+(['CL','SL','PL','CO','OD'].includes(sessions29.base(k))?sessions29.units(k):0)+(a.otherPresent29&&sessions29.half(k)?.5:0)
 return sum+Number(['Present','Holiday','Weekly Off'].includes(a.status))
 },0)
 let unmarked=eligible-log.length+log.filter(a=>sessions29.half(paidLeave.get(a.leaveId))&&!a.otherPresent29).length*.5,manual=log.filter(a=>a.status==='Leave'&&!a.leaveId).length
 let row=$('payBody').insertRow(),salary=k=>Math.round(Number(e[k]||0)*100),monthly=['basic','hra','other','da'].reduce((sum,k)=>sum+salary(k),0),ded=salary('deductions')
 td(row,e.id+' · '+e.name);td(row,unmarked);td(row,manual)
 let issues=log.filter(a=>policy13.flags(a)[1].length).length
 let extras=[...new Map((data.extraReviews||[]).filter(x=>x.id===e.id&&x.day.startsWith(month+'-')).map(x=>[x.day,x])).values()].filter(x=>x.choice==='Payment review'||x.choice==='Pending verification')
 if(extras.length)row.cells[0].append(' · '+extras.length+' extra work reviews')
 if(issues)row.cells[0].append(' · Review '+issues+' attendance flags')
 let input=document.createElement('input');input.type='number';input.min=0;input.max=eligible;input.step=0.5;input.required=true;input.value=paid;input.setAttribute('aria-label',e.id+' paid days');row.insertCell().append(input)
 let acts=row.insertCell(),config=document.createElement('button'),slipBtn=document.createElement('button')
 config.textContent='PF / ESIC';slipBtn.textContent='Payslip';config.className='secondary';slipBtn.className='primary';acts.append(config,slipBtn)
 td(row,monthly/100);let earned=row.insertCell(),dedCell=td(row,ded/100),net=row.insertCell(),detail=row.insertCell()
 let item={slipBtn,dedCell,detail,e,monthly,ded,input,days,earned,net,unmarked,manual}
 config.onclick=()=>openPay(item,false);slipBtn.onclick=()=>openPay(item,true)
 draft.push(item);input.oninput=totalDraft}
 totalDraft()}
add(document.head,`<style>
#payDialog{width:min(94vw,620px);border:0;border-radius:18px;padding:24px;color:#102e42;max-height:88vh}#payDialog::backdrop{background:#092535a8}
#payDialog form{display:block}#payDialog label{margin:12px 0}#payDialog .pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#payDialog input{max-width:none}#payDialog .line{border-bottom:1px solid #dde7ec;padding-bottom:7px;margin:8px 0}#payDialog .line small{font-size:14px;color:#102e42}
#payDialog h3{color:#096e67;font-size:15px}#payDialog .line:last-child{font-weight:bold}#payDialog .primary{margin-top:12px}
@media print{body>*:not(#payDialog),#payDialog button,#payDialog form{display:none!important}body{background:white}#payDialog[open]{position:static;width:100%;max-height:none;overflow:visible;padding:0;margin:0}#payDialog::backdrop{background:white}}
</style>`)
add(document.body,`<dialog id="payDialog" aria-labelledby="pdTitle"><div class="toolbar"><small class="eyebrow">DS PeoplePro · Draft only</small><button class="secondary" id="pdClose">Close</button></div><h2 id="pdTitle"></h2><div id="pdDetails"></div>
<form id="pfForm"><p class="notice">Monthly estimates only. Confirm membership, applicable wage basis, ceiling and exemptions before applying. Settings apply to this draft only.</p>
<label>Employee and employer PF rate<select name="pf"><option value="0">Off · use existing deductions</option><option value="12">12% each</option><option value="10">10% each</option></select></label>
<div class="pair"><label>PF wages earned ₹<input type="number" name="pfBase" placeholder="Auto · monthly wage × paid fraction" min="0" step=".01" max="99999999"></label><label>PF ceiling ₹<input name="cap" type="number" step=".01" min=".01" max="99999999" placeholder="Blank = uncapped"></label></div>
<label>ESIC<select name="esi"><option value="0">Off · use existing deductions</option><option value="both">Employee 0.75% + employer 3.25%</option><option value="employee">Employer relief · employee 0.75% only</option><option value="employer">Employee exempt · employer 3.25%</option></select></label>
<label>ESI wages earned ₹<input name="esiBase" type="number" min="0" max="99999999" step=".01" placeholder="Auto · wage or earned gross"></label>
<label>Other deductions excluding scheduled EMI ₹<input name="otherDed" type="number" min="0" max="99999999" step=".01" required></label>
<p class="opsNote">Remove any employee PF or ESIC already included in deductions before enabling that contribution. Manually entered wage amounts stay fixed when paid days change.</p>
<label><input type="checkbox" name="checked" required> I checked eligibility, wages, ceiling and deductions.</label>
<button class="primary">Apply to draft</button></form>
<div id="slip" hidden><div id="slipLines"></div><p class="opsNote">Estimate based on current Employee Master and reviewed paid days. Employer shares are shown for reference. This is not a payment record.</p><button id="printSlip" class="primary">Print / Save PDF</button></div></dialog>`)
let selectedDraft
const pd=$('payDialog'),pfForm=$('pfForm'),rupee=n=>'₹'+(n/100).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})
$('pdClose').onclick=()=>pd.close()
$('printSlip').onclick=()=>window.print()
function wageGuide(e){
 let basic=Math.round((Number(e.basic||0)+Number(e.da||0))*100)
 let other=Math.round((Number(e.other||0)+Number(e.hra||0))*100)
 return Math.max(basic,Math.round((basic+other)/2))/100}
const rulesLinks='<p class="opsNote">Central rules for covered establishments in Uttarakhand · <a target="_blank" rel="noopener noreferrer" href="https://www.labour.gov.in/static/uploads/2026/12/c04cb2d8b2c5c0cf867ffa37f23f7f43.pdf">Ministry guidance</a> · <a target="_blank" rel="noopener noreferrer" href="https://www.indiacode.nic.in/bitstream/123456789/16823/1/a2020-36.pdf">Social Security Code</a></p>'
pfForm.insertAdjacentHTML('afterbegin',`<div class="notice"><b>Uttarakhand · Standard monthly estimate</b>
<p>December 2026 onward. Review monthly wages under section 2(88). Starting estimate uses the higher of Basic + DA and half of the four recorded earnings. Correct for retaining allowance, other included payments, excluded items and applicable add-backs before applying.</p>
<label>Verified monthly statutory wage ₹<input type="number" name="statWage" min=".01" max="99999999" step=".01"></label>
<label>ESI entry ceiling<select name="esiLimit"><option value="21000">Standard ₹21,000</option><option value="25000">Eligible disability category ₹25,000</option></select></label>
<button type="button" id="suggestRules" class="secondary">Suggest PF &amp; ESIC</button><p id="ruleInfo" role="status"></p>
<p>Standard PF assumes a covered member, 12% per side up to ₹25,000. ESI uses the full monthly wage for entry, not reduced attendance pay. Verify existing coverage, employee exemptions and employer relief separately. Change the selections below as needed.</p></div>`)
add(pfForm,rulesLinks)
const control=k=>pfForm.elements.namedItem(k)
function suggest(){
 let w=Number(control('statWage').value)
 if(monthNow<'2026-12'||!control('statWage').checkValidity()||!w){$('ruleInfo').textContent='Verify the wage and use a month from December 2026. Earlier months require manual settings.';return}
 control('pf').value='12';control('cap').value='25000'
 control('esi').value=w<=+control('esiLimit').value?'both':'0'
 control('pfBase').value='';control('esiBase').value=''
 control('checked').checked=false
 $('ruleInfo').textContent='Suggested · PF 12% each · '+(control('esi').value==='both'?'ESI within limit':'Above ESI entry limit · verify continuing coverage')+'. Confirm before applying.'
}
$('suggestRules').onclick=suggest
for(let k of ['statWage','esiLimit'])control(k).oninput=()=>{control('checked').checked=false;$('ruleInfo').textContent='Recalculate suggestions or verify manual selections.'}
add(menu,'<button data-tab="gratuity"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" aria-hidden="true"><path d="M4 3h16v18H4zM8 8h8M8 12h8M8 16h5"/></svg>Gratuity</button>')
add($('work'),`<section id="gratuity" hidden><small class="eyebrow">Uttarakhand · Exit calculation</small><h1>Gratuity estimate</h1>
<div class="panel"><p class="notice">Monthly-rated, regular employees with continuous service. Dates include the last working day. Review service breaks, better contractual terms and exceptions separately. No deduction from net pay.</p>
<form id="gForm"><label>Employee<select id="gEmployee"></select></label><label>Date of joining<input type="date" id="gStart" required min="1900-01-01" max="9998-12-31"></label><label>Last working day<input type="date" id="gEnd" min="2025-11-21" max="9998-12-31" required></label><label>Last monthly statutory wage ₹<input id="gWage" type="number" step=".01" min=".01" max="99999999" required></label><label>Exit category<select id="gCase"><option value="standard">Regular resignation / retirement</option><option value="review">Fixed term, death, disability or other</option></select></label><button class="primary">Calculate gratuity</button></form>
<p class="opsNote">Check the prefilled wage. It estimates Basic + DA or 50% of recorded monthly earnings, whichever is higher. Enter the verified last wage including applicable retaining allowance and wage adjustments.</p><div id="gAnswer" role="status"></div>
<p class="opsNote">Last monthly wages × 15 ÷ 26 × qualifying years. Count an additional year only if the remainder exceeds six calendar months. Standard statutory ceiling ₹20 lakh.</p>${rulesLinks}</div></section>`)
nav('gratuity').onclick=()=>{
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===nav('gratuity'))
 for(let s of document.querySelectorAll('main section'))s.hidden=s.id!=='gratuity'
 $('gEmployee').replaceChildren(new Option('Manual estimate',''))
 for(let e of data.employees)$('gEmployee').add(new Option(e.id+' · '+e.name,e.id))
 $('gEmployee').onchange();window.scrollTo(0,0)}
$('gEmployee').onchange=()=>{
 const e=who($('gEmployee').value)
 $('gStart').value=e?.doj||'';$('gEnd').value=e?.exit||today();$('gWage').value=e?wageGuide(e):'';$('gCase').value=e?.contract==='Fixed term'?'review':'standard';$('gAnswer').replaceChildren()}
$('gForm').oninput=()=>$('gAnswer').replaceChildren()
function gratuityEstimate(start,end,w){
 const a=new Date(start),b=new Date(Date.parse(end)+86400000)
 function anniversary(m){
 let y=a.getUTCFullYear(),month=a.getUTCMonth()+m
 return Date.UTC(y,month,Math.min(a.getUTCDate(),new Date(Date.UTC(y,month+1,0)).getUTCDate()))}
 let years=b.getUTCFullYear()-a.getUTCFullYear()
 if(+b<anniversary(years*12))years--
 let counted=years+Number(+b>anniversary(years*12+6))
 return {years,counted,amount:Math.round(Math.round(w*100)*15*counted/2600)}}
$('gForm').onsubmit=ev=>{
 ev.preventDefault();let start=$('gStart').value,end=$('gEnd').value,w=Number($('gWage').value),out=$('gAnswer');out.replaceChildren()
 if(end<start){out.textContent='Last working day must be on or after joining.';return}
 if($('gCase').value!=='standard'){out.textContent='Special eligibility or pro-rata rules may apply. Verify the exit category and service before calculating.';return}
 let g=gratuityEstimate(start,end,w)
 line('gAnswer','Completed years',g.years)
 if(g.years<5){out.textContent='Below five calendar years. Check continuous service and exceptions before deciding eligibility.';return}
 line('gAnswer','Qualifying years',g.counted)
 line('gAnswer','Before statutory ceiling',rupee(g.amount*100))
 line('gAnswer','Estimated gratuity',rupee(Math.min(2000000,g.amount)*100))}

function openPay(r,showSlip){
 selectedDraft=r
 $('pdTitle').textContent=(showSlip?'Payslip preview · ':'Contributions · ')+monthNow
 $('pdDetails').textContent=[r.e.name,r.e.id,r.e.designation,r.e.dept,unitOf(r.e)?.company,unitOf(r.e)?.unit].filter(Boolean).join(' · ')
 pfForm.hidden=showSlip;$('slip').hidden=!showSlip
 if(showSlip){
 $('slipLines').replaceChildren()
 let sum=0
 line('slipLines','Paid days',r.input.value+' / '+r.days)
 for(let [k,title] of [['basic','Basic'],['da','DA'],['hra','HRA'],['other','Other allowances']]){
 let a=Math.round(Number(r.e[k]||0)*100*(+r.input.value)/r.days);sum+=a;line('slipLines',title,rupee(a))}
 if(sum!==r.gross)line('slipLines','Rounding',rupee(r.gross-sum))
 for(let [title,n] of [['Earned gross',r.gross],['Employee PF',r.pf],['Employee ESIC',r.esi],['Other / existing deductions',r.otherDed-r.recovery.total],['Loan / advance',r.recovery.total],['Total deductions',r.totalDed],['Net draft',r.takeHome]])line('slipLines',title,rupee(n))
 line('slipLines','Employer PF incl. pension share · estimate',rupee(r.pf))
 line('slipLines','Employer ESIC · estimate',rupee(r.erEsi))
 line('slipLines','Calculation',r.cfg?'Reviewed settings':'Existing deductions only')
 }else{
 pfForm.reset()
 let reminder=$('due23')||document.createElement('p');reminder.id='due23';pfForm.prepend(reminder);reminder.textContent=r.recovery.total?'Scheduled recovery '+rupee(r.recovery.total)+' will be added separately. Check deductions and limits.':''
 control('statWage').value=r.cfg?.statWage??(monthNow>='2026-12'?wageGuide(r.e)||'':'')
 $('ruleInfo').textContent=monthNow<'2026-12'?'Manual review for historical periods. Split September 2026 outside this preview.':''
 $('suggestRules').disabled=monthNow<'2026-12'
 if(!r.cfg&&monthNow>='2026-12')suggest()
 for(let [k,v] of Object.entries(r.cfg||{otherDed:r.ded/100}))if(k!=='checked')pfForm.elements.namedItem(k).value=v
 pfForm.elements.namedItem('checked').checked=false}
 pd.showModal()}
pfForm.onsubmit=ev=>{ev.preventDefault();selectedDraft.cfg=fields(pfForm);pd.close();totalDraft()}
function totalDraft(){
 let total=0,invalid=false
 for(let r of draft){
 const c=r.cfg||{},earned=Math.round(r.monthly*Number(r.input.value)/r.days)
 const statutory=c.statWage?Math.round(Math.round(Number(c.statWage)*100)*Number(r.input.value)/r.days):null
 const pfBase=c.pfBase?Math.round(c.pfBase*100):statutory??Math.round((Number(r.e.basic||0)+Number(r.e.da||0))*100*Number(r.input.value)/r.days)
 const esiBase=c.esiBase?Math.round(c.esiBase*100):statutory??earned
 r.pf=Math.round(Math.min(pfBase,c.cap?Math.round(c.cap*100):Infinity)*Number(c.pf||0)/10000)*100
 r.esi=['both','employee'].includes(c.esi)?Math.ceil(esiBase*75/1000000)*100:0
 r.erEsi=['both','employer'].includes(c.esi)?Math.ceil(esiBase*325/1000000)*100:0
 r.recovery=loans23.plan(r.e,monthNow);r.otherDed=(r.cfg?Math.round(c.otherDed*100):r.ded)+r.recovery.total
 r.totalDed=r.otherDed+r.pf+r.esi;r.gross=earned
 let net=earned-r.totalDed,ok=r.input.validity.valid&&Number.isFinite(net)&&net>=0&&r.monthly>0&&r.otherDed>=0&&r.pf>=0&&r.esi>=0
 r.takeHome=net;r.slipBtn.disabled=!ok
 r.earned.textContent=earned/100;r.net.textContent=ok?net/100:'Review pay'
 r.dedCell.textContent=r.totalDed/100;r.detail.textContent=r.cfg?'PF '+r.pf/100+' · ESI '+r.esi/100:'Existing only'
 if(r.recovery.total)r.detail.textContent+=' · EMI '+rupee(r.recovery.total)
 if(!ok)invalid=true
 total+=net;r.row=[r.e.id,r.e.name,r.unmarked,r.manual,+r.input.value,r.monthly/100,earned/100,r.otherDed/100,r.pf/100,r.esi/100,r.totalDed/100,net/100,r.pf/100,r.erEsi/100,c.pf||'Off',c.cap||'',c.esi||'Off',c.statWage||'',pfBase/100,esiBase/100]}
 $('paySum').textContent=draft.length+' employees · '+(invalid?'Review paid days, salary and deductions':'Net draft ₹'+(total/100).toLocaleString('en-IN'))
 $('payExport').disabled=!draft.length||invalid}
$('payExport').onclick=()=>{totalDraft();if(!$('payExport').disabled)csvOut('Draft-'+monthNow,[['ID','Name','Unmarked','Manual leave','Paid days','Monthly gross','Earned','Other or existing deductions','Employee PF','Employee ESIC','Deductions','Draft net','Employer PF incl pension','Employer ESIC','PF rate %','PF cap','ESI mode','Reviewed monthly wage','PF wages before cap','ESI wages'],...draft.map(r=>r.row)])}

const daily=$('attForm'),empPick=$('attEmployee'),attDay=$('attDate'),attStatus=daily.elements.status
daily.querySelector('button').insertAdjacentHTML('beforebegin',`<div id="manualTime">
<div class="toolbar"><strong>Manual punch · IST</strong><span id="elapsed" role="status"></span></div>
<label>Punch entry<select id="punchMode"><option value="auto">Auto · In, Out or Both</option><option value="in">In Only</option><option value="out">Out Only</option><option value="both">Both</option><option value="status">Status only · clear punches</option></select></label>
<div class="timePair"><label>In Time<input id="inTime" type="time" step="60"></label><label>Out Time<input id="outTime" type="time" step="60"></label></div>
<label><input id="nextDay" type="checkbox"> Out on next day (night shift)</label>
<small>Use the shift start date. Enter one or both times. A single punch keeps the other saved time. Hours appear when both are available.</small></div>
<div id="attHint" role="status"></div>`)
add(document.head,`<style>
#manualTime,#attHint{grid-column:1/-1;color:#315668}#manualTime{background:#eef7f6;padding:15px;border-radius:12px}.timePair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:13px 0 8px}.timePair input{min-width:0;box-sizing:border-box}#elapsed{color:#096e67;font-weight:bold}#attHint{font-size:14px;overflow-wrap:anywhere}#attHint:empty{display:none}#attForm button{grid-column:1/-1}#attRows td{white-space:nowrap}#attRows td:nth-child(2){white-space:normal;min-width:110px}
@media(max-width:680px){#attendance table,#attRows{display:block;min-width:0}#attendance thead{display:none}#attRows tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid #d6e2ea;padding:12px 0}#attRows td{border:none;padding:5px;max-width:none;white-space:normal;overflow-wrap:anywhere}#attRows td:nth-child(2){font-weight:bold}#attRows td[data-label]:before{display:block;content:attr(data-label);font-size:11px;color:#537182;margin-bottom:3px}}
</style>`)
const labels7=['Date','Employee','Status','In Time','Out Time','Elapsed','Edit','Delete']
$('attRows').closest('table').tHead.innerHTML='<tr>'+labels7.map(k=>'<th>'+k+'</th>').join('')+'</tr>'
function minute7(x){return Number(x.slice(0,2))*60+Number(x.slice(3,5))}
function span7(a){
 if(!a.clockIn||!a.clockOut)return null
 let day=Date.parse(a.date)/60000
 return [day+minute7(a.clockIn),day+minute7(a.clockOut)+(a.clockOut.endsWith('+1')?1440:0)]}
function length7(a){
 let z=span7(a)
 if(!z)return a.clockIn?'Out pending':a.clockOut?'In pending':'—'
 let n=z[1]-z[0];return n>0&&n<1440?Math.floor(n/60)+'h '+String(n%60).padStart(2,'0')+'m':'Check times'}
const getAttendance=()=>data.attendance.find(a=>a.date===attDay.value&&a.employeeId===empPick.value)
const mode12=$('punchMode')
function manualValues(){
 let v=fields(daily),old=getAttendance(),m=mode12.value
 if(v.status!=='Present'||m==='status')return v
 let a=m==='out'?'':$('inTime').value,b=m==='in'?'':$('outTime').value
 if(a||old?.clockIn)v.clockIn=a||old.clockIn
 if(b||old?.clockOut)v.clockOut=b?b+($('nextDay').checked?'+1':''):old.clockOut
 return v}
function update7(){
 $('manualTime').hidden=attStatus.value!=='Present'
 let m=mode12.value
 $('inTime').disabled=m==='out'||m==='status'
 $('outTime').disabled=$('nextDay').disabled=m==='in'||m==='status'
 let v=manualValues()
 $('elapsed').textContent=v.clockIn||v.clockOut?length7(v):''
}
mode12.onchange=update7
function load7(){
 mode12.value='auto'
 let a=getAttendance()
 attStatus.value=a?.status||'Present'
 $('inTime').value=a?.clockIn||'';$('outTime').value=(a?.clockOut||'').slice(0,5);$('nextDay').checked=!!a?.clockOut?.endsWith('+1')
 $('attHint').textContent=a?.leaveId?'Approved leave. Cancel it in Leave before editing.':a?'Existing attendance loaded. Review before replacing.':''
 daily.querySelector('button').disabled=!!a?.leaveId
 update7()}
empPick.onchange=attDay.onchange=load7
daily.oninput=update7
function showRow7(a){
 let tr=$('attRows').insertRow(),emp=who(a.employeeId)
 ;[a.date,emp?emp.name+' · '+emp.id:a.employeeId,a.status,a.clockIn||'—',a.clockOut?.replace('+1',' (+1 day)')||'—',length7(a)].forEach((v,i)=>{let c=td(tr,v);if(i===2){let k=pp28.attendance(a.status,a.clockIn,a.clockOut,policy13.flags(a)[1].some(f=>f.startsWith('Late ')));if(pp28.tone(a.status)>=0){c.textContent='';pp28.chip(c,a.status)}if(k!==a.status)pp28.chip(c,k)}if(i>=2)c.dataset.label=labels7[i]})
 if(emp&&active(emp)&&!a.leaveId)btn(tr,'Edit',()=>{attDay.value=a.date;empPick.value=a.employeeId;load7();daily.scrollIntoView({block:'start'})})
 else {
 const l=a.leaveId&&leaveList().find(l=>l.id===a.leaveId)
 td(tr,l?sessions29.label(l.kind):'—')
 if(l&&sessions29.half(l.kind))btn(tr,a.otherPresent29?'Other half present · undo':'Mark other half present',async()=>{
 if(code15.guard(a.date)||!confirm(a.employeeId+' '+a.date+' · '+l.kind+' · '+(a.otherPresent29?'Remove':'Confirm')+' attendance for the other half?'))return
 a.otherPresent29=!a.otherPresent29;await save();render()
 })
 }
 btn(tr,'Delete',()=>{if(code15.guard(a.date))return;if(a.leaveId)return alert('Cancel the leave approval in Leave first.');if(!confirm('Delete this attendance entry?'))return;data.attendance=data.attendance.filter(x=>x!==a);save();render()})}
daily.onsubmit=ev=>{
 ev.preventDefault()
 if(code15.guard(attDay.value))return;let v=manualValues(),emp=who(v.employeeId),old=getAttendance()
 if(!emp||!active(emp))return alert('Select an active employee.')
 if(old?.leaveId)return alert('Cancel approved leave first.')
 if(v.status==='Present'&&mode12.value!=='status'){
 let m=mode12.value
 if((m==='in'||m==='both')&&!$('inTime').value)return alert('Enter In Time.')
 if((m==='out'||m==='both'||(m==='auto'&&$('nextDay').checked))&&!$('outTime').value)return alert('Enter Out Time.')
 if(m==='auto'&&!$('inTime').value&&!$('outTime').value&&(old?.clockIn||old?.clockOut))return alert('Select Status only to clear existing punches.')
 }
 if(v.clockIn||v.clockOut){
 if(v.date<emp.doj||v.date>today())return alert('Check shift date. It must be from joining through today.')
 if(length7(v)==='Check times')return alert('Check times. Select next day only for a shift ending after midnight and lasting less than 24 hours.')
 if(v.clockIn&&v.clockOut){
 let [s,t]=span7(v)
 if(data.attendance.some(a=>{if(a===old||a.employeeId!==v.employeeId)return false;let z=span7(a);return z&&z[0]<t&&z[1]>s}))return alert('This shift overlaps another punch for this employee.')}
 }
 if(!old&&data.attendance.length>=99999)return alert('Attendance limit reached.')
 if(old&&!confirm('Save '+v.status+' '+(v.clockIn||'')+' '+(v.clockOut||'')+' instead of '+old.status+' '+(old.clockIn||'')+' '+(old.clockOut||'')+' for '+v.employeeId+' on '+v.date+'?'))return
 if(old)data.attendance[data.attendance.indexOf(old)]=v;else data.attendance.push(v)
 save();render()}

function render(){
if(token&&document.getElementById("events14"))code15.events()
refreshOps()
companyView()
let date=today(),staff=data.employees.filter(active),ids=new Set(staff.map(e=>e.id)),att=data.attendance.filter(a=>ids.has(a.employeeId)&&a.date===date),pending=data.tasks.filter(t=>t.status!=='Completed').sort((a,b)=>a.due.localeCompare(b.due))
$('day').textContent=new Date(date).toLocaleDateString('en-IN',{weekday:'long',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})+' · IST'
$('totalEmp').textContent=staff.length;$('openTasks').textContent=pending.length
for(let k of ['breakdown','deptBars','trend','soon'])$(k).replaceChildren()
for(let s of ['Present','Absent','Leave','Weekly Off','Holiday','Unmarked']){
let n=s==='Unmarked'?Math.max(0,staff.length-att.length):att.filter(a=>a.status===s).length
if(s==='Present'||s==='Absent')$(s.toLowerCase()+'Today').textContent=n
if(n||['Present','Absent','Unmarked'].includes(s))bar('breakdown',s,n,staff.length)}
let ds=new Map()
for(let e of staff)ds.set(e.dept,(ds.get(e.dept)||0)+1)
for(let [k,n] of [...ds].sort((a,b)=>b[1]-a[1]))bar('deptBars',k,n,staff.length)
if(!staff.length)line('deptBars','Add an active employee to see the breakdown.','')
for(let t of pending.slice(0,6))line('soon',t.title,(t.due<date?'Overdue · ':'')+t.due,t.due<date)
if(!pending.length)line('soon','No open tasks','')
let week=Array.from({length:7},(_,i)=>new Date(Date.parse(date)-(6-i)*86400000).toISOString().slice(0,10)),counts=week.map(d=>data.attendance.filter(a=>a.date===d&&a.status==='Present').length)
week.forEach((d,i)=>add($('trend'),'<div title="'+d+'">'+counts[i]+'<i style="height:'+Math.max(2,100*counts[i]/Math.max(1,...counts))+'px"></i>'+new Date(d).toLocaleDateString('en-IN',{weekday:'short',timeZone:'UTC'})+'</div>'))
let old=$('dep').value;$('dep').replaceChildren(new Option('All departments',''));for(let d of [...new Set(data.employees.map(e=>e.dept))].sort())$('dep').add(new Option(d,d))
$('dep').value=old;directory()
let prevEmp=empPick.value;empPick.replaceChildren();staff.forEach(e=>{let o=new Option(`${e.name} (${e.id})`,e.id);$('attEmployee').add(o)});if(staff.some(e=>e.id===prevEmp))empPick.value=prevEmp;load7();$('attRows').replaceChildren();[...data.attendance].sort((a,b)=>b.date.localeCompare(a.date)).forEach(showRow7);$('taskRows').replaceChildren();[...data.tasks].sort((a,b)=>a.due.localeCompare(b.due)).forEach(t=>{let tr=$('taskRows').insertRow();[t.title,t.owner,t.due,t.priority].forEach(x=>td(tr,x));let c=tr.insertCell(),sel=document.createElement('select');['Open','In Progress','Completed'].forEach(s=>sel.add(new Option(s,s)));sel.value=t.status;pp28.paint(sel,t.status);if(t.due&&t.due<date&&t.status!=='Completed'){tr.classList.add('due28');pp28.chip(tr.cells[2],'Overdue')}sel.onchange=()=>{t.status=sel.value;save();render()};c.append(sel);btn(tr,'Delete',()=>{if(!confirm("Delete this task?"))return;data.tasks=data.tasks.filter(x=>x!==t);save();render()})})}function fields(form){return Object.fromEntries(new FormData(form).entries())}$('taskForm').onsubmit=e=>{e.preventDefault();data.tasks.push({...fields(e.target),id:crypto.randomUUID(),status:'Open'});save();e.target.reset();render()};$('export').onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='hrms-pro-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};$('importBtn').onclick=()=>$('importFile').click();$('importFile').onchange=async e=>{let file=e.target.files[0];if(!file)return;try{let obj=JSON.parse(await file.text());if((data.periodLog||[]).some(v=>code15.locked(v.month)))throw Error("Unlock attendance periods first");if(!valid(obj)||!obj.employees.every(e=>typeof e?.id==='string'&&typeof e.name==='string')||!obj.tasks.every(t=>typeof t?.due==='string')||!obj.attendance.every(a=>typeof a?.date==='string'))throw Error('Invalid backup structure');if(!confirm('Replace all current data with this backup?'))return;clearBook();clearPunch();resetUnit();closeEdit();data=obj;save();render()}catch(err){alert('Could not import: '+err.message)}e.target.value=''};render();

function quit(){document.body.replaceChildren();if(token)fetch(endpoint+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+token},keepalive:true}).catch(()=>{});token='';location.replace('/')}
$('out').onclick=quit
function touch(){clearTimeout(timer);timer=setTimeout(quit,1200000)}
for(const type of ['pointerdown','keydown'])document.addEventListener(type,touch)
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
function handler(id,fn){$(id).onsubmit=async ev=>{ev.preventDefault();let b=$(id).querySelector('button');b.disabled=true;$('note').textContent='Checking…';try{await fn();$('note').textContent=''}catch{$('note').textContent=id==='auth'?'Check your email, password and authenticator setup.':'Check the latest code and owner access. Refresh to start over.'}finally{b.disabled=false}}}
handler('auth',async()=>{
token='';const result=await request('/auth/v1/token?grant_type=password',{email:$('email').value.trim(),password:$('pass').value});$('pass').value=''
factor=result.user.factors?.find(f=>f.factor_type==='totp'&&f.status==='verified')?.id
if(!factor)throw Error()
token=result.access_token;$('auth').hidden=true;$('verify').hidden=false;$('out').hidden=false;$('otp').focus();touch()})
handler('verify',async()=>{
const route='/auth/v1/factors/'+factor,challenge=await request(route+'/challenge',{})
let code=$('otp').value;$('otp').value=''
let session=await request(route+'/verify',{challenge_id:challenge.id,code})
token=session.access_token
clearTimeout(expiry);expiry=setTimeout(quit,Math.max(1000,session.expires_in*1000-30000))
let rows=await request(table+'?select=payload,revision')
if(rows.length!==1||!valid(rows[0].payload))throw Error()
rev=rows[0].revision;data=rows[0].payload;render();window.dispatchEvent(new Event('ppReady'));$('login').hidden=true;$('work').hidden=false;$('sync').textContent='Connected · Sign-out after 20 minutes of inactivity';touch()})

;(()=>{
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
add(document.head,`<style>
body{padding-bottom:env(safe-area-inset-bottom)}#installBar{background:#e2f6f0;text-align:center;padding:9px;font-size:14px;color:#10574f}#installBar button{color:#075d56;font-weight:bold;border:0;background:transparent;text-decoration:underline;padding:6px}#installHelp{padding:10px;line-height:1.6}#login{margin:3vh auto}#login input{font-size:16px}#login button{min-height:44px}
@media(display-mode:standalone){#installBar{display:none}}
@media(max-width:480px){header strong{font-size:19px}header{padding:12px}#login{padding:21px}}
</style>`)
document.querySelector('header').insertAdjacentHTML('afterend','<div id="installBar">DS PeoplePro <button id="installP">Install app ↓</button><div hidden id="installHelp">Android · Open in Chrome, tap ⋮ → Add to Home screen → Install.<br>iPhone · Open in Safari, tap Share → Add to Home Screen → Add.<br>Internet is required for sign-in and records.</div></div>')
let promptInstall
if(navigator.standalone)$('installBar').hidden=true
window.addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();promptInstall=ev})
window.addEventListener('appinstalled',()=>{$('installBar').hidden=true})
$('installP').onclick=async()=>{if(!promptInstall){$('installHelp').hidden=!$('installHelp').hidden;return}
let event=promptInstall;promptInstall=null;await event.prompt();await event.userChoice}
})()


;(()=>{
document.querySelector('#login h1').textContent='Admin sign in'
add($('login'),'<p><a style="color:#096e67;font-weight:650" href="/employee.html">Employee sign in →</a></p>')
add(menu,'<button data-tab="accounts">User Management</button>')
add($('work'),`<section id="accounts" hidden><style>
#accounts .rights{display:grid;gap:9px;margin:14px 0}#accounts .rights label{display:flex;align-items:center;gap:10px;flex-direction:row;color:inherit}#accounts .rights input{width:19px;height:19px;accent-color:#096e67;margin:0}
#accounts #linkStaff{display:grid;grid-template-columns:1fr;max-width:600px}#accounts #linkStaff>*{min-width:0;width:100%}
#linkedList details{border:1px solid #dbe4ed;border-radius:12px;margin:10px 0;padding:14px;overflow-wrap:anywhere}#linkedList summary{cursor:pointer;font-weight:650}#linkedList button{margin:4px}#linkStatus{color:#096e67;font-weight:600}
</style><div class="panel"><small>OWNER CONTROLS</small><h2>User Management</h2><p>Employee accounts only. Your admin login stays separate.</p>
<details id="newLogin"><summary style="cursor:pointer;color:#08685f;font-weight:700">＋ Create user</summary>
<form id="linkStaff" autocomplete="off"><label>Active employee<select required id="staffPick"></select></label>
<p id="loginMail">Select an employee to use their code as the login ID.</p>
<label>Initial password<input id="firstPass" type="password" autocomplete="new-password" minlength="12" maxlength="128" required placeholder="At least 12 characters"></label>
<label>Confirm password<input id="secondPass" type="password" required autocomplete="new-password"></label>
<div class="rights" id="firstRights"></div><p>Profile and attendance are included. Verify the employee code. No email is required. Share the initial password privately and ask the employee to change it under Me. It does not expire automatically.</p>
<button class="primary">Create user</button></form></details>
<h3>Manage access</h3><input id="filterUsers" type="search" placeholder="Search by employee code or name" aria-label="Search users">
<p id="linkStatus" role="status"></p><div id="linkedList"></div><p>Suspending access preserves records. Identity or employment changes can suspend access automatically. Restore only after checking the Employee Master details.</p></div></section>`)
const path='/rest/v1/pp_staff_v1',note=$('linkStatus'),pick=$('staffPick'),list=$('linkedList')
const keys={apply_ok:'Leave & service requests',pay_ok:'Payslips, CTC, increments & employment PDFs',review_ok:'Review assigned requests as Manager or HOD'}
function rights(root,defaults){
 root.replaceChildren();let inputs={}
 for(let [key,title] of Object.entries(keys)){let l=document.createElement('label'),i=document.createElement('input');i.type='checkbox';i.checked=!!defaults[key];inputs[key]=i;l.append(i,title);root.append(l)}
 return ()=>Object.fromEntries(Object.entries(inputs).map(([k,i])=>[k,i.checked]))}
let initial=rights($('firstRights'),{apply_ok:true})
function clearPass(){$('firstPass').value='';$('secondPass').value=''}
$('newLogin').ontoggle=()=>{if(!$('newLogin').open)clearPass()}
pick.onchange=()=>{clearPass();$('loginMail').textContent=pick.value?'Login ID · '+pick.value:'Choose an employee.'}
function filter(){for(let row of list.children)row.hidden=!row.querySelector('summary').textContent.toLowerCase().includes($('filterUsers').value.trim().toLowerCase())}
$('filterUsers').oninput=filter
async function refresh(message=''){
 list.replaceChildren();pick.replaceChildren(new Option('Select employee',''));pick.onchange();note.textContent='Loading…'
 try{
 let rows=await request(path+'?select=uid,emp,email,full_name,enabled,pay_ok,apply_ok,review_ok&order=emp')
 for(let e of data.employees.filter(active))if(!rows.some(x=>x.emp.toUpperCase()===e.id.toUpperCase()))pick.add(new Option(e.id+' · '+e.name,e.id))
 note.textContent=message||rows.filter(x=>x.enabled).length+' active · '+rows.filter(x=>!x.enabled).length+' suspended'
 for(let x of rows){
 let row=document.createElement('details'),title=document.createElement('summary'),box=document.createElement('div'),saveBtn=document.createElement('button'),toggle=document.createElement('button'),feedback=document.createElement('p')
 title.textContent=[x.enabled?'Active':'Suspended',x.emp,x.full_name].join(' · ')
 box.className='rights';let read=rights(box,x)
 saveBtn.textContent='Save permissions';saveBtn.className='primary';toggle.textContent=x.enabled?'Suspend access':'Restore access'
 async function change(values,action){
 if(!confirm(action+' for '+x.emp+' · '+x.full_name+'?'))return
 saveBtn.disabled=toggle.disabled=true
 try{
 let res=await request(path+'?uid=eq.'+x.uid+'&enabled=eq.'+x.enabled,values,'PATCH')
 if(res.length!==1)throw Error()
 await refresh('Updated '+x.emp);$('syncEss').click();$('getDesk').click()
 }catch{feedback.textContent='Not confirmed. Refresh and verify the active employee and original details.';saveBtn.disabled=toggle.disabled=false}}
 saveBtn.onclick=()=>change(read(),'Save selected permissions')
 toggle.onclick=()=>change({enabled:!x.enabled},toggle.textContent)
 row.append(title,box,saveBtn,toggle,feedback);list.append(row)}
 filter()
 }catch{note.textContent='Account list unavailable. Sign in again.'}}
nav('accounts').onclick=()=>{
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===nav('accounts'))
 for(let s of document.querySelectorAll('main section'))s.hidden=s.id!=='accounts'
 clearPass();refresh()}
$('linkStaff').onsubmit=async ev=>{
 ev.preventDefault()
 let e=who(pick.value),password=$('firstPass').value,b=ev.target.querySelector('button')
 if(!e||!active(e))return
 if(password!==$('secondPass').value){note.textContent='Passwords do not match.';return}

 if(!confirm('Create employee login for '+e.id+' · '+e.name+'?'))return
 b.disabled=true;note.textContent='Creating login…'
 try{
 let r=await request('/functions/v1/peoplepro-create',{emp:e.id,password,...initial()})
 if(r.code==='created'){
 $('newLogin').open=false;initial=rights($('firstRights'),{apply_ok:true})
 $('filterUsers').value='';await refresh('Login created · '+e.id);$('syncEss').click();$('getDesk').click()
 }else note.textContent=({denied:'Sign in with your admin authenticator again.',invalid:'Check employee details and unique code.',linked:'Employee already linked.',exists_or_invalid:'Account already registered or password rejected. No existing password changed.',unlinked:'Login created but linking failed. Do not create again. Contact the site administrator.'})[r.code]||'Refresh and check before retrying.'
 }catch{note.textContent='Creation not confirmed. Refresh User Management before retrying.'}
 finally{clearPass();b.disabled=false}}

})()
;(()=>{
const api='/rest/v1/pp_ess',box=$('accounts')
add(box,`<div class="panel"><h2>Employee self service</h2><p>Suspending access keeps previous records. Keep HR originals separately.</p>
<button id="syncEss">Refresh requests & links</button><p id="essInfo" role="status"></p><div id="inbox"></div>
<h3>Monthly records</h3><label>Linked employee<select id="shareWith" style="max-width:100%"></select></label>
<label>Month<input type="month" id="shareMonth"></label>
<p>Publish a snapshot of attendance. Publish again after corrections.</p><button id="sendAtt">Publish attendance</button>
<p>Use the final approved PDF only. Verify the name, ID and month inside the file.</p>
<input type="file" id="payFile" accept="application/pdf" style="max-width:100%"><button id="sendPDF">Publish payslip (1 MB max)</button>
<div id="shared"></div></div>`)
const sel=$('shareWith'),info=$('essInfo'),file=$('payFile'),month=$('shareMonth')
month.value=today().slice(0,7)
let links=[],records=[]
function button(parent,label,fn){
 let b=document.createElement('button');b.textContent=label;b.onclick=()=>guard(fn);parent.append(b)}
async function guard(fn){
 if(box.inert)return
 box.inert=true;info.textContent='Checking…'
 try{await fn()}catch{info.textContent='Could not confirm the change. Refresh and check before trying again.'}finally{box.inert=false}}
function show(){
 $('shared').replaceChildren();file.value=''
 for(let r of records.filter(x=>x.staff===sel.value&&['Attendance','Payslip'].includes(x.kind))){
 button($('shared'),'Withdraw '+r.kind+' · '+r.since.slice(0,7),async()=>{
 if(confirm('Withdraw '+r.kind+' for '+r.since.slice(0,7)+'?')){
 await request(api+'?id=eq.'+r.id,null,'DELETE');await load()}else info.textContent='Cancelled'})}}
sel.onchange=month.onchange=show
async function load(){
 let old=sel.value
 links=await request('/rest/v1/pp_staff_v1?select=uid,emp,email,full_name,review_ok&enabled=eq.true')
 records=[]
 for(let offset=0;;offset+=500){
 let part=await request(api+'?select=id,staff,kind,since,until_day,decision&order=since.desc,id&limit=500&offset='+offset)
 records.push(...part);if(part.length<500)break}
 sel.replaceChildren(new Option('Select employee',''))
 links.forEach(x=>sel.add(new Option(x.emp+' · '+x.full_name,x.uid)))
 sel.value=old||'';show()
 $('inbox').replaceChildren()
 let pending=records.filter(x=>x.until_day&&x.decision==='Pending')
 info.textContent=pending.length+' pending requests'
 for(let x of pending){
 let s=links.find(y=>y.uid===x.staff);if(!s)continue
 let row=document.createElement('p')
 row.textContent=[s.emp,s.full_name,sessions29.label(x.kind),x.since,x.until_day].join(' · ')+' '
 button(row,'Review in Leave',async()=>{
 let e=who(s.emp)
 if(!e||!active(e)||((e.email||'').trim().toLowerCase()!==s.email && !(!e.email?.trim()&&s.email.endsWith('@peoplepro.invalid'))))throw Error()
 if(!leaveList().some(r=>r.id===x.id)){
 if(x.since<e.doj||leaveList().some(r=>r.employeeId===s.emp&&['Pending','Approved'].includes(r.status)&&r.start<=x.until_day&&x.since<=r.end)){
 info.textContent='Overlapping leave or before joining. Decline here or resolve the conflict.';return}
 ;(data.leaves??=[]).push({id:x.id,employeeId:s.emp,start:x.since,end:x.until_day,kind:x.kind,status:'Pending'})
 await save();render()}
 nav('leaves').click()})
 if(!leaveList().some(r=>r.id===x.id))button(row,'Decline',async()=>{
 if(confirm('Decline '+s.emp+' leave from '+x.since+'?')){
 await request(api+'?id=eq.'+x.id+'&decision=eq.Pending',{decision:'Declined'},'PATCH');await load()}else info.textContent='Cancelled'})
 $('inbox').append(row)}
}
$('syncEss').onclick=()=>guard(load)
nav('accounts').addEventListener('click',()=>guard(load))
async function publish(kind){
 let s=links.find(x=>x.uid===sel.value),m=month.value,e=s&&who(s.emp)
 if(!s||!e||!active(e)||((e.email||'').trim().toLowerCase()!==s.email && !(!e.email?.trim()&&s.email.endsWith('@peoplepro.invalid')))||!/^\d{4}-\d{2}$/.test(m)){info.textContent='Choose a linked employee and month.';return}
 let content,label
 if(kind==='Payslip'){
 let f=file.files[0]
 if(!f||f.size>1000000||await f.slice(0,5).text()!=='%PDF-'){info.textContent='Select a PDF up to 1 MB.';return}
 content=await new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=reject;r.readAsDataURL(f)})
 label=f.name
 }else{
 let rows=data.attendance.filter(a=>a.employeeId===e.id&&a.date.startsWith(m+'-')).map(a=>[a.date,a.status,a.clockIn||'',a.clockOut||'',a.leaveId?(sessions29.label(leaveList().find(l=>l.id===a.leaveId)?.kind)||'Leave')+(a.otherPresent29?' + Present':''):'']).sort()
 if(!rows.length){info.textContent='No attendance for this month.';return}
 content=JSON.stringify(rows);label=rows.length+' attendance entries'}
 let prior=records.find(x=>x.staff===s.uid&&x.kind===kind&&x.since===m+'-01')
 if(!confirm((prior?'Replace ':'Publish ')+label+' for '+s.emp+' · '+s.full_name+' · '+m+'?')){info.textContent='Cancelled';return}
 let result=prior?await request(api+'?id=eq.'+prior.id,{content},'PATCH'):await request(api,{staff:s.uid,since:m+'-01',kind,content})
 if(result.length!==1)throw Error()
 await load();info.textContent=kind+' published for '+s.emp+' · '+m}
$('sendAtt').onclick=()=>guard(()=>publish('Attendance'))
$('sendPDF').onclick=()=>guard(()=>publish('Payslip'))
})()
;(()=>{
const api='/rest/v1/pp_desk',panel=$('accounts')
add(panel,`<div class="panel"><h2>Employee services</h2><p>Publish to one linked employee. Keep originals separately. Suspended accounts retain records. Withdraw outdated entries before replacing them.</p>
<button id="getDesk">Refresh services</button><p role="status" id="deskInfo"></p>
<form id="postDesk"><label>Employee<select required id="targetDesk" style="max-width:100%"></select></label><label>Update<select id="postType"></select></label><label>Effective date<input type="date" required id="effective"></label><label>Details<input required maxlength="900" id="memo"></label><label hidden id="attachLabel">File up to 1 MB<input type="file" id="attachment" style="max-width:100%"></label><button class="primary">Publish to employee</button></form>
<p>Start a shift with HH:MM in 24-hour time. Use one entry per day. Publish current balances manually after changes. Share birthday and anniversary notices with consent.</p>
<div id="publishedDesk"></div><h3>Service inbox</h3><p>Route operational requests to two different approvers or review directly in HR. Verify the HR record after approval. Miss Punch can post under active settings. Use Leave for leave cancellation.</p><div id="queueDesk"></div></div>`)
let kind=$('postType'),f=$('attachment'),pick=$('targetDesk'),info=$('deskInfo'),links=[]
for(let k of ['Announcement','Holiday','Weekly off','Shift','Leave balance','Comp off balance','Comp off used','Personal details','Photo','Qualification','Experience','CTC','Increment','Appointment letter','Confirmation letter','Form 16','Birthday','Work anniversary','Notice period','Clearance'])kind.add(new Option(k,k))
$('effective').value=today()
kind.onchange=()=>{f.value='';f.required=['Photo','Appointment letter','Confirmation letter','Form 16'].includes(kind.value);$('attachLabel').hidden=!f.required;f.accept=kind.value==='Photo'?'image/png,image/jpeg':'application/pdf'}
kind.onchange();pick.onchange=()=>{f.value='';$('memo').value=''}
const label=x=>x.emp+' · '+x.full_name
async function safe(fn){
 if(panel.inert)return
 panel.inert=true;info.textContent='Loading…'
 try{info.textContent=await fn()||''}catch{info.textContent='Unable to confirm. Refresh services before retrying.'}finally{panel.inert=false}}
function button(parent,title,fn){let b=document.createElement('button');b.textContent=title;b.onclick=()=>safe(fn);parent.append(b)}
async function load(){
 links=await request('/rest/v1/pp_staff_v1?select=uid,emp,email,full_name,review_ok&enabled=eq.true')
 let all=await request(api+'?select=id,staff,kind,day,note,stage,manager,hod,reply,trail,created&order=created.desc')
 pick.replaceChildren(new Option('Choose employee',''));pick.onchange()
 links.forEach(x=>pick.add(new Option(label(x),x.uid)))
 $('publishedDesk').replaceChildren();$('queueDesk').replaceChildren()
 for(let r of all){
 let s=links.find(x=>x.uid===r.staff);if(!s)continue
 let row=document.createElement('details'),title=document.createElement('summary'),body=document.createElement('p')
 title.textContent=s.emp+' · '+s.full_name+' · '+r.kind+' · '+r.day+' · '+r.stage
 body.style.whiteSpace='pre-line';body.textContent=r.note+'\n'+r.trail+(r.reply||'')
 let guidance=r.stage==='Published'?'':policy13.desk(r,all,s.emp)
 if(guidance)body.textContent+='\nPolicy review · '+guidance
 row.append(title,body);row.style.padding='12px';row.style.overflowWrap='anywhere'
 if(r.stage==='Published'){
 $('publishedDesk').append(row)
 button(row,'Withdraw publication',async()=>{if(confirm('Withdraw '+title.textContent+' from this employee?')){await request(api+'?id=eq.'+r.id,null,'DELETE');await load();return 'Withdrawn'}});continue}
 $('queueDesk').append(row)
 let gps=r.kind==='HR helpdesk'&&r.note.match(/^\[GPS (IN|OUT) ((?:[01]\d|2[0-3]):[0-5]\d)(\+1)?\]/)
 if(gps){
 let warning=document.createElement('p');warning.textContent='Employee-reported location. Verify shift, time and location before posting. Server receipt: '+new Date(r.created).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'});row.append(warning)
 if(r.stage==='Approved'&&validDate(r.day)&&!(data.gpsLog||[]).some(x=>x.id===r.id)){
 button(row,'Review in Attendance',async()=>{
 if(code15.guard(r.day)||!who(s.emp)||!active(who(s.emp)))return 'Check period and employee'
 let old=data.attendance.find(a=>a.employeeId===s.emp&&a.date===r.day)
 let mode=gps[1]==='IN'?'in':'out'
 if(old&&(old.status!=='Present'||old[mode==='in'?'clockIn':'clockOut']))return 'Existing record. Review manually.'
 nav('attendance').click();empPick.value=s.emp;attDay.value=r.day;load7()
 mode12.value=mode;$(mode==='in'?'inTime':'outTime').value=gps[2];if(mode==='out')$('nextDay').checked=!!gps[3]
 update7();$('attHint').textContent='Approved mobile request · check all details and save manually.'
 daily.scrollIntoView({block:'start'});return 'Punch opened for review'})}}
 if(!['Submitted','Manager','HOD','HR','Final review'].includes(r.stage))continue
 let reply=document.createElement('input');reply.maxLength=500;reply.placeholder='Reply visible to requester and assigned reviewers';reply.value=r.reply||'';row.append(reply)
 async function move(stage,extra={}){
 if(!confirm(title.textContent+' → '+stage+'?'+(guidance?'\n'+guidance:'')))return
 let result=await request(api+'?id=eq.'+r.id+'&stage=eq.'+encodeURIComponent(r.stage),{stage,reply:(stage==='Manager'?s.emp+' · '+s.full_name+' | ':'')+reply.value,...extra},'PATCH')
 if(!result.length)throw Error()
 await load();return 'Request updated'}
 if(r.stage==='Submitted'&&['Shift change','Outdoor duty','Comp off','Punch correction','Cancel leave','Resignation'].includes(r.kind)&&links.length>=3){
 let reviewers=['Manager','HOD'].map(role=>{
 let select=document.createElement('select');select.style.maxWidth='100%';select.add(new Option(role,''))
 links.filter(x=>x.uid!==s.uid&&x.review_ok).forEach(x=>select.add(new Option(label(x),x.uid)));let target=code15.route(s.uid)?.[role.toLowerCase()]
 if(target&&links.some(x=>x.uid===target&&x.review_ok&&x.uid!==s.uid))select.value=target
 row.append(select);return select})
 button(row,'Route to Manager → HOD',()=>{
 let [manager,hod]=reviewers.map(x=>x.value)
 if(!manager||!hod||manager===hod)return 'Select two different reviewers.'
 if(!confirm('Share this request with '+reviewers.map(x=>x.selectedOptions[0].text).join(' → ')+'?'))return
 return move('Manager',{manager,hod})})}
 if(r.stage==='Submitted'||(r.stage==='Manager'&&!r.manager)||(r.stage==='HOD'&&!r.hod))button(row,'HR review',()=>move('HR'))
 if(r.stage==='HR')button(row,'Send for final review',()=>move('Final review'))
 if(r.stage==='Final review')button(row,'Approve',()=>move('Approved'))
 button(row,'Decline',()=>move('Declined'))}
 return 'Employee services refreshed'}
$('getDesk').onclick=()=>{if(panel.inert)load().catch(()=>info.textContent='Refresh services to retry.');else safe(load)}
nav('accounts').addEventListener('click',()=>{load().catch(()=>info.textContent='Refresh services to retry.')})
$('postDesk').onsubmit=ev=>{
 ev.preventDefault();safe(async()=>{
 let s=links.find(x=>x.uid===pick.value),day=$('effective').value,note=$('memo').value.trim(),k=kind.value,filedata=null
 if(!s||!note)return 'Select employee and add details.'
 if(k==='Shift'&&!/^([01]\d|2[0-3]):[0-5]\d/.test(note))return 'Start shift details with HH:MM.'
 if(f.required){
 let a=f.files[0];if(!a||a.size>1000000)return 'File must be 1 MB or smaller.'
 let raw=await new Promise((ok,no)=>{let reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(a)})
 if(k==='Photo'){if(!/^data:image\/(jpeg|png);base64,/.test(raw))return 'Use PNG or JPEG.';filedata=raw}
 else{if(await a.slice(0,5).text()!=='%PDF-')return 'Use PDF.';filedata=raw.split(',')[1]}}
 if(!confirm('Publish '+k+' · '+day+' · '+(f.files[0]?.name||note)+' to '+label(s)+'?'))return 'Cancelled'
 await request(api,{staff:s.uid,kind:k,day,note,filedata,stage:'Published'});await load();return 'Published to '+s.emp})}
})()

;const policy13=(()=>{
const names=['Punch corrections / month','Gate passes / month','Gate minutes / day & month','Gate backdate days','Gate advance days','Leave backdate days','PL days per request','SL days per request','Late grace minutes (0 = off)','Early exit grace (0 = off)']
const blank={format:1,rules:names.map(()=>0),grades:[],shifts:[],route:'HR',notes:''}
const versions=()=>data.policyHistory||[], assignments=()=>data.policyRoster||[]
const latest=(list,date)=>list.reduce((m,v)=>v.from<=date&&(!m||v.from>=m.from)?v:m,null)
const at=date=>latest(versions(),date), roster=(id,date)=>latest(assignments().filter(x=>x.id===id),date)
const num=x=>Number.isInteger(x)&&x>=0&&x<=3650
const check=(x)=>{let ok=(a,n,test)=>Array.isArray(a)&&a.length<=100&&a.every(r=>Array.isArray(r)&&r.length===n&&typeof r[0]==='string'&&/^[\w .()-]{1,48}$/.test(r[0])&&r[0].trim()&&test(r.slice(1)))&&new Set(a.map(r=>r[0].trim().toLowerCase())).size===a.length
return x?.format===1&&Array.isArray(x.rules)&&x.rules.length===names.length&&x.rules.every(num)&&ok(x.grades,6,r=>r.every(num))&&ok(x.shifts,3,r=>r.every(t=>typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t))&&r[0]!==r[1])&&['HR','Manager → HOD → HR'].includes(x.route)&&typeof x.notes==='string'&&x.notes.length<=1500}
const valid=x=>(x.extraReviews===undefined||Array.isArray(x.extraReviews)&&x.extraReviews.every(r=>r&&validDate(r.day)&&num(r.minutes)&&["id","ref","choice","stamp"].every(k=>typeof r[k]==="string")))&&(x.policyHistory===undefined||Array.isArray(x.policyHistory)&&x.policyHistory.every(v=>check(v)&&validDate(v.from)))&&(x.policyRoster===undefined||Array.isArray(x.policyRoster)&&x.policyRoster.every(r=>r&&validDate(r.from)&&['id','grade','shift'].every(k=>typeof r[k]==='string')))
add(menu,'<button data-tab="policies">Policy Centre</button>')
add($('work'),`<section id="policies" hidden><style>
#policies .gr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:12px}
#policies .gr>*{min-width:0}#policies input,#policies select,#policies textarea{width:100%;box-sizing:border-box;max-width:100%}
#policies textarea{padding:12px;border-radius:10px;border:1px solid #b9ccda;font:inherit}
#policies summary{font-weight:bold;cursor:pointer;padding:10px 0}
#policies .panel{min-width:0;overflow-wrap:anywhere}#policies button{margin:4px 0}
#policies .mini{background:#e8f6f2;padding:14px;border-radius:12px;color:#155850;white-space:pre-line;margin:12px 0}
#policies .opsScroll td{max-width:none}
</style><div class="hero"><small>OWNER • POLICY CENTRE</small><h1>Work rules & exceptions</h1><div id="pLive"></div></div>
<div class="panel"><h2>Monthly review</h2><div class="gr"><label>Review month<input id="pMonth" type="month"></label><label>Employee<select id="pFilter"></select></label></div>
<div class="mini" id="pTotals"></div><div class="opsScroll"><table><thead><tr><th>Date</th><th>Employee</th><th>Shift</th><th>In</th><th>Out</th><th>Review</th></tr></thead><tbody id="pRows"></tbody></table></div><button id="pCsv" class="secondary">Export exceptions CSV</button>
<p class="opsNote">Flags are for HR review only. No automatic absence, overtime payment or salary deduction. Unmarked days are excluded.</p></div>
<details class="panel" open><summary>1 • Policy drafts & effective dates</summary>
<label>Load private rules file<input type="file" id="pFile" accept=".json"></label>
<p id="pMsg" role="status"></p><div class="gr"><label>Saved versions<select id="pHistory"></select></label><label>Effective from<input type="date" id="pFrom"></label></div>
<button id="pLoad" class="secondary">Load as draft</button>
<h3>Attendance & leave</h3><p class="opsNote">Zero disables a limit. Dates use IST. Limits guide HR reviews. PL uses full days.</p><div class="gr" id="pLimits"></div>
<label>Preferred review route<select id="pRoute"><option>HR</option><option>Manager → HOD → HR</option></select></label>
<h3>Grade rules</h3><p>Carry-forward caps in days, not earned balances. Last field is months before PL use.</p>
<div id="pGrades"></div><button class="secondary" id="pNewGrade">+ Grade</button>
<h3>Shift library</h3><p>Earlier finish times roll into the next day.</p><div id="pShifts"></div><button id="pNewShift" class="secondary">+ Shift</button>
<label>Approval, OT and payroll instructions<textarea maxlength="1500" rows="5" id="pNotes"></textarea></label>
<div class="mini" id="pPlan"></div><button class="secondary" id="pDraft">Save private draft</button> <button class="primary" id="pApply">Activate version</button>
</details>
<details class="panel" open><summary>2 • Grade & shift assignments</summary>
<div class="gr"><label>Employee<select id="pStaff"></select></label><label>From<input id="pStart" type="date"></label><label>Grade<select id="pGrade"></select></label><label>Shift<select id="pShift"></select></label></div>
<div class="mini" id="pInfo"></div><button class="primary" id="pAssign">Save assignment</button>
<div class="opsScroll"><table><thead><tr><th>From</th><th>Employee</th><th>Grade</th><th>Shift</th></tr></thead><tbody id="pLog"></tbody></table></div></details>
</section>`)
const opts=(node,arr)=>{let old=node.value;node.replaceChildren(...arr.map(([k,v])=>new Option(v,k)));if(arr.some(x=>x[0]===old))node.value=old}
function input(parent,title,type,value){
 let l=document.createElement('label'),i=document.createElement('input');l.textContent=title;i.type=type;i.value=value;i.required=true
 if(type==='number'){i.min=0;i.max=3650}
 l.append(i);parent.append(l);return i}
names.forEach(n=>input($('pLimits'),n,'number',0))
function line(grade,a){
 let box=document.createElement('div');box.className='gr mini'
 ;(grade?['Grade','SL','CL','PL','CO','PL wait']:['Code','Start','Finish']).forEach((n,i)=>input(box,n,!i?'text':grade?'number':'time',a[i]))
 let b=document.createElement('button');b.className='secondary';b.textContent='Remove';b.onclick=()=>{box.remove();preview()};box.append(b);$(grade?'pGrades':'pShifts').append(box)}
$('pNewGrade').onclick=()=>line(true,['',0,0,0,0,0]);$('pNewShift').onclick=()=>line(false,['','',''])
function fill(v){
 $('pGrades').replaceChildren();$('pShifts').replaceChildren()
 v.grades.forEach(r=>line(true,r));v.shifts.forEach(r=>line(false,r))
 ;[...$('pLimits').querySelectorAll('input')].forEach((e,i)=>e.value=v.rules[i])
 $('pRoute').value=v.route;$('pNotes').value=v.notes;$('pFrom').value=v.from>=today()?v.from:today();preview()}
function collect(){
 const values=node=>[...node.querySelectorAll('input')].map(i=>i.type==='number'?i.valueAsNumber:i.value.trim())
 return {format:1,from:$('pFrom').value,stamp:new Date().toISOString(),rules:values($('pLimits')),grades:[...$('pGrades').children].map(values),shifts:[...$('pShifts').children].map(values),route:$('pRoute').value,notes:$('pNotes').value}}
function preview(){
 let v=collect()
 $('pPlan').textContent=check(v)?v.grades.length+' grades · '+v.shifts.length+' shifts · '+v.shifts.filter(r=>r[1]>r[2]).length+' overnight. Changes stay in the editor until saved.':'Check missing fields, duplicate codes, identical times or invalid numbers.'}
$('policies').oninput=preview
$('pFile').onchange=async e=>{
 let f=e.target.files[0];if(!f)return
 try{if(f.size>64000)throw Error();let x=JSON.parse(await f.text());if(!check(x))throw Error();fill(x);$('pMsg').textContent='Preview loaded. Review dates and rules before activation.'}
 catch{$('pMsg').textContent='Invalid policy file. Use the PeoplePro rules format.'}e.target.value=''}
function lists(){
 opts($('pHistory'),[['','Private draft'],...versions().map((v,i)=>[String(i),'v'+(i+1)+' · '+v.from+' · '+String(v.stamp||'').slice(0,16)+' UTC']).reverse()])
 let v=at(today());$('pLive').textContent=v?'Active since '+v.from+' · '+v.route:'No active version · review a draft first'
 let people=data.employees.filter(active).map(e=>[e.id,e.id+' · '+e.name])
 opts($('pFilter'),[['','All active employees'],...people]);opts($('pStaff'),[['','Select employee'],...people])
 $('pLog').replaceChildren();for(let a of [...assignments()].reverse()){let tr=$('pLog').insertRow();[a.from,a.id,a.grade,a.shift].forEach(x=>td(tr,x))}
 opts($("pWorker"),[["","Select employee"],...people]);workView();setup();audit()}
$('pLoad').onclick=()=>fill(versions()[$('pHistory').value]||data.policyDraft||blank)
async function persist(activate){
 let v=collect();if(!check(v)||!validDate(v.from))return alert('Check draft fields and date.')
 if(activate){
 if(v.from<today())return alert('Choose today or later.')
 if(!confirm('Apply this version from '+v.from+'? A later version for the same date takes priority. No pay changes.'))return
 ;(data.policyHistory??=[]).push(v)}
 data.policyDraft=v;await save();lists();$('pMsg').textContent=activate?'Version saved. Check effective date.':'Draft saved. Live rules unchanged.'}
$('pDraft').onclick=()=>persist(false);$('pApply').onclick=()=>persist(true)
function setup(){
 let d=$('pStart').value,v=at(d)||blank,id=$('pStaff').value,a=roster(id,d)
 opts($('pGrade'),[['','Unassigned'],...v.grades.map(r=>[r[0],r[0]])])
 opts($('pShift'),[['','Unassigned'],...v.shifts.map(([k,s,t])=>[k,k+' · '+s+' – '+t+(t<s?' +1':'')])])
 $('pGrade').value=a?.grade||'';$('pShift').value=a?.shift||'';info()}
function info(){
 calc();let v=at($('pStart').value),g=v?.grades.find(r=>r[0]===$('pGrade').value)
 $('pInfo').textContent=!v?'Activate a version covering this date first.':g?'Caps · SL '+g[1]+' / CL '+g[2]+' / PL '+g[3]+' / CO '+g[4]+' days. PL wait '+g[5]+' months.':'Select a grade to see caps.'}
$('pGrade').onchange=info;$('pStart').onchange=$('pStaff').onchange=setup
$('pAssign').onclick=async()=>{
 let id=$('pStaff').value,from=$('pStart').value,grade=$('pGrade').value,shift=$('pShift').value
 if(code15.guard(from))return; if(!who(id)||!validDate(from)||!at(from)||from<who(id).doj)return alert('Check effective date and employee.')
 if(!confirm('Assign '+(grade||'no grade')+' / '+(shift||'no shift')+' to '+id+' from '+from+'?'))return
 ;(data.policyRoster??=[]).push({id,from,grade,shift});await save();lists()}
function flags(a,v=at(a.date)){
 let f=[],s=roster(a.employeeId,a.date)?.shift,t=v?.shifts.find(r=>r[0]===s)
 if(a.status!=='Present')return [s,[]]
 if(!a.clockIn||!a.clockOut)f.push(!a.clockIn&&!a.clockOut?'Status only':!a.clockIn?'Missing IN':'Missing OUT')
 if(s&&!t)f.push('Review shift code')
 if(t){
 let start=minute7(t[1]),end=minute7(t[2])+(t[2]<t[1]?1440:0)
 let late=a.clockIn?minute7(a.clockIn)-start:0,early=a.clockOut?end-minute7(a.clockOut)-(a.clockOut.endsWith('+1')?1440:0):0
 if(v.rules[8]&&late>v.rules[8])f.push('Late '+late+'m')
 if(v.rules[9]&&early>v.rules[9])f.push('Early '+early+'m')
 if(a.clockIn&&a.clockOut&&a.clockOut.endsWith('+1')!==(end>=1440))f.push('Check overnight date')}
 return [s,f]}
let report=[]
function audit(){
 let m=$('pMonth').value,id=$('pFilter').value,ids=new Set(data.employees.filter(active).map(e=>e.id))
 $('pRows').replaceChildren();report=[];let n=0
 for(let a of data.attendance){if(!m||!a.date.startsWith(m+'-')||!ids.has(a.employeeId)||id&&id!==a.employeeId)continue
 n++;let [s,f]=flags(a);if(!f.length)continue
 let line=[a.date,a.employeeId,s||'—',a.clockIn||'—',a.clockOut||'—',f.join(' · ')];report.push(line)
 if(report.length<=300){let tr=$('pRows').insertRow();line.forEach(x=>td(tr,x))}}
 $('pCsv').disabled=!report.length;$('pTotals').textContent=n+' attendance records · '+report.length+' to review'+(report.length>300?' · first 300 shown':'')}
$('pFilter').onchange=$('pMonth').onchange=audit
$('pCsv').onclick=()=>csvOut('Attendance-review-'+$('pMonth').value,[['Day','Employee','Shift','In','Out','Flags'],...report])
nav('policies').onclick=()=>{
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===nav('policies'))
 for(let s of document.querySelectorAll('main section'))s.hidden=s.id!=='policies'
 $('pMonth').value=today().slice(0,7);$('pStart').value=today()
 lists();fill(data.policyDraft||at(today())||blank);window.scrollTo(0,0)}
function leave(r){
 r={...r,kind:sessions29.base(r.kind)}
 let v=at(r.start);if(!v)return ''
 let a=v.rules,g=v.grades.find(x=>x[0]===roster(r.employeeId,r.start)?.grade),d=who(r.employeeId)?.doj
 if(['PL','SL','CL'].includes(r.kind)&&a[5]&&(Date.parse(today())-Date.parse(r.start))/86400000>a[5])return 'Backdate exceeds '+a[5]+' days'
 let cap=r.kind==='PL'?a[6]:r.kind==='SL'?a[7]:0
 if(cap&&duration(r)>cap)return r.kind+' limit is '+cap+' days'
 if(r.kind==='PL'&&g&&d&&g[5]){
 let z=new Date(d);z.setUTCMonth(z.getUTCMonth()+g[5]);if(z.getUTCDate()!==Number(d.slice(-2)))z.setUTCDate(0)
 if(r.start<z.toISOString().slice(0,10))return 'PL wait is '+g[5]+' months from joining'}
 return ''}
function desk(r,all,id){
 let v=at(r.day);if(!v)return ''
 let a=v.rules,g=x=>x.kind==='Outdoor duty'&&x.note.startsWith('[Gate pass | '),p=r.kind==='Punch correction',lines=[v.route]
 let others=all.filter(x=>x.id!==r.id&&x.staff===r.staff&&!['Declined','Withdrawn'].includes(x.stage)&&x.day.slice(0,7)===r.day.slice(0,7))
 if(p||g(r)){
 let list=others.filter(x=>p?x.kind===r.kind:g(x)),limit=a[p?0:1]
 lines.push((list.length+1)+' requests including pending'+(limit?' / '+limit:''))
 if(limit&&list.length+1>limit)lines.push('Over monthly limit')
 if(p&&list.some(x=>x.day===r.day))lines.push('Duplicate date')
 let days=(Date.parse(r.day)-Date.parse((r.created&&Number.isFinite(Date.parse(r.created))?new Date(Date.parse(r.created)+19800000).toISOString().slice(0,10):today())))/86400000
 if(p&&days>0)lines.push('Future punch')
 if(!p){
 let mins=[r,...list].map(x=>Number(x.note.match(/\| (\d+) min\]/)?.[1]))
 if(mins.some(x=>!x))lines.push('Verify duration')
 else if(a[2]&&mins.reduce((x,y)=>x+y,0)>a[2])lines.push('Over minute limit')
 if(a[3]&&days< -a[3]||a[4]&&days>a[4])lines.push('Outside date window')
 lines.push('Check signed pass')}}
 if(r.kind==='Comp off'||r.kind==='HR helpdesk'&&r.note.startsWith('[Extra work payment review]')){
 lines.push('Verify worked day and check duplicate payment')
 let old=workList().findLast(x=>x.id===id&&x.day===r.day)
 if(old)lines.push('Existing review: '+old.choice)
 if(others.some(x=>x.day===r.day&&(x.kind==='Comp off'||x.note.startsWith('[Extra work payment review]'))))lines.push('Another claim on this date')}
 return lines.join(' · ')}
$('policies').insertAdjacentHTML('beforeend',`<details class="panel"><summary>3 • Carry-forward preview</summary><p>Choose an employee, grade and effective date above. Enter closing balances before new credits. Preview only. Confirm annual credit treatment before posting balances.</p><div class="gr" id="pCf"></div><div class="mini" id="pCfOut"></div></details>
<details class="panel"><summary>4 • Extra work & payroll review</summary>
<p>Record a review decision for an employee and work date. A new decision replaces the earlier choice for that day in the current view. No change to payroll or balances.</p>
<div class="gr"><label>Employee<select id="pWorker"></select></label><label>Work date<input type="date" id="pWorkDay"></label><label>Minutes<input type="number" id="pWorkMin" min="1" max="1440"></label><label>Review outcome<select id="pChoice"><option>Pending verification</option><option>Comp off</option><option>Payment review</option><option>Cancelled</option></select></label></div>
<label>Approval reference or reason<input id="pRef" maxlength="120"></label>
<div class="mini" id="pExisting"></div><button class="primary" id="pRecord">Save review</button> <button class="secondary" id="pWorkCsv">Export latest reviews</button>
<div class="opsScroll"><table><thead><tr><th>Employee</th><th>Date</th><th>Minutes</th><th>Outcome</th><th>Reference</th><th>Saved UTC</th></tr></thead><tbody id="pWorkLog"></tbody></table></div></details>`)
let categories=['SL','CL','PL','CO']
categories.forEach(k=>{let i=input($('pCf'),k+' days','number',0);i.step='0.5';i.oninput=calc})
function calc(){
 let g=at($('pStart').value)?.grades.find(r=>r[0]===$('pGrade').value)
 $('pCfOut').textContent=g?[...$('pCf').querySelectorAll('input')].map((i,j)=>categories[j]+' · '+(i.checkValidity()?Math.min(i.valueAsNumber,g[j+1])+' within cap / '+Math.max(0,i.valueAsNumber-g[j+1])+' above cap':'check input')).join('\n'):'Select a grade above.'}
const workList=()=>data.extraReviews||[]
function previous(){
 let a=workList().findLast(x=>x.id===$('pWorker').value&&x.day===$('pWorkDay').value)
 $('pExisting').textContent=a?'Existing · '+a.choice+' · '+a.minutes+' min · '+a.ref:'No prior review for this date.'
 return a}
$('pWorkDay').onchange=$('pWorker').onchange=previous
const workRow=a=>[a.id,a.day,a.minutes,a.choice,a.ref,a.stamp]
function workView(){
 previous();$('pWorkLog').replaceChildren()
 for(let a of workList().slice(-200).reverse()){let tr=$('pWorkLog').insertRow();workRow(a).forEach(x=>td(tr,x))}
 $('pWorkCsv').disabled=!workList().length}
$('pWorkCsv').onclick=()=>csvOut('Extra-work-latest',[['Employee','Work date','Minutes','Review','Reference','UTC'],...[...new Map(workList().map(a=>[JSON.stringify([a.id,a.day]),a])).values()].map(workRow)])
$('pRecord').onclick=async()=>{
 let id=$('pWorker').value,day=$('pWorkDay').value,minutes=$('pWorkMin').valueAsNumber,ref=$('pRef').value.trim(),choice=$('pChoice').value
 if(!who(id)||!validDate(day)||day>today()||day<who(id).doj||!num(minutes)||!minutes||minutes>1440||!ref)return alert('Check employee, date, minutes and approval reference.')
 let old=previous()
 if(old&&old.choice===choice&&old.minutes===minutes&&old.ref===ref)return alert('Already recorded.')
 if(!confirm((old?'Supersede '+old.choice+'? Verify no payment or credit was already posted. ':'')+id+' · '+day+' · '+choice+' · '+minutes+' minutes?'))return
 ;(data.extraReviews??=[]).push({id,day,minutes,choice,ref,stamp:new Date().toISOString()})
 await save();$('pRef').value='';$('pWorkMin').value='';workView()}

return {valid,leave,desk,flags,at,roster}
})()

;const code15=(()=>{
const now=()=>new Date().toISOString(), month=()=>today().slice(0,7),list=k=>data[k]||[],push=(k,x)=>(data[k]??=[]).push({...x,stamp:now()})
function latest(k,id,m){return list(k).reduce((a,b)=>b.id===id&&b.month<=m&&(!a||a.month<=b.month)?b:a,null)}
const locked=d=>!!list('periodLog').findLast(x=>x.month===d.slice(0,7))?.lock
function guard(d){if(!locked(d))return false;alert(d.slice(0,7)+' is locked. Unlock in HR Operations first.');return true}
const dateAt=(m,i)=>m+'-'+String(i).padStart(2,'0'),days=m=>new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate()
const people=()=>data.employees.filter(active)
const validMonth=m=>typeof m==='string'&&validDate(m+'-01')
function valid(x){
 for(let k of ['periodLog','runLog','increaseLog','creditLog','rateLog','routeLog','gpsLog']){
 if(x[k]!==undefined&&(!Array.isArray(x[k])||!x[k].every(r=>r&&typeof r.stamp==='string'&&validMonth(r.month)&&(k!=='runLog'||Array.isArray(r.rows)&&r.rows.every(Array.isArray))&&(k!=='increaseLog'||Number.isFinite(r.basic)&&r.basic>0)&&(k!=='creditLog'&&k!=='rateLog'||Array.isArray(r.rates)&&r.rates.length===3&&r.rates.every(n=>Number.isFinite(n)&&n>=0)))))return false}
 return true}
function pay(e,m){let z=latest('increaseLog',e.id,m);return z?{...e,basic:String(z.basic)}:e}
function stats(a){
 let code=policy13.roster(a.employeeId,a.date)?.shift,sh=policy13.at(a.date)?.shifts.find(s=>s[0]===code)
 let start=sh&&minute7(sh[1]),end=sh&&minute7(sh[2])+(sh[2]<sh[1]?1440:0)
 return [code||'',sh&&a.clockIn?Math.max(0,minute7(a.clockIn)-start):0,sh&&a.clockOut?Math.max(0,end-minute7(a.clockOut)-(a.clockOut.endsWith('+1')?1440:0)):0]}
const select=(id,rows)=>{let e=$(id),v=e.value;e.replaceChildren(...rows.map(([k,t])=>new Option(t,k)));if(rows.some(([k])=>k===v))e.value=v}
const tableRows=(id,rows)=>{let body=$(id);body.replaceChildren();for(let r of rows){let tr=body.insertRow();for(let x of r)td(tr,x)}}
add(menu,'<button data-tab="operations">HR Operations</button>')
add($('work'),`<section id="operations" hidden><style>
#operations .grid14{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:12px;align-items:end}
#operations :is(input,select){max-width:100%;width:100%;min-width:0;box-sizing:border-box}#operations .grid14>*{min-width:0}
#operations summary{cursor:pointer;font-size:17px;font-weight:bold;padding:7px 0}
#operations .panel{overflow-wrap:anywhere;min-width:0}#operations button{margin:5px 0}
#operations .read14,#events14{background:#edf7f5;padding:14px;border-radius:12px;line-height:1.6;white-space:pre-line;margin:12px 0}
#operations .opsScroll{max-height:360px}#operations td{white-space:nowrap}
#matrix14 td:first-child,#matrix14 th:first-child{position:sticky;left:0;background:#f4faf9;max-width:170px;overflow:hidden;text-overflow:ellipsis;z-index:1}
#matrix14 th:first-child{z-index:2}#matrix14 td{padding:10px;font-size:13px}
#matrix14 [data-code="P"]{background:#dcf6ea;color:#09624f}#matrix14 [data-code="A"],#matrix14 [data-code="!"]{color:#9c362b;background:#ffede7}
#bulk14{overflow:auto;max-height:220px}#bulk14 label{display:flex;flex-direction:row;align-items:center;gap:10px}#bulk14 input{width:18px;height:18px}
#opsMetrics b{display:block;font-size:24px}#opsMetrics div{padding:14px;border-radius:14px;background:white;border:1px solid #dae6eb}
#operations progress{accent-color:#087b71;width:100%}
</style><div class="hero"><small>PEOPLEPRO / HR MIS</small><h1>Monthly operations</h1><span id="state14"></span></div>
<div class="panel grid14"><label>Month<input type="month" id="m14"></label><label>Department<select id="dep14"></select></label><label>Employee<select id="staff14"></select></label></div>
<div id="opsMetrics" class="grid14"></div><div class="panel"><h2>Department overview</h2><div class="opsScroll"><table><thead><tr><th>Team</th><th>Staff</th><th>Present</th><th>Absent</th><th>Leave</th><th>Days marked</th></tr></thead><tbody id="deptRows14"></tbody></table></div><button class="secondary" id="misCsv">Download MIS</button></div>
<details class="panel" open><summary>Monthly muster & timing</summary><p>P present · A absent · L leave · H holiday · W weekly off · ! incomplete punch · ? status only · – unmarked · blank outside service</p>
<div class="opsScroll"><table id="matrix14"><thead id="head14"></thead><tbody id="body14"></tbody></table></div>
<p class="opsNote">Minutes are measured against assigned shift times before grace. No automatic deductions. First 150 employees shown. Exports cover all filtered staff.</p>
<button class="secondary" id="musterCsv">Muster CSV</button> <button class="secondary" id="timingCsv">Daily timings CSV</button></details>
<details class="panel"><summary>Attendance lock · all departments</summary><p>Portal-level control for manual punches, imports, GPS posting and leave changes. Unlock before corrections.</p><label>Reason<input id="lockReason" maxlength="150"></label><button class="primary" id="lock14"></button><div class="read14" id="locks14"></div></details>
<details class="panel"><summary>Bulk assignment · active employees</summary><div class="grid14"><label>Effective from<input type="date" id="from14"></label><label>Grade<select id="grade14"></select></label><label>Shift<select id="shift14"></select></label></div><button class="secondary" id="all14">Select eligible</button> <button class="secondary" id="none14">Clear</button><div id="bulk14"></div><p id="count14"></p><button class="primary" id="assign14">Review assignments</button></details>
<details class="panel"><summary>Leave credit & ledger</summary><p>Configure monthly credits per grade from the selected month. Only employees with a full month of active service and a grade on day one qualify. Review before posting. Opening balances and carry-forward are separate.</p>
<div class="grid14"><label>Grade at month start<select id="rateGrade"></select></label>${['SL','CL','PL'].map(k=>'<label>'+k+' days / month<input type="number" min="0" max="31" step="0.5" id="rate'+k+'"></label>').join('')}</div>
<button class="secondary" id="setRates">Save grade rates</button><p id="rateText"></p>
<div class="opsScroll"><table><thead><tr><th>Employee</th><th>Grade</th><th>SL</th><th>CL</th><th>PL</th><th>State</th></tr></thead><tbody id="creditRows"></tbody></table></div><button id="post14" class="primary">Post filtered credits</button> <button id="ledger14" class="secondary">Year ledger CSV</button></details>
<details class="panel"><summary>Basic salary revisions</summary><p>Choose one employee above. Applies from the first day of the selected payroll month. Employee Master retains the original baseline. Recheck statutory components after revisions.</p><div class="grid14"><label>New basic ₹<input id="basic14" type="number" min="1" max="99999999" step=".01"></label><label>Approval reference<input id="ref14" maxlength="90"></label></div><div class="read14" id="diff14"></div><button id="raise14" class="primary">Review revision</button><div id="raises14" class="read14"></div></details>
<details class="panel"><summary>Payroll register · all departments</summary><p>Open Payroll to calculate and save a reviewed run. Each version keeps the figures at the time of approval. Recheck after corrections. No bank transfers or payslip publication.</p><button class="secondary" id="pay14">Open payroll</button><div id="runs14"></div></details>
<details class="panel"><summary>Employee approval hierarchy</summary><p>Set a default Manager and HOD for eligible service requests. HR confirms routing per request in User Management. Existing requests and permissions stay unchanged.</p><button class="secondary" id="fetch14">Load eligible accounts</button><div class="grid14"><label>Requester<select id="requester14"></select></label><label>Manager<select id="manager14"></select></label><label>HOD<select id="hod14"></select></label></div><button class="primary" id="route14">Save route</button> <button id="reset14" class="secondary">Clear route</button><p id="routeText"></p></details></section>`)
add($('dashboard'),'<div class="panel"><h2>Celebrations · next 30 days</h2><div id="events14"></div><button class="secondary" id="go14">Monthly HR MIS →</button></div>')
function events(){
 let out=[],base=today()
 for(let i=0;i<30;i++){
 let d=new Date(Date.parse(base)+86400000*i).toISOString().slice(0,10)
 for(let e of people())for(let k of ['dob','doj'])if(e.doj<=d&&e[k]&&e[k]<d&&e[k].slice(5)===d.slice(5))out.push((i?d:'Today')+' · '+e.name+' · '+(k==='dob'?'Birthday':(+d.slice(0,4)-Number(e.doj.slice(0,4)))+' year work anniversary'))}
 $('events14').textContent=out.join('\n')||'No upcoming dates in active employee records.'}
const m=()=>$('m14').value,staff=()=>$('staff14').value
const scope=()=>data.employees.filter(e=>(!$('dep14').value||e.dept===$('dep14').value)&&(!staff()||staff()===e.id)&&e.doj<=dateAt(m(),days(m()))&&(!e.exit||e.exit>=m()+'-01')&&(active(e)||e.exit))
function draw(){
 if(!validMonth(m()))$('m14').value=month()
 let period=m(),n=days(period),rows=scope(),per=new Map(),logs=new Map(),matrix=[],timing=[],marked=0,gaps=0,late=0,early=0
 for(let a of data.attendance)if(a.date.startsWith(period+'-'))logs.set(JSON.stringify([a.employeeId,a.date]),a)
 let head=['Employee',...Array.from({length:n},(_,i)=>i+1),'Late min','Early min']
 tableRows('head14',[head]);for(let c of [...$('head14').querySelectorAll('td')]){let th=document.createElement('th');th.textContent=c.textContent;c.replaceWith(th)}
 for(let e of rows){
 let row=[e.id+' · '+e.name],l=0,h=0
 if(!per.has(e.dept))per.set(e.dept,[e.dept,0,0,0,0,0,0])
 let dep=per.get(e.dept);dep[1]++
 for(let i=1;i<=n;i++){
 let day=dateAt(period,i),a=logs.get(JSON.stringify([e.id,day]))
 if(day<e.doj||e.exit&&day>e.exit){row.push('');continue}
 if(day<=today())dep[6]++
 if(!a){row.push('–');continue}
 if(day<=today()){marked++;dep[5]++}
 let code=({Present:'P',Absent:'A',Leave:'L',Holiday:'H','Weekly Off':'W'})[a.status]||'?'
 if(code==='P'){dep[2]++;if(!a.clockIn||!a.clockOut){code=a.clockIn||a.clockOut?'!':'?';gaps++}}
 if(code==='L')dep[4]++;if(code==='A')dep[3]++
 let [s,b,c]=stats(a);l+=b;h+=c
 timing.push([e.id,day,a.status,s,a.clockIn||'',a.clockOut||'',length7(a),b,c,policy13.flags(a)[1].join(' / ')])
 row.push(code)}
 matrix.push([...row,l,h]);late+=l;early+=h}
 tableRows('body14',matrix.slice(0,150))
 for(let c of $('body14').querySelectorAll('td'))c.dataset.code=c.textContent
 let mis=[...per.values()]
 tableRows('deptRows14',mis.map(x=>x.slice(0,6)))
 mis.forEach((x,i)=>{let bar=document.createElement('progress');bar.max=x[6]||1;bar.value=x[5];$('deptRows14').rows[i].cells[5].append(' / '+x[6]+' ',bar)})
 $('opsMetrics').replaceChildren()
 for(let [label,v] of [['Employees',rows.length],['Marked through today',marked],['Punch gaps',gaps],['Late / early min',late+' / '+early]]){
 let box=document.createElement('div'),b=document.createElement('b');b.textContent=v;box.append(label,b);$('opsMetrics').append(box)}
 $('misCsv').onclick=()=>csvOut('MIS-'+period,[['Department','Staff','Present','Absent','Leave','Marked to date','Expected to date'],...mis])
 $('musterCsv').onclick=()=>csvOut('Muster-'+period,[head,...matrix])
 $('timingCsv').onclick=()=>csvOut('Timing-'+period,[['ID','Date','Status','Shift','In','Out','Duration','Late min','Early min','Review'],...timing])
 $('state14').textContent=period+' · '+(locked(period)?'Attendance locked':'Attendance open')
 $('lock14').textContent=locked(period)?'Unlock month':'Lock month'
 $('locks14').textContent=list('periodLog').filter(x=>x.month===period).slice(-10).reverse().map(x=>x.stamp.slice(0,16)+' UTC · '+(x.lock?'Locked':'Unlocked')+' · '+x.reason).join('\n')||'No changes'
 let grades=policy13.at(period+'-01')?.grades||[]
 select('rateGrade',[['','Choose grade'],...grades.map(x=>[x[0],x[0]])]);rates();credits();bulk();diff()
 $('runs14').replaceChildren()
 for(let r of list('runLog').filter(x=>x.month===period).reverse()){
 let b=document.createElement('button');b.className='secondary';b.textContent='↓ '+r.stamp.slice(0,16)+' UTC · '+r.rows.length+' employees · '+r.ref
 b.onclick=()=>csvOut('Payroll-'+period,[runHead,...r.rows]);$('runs14').append(b)}
 if(!$('runs14').childNodes.length)$('runs14').textContent='No saved runs.'}
function filter(){
 select('staff14',[['','All employees'],...data.employees.filter(e=>!$('dep14').value||$('dep14').value===e.dept).map(e=>[e.id,e.id+' · '+e.name])])
 $('basic14').value=$('ref14').value='';draw()}
nav('operations').onclick=()=>{
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===nav('operations'))
 for(let s of document.querySelectorAll('main section'))s.hidden=s.id!=='operations'
 $('m14').value=month();$('from14').value=today()
 select('dep14',[['','All departments'],...[...new Set(data.employees.map(e=>e.dept))].map(x=>[x,x])]);filter();window.scrollTo(0,0)}
$('go14').onclick=()=>nav('operations').click()
$('dep14').onchange=$('staff14').onchange=$('m14').onchange=filter
$('lock14').onclick=async()=>{
 let reason=$('lockReason').value.trim(),lock=!locked(m())
 if(!reason)return alert('Add a reason.')
 if(!confirm((lock?'Lock':'Unlock')+' attendance for all employees in '+m()+'?'))return
 push('periodLog',{month:m(),lock,reason});await save();$('lockReason').value='';draw()}
function bulk(){
 let d=$('from14').value,v=policy13.at(d)
 for(let [id,k] of [['grade14','grades'],['shift14','shifts']])select(id,[['','Choose'],...(v?.[k]||[]).map(x=>[x[0],x.join(' · ')])])
 $('bulk14').replaceChildren()
 for(let e of people().filter(e=>(!staff()||e.id===staff())&&(!$('dep14').value||e.dept===$('dep14').value)&&e.doj<=d)){
 let l=document.createElement('label'),i=document.createElement('input');i.type='checkbox';i.value=e.id
 let a=policy13.roster(e.id,d);l.append(i,e.id+' · '+e.name+' · '+(a?.grade||'—')+' / '+(a?.shift||'—'));$('bulk14').append(l)}
 count()}
function picked(){return [...$('bulk14').querySelectorAll('input:checked')].map(i=>i.value)}
function count(){$('count14').textContent=picked().length+' selected · list follows department and employee filters, using the effective date.'}
$('from14').onchange=bulk;$('bulk14').onchange=count
for(let id of ['all14','none14'])$(id).onclick=()=>{for(let i of $('bulk14').querySelectorAll('input'))i.checked=id==='all14';count()}
$('assign14').onclick=async()=>{
 let ids=picked(),from=$('from14').value,grade=$('grade14').value,shift=$('shift14').value
 if(!grade||!shift||!ids.length||!validDate(from))return alert('Choose a covered date, grade, shift and staff.')
 if(guard(from)||!confirm(ids.length+' employees → '+grade+' / '+shift+' from '+from+'?\n'+ids.slice(0,20).join(', ')))return
 for(let id of ids)push('policyRoster',{id,from,grade,shift})
 await save();draw()}
const kinds=['SL','CL','PL']
function rates(){
 let g=$('rateGrade').value,r=latest('rateLog',g,m())
 kinds.forEach((k,i)=>$('rate'+k).value=r?.rates[i]??'')
 $('rateText').textContent=r?'Rate effective '+r.month:'No rate selected. No credits assumed.'}
$('rateGrade').onchange=rates
$('setRates').onclick=async()=>{
 let id=$('rateGrade').value,rates=kinds.map(k=>$('rate'+k).valueAsNumber)
 if(!id||rates.some((x,i)=>!Number.isFinite(x)||!$('rate'+kinds[i]).checkValidity()))return alert('Select grade and enter all rates, including zero.')
 if(!confirm('Set '+id+' monthly SL / CL / PL to '+rates.join(' / ')+' from '+m()+'? Posted entries stay unchanged.'))return
 push('rateLog',{id,month:m(),rates});await save();draw()}
function credits(){
 let due=[],d=m()+'-01',end=dateAt(m(),days(m())),ids=new Set(),rows=[]
 for(let e of scope()){
 ids.add(e.id)
 let id=e.id,g=policy13.roster(id,d)?.grade,r=g&&latest('rateLog',g,m()),old=list('creditLog').find(x=>x.id===id&&x.month===m())
 let reason=old?'Posted':e.doj>d||e.exit&&e.exit<end?'Partial month':end>today()?'Not closed':!g?'No grade':!r?'No rate':!r.rates.some(Boolean)?'Zero':'Ready'
 if(reason==='Ready')due.push({id,month:m(),grade:g,rates:r.rates})
 rows.push([id,old?.grade||g||'—',...(old?.rates||r?.rates||['—','—','—']),reason])}
 tableRows('creditRows',rows);$('post14').disabled=!due.length
 $('post14').onclick=async()=>{
 if(!confirm('Post credits for '+due.length+' employees for '+m()+'? This records credits only.'))return
 for(let x of due)if(!list('creditLog').some(a=>a.id===x.id&&a.month===x.month))push('creditLog',x)
 await save();draw()}
 $('ledger14').onclick=()=>{let year=m().slice(0,4),out=[['Employee','Period','Type','Credited','Approved use','Movement (excludes opening)']]
 for(let id of ids)for(let [i,k] of kinds.entries()){
 let earned=list('creditLog').filter(r=>r.id===id&&r.month.startsWith(year)&&r.month<=m()).reduce((a,b)=>a+b.rates[i],0)
 let used=leaveList().filter(r=>r.employeeId===id&&r.status==='Approved'&&sessions29.base(r.kind)===k&&r.end>=year+'-01-01'&&r.start<=end).reduce((a,r)=>a+sessions29.units(r.kind)*duration({start:r.start<year+'-01-01'?year+'-01-01':r.start,end:r.end>end?end:r.end}),0)
 out.push([id,m(),k,earned,used,earned-used])}csvOut('Leave-YTD-'+m(),out)}}
function diff(){
 let e=who(staff()),a=e&&Number(pay(e,m()).basic||0),b=$('basic14').valueAsNumber
 $('diff14').textContent=e?'Current ₹'+a+(b>0?' → ₹'+b+' · change ₹'+(b-a).toFixed(2)+(a?' ('+((b/a-1)*100).toFixed(2)+'%)':''):''):'Choose one employee'
 $('raises14').textContent=list('increaseLog').filter(r=>r.id===staff()).map(x=>x.month+' · ₹'+x.basic+' · '+x.ref).join('\n')}
$('basic14').oninput=diff
$('raise14').onclick=async()=>{
 let id=staff(),e=who(id),basic=$('basic14').valueAsNumber,ref=$('ref14').value.trim()
 if(!e||!active(e)||e.doj.slice(0,7)>m()||!ref||!basic||!$('basic14').checkValidity()||basic<=Number(pay(e,m()).basic||0))return alert('Check active employee, month, increase and approval reference.')
 if(guard(m())||!confirm(id+' · '+$('diff14').textContent+' from '+m()+'?'))return
 push('increaseLog',{id,month:m(),basic,ref});await save();$('basic14').value=$('ref14').value='';draw()}
$('pay14').onclick=()=>{$('payMonth').value=m();nav('salary').click()}
const runHead=['ID','Employee','Paid days','Gross INR','PF','ESIC','Other deductions','Net INR','Review']
add($('salary'),'<div class="panel"><h2>Reviewed payroll run</h2><p>Check paid days, missing punches and deductions before archiving. No automatic disbursement.</p><label>Review reference<input id="runRef" maxlength="100"></label><button class="primary" id="run14">Save payroll register</button><p id="runText"></p></div>')
$('run14').onclick=async()=>{
 let ref=$('runRef').value.trim()
 if(!ref||!validMonth(monthNow)||monthNow!==$('payMonth').value||draftVersion!==rev)return alert('Refresh payroll and enter a reference.')
 totalDraft()
 if($('payExport').disabled||draft.some(r=>!r.cfg))return alert('Review PF / ESIC and pay for each employee first.')
 if(!locked(monthNow))return alert('Lock attendance in HR Operations first.')
 let rows=draft.map(r=>[r.e.id,r.e.name,+r.input.value,r.gross/100,r.pf/100,r.esi/100,r.otherDed/100,r.takeHome/100,ref])
 let gaps=draft.reduce((a,r)=>a+r.unmarked+r.manual,0)
 if(!confirm(monthNow+' · '+$('paySum').textContent+' · '+gaps+' unmarked / manual leave days. Save reviewed snapshot?'))return
 let dues=draft.flatMap(r=>r.recovery.lines)
 if(runsAlready23())return alert('Recovery already archived for this month. Duplicate payroll blocked.')
 function runsAlready23(){return dues.some(x=>x.posted)||(data.runLog||[]).some(r=>r.month===monthNow&&r.recoveries23?.length)}
 if(dues.length&&!confirm('Record loan / advance recovery '+rupee(dues.reduce((t,x)=>t+x.amount,0))+' in this register? Confirm no duplicate manual deductions.'))return
 push('runLog',{month:monthNow,rows,ref,recoveries23:dues});await save();$('runText').textContent='Register stored in HR Operations.';$('runRef').value=''}
let accounts=[]
const route=uid=>list('routeLog').findLast(r=>r.uid===uid)
$('fetch14').onclick=async()=>{
 try{accounts=await request('/rest/v1/pp_staff_v1?select=uid,emp,full_name,review_ok&enabled=eq.true')
 select('requester14',[['','Select requester'],...accounts.map(x=>[x.uid,x.emp+' · '+x.full_name])]);routes()}
 catch{$('routeText').textContent='Account list unavailable. Refresh and retry.'}}
function routes(){
 let uid=$('requester14').value,r=route(uid)
 for(let k of ['manager','hod']){
 select(k+'14',[['','Choose'],...accounts.filter(x=>x.uid!==uid&&x.review_ok).map(x=>[x.uid,x.emp+' · '+x.full_name])]);$(k+'14').value=r?.[k]||''}
 $('routeText').textContent=r?.manager?'Saved route · verify both reviewers are still enabled.':'No default route.'}
$('requester14').onchange=routes
for(let reset of [true,false])$(reset?'reset14':'route14').onclick=async()=>{
 let uid=$('requester14').value,manager=reset?'':$('manager14').value,hod=reset?'':$('hod14').value
 if(!uid||!reset&&(!manager||!hod||new Set([uid,manager,hod]).size<3))return alert('Choose distinct accounts.')
 if(!confirm('Save default for '+$('requester14').selectedOptions[0].text+' · '+(reset?'Clear':$('manager14').selectedOptions[0].text+' → '+$('hod14').selectedOptions[0].text)+'?'))return
 push('routeLog',{month:month(),uid,manager,hod});await save();routes()}
return {guard,locked,valid,events,pay,route}
})()

;(()=>{
const tab=document.createElement('button')
tab.dataset.tab='approvals';tab.textContent='Pending Approvals'
nav('dashboard').after(tab)
$('dashboard').querySelector('.cards').before(Object.assign(document.createElement('button'),{id:'open16',className:'primary',textContent:'Pending Approvals →'}))
add($('work'),`<section hidden id="approvals"><style>
#open16{margin:0 0 16px;padding:13px 18px;font-weight:650}
#approvals article{border-top:1px solid #8da6ab50;padding:16px 0;overflow-wrap:anywhere}
#approvals article p{white-space:pre-line;margin:8px 0}
#approvals article button{margin:8px 8px 0 0;min-height:42px}
#approvals .pill{display:inline-block;margin-bottom:7px}
#approvals h3{margin:3px 0;font-size:17px}
</style><div class="hero"><small>HR desk</small><h1>Pending Approvals</h1><span id="stats16"></span> <button id="refresh16">Refresh</button></div>
<div class="panel"><div class="filters"><input id="find16" type="search" placeholder="Employee code or name" aria-label="Employee code or name"><select id="type16" aria-label="Request type"><option value="">All requests</option><option>Miss Punch</option><option>Leave</option><option>Outdoor duty</option><option>Gate pass</option><option>Comp off</option><option>Other</option></select></div><div id="message16" role="status"></div><div id="list16"></div></div></section>`)
const box=$('approvals'),out=$('list16'),msg=$('message16'),pending=['Submitted','Manager','HOD','HR','Final review']
let queue=[],version=0,busy=false
const strip=document.createElement('div')
out.before(strip)
const selected=new Set()
function clearBatch(){
 selected.clear();strip.replaceChildren()
 const bar=node(strip,'div','','pp25')
 const approve=node(bar,'button','Approve selected (0)','primary')
 approve.id='approve26';approve.disabled=true;approve.onclick=batch
 action(bar,'Clear',draw)
 node(strip,'p','Select up to 10 eligible requests of one type. Check each entry before confirmation. Exceptions require individual review.','opsNote')
}
function offer(row,x){
 const label=node(row,'label','')
 const input=node(label,'input','');input.type='checkbox';input.style.width='auto';input.className='pick26'
 node(label,'span',' Include in bulk approval')
 input.onchange=()=>{
 if(input.checked&&(selected.size>=10||[...selected].some(z=>z.kind!==x.kind))){input.checked=false;return alert('Choose up to 10 of one type at a time.')}
 if(input.checked)selected.add(x);else selected.delete(x)
 $('approve26').textContent='Approve selected ('+selected.size+')';$('approve26').disabled=!selected.size
 }
}
async function batch(){
 if(busy||!selected.size)return
 const picks=[...selected],ls=picks.map(x=>x.l).filter(Boolean)
 if(picks.some(x=>!queue.includes(x)||x.route||x.wait))return alert('Refresh the inbox.')
 const lines=picks.map(x=>x.s.emp+' · '+x.s.full_name+' · '+(x.l?sessions29.label(x.l.kind)+' '+x.l.start+' to '+x.l.end:x.kind+' '+x.day+' '+x.r.note.slice(0,100)))
 const additions=[]
 if(ls.length){
 for(const l of ls){
 const e=who(l.employeeId)
 if(!e||!active(e)||e.doj>l.start||e.exit&&e.exit<l.end||!validDate(l.start)||!validDate(l.end)||duration(l)<1||duration(l)>90||l.status!=='Pending'||policy13.leave(l))return alert('Review dates, status or policy individually for '+l.employeeId)
 if([...leaveList(),...queue.map(z=>z.l).filter(Boolean)].some(a=>a!==l&&(a.id===l.id||a.employeeId===l.employeeId&&['Pending','Approved'].includes(a.status)&&a.start<=l.end&&a.end>=l.start))||data.attendance.some(a=>hits(l,a)))return alert('Overlap or attendance conflict for '+l.employeeId)
 for(let i=0;i<duration(l);i++){
 const date=new Date(Date.parse(l.start)+86400000*i).toISOString().slice(0,10)
 if(code15.guard(date))return
 additions.push({date,employeeId:l.employeeId,status:'Leave',leaveId:l.id})
 }}
 if(data.attendance.length+additions.length>=100000)return alert('Attendance limit reached.')
 const warning=leave26.check(ls)
 if(warning)return alert(warning+'. Check Leave → Leave balance before bulk approval.')
 }else if(picks.some(x=>!eligiblePunch(x)||x.reply.value!== (x.r.reply||'')))return alert('Review this punch or custom reply individually.')
 if(!confirm('Approve '+picks.length+' selected requests?\n'+lines.join('\n')+'\n'+(ls.length?'Attendance and paid leave balances will update.':'Active punch posting rules apply. Requests save individually.')))return
 busy=true;$('work').inert=true
 let done=0
 try{
 if(ls.length){
 const remote=ls.filter(l=>!leaveList().includes(l))
 if(remote.length){
 const pendingRows=await pages('pp_ess?select=id,staff,kind,since,until_day&decision=eq.Pending&until_day=not.is.null&order=since,id')
 if(remote.some(l=>!pendingRows.some(r=>r.id===l.id&&r.staff===picks.find(x=>x.l===l).s.uid&&r.kind===l.kind&&r.since===l.start&&r.until_day===l.end)))throw Error()
 }
 for(const l of ls){if(!leaveList().includes(l))(data.leaves??=[]).push(l);l.status='Approved'}
 data.attendance.push(...additions)
 const prior=rev;await save();if(rev!==prior+1)return
 render();done=ls.length
 }else{
 for(const x of picks){
 const r=x.r
 const res=await request('/rest/v1/pp_desk?id=eq.'+encodeURIComponent(r.id)+'&stage=eq.'+encodeURIComponent(r.stage)+'&staff=eq.'+encodeURIComponent(r.staff)+'&kind=eq.Punch%20correction&day=eq.'+encodeURIComponent(r.day)+'&note=eq.'+encodeURIComponent(r.note),{stage:'Approved'},'PATCH')
 if(res.length!==1||res[0].stage!=='Approved')throw Error()
 done++
 if(res[0].trail?.includes('Attendance posted ')){
 const [latest]=await request(table+'?select=payload,revision')
 if(latest.revision!==rev+1||!valid(latest.payload))throw Error()
 data.attendance=latest.payload.attendance;rev++;draftVersion=-1;render()
 }
 }}
 msg.textContent=done+' approved. Verify attendance and publish updated records as needed.'
 await refresh(true)
 }catch{msg.textContent=done+' of '+picks.length+' confirmed. Reload and verify before retrying.';out.replaceChildren();strip.replaceChildren()}
 finally{busy=false;$('work').inert=false}
}
function eligiblePunch(x){
 return x.kind==='Miss Punch'&&!x.route&&!x.wait&&['Submitted','HR','Final review'].includes(x.r.stage)&&validDate(x.day)&&x.day<=today()&&x.r.note.length<=500&&!code15.locked(x.day)&&who(x.s.emp)&&active(who(x.s.emp))&&!/over monthly|duplicate|future|exceed/i.test(x.tip||'')&&!queue.some(a=>a!==x&&a.kind===x.kind&&a.day===x.day&&a.s.emp===x.s.emp)
}

function node(parent,tag,text,cls=''){let n=document.createElement(tag);n.textContent=text;n.className=cls;parent.append(n);return n}
function action(parent,label,fn,cls='secondary'){node(parent,'button',label,cls).onclick=fn}
async function pages(path){
 let a=[]
 for(let i=0;;i+=500){let page=await request('/rest/v1/'+path+'&limit=500&offset='+i);a.push(...page);if(page.length<500)return a}
}
function punch(r,id){
 nav('attendance').click();empPick.value=id;attDay.value=r.day;load7()
 let m=r.note.match(/^\[(IN|OUT|Both) (\d\d:\d\d)(?: to (\d\d:\d\d))?( \+1)?\]/)
 if(m&&attStatus.value==='Present'&&((m[1]==='Both')===!!m[3])){
 mode12.value=m[1].toLowerCase()
 if(m[1]!=='OUT')$('inTime').value=m[2]
 if(m[1]!=='IN'){$('outTime').value=m[3]||m[2];$('nextDay').checked=!!m[4]}
 update7()}
 $('attHint').textContent='Approved request · '+r.note+' · Verify and save attendance.'
 daily.scrollIntoView({block:'start'})
}
async function refresh(keep=false){
 const seq=++version
 strip.replaceChildren();selected.clear();queue=[];if(!keep)msg.replaceChildren()
 out.replaceChildren();$('stats16').textContent='Checking…'
 try{
 const [staff,desk,ess]=await Promise.all([pages('pp_staff_v1?select=uid,emp,full_name,review_ok&enabled=eq.true&order=uid'),pages('pp_desk?select=id,staff,kind,day,note,stage,manager,hod,reply,trail,created&stage=neq.Published&order=created.desc,id'),pages('pp_ess?select=id,staff,kind,since,until_day&decision=eq.Pending&until_day=not.is.null&order=since,id')])
 if(seq!==version)return
 const by=new Map(staff.map(s=>[s.uid,s])),next=[]
 for(const r of desk){
 let s=by.get(r.staff);if(!s||!pending.includes(r.stage))continue
 let kind=r.kind==='Punch correction'?'Miss Punch':r.kind==='Outdoor duty'&&r.note.startsWith('[Gate pass | ')?'Gate pass':r.kind
 let wait=r.stage==='Manager'?r.manager:r.stage==='HOD'?r.hod:null
 let route=r.stage==='Submitted'&&['Punch correction','Shift change','Outdoor duty','Comp off','Cancel leave','Resignation'].includes(r.kind)&&code15.route(r.staff)
 if(!route?.manager&&!route?.hod)route=null
 next.push({s,r,kind,day:r.day,wait:wait&&(by.get(wait)?.full_name||'Assigned reviewer'),route,tip:policy13.desk(r,desk,s.emp)})}
 const seen=new Set()
 for(const r of ess){
 const s=by.get(r.staff);if(!s||!r.until_day)continue
 seen.add(r.id)
 let l=leaveList().find(x=>x.id===r.id)||{id:r.id,employeeId:s.emp,start:r.since,end:r.until_day,kind:r.kind,status:'Pending'}
 if(l.status!=='Pending')continue; if(l.employeeId!==s.emp||l.start!==r.since||l.end!==r.until_day||l.kind!==r.kind)throw Error()
 next.push({s,l,kind:'Leave',day:l.start})}
 for(const l of leaveList())if(l.status==='Pending'&&!seen.has(l.id))next.push({s:{emp:l.employeeId,full_name:who(l.employeeId)?.name||''},l,kind:'Leave',day:l.start})
 queue=next.sort((a,b)=>Number(!!a.wait)-Number(!!b.wait)||a.day.localeCompare(b.day))
 $('stats16').textContent=queue.filter(x=>!x.wait).length+' for HR · '+queue.filter(x=>x.wait).length+' with reviewers'
 $('open16').textContent='Pending Approvals ('+queue.length+') →';draw()
 }catch{if(seq===version){queue=[];$('stats16').textContent='Unable to load · Retry refresh';$('open16').textContent='Pending Approvals →';out.replaceChildren()}}
}
function draw(){
 out.replaceChildren()
 clearBatch();const q=$('find16').value.toLowerCase().trim(),type=$('type16')
 for(const x of queue){
 const {s,r,l,kind,day,wait,route,tip}=x
 if(!(s.emp+' '+s.full_name).toLowerCase().includes(q)||type.value&&type.value!==([...type.options].some(o=>o.value===kind)?kind:'Other'))continue
 let row=node(out,'article',''),title=s.emp+' · '+s.full_name+' · '+kind+' · '+day
 node(row,'span',kind+' · '+day+(l?' to '+l.end:''),'pill')
 node(row,'h3',s.emp+' · '+s.full_name)
 node(row,'p',l?sessions29.label(l.kind)+' · '+duration(l)*sessions29.units(l.kind)+' day(s)':r.note)
 if(tip)node(row,'p',tip,'muted')
 pp28.chip(row,r?r.stage:'Pending');if(r)pp28.timeline(row,r)
 if(wait){node(row,'p','Waiting for '+r.stage+' · '+wait);continue}
 if(r){
 node(row,'p',r.stage+' · Check attendance after approval. Miss Punch may post under active settings. Payroll stays unchanged.','muted')
 let reply=node(row,'input','');reply.placeholder='Optional reply to employee';reply.maxLength=500;reply.value=r.reply||'';x.reply=reply;if(eligiblePunch(x))offer(row,x)
 if(route)action(row,'Route to Manager → HOD',()=>decide(x,'Manager',title,reply.value),'primary')
 else action(row,'Approve',()=>decide(x,'Approved',title,reply.value),'primary')
 action(row,'Decline',()=>decide(x,'Declined',title,reply.value))
 }else {offer(row,x);for(let status of ['Approved','Declined'])action(row,status==='Approved'?'Approve':'Decline',async()=>{
 if(busy)return
 if(status==='Approved'&&leaveList().some(a=>a.id!==l.id&&a.employeeId===s.emp&&['Pending','Approved'].includes(a.status)&&a.start<=l.end&&a.end>=l.start))return alert('Check overlapping leave first.')
 busy=true;box.inert=true
 try{if(await review(l,status,true)){msg.textContent=title+' · '+status;await refresh(true)}}finally{busy=false;box.inert=false}
 },status==='Approved'?'primary':'secondary')
 }
 }
 strip.hidden=!out.querySelector('.pick26')
 if(!out.children.length)node(out,'p',queue.length?'No matching requests.':'No pending requests.')
}
async function decide(x,stage,title,reply){
 if(busy)return
 const {r,s,route}=x,patch={stage,reply}
 if(stage==='Manager'){patch.manager=route.manager;patch.hod=route.hod
 let refs=await request('/rest/v1/pp_staff_v1?select=uid,full_name&enabled=eq.true&review_ok=eq.true')
 let names=[patch.manager,patch.hod].map(id=>refs.find(y=>y.uid===id)?.full_name)
 if(!names.every(Boolean)||new Set([s.uid,patch.manager,patch.hod]).size!==3)return alert('Check reviewer assignments in User Management.')
 title+=' → '+names.join(' → ');patch.reply=(s.emp+' · '+s.full_name+' | '+reply).slice(0,500)}
 if(!confirm(title+'\n'+r.note+'\n'+(x.tip||'')+'\n'+stage+'?'))return
 busy=true;box.inert=true
 try{
 const res=await request('/rest/v1/pp_desk?id=eq.'+encodeURIComponent(r.id)+'&stage=eq.'+encodeURIComponent(r.stage),patch,'PATCH')
 if(res.length!==1||res[0].stage!==stage)throw Error()
 msg.textContent=title+' · '+stage+' '
 if(stage==='Approved'&&x.kind==='Miss Punch'&&res[0].trail?.includes('Attendance posted ')){
 msg.textContent+='Attendance posted. '
 try{
 let [latest]=await request(table+'?select=payload,revision')
 if(latest.revision!==rev+1||!valid(latest.payload))throw Error()
 data.attendance=latest.payload.attendance;rev++;draftVersion=-1;render()
 }catch{msg.textContent+='Reload before further edits.'}
 }else if(stage==='Approved'&&x.kind==='Miss Punch')action(msg,'Review & save in Attendance',()=>punch(r,s.emp),'primary')
 await refresh(true);msg.scrollIntoView({block:'center'})
 }catch{msg.textContent='Change not confirmed. Refresh before retrying.';out.replaceChildren()}finally{busy=false;box.inert=false}
}
$('find16').oninput=$('type16').onchange=draw
$('refresh16').onclick=()=>refresh()
tab.onclick=()=>{
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===tab)
 for(let s of document.querySelectorAll('main section'))s.hidden=s!==box
 $('find16').value=$('type16').value='';refresh();window.scrollTo(0,0)}
$('open16').onclick=()=>tab.click()
nav('dashboard').addEventListener('click',()=>refresh())
window.addEventListener('ppReady',()=>refresh())
})()
