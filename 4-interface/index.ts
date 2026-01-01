interface Vehicle {
  name: string;
  year: Date;
  broken: boolean;
  summery(): string;
}

const oldCivic = {
  name: 'civic',
  year: new Date(),
  broken: true,
  summery(): string {
    return `Name: ${this.name}`;
  },
};

const printVehicle = (vehicle: Vehicle): void => {
  console.log(`Name:${vehicle.name}`);
  console.log(`Year:${vehicle.year}`);
  console.log(`Broken:${vehicle.broken}`);
  console.log(vehicle.summery());
};

printVehicle(oldCivic);
