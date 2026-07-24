// ++-------------------------------------------------------------------------------++
// TODO:
// - improve design
// ++-------------------------------------------------------------------------------++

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

    const startGame = (name1, name2) => {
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
    const showNamesDialog = document.getElementById('show-names-dialog')
    const namesForm = document.getElementById('names-form')
    const setNames = document.getElementById('set-names')
    const player1Input = document.getElementById('player1-input')
    const player2Input = document.getElementById('player2-input')
    const mainContainer = document.getElementById('main-container')
    const boardContainer = document.getElementById('board-container')
    const cells = document.querySelectorAll('.cells')
    const announceContainer = document.createElement('div')
    const announce = document.createElement('p')
    const resetBtn = document.getElementById('reset-btn')
    const startBtn = document.getElementById('start-btn')
    mainContainer.appendChild(announceContainer)
    announceContainer.id = 'announce-container'
    announce.id = 'announce'
    // announce.textContent = 'test'
    announceContainer.appendChild(announce)

    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => {
            if (
                GameController.playRound() === 'Game Over!' || 
                GameController.getCurrentPlayer === undefined
            ) {
                return
            } else { 
                const playerMark = GameController.getCurrentPlayer().mark
                announce.textContent = GameController.playRound(index)
                if (announce.textContent === 'Invalid move!') {
                    return
                } else {
                    cell.innerHTML = playerMark
                    GameBoard.placeMark(index, playerMark)
                }
            }
        })
    })

    startBtn.addEventListener('click', ()=> {
        showNamesDialog.showModal()
        startBtn.disabled = true
        cells.forEach(cell => {
            cell.innerHTML = ''
        })
    })

    resetBtn.addEventListener('click', ()=> {
        GameBoard.resetBoard()
        GameController.startGame()
        cells.forEach(cell => {
            cell.innerHTML = ''
            announce.textContent = ''
        })
    })

    showNamesDialog.addEventListener('submit', (e)=> {
        e.preventDefault()
        const getPlayer1 = player1Input.value.trim()
        const getPlayer2 = player2Input.value.trim()

        if (getPlayer1 === '' || getPlayer2 === '') {
            return
        } else {
            GameController.startGame(getPlayer1, getPlayer2)
            showNamesDialog.close()
            announce.textContent = "Game Started!"
        }
        
    })
})()