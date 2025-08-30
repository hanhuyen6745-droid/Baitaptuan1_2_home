function Car(make, speed) {
    this.make = make;
    this.speed = speed;
}
Car.prototype.accelerate = function () {
    this.speed += 10;
    console.log("".concat(this.make, " going at ").concat(this.speed, " km/h"));
};
Car.prototype.brake = function () {
    this.speed -= 5;
    console.log("".concat(this.make, " going at ").concat(this.speed, " km/h"));
};
function EV(make, speed, charge) {
    Car.call(this, make, speed);
    this.charge = charge;
}
EV.prototype = Object.create(Car.prototype);
EV.prototype.chargeBattery = function (chargeTo) {
    this.charge = chargeTo;
};
EV.prototype.accelerate = function () {
    this.speed += 20;
    this.charge--;
    console.log("".concat(this.make, " going at ").concat(this.speed, " km/h, with a charge of ").concat(this.charge, "%"));
};
var ev = new EV("Tesla", 120, 23);
ev.chargeBattery(90);
ev.accelerate();
ev.brake();
