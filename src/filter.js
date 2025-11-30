//Filter Function => creates a new array of element that gives True for a condition.

let arr=[8,3,9,5,6];

let evenArr = arr.filter((val)=>{
    return val % 2 === 0 ;
});
console.log(evenArr);