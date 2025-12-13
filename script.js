function getComputerChoice() {
  const computerChoice = Math.floor(Math.random() * 10 + 1);
  if (computerChoice < 5) {
    return "Rock";
  } else if (computerChoice < 8) {
    return "Paper";
  } else {
    return "Scissors";
  }
}

function getHumanChoice() {
  const humanChoice = prompt();
  return humanChoice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    humanChoice =
      humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1).toLowerCase();
    if (humanChoice === "Rock" && computerChoice === "Rock") {
      return `Draw! Rock can't beat Rock.`;
    } else if (humanChoice === "Paper" && computerChoice === "Paper") {
      return `Draw! Paper can't beat Paper.`;
    } else if (humanChoice === "Scissors" && computerChoice === "Scissors") {
      return `Draw! Scissors can't beat Scissors.`;
    } else if (humanChoice === "Rock" && computerChoice === "Paper") {
      computerScore++;
      return `You lose! Paper beats Rock.`;
    } else if (humanChoice === "Paper" && computerChoice === "Rock") {
      humanScore++;
      return `You win! Paper beats Rock.`;
    } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
      humanScore++;
      return `You win! Rock beats Scissors.`;
    } else if (humanChoice === "Scissors" && computerChoice === "Rock") {
      computerScore++;
      return `You lose! Rock beats Scissors.`;
    } else if (humanChoice === "Paper" && computerChoice === "Scissors") {
      computerScore++;
      return `You lose! Scissors beats Paper.`;
    } else if (humanChoice === "Scissors" && computerChoice === "Paper") {
      humanScore++;
      return `You win! Scissors beats Paper.`;
    }
  }

  while (humanScore < 5 || computerScore < 5) {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice();

    playRound(humanSelection, computerSelection);
  }
}
