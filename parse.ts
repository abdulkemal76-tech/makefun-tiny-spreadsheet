const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]\w*)|([<>=]+|[-+*/^&%(),]))/g;
export function P(s){let T=[],i=0,Q=[];
for(let m of s.matchAll(R))T.push(m);
let o=v=>T[i]&&T[i][5]==v;
let b=(n,p)=>()=>{let a=n();while(p.includes(T[i]?.[5])){a=[7,T[i++][5],a,n()]}return a};
let f=()=>{let t=T[i++];
if(t[1]!=null)return[0,+t[1]];
if(t[2]!=null)return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!=null){let w=t[3].replaceAll('$','').split(':'),A=w[0],B=w[1]||w[0],c=A.charCodeAt(0)-64,r=+A.slice(1),d=B.charCodeAt(0)-64,e=+B.slice(1),n=w[1]?[2,c<d?c:d,r<e?r:e,c>d?c:d,r>e?r:e]:[2,c,r];Q.push(n);return n}
if(t[4]!=null){let W=t[4].toUpperCase();if(o('(')){i++;let A=[];while(!o(')'))A.push(g()),o(',')&&i++;i++;return[6,W,A]}return({'TRUE':[0,!0],'FALSE':[0,!1]})[W]||[3,W]}
let e=g();return i++,e};
let u=()=>{if(o('-')){i++;return[4,u()]}if(o('+')){i++;return u()}let a=f();while(o('%')){i++;a=[5,a]}return a};
let g=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'<>=<=');
return[g(),Q];}
