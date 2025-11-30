//for loop

for(let count = 1; count <=5; count++){
    console.log("Donali Biswal");
}

//while loop

let i = 1;
while(i<=5){
    console.log("donali");
    i++;
}

//do while loop

let m = 1;
do{
    console.log("hello");
    m++;
}while(m<=5)

//for-of loop

let str = "JAVASCRIPT";
let size = 0;
for(var n of str){    //iterator -> character
    console.log(n);
    size++;
}
console.log("STRING SIZE=",size);

//for in loop

let student = {
    name: "rinu",
    age: 20,
    cgpa: 8.5,
    isPass: true,
};
for(let key in student){       
    console.log("key=", key,"value=",student[key]);
}
