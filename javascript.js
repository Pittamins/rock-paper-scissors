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
// console.log(computerChoice);
// console.log the fn to check it works

// Git Commit

// create function getHumanChoice {
// Prompt “rock, paper, or scissors”
// Store value as humanChoice
// console.log to test

// Git Commit

// let computerScore = 0
// Let humanScore = 0

// Git Commit

// create playRound function {
// Parameters (computerChoice, humanChoice)
// If ( toLowerCase(humanChoice) === computerChoice ) {
// console.log(“tie! No winner for this round — please play again”)
// Else if ( (toLowerCase(humanChoice) === rock && computerChoice === paper) || ( toLowerCase(humanChoice) === paper && computerChoice === scissors ) ||( toLowerCase(humanChoice) === scissors && computerChoice === rock ) ) {
// console.log(`Computer threw ${computerChoice} — you lose the round!`)
// CompterScore++
// Else {
// console.log(`Computer threw ${computerChoice} — you win the round!`)
// humanScore++
// console.log(computerScore) 
// console.log(humanScore)

// Git Commit

// create function playGame {
// Move functions so playRound and score variables are declared inside playGame
// Call playRound 5 times
// If (computerScore > humanScore) {
// console.log(“You lose!”)
// Else {
// console.log(“You win!”)

// Git Commit

// - Test 