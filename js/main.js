const chessboard = (function (){
    // The "X"s are just for showing purposes
    const board = [
        ["*", "*", "*",],
        ["*", "*", "*",],
        ["*", "*", "*",],
    ];

    const showBoard = () => {
        console.log("Tic Tac Toe");
        console.log("------------");
        
        for (let i=0; i<3; i++) {
            let row = "|";
            for (let j=0; j<3; j++) {
                row += ` ${board[i][j]} |`;
            }
            console.log(row);

        }
        console.log("------------");
    }

    const playerX = (row, col) => {
        if (board[row][col] === "*") {
            board[row][col] = "X";

            showBoard();
        } else {
            console.log("Already filled!");
        }
    }

    const playerO = (row, col) => {
        if (board[row][col] === "*") {
            board[row][col] = "O";

            showBoard();
        } else {
            console.log("Already filled!");
        }
    }

    return { showBoard, playerX, playerO };
}());

chessboard.showBoard();