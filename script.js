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

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    humanChoice =
      humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1).toLowerCase();
    if (humanChoice === "Rock" && computerChoice === "Rock") {
      roundDiv.textContent = "Draw! Rock can't beat Rock.";
      return "draw";
    } else if (humanChoice === "Paper" && computerChoice === "Paper") {
      roundDiv.textContent = "Draw! Paper can't beat Paper.";
      return "draw";
    } else if (humanChoice === "Scissors" && computerChoice === "Scissors") {
      roundDiv.textContent = "Draw! Scissors can't beat Scissors.";
      return "draw";
    } else if (humanChoice === "Rock" && computerChoice === "Paper") {
      roundDiv.textContent = "You lose! Paper beats Rock.";
      return "computer";
    } else if (humanChoice === "Paper" && computerChoice === "Rock") {
      roundDiv.textContent = "You win! Paper beats Rock.";
      return "human";
    } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
      roundDiv.textContent = "You win! Rock beats Scissors.";
      return "human";
    } else if (humanChoice === "Scissors" && computerChoice === "Rock") {
      roundDiv.textContent = "You lose! Rock beats Scissors.";
      return "computer";
    } else if (humanChoice === "Paper" && computerChoice === "Scissors") {
      roundDiv.textContent = "You lose! Scissors beats Paper.";
      return "computer";
    } else if (humanChoice === "Scissors" && computerChoice === "Paper") {
      roundDiv.textContent = "You win! Scissors beats Paper.";
      return "human";
    }
  }

  const rockButton = document.createElement("button");
  const paperButton = document.createElement("button");
  const scissorsButton = document.createElement("button");

  let roundWinner;

  rockButton.addEventListener("click", () => {
    let computerSelection = getComputerChoice();
    roundWinner = playRound("Rock", computerSelection);
    console.log(roundWinner);
    if (roundWinner === "human") {
      humanScore++;
      console.log(humanScore);
    } else if (roundWinner === "computer") {
      computerScore++;
      console.log(computerScore);
    }

    humanDiv.textContent = `Your Score: ${humanScore}`;
    computerDiv.textContent = `Computer Score: ${computerScore}`;

    if (humanScore === 5) {
      finalDiv.textContent = "You win the game!";
    } else if (computerScore === 5) {
      finalDiv.textContent = "Computer win the game!";
    }
  });

  paperButton.addEventListener("click", () => {
    let computerSelection = getComputerChoice();
    roundWinner = playRound("Paper", computerSelection);
    console.log(roundWinner);
    if (roundWinner === "human") {
      humanScore++;
      console.log(humanScore);
    } else if (roundWinner === "computer") {
      computerScore++;
      console.log(computerScore);
    }

    humanDiv.textContent = `Your Score: ${humanScore}`;
    computerDiv.textContent = `Computer Score: ${computerScore}`;

    if (humanScore === 5) {
      finalDiv.textContent = "You win the game!";
    } else if (computerScore === 5) {
      finalDiv.textContent = "Computer win the game!";
    }
  });

  scissorsButton.addEventListener("click", () => {
    let computerSelection = getComputerChoice();
    roundWinner = playRound("Scissors", computerSelection);
    console.log(roundWinner);
    if (roundWinner === "human") {
      humanScore++;
      console.log(humanScore);
    } else if (roundWinner === "computer") {
      computerScore++;
      console.log(computerScore);
    }

    humanDiv.textContent = `Your Score: ${humanScore}`;
    computerDiv.textContent = `Computer Score: ${computerScore}`;

    if (humanScore === 5) {
      finalDiv.textContent = "You win the game!";
    } else if (computerScore === 5) {
      finalDiv.textContent = "Computer win the game!";
    }
  });

  document.body.appendChild(rockButton);
  document.body.appendChild(paperButton);
  document.body.appendChild(scissorsButton);

  rockButton.textContent = "Rock";
  paperButton.textContent = "Paper";
  scissorsButton.textContent = "Scissors";

  const displayDiv = document.createElement("div");
  const roundDiv = document.createElement("div");
  const humanDiv = document.createElement("div");
  const computerDiv = document.createElement("div");
  const finalDiv = document.createElement("div");

  roundDiv.textContent = "Let's start the game!";
  humanDiv.textContent = `Your Score: ${humanScore}`;
  computerDiv.textContent = `Computer Score: ${computerScore}`;
  finalDiv.textContent = "Who'll be the winner?";

  document.body.appendChild(displayDiv);
  displayDiv.appendChild(roundDiv);
  displayDiv.appendChild(humanDiv);
  displayDiv.appendChild(computerDiv);
  displayDiv.appendChild(finalDiv);
}

playGame();
