let currentScore = 20;
let secretNumber = Math.floor(Math.random() * 10);

function submitGuess() {
    const guessInput = document.getElementById('guessInput');
    const feedbackMessage = document.getElementById('feedbackMessage');
    const playerGuess = parseInt(guessInput.value);

    if (isNaN(playerGuess) || playerGuess < 0 || playerGuess > 9) {
        feedbackMessage.textContent = "⚠️ Enter a valid number 0-9!";
        feedbackMessage.style.color = 'red';
        return;
    }

    if (playerGuess === secretNumber) {
        feedbackMessage.textContent = `🏆 You Win! Number was ${secretNumber}`;
        feedbackMessage.style.color = 'green';
        // Add only 2 points on win
        currentScore += 2;
        document.getElementById('currentScore').textContent = currentScore;
        // Generate a new random number for next round
        secretNumber = Math.floor(Math.random() * 10);
        guessInput.value = '';
    } else {
        currentScore--;
        if (currentScore <= 0) {
            feedbackMessage.textContent = `😔 Game Over! Number was ${secretNumber}`;
            currentScore = 0;
        } else {
            feedbackMessage.textContent = playerGuess < secretNumber
                ? "📈 Too low! Try again."
                : "📉 Too high! Try again.";
            feedbackMessage.style.color = '#ff5722';
        }
        document.getElementById('currentScore').textContent = currentScore;
    }
}

function restartGame() {
    currentScore = 20;
    secretNumber = Math.floor(Math.random() * 10);
    document.getElementById('currentScore').textContent = currentScore;
    document.getElementById('feedbackMessage').textContent = '';
    document.getElementById('guessInput').value = '';
}