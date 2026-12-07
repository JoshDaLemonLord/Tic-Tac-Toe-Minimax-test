const cells = document.querySelectorAll('.cell');
const statusMessage = document.getElementById('status-message');
const resetButton = document.getElementById('reset-btn');
const resetScoresButton = document.getElementById('reset-scores-btn');
const playerScoreEl = document.getElementById('player-score');
const drawScoreEl = document.getElementById('draw-score');
const botScoreEl = document.getElementById('bot-score');

let boardState = ["", "", "", "", "", "", "", "", ""];
let startingPlayer = "X";
let currentPlayer = "X";
let isGameActive = true;
let botTimeout = null;

let playerScore = 0;
let drawScore = 0;
let botScore = 0;

const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function updateScoreboardUI() {
    playerScoreEl.textContent = playerScore;
    drawScoreEl.textContent = drawScore;
    botScoreEl.textContent = botScore;
}

function placeMark(index) {
    boardState[index] = currentPlayer;
    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer === "X" ? "player-x" : "player-o");
    cell.disabled = true;

    checkGameResult();
}

function handleHumanMove(index) {
    if (!isGameActive || currentPlayer !== "X" || boardState[index] !== "") {
        return;
    }
    placeMark(index);
}

function findStrategicMove(playerSymbol) {
    for (let i = 0; i < winningCombinations.length; i++) {
        const [a, b, c] = winningCombinations[i];
        const values = [boardState[a], boardState[b], boardState[c]];

        const symbolCount = values.filter(val => val === playerSymbol).length;
        const emptyCount = values.filter(val => val === "").length;

        if (symbolCount === 2 && emptyCount === 1) {
            if (boardState[a] === "") return a;
            if (boardState[b] === "") return b;
            if (boardState[c] === "") return c;
        }
    }
    return null;
}

function triggerBotMove() {
    statusMessage.innerHTML = `Bot (<span class="player-o">O</span>) is thinking...`;

    const delay = Math.floor(Math.random() * 400) + 500;

    botTimeout = setTimeout(() => {
        if (!isGameActive) return;

        const winIndex = findStrategicMove("O");
        if (winIndex !== null) {
            placeMark(winIndex);
            return;
        }

        const blockIndex = findStrategicMove("X");
        if (blockIndex !== null) {
            placeMark(blockIndex);
            return;
        }

        const availableIndices = [];
        for (let i = 0; i < boardState.length; i++) {
            if (boardState[i] === "") {
                availableIndices.push(i);
            }
        }

        if (availableIndices.length > 0) {
            const randomChoice = Math.floor(Math.random() * availableIndices.length);
            const chosenIndex = availableIndices[randomChoice];
            placeMark(chosenIndex);
        }
    }, delay);
}

function checkGameResult() {
    let winningLine = null;

    for (let i = 0; i < winningCombinations.length; i++) {
        const [a, b, c] = winningCombinations[i];
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            winningLine = [a, b, c];
            break;
        }
    }

    if (winningLine) {
        isGameActive = false;
        if (currentPlayer === "X") {
            playerScore++;
            statusMessage.innerHTML = `You (<span class="player-x">X</span>) Win!`;
        } else {
            botScore++;
            statusMessage.innerHTML = `Bot (<span class="player-o">O</span>) Wins!`;
        }

        updateScoreboardUI();
        winningLine.forEach(index => cells[index].classList.add("win"));
        return;
    }

    if (!boardState.includes("")) {
        isGameActive = false;
        drawScore++;
        updateScoreboardUI();
        statusMessage.textContent = "It's a Draw!";
        return;
    }

    switchPlayer();
}

function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    if (currentPlayer === "X") {
        statusMessage.innerHTML = `Your Turn (<span class="player-x">X</span>)`;
    } else {
        triggerBotMove();
    }
}

function startNextRound() {
    clearTimeout(botTimeout);
    boardState = ["", "", "", "", "", "", "", "", ""];
    isGameActive = true;

    startingPlayer = startingPlayer === "X" ? "O" : "X";
    currentPlayer = startingPlayer;

    cells.forEach((cell, index) => {
        cell.disabled = false;
        cell.classList.remove("player-x", "player-o", "win");
        cell.innerHTML = `<span class="key-hint">${index + 1}</span>`;
    });

    if (currentPlayer === "X") {
        statusMessage.innerHTML = `Your Turn (<span class="player-x">X</span>)`;
    } else {
        triggerBotMove();
    }
}

function resetScores() {
    playerScore = 0;
    drawScore = 0;
    botScore = 0;
    updateScoreboardUI();
}

cells.forEach(cell => {
    cell.addEventListener('click', () => {
        const index = Number(cell.getAttribute('data-index'));
        handleHumanMove(index);
    });
});

resetButton.addEventListener('click', startNextRound);
resetScoresButton.addEventListener('click', resetScores);

document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key >= '1' && key <= '9') {
        const boardIndex = Number(key) - 1;
        handleHumanMove(boardIndex);
    }

    if (key.toLowerCase() === 'r') {
        startNextRound();
    }
});