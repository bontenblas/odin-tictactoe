function Gameboard() {
    const rows = 3
    const columns = 3
    const board = []

    for (let i = 0; i < rows; i++) {
        board[i] = []
        for (let j = 0; j < columns; j++){
            board[i].push(Box())
        }
    }

    const getBoard = () => board
    
    const makeMove = (row, box, player) => {
        const availableBoxes = board[row]
        .filter((box) => box.getValue() === 0)
        .map((row) => row[box])

        if (!availableBoxes.length) return

        board[row][box].addMove(player)
    }
    
    const printBoard = () => {
        const boardWithTics = board.map((row) => 
        row.map((box) => box.getValue()))
        console.log(boardWithTics)
    }

    return { getBoard, makeMove, printBoard}
}

function Box() {
    let value = 0 

    const addMove = (player) => {
        value = player
    }

    const getValue = () => value

    return {
        addMove,
        getValue
    }
}

function GameController(
    playerOneName = "Player One",
    playerTwoName = "Player Two"
) {
    const board = Gameboard()

    const players = [
        {
            name: playerOneName,
            move: 'X'
        },
        {
            name: playerTwoName,
            move: 'O'
        }
    ]

    let activePlayer = players[0]

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0]
    }
    const getActivePlayer = ()=> activePlayer

    const printNewRound = ()=> {
        board.printBoard()
        console.log(`${getActivePlayer().name}'s turn.`)
    }

    const playRound = (row, box) => {
        console.log(`Play ${getActivePlayer().name}'s move.`)
        board.makeMove(row, box, getActivePlayer().move)

        const getWinner = () => {
            const 
        }
        
        switchPlayerTurn()
        printNewRound()
    }

    printNewRound();

    return {
        playRound,
        getActivePlayer,
    }
}

const game = GameController()