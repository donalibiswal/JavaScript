//create a game where you start with any random game number. Ask the user to keep guessing th game number until the user enters correct value
let GameNo = 25;
let userNum = prompt("guess the game number:");

while(userNum!=GameNo) {
    userNum=prompt("you entered wrong number.guess again ");
}
console.log("congratulations, you entered the right number");
