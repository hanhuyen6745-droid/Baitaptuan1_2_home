var calcAverage = function (scores) { return scores.reduce(function (sum, score) { return sum + score; }, 0) / scores.length; };
function checkWinner(avgDolphins, avgKoalas) {
    if (avgDolphins >= 2 * avgKoalas) {
        console.log("Dolphins win (".concat(avgDolphins.toFixed(1), " vs. ").concat(avgKoalas.toFixed(1), ")"));
    }
    else if (avgKoalas >= 2 * avgDolphins) {
        console.log("Koalas win (".concat(avgKoalas.toFixed(1), " vs. ").concat(avgDolphins.toFixed(1), ")"));
    }
    else {
        console.log("No team wins!");
    }
}
var dolphinsData1 = [44, 23, 71];
var koalasData1 = [65, 54, 49];
var dolphinsData2 = [85, 54, 41];
var koalasData2 = [23, 34, 27];
var avgDolphins1 = calcAverage(dolphinsData1);
var avgKoalas1 = calcAverage(koalasData1);
var avgDolphins2 = calcAverage(dolphinsData2);
var avgKoalas2 = calcAverage(koalasData2);
console.log("Data 1:");
checkWinner(avgDolphins1, avgKoalas1);
console.log("\nData 2:");
checkWinner(avgDolphins2, avgKoalas2);
