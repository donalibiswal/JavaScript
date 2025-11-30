//string

let str = "donali biswal";
let str2 = 'dona';
console.log(str[7]);        //string indices
console.log(str.length);   //string length 


//Template literals
let specialString = `This is a template literal`;
console.log(specialString);

let obj = {
    item : "pen",
    price : 10,
};

 let output = `the cost of ${obj.item} is ${obj.price} rupees`;  //string Interpolation
 console.log(output);

//STRING METHODS

let stri = "  donali  ";
let newStr = stri.toUpperCase();
console.log(stri);
console.log(newStr);

console.log(str.trim());   //trim method

//string slice

let string = "hello";
console.log(string.slice(3));
console.log(string.slice(1,4));

//string concat

let string1 = "rohan";
let string2 = "biswal";
//let res = string1 + string2;
let res = string1.concat(string2);
console.log(res);

//string Replace

let string3 = "heoll";
console.log(string3.replace("heoll","hello"));
console.log(string3.replaceAll("o","l"));

//char index

let strr = "iLoveJS";
console.log(strr.charAt(3));

