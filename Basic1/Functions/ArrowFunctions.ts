//(opt params): returnType  => { expression }
let sub=(a:number,b:number)=>a-b;
console.log("Subtraction of two numbers :: ",sub(10,5));

let sub1=(a:number,b:number):number=>a-b;
console.log("Subtraction of two numbers :: ",sub1(10,5));


let div=(a:number,b:number):number=>{
    return a/b;
}   
console.log("Division of two numbers :: ",div(20,4));

let greet=()=>
    console.log("Hello! Welcome to TypeScript Arrow Functions.");
greet();

let greetUser=(name:string):void=>{
    console.log("Hello, ",name,"! This is an arrow function with parameter.");
}   
greetUser("Charlie");

//arrrow function with optional parameter
let greetWithOptional=(name:string,age?:number):void=>{
    console.log("Hello, ",name);    
    if(age!==undefined){
        console.log("Age is provided: ",age);
    }
    else{
        console.log("Age is not provided");
    }   
}
greetWithOptional("David",28);
greetWithOptional("Eve");//no compiler error only at runtime -undefined

//arrow function with default parameter
let greetWithDefault=(name:string,age:number=18):void=>{
    console.log("Hello, ",name);    
    console.log("Age is : ",age);   
}       
greetWithDefault("Frank",30);
greetWithDefault("Grace");//uses default age 18
//arrow function with rest parameters
let addi=(...nums:number[]):number=>{
    let sum=0;      
    for(let i=0;i<nums.length;i++){
        sum=sum+nums[i];
    }   
    return sum;
}
console.log("Addition of 3 numbers :: ",addi(5,10,15));
console.log("Addition of 5 numbers :: ",addi(5,10,15,20,25));
console.log("Addition of 7 numbers :: ",addi(5,10,15,20,25,30,35));     