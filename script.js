// Login functionality using localStorage
const loginForm = document.getElementById('loginForm');
const errorDiv = document.getElementById('error');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  // Retrieve users from localStorage
  let users = JSON.parse(localStorage.getItem('users')) || [];

  // Check if user exists
  const user = users.find(u => u.email === email && u.password === password);

  if(user) {
    // Login success
    localStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = 'dashboard.html'; // redirect to dashboard
  } else {
    errorDiv.textContent = 'Invalid email or password';
  }
});
// Sign Up functionality using localStorage
const signupForm = document.getElementById('signupForm');
const signupErrorDiv = document.getElementById('error');
const signupSuccessDiv = document.getElementById('success');

if(signupForm){
  signupForm.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const goal = document.getElementById('goal').value;

    // Retrieve existing users
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    const exists = users.find(u => u.email === email);
    if(exists){
      signupErrorDiv.textContent = 'Email already registered';
      signupSuccessDiv.textContent = '';
      return;
    }

    // Create new user
    const newUser = {name, email, password, goal};
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    signupSuccessDiv.textContent = 'Account created successfully! Redirecting to Login...';
    signupErrorDiv.textContent = '';

    // Redirect to login after 2 seconds
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);
  });
}
// Display user name on dashboard
const welcomeUser = document.getElementById('welcomeUser');
const currentUser = JSON.parse(localStorage.getItem('currentUser'));

if(welcomeUser && currentUser){
  welcomeUser.textContent = `Hello ${currentUser.name} 👋`;
}

// Logout
function logout(){
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}
