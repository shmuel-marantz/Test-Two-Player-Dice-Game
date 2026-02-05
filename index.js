const ron = document.querySelector('#ron')
const dani = document.querySelector('#dani')
const result = document.querySelector('#result')
const resultSubstitutes = document.querySelector('#resultSubstitutes')
const turn = document.querySelector('#turn')
const footer = document.querySelector('footer')
const roll = document.querySelector('#roll')
const pass = document.querySelector('#pass')

const ronPlayer = { name: 'Ron', score: 0 }
const daniPlayer = { name: 'Dani', score: 0 }
let currentPlayer = 0


result.style.display = 'none'
pass.style.display = 'none'

const start = Math.floor(Math.random() * 2)
if (start == 0) {
    turn.innerText = "Ron's turn"
    currentPlayer = ronPlayer
}
if (start == 1) {
    turn.innerText = "Dani's turn"
    currentPlayer = daniPlayer
}


function rollDice(player) {
    const dice1 = Math.floor(Math.random() * 6) + 1
    const dice2 = Math.floor(Math.random() * 6) + 1
    resultSubstitutes.style.display = 'none'
    result.style.display = 'flex'
    result.innerText = `Dice 1: ${dice1} ~~~ Dice 2: ${dice2}`
    if (dice1 === dice2) {
        player.score = 0
        roll.style.display = 'none'
        pass.style.display = 'flex'
    } else {
        player.score += dice1 + dice2
        if (player.score >= 50) {
            roll.style.display = 'none'
            pass.style.display = 'none'
            footer.innerText = `${player.name}'s victory`

        }
        pass.style.display = 'flex'

    }
    ron.innerText = `Ron score: ${ronPlayer.score}`
    dani.innerText = `Dani score: ${daniPlayer.score}`
}

roll.addEventListener(('click'), () => {
    rollDice(currentPlayer)

})

pass.addEventListener(('click'), () => {
    if (currentPlayer === ronPlayer) { currentPlayer = daniPlayer }
    else { currentPlayer = ronPlayer }
    turn.innerText = `${currentPlayer.name}'s turn`
    roll.style.display = 'flex'
    pass.style.display = 'none'
    result.style.display = 'none'
    resultSubstitutes.style.display = 'flex'

})