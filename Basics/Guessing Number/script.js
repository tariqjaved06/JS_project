'use strict';



let secretNumber = Math.trunc(Math.random() * 25) + 1;
let score = 20;
let highestScore = 0;


document.querySelector('.check').addEventListener('click', function () {

    const guess = Number(document.querySelector('.guess').value)
    // Input Empty
    if (!guess) {
        document.querySelector('.message').textContent = '🚫 No number!'
    }
    // Right Input
    else if (guess === secretNumber) {
        document.querySelector('.message').textContent = '🥳 Right number!'
        document.querySelector('.number').style.width = '300px'
        document.querySelector('.number').textContent = secretNumber
        if(score > highestScore){
            document.querySelector('.highscore').textContent = score;
        }
    }
    else if(guess !== secretNumber){
        if (score > 1) {
            document.querySelector('.message').textContent = guess < secretNumber ? '📉 Too low!' : '📈 Too High!';
            score--;
            document.querySelector('.score').textContent = score
        } else {
            document.querySelector('.message').textContent = '🤯 You lost the Game'
            document.querySelector('.score').textContent = 0
        }
    }
    document.querySelector('.again').addEventListener('click', function () {
        secretNumber = Math.trunc(Math.random() * 50) + 1;
        let score = 20;
        document.querySelector('.score').textContent = score
        document.querySelector('.message').textContent = '🤔 Start guessing...'
        document.querySelector('.guess').value = ''
        document.querySelector('.number').style.width = '150px'
        document.querySelector('.number').textContent = '?'

    })
})