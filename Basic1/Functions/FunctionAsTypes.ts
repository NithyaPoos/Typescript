//function as types in typescript
// Defining a function type
let add: (x: number, y: number) => number;  
// Assigning a function to the function type
add = function (a: number, b: number): number {
    return a + b;
}   
console.log("Addition of two numbers :: ", add(10, 20));
// Another example with a different function type
let gret: (name: string) => void;
gret = function (person: string): void {

    console.log("Hello, " + person + "! Welcome to TypeScript Function as Types.");
}
gret("Charlie");
