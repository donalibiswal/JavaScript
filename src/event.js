// let btn1 = document.querySelector("#btn1");

// btn1.onClick = () => {
//     console.log("btn1 was clicked");
//     let a = 25;
//     a++;
//     console.log(a);
// };

// btn1.onClick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);
//     console.log("button clicked");
// };

// let div = document.querySelector("div");

// div.onmouseover = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);
//     console.log("inside div");
// };

btn1.addEventListener("click",() => {
    console.log("button was clicked - handler1");
    // console.log(evt);
    // console.log(evt.type);
});

btn1.addEventListener("click",() => {
    console.log("button1 was clicked - handler2");
});

//first store it in a variabe 
const handler3 = ()=>{
    console.log("button was clicked - handler 3")
};
btn1.addEventListener("click",handler3);

btn1.addEventListener("click",() => {
    console.log("button3 was clicked - handler4");
});

//remove eventlistener
btn1.removeEventListener("click",handler3);