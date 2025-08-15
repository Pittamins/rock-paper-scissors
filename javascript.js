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

rock.addEventListener("click", () => {
    playRound(getComputerChoice(), "rock");
    playerScoreboard.textContent = `Player Score: ${playerScore}`;
    computerScoreboard.textContent = `Computer Score: ${computerScore}`;
    // I tried many different ways to get the score to update and this was
    // the only one that worked. I know there must be better ways, though.
    if (playerScore == 5 || computerScore == 5) {
        rock.disabled = true;
        paper.disabled = true;
        scissors.disabled = true;
    }
    // Is there a way to disable multiple buttons at a time? 
    // I tried getElementById, but couldn't get it to work.
});
paper.addEventListener("click", () => {
    playRound(getComputerChoice(), "paper");
    playerScoreboard.textContent = `Player Score: ${playerScore}`;
    computerScoreboard.textContent = `Computer Score: ${computerScore}`;
    if (playerScore == 5 || computerScore == 5) {
        rock.disabled = true;
        paper.disabled = true;
        scissors.disabled = true;
    }
});
scissors.addEventListener("click", () => {
    playRound(getComputerChoice(), "scissors");
    playerScoreboard.textContent = `Player Score: ${playerScore}`;
    computerScoreboard.textContent = `Computer Score: ${computerScore}`;
    if (playerScore == 5 || computerScore == 5) {
        rock.disabled = true;
        paper.disabled = true;
        scissors.disabled = true;
    }
});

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
    // console.log(playerScore);
    // console.log(computerScore);
    if (playerScore == 5 || computerScore == 5) {

        if (playerScore == 5) {
            winner.textContent = "CONGRATULATIONS! You Win!";
        } else if (computerScore == 5) {
            winner.textContent = "GAME OVER";
        };
        const replayButton = document.createElement("button");
        replayButton.textContent = "Play Again?";
        winner.appendChild(replayButton);
        replayButton.addEventListener("click", () => {
            playerScore = 0;
            computerScore = 0;
            playerScoreboard.textContent = `Player Score: ${playerScore}`;
            computerScoreboard.textContent = `Computer Score: ${computerScore}`;
            // This seems like a clunky way to reset scores.
            roundResults.textContent = "";
            winner.textContent = "";
            rock.disabled = false;
            paper.disabled = false;
            scissors.disabled = false;
            replayButton.remove();
        });
    };
};
