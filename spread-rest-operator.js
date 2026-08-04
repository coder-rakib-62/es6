// spread operator
let number = [10, 20, 30, 40, 50];
// console.log(...number);

// let students = {
//   Name: "Rakib",
//   age: "18",
// };
// console.log(...students);

let maxNumber = Math.max(...number);
// console.log(maxNumber);

let students = {
  Name: "Rakib",
  Age: 18,
};

let students2 = { ...students, gpa: "5.00" };
students.something = "test";
// console.log(students2);

// rest operator

function sum(a, b, c, ...restNumbers) {
  console.log(restNumbers, "restNumbers");
  let sum = 0;
  for (let number of restNumbers) {
    sum += number;
  }
  return a + b + c + sum;
}
console.log(sum(10, 20, 30, 40, 50, 60, 70, 80, 90, 100));
