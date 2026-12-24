// Step 1: Select HTML Elements

let userForm = document.getElementById("userForm");

let username = document.getElementById("username");
let email = document.getElementById("email");
let country = document.getElementById("country");

let displayName = document.getElementById("displayName");
let displayEmail = document.getElementById("displayEmail");
let displayCountry = document.getElementById("displayCountry");

// Step 2: Display Saved Information Function

function displayUser(user) {
  displayName.textContent = "Name: " + user.name;

  displayEmail.textContent = "Email: " + user.email;

  displayCountry.textContent = "Country: " + user.country;
}

// Step 3: Form Submit Event

userForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Create Object

  let user = {
    name: username.value,
    email: email.value,
    country: country.value,
  };

  // Convert Object to JSON String

  let userJSON = JSON.stringify(user);

  // Save Data to Local Storage

  localStorage.setItem("userInfo", userJSON);

  // Display Information

  displayUser(user);

  // Clear Form

  userForm.reset();
});

// Step 4: Retrieve Data from Local Storage

let savedUser = localStorage.getItem("userInfo");

if (savedUser !== null) {
  let user = JSON.parse(savedUser);

  displayUser(user);
}
