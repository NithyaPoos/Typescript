//Variables in TypeScript
//scope var-function scope and reassignable and re-declarable
//block scope-let and const -both are non re-declarable 
//let-block scope and non re-declarable and can be reassigned
//const-block scope and non reassignable and non re-declarable
var a=10;
var a=20;//redeclaration
a=30;//reassignment
console.log("var a:",a); //30


let b=100;
//let b=200;//Error: Cannot redeclare block-scoped variable 'b'
b=300;//reassignment
console.log("let b:",b); //300

const c=11; //consant declaration
//c=22;//Error: Cannot assign to 'c' because it is a constant.
console.log("const c:",c);//11



//hoisting with var
console.log("var v1 before assignment:",v1); //undefined
var v1;//declaration
v1=55;//initialization
console.log("var v1:",v1); //55

//hoisting with let
//console.log("let l1 before assignment:",l1); //Error: Cannot access 'l1' before initialization
let l1;//declaration
l1=66;//initialization
console.log("let l1:",l1); //66

//hoisting with const
//console.log("const c1 before assignment:",c1); //Error: Cannot access 'c1' before initialization
const c1=77;//declaration and initialization
console.log("const c1:",c1); //77    


//var is function scoped
function varTest()
{ 
    //console.log("Inside varTest function",x); //undefined
    var x=1;
    console.log("var x outside if:",x); //1
    if(true){
        var x=2; //same variable    
        console.log("var x inside if:",x); //2
        
    }
    x=3;    
    console.log("var x inside function:",x); //3
}
varTest();

//let is block scoped
function letTest()
{ 
    //console.log("Inside letTest function",y);//undefined
    let y=10;   
    console.log("print y ",y);//10
    if(true)
        {
       // console.log("print y inside if before reassign ",y);//Block-scoped variable 'y' used before its declaration.
        //ReferenceError: Cannot access 'y2' before initialization 
        let y=20; //different variable")    
        console.log("let y inside if:",y); //20
        y-=5;
        console.log("let y inside if after reassignment:",y); //15
    }
    console.log("let y inside function:",y); //10
    y=15;   
    console.log("let y inside function after reassignment:",y); //15
}
letTest();

function constTest(){
    const z="Hello";
    console.log("const z:",z);//Hello
    //z="World";//Error: Cannot assign to 'z' because it is a constant.
    //console.log("const z after reassignment:",z);//World
    if(true){
       // console.log("const z inside if:",z);//Hello
        const z="World";    
        console.log("const z inside if after redeclaration:",z);//World
        //z="Hello World";//Error: Cannot assign to 'z' because it is a constant.
    }
    //z="Hello World";//Error: Cannot assign to 'z' because it is a constant.         
    console.log("const z inside function after reassignment:",z);//Hello World
}
constTest();

       