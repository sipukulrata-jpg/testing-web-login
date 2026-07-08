document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const generalError = document.getElementById("general-error");
  const generalErrorText = document.getElementById("general-error-text");

  // Regex for basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Clear errors helper
  function resetErrors() {
    emailError.style.display = "none";
    emailError.textContent = "";
    emailInput.classList.remove("error-border");

    passwordError.style.display = "none";
    passwordError.textContent = "";
    passwordInput.classList.remove("error-border");

    generalError.style.display = "none";
    if (generalErrorText) {
      generalErrorText.textContent = "";
    }
  }

  // Handle live input modifications (optional, but nice for UX)
  emailInput.addEventListener("input", () => {
    if (emailInput.value.trim() !== "") {
      emailInput.classList.remove("error-border");
      emailError.style.display = "none";
    }
  });

  passwordInput.addEventListener("input", () => {
    if (passwordInput.value.length >= 6) {
      passwordInput.classList.remove("error-border");
      passwordError.style.display = "none";
    }
  });

  // Handle Form Submission
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      resetErrors();

      const emailVal = emailInput.value.trim();
      const passwordVal = passwordInput.value;
      let hasError = false;

      // 1. Validate Email Empty
      if (emailVal === "") {
        emailError.textContent = "Email address is required.";
        emailError.style.display = "flex";
        emailInput.classList.add("error-border");
        hasError = true;
      } 
      // 2. Validate Email Format
      else if (!emailRegex.test(emailVal)) {
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.display = "flex";
        emailInput.classList.add("error-border");
        hasError = true;
      }

      // 3. Validate Password Empty
      if (passwordVal === "") {
        passwordError.textContent = "Password is required.";
        passwordError.style.display = "flex";
        passwordInput.classList.add("error-border");
        hasError = true;
      } 
      // 4. Validate Password Length (e.g. min 6 chars)
      else if (passwordVal.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        passwordError.style.display = "flex";
        passwordInput.classList.add("error-border");
        hasError = true;
      }

      // Stop here if validation checks fail
      if (hasError) return;

      // 5. Check Mock Credentials
      // admin@example.com / password123
      if (emailVal === "admin@example.com" && passwordVal === "password123") {
        // Successful login
        // Store session token
        sessionStorage.setItem("auth_token", "filament_session_token_xyz987");
        sessionStorage.setItem("user_email", emailVal);
        sessionStorage.setItem("user_name", "Administrator User");

        // Redirect to dashboard
        window.location.href = "dashboard.html";
      } else {
        // Failed Login Credentials
        generalErrorText.textContent = "Invalid email address or password. Please try again.";
        generalError.style.display = "flex";
        
        // Highlight inputs as error-borders
        emailInput.classList.add("error-border");
        passwordInput.classList.add("error-border");
      }
    });
  }

  // Pre-fill fields if user clicks remember-me (not strictly required but useful for selenium testing checkbox values)
  const rememberCheckbox = document.getElementById("remember-me");
  if (rememberCheckbox) {
    rememberCheckbox.addEventListener("change", () => {
      if (rememberCheckbox.checked) {
        console.log("Remember me selected");
      }
    });
  }
});
