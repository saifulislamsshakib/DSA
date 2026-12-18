// let numbers = [5, 10, 15, 20, 25];

// let result = numbers.find((num) => num > 12);

// console.log(result);

// let students = [
//   { id: 1, name: "Rahim", age: 18 },
//   { id: 2, name: "Karim", age: 22 },
//   { id: 3, name: "Mehedi", age: 25 },
// ];

// let result1 = students.find((student) => student.age >= 20);

// console.log(result1);

// let products = [
//   { id: 1, name: "Laptop", price: 50000 },
//   { id: 2, name: "Mobile", price: 20000 },
//   { id: 3, name: "Mouse", price: 500 },
// ];

// let result2 = products.find((product) => product.price < 100);

// console.log(result2);

let numbers = [10, 20, 30, 40, 50];

let find40 = numbers.find((number) => number > 30);
console.log(find40);

let students = [
  { id: 1, name: "Rahim", age: 17 },
  { id: 2, name: "Karim", age: 21 },
  { id: 3, name: "Mehedi", age: 25 },
  { id: 4, name: "Hasan", age: 19 },
];

let name = students.find((student) => student.name === "Mehedi");
console.log(name);

let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Mouse", price: 500 },
  { id: 4, name: "Keyboard", price: 1500 },
];

let id = products.find((product) => product.id === 3);
console.log(id);
