/* 
function-Keyword  functionName(paramater:datatype)returntype
{function-body that has block of code to be executed to perform a specific task}
functionName() - calling the function
*/


//simple function without parameters and return type
function displayMessage():void{
console.log("Hello, this is a basic function!");
}
displayMessage();

//function with parameters and return type

function addition(a:number,b:number):number{
    return a+b;
}
addition(5,10);
console.log("Addition of two numbers :: ",addition(5,10));
let var1:number=addition(15,10);
console.log("Addiition of two numbers :: ",var1)