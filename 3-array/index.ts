const carMakers = ['ford', 'toyota', 'chevy'];

const dates = [new Date(), new Date()];

const carsByMake: string[][] = [];

//help with inference when extracting values
const car = carMakers[0];
const myChar = carMakers.pop(); // return last ele
console.log(myChar);

// prevent incompatable values
// carMakers.push(100); error

// help with map
carMakers.map((car: string): string => {
  return car.toUpperCase();
});

// flexiable types
const impDates: (Date | string)[] = [];
impDates.push(new Date());
