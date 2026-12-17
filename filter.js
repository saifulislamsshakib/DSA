let numbers = [10, 15, 20, 25, 30, 35, 40];

let evenNumber = numbers.filter((number) => number % 2 === 0);
console.log(evenNumber);

let oddNumber = numbers.filter((number) => number % 2 !== 0);
console.log(oddNumber);

let students = [
  { name: "Rahim", age: 16 },
  { name: "Karim", age: 22 },
  { name: "Mehedi", age: 25 },
  { name: "Hasan", age: 17 },
  { name: "Sakib", age: 20 },
];

let adult = students.filter((student) => student.age >= 18);
console.log(adult);

// let agee = adult.map((adul) => adul.age);
// console.log(agee);

let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1500 },
  { name: "Monitor", price: 15000 },
];

let affordbale = products.filter((product) => product.price <= 20000);
console.log(affordbale);
