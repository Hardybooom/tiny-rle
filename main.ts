const{readdirSync:R,readFileSync:F,writeFileSync:W}=require('fs'),I='/input/',f=R(I)[0];W(`/output/${f.slice(0,-2)}out`,`${F(I+f)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
