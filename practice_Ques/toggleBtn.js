//create a toggle btn that changes the screen to dark mode when clicked and light mode when clicked again

let  modeBtn = document.querySelector("#mode");
let Body = document.querySelector("body");
let currMode  = "light";
 
modeBtn.addEventListener("click",() => {
    if(currMode === "light"){
        currMode = "dark";
       //document.querySelector("body").style.backgroundColor = "black";
        Body.classList.add("dark");
        Body.classList.remove("light");
     }else{
        currMode = "light";
        //document.querySelector("body").style.backgroundColor = "white";
        Body.classList.add("light");
        Body.classList.remove("black");
    }
    console.log(currMode);
});