document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("studentForm").addEventListener("submit", handleSubmit);
});

function showError(id, msg) {
  document.getElementById(id).innerText = msg;
}
function clearError(id) {
  document.getElementById(id).innerText = "";
}

function validateName() {
  const name = document.getElementById("name").value.trim();
  if (!name.match(/^[A-Za-z ]+$/)) {
    showError("nameError", "Name should contain only letters and spaces.");
    return false;
  }
  clearError("nameError");
  return true;
}

function validateDOB() {
  const dob = document.getElementById("dob").value.trim();
  const dobParts = dob.split("/");
  if (dobParts.length !== 3) {
    showError("dobError", "Use format dd/mm/yyyy.");
    return false;
  }

  const [day, month, year] = dobParts.map(Number);
  const birthDate = new Date(year, month - 1, day);
  if (isNaN(birthDate)) {
    showError("dobError", "Invalid date entered.");
    return false;
  }

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  if (
    today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  document.getElementById("age").value = age;
  clearError("dobError");
  return true;
}

function validateMobile() {
  const mobile = document.getElementById("mobile").value.trim();
  if (!mobile.match(/^[6-9][0-9]{9}$/)) {
    showError("mobileError", "Enter a valid 10-digit mobile starting with 6-9.");
    document.getElementById("mobile").value = "";
    return false;
  }
  clearError("mobileError");
  return true;
}

function validateEmail() {
  const email = document.getElementById("email").value.trim();
  if (!email.includes("@") || email.startsWith("@") || (!email.endsWith(".com") && !email.endsWith(".in"))) {
    showError("emailError", "Invalid email address format.");
    document.getElementById("email").value = "";
    return false;
  }
  clearError("emailError");
  return true;
}

function handleSubmit(e) {
  e.preventDefault();

  if (!validateName() || !validateDOB() || !validateMobile() || !validateEmail()) {
    alert("Please fix the errors before submitting.");
    return;
  }

  const student = {
    name: document.getElementById("name").value.trim(),
    dob: document.getElementById("dob").value.trim(),
    age: document.getElementById("age").value.trim(),
    mobile: document.getElementById("mobile").value.trim(),
    email: document.getElementById("email").value.trim()
  };

  document.cookie = `${student.mobile}=${encodeURIComponent(
    `${student.name}|${student.dob}|${student.age}|${student.email}`
  )}; path=/; max-age=31536000`;

  alert("Form submitted successfully!");

  document.getElementById("formSection").style.display = "none";
  document.getElementById("retrieveSection").style.display = "block";
  document.getElementById("studentForm").reset();
}

function retrieveCookie() {
  const mobile = document.getElementById("retrieveMobile").value.trim();
  const cookies = document.cookie.split("; ");

  for (let i = 0; i < cookies.length; i++) {
    const [key, value] = cookies[i].split("=");
    if (key === mobile) {
      const [name, dob, age, email] = decodeURIComponent(value).split("|");
      alert(`Name: ${name}\nDOB: ${dob}\nAge: ${age}\nMobile: ${mobile}\nEmail: ${email}`);
      return;
    }
  }
  alert("No record found for the given mobile number.");
}
