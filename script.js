const Gameboard = (() => {
    const board = [
        "", "", "",
        "", "", "",
        "", "", "",
    ]

    const getBoard = ()=> board

    const placeMark = (index, mark) => {
        if (board[index] !== '') return false;
        board[index] = mark
        return true
    } 

    const resetBoard = ()=> {
        for (let i = 0; i < board.length; i++) {
            board[i] = ''
        }
    }

    return { getBoard, placeMark, resetBoard }
})()

console.log('Tic-Tac-Toe')

const GameController = (()=> {
    let player1;
    let player2;
    let currentPlayer; 
    let gameOver; 

    const winningMoves = [
        [0, 1, 2], 
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8], 
        [0, 4, 8],
        [2, 4, 6]
    ]

    const Player = (name, mark) => {
        return { name, mark }
    }

    const startGame = (name1 = 'Player1', name2 = 'Player2') => {
        player1 = Player(name1, 'X')
        player2 = Player(name2, 'O')

        currentPlayer = player1
        gameOver = false;
        Gameboard.resetBoard()
        console.log(Gameboard.getBoard())
    }

    const getCurrentPlayer = () => currentPlayer

    const getWinner = () => {
        const board = Gameboard.getBoard()

        for (let i = 0; i < winningMoves.length; i++) {
            const [a, b, c] = winningMoves[i]

            if (
                board[a] !== "" &&
                board[a] === board[b] &&
                board[a] === board[c]
            ) {
                return true
            }
        }

        return false
    }
    
    const checkTie = ()=> {
        const board = Gameboard.getBoard()
        return board.every(box => box !== '')
    }

    const changePlayerTurn = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1
    }

    const playRound = (index) => {
        const currBoad = Gameboard.getBoard()

        if (gameOver) {
            console.log('Game Over')
        }

        const validMove = Gameboard.placeMark(index, currentPlayer.mark)
        console.log(
            currBoad[0], currBoad[1], currBoad[2]
        )
        console.log(
            currBoad[3], currBoad[4], currBoad[5]
        )
        console.log(
            currBoad[6], currBoad[7], currBoad[8]
        )


        if (!validMove) {
            console.log('Invalid move.')
            return
        }

        if (getWinner()) {
            gameOver = true;
            console.log(`${currentPlayer} wins!`)
            return
        }

        if(checkTie()) {
            gameOver = true
            console.log('Tie game. Nobody wins.')
            return
        }

        changePlayerTurn()
    }

    return { startGame, playRound, getCurrentPlayer }
})()