//Reduce Method => performs some operation &  reduce the array to a single value.it returns that single value. 

let arr = [1,2,3,4];

const output = arr.reduce((res,curr) => {
    return res + curr;
});
console.log(output);

