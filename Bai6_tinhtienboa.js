function calcTip(bill) {
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.20;
}
var bills = [125, 555, 44];
var tips = [];
var totals = [];
bills.forEach(function (bill) {
    var tip = calcTip(bill);
    tips.push(tip);
    totals.push(bill + tip);
});
console.log("Bills:", bills);
console.log("Tips:", tips);
console.log("Totals:", totals);
