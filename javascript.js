
// I'm worried I may be misunderstanding the return value of my functions... 
// OH! I think I solved it by returning "rock, paper or scissors" instead of defining them as variable names I've used before...
// Why does the lesson page suggest using const instead of let for the human and computer selection? is it because the 
//  intent is to declare these constants within playRound, then have them basically not exist after running the function,
//  so when you run playRound again they're brand new? if so, how do I do this?
// I've got a working version, but I'm not sure exactly how the variables are working and why
// Q: What is the more efficient way of resetting the human and computer Selection variables for each round?

function getComputerChoice() {
    let randNum = Math.floor(Math.random() * 3) + 1;
    let computerChoice;
    if (randNum === 1) {
        return "rock";
    } else if (randNum === 2) {
        return "paper";
    } else {
        return "scissors";
    }
}   

function getHumanChoice() {
    let choice = prompt("Rock, paper, or scissors?", "");
    return choice;
}

function playGame() {
    
    let computerScore = 0;
    let humanScore = 0;
    let round = 1;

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
        console.log(`Round ${round}`);
        round++;
    }

    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(computerSelection, humanSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(computerSelection, humanSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(computerSelection, humanSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(computerSelection, humanSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(computerSelection, humanSelection);
    
    if (computerScore > humanScore) {
        console.log("Game Over!");
    } else if (computerScore < humanScore) {
        console.log("You won the game!")
    } else {
        console.log("Somehow you tied???")
    }
}

playGame();