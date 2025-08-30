function calculateAverage(scores) {
    return scores.reduce(function (sum, score) { return sum + score; }, 0) / scores.length;
}
function determineWinner(team1, team2, minScore) {
    if (minScore === void 0) { minScore = 100; }
    var avg1 = calculateAverage(team1.scores);
    var avg2 = calculateAverage(team2.scores);
    if (avg1 >= minScore && avg1 > avg2) {
        console.log("".concat(team1.name, " wins (").concat(avg1.toFixed(1), " vs. ").concat(avg2.toFixed(1), ")"));
    }
    else if (avg2 >= minScore && avg2 > avg1) {
        console.log("".concat(team2.name, " wins (").concat(avg2.toFixed(1), " vs. ").concat(avg1.toFixed(1), ")"));
    }
    else if (avg1 >= minScore && avg2 >= minScore && Math.abs(avg1 - avg2) < 0.1) {
        console.log("It's a draw!");
    }
    else {
        console.log("No team wins the trophy!");
    }
}
// Test data
var dolphins1 = { name: "Dolphins", scores: [96, 108, 89] };
var koalas1 = { name: "Koalas", scores: [88, 91, 110] };
var dolphinsBonus1 = { name: "Dolphins", scores: [97, 112, 101] };
var koalasBonus1 = { name: "Koalas", scores: [109, 95, 123] };
var dolphinsBonus2 = { name: "Dolphins", scores: [97, 112, 101] };
var koalasBonus2 = { name: "Koalas", scores: [109, 95, 106] };
console.log("Data 1:");
determineWinner(dolphins1, koalas1);
console.log("\nBonus 1 Data:");
determineWinner(dolphinsBonus1, koalasBonus1);
console.log("\nBonus 2 Data:");
determineWinner(dolphinsBonus2, koalasBonus2);
