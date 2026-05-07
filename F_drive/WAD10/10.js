// Fill DOB dynamically
window.onload = function () {

    let day = document.getElementById("day");
    let month = document.getElementById("month");
    let year = document.getElementById("year");

    // days 1-31
    for (let i = 1; i <= 31; i++) {
        day.innerHTML += `<option>${i}</option>`;
    }

    // months
    let months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    for (let i = 0; i < months.length; i++) {
        month.innerHTML += `<option>${months[i]}</option>`;
    }

    // years
    for (let i = 2000; i <= 2026; i++) {
        year.innerHTML += `<option>${i}</option>`;
    }
};


// validation
function validateForm() {

    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    let emailError = document.getElementById("emailError");
    let phoneError = document.getElementById("phoneError");

    emailError.innerHTML = "";
    phoneError.innerHTML = "";

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonePattern = /^[0-9]{10}$/;

    let valid = true;

    if (!emailPattern.test(email)) {
        emailError.innerHTML = "Invalid Email Format";
        valid = false;
    }

    if (!phonePattern.test(phone)) {
        phoneError.innerHTML = "Phone must be 10 digits";
        valid = false;
    }

    if (valid) {
        alert("Registration Successful");
    }

    return false;
}