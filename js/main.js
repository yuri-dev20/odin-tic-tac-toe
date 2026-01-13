const chessboard = (function (){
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
        checkWinCondition();
    }

    const playerO = (row, col) => {
        if (board[row][col] === "*") {
            board[row][col] = "O";

            showBoard();
        } else {
            console.log("Already filled!");
        }
        checkWinCondition();
    }

    const checkWinCondition = () => {
        for (let i = 0; i < 3; i++) {
            // Couldn't find a way without many 'ifs' but at least is self explanatory

            // Rows from 1 to 3
            if (board[i][0] === "X" && board[i][1] === "X" && board[i][2] === "X") {
                console.log("X WINS!!!!");
                return;
            }
            if (board[i][0] === "O" && board[i][1] === "O" && board[i][2] === "O") {
                console.log("O WINS!!!!");
                return;
            }

            // Columns
            if (board[0][i] === "X" && board[1][i] === "X" && board[2][i] === "X") {
                console.log("X WINS!!!!");
                return;
            }
            
            if (board[0][i] === "O" && board[1][i] === "O" && board[2][i] === "O") {
                console.log("O WINS!!!!");
                return;
            }
        }

        // Diagonals
        if (board[0][0] === "X" && board[1][1] === "X" && board[2][2] === "X") {
            console.log("X WINS!!!!");
            return;
        }

        if (board[0][0] === "O" && board[1][1] === "O" && board[2][2] === "O") {
            console.log("O WINS!!!!");
            return;
        }

        if (board[0][2] === "X" && board[1][1] === "X" && board[2][0] === "X") {
            console.log("X WINS!!!!");
            return;
        }

        if (board[0][2] === "O" && board[1][1] === "O" && board[2][0] === "O") {
            console.log("O WINS!!!!");
            return;
        }
    };

    return { showBoard, playerX, playerO };
}());

chessboard.playerX(0, 1);
chessboard.playerX(1, 1);
chessboard.playerX(2, 1); 