import f from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const T=/(\d+\.?\d*)|("[^"]*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),])/g
const V='#VALUE!',D='#DIV/0!',R='#REF!',Z='#NAME?',A='#N/A',U='#NUM!',Q='#CIRC!'
const X=e=>{throw e??Z}
const ie=v=>typeof v=='string'&&v[0]=='#'
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const L={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
let S,F
const n=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:(v=v.trim(),v.endsWith('%')?+v.slice(0,-1)/100:v!==''&&+v==+v?+v:X(V))
const t=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''
const rk=v=>'nsb'.indexOf((typeof v)[0])
const C=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);return rk(a)-rk(b)||(rk(a)==1?(a=a.toLowerCase(),b=b.toLowerCase(),(a<b)-(a>b)):(+a)-(+b))}
const Y=(o,a,b)=>{if(o=='&')return t(a)+t(b);if(L[o]==1){let c=C(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}a=n(a);b=n(b);return o=='/'?b?a/b:X(D):o=='^'?a**b!==a**b||!a&&!b?X(U):a**b:o=='-'?a-b:eval(a+o+b)}
const G=k=>{let x=S[k];if(!x)return null;if(!('v'in x)){if(x.b)throw Q;x.b=1;try{x.v=eval(x.a)}catch(e){x.v=e}x.b=0}let v=x.v;if(ie(v))throw v;return v}
const al=(q,g)=>{if(S[q[3]*32+q[2]]?.b)throw Q;let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(r*32+c));return o}
const E=k=>{try{return G(k)}catch(e){}}
const nm=a=>a.flatMap(x=>Array.isArray(x)?al(x,G).filter(v=>typeof v=='number'):[n(x)])
const g2=(a,f)=>f(nm(a))
const lk=(v,l,t)=>t?l.reduce((f,x,i)=>C(x,v)<=0?i:f,-1):l.findIndex(x=>!C(x,v))
const jt=(q,r,c)=>{if(r<1||c<1)X(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)X(R);return G((q[1]+r-1)*32+q[0]+c-1)}
const sd=(a,l)=>{let s=t(a[0]),n2=n(a[1]??1);return l?s.slice(0,n2):s.slice(-n2)}
const pt=(a,k)=>{let d=new Date((n(a[0])-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const H={
SUM:a=>g2(a,x=>x.reduce((s,v)=>s+v,0)),
AVERAGE:a=>g2(a,x=>x.length?x.reduce((s,v)=>s+v,0)/x.length:X(D)),
MIN:a=>g2(a,x=>x.length?Math.min(...x):0),
MAX:a=>g2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let c=0;for(let x of a){if(Array.isArray(x))for(let v of al(x,E))typeof v=='number'&&c++;else if(x!==null){try{n(x);c++}catch(e){}}}return c},
IF:(c,t,e)=>(typeof c=='boolean'?c:c==null?false:typeof c=='number'?!!c:{TRUE:1,FALSE:0}[c]??X(V))?t():e(),
VLOOKUP:a=>{let v=a[0],q=a[1],c=n(a[2]),k=lk(v,al([q[0],q[1],q[0],q[3]],G),a[3]!==false?1:0);if(k<0)X(A);return jt(q,k+1,c)},
INDEX:a=>{let q=a[0],r=n(a[1]),c=a.length>2?n(a[2]):1;return jt(q,r,c)},
MATCH:a=>{let v=a[0],q=a[1],t2=a.length>2?n(a[2]):1,k=lk(v,al(q,G),t2);if(k<0)X(A);return k+1},
CONCAT:a=>a.map(x=>Array.isArray(x)?al(x,G).map(t).join(''):t(x)).join(''),
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>t(a[0]).length,
DATE:a=>{let y=n(a[0]),mo=n(a[1]),d=n(a[2]);if(y<1900)X(U);return Date.UTC(y+400,mo-1,d)/864e5-120528},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)}
function E2(s){const t2=[...s.replaceAll('$','').matchAll(T)];let i=0
const o=v=>t2[i]&&t2[i][5]===v
const p=()=>{const e=t2[i++];if(e[1]||e[2])return e[1]||e[2];if(e[3]){let[a,b]=e[3].split(':').map(at);b=b||a;return a===b?'G('+(a[1]*32+a[0])+')':'['+a+','+b+']'}if(e[4]){const w=e[4],a=[];if(!o('('))return({TRUE:'true',FALSE:'false'})[w]||'X()';for(i++;!o(')');o(',')&&i++)a.push(k(1));i++;if(w==='IF')return'H.IF('+a[0]+',()=>'+a[1]+',()=>'+(a[2]||'false')+')';return H[w]?'H.'+w+'(['+a.join(',')+'])':'X()'}const r=k(1);i++;return'('+r+')'}
const u=()=>o('-')?(i++,"Y('-',0,"+u()+')'):p()
const k=x=>{let a=u();for(;o('%');i++)a="Y('/',"+a+',100)';while(t2[i]&&L[t2[i][5]]>=x){const w=t2[i++][5],b=k(L[w]+1);a="Y('"+w+"',"+a+','+b+')'}return a}
return k(1)}
const fm=v=>ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v+''
function W(t2){S=[];F=[];for(const l of t2.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),[c,n2]=at(r),x={};if(s[0]==='='){x.a=E2(s.slice(1));x.r=r;x.k=n2*32+c;F.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s==+s?+s:s;S[n2*32+c]=x}return F.map(x=>{let v;try{v=G(x.k)}catch(e){v=e}return x.r+'\t'+fm(v??0)+'\n'}).join('')}
for(const id of f.readdirSync(I)){let p=O+'/'+id;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',W(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
