interface Team {
    name: string;
    scores: number[];
}

function calculateAverage(scores: number[]): number {
    return scores.reduce((sum, score) => sum + score, 0) / scores.length;
}

function determineWinner(team1: Team, team2: Team, minScore: number = 100): void {
    const avg1: number = calculateAverage(team1.scores);
    const avg2: number = calculateAverage(team2.scores);

    if (avg1 >= minScore && avg1 > avg2) {
        console.log(`${team1.name} wins (${avg1.toFixed(1)} vs. ${avg2.toFixed(1)})`);
    } else if (avg2 >= minScore && avg2 > avg1) {
        console.log(`${team2.name} wins (${avg2.toFixed(1)} vs. ${avg1.toFixed(1)})`);
    } else if (avg1 >= minScore && avg2 >= minScore && Math.abs(avg1 - avg2) < 0.1) {
        console.log("It's a draw!");
    } else {
        console.log("No team wins the trophy!");
    }
}

// Test data
const dolphins1: Team = { name: "Dolphins", scores: [96, 108, 89] };
const koalas1: Team = { name: "Koalas", scores: [88, 91, 110] };
const dolphinsBonus1: Team = { name: "Dolphins", scores: [97, 112, 101] };
const koalasBonus1: Team = { name: "Koalas", scores: [109, 95, 123] };
const dolphinsBonus2: Team = { name: "Dolphins", scores: [97, 112, 101] };
const koalasBonus2: Team = { name: "Koalas", scores: [109, 95, 106] };

console.log("Data 1:");
determineWinner(dolphins1, koalas1);
console.log("\nBonus 1 Data:");
determineWinner(dolphinsBonus1, koalasBonus1);
console.log("\nBonus 2 Data:");
determineWinner(dolphinsBonus2, koalasBonus2);