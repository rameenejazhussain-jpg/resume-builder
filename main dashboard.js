
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if(!currentUser) {
    window.location.href = 'login.html'; // redirect to login if not logged in
  } else {
    document.getElementById('username').textContent = currentUser.username;
  }

  // Logout functionality
  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
  });