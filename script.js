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
      console.log(`Draw! Rock can't beat Rock.`);
      return "draw";
    } else if (humanChoice === "Paper" && computerChoice === "Paper") {
      console.log(`Draw! Paper can't beat Paper.`);
      return "draw";
    } else if (humanChoice === "Scissors" && computerChoice === "Scissors") {
      console.log(`Draw! Scissors can't beat Scissors.`);
      return "draw";
    } else if (humanChoice === "Rock" && computerChoice === "Paper") {
      console.log(`You lose! Paper beats Rock.`);
      return "computer";
    } else if (humanChoice === "Paper" && computerChoice === "Rock") {
      console.log(`You win! Paper beats Rock.`);
      return "human";
    } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
      console.log(`You win! Rock beats Scissors.`);
      return "human";
    } else if (humanChoice === "Scissors" && computerChoice === "Rock") {
      console.log(`You lose! Rock beats Scissors.`);
      return "computer";
    } else if (humanChoice === "Paper" && computerChoice === "Scissors") {
      console.log(`You lose! Scissors beats Paper.`);
      return "computer";
    } else if (humanChoice === "Scissors" && computerChoice === "Paper") {
      console.log(`You win! Scissors beats Paper.`);
      return "human";
    }
  }

  while (humanScore < 5 && computerScore < 5) {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice();

    let roundWinner = playRound(humanSelection, computerSelection);

    if (roundWinner === "human") {
      humanScore++;
    } else if (roundWinner === "computer") {
      computerScore++;
    }
  }

  if (humanScore === 5) {
    console.log("You win the game!");
  } else {
    console.log("Computer win the game!");
  }
}

playGame();
