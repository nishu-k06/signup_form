// References for signup form
const signupForm = document.getElementById('signupForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const signupMessage = document.getElementById('signupMessage');

// References for login form
const loginForm = document.getElementById('loginForm');
const loginEmailInput = document.getElementById('loginEmail');
const loginPasswordInput = document.getElementById('loginPassword');
const loginMessage = document.getElementById('loginMessage');

// Toggle links
const showLoginLink = document.getElementById('showLogin');
const showSignupLink = document.getElementById('showSignup');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Show login form, hide signup
showLoginLink.addEventListener('click', () => {
  signupForm.classList.remove('active-form');
  loginForm.classList.add('active-form');
  clearMessages();
  signupForm.reset();
  loginForm.reset();
});

// Show signup form, hide login
showSignupLink.addEventListener('click', () => {
  loginForm.classList.remove('active-form');
  signupForm.classList.add('active-form');
  clearMessages();
  signupForm.reset();
  loginForm.reset();
});

// Clear all messages
function clearMessages() {
  signupMessage.innerText = '';
  loginMessage.innerText = '';
}

// Real-time email validation for signup
emailInput.addEventListener('input', () => {
  if (emailInput.value === '') {
    signupMessage.innerText = '';
    return;
  }
  if (!emailPattern.test(emailInput.value)) {
    signupMessage.style.color = 'orange';
    signupMessage.innerText = '⚠️ Email format is invalid!';
  } else {
    signupMessage.innerText = '';
  }
});

// Signup form submit
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearMessages();

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  // Validate fields
  if (username === '' || email === '' || password === '' || confirmPassword === '') {
    signupMessage.style.color = 'red';
    signupMessage.innerText = '❌ All fields are required!';
    return;
  }

  if (!emailPattern.test(email)) {
    signupMessage.style.color = 'red';
    signupMessage.innerText = '❌ Invalid email format!';
    return;
  }

  if (password.length < 6) {
    signupMessage.style.color = 'red';
    signupMessage.innerText = '❌ Password must be at least 6 characters!';
    return;
  }

  if (password !== confirmPassword) {
    signupMessage.style.color = 'red';
    signupMessage.innerText = '❌ Passwords do not match!';
    return;
  }

  // Check if user already exists
  if (localStorage.getItem(email)) {
    signupMessage.style.color = 'red';
    signupMessage.innerText = '❌ This email is already registered. Please login.';
    return;
  }

  // Save user data to localStorage
  const userData = {
    username,
    email,
    password, // In real apps, NEVER store plain passwords! Use backend & hashing
  };
  localStorage.setItem(email, JSON.stringify(userData));

  signupMessage.style.color = 'green';
  signupMessage.innerText = '✅ Signup successful! You can now login.';

  alert(`🎉 Welcome, ${username}! Your account has been created.`);

  signupForm.reset();

  // Switch to login form after signup success
  signupForm.classList.remove('active-form');
  loginForm.classList.add('active-form');
});

// Login form submit
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearMessages();

  const email = loginEmailInput.value.trim();
  const password = loginPasswordInput.value;

  if (email === '' || password === '') {
    loginMessage.style.color = 'red';
    loginMessage.innerText = '❌ Please fill in both fields!';
    return;
  }

  if (!emailPattern.test(email)) {
    loginMessage.style.color = 'red';
    loginMessage.innerText = '❌ Invalid email format!';
    return;
  }

  // Check if user exists in localStorage
  const storedUser = localStorage.getItem(email);
  if (!storedUser) {
    loginMessage.style.color = 'red';
    loginMessage.innerText = '❌ No account found with this email. Please sign up.';
    return;
  }

  const user = JSON.parse(storedUser);
  if (user.password !== password) {
    loginMessage.style.color = 'red';
    loginMessage.innerText = '❌ Incorrect password!';
    return;
  }

  loginMessage.style.color = 'green';
  loginMessage.innerText = `✅ Welcome back, ${user.username}! You are logged in.`;

  alert(`🎉 Hello, ${user.username}! You have successfully logged in.`);

  loginForm.reset();
});
