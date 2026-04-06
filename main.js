let board = document.getElementById("board")

let rowCount = 8
let colCount = 8
let grid = []
let turn = "black"
let isActive = false
let activeBlock = null
let enemiesToEat = []
let isEat = false
let enemyEaten = 0
let isHavingEatEnemy = false

function drawGrid() {
    for (let i = 0; i < rowCount; i++) {
        let col = []
        let rowEl = document.createElement("div")
        rowEl.className = "row"

        for (let j = 0; j < colCount; j++) {

            let block = document.createElement("div")
            block.className = "block"

            let blockData = {
                r: i,
                c: j,
                element: block
            }

            block.addEventListener("click", (e) => {
                enemyEaten = 0
                if (block.classList.contains(turn)) {
                    document.querySelectorAll(".block").forEach(block => {
                        block.classList.remove("active")
                        block.classList.remove(`placeholder-${turn}`)
                        block.removeAttribute("data-enemy-row")
                        block.removeAttribute("data-enemy-col")
                    })
                }
                if (block.classList.contains(turn)) {
                    block.classList.add(`active`)
                    isActive = true
                    activeBlock = block
                    getPossibleMove(i, j)
                } else if (isActive && block.classList.contains(`placeholder-${turn}`)) {
                    block.classList.add(turn)
                    isActive = false
                    activeBlock.classList.remove(turn)
                    activeBlock.classList.remove("active")
                    if (activeBlock.classList.contains("king")) {
                        activeBlock.classList.remove("king")
                        block.classList.add("king")
                    }

                    let enemyRow = block.dataset.enemyRow
                    let enemyCol = block.dataset.enemyCol
                    if (enemyRow !== undefined && enemyCol !== undefined) {
                        let enemyBlock = grid[enemyRow][enemyCol].element
                        enemyBlock.classList.remove(opponent())
                        enemyBlock.classList.remove("king")
                        enemyEaten++
                        isHavingEatEnemy = false
                    }
                    if (enemyEaten > 0) isEat = true
                    if (enemyEaten <= 0) isEat = false

                    if (turn == "black" && blockData.r == 0) {
                        block.classList.add("king")
                    }
                    if (turn == "white" && blockData.r == rowCount - 1) {
                        block.classList.add("king")
                    }

                    document.querySelectorAll(".block").forEach(block => {
                        block.classList.remove(`placeholder-${turn}`)
                    })
                    if (isEat) {
                        isActive = true
                        activeBlock = block
                        getPossibleMove(i, j)
                        block.classList.add("active")
                    }

                    if (!isEat) {
                        turn = turn == "black" ? "white" : "black"
                    }

                }
            })

            col.push(blockData)
            rowEl.append(block)
        }

        grid.push(col)
        board.append(rowEl)
    }

    grid[0][0].element.classList.add("white")
    grid[1][1].element.classList.add("white")
    grid[0][2].element.classList.add("white")
    grid[1][3].element.classList.add("white")
    grid[0][4].element.classList.add("white")
    grid[1][5].element.classList.add("white")
    grid[0][6].element.classList.add("white")
    grid[1][7].element.classList.add("white")

    grid[6][0].element.classList.add("black")
    grid[7][1].element.classList.add("black")
    grid[6][2].element.classList.add("black")
    grid[7][3].element.classList.add("black")
    grid[6][4].element.classList.add("black")
    grid[7][5].element.classList.add("black")
    grid[6][6].element.classList.add("black")
    grid[7][7].element.classList.add("black")
}

let directions = []

let opponent = () => turn == "black" ? "white" : "black"

function getPossibleMove(row, col) {
    let block = grid[row][col]
    let isJump = false


    if (block.element.classList.contains("black")) {
        directions = [
            { col: 1, row: -1 },
            { col: -1, row: -1 },
        ]
    } else if (block.element.classList.contains("white")) {
        directions = [
            { col: 1, row: 1 },
            { col: -1, row: 1 },
        ]
    }
    if (block.element.classList.contains("king")) {
        directions = [
            { col: 1, row: 1 },
            { col: -1, row: 1 },
            { col: 1, row: -1 },
            { col: -1, row: -1 },
        ]
    }
    for (let dir of directions) {
        let newRow = dir.row + row
        let newCol = dir.col + col
        let enemyRow = null
        let enemyCol = null

        while (newRow >= 0 && newRow < rowCount && newCol >= 0 && newCol < colCount) {
            let block = grid[newRow][newCol]

            newRow += dir.row
            newCol += dir.col

            if (block.element.classList.contains(turn)) {
                break
            } else if (block.element.className == "block") {
                block.element.classList.add(`placeholder-${turn}`)
                if (enemyRow !== null) {
                    block.element.dataset.enemyRow = enemyRow
                    block.element.dataset.enemyCol = enemyCol
                }
                break
            } else if (isJump && block.element.classList.contains(opponent())) {
                break
            } else if (block.element.classList.contains(opponent())) {
                isJump = true
                enemyRow = block.r
                enemyCol = block.c
                isHavingEatEnemy = true
                continue
            } else {
                break
            }

        }
    }
}

const checkLength = setInterval(() => {
    let blacks = document.querySelectorAll(".black")
    let whites = document.querySelectorAll(".white")
    if (blacks.length == 0) {
        alert("game over, white win")
        clearInterval(checkLength)
    }
    if (whites.length == 0) {
        alert("game over, black win")
        clearInterval(checkLength)
    }
}, 15)

drawGrid()