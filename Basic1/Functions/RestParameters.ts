/* rest parameters means to represent an indefinite number
of arguments as an array
we use rest parameters when we dont know the number 
of arguments to be passed to a function   
 */

function sumAll(...num:number[]):number{
    let sum=0,i;
    for(i=0;i<num.length;i++)
        {
        sum=sum+num[i];     
      }
    console.log("Value of sum :: ",sum);
    return sum;
}
//sumAll(5,10,15);
console.log("Sum of 3 numbers :: ",sumAll(5,10,15));
console.log("Sum of 5 numbers :: ",sumAll(5,10,15,20,25));
console.log("Sum of 7 numbers :: ",sumAll(5,10,15,20,25,30,35));


//function with rest parameters in multiple types
function multiTypes(...values:(number|string)[]){
for(let i=0;i<values.length;i++){
    console.log("Value is :: ",values[i]);
}
console.log("Total number of values passed :: ",values.length);
}

multiTypes(5,"Hello",10,"World",15);
multiTypes("TypeScript",100,20,30,"JavaScript",200);
multiTypes("Rest","Parameters","Example");
multiTypes(1,2,3,4,5,6,7,8,9,10);

function showNumbers(...nums: number[]): void {
  const [first, second, ...rest] = nums;
  console.log(`First: ${first}`);
  console.log(`Second: ${second}`);
  console.log(`Rest: ${rest}`);
}

showNumbers(10, 20, 30, 40, 50);
// Output:
// First: 10
// Second: 20
// Rest: 30,40,50
