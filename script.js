
let playerScore = 0;
let computerScore = 0;

function playGame(player) {

    let choices = ['R', 'P', 'S'];

    let computer = choices[Math.floor(Math.random() * 3)];

    document.getElementById("player-choice").innerText =
        "You: " + player;

    document.getElementById("computer-choice").innerText =
        "Computer: " + computer;

    let result = "";

    if (player === computer) {
        result = "IT'S A TIE!";
    }

    else if (
        (player === 'R' && computer === 'S') ||
        (player === 'P' && computer === 'R') ||
        (player === 'S' && computer === 'P')
    ) {
        result = "YOU WIN!";
        playerScore++;
    }

    else {
        result = "YOU LOSE!";
        computerScore++;
    }

    document.getElementById("result").innerText = result;

    document.getElementById("player-score").innerText = playerScore;

    document.getElementById("computer-score").innerText = computerScore;
}

function resetGame() {

    playerScore = 0;
    computerScore = 0;

    document.getElementById("player-score").innerText = 0;

    document.getElementById("computer-score").innerText = 0;

    document.getElementById("player-choice").innerText = "You: -";

    document.getElementById("computer-choice").innerText = "Computer: -";

    document.getElementById("result").innerText = "Let's Play!";
}
