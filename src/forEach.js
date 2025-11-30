//forEach loop in Array

let arr =[1,2,3,4,5];

arr.forEach(function printVal(val){
    console.log(val);
});

//string array

let array =["mumbai", "bangalore","pune"];

array.forEach((val,idx)=> {
    console.log(val.toUpperCase(),idx);
});