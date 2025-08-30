interface Person {
    name: string;
    mass: number;
    height: number;
}

function calculateBMI(mass: number, height: number): number {
    return mass / (height * height);
}

const mark: Person = { name: "Mark", mass: 78, height: 1.69 };
const john: Person = { name: "John", mass: 92, height: 1.95 };

const markBMI: number = calculateBMI(mark.mass, mark.height);
const johnBMI: number = calculateBMI(john.mass, john.height);

if (markBMI > johnBMI) {
    console.log(`Mark's BMI (${markBMI.toFixed(1)}) is higher than John's (${johnBMI.toFixed(1)})!`);
} else {
    console.log(`John's BMI (${johnBMI.toFixed(1)}) is higher than Mark's (${markBMI.toFixed(1)})!`);
}

// Data 2
const mark2: Person = { name: "Mark", mass: 95, height: 1.88 };
const john2: Person = { name: "John", mass: 85, height: 1.76 };

const markBMI2: number = calculateBMI(mark2.mass, mark2.height);
const johnBMI2: number = calculateBMI(john2.mass, john2.height);

if (markBMI2 > johnBMI2) {
    console.log(`Mark's BMI (${markBMI2.toFixed(1)}) is higher than John's (${johnBMI2.toFixed(1)})!`);
} else {
    console.log(`John's BMI (${johnBMI2.toFixed(1)}) is higher than Mark's (${markBMI2.toFixed(1)})!`);
}