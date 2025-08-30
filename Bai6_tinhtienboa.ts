function calcTip(bill: number): number {
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.20;
}

const bills: number[] = [125, 555, 44];
const tips: number[] = [];
const totals: number[] = [];

bills.forEach(bill => {
    const tip: number = calcTip(bill);
    tips.push(tip);
    totals.push(bill + tip);
});

console.log("Bills:", bills);
console.log("Tips:", tips);
console.log("Totals:", totals);