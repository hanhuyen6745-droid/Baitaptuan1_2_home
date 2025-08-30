interface Person {
    name: string;
    mass: number;
    height: number;
    bmi?: number;
    calcBMI(): number;
}

const mark: Person = {
    name: "Mark Miller",
    mass: 78,
    height: 1.69,
    calcBMI() {
        this.bmi = this.mass / (this.height * this.height);
        return this.bmi;
    }
};

const john: Person = {
    name: "John Smith",
    mass: 92,
    height: 1.95,
    calcBMI() {
        this.bmi = this.mass / (this.height * this.height);
        return this.bmi;
    }
};

const markBMI: number = mark.calcBMI();
const johnBMI: number = john.calcBMI();

if (markBMI > johnBMI) {
    console.log(`Mark's BMI (${markBMI.toFixed(1)}) is higher than John's (${johnBMI.toFixed(1)})!`);
} else {
    console.log(`John's BMI (${johnBMI.toFixed(1)}) is higher than Mark's (${markBMI.toFixed(1)})!`);
}