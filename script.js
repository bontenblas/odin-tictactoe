const GameBoard = (() => {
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
        GameBoard.resetBoard()
        console.log(GameBoard.getBoard())
    }

    const getCurrentPlayer = () => currentPlayer

    const getWinner = () => {
        const board = GameBoard.getBoard()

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
        const board = GameBoard.getBoard()
        return board.every(box => box !== '')
    }

    const changePlayerTurn = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1
    }

    const playRound = (index) => {
        const currBoad = GameBoard.getBoard()

        if (gameOver) {
            return 'Game Over!'
        }

        const validMove = GameBoard.placeMark(index, currentPlayer.mark)

        // console.log(
        //     currBoad[0], currBoad[1], currBoad[2]
        // )
        // console.log(
        //     currBoad[3], currBoad[4], currBoad[5]
        // )
        // console.log(
        //     currBoad[6], currBoad[7], currBoad[8]
        // )


        if (!validMove) {
            return 'Invalid move!'
        }

        if (getWinner()) {
            gameOver = true;
            return `${currentPlayer.name} wins!`
        }

        if(checkTie()) {
            gameOver = true
            return 'Tie game. Nobody wins.'
        }

        changePlayerTurn()
    }

    return { startGame, playRound, getCurrentPlayer }
})()

const DisplayBoard = (()=> {
    const mainContainer = document.getElementById('main-container')
    const boardContainer = document.getElementById('board-container')
    const cells = document.querySelectorAll('.cells')
    const announce = document.createElement('p')
    announce.textContent = 'text'
    mainContainer.appendChild(announce)

    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => {
            const playerMark = GameController.getCurrentPlayer().mark
            cell.innerHTML = playerMark
            announce.textContent = GameController.playRound(index)
            GameBoard.placeMark(index, playerMark)
        })
    })

    GameController.startGame()
})()