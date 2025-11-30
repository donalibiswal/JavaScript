/*MAP function => creates a new array with the result of some operation.
 The value its callback returns are used to form new array.*/

let nums = [89,90,45];

let newArr = nums.map((val) =>{
    return val * 2;
});
console.log(newArr);


