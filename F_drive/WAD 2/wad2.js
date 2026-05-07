function validateForm() {

    // get values
    var firstName = document.getElementById("fname").value.trim();
    var lastName = document.getElementById("lname").value.trim();
    var password = document.getElementById("pass").value;
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var address = document.getElementById("address").value.trim();

    // patterns
    var namePattern = /^[A-Za-z]+$/;
    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    // First Name
    if (!namePattern.test(firstName) || firstName.length < 6) {
        alert("Invalid First Name");
        return false;
    }

    // Last Name
    if (lastName == "") {
        alert("Last Name required");
        return false;
    }

    // Password
    if (password.length < 6) {
        alert("Password must be 6 characters");
        return false;
    }

    // Email
    if (!emailPattern.test(email)) {
        alert("Invalid Email");
        return false;
    }

    // Mobile
    if (mobile.length != 10 || isNaN(mobile)) {
        alert("Mobile must be 10 digits");
        return false;
    }

    // Address
    if (address == "") {
        alert("Address required");
        return false;
    }

    alert("Form Submitted");
    return true;
}