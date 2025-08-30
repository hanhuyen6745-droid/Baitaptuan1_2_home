function calculateTip(bill) {
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.20;
}
var bills = [275, 40, 430];
bills.forEach(function (bill) {
    var tip = calculateTip(bill);
    var total = bill + tip;
    console.log("The bill was ".concat(bill, ", the tip was ").concat(tip.toFixed(2), ", and the total value ").concat(total.toFixed(2)));
});
