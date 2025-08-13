document.addEventListener('DOMContentLoaded', () => {
  // Existing tab switching logic
  const loginTab = document.getElementById('loginTab');
  const signupTab = document.getElementById('signupTab');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const signupNameInput = document.getElementById('signupName');
  const signupPasswordInput = document.getElementById('signupPassword');
  const signupMsg = document.getElementById('signupMsg');

  // --- Tab switching functions ---
  loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
  });

  signupTab.addEventListener('click', () => {
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
  });

  // --- Password toggle function ---
  function togglePassword(id) {
    const passwordInput = document.getElementById(id);
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
  }
  window.togglePassword = togglePassword; // Expose to the HTML

  // --- Sign-up form validation ---
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = signupNameInput.value.trim();
    const password = signupPasswordInput.value.trim();

    if (validatePassword(password, username)) {
      // If validation passes, you can proceed with your Firebase signup logic here
      console.log("Password is valid! Proceeding with signup...");
      signupMsg.textContent = "Sign up successful!";
      signupMsg.style.color = "green";

      // Placeholder for Firebase sign-up
      // You would add your `createUserWithEmailAndPassword` call here
    }
  });

  // --- Password validation function ---
  function validatePassword(password, username) {
    const specialCharRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
    const uppercaseRegex = /[A-Z]+/;
    const letterCountRegex = /[a-zA-Z]/g;

    // 1. Check for maximum length (10 characters)
    if (password.length > 10) {
      signupMsg.textContent = "Password must be a maximum of 10 characters.";
      signupMsg.style.color = "red";
      return false;
    }

    // 2. Check for minimum number of letters (3 letters)
    const letterMatches = password.match(letterCountRegex);
    if (!letterMatches || letterMatches.length < 3) {
      signupMsg.textContent = "Password must contain at least 3 letters.";
      signupMsg.style.color = "red";
      return false;
    }

    // 3. Check for at least one special character
    if (!specialCharRegex.test(password)) {
      signupMsg.textContent = "Password must contain at least one special character.";
      signupMsg.style.color = "red";
      return false;
    }

    // 4. Check for at least one uppercase letter
    if (!uppercaseRegex.test(password)) {
      signupMsg.textContent = "Password must contain at least one uppercase letter.";
      signupMsg.style.color = "red";
      return false;
    }

    // 5. Check if password contains a sequence from the username (case-insensitive)
    if (username && password.toLowerCase().includes(username.toLowerCase())) {
      signupMsg.textContent = "Password cannot contain a sequence from your full name.";
      signupMsg.style.color = "red";
      return false;
    }

    // All checks passed
    return true;
  }
});