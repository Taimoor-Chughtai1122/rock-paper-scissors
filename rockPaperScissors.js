function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}

let humanScore = 0;
let computerScore = 0;
let roundCount = 0;
let gameOver = false;

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const results = document.querySelector("#results");
const humanScoreDisp = document.querySelector("#human-score");
const compScoreDisp = document.querySelector("#computer-score");

function playRound(humanChoice, computerChoice) {
    
    if (gameOver) return;

    let roundResult = "";

    if (humanChoice === computerChoice) {
        roundResult = "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        roundResult = `You win! ${humanChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        roundResult = `You lose! ${computerChoice} beats ${humanChoice}.`;
    }
    humanScoreDisp.textContent = humanScore;
    compScoreDisp.textContent = computerScore;

    roundCount++;

    let winnerMessage = "";

    if (humanScore === 5) {
        winnerMessage = "Congratulations! You won the game!";
        results.style.color = "green";
        endGame();
    } else if (computerScore === 5) {
        winnerMessage = "Game over! The computer won!";
        results.style.color = "red";
        endGame();
    }

    results.textContent = `
        ${roundResult}
        Round: ${roundCount}
        Human Score: ${humanScore}
        Computer Score: ${computerScore}
        ${winnerMessage}
    `;
    
    function endGame() {
        gameOver = true;
        
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorsBtn.disabled = true;
    }
}


rockBtn.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});

paperBtn.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});

scissorsBtn.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
});
