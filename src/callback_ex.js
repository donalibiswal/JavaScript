function sum(a,b){
    console.log(a+b);
}
function calculator(a,b, sumCallback){
    sumCallback(a,b);
}
calculator(1,2,sum);

//callback in asynchronous function

const hello = () =>{
    console.log("hello");
};
setTimeout(hello,3000);