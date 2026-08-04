function greet(name = "guest") {
  return "Hello, " + name;
}
// console.log(greet("Rakib"));
// console.log(greet());

function makeCoffe(sugar = 1) {
  return "Coffee is prepared " + "with " + sugar + " spoon sugar";
}
console.log(makeCoffe(2));
console.log(makeCoffe(2));
console.log(makeCoffe());
