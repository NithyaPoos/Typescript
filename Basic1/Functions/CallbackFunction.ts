//A callback in TypeScript is simply 
//a function that is paased as an argument to another function,
//and gets executed later.
function message1(a:number,name:string,callback1:(gname:string)=>void,callback:(mess:string)=>void)
{
    callback(`Hello ${name}, your age is ${a}`);
    const n = `Welcome + ${name} `;
    callback1(n);
    callback1("Calling Callback Function second time");
   
}

function message2(name:string){
    console.log(name);
}


message1(25,"John",(mes1)=>{console.log(mes1);},(mes)=>{console.log(mes);});
message1(25,"John",message2,(mes)=>{console.log(mes);});


