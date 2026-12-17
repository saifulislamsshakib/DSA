let numbers = [5, 10, 15, 20];
numbers.forEach(function (number) {
  console.log(number);
});

let students = ["Rahim", "Karim", "Mehedi", "Hasan"];
students.forEach(function (student, index) {
  console.log(student, index);
});

let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Mouse", price: 500 },
];

products.forEach(function (product) {
  console.log(product.price + 100);
});
