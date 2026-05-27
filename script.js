const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", cellClick);
});

function cellClick() {

    const index = this.getAttribute("data-index");

    if(board[index] !== "" || !gameActive){
        return;
    }

    board[index] = currentPlayer;

    this.textContent = currentPlayer;

    if(checkWinner()){
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = "Turno de " + currentPlayer;
}

function checkWinner(){

    for(let pattern of winPatterns){

        let a = board[pattern[0]];
        let b = board[pattern[1]];
        let c = board[pattern[2]];

        if(a === "" || b === "" || c === ""){
            continue;
        }

        if(a === b && b === c){

            statusText.textContent = "🎉 Ganó " + a;

            gameActive = false;

            return true;
        }
    }

    if(!board.includes("")){
        statusText.textContent = "😅 Empate";
        gameActive = false;
        return true;
    }

    return false;
}

function restartGame(){

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent = "Turno de X";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}