  /*function myFunction(){
       console.log("welcome to javascript");
       console.log("i am donali");
    }
    myFunction();  

function myFunction(msg,n){
    //parameter -> input
    console.log(msg * n);
}
myFunction("i love JS",100); //arguement
//output: NaN (not a number)(we cant multiply a string to a number)
*/

function sum(x,y){
    s = x + y;
    console.log("before return");
    return s;
    console.log("after return"); //after return statment code is non executable in function
}
let val = sum(4,5);
console.log(val);








