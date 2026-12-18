// let products = [
//   { id: 1, name: "Laptop", price: 50000, stock: 5 },
//   { id: 2, name: "Mobile", price: 20000, stock: 0 },
//   { id: 3, name: "Mouse", price: 500, stock: 10 },
//   { id: 4, name: "Keyboard", price: 1500, stock: 3 },
//   { id: 5, name: "Monitor", price: 15000, stock: 0 },
// ];

// let productName = products.forEach((student) => {
//   console.log(student.name);
// });

// let productMap = products.map((product) => product.name);
// console.log(productMap);

// let productFilter = products.filter((product) => product.stock > 0);
// console.log(productFilter);

// let productFind = products.find((product) => product.id === 3);
// console.log(productFind);

let employees = [
  { id: 1, name: "Rahim", salary: 25000, active: true },
  { id: 2, name: "Karim", salary: 35000, active: false },
  { id: 3, name: "Mehedi", salary: 45000, active: true },
  { id: 4, name: "Hasan", salary: 30000, active: true },
];

// 1. forEach() দিয়ে প্রত্যেক Employee-এর নাম Print করুন।
employees.forEach((employee) => console.log(employee.name));

// 2. map() দিয়ে শুধু Salary নিয়ে নতুন Array তৈরি করুন।
let salary = employees.map((employe) => employe.salary);
console.log(salary);
// 3. filter() দিয়ে Active Employee-দের বের করুন।
let active = employees.filter((emp) => emp.active === true);
console.log(active);
// 4. find() দিয়ে ID 3-এর Employee খুঁজুন।
let id = employees.find((em) => em.id === 3);
console.log(id);
