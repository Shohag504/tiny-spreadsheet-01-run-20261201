import fs from'node:fs';
const I='/input',O='/output';
const A={e:'#VALUE!'},B={e:'#DIV/0!'},C={e:'#REF!'},H={e:'#N/A'},U={e:'#NUM!'},Y={e:'#NAME?'},Z={e:'#CIRC!'},e=v=>v&&v.e;
const NR=/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){s=s.trim();let t=[],m,a=0;TK.lastIndex=0;
while(a<s.length){TK.lastIndex=a;if(!(m=TK.exec(s)))throw 0;a=TK.lastIndex;
if(m[1]!==undefined)t.push(['l',+m[1]]);else if(m[2]!==undefined)t.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined){let q=m[3].replaceAll('$','').split(':').map(cl),p=q[0],u=q[1]||p;t.push(u===p?['r',p[0],p[1]]:['g',p[0],p[1],u[0],u[1]]);}else if(m[4]!==undefined)t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]]);}
let i=0;const o=v=>t[i]?.[0]==='o'&&t[i][1]===v;
const Bi=(n,op)=>()=>{let x=n();while(op.includes(t[i]?.[1])){x=['b',t[i++][1],x,n()];}return x;};
const R=()=>{let q=t[i++];if(!q)throw 0;
if(q[0]!=='w'&&q[0]!=='o')return q;
if(q[0]==='w'){if(o('(')){i++;let A=[];while(!o(')')){A.push(C());if(o(','))i++;else if(!o(')'))throw 0;}i++;return['f',q[1],A];}if(q[1]==='TRUE'||q[1]==='FALSE')return['l',q[1]==='TRUE'];return['x',q[1]];}
if(q[1]==='('){let z=C();if(o(')')){i++;return z;}}throw 0;};
const J=()=>{let x=o('-')||o('+')?['u',t[i++][1],J()]:R();while(o('%')){i++;x=['p',x];}return x;};
const C='^|*/|+-|&|<=><>='.split('|').reduce(Bi,J);
let y=C();if(i<t.length)throw 0;return y;}
function W(x){let M=new Map(),L=[];
for(let l of x.split('\n')){if(!l)continue;let q=l.split('\t'),[c,d]=cl(q[0]),z={c,r:d,ref:q[0]},s=q[1];
if(s[0]==='='){z.a=P(s.slice(1));L.push(z);}else z.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(d*32+c,z);}
let F=[...M.values()].filter(z=>z.a),Dp=new Map();
for(let f of F){let S=new Set();
let w=n=>{let k=n[0];
if(k==='r'){let g=M.get(n[2]*32+n[1]);if(g&&g.a)S.add(g);}
if(k==='g'){for(let g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])S.add(g);}
if(k==='b'){w(n[2]);w(n[3]);}
if(k==='u')w(n[2]);
if(k==='p')w(n[1]);
if(k==='f')for(let a of n[2])w(a);};
w(f.a);Dp.set(f,[...S]);}
let Cc=new Set();
for(let f of F){let s=[...Dp.get(f)],S=new Set();while(s.length){let g=s.pop();if(g===f){Cc.add(f);break;}if(!S.has(g)){S.add(g);s.push(...Dp.get(g));}}}
const ck=(a,l,h)=>a.length<l||a.length>h?A:0;
const fi=v=>isFinite(v)?v:U;
const G=(c,r)=>{let z=M.get(r*32+c);if(!z)return null;if(!z.a)return z.v;if(Cc.has(z))return Z;z.v??=ev(z.a)??0;return z.v;};
const N=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?+v:(m=>m?m[2]==='%'?+m[1]/100:+m[1]:A)(NR.exec(v));
const T=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const Bo=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:A;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(v,o)=>v===null?(typeof o==='number'?0:typeof o==='string'?'':false):v;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o;};
const ns=a=>{let o=[];for(let n of a){let q=rc(n);if(q){for(let v of co(q)){if(e(v))return v;if(typeof v==='number')o.push(v);}}else{let v=N(ev(n));if(e(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||v===null||e(x)||e(v)||rk(x)!==rk(v))continue;let o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>e(v)?v:Math.trunc(v);
const K={
SUM(a){let x=ns(a);return e(x)?x:fi(x.reduce((s,v)=>s+v,0));},
AVERAGE(a){let x=ns(a);if(e(x))return x;return x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):B;},
MIN(a){let x=ns(a);if(e(x))return x;return x.length?Math.min(...x):0;},
MAX(a){let x=ns(a);if(e(x))return x;return x.length?Math.max(...x):0;},
COUNT(a){let n=0;for(let x of a){let q=rc(x);if(q){for(let v of co(q))if(typeof v==='number')n++;continue;}let v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||typeof v==='string'&&!e(N(v)))n++;}return n;},
IF(a){let z=ck(a,2,3);if(z)return z;let c=Bo(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP(a){let z=ck(a,3,4);if(z)return z;let v=ev(a[0]);if(e(v))return v;if(v===null)return H;let q=rc(a[1]);if(!q)return A;let c=wh(N(ev(a[2])));if(e(c))return c;let p=a[3]?Bo(ev(a[3])):true;if(e(p))return p;if(c<1)return A;if(c>q[3]-q[1]+1)return C;let k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?H:G(q[1]+c-1,q[2]+k);},
INDEX(a){let z=ck(a,2,3);if(z)return z;let q=rc(a[0]);if(!q)return A;let r=wh(N(ev(a[1])));if(e(r))return r;let c=1;if(a[2]){c=wh(N(ev(a[2])));if(e(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return A;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return C;return G(q[1]+c-1,q[2]+r-1);},
MATCH(a){let z=ck(a,2,3);if(z)return z;let v=ev(a[0]);if(e(v))return v;if(v===null)return H;let q=rc(a[1]);if(!q)return A;let t=1;if(a[2]){t=wh(N(ev(a[2])));if(e(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return H;let k=lk(v,co(q),t);return k<0?H:k+1;},
CONCAT(a){let s='';for(let x of a){let q=rc(x);for(let v of q?co(q):[ev(x)]){let t=T(v);if(e(t))return t;s+=t;}}return s;},
LEFT(a){return sd(a,1);},RIGHT(a){return sd(a,0);},
LEN(a){let z=ck(a,1,1);if(z)return z;let t=T(ev(a[0]));return e(t)?t:t.length;},
DATE(a){let z=ck(a,3,3);if(z)return z;let[y,m,d]=a.map(x=>wh(N(ev(x))));for(let v of[y,m,d])if(e(v))return v;let s=Math.floor(Date.UTC(y,m-1,d)/864e5)+25569;if(!(s>=61&&s<=2958465))return U;return s;},
YEAR(a){return pt(a,0);},MONTH(a){return pt(a,1);},DAY(a){return pt(a,2);}};
function sd(a,l){let z=ck(a,1,2);if(z)return z;let t=T(ev(a[0]));if(e(t))return t;let n=a[1]?wh(N(ev(a[1]))):1;if(e(n))return n;if(n<0)return A;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){let z=ck(a,1,1);if(z)return z;let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;let t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
function ev(n){let k=n[0];
if(k==='l')return n[1];
if(k==='r')return G(n[1],n[2]);
if(k==='g')return A;
if(k==='x')return Y;
if(k==='u'){if(n[1]==='+')return ev(n[2]);let x=N(ev(n[2]));return e(x)?x:-x;}
if(k==='p'){let x=N(ev(n[1]));return e(x)?x:x/100;}
if(k==='f')return K[n[1]]?K[n[1]](n[2]):Y;
return bn(n[1],ev(n[2]),ev(n[3]));}
function bn(o,a,b){
if(o==='&'){let s=T(a);if(e(s))return s;let t=T(b);return e(t)?t:s+t;}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;let d=od(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0;}
let x=N(a);if(e(x))return x;let y=N(b);if(e(y))return y;
if(o==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return B;let p=Math.pow(x,y);return p!==p?U:fi(p);}
if(o==='/')return y===0?B:fi(x/y);
return fi(o==='+'?x+y:o==='-'?x-y:x*y);}
const fm=v=>e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
return L.map(z=>z.ref+'\t'+fm(G(z.c,z.r))+'\n').join('');}
for(let id of fs.readdirSync(I)){let d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
