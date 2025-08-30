// Định nghĩa kiểu cho các phần tử DOM
let score: number = 20;
let secretNumber: number = Math.floor(Math.random() * 20) + 1; // Thay Math.trunc bằng Math.floor
let message: string = 'Start guessing...';
let guessInput: HTMLInputElement | null = document.querySelector('.guess');
let numberDisplay: HTMLElement | null = document.querySelector('.number');
let scoreDisplay: HTMLElement | null = document.querySelector('.score');
let body: HTMLElement | null = document.querySelector('body');

const againBtn: HTMLButtonElement | null = document.querySelector('.again');

if (againBtn) {
    againBtn.addEventListener('click', () => {
        score = 20;
        secretNumber = Math.floor(Math.random() * 20) + 1; // Sử dụng Math.floor
        message = 'Start guessing...';

        if (guessInput) guessInput.value = '';
        if (numberDisplay) numberDisplay.textContent = '?';
        if (scoreDisplay) scoreDisplay.textContent = score.toString();
        if (body) body.style.backgroundColor = '#222';
        if (numberDisplay) numberDisplay.style.width = '15rem';
    });
}