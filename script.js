function getComputerChoice() {
  let math = Math.floor(Math.random() * 10 + 1);
  if (math < 5) {
    return "Rock";
  } else if (math < 8) {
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
