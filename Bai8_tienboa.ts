function calcTip(bill: number): number {
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.20;
}

function calcAverage(arr: number[]): number {
    return arr.reduce((sum, val) => sum + val, 0) / arr.length;
}

const bills: number[] = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips: number[] = [];
const totals: number[] = [];

for (let i = 0; i < bills.length; i++) {
    const tip: number = calcTip(bills[i]);
    tips.push(tip);
    totals.push(bills[i] + tip);
}

console.log("Bills:", bills);
console.log("Tips:", tips);
console.log("Totals:", totals);
console.log("Average Total:", calcAverage(totals).toFixed(2));