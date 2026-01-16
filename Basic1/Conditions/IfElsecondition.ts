//if -else
let numb:number=20;
if(numb%2==0){
    console.log(numb+" is even number");
}
else if(numb%2!=0){
    console.log(numb+" is odd number");
     console.log(`${numb} is odd number"`);
}
else{
    console.log("Invalid number or not a number");
}

if(numb>0){
    console.log(numb+" is positive number");
    if(numb%2==0){
        console.log(numb+" is even number");
    }
    else {
        console.log(numb+" is odd number");
    }
}
else if(numb<0){
    console.log(numb+" is negative number");
}   
else{
    console.log("Number is zero");
}

let marks:number=85;
if(marks>=35){
console.log("Student has passed");
if(marks>=80 && marks<=100){    
    console.log("Grade A+");
}
else if(marks>=60 && marks<80){
    console.log("Grade A");
} 
else if(marks>=50 && marks<60){

}
else if(marks>=35 && marks<50){
    console.log("Grade C");
}
}
else{
    console.log("Student has failed");
}