import fs from'node:fs';
import{load,V}from'./eval.ts';
import'./funcs.ts';
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
let fm=v=>v?.e||(v===!0?'TRUE':v===!1?'FALSE':v===v+''?JSON.stringify(v):v+'');
for(let id of fs.readdirSync(I).sort()){let c=[];for(let l of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){let w=l.split('\t');l&&c.push([w[0],w[0].charCodeAt(0)-64,+w[0].slice(1),w[1]])}load(c);let s='';for(let x of c)if(x[3][0]=='=')s+=x[0]+'\t'+fm(V(x[1],x[2]))+'\n';fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',s)}
