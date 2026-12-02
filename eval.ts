import{P}from'./parse.ts';
import{cy}from'./graph.ts';
export const FN={};
export const[Ve,Re,Ne,Ue,De,Me,He]=['#VALUE!','#REF!','#N/A','#NUM!','#DIV/0!','#NAME?','#CIRC!'].map(c=>({e:c}));
export const Y=v=>v===+v?0:v===v+''?1:2;
let at=[],C=new Set();
const K=s=>s[0]=="'"?s.slice(1):({'TRUE':!0,'FALSE':!1})[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
export function load(cs){at=[];C=new Set();for(let x of cs){x.f=x[3][0]=='=';if(x.f){let[a,Q]=P(x[3].slice(1));x.a=a;x.Q=Q}x.v=x.f?null:K(x[3]);at[x[2]<<5|x[1]]=x}C=cy(at.filter(x=>x?.f),at)}
export function V(c,r){let x=at[r<<5|c];return!x?null:!x.f?x.v:C.has(x)?He:x.v??(x.v=ev(x.a)??0)}
export const U=v=>v===+v?v:v===null?0:v.e?v:v===!0||v===!1?v?1:0:(s=>{let p=s.endsWith('%');s=p?s.slice(0,-1):s;let n=+s;return s&&!/[^\deE+. -]/.test(s)&&n==n?p?n/100:n:Ve})(v.trim());
export const T=v=>v===v+''?v:v===null?'':v.e?v:v===!0||v===!1?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
export const G=v=>v===!0||v===!1?v:v===null?!1:v.e?v:v===+v?!!v:({'TRUE':!0,'FALSE':!1})[v.toUpperCase()]??Ve;
const z=(v,t)=>v===null?[0,'',!1][Y(t)]:v;
export const O=(a,b)=>{a=z(a,b);b=z(b,a);let x=Y(a),y=Y(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
export const F=x=>x*0==0?x:Ue;
export function ev(n){switch(n[0]){case 0:return n[1];case 2:return n.length>3?Ve:V(n[1],n[2]);case 3:return Me;case 4:case 5:{let x=U(ev(n[1]));return x.e?x:n[0]-5?-x:x/100}case 6:{let f=FN[n[1]];return f?f(n[2]):Me}case 7:{let o=n[1],a=ev(n[2]),b=ev(n[3]),d;if(o=='&'){let s=T(a),t=T(b);return s.e?s:t.e?t:s+t}if('=<>'.includes(o[0])){if(a?.e)return a;if(b?.e)return b;let c=O(a,b);return o=='='?c==0:o=='<>'?c!=0:(d=o[0]=='<'?-c:c,o[1]?d>=0:d>0)}let x=U(a);if(x.e)return x;let y=U(b);if(y.e)return y;return o=='+'?F(x+y):o=='-'?F(x-y):o=='*'?F(x*y):o=='/'?y==0?De:F(x/y):x==0?y==0?Ue:y<0?De:0:F(Math.pow(x,y))}}}
