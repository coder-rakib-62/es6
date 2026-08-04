// const number = [10, 20, 30, 40, 50];
// const [a, b, c, d, e] = number;
// console.log(c);

// const number = [10, 20, 30, 40, 50];
// const a = number[3];
// console.log(a);

// const totalNumber = [50, 60, 70, 80, 90];
// const seventy = totalNumber[3];
// const ninety = totalNumber[4];
// console.log(seventy);
// console.log(ninety);

// array destructuring---------

const numbers = [10, 20, 30, 40, 50];

const [ten, twenty, , , fifty] = numbers;

console.log(twenty);
console.log(fifty);

// object destructuring--------
const student = {
  name: "Rakib",
  age: 18,
  roll: 910,
};

const { age, name, roll } = student;
console.log(name);
console.log(age);
