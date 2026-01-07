console.log("Hii");

let max = 3;
let humanChoice = prompt("choose rock, paper or scissors?", "rock, paper, scissors");

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    let number = getRandomInt(max);
    if (number === 0) return "paper";
    if (number === 1) return "scissors";
    return "rock";
}

function getHumanChoice(choice) {
    if (choice === null || choice === "") {
        return null;
    }
    return choice.toLowerCase();
}

const humanSelection = getHumanChoice(humanChoice);
const computerSelection = getComputerChoice();

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (!humanChoice) {
            return "okay, i guess no rock paper scissors for you.";
        }

        const human = humanChoice.toLowerCase();
        const computer = computerChoice.toLowerCase();

        if (human === computer) {
            return `It's a tie! You both choose ${human}.`;
        }

        if ((human === "rock" && computer === "scissors") ||
            (human === "paper" && computer === "rock") ||
            (human === "scissors" && computer === "paper"))

        {
            humanScore++;
            return `You win! ${human} beats ${computer}.`;
        }

        computerScore++;
        return `You lose! ${computer} beats ${human}.`;
    }

    for (let i = 1; i <= 5; i++) {
        let humanChoice = prompt(`Round ${i}: choose rock, paper or scissors?`);
        let humanSelection = getHumanChoice(humanChoice);
        let computerSelection = getComputerChoice();

        console.log(`Round ${i}`);
        console.log("You chose:", humanSelection);
        console.log("Computer chose:", computerSelection);
        console.log(playRound(humanSelection, computerSelection));
    }

    if (humanScore > computerScore) {
        console.log(`You win the game! Final score: You ${humanScore} - Computer ${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`Computer wins the game! Final score: You ${humanScore} - Computer ${computerScore}`);
    } else {
        console.log(`It's a tie game! Final score: You ${humanScore} - Computer ${computerScore}`);
    }
}

playGame();

console.log(humanSelection);
console.log(computerSelection);
console.log(playRound(humanSelection, computerSelection));
