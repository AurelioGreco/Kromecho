let gameSequence = [];
let userSequence = [];
let level = 0;
let highScore = localStorage.getItem('simonHighScore') || 0;
let vibrationEnabled = false;

const colors = ['red', 'blue', 'green', 'yellow'];
const statusDisplay = document.getElementById('status');
const highscoreDisplay = document.getElementById('highscore-display');
const gameOverScreen = document.getElementById('game-over-screen');

if (highscoreDisplay) {
    highscoreDisplay.innerText = "Record: " + highScore;
}

function toggleVibration() {
    vibrationEnabled = !vibrationEnabled;
    const vibeBtn = document.getElementById('vibrate-toggle');
    vibeBtn.innerText = vibrationEnabled ? "Vibrazione: ON" : "Vibrazione: OFF";
    vibeBtn.classList.toggle('vibe-on', vibrationEnabled);
    if (vibrationEnabled && navigator.vibrate) navigator.vibrate(50);
}

function playSound(color) {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const frequencies = { red: 261.6, blue: 329.6, green: 392.0, yellow: 440.0 };
    oscillator.frequency.setValueAtTime(frequencies[color], audioCtx.currentTime);
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
    oscillator.stop(audioCtx.currentTime + 0.5);
}

function flashButton(color) {
    const btn = document.getElementById(color);
    if (!btn) return;
    btn.classList.add('active');
    playSound(color);
    setTimeout(() => btn.classList.remove('active'), 300);
}

function nextSequence() {
    userSequence = [];
    level++;
    if (statusDisplay) statusDisplay.innerText = "Livello " + level;
    const randomColor = colors[Math.floor(Math.random() * 4)];
    gameSequence.push(randomColor);
    gameSequence.forEach((color, index) => {
        setTimeout(() => flashButton(color), (index + 1) * 600);
    });
}

function userClick(color) {
    if (gameSequence.length === 0) {
        nextSequence();
        return;
    }
    flashButton(color);
    userSequence.push(color);
    checkAnswer(userSequence.length - 1);
}

function checkAnswer(currentStep) {
    if (userSequence[currentStep] === gameSequence[currentStep]) {
        if (userSequence.length === gameSequence.length) {
            setTimeout(nextSequence, 1000);
        }
    } else {
        showGameOver();
    }
}

function showGameOver() {
    if (vibrationEnabled && navigator.vibrate) navigator.vibrate(500);
    if (level > highScore) {
        highScore = level;
        localStorage.setItem('simonHighScore', highScore);
        if (highscoreDisplay) highscoreDisplay.innerText = "Record: " + highScore;
    }
    if (gameOverScreen) gameOverScreen.style.display = "flex";
}

function goToHome() {
    // Ora punta a index.html (che è la pagina delle istruzioni)
    window.location.href = "index.html";
}

// Se siamo nella pagina di gioco, iniziamo il gioco al primo click
function startGame() {
    gameSequence = [];
    level = 0;
    nextSequence();
}

// Reindirizza l'utente alla pagina iniziale (index.html)
function goToHome() {
    window.location.href = "index.html";
}