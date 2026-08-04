// let name = "Rakib";
// let price = 500;
// let quantity = 5;
// let location = "Uttara , Dhaka";

// let message = `Hello ${name}. Your bill is ${price * quantity}`;

// console.log(message);

function admissionConfirmationMail(name, amount) {
  let message = `Hello ${name}
    your payment is successfull
    your paid amount is ${amount}`;
  return message;
}
console.log(admissionConfirmationMail("Rakib", 3500));
console.log(admissionConfirmationMail("Sakib", 2500));
