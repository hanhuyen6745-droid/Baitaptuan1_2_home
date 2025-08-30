var mark = {
    name: "Mark Miller",
    mass: 78,
    height: 1.69,
    calcBMI: function () {
        this.bmi = this.mass / (this.height * this.height);
        return this.bmi;
    }
};
var john = {
    name: "John Smith",
    mass: 92,
    height: 1.95,
    calcBMI: function () {
        this.bmi = this.mass / (this.height * this.height);
        return this.bmi;
    }
};
var markBMI = mark.calcBMI();
var johnBMI = john.calcBMI();
if (markBMI > johnBMI) {
    console.log("Mark's BMI (".concat(markBMI.toFixed(1), ") is higher than John's (").concat(johnBMI.toFixed(1), ")!"));
}
else {
    console.log("John's BMI (".concat(johnBMI.toFixed(1), ") is higher than Mark's (").concat(markBMI.toFixed(1), ")!"));
}
