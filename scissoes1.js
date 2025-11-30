function play(playerChoice) {
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("player").innerText = "Your Choice: " + playerChoice;
    document.getElementById("computer").innerText = "Computer Choice: " + computerChoice;

    let result = "";

    if (playerChoice === computerChoice) {
        result = "It's a Draw!";
    }
    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You Win! 🎉";
    } 
    else {
        result = "You Lose 😢";
    }

    document.getElementById("winner").innerText = result;
}