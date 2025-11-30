let divs = document.querySelectorAll(".box");
// console.log(div[0]);

let idx = 1;
for(div of divs){
    div.innerText = `new value ${idx}`;
    idx ++;
}


// divs[0].innerText = "my name is donali";
// divs[1].innerText = "my name is sonali";
// divs[2].innerText = "my name is rohan";