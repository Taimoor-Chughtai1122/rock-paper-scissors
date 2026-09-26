// creating a function that randomly picks between rock, paper, scissors
function getComputerChoice() {
    const pick = Math.random();
    if (pick < 1/3) {
        return "rock";
    } else if (pick < 1/2) {
        return "paper";
    } else {
        return "scissors";
    }
}
// console.log(getComputerChoice());

// creating a function that ask the human user for their choice
function getHumanChoice() {
    const choice = prompt("Choose Rock Paper, or Scissor: ");
    return choice;
}
// console.log(getHumanChoice());

// crating a playGame function which will play the entire game 5 times to check who actually wins 
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    
    //creating a function that checks who will win between human user and computer
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("It's a tie");
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
        }  else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
        }
    }
    
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    
    console.log(`Your Score ${humanScore}`);
    console.log(`Computer Score ${computerScore}`);
    
    if (humanScore > computerScore) {
        console.log("You win!");
    } else if (computerScore > humanScore) {
        console.log("You lose!");
    } else {
        console.log("It's a tie");
    }
}


playGame();