//optional operators in typescript
//1.optional chaining operator (?.)
//2.nullish coalescing operator (??) or || ||
/* let user;
// let name= user??"Guest";
console.log("name :: ",name);//undefined
console.log("type of name :: ",typeof(name));
//operatores on null and undefined
//1.optional chaining operator (?.)
let person1:{name:string,
            age:number,
            address?:{city:string}
            }={name:"Alice",age:30};
let city1=person1.address?.city;//undefined
console.log("city1 :: ",city1);
let city11=person1.address?.city||"NY";//undefined
console.log("city11 :: ",city11);
let city111=person1.address?.city??"CA";//undefined
console.log("city111 :: ",city111);
//2.nullish coalescing operator (??) or ||  
let person2:{name:string,
            age:number,
            address?:{city:string}
             }={name:"Bob",age:25,address:{city:"New York"}};
let city2=person2.address?.city;
console.log("city2 :: ",city2);//New York */