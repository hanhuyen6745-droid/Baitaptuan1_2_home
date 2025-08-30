const calcAverage = (scores: number[]): number => scores.reduce((sum, score) => sum + score, 0) / scores.length;

function checkWinner(avgDolphins: number, avgKoalas: number): void {
    if (avgDolphins >= 2 * avgKoalas) {
        console.log(`Dolphins win (${avgDolphins.toFixed(1)} vs. ${avgKoalas.toFixed(1)})`);
    } else if (avgKoalas >= 2 * avgDolphins) {
        console.log(`Koalas win (${avgKoalas.toFixed(1)} vs. ${avgDolphins.toFixed(1)})`);
    } else {
        console.log("No team wins!");
    }
}

const dolphinsData1: number[] = [44, 23, 71];
const koalasData1: number[] = [65, 54, 49];
const dolphinsData2: number[] = [85, 54, 41];
const koalasData2: number[] = [23, 34, 27];

const avgDolphins1: number = calcAverage(dolphinsData1);
const avgKoalas1: number = calcAverage(koalasData1);
const avgDolphins2: number = calcAverage(dolphinsData2);
const avgKoalas2: number = calcAverage(koalasData2);

console.log("Data 1:");
checkWinner(avgDolphins1, avgKoalas1);
console.log("\nData 2:");
checkWinner(avgDolphins2, avgKoalas2);