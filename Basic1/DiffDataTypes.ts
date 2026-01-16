// primitives: copied by value
let a1: number = 1;
let b1 = a1;
b1 = 2;
console.log('a, b (primitives):', a1, b1); // a=1, b=2

// objects: copied by reference
let obj1 = { x: 1 };
let obj2 = obj1;
let obj3 = { x: 1 };
obj2.x = 9;
console.log('obj1.x, obj3.x (objects):', obj1.x, obj3.x); // obj1.x=9, obj3.x=1
console.log('obj1 === obj2, obj1 === obj3:', obj1 === obj2, obj1 === obj3); // true, false

// tuple and array
let tup: [string, number] = ['age', 30];
let nums: number[] = [1, 2, 3];

// union with null and strict null checks
let maybe: number | null = null; // ok if using union

// bigInt and symbol
let big: bigint = 123n;
let id = Symbol('id');

// any vs unknown
let someAny: any = { foo: 123 };
someAny.notAFunction(); // allowed at compile time (runtime may fail)

let someUnknown: unknown = { foo: 123 };
// someUnknown.foo; // Error: Object is of type 'unknown'
if (typeof someUnknown === 'object' && someUnknown !== null) {
  // use type assertions or narrowing to access properties
  console.log('unknown is object');
}

// never example
function fail(msg: string): never {
  throw new Error(msg);
}