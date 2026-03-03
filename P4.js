//Create a game where you start with any random game number. Ask the user to keep guessing the game number until the user enters correct value.
let gameNumber = 25;
let userNumber = prompt("Guess the game number:");
while(userNumber != gameNumber){
   userNumber = prompt("You entered wrong number, Try again:");
}
console.log("congratulations, you entered the right number");