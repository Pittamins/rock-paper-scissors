// create function getComputerChoice {
function getComputerChoice() {
    let randNum = Math.floor(Math.random() * 3) + 1;
    let computerChoice;
    if (randNum === 1) {
        computerChoice = "rock";
    } else if (randNum === 2) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }
    console.log(computerChoice);
}

getComputerChoice();

function getHumanChoice() {
    let humanChoice = prompt("Rock, paper, or scissors?", "");
    console.log(humanChoice);
}

getHumanChoice();

// I'm worried I may be understanding the return value of my functions wrong...

let computerScore = 0;
let humanScore = 0;

function playRound(computerChoice, humanChoice) {
    if (humanChoice.toLowerCase() === computerChoice) {
        console.log("Tie! No winner for this round: please play again");
    } else if ( (humanChoice.toLowerCase() === "rock" && computerChoice === "paper") 
        || (humanChoice.toLowerCase() === "paper" && computerChoice === "scissors") 
        || (humanChoice.toLowerCase() === "scissors" && computerChoice === "rock") ) {
            console.log(`Computer threw ${computerChoice}: you lose the round!`);
            computerScore++;
        } else {
            console.log(`Computer threw ${computerChoice}: you win the round!`);
            humanScore++;
        }
    console.log(`Computer Score: ${computerScore}`);
    console.log(`Human Score ${humanScore}`);
}

// create function playGame {
// Move functions so playRound and score variables are declared inside playGame
// Call playRound 5 times
// If (computerScore > humanScore) {
// console.log(“You lose!”)
// Else {
// console.log(“You win!”)

// Git Commit

// - Test 