var againBtn = document.querySelector('.again');
var score = 20;
var secretNumber = Math.trunc(Math.random() * 20) + 1;
var message = 'Start guessing...';
var guessInput = document.querySelector('.guess');
var numberDisplay = document.querySelector('.number');
var scoreDisplay = document.querySelector('.score');
var body = document.querySelector('body');
if (againBtn) {
    againBtn.addEventListener('click', function () {
        score = 20;
        secretNumber = Math.trunc(Math.random() * 20) + 1;
        message = 'Start guessing...';
        if (guessInput)
            guessInput.value = '';
        if (numberDisplay)
            numberDisplay.textContent = '?';
        if (scoreDisplay)
            scoreDisplay.textContent = score.toString();
        if (body)
            body.style.backgroundColor = '#222';
        if (numberDisplay)
            numberDisplay.style.width = '15rem';
    });
}
