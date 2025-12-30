const apples: number = 5;
let speed: string = 'fast';

let hasName: boolean = true;

let nothingMatch: null = null;

let nothing: undefined = undefined;

// build in objects

let date: Date = new Date();

// array
let colors: string[] = ['red', 'green', 'blue'];
let myNumbers: number[] = [1, 2, 3];

let truths: boolean[] = [true, false, true];

// classes

class Car {}

let car: Car = new Car();

// object literal
let point: { x: number; y: number } = {
  x: 10,
  y: 20,
};

// function anotation
const logNumber: (i: number) => void = (i: number) => {
  console.log(i);
};

// When to use anotations
// 1) Function that return any type
const json = '{"x":10,"y":20}';

const coordinates: { x: number; y: number } = JSON.parse(json);
console.log(coordinates);

//2) When we declear a variable on one line and initialize it later

let words = ['red', 'green', 'blue'];
let chechGreen: boolean;

for (let ele of words) {
  if (ele === 'green') {
    chechGreen = true;
  }
}

//3) variable whose type cannt be inferred correctely
let num = [2, -4, -8];
let numAboveZero: boolean | number = false;

for (let i = 0; i < num.length; i++) {
  if (num[i] > 0) {
    numAboveZero = num[i];
  }
}
