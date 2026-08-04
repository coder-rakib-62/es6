const user = {
  name: "Rakib",
  age: 18,
  something: [10, 20, 30, 40, 50],
  company: {
    name: "Programing Hero",
  },
};

//access property : Dot notation or bracket notation
console.log(user.age, user.something, user.company);

const key = "company";
console.log(user[key]);
