function calculateBMI(mass, height) {
    return mass / (height * height);
}
var mark = { name: "Mark", mass: 78, height: 1.69 };
var john = { name: "John", mass: 92, height: 1.95 };
var markBMI = calculateBMI(mark.mass, mark.height);
var johnBMI = calculateBMI(john.mass, john.height);
if (markBMI > johnBMI) {
    console.log("Mark's BMI (".concat(markBMI.toFixed(1), ") is higher than John's (").concat(johnBMI.toFixed(1), ")!"));
}
else {
    console.log("John's BMI (".concat(johnBMI.toFixed(1), ") is higher than Mark's (").concat(markBMI.toFixed(1), ")!"));
}
// Data 2
var mark2 = { name: "Mark", mass: 95, height: 1.88 };
var john2 = { name: "John", mass: 85, height: 1.76 };
var markBMI2 = calculateBMI(mark2.mass, mark2.height);
var johnBMI2 = calculateBMI(john2.mass, john2.height);
if (markBMI2 > johnBMI2) {
    console.log("Mark's BMI (".concat(markBMI2.toFixed(1), ") is higher than John's (").concat(johnBMI2.toFixed(1), ")!"));
}
else {
    console.log("John's BMI (".concat(johnBMI2.toFixed(1), ") is higher than Mark's (").concat(markBMI2.toFixed(1), ")!"));
}
