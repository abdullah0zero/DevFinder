const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const userList = document.getElementById('user-list');

// Fetch GitHub user data
async function fetchGitHubUser(username) {
  const url = `https://api.github.com/users/${username}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('User not found');
    const user = await res.json();
    return user;
  } catch (err) {
    throw err;
  }
}

// Create user card HTML
function createUserCard(user) {
  return `
  <div class="user-card">
    <img src="${user.avatar_url}" alt="${user.login} avatar" />
    <h3>${user.name || user.login}</h3>
    <p><strong>Username:</strong> ${user.login}</p>
    <p><strong>Followers:</strong> ${user.followers}</p>
    <p><strong>Repos:</strong> ${user.public_repos}</p>
    <a href="profile.html?username=${user.login}" class="btn-details">View Profile</a>
  </div>`;
}

// Show error message
function showError(message) {
  userList.innerHTML = `<p class="error-msg">${message}</p>`;
}

// Clear user list
function clearUsers() {
  userList.innerHTML = '';
}

// Handle search click
searchBtn.addEventListener('click', async () => {
  const username = searchInput.value.trim();
  if (!username) return alert('Please enter a GitHub username');
  clearUsers();

  try {
    const user = await fetchGitHubUser(username);
    userList.innerHTML = createUserCard(user);
  } catch (error) {
    showError(error.message);
  }
});

// Support enter key
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    searchBtn.click();
  }
});
