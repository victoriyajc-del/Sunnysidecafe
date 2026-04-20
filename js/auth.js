// auth.js — shared authentication helpers

// Call this at the top of any page that requires login.
// If the user is not logged in, they get sent to login.html.
function requireLogin() {
  const currentUser = sessionStorage.getItem('currentUser');
  if (!currentUser) {
    window.location.href = 'login.html';
  }
}

// Returns the logged-in user object, or null if no one is logged in.
function getCurrentUser() {
  const data = sessionStorage.getItem('currentUser');
  return data ? JSON.parse(data) : null;
}

// Logs the user out and redirects to the login page.
function logout() {
  sessionStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

// Wires up a logout button anywhere on the page.
// Usage: add id="logout-btn" to your button.
document.addEventListener('DOMContentLoaded', function () {
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
});
