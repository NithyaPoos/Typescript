/* optional parameter means it may or may not be passed 
while calling the function
optional parameter is defined by adding ? 
after the parameter name     */

function greeting(name:string,age:number){
    console.log("Hello ",name," age is ",age);
    if(age===undefined){
        console.log("Age is not provided");
    }
}
//greeting("Alice",30);
//greeting("Bob");

function greetingWithOptional(name:string,age?:number){
    console.log("Hello ",name);
   // console.log("Hello ",name," age is ",age);
    if(age!==undefined){
        console.log("Age is provided",age);
    }
    else{
        console.log("Age is not provided");
    }
}
greetingWithOptional("Charlie",25);
greetingWithOptional("David");//no compiler error only at runtime -undefined 