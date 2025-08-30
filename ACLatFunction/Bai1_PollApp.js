var _a;
var poll = {
    question: "What is your favourite programming language?",
    options: ["0: JavaScript", "1: Python", "2: Rust", "3: C++"],
    answers: new Array(4).fill(0),
    registerNewAnswer: function () {
        var answer = Number(prompt("".concat(this.question, "\n").concat(this.options.join('\n'), "\n(Write option number)")));
        if (typeof answer === 'number' && answer >= 0 && answer < this.options.length) {
            this.answers[answer]++;
        }
        this.displayResults();
        this.displayResults('string');
    },
    displayResults: function (type) {
        if (type === void 0) { type = 'array'; }
        if (type === 'string') {
            console.log("Poll results are ".concat(this.answers.join(', ')));
        }
        else {
            console.log(this.answers);
        }
    }
};
(_a = document.querySelector('.poll')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', poll.registerNewAnswer.bind(poll));
// Bonus
poll.displayResults.call({ answers: [5, 2, 3] }, 'array');
poll.displayResults.call({ answers: [1, 5, 3, 9, 6, 1] }, 'string');
