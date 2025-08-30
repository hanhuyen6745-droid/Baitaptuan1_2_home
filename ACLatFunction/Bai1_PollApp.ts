// Định nghĩa giao diện cho đối tượng poll
interface Poll {
    question: string;
    options: string[];
    answers: number[];
    registerNewAnswer(): void;
    displayResults(type?: string): void;
}

// Định nghĩa đối tượng poll
const poll: Poll = {
    question: "What is your favourite programming language?",
    options: ["0: JavaScript", "1: Python", "2: Rust", "3: C++"],
    answers: new Array(4).fill(0),
    registerNewAnswer() {
        const answer: number = Number(prompt(`${this.question}\n${this.options.join('\n')}\n(Write option number)`));
        if (typeof answer === 'number' && answer >= 0 && answer < this.options.length) {
            this.answers[answer]++;
        }
        this.displayResults();
        this.displayResults('string');
    },
    displayResults(type: string = 'array') {
        if (type === 'string') {
            console.log(`Poll results are ${this.answers.join(', ')}`);
        } else {
            console.log(this.answers);
        }
    }
};

// Gắn sự kiện click (chỉ chạy trong trình duyệt)
document.querySelector('.poll')?.addEventListener('click', poll.registerNewAnswer.bind(poll));

// Bonus: Hiển thị kết quả với dữ liệu test
poll.displayResults.call({ answers: [5, 2, 3] }, 'array');
poll.displayResults.call({ answers: [1, 5, 3, 9, 6, 1] }, 'string');