
    // confirm password check
    document.getElementById('regForm').addEventListener('submit', function(e){
      e.preventDefault();
      const p = this.password.value;
      const c = this.confirm_password.value;
      if(p !== c){
        alert('Passwords do not match.');
        return;
      }
      alert('Form submitted (demo)');
    });

    // auto compute age from birthdate
    const bdateInput = document.getElementById('bdate');
    const ageInput = document.getElementById('age');

    bdateInput.addEventListener('change', function(){
      if(this.value){
        const today = new Date();
        const birthDate = new Date(this.value);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();

        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }

        ageInput.value = age;
      } else {
        ageInput.value = "";
      }
    });


    const idField = document.getElementById('idnumber');
  idField.addEventListener('input', function() {
    // remove non-numbers
    let val = this.value.replace(/\D/g, '');

    // auto insert dash after 4 digits
    if (val.length > 4) {
      val = val.substring(0,4) + '-' + val.substring(4,8);
    }

    this.value = val;
  });



   document.addEventListener("DOMContentLoaded", function () {
  const nameFields = ['first', 'middle', 'last', 'extension'];

  nameFields.forEach(id => {
    const field = document.getElementById(id);

    // create error message container
    const error = document.createElement("small");
    error.style.color = "red";
    error.style.display = "none";
    error.classList.add("error-msg");
    field.insertAdjacentElement("afterend", error);

    // realtime validation
    field.addEventListener("input", function () {
      const value = this.value;

      // regex: only letters + single spaces allowed
      if (!/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(value) && value !== "") {
        error.textContent = "Only letters and single spaces are allowed.";
        error.style.display = "block";
        this.setCustomValidity("Invalid input");
      } else {
        error.style.display = "none";
        this.setCustomValidity("");
      }
    });
  });
});


document.addEventListener("DOMContentLoaded", function () {
    const nameFields = document.querySelectorAll("#first, #middle, #last, #extension");

    function validateNameFormat(field) {
        const value = field.value.trim();
        const words = value.split(/\s+/); // split by spaces
        let isValid = true;

        for (const word of words) {
            if (word.length === 0) continue;

            const firstChar = word.charAt(0);
            const rest = word.slice(1);

            if (!/^[A-Z]$/.test(firstChar) || /[A-Z]/.test(rest)) {
                isValid = false;
                break;
            }
        }

        // Remove old error
        const oldError = field.parentElement.querySelector(".error");
        if (oldError) oldError.remove();

        // Show error if invalid
        if (!isValid) {
            const error = document.createElement("span");
            error.classList.add("error");
            error.textContent = "Each word must start with a capital letter; all other letters must be lowercase. (e.g., Juan Carlo)";
            field.parentElement.appendChild(error);
        }

        return isValid;
    }

    nameFields.forEach(function (field) {
        field.addEventListener("input", function () {
            validateNameFormat(field);
        });
    });

    // Prevent form submission if any name field is invalid
    const regForm = document.getElementById("regForm");
    regForm.addEventListener("submit", function (e) {
        let isValid = true;
        nameFields.forEach(field => {
            if (!validateNameFormat(field)) isValid = false;
        });

        if (!isValid) {
            e.preventDefault();
            alert("Please fix name capitalization before submitting.");
        }
    });
});
    




document.addEventListener("DOMContentLoaded", function () {
    const bdate = document.getElementById("bdate");
    const ageField = document.getElementById("age");
    const regForm = document.getElementById("regForm");

    const showAgeError = () => {
        // Check if error already exists
        let errorSpan = bdate.parentElement.querySelector(".error");
        if (!errorSpan) {
            errorSpan = document.createElement("span");
            errorSpan.classList.add("error");
            errorSpan.textContent = "You must be at least 18 years old to register.";
            bdate.parentElement.appendChild(errorSpan);
        }
    };

    const clearAgeError = () => {
        const errorSpan = bdate.parentElement.querySelector(".error");
        if (errorSpan) errorSpan.remove();
    };

    bdate.addEventListener("change", function () {
        const birthDate = new Date(bdate.value);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();

        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        ageField.value = age;

        if (age < 18) {
            showAgeError();
        } else {
            clearAgeError();
        }
    });

    // Prevent form submission if underage
    regForm.addEventListener("submit", function (e) {
        const age = parseInt(ageField.value, 10);
        if (isNaN(age) || age < 18) {
            e.preventDefault();
            showAgeError();
            alert("Registration failed. You must be at least 18 years old.");
        }
    });
});



document.addEventListener("DOMContentLoaded", function () {
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm_password");
    const regForm = document.getElementById("regForm");

    // Create strength message container
    const passwordStrengthMsg = document.createElement("span");
    passwordStrengthMsg.classList.add("password-strength");
    password.parentElement.appendChild(passwordStrengthMsg);

    // Create confirm password error container
    const confirmError = document.createElement("span");
    confirmError.classList.add("error");
    confirmPassword.parentElement.appendChild(confirmError);

    // Password strength checker
    password.addEventListener("input", function () {
        const val = password.value;
        let strength = "";
        let color = "";

        const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        const mediumRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

        if (strongRegex.test(val)) {
            strength = "Strong";
            color = "green";
        } else if (mediumRegex.test(val)) {
            strength = "Medium";
            color = "orange";
        } else {
            strength = "Weak";
            color = "red";
        }

        passwordStrengthMsg.textContent = `Strength: ${strength}`;
        passwordStrengthMsg.style.color = color;
    });

    // Confirm password checker
    confirmPassword.addEventListener("input", function () {
        if (confirmPassword.value !== password.value) {
            confirmError.textContent = "Passwords does not match.";
        } else {
            confirmError.textContent = "";  
        }
    });

    // Prevent form submission if passwords don't match or password is weak
    regForm.addEventListener("submit", function (e) {
        let formValid = true;

        const pwdVal = password.value;
        const confirmVal = confirmPassword.value;

        const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

        if (!strongRegex.test(pwdVal)) {
            alert("Password must be strong (use uppercase, lowercase, number, special character, and minimum 8 characters).");
            formValid = false;
        }

        if (pwdVal !== confirmVal) {
            confirmError.textContent = "Passwords does not match.";
            formValid = false;
        }

        if (!formValid) {
            e.preventDefault();
        }
    });
});



document.addEventListener("DOMContentLoaded", function () {
    const nameFields = document.querySelectorAll("#first, #middle, #last, #extension");
    const regForm = document.getElementById("regForm");

    const fieldNames = {
        first: "First name",
        middle: "Middle name",
        last: "Last name",
        extension: "Extension name"
    };

    function validateNameFormat(field) {
        const id = field.id;
        const label = fieldNames[id] || "This field";
        const value = field.value.trim();
        const words = value.split(/\s+/);
        let isValid = true;
        let errorMessage = "";

        // Rule 1: Each word must start with a capital letter; rest must be lowercase
        for (const word of words) {
            if (word.length === 0) continue;

            const firstChar = word.charAt(0);
            const rest = word.slice(1);

            if (!/^[A-Z]$/.test(firstChar)) {
                isValid = false;
                errorMessage = `${label} must start with a capital letter.`;
                break;
            }

            if (/[A-Z]/.test(rest)) {
                isValid = false;
                errorMessage = `${label} must use lowercase letters after the first letter.`;
                break;
            }
        }

        // Rule 2: No three consecutive letters (case-insensitive)
        if (isValid && /(.)\1\1/i.test(value)) {
            isValid = false;
            errorMessage = `${label} must not contain three repeated letters in a row.`;
        }

        // Remove old error
        const oldError = field.parentElement.querySelector(".error");
        if (oldError) oldError.remove();

        // Show new error
        if (!isValid) {
            const error = document.createElement("span");
            error.classList.add("error");
            error.textContent = errorMessage;
            field.parentElement.appendChild(error);
        }

        return isValid;
    }

    nameFields.forEach(function (field) {
        field.addEventListener("input", function () {
            validateNameFormat(field);
        });
    });

    regForm.addEventListener("submit", function (e) {
        let isValid = true;
        nameFields.forEach(field => {
            if (!validateNameFormat(field)) isValid = false;
        });

        if (!isValid) {
            e.preventDefault();
            alert("Please fix all name fields before submitting.");
        }
    });
});
