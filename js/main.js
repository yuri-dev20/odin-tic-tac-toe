const ticTacToeBoard = document.querySelector(".grid-container");
const winnerAnnouncement = document.querySelector(".game-winner-result");
const playBtn = document.querySelector("#play");
const startBtn = document.querySelector("#start");
const resetBtn = document.querySelector("#reset");
const playerRegisterDialog = document.querySelector(".player-creation-window");
const boardDivCells = document.querySelectorAll(".grid-cell");

let playerX;
let playerO;
let gameState = {
    turn: "X",
    isRunning: false,
}

function playGame() {
    gameState.isRunning = true;
    gameState.turn = "X";
}

function createPlayer(name, mark) {
    const makeMove = (cell, index) => {
        if (!gameState.isRunning) return;
        if (cell.textContent !== "") return;
        if (gameState.turn !== mark) return;

        cell.textContent = mark;
        
        if (cell.textContent === "X") {
            cell.classList.add("x-marker");

        } else {
            cell.classList.add("o-marker");
        }

        gameBoard.setCell(index, mark);

        if (gameBoard.checkWinCondition(mark)) {
            gameState.isRunning = false;
            winnerAnnouncement.classList.remove("disable");
            winnerAnnouncement.textContent = `${name} - (${mark}) WON!!!!!`;
            return;
        }

        if (gameBoard.checkDraw()) {
            gameState.isRunning = false;
            winnerAnnouncement.classList.remove("disable");
            winnerAnnouncement.textContent = "It's a DRAW!";
            return;
        }

        gameState.turn = mark === "X" ? "O" : "X";
    };

    return { name , mark, makeMove };
}

const gameBoard = (function (){
    // Easy way to [null, null, null, ....]
    const board = Array(9).fill(null);

    const setCell = (index, mark) => {
    
        board[index] = mark;

    }

    const checkWinCondition = (mark) => {
        // To reduce the amount of the if's the following map emulates the board win conditions
        const winPatternsMap = [
            [0,1,2], [3,4,5], [6,7,8], // rows
            [0,3,6], [1,4,7], [2,5,8], // cols
            [0,4,8], [2,4,6] // diagonals
        ];

        // array.some checks if and returns true IF AND ONLY IF the array.every returns true
        // https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/some
        // https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/every
        return winPatternsMap.some(pattern =>
            pattern.every(i => board[i] === mark)
        );

    };

    const checkDraw = () => {
    return board.every(cell => cell !== null) &&
        !checkWinCondition("X") &&
        !checkWinCondition("O");
    };

    const reset = () => board.fill(null);

    return { setCell, checkWinCondition, checkDraw, reset };
}());

boardDivCells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        if (gameState.turn === "X") {
            playerX.makeMove(cell, index);
            
        } else {
            playerO.makeMove(cell, index);
        }
    });
});

playBtn.addEventListener("click", () => {
    playerRegisterDialog.showModal();
    playBtn.disabled = true;
});

startBtn.addEventListener("click", () => {
    playerX = createPlayer(document.querySelector("#player-x-name").value, "X");
    playerO = createPlayer(document.querySelector("#player-o-name").value, "O");
    
    gameBoard.reset();
    boardDivCells.forEach(cell => cell.textContent = "");

    ticTacToeBoard.classList.remove("disable");
    playGame();
});

resetBtn.addEventListener("click", (e) => {
    gameBoard.reset();
    boardDivCells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x-marker", "o-marker");
    });
    ticTacToeBoard.classList.add("disable");
    winnerAnnouncement.textContent = "";
    winnerAnnouncement.classList.add("disable");
    
    playBtn.disabled = false;
});