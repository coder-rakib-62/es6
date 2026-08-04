// Arrow Funciton----------
let sayGreet2 = (name) => {
  return `Hello ${name}, Good Morning.`;
};
// console.log(sayGreet2("Rakib"));

const sayGreet = (name) => `Hello ${name}, Good Morning.`; //implicit return
// console.log(sayGreet("Rakib"));

// console.log(this);

const student = {
  name: "Rakib",
  age: 18,
  showName: function () {
    return `Name: ${this.name}. Age: ${this.age}`;
  },
};
console.log(student.showName());
