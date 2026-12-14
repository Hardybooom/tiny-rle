const{readFileSync:R,writeFileSync:W,readdirSync:D}=require('fs')
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,n=D(I)[0]
W(O+'/'+n.slice(0,-3)+'.out',(''+R(I+'/'+n)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
