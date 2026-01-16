/* let f1=function multiply(a:number,b:number):number{
 return a*b;
}
 */

let f1=function(a:number,b:number):number{
 return a*b;
}

//f1(5,10);
console.log("Multiplication of two numbers :: ",f1(5,10));
let var2:number=f1(7,6);
console.log("Multiplication of two numbers :: ",var2);

let f2=function greet(name:string):void{
    console.log("Hello, ",name,"! Welcome to TypeScript Function Expression.");
}       
f2("Alice");

let f3=function(name:string):void{
    console.log("Hello, ",name,"! This is an anonymous function assigned to a variable.");
}       
f3("Bob");