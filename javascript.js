function getComputerChoice() {
    let randNum = Math.floor(Math.random() * 3) + 1;
    let computerChoice;
    if (randNum === 1) {
        return "rock";
    } else if (randNum === 2) {
        return "paper";
    } else {
        return "scissors";
    };
}   

const rock = document.createElement("button");
const paper = document.createElement("button");
const scissors = document.createElement("button");

rock.textContent = "Rock";
paper.textContent = "Paper";
scissors.textContent = "Scissors";

const selection = document.querySelector("#selection");
selection.appendChild(rock);
selection.appendChild(paper);
selection.appendChild(scissors);

rock.addEventListener("click", () => {
    playRound(getComputerChoice(), "rock");
});
paper.addEventListener("click", () => {
    playRound(getComputerChoice(), "paper");
});
scissors.addEventListener("click", () => {
    playRound(getComputerChoice(), "scissors");
});

let playerScore = 0;
let computerScore = 0;

const scoreboard = document.querySelector("#scoreboard");
const playerScoreboard = document.createElement("div");
const computerScoreboard = document.createElement("div");
const roundResults = document.createElement("div");
const winner = document.createElement("div");

scoreboard.appendChild(playerScoreboard);
scoreboard.appendChild(computerScoreboard);
scoreboard.appendChild(roundResults);
scoreboard.appendChild(winner);

playerScoreboard.textContent = `Player Score: ${playerScore}`;
computerScoreboard.textContent = `Computer Score: ${computerScore}`;
roundResults.textContent = "";
winner.textContent = "";

function playRound(computerChoice, playerChoice) {
    
    if (playerChoice === computerChoice) {
        roundResults.textContent = "Tie! No winner for this round: please play again";
    } else if ( (playerChoice === "rock" && computerChoice === "paper") 
        || (playerChoice === "paper" && computerChoice === "scissors") 
        || (playerChoice === "scissors" && computerChoice === "rock") ) {
            roundResults.textContent = `Computer threw ${computerChoice}: you lose the round!`;
            computerScore++;
    } else {
        roundResults.textContent = `Computer threw ${computerChoice}: you win the round!`;
        playerScore++;
    };    
};

if (playerScore == 5) {
    winner.textContent = "CONGRATULATIONS! You Win!";
} else if (computerScore == 5) {
    winner.textContent = "GAME OVER";
}


// playerScore and computerScore aren't increasing. Not sure why.
// I've tried several different syntax and tried moving around elements, but nothing so far worked.
