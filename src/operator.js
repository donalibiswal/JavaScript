//Arithmetic operators
let a = 5;
let b = 2;
console.log("a+b=",a+b); 
console.log("a-b=",a-b);
console.log("a*b=",a*b);    
console.log("a/b=",a/b);


console.log("a%b=",a%b);
console.log("a**b=",a**b);

//unary operators
console.log("a++",a++); //5 now a=6

console.log("b--",b--); //2 now b=1

console.log("++a",++a); //7 now a=7

console.log("--b",--b); //0 now b=0

//Assignment operators
let x = 5;
let y = 2; 
console.log("x += y",x += y); //7     here x=x+y so x=7  
console.log("x -= y",x -= y); //5     here x=x-y so x=7-2=5  
console.log("x *= y",x *= y); //10    here x=x*y so x=5*2=10 
console.log("x /= y",x /= y); //5     here x=x/y so x=10/2=5    
console.log("x %= y",x %= y); //1     here x=x%y so x=5%2=1
console.log("x **= y",x **= y); //1   here x=x**y so x=1**2=1

//Comparison operators
let m = 5;
let n = "2";
console.log("m==n",m==n); //false
console.log("m!=n",m!=n); //true  
console.log("m===n",m===n);  //false
console.log("m!==n",m!==n);  //true

//Logical operators
let p = 6;
let q = 5;

let condition1 = p>q;  //true
let condition2 = p===q; //false
console.log("condition1 && condition2",condition1 && condition2); //false
console.log("condition1 || condition2",condition1 || condition2); //true
console.log("!condition1",!condition1); //false






