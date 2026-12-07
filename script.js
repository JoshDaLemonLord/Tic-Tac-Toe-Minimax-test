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

function getWinner(board) {
    for (let i = 0; i < winningCombinations.length; i++) {
        const [a, b, c] = winningCombinations[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { winner: board[a], line: [a, b, c] };
        }
    }
    if (!board.includes("")) {
        return { winner: "draw", line: null };
    }
    return null;
}

function minimax(board, depth, isMaximizing) {
    const result = getWinner(board);
    if (result) {
        if (result.winner === "O") return 10 - depth;
        if (result.winner === "X") return depth - 10;
        return 0;
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") {
                board[i] = "O";
                const score = minimax(board, depth + 1, false);
                board[i] = "";
                if (score > bestScore) {
                    bestScore = score;
                }
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") {
                board[i] = "X";
                const score = minimax(board, depth + 1, true);
                board[i] = "";
                if (score < bestScore) {
                    bestScore = score;
                }
            }
        }
        return bestScore;
    }
}

function findBestMove() {
    let bestScore = -Infinity;
    let bestMoves = [];

    for (let i = 0; i < boardState.length; i++) {
        if (boardState[i] === "") {
            boardState[i] = "O";
            const score = minimax(boardState, 0, false);
            boardState[i] = "";

            if (score > bestScore) {
                bestScore = score;
                bestMoves = [i];
            } else if (score === bestScore) {
                bestMoves.push(i);
            }
        }
    }

    if (bestMoves.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * bestMoves.length);
    return bestMoves[randomIndex];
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

function triggerBotMove() {
    statusMessage.innerHTML = `Bot (<span class="player-o">O</span>) is thinking...`;

    const delay = Math.floor(Math.random() * 400) + 500;

    botTimeout = setTimeout(() => {
        if (!isGameActive) return;

        const chosenIndex = findBestMove();
        if (chosenIndex !== null) {
            placeMark(chosenIndex);
        }
    }, delay);
}

function checkGameResult() {
    const outcome = getWinner(boardState);

    if (!outcome) {
        switchPlayer();
        return;
    }

    isGameActive = false;

    if (outcome.winner === "X") {
        playerScore++;
        statusMessage.innerHTML = `You (<span class="player-x">X</span>) Win!`;
        outcome.line.forEach(index => cells[index].classList.add("win"));
    } else if (outcome.winner === "O") {
        botScore++;
        statusMessage.innerHTML = `Bot (<span class="player-o">O</span>) Wins!`;
        outcome.line.forEach(index => cells[index].classList.add("win"));
    } else {
        drawScore++;
        statusMessage.textContent = "It's a Draw!";
    }

    updateScoreboardUI();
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
