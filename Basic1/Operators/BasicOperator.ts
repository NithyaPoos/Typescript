//Arithmetic 
let a: number = 10;
let b: number = 5;      
console.log("Addition: ", a + b);           //15
console.log("Subtraction: ", a - b);      //5
console.log("Multiplication: ", a * b);   //50
console.log("Division: ", a / b);         //2
console.log("Modulus: ", a % b);          //0
console.log("Exponentiation: ", a ** b);  //100000

//Assignment    
let c: number = 20;
c += a;  // c = c + a
console.log("c after += : ", c);    //30        
c -= b;  // c = c - b
console.log("c after -= : ", c);
c *= a;  // c = c * a
console.log("c after *= : ", c);
c /= b; // c = c / b
console.log("c after /= : ", c);
c %= a; // c = c % a
console.log("c after %= : ", c);
c **= 2; // c = c ** 2
console.log("c after **= : ", c);
//Comparison
a=15;
b=10;
console.log("a == b : ", a == b);       //false
console.log("a != b : ", a != b);       //true
console.log("a === b : ", a === b);     //false
console.log("a !== b : ", a !== b);    //true               
console.log("a > b : ", a > b);         //true
console.log("a < b : ", a < b);         //false
console.log("a >= b : ", a >= b);       //true
console.log("a <= b : ", a <= b);       //false      
/* a=15;
b=15; 
console.log("a == b ---------15: ", a == b);     //true  
console.log("a === b --------15: ", a === b);   //true
a=15; 
let b1="15"; 
console.log("a == b1  : -----?", a == b1);     //true  
console.log("a === b1 :------? ", a === b1);    //false */
//Logical
let x: boolean = true;
let y: boolean = false;
console.log("x && y : ", x && y);   //false
console.log("x || y : ", x || y);    //true
console.log("!x : ", !x);          //false
console.log("!y : ", !y);          //true       
//Bitwise
let m: number = 5;  // Binary: 0101
let n: number = 3;  // Binary: 0011
console.log("m & n : ", m & n);   //1  (Binary: 0001)
console.log("m | n : ", m | n);   //7  (Binary: 0111)
console.log("m ^ n : ", m ^ n);   //6  (Binary: 0110)
console.log("~m : ", ~m);        //-6 (Binary: ...11111010)     
console.log("n << 1 : ", n << 1); //6  (Binary: 0110)
console.log("n >> 1 : ", n >> 1); //1  (Binary: 0001)
console.log("n >>> 1 : ", n >>> 1); //1 (Binary: 0001)
//Ternary       
let age1: number = 20;
let eligibility: string = (age1 >= 18) ? "Eligible to vote" : "Not eligible to vote";
console.log("eligibility : ", eligibility); //Eligible to vote
//Typeof
console.log("Type of a : ", typeof a);
console.log("Type of x : ", typeof x);
console.log("Type of name : ", typeof "John Doe");
console.log("Type of eligibility : ", typeof eligibility);
console.log("Type of age1 : ", typeof age1);
//Unary-increment/decrement
let num: number = 10;
console.log("num : ", num);       //10
console.log("++num : ", ++num);   //11
console.log("num++ : ", num++);   //11
console.log("num after num++ : ", num); //12
console.log("--num : ", --num);   //11
console.log("num-- : ", num--);   //11
console.log("num after num-- : ", num); //10
//Delete
let person: { name: string; age: number; city?: string } = { name: "Alice", age: 30, city: "New York" };
console.log("Before delete person.city : ", person);
delete person.city;
console.log("After delete person.city : ", person);
//Comma
let p: number, q: number, r: number;
p = 1, q = 2, r = 3;
// let sum: number = (p, q, r);
//console.log("Sum using comma operator : ", sum); //3 (value of r)
//Note: The comma operator evaluates each of its operands (from left to right) and returns the value of the last operand.
//In this case, the expression (p, q, r) evaluates p, then q, then r, and returns the value of r, which is 3.
//However, this is not a typical use of the comma operator for summing values. A more common way to sum values would be:
let sum2: number = p + q + r;
console.log("Sum using + operator : ", sum2); //6
//Optional Chaining and Nullish Coalescing Operators
//optional operators in typescript
//1.optional chaining operator (?.)     
//2.nullish coalescing operator (??) or || ||