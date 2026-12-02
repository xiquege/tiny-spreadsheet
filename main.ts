import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},Q={e:'#CIRC!'}
const ie=v=>v&&typeof v=='object'&&typeof v.e=='string'
const fi=x=>isFinite(x)?x:U
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const L={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
function P(s){const t=[];let i=0;T.lastIndex=0;while(T.lastIndex<s.length)t.push(T.exec(s))
const o=v=>t[i]?.[5]===v,p=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replace(/""/g,'"')];if(e[3]){const[a,c=a]=e[3].replaceAll('$','').split(':').map(at);return['g',{c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])},a===c]}if(e[4]){const w=e[4].toUpperCase(),a=[];if(!o('('))return['l',w==='TRUE'?true:w==='FALSE'?false:['m',w]];for(i++;!o(')');o(',')&&i++)a.push(k(1));i++;return['f',w,a]}const r=k(1);i++;return r},u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p()),k=x=>{let a=u();for(;o('%');i++)a=['p',a];while(t[i]&&L[t[i][5]]>=x){const w=t[i++][5];a=['b',w,a,k(L[w]+1)]}return a};return k(1)}
function W(t){const C=new Map()
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,n]=at(r),x={}
if(s[0]==='='){x.a=P(s.slice(1));x.r=r}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
C.set(n*32+c,x)}
const F=[...C.values()].filter(x=>'a'in x),G=new Map()
for(const f of F){const o=new Set(),w=n=>{if(n[0]==='g'){const q=n[1];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){const g=C.get(r*32+c);if(g&&'a'in g)o.add(g)}}else if(n[0]==='b'){w(n[2]);w(n[3])}else if(n[0]==='n')w(n[2]);else if(n[0]==='p')w(n[1]);else if(n[0]==='f')n[2].forEach(w)};w(f.a);G.set(f,[...o])}
const ci=new Set()
for(const f of F){const sn=new Set([f]),st=[f];let cy=false;while(st.length&&!cy){const v=st.pop();for(const w of G.get(v)){if(w===f){cy=true;break}if(!sn.has(w)){sn.add(w);st.push(w)}}}if(cy)ci.add(f)}
const rs=v=>v===null?0:v===undefined?V:v
const gt=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(ci.has(x))return Q;if(!('v'in x))x.v=x.a?rs(ev(x.a)):V;return x.v}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(ie(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]==='%'?+m[1]/100:+m[1]:V}
const nt=n=>n===0?'0':n.toPrecision(15)*1+''
const tt=v=>typeof v==='string'?v:v===null?'':ie(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):nt(v)
const tb=v=>typeof v==='boolean'?v:ie(v)?v:v===null?false:typeof v==='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:typeof v==='boolean'?2:3
const ord=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return(a=+a)<(b=+b)?-1:a>b?1:0}
const rc=n=>n[0]==='g'?n[1]:null
const al=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(gt(c,r));return o}
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(ie(v))return v;if(typeof v==='number')o.push(v)}}else{const v=tn(ev(n));if(ie(v))return v;o.push(v)}}return o}
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
const wh=v=>ie(v)?v:Math.trunc(v)
const g2=(a,f)=>{const x=nm(a);return ie(x)?x:f(x)}
const H={
SUM:a=>g2(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>g2(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>g2(a,x=>x.length?Math.min(...x):0),
MAX:a=>g2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)n+=al(q).filter(v=>typeof v==='number').length;else{const v=ev(x);if(typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!ie(tn(v))))n++}}return n},
IF:a=>{const c=tb(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]),q=rc(a[1]),col=wh(tn(ev(a[2]))),ap=a.length===4?tb(ev(a[3])):true;if(col<1)return V;if(col>q.c2-q.c1+1)return R;const k=lk(v,al({...q,c2:q.c1}),ap?1:0);return k<0?A:gt(q.c1+col-1,q.r1+k)},
INDEX:a=>{const q=rc(a[0]);let row=wh(tn(ev(a[1])));if(ie(row))return row;let col=1;if(a.length===3)col=wh(tn(ev(a[2])));else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1}if(row<1||col<1)return V;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return R;return gt(q.c1+col-1,q.r1+row-1)},
MATCH:a=>{const v=ev(a[0]),q=rc(a[1]);let t=1;if(a.length===3)t=Math.sign(wh(tn(ev(a[2]))));if(q.r1!==q.r2&&q.c1!==q.c2)return A;const k=lk(v,al(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=tt(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=tt(ev(a[0]));return ie(t)?t:t.length},
DATE:a=>{const p=[];for(const x of a)p.push(wh(tn(ev(x))));const[y,m,d]=p;if(y<1900||y>9999)return U;const mo=y*12+m-1,yy=Math.floor(mo/12),s=Date.UTC(yy+400,mo-yy*12,1)/864e5+d-120529;return s<61||s>2958465||s!==s?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
function sd(a,l){const t=tt(ev(a[0]));if(ie(t))return t;const n=a.length===2?wh(tn(ev(a[1]))):1;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){let n=tn(ev(a[0]));n|=0;if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){case 'l':return n[1];case 'g':return n[2]?gt(n[1].c1,n[1].r1):V;case 'm':return N;case 'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return ie(x)?x:x===0?0:-x}case 'p':{const x=tn(ev(n[1]));return ie(x)?x:x/100}case 'f':{const f=H[n[1]];return f?f(n[2]):N}case 'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(o,a,b){if(o==='&'){const s=tt(a);if(ie(s))return s;const t=tt(b);return ie(t)?t:s+t}if(/[<>=]/.test(o)){if(ie(a))return a;if(ie(b))return b;const x=ord(a,b);return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;const p=x**y;return o==='+'?fi(x+y):o==='-'?fi(x-y):o==='*'?fi(x*y):o==='/'?y===0?D:fi(x/y):x===0?y===0?U:y<0?D:0:isNaN(p)?U:fi(p)}
const fm=v=>ie(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v)
return F.map(x=>x.r+'\t'+fm(gt(...at(x.r)))+'\n').join('')}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
