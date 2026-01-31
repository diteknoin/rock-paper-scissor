console.log("Game Batu, Gunting, Kertas");

let computerScore = 0;
let humanScore = 0;

function getComputerChoice() {
  let choice = ["batu", "gunting", "kertas"];

  return choice[Math.floor(Math.random() * choice.length)];
}

function getHumanChoice() {
  let userInput = prompt("Apa gerakan mu ?");
  let sanitize = userInput.toLowerCase();

  return sanitize;
}

function playRound(humanChoice, computerChoice) {
  console.log(`Gerakan player: ${humanChoice}`);
  console.log(`Gerakan komputer: ${computerChoice}`);
}

function playGame() {
  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();

  playRound(humanSelection, computerSelection);

  if (humanSelection === computerSelection) {
    console.log("Hasilnya seri!");
  } else if (humanSelection == "batu" && computerSelection == "gunting") {
    console.log("Player menang");
    humanScore++;
  } else if (humanSelection == "gunting" && computerSelection == "kertas") {
    console.log("Player menang");
    humanScore++;
  } else if (humanSelection == "kertas" && computerSelection == "batu") {
    console.log("Player menang");
    humanScore++;
  } else {
    console.log("Komputer menang");
    computerScore++;
  }
}

for (i = 0; i < 5; i++) {
  playGame();
}

console.log(`Skor player adalah ${humanScore}`);
console.log(`Skor komputer adalah ${computerScore}`);

if (humanScore === computerScore) {
  console.log("Hasil game seri, kedua player dapat score yang sama");
}

if (humanScore > computerScore) {
  console.log("Player memenangkan game");
}

if (computerScore > humanScore) {
  console.log("Komputer memenangkan game");
}
