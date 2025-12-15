const fs=require('fs');
const path=require('path');
const filepath=path.resolve('data/students.json');

const readstudent=()=>{
    const data=fs.readFileSync(filepath,"utf-8");
    return JSON.parse(data);
};
const writestudent=(data)=>{
    fs.writeFileSync(filepath,JSON.stringify(data,null,2));
};
module.exports={readstudent,writestudent}