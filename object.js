// Rahim, 25
// 60000, HP

// kahim, 24

let student = {
  name: "Mehedi",
  age: 29,
  department: "IT",
  country: "Austrailia",
  isStudent: true,
};
console.log(student.name);
console.log(student.age);
student.email = "mehadi@gmail.com";
student.age = 30;
delete student.country;
console.log(student);

let employee = {
  name: "Saiful",
  age: 26,
  position: "Developer",
  address: {
    city: "Dhaka",
    country: "Bangladesh",
    postalCode: 1240,
  },
};
console.log(employee.name);
console.log(employee.address.city);
console.log(employee.address.country);

let products = [
  { name: "Laptop", price: 75000 },
  { name: "Mobile", price: 25000 },
  { name: "Keyboard", price: 1500 },
  { name: "Mouse", price: 800 },
];

console.log(products[0].name);
console.log(products[1].price);

for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
}
for (let i = 0; i < products.length; i++) {
  console.log(products[i].price);
}
