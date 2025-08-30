class CarCl {
  constructor(public make: string, public speed: number) {}

  accelerate(): void {
    this.speed += 10;
    console.log(`${this.make} going at ${this.speed} km/h`);
  }

  brake(): void {
    this.speed -= 5;
    console.log(`${this.make} going at ${this.speed} km/h`);
  }

  get speedUS(): number {
    return this.speed / 1.6;
  }

  set speedUS(speed: number) {
    this.speed = speed * 1.6;
  }
}

const car = new CarCl("Ford", 120);
car.accelerate();
car.brake();
console.log(car.speedUS);
car.speedUS = 50;
console.log(car.speed);
