class Vehicle {
  //   color: string;
  //   constructor(color: string) {
  //     this.color = color;
  //   }
  constructor(public color: string) {}
  honk(): void {
    console.log('beep');
  }
}

const vehicle = new Vehicle('orange');

console.log(vehicle.color);

// private method only called in the same class
// protected method only called by child class
class Car extends Vehicle {
  private drive(): void {
    console.log('vroom');
  }
  doDrive(): void {
    this.drive();
  }
}

const car = new Car('red');

car.doDrive();

car.honk();

console.log(car.color);
