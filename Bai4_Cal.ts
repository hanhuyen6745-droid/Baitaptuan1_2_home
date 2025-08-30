function calculateTip(bill: number): number {
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.20;
}

const bills: number[] = [275, 40, 430];

bills.forEach(bill => {
    const tip: number = calculateTip(bill);
    const total: number = bill + tip;
    console.log(`The bill was ${bill}, the tip was ${tip.toFixed(2)}, and the total value ${total.toFixed(2)}`);
});