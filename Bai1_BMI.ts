type Person = { name: string; mass: number; height: number };

function calcBMI(mass: number, height: number): number {
  return mass / (height * height);
}

// Data 1
const mark1: Person = { name: "Mark", mass: 78, height: 1.69 };
const john1: Person = { name: "John", mass: 92, height: 1.95 };
const markBMI1 = calcBMI(mark1.mass, mark1.height);
const johnBMI1 = calcBMI(john1.mass, john1.height);
const markHigherBMI1 = markBMI1 > johnBMI1;
console.log("Data1:", markBMI1.toFixed(2), johnBMI1.toFixed(2), markHigherBMI1);

// Data 2
const mark2: Person = { name: "Mark", mass: 95, height: 1.88 };
const john2: Person = { name: "John", mass: 85, height: 1.76 };
const markBMI2 = calcBMI(mark2.mass, mark2.height);
const johnBMI2 = calcBMI(john2.mass, john2.height);
const markHigherBMI2 = markBMI2 > johnBMI2;
console.log("Data2:", markBMI2.toFixed(2), johnBMI2.toFixed(2), markHigherBMI2);
