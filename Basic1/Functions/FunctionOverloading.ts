//function overloading in TypeScript means
//defining multiple function signatures for a single function implementation.
//the same function name to handle different parameter types or counts, 
// while still giving you type safety.
// function add(a:number,b:number):number;
// function add(a:string,b:string):string;

//function overloading 3 steps
//1. multiple function signatures
//2. single function implementation
//3. calling the function with different argument types
//func signatures
function result(a:number,b:number):number;
function result(a:string,b:string):string;
//func implementation-only one for many signatures
function result(a:any,b:any,c?:any):any{
    if(c)
        {return a+b+c;}
    return `result is  :: ${a+b}`;
}
//calling the function with different argument types
console.log(result(5,10)); // Output: 15
console.log(result("Hello ","World")); // Output: Hello World   
//console.log(result(5,10,15)); // Output: 30

//function overloading with optional parameter
// Overload signatures
function greet(name: string): string;
function greet(firstName: string, lastName: string): string;

// Implementation
function greet(firstName: string, lastName?: string): string {
  if (lastName !== undefined) {
    return `Hello, ${firstName} ${lastName}`;
  }
  return `Hello, ${firstName}`;
}

// Usage
console.log(greet("Alice"));          // "Hello, Alice"
console.log(greet("Alice", "Smith")); // "Hello, Alice Smith"


// different return types based on input types
// Overload signatures
function combine(a: number): number;
function combine(a: string): string;    
// Implementation
function combine(a: any): any {
  if (typeof a === "number") {  
    return a * 2; // If input is a number, return double
    } else if (typeof a === "string") {
    return a.toUpperCase(); // If input is a string, concatenate it with itself
    }       

    return null;
}
// Usage
console.log(combine(5));//10
console.log(combine("Hi "));//HI
//console.log(combine(true)); // returns null since no matching overload

//different number of parameters
function multiply(a: number): string;
function multiply(a: string): string;
function multiply(a: boolean): string;
// Implementation
function multiply(a: number|string|boolean):string
{
    if(typeof a === "number"){
        return `Number multiplied by 2 is ${a*2}`;
    }   
    else if(typeof a === "string"){
        return `String repeated: ${a + a}`;
    }
    else{       
       // return `Boolean value is: ${a}`;
        let re=a?"selected":"waiting list";
        return re;
    }

}       
// Usage
console.log(multiply(7)); // Number multiplied by 2 is 14
console.log(multiply("Test ")); // String repeated: Test Test
console.log(multiply(true)); // Boolean value is: true
//console.log(multiply(5,10)); // Error: No overload matches this call  