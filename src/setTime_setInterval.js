alert("hello");

let a = setTimeout(function(){
    alert("i am inside set timeout");
},2000);

let b = prompt("do you want to");
clearTimeout(a);    //stop the settime out method
console.log(a);



let c = setInterval(function(){
    alert ("setinterval")
}, 3000);
clearInterval(c);   //stop the setinterval method



