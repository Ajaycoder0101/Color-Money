const colors = ["RED", "BLUE", "GREEN", "YELLOW"];

const colorName = document.getElementById("colorName");
const buttons = document.getElementById("buttons");
const message = document.getElementById("message");

const scoreText = document.getElementById("score");
const highText = document.getElementById("highscore");
const timerText = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const playAgain = document.getElementById("playAgain");

const startScreen = document.getElementById("startScreen");
const game = document.getElementById("game");
const gameOver = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");
const walletText = document.getElementById("wallet");
const finalWallet = document.getElementById("finalWallet");
let wallet = Number(localStorage.getItem("wallet")) || 0;

walletText.innerHTML = "₹" + wallet;

walletText.innerHTML = "₹0";
let score = 0;
let highScore = localStorage.getItem("highscore") || 0;
let correctColor = "";
let time = 30;
let timer;
let paused = false;

highText.innerHTML = highScore;

function vibrate(ms) {
    if (navigator.vibrate) {
        navigator.vibrate(ms);
    }
}

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

function createButtons() {

    buttons.innerHTML = "";

    let option = shuffle([...colors]);

    option.forEach(color => {

        let btn = document.createElement("button");

        btn.innerHTML = color;

        btn.style.background = color.toLowerCase();

        btn.onclick = () => checkAnswer(color);

        buttons.appendChild(btn);

    });

}

function newRound() {

    correctColor = colors[Math.floor(Math.random() * colors.length)];

    colorName.innerHTML = correctColor;

    createButtons();

}

function checkAnswer(selected) {

    if (paused) return;

    if (selected === correctColor) {

        score += 10;
        wallet += 10;

localStorage.setItem("wallet", wallet);

walletText.innerHTML = "₹" + wallet;

        scoreText.innerHTML = score;
        walletText.innerHTML = "₹" + wallet;

        message.style.color = "green";
        message.innerHTML = "✅ Correct + ₹10";

        vibrate(80);

    } else {

        message.style.color = "red";
        message.innerHTML = "❌ Wrong";

        vibrate([100,50,100]);

    }

    if (score > highScore) {

        highScore = score;
        localStorage.setItem("highscore", highScore);
        highText.innerHTML = highScore;

    }

    setTimeout(() => {

        message.innerHTML = "";
        newRound();

    }, 400);

}
function startTimer() {

    timer = setInterval(() => {

        if (!paused) {

            time--;

            timerText.innerHTML = time;

            if (time <= 0) {

                clearInterval(timer);

                game.style.display = "none";
                gameOver.style.display = "block";

                // Final Score
                finalScore.innerHTML = score;

                // Final Wallet
                finalWallet.innerHTML = "₹" + wallet;

            }

        }

    }, 1000);

}

startBtn.onclick = () => {

    startScreen.style.display = "none";

    game.style.display = "block";

    newRound();

    startTimer();

};

pauseBtn.onclick = () => {

    paused = !paused;

    pauseBtn.innerHTML = paused ? "▶ Resume" : "⏸ Pause";

};

restartBtn.onclick = () => {

    location.reload();

};

playAgain.onclick = () => {

    location.reload();

};