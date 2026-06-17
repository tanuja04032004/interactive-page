let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

function checkGuess() {
    const userGuess = Number(guessInput.value);

    attempts++;
    attemptsText.textContent = attempts;

    if (userGuess === secretNumber) {
        message.textContent = "🎉 Correct! You guessed the number!";
    } else if (userGuess > secretNumber) {
        message.textContent = "📈 Too High!";
    } else {
        message.textContent = "📉 Too Low!";
    }
}

guessBtn.addEventListener("click", checkGuess);