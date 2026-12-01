import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:P='/output'}=process.env;
const J=v=>v&&typeof v=='object',at=s=>[s.charCodeAt(0)-64,+s.slice(1)],D0=Date.UTC(1899,11,30);
const TK=/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),]/g;
const ps=(s,rf)=>{const ts=s.match(TK)||[];let i=0;const R=o=>'1112334456'['=<>&+-*/^%'.indexOf(o[0])],ex=p=>{let t=ts[i++],a;const c=t[0];if(c=='"')a=['l',t.slice(1,-1).replace(/""/g,'"')];else if(c>='0'&&c<='9')a=['l',+t];else if(/^\$?[A-Z]\$?[1-9]/.test(t)&&ts[i]!='('){const[q,w=q]=t.replace(/\$/g,'').split(':').map(at);a=['g',rf[rf.push({c1:Math.min(q[0],w[0]),r1:Math.min(q[1],w[1]),c2:Math.max(q[0],w[0]),r2:Math.max(q[1],w[1])})-1],q===w]}else if(c=='-'||c=='+')a=['n',c,ex(6)];else if(c=='('){a=ex(0);i++}else{const w=t.toUpperCase();if(ts[i]=='('){i++;const b=[];while(ts[i]!=')'){b.push(ex(0));if(ts[i]==',')i++}i++;a=['f',w,b]}else a=w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['m',w]}while(ts[i]&&R(ts[i])>p){const o=ts[i++];a=o=='%'?['p',a]:['b',o,a,ex(R(o))]}return a};return ex(0)};
const wb=text=>{
const M={},L=[],S=[];
for(const l of text.split('\n')){if(!l)continue;const[rf,s]=l.split('\t'),[c,r]=at(rf),x={};if(s[0]=='='){x.a=ps(s.slice(1),x.f=[]);L.push(rf),S.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x}
const Rg=(q,f)=>{for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)f(c,r)};
const DP=new Map(),CC=new Set();
for(const f of S){const o=new Set();for(const q of f.f)Rg(q,(c,r)=>{const z=M[r*32+c];if(z&&z.a)o.add(z)});DP.set(f,o)}
for(const f of S){const s=[f],q=[...DP.get(f)];while(q.length){const x=q.pop();if(x==f){CC.add(f);break}if(!s.includes(x)){s.push(x);q.push(...DP.get(x))}}}
const[E1,E2,E3,E4,E5,E6,E7]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(e=>({e}));
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(CC.has(x))return E6;if(x.v==null)x.v=ev(x.a)??0;return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const Z=x=>isFinite(x)?x:E5;
let m;
const N=v=>v===+v?v:v==null?0:J(v)?v:v===true?1:v===false?0:(m=NR.exec(v))?+m[1]/(m[2]?100:1):E1;
const X=v=>v==null?'':J(v)?v:v===+v?v==0?'0':v.toPrecision(15)*1+'':v===true?'TRUE':v===false?'FALSE':v;
const Bo=v=>J(v)?v:v==null?false:v===+v?v!=0:typeof v=='boolean'?v:{TRUE:true,FALSE:false}[v.toUpperCase()]??E1;
const Rk=v=>v===+v?0:typeof v=='string'?1:2;
const bl=(v,t)=>v==null?[0,'',false][Rk(t)]:v;
const Od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=Rk(a),y=Rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const Rc=n=>n[0]=='g'?n[1]:null;
const Gs=q=>{const o=[];Rg(q,(c,r)=>o.push(g(c,r)));return o};
const Ns=a=>{const o=[];for(const n of a){const q=Rc(n);for(const v of q?Gs(q):[N(ev(n))]){if(J(v))return v;if(!q||v===+v)o.push(v)}}return o};
const Lk=(v,l,t)=>{let f=-1;const w=Rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||J(x)||Rk(x)!=w)continue;const o=Od(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return k;f=k}else if(t)break}return f};
const H=a=>{const v=N(ev(a));return J(v)?v:Math.trunc(v)};
const Ag=(a,i,f)=>{const x=Ns(a);return Array.isArray(x)?x.reduce(f,i):x};
const FN={__proto__:null,
SUM:[,,a=>{const x=Ag(a,0,(s,v)=>s+v);return J(x)?x:Z(x)}],
AVERAGE:[,,a=>{const x=Ns(a);return Array.isArray(x)?x.length?Z(x.reduce((s,v)=>s+v,0)/x.length):E2:x}],
MIN:[,,a=>{const x=Ag(a,1/0,(s,v)=>v<s?v:s);return J(x)?x:x==1/0?0:x}],
MAX:[,,a=>{const x=Ag(a,-1/0,(s,v)=>v>s?v:s);return J(x)?x:x==-1/0?0:x}],
COUNT:[,,a=>{let n=0;for(const x of a){const q=Rc(x);if(q)n+=Gs(q).reduce((n,v)=>n+(v===+v),0);else{const v=ev(x);if(v===+v||v===true||v===false||typeof v=='string'&&!J(N(v)))n++}}return n}],
IF:[2,3,a=>{const c=Bo(ev(a[0]));if(J(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false}],
VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(J(v))return v;if(v==null)return E4;const q=Rc(a[1]);if(!q)return E1;const c=H(a[2]);if(J(c))return c;const p=a.length==4?Bo(ev(a[3])):true;if(J(p))return p;if(c<1||c>q.c2-q.c1+1)return c<1?E1:E3;const k=Lk(v,Gs({...q,c2:q.c1}),p?1:0);return k<0?E4:g(q.c1+c-1,q.r1+k)}],
INDEX:[2,3,a=>{const q=Rc(a[0]);if(!q)return E1;let r=H(a[1]);if(J(r))return r;let c=1;if(a.length==3){c=H(a[2]);if(J(c))return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1||r>q.r2-q.r1+1||c>q.c2-q.c1+1)return r<1||c<1?E1:E3;return g(q.c1+c-1,q.r1+r-1)}],
MATCH:[2,3,a=>{const v=ev(a[0]);if(J(v))return v;if(v==null)return E4;const q=Rc(a[1]);if(!q)return E1;let t=1;if(a.length==3){t=H(a[2]);if(J(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return E4;const k=Lk(v,Gs(q),t);return k<0?E4:k+1}],
CONCAT:[,,a=>{let s='';for(const x of a){const q=Rc(x);for(const v of q?Gs(q):[ev(x)]){const t=X(v);if(J(t))return t;s+=t}}return s}],
LEFT:[1,2,a=>Sd(a,1)],RIGHT:[1,2,a=>Sd(a,0)],
LEN:[1,1,a=>{const t=X(ev(a[0]));return J(t)?t:t.length}],
DATE:[3,3,a=>{const p=a.map(H);if(p.some(J))return p.find(J);if(p[0]<1900||p[0]>9999)return E5;const s=(Date.UTC(p[0],p[1]-1,p[2])-D0)/864e5;return s<61||s>2958465||s!=s?E5:s}],
YEAR:[1,1,a=>Pt(a,0)],MONTH:[1,1,a=>Pt(a,1)],DAY:[1,1,a=>Pt(a,2)]};
const Sd=(a,l)=>{const t=X(ev(a[0]));if(J(t))return t;const n=a.length==2?H(a[1]):1;if(J(n))return n;if(n<0)return E1;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const Pt=(a,k)=>{const n=H(a[0]);if(J(n))return n;if(n<61||n>2958465)return E5;const d=new Date(D0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const Bn=(op,a,b)=>{if(op=='&'){const s=X(a);if(J(s))return s;const t=X(b);return J(t)?t:s+t}if('=<><><=>='.includes(op)){if(J(a))return a;if(J(b))return b;const o=Od(a,b);return[o==0,o!=0,o<0,o>0,o<=0,o>=0][['=','<>','<','>','<=','>='].indexOf(op)]}const x=N(a);if(J(x))return x;const y=N(b);if(J(y))return y;const r={'+':x+y,'-':x-y,'*':x*y,'/':y==0?E2:x/y}[op];if(r!=null)return J(r)?r:Z(r);const p=x?x**y:y?y<0?E2:0:E5;return J(p)?p:p!=p?E5:Z(p)};
const ev=n=>{const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?g(n[1].c1,n[1].r1):E1;if(k=='m')return E7;if(k=='n'){const v=ev(n[2]),x=N(v);return n[1]=='+'?v:J(x)?x:-x||0}if(k=='p'){const x=N(ev(n[1]));return J(x)?x:x/100}if(k=='f'){const f=FN[n[1]],a=n[2];return!f?E7:a.length<f[0]||a.length>f[1]?E1:f[2](a)}return Bn(n[1],ev(n[2]),ev(n[3]))};
const Fm=v=>J(v)?v.e:v===true?'TRUE':v===false?'FALSE':v===+v?''+(v||0):JSON.stringify(v);
return L.map(s=>s+'\t'+Fm(g(...at(s)))+'\n').join('')};
for(const id of fs.readdirSync(I)){fs.mkdirSync(P+'/'+id,{recursive:!0});fs.writeFileSync(P+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
