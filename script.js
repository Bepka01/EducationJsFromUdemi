const registeredUsers = [
  ["admin", "KoI18"],
  ["manager", "SuperMe108"],
  ["editor", "12345"],
];
const form = document.querySelector("form");
const inputs = document.querySelectorAll("input");

function submitForm(event) {}
form.addEventListener("submit", submitForm);

function submitForm(event) {
  event.preventDefault();
  if (ValidForm()) {
    const loginInput = inputs[0].value.trim();
    const passwordInput = inputs[1].value.trim();
    console.log("Login:", loginInput, "Password:", passwordInput);
    if (loginUser(loginInput, passwordInput)) {
      alert("Access granted");
      form.reset();
    } else {
      alert("Incorrect login or password");
    }
  }
}

function ValidForm() {
  let isValid = true;
  inputs.forEach((input) => {
    if (input.value.trim() === "") {
      input.style.borderColor = "red";
      isValid = false;
    } else {
      input.style.borderColor = "black";
    }
  });
  if (!isValid) {
    alert("All fields are required");
  }
  return isValid;
}

function loginUser(inputLogin, inputPassword) {
  const user = registeredUsers.find(([login, password]) => {
    return login === inputLogin && password === inputPassword;
  });
  return user !== undefined;
}
