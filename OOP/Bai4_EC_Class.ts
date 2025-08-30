class CarCl {
  constructor(public make: string, protected speed: number) {}

  accelerate(): this {
    this.speed += 10;
    console.log(`${this.make} going at ${this.speed} km/h`);
    return this;
  }

  brake(): this {
    this.speed -= 5;
    console.log(`${this.make} going at ${this.speed} km/h`);
    return this;
  }

  get speedUS(): number {
    return this.speed / 1.6;
  }

  set speedUS(speed: number) {
    this.speed = speed * 1.6;
  }
}

class EVCl extends CarCl {
  #charge: number;

  constructor(make: string, speed: number, charge: number) {
    super(make, speed);
    this.#charge = charge;
  }

  chargeBattery(chargeTo: number): this {
    this.#charge = chargeTo;
    return this;
  }

  accelerate(): this {
    this.speed += 20;
    this.#charge--;
    console.log(
      `${this.make} going at ${this.speed} km/h, with a charge of ${
        this.#charge
      }%`
    );
    return this;
  }
}

const rivian = new EVCl("Rivian", 120, 23);
rivian.accelerate().chargeBattery(90).brake().accelerate();
