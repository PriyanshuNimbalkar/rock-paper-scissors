function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 10 + 1);
  if (computerChoice < 5) {
    return "Rock";
  } else if (computerChoice < 8) {
    return "Paper";
  } else {
    return "Scissors";
  }
}
console.log(getComputerChoice());

function getHumanChoice() {
  let humanChoice = prompt();
  return humanChoice;
}
console.log(getHumanChoice());
