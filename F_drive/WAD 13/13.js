function validateLogin() {

    // get input values
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // error display elements
    let uError = document.getElementById("uError");
    let pError = document.getElementById("pError");

    // clear previous errors
    uError.innerHTML = "";
    pError.innerHTML = "";

    let valid = true;

    /*
      Username rules:
      - at least 1 uppercase
      - at least 1 lowercase
      - at least 1 number
      - at least 1 special character
      - minimum 8 characters
    */
    let userPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    /*
      Password rules:
      - at least 1 uppercase
      - at least 1 special character
      - minimum 8 characters
    */
    let passPattern = /^(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

    // validate username
    if (!userPattern.test(username)) {
        uError.innerHTML = "Invalid Username (A-Z, a-z, 0-9, special char, min 8)";
        valid = false;
    }

    // validate password
    if (!passPattern.test(password)) {
        pError.innerHTML = "Invalid Password (A-Z, special char, min 8)";
        valid = false;
    }

    // success
    if (valid) {
        alert("Login Successful");
    }

    return false; // prevent form refresh
}