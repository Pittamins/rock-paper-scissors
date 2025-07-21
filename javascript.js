
// I'm worried I may be misunderstanding the return value of my functions... 
// OH! I think I solved it by returning "rock, paper or scissors" instead of defining them as variable names I've used before...

function playGame() {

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
        let humanChoice = prompt("Rock, paper, or scissors?", "");
        return humanChoice;
    }
    
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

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

    playRound(computerSelection, humanSelection);
    playRound(computerSelection, humanSelection);
    playRound(computerSelection, humanSelection);
    playRound(computerSelection, humanSelection);
    playRound(computerSelection, humanSelection);
    if (computerScore > humanScore) {
        console.log("You lose the game!");
    } else if (computerScore < humanScore) {
        console.log("You won the game!")
    } else {
        console.log("Somehow you tied???")
    }
}

playGame();