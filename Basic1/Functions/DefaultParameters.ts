//default parameters
let va=(price:number,rate:number=0.90):void=>{
    let discount=price*rate;
    console.log("The discount is : ",discount); 
};
va(1000);//using default rate
va(500,0.80);  //overriding default rate 
