import{FN,ev,U,T,G,O,Y,V,F,Ve,Re,Ne,Ue,De}from'./eval.ts';
const DB=-22091616e5;
const rc=n=>n[0]==2?(n.length>3?n:[2,n[1],n[2],n[1],n[2]]):null;
const cl=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const nm=A=>{let o=A.flatMap(a=>{let q=rc(a);return q?cl(q):[U(ev(a))]});return o.find(v=>v?.e)||o.filter(v=>v===+v)};
const lk=(v,L,t)=>{let f=-1,k=-1;for(let x of L){k++;if(x==null||x?.e||Y(x)!=Y(v))continue;let o=O(x,v);if(!o&&!t)return k;if(t){if(o*t<1)f=k;else break}}return f};
const W=(A,i)=>{let x=U(ev(A[i]));return x.e?x:Math.trunc(x)};
const C2=(a,b,f)=>A=>A.length<a||A.length>b?Ve:f(A);
const ag=(A,f)=>{let x=nm(A);return x.e?x:x.length?x.reduce(f):0};
const sd=(A,l)=>{let t=T(ev(A[0]));if(t.e)return t;let n=A[1]?W(A,1):1;if(n.e)return n;if(n<0)return Ve;return l?t.slice(0,n):n?t.slice(-n):''};
const pt=(A,k)=>{let n=U(ev(A[0]));if(n.e)return n;n=Math.floor(n);if(n<61||n>2958465)return Ue;return new Date(n*864e5+DB).toISOString().slice(0,10).split('-').map(Number)[k]};
Object.assign(FN,{
SUM:A=>{let s=ag(A,(a,b)=>a+b);return s.e?s:F(s)},
AVERAGE:A=>{let x=nm(A);if(x.e)return x;return x.length?F(x.reduce((a,b)=>a+b)/x.length):De},
MIN:A=>ag(A,(a,b)=>a<b?a:b),
MAX:A=>ag(A,(a,b)=>a>b?a:b),
COUNT:A=>{let n=0;for(let a of A){let q=rc(a);for(let v of q?cl(q):[ev(a)])if(v===+v)n++;else if(!q&&(v===!0||v===!1||v===v+''&&!U(v).e))n++}return n},
IF:C2(2,3,A=>{let c=G(ev(A[0]));if(c.e)return c;return c?ev(A[1]):A[2]?ev(A[2]):!1}),
VLOOKUP:C2(3,4,A=>{let v=ev(A[0]);if(v==null||v.e)return v?.e?v:Ne;let q=rc(A[1]);if(!q)return Ve;let c=W(A,2);if(c.e)return c;let p=G(ev(A[3]||[0,!0]));if(p.e)return p;if(c<1)return Ve;if(c>q[3]-q[1]+1)return Re;let k=lk(v,cl([2,q[1],q[2],q[1],q[4]]),p);return k<0?Ne:V(q[1]+c-1,q[2]+k)}),
INDEX:C2(2,3,A=>{let q=rc(A[0]);if(!q)return Ve;let r=W(A,1);if(r.e)return r;let c=A[2]?W(A,2):1;if(c.e)return c;if(!A[2]&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return Ve;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Re;return V(q[1]+c-1,q[2]+r-1)}),
MATCH:C2(2,3,A=>{let v=ev(A[0]);if(v==null||v.e)return v?.e?v:Ne;let q=rc(A[1]);if(!q)return Ve;let t=A[2]?W(A,2):1;if(t.e)return t;if(q[2]-q[4]&&q[1]-q[3])return Ne;let k=lk(v,cl(q),t);return k<0?Ne:k+1}),
CONCAT:A=>{let s='';for(let a of A){let q=rc(a);for(let v of q?cl(q):[ev(a)]){let t=T(v);if(t.e)return t;s+=t}}return s},
LEFT:C2(1,2,A=>sd(A,1)),
RIGHT:C2(1,2,A=>sd(A,0)),
LEN:C2(1,1,A=>{let t=T(ev(A[0]));return t.e?t:t.length}),
DATE:C2(3,3,A=>{let a=A.map((x,i)=>W(A,i)),e=a.find(v=>v.e);if(e)return e;let[Y,M,D]=a;if(Y<1900||Y>9999)return Ue;let m=Y*12+M-1,y=Math.floor(m/12),s=(new Date(0).setUTCFullYear(y,m-y*12,1)-DB)/864e5+D-1;return s>=61&&s<=2958465?s:Ue}),
YEAR:C2(1,1,A=>pt(A,0)),
MONTH:C2(1,1,A=>pt(A,1)),
DAY:C2(1,1,A=>pt(A,2)),
});
