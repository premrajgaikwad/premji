function validateForm() {

    // get values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("password").value;

    // error fields
    let nError = document.getElementById("nError");
    let eError = document.getElementById("eError");
    let pError = document.getElementById("pError");
    let passError = document.getElementById("passError");

    // clear previous errors
    nError.innerHTML = "";
    eError.innerHTML = "";
    pError.innerHTML = "";
    passError.innerHTML = "";

    let valid = true;

    // Name validation
    if (name.trim() == "") {
        nError.innerHTML = "Name is required";
        valid = false;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        eError.innerHTML = "Invalid Email";
        valid = false;
    }

    // Phone validation (10 digits)
    let phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        pError.innerHTML = "Phone must be 10 digits";
        valid = false;
    }

    // Password validation (min 8 chars, 1 uppercase, 1 special char)
    let passPattern = /^(?=.*[A-Z])(?=.*[\W_]).{8,}$/;
    if (!passPattern.test(password)) {
        passError.innerHTML = "Invalid Password";
        valid = false;
    }

    if (valid) {
        alert("Registration Successful");
    }

    return false; // prevent form reload
}