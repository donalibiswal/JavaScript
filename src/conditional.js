//if statement

// let age = 18;   
// if (age >= 18) {
//     console.log("You can vote!");
// }

let mode = "dark";
let color;
if (mode === "dark") {
    color = "black";
}
if(mode === "light") {
    color = "white";
}
console.log(color);

//if else statement

let modee = "dark";
let colour;
if (modee === "dark") {
    colour = "black";
} else {
    colour = "white";
}
console.log(colour);

//if else if statement

let age = 29;
if(age < 18) {
    console.log("junior");
}else if(age < 30) {
    console.log("young");
}
else {
    console.log("old");
}

//ternary operator
let agee = 18;
let canVote = agee >= 18 ? "adult" : "not adult";
console.log(canVote);

//switch statement
let day = 2;
let dayName;
switch(day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    default:
        dayName = "Invalid day";
}
console.log(dayName);
