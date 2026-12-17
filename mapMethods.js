let numbers = [5, 10, 15, 20];

let double = numbers.map((number) => number * 2);
console.log(double);

let students = [
  { name: "Rahim", age: 20 },
  { name: "Karim", age: 22 },
  { name: "Mehedi", age: 25 },
  { name: "Hasan", age: 28 },
];

let studentNames = students.map((student) => student.name);
console.log(studentNames);

let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Mouse", price: 500 },
];

let dam = products.map((product) => product.price - 100);
console.log(dam);
