function calcBMI(mass, height) {
    return mass / (height * height);
}
// Data 1
var mark1 = { name: "Mark", mass: 78, height: 1.69 };
var john1 = { name: "John", mass: 92, height: 1.95 };
var markBMI1 = calcBMI(mark1.mass, mark1.height);
var johnBMI1 = calcBMI(john1.mass, john1.height);
var markHigherBMI1 = markBMI1 > johnBMI1;
console.log("Data1:", markBMI1.toFixed(2), johnBMI1.toFixed(2), markHigherBMI1);
// Data 2
var mark2 = { name: "Mark", mass: 95, height: 1.88 };
var john2 = { name: "John", mass: 85, height: 1.76 };
var markBMI2 = calcBMI(mark2.mass, mark2.height);
var johnBMI2 = calcBMI(john2.mass, john2.height);
var markHigherBMI2 = markBMI2 > johnBMI2;
console.log("Data2:", markBMI2.toFixed(2), johnBMI2.toFixed(2), markHigherBMI2);
