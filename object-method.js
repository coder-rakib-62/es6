const user = {
  name: "john Doe",
  age: 40,
  id: 4500,
};

const keys = Object.keys(user);
const values = Object.values(user);
// console.log(keys.length, values);

delete user.id;
delete user.name;
// console.log(user);

// const bankAccount = {
//   accountNumber: "your1234",
//   balance: 60000,
// };
// Object.seal(bankAccount);
// delete bankAccount.balance;
// bankAccount.balance = 10000;

// console.log(bankAccount);

const birthCertificate = {
  name: "Rakib",
  birthDate: "26 - 01 - 2008",
  cerNumber: 36413206546,
};
Object.freeze(birthCertificate);
delete birthCertificate.name;
console.log(birthCertificate);
