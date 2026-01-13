const chessboard = (function (){
    // The "X"s are just for showing purposes
    const board = [
        ["X", " ", " ",],
        [" ", "X", " ",],
        [" ", " ", "X",],
    ];

    const showBoard = () => {
        console.log("Tic Tac Toe");
        console.log("------------");
        
        for (let i=0; i<3; i++) {
            let row = "|";
            for (let j=0; j<3; j++) {
                row += `${board[i][j]} |`;
            }

            console.log(row);
        }
        console.log("------------");
    }

    return { showBoard };
}())
        
chessboard.showBoard();