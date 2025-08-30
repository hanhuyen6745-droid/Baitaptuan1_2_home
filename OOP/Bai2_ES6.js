var CarCl = /** @class */ (function () {
    function CarCl(make, speed) {
        this.make = make;
        this.speed = speed;
    }
    CarCl.prototype.accelerate = function () {
        this.speed += 10;
        console.log("".concat(this.make, " going at ").concat(this.speed, " km/h"));
    };
    CarCl.prototype.brake = function () {
        this.speed -= 5;
        console.log("".concat(this.make, " going at ").concat(this.speed, " km/h"));
    };
    Object.defineProperty(CarCl.prototype, "speedUS", {
        get: function () {
            return this.speed / 1.6;
        },
        set: function (speed) {
            this.speed = speed * 1.6;
        },
        enumerable: false,
        configurable: true
    });
    return CarCl;
}());
var car = new CarCl("Ford", 120);
car.accelerate();
car.brake();
console.log(car.speedUS);
car.speedUS = 50;
console.log(car.speed);
