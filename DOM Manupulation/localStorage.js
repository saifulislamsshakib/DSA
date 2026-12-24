localStorage.setItem("username", "Mehedi");
localStorage.setItem("country", "Bangladesh");
console.log("Data Saved Successfully!");

let username = localStorage.getItem("username");
let country = localStorage.getItem("country");
console.log("Username:", username);
console.log("Country:", country);

let productJSON = JSON.stringify(product);
localStorage.setItem("product", productJSON);
let savedProduct = localStorage.getItem("product");
let productObject = JSON.parse(savedProduct);
console.log("Product Name:", productObject.name);
console.log("Product Price:", productObject.price);

//browser er consol e run korte hobe, or html file e js connect kore run korte hobe
