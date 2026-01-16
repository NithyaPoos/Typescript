//TS is a static type language and types are defined at compile time
//whereas JS is a dynamic type language and types are defined at runtime

//Basic Types in TS
let x1=10;
console.log("type of x :: ",typeof(x1));//10
/* x="Hello";//compile time error in TS, allowed in JS
console.log("type of x :: ",typeof(x));//string
x=true;//compile time error in TS, allowed in JS
console.log("type of x :: ",typeof(x));//boolean */



let nn:number=20;
console.log("type of a :: ",typeof(nn));//number
/* n="World";//compile time error in TS, allowed in JS
console.log("type of a :: ",typeof(n));//string */

let t2=2;
let t1="3";
let t3=t1 + t2; // + operator performs concatenation if one of the operand is string
console.log("t3 :: ",t3); //output: 23
console.log("type of t3 :: ",typeof(t3)); //string
console.log("------------------",typeof t3);

let isDone: boolean = false;
let decLiteral: number = 6;
/* let ans=isDone + decLiteral; //boolean + number = number
console.log("ans :: ",ans); //0+6=6
console.log("type of ans :: ",typeof(ans)); //number */

//number types in TS are all floating point values
let age:number=29;
console.log("age ::",age);
console.log("age type::",typeof age);
//string
let firstName:string="John";
let lastName:string="Doe";
let fullName:string=firstName + " " + lastName;
let Name:string=`Hello ${firstName} ${lastName}`;
console.log("fullName ::",fullName);
console.log("Name ::",Name);
console.log("type of name::",typeof fullName);
//boolean
let isMarried:boolean=false;
console.log("isMarried ::",isMarried);
console.log("isMarried type::",typeof isMarried);
//undefined
let u:undefined=undefined;
console.log("u ::",u);
console.log("u type::",typeof u);

/* let price:number;
console.log("price ::",price);//undefined
console.log("price type::",typeof price);
 */

//null
let n1:null=null;
console.log("n1 ::",n1);//object
console.log("n1 type::",typeof n1);
let cost:null=null;
console.log("cost ::",cost);//null
console.log("cost type::",typeof cost);//object

//In TS by default null and undefined are subtypes of all other types
//so we can assign null and undefined to number type variable
//if strictNullChecks is enabled then null and undefined are only assignable to void and their respective types

//any -it allwos any type to be assigned to it
let randomValue:any=10;
console.log("randomValue ::",randomValue);  
randomValue="Hello";
console.log("randomValue ::",randomValue);  
randomValue=true;
console.log("randomValue ::",randomValue);

//union type - to allow multiple types
let multiType: number | boolean | string    ;
multiType=20;
console.log("multiType ::",multiType , " type is ?? ::",typeof multiType);  
multiType=false;
console.log("multiType ::",multiType, " type is ?? ::",typeof multiType);   
multiType="Hello Union Type";
console.log("multiType ::",multiType, " type is ?? ::",typeof multiType);   

//void - no type at all-func doesnt return any value
function sayHello():void
{
    console.log("Hello World");
}
sayHello();

//never - function that never returns           
function throwError(message:string):never
{
    throw new Error(message);
}       
//throwError("This is an error message");

//function with infinite loop   
function infiniteLoop():never
{
    while(true)
    {   
        console.log("Infinite Loop");
    }
}
//infiniteLoop();
//note:void type variable can be assigned only undefined or null
//never type variable cannot be assigned any value
let v:void=undefined;
//let nv:never=undefined;//compile time error   