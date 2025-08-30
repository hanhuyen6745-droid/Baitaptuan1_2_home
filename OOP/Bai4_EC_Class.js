var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _EVCl_charge;
var CarCl = /** @class */ (function () {
    function CarCl(make, speed) {
        this.make = make;
        this.speed = speed;
    }
    CarCl.prototype.accelerate = function () {
        this.speed += 10;
        console.log("".concat(this.make, " going at ").concat(this.speed, " km/h"));
        return this;
    };
    CarCl.prototype.brake = function () {
        this.speed -= 5;
        console.log("".concat(this.make, " going at ").concat(this.speed, " km/h"));
        return this;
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
var EVCl = /** @class */ (function (_super) {
    __extends(EVCl, _super);
    function EVCl(make, speed, charge) {
        var _this = _super.call(this, make, speed) || this;
        _EVCl_charge.set(_this, void 0);
        __classPrivateFieldSet(_this, _EVCl_charge, charge, "f");
        return _this;
    }
    EVCl.prototype.chargeBattery = function (chargeTo) {
        __classPrivateFieldSet(this, _EVCl_charge, chargeTo, "f");
        return this;
    };
    EVCl.prototype.accelerate = function () {
        var _a;
        this.speed += 20;
        __classPrivateFieldSet(this, _EVCl_charge, (_a = __classPrivateFieldGet(this, _EVCl_charge, "f"), _a--, _a), "f");
        console.log("".concat(this.make, " going at ").concat(this.speed, " km/h, with a charge of ").concat(__classPrivateFieldGet(this, _EVCl_charge, "f"), "%"));
        return this;
    };
    return EVCl;
}(CarCl));
_EVCl_charge = new WeakMap();
var rivian = new EVCl("Rivian", 120, 23);
rivian.accelerate().chargeBattery(90).brake().accelerate();
