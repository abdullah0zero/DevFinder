const profileDetails = document.getElementById('profile-details');
const reposList = document.getElementById('repos-list');

// استخراج username من الرابط URL
function getUsernameFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('username');
}

// جلب بيانات المستخدم من GitHub API
async function fetchUser(username) {
  const res = await fetch(`https://api.github.com/users/${username}`);
  if (!res.ok) throw new Error('User not found');
  return await res.json();
}

// جلب المستودعات
async function fetchRepos(username) {
  const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
  if (!res.ok) throw new Error('Repos not found');
  return await res.json();
}

// عرض بيانات المستخدم
function displayUser(user) {
  profileDetails.innerHTML = `
    <img src="${user.avatar_url}" alt="${user.login} avatar" />
    <div class="profile-info">
      <h1>${user.name || user.login}</h1>
      <p>${user.bio || 'No bio available.'}</p>
      <div class="profile-stats">
        <div>Followers: ${user.followers}</div>
        <div>Following: ${user.following}</div>
        <div>Repos: ${user.public_repos}</div>
      </div>
      <a href="${user.html_url}" target="_blank" class="btn-details">View on GitHub</a>
    </div>
  `;
}

// عرض المستودعات
function displayRepos(repos) {
  if (repos.length === 0) {
    reposList.innerHTML = '<p>No repositories found.</p>';
    return;
  }
  reposList.innerHTML = repos
    .map(
      (repo) => `
    <div class="repo-card">
      <h3>${repo.name}</h3>
      <p>${repo.description || 'No description.'}</p>
      <a href="${repo.html_url}" target="_blank" class="repo-link">View Repo</a>
    </div>`
    )
    .join('');
}

// التحميل الأساسي عند فتح الصفحة
async function initProfile() {
  const username = getUsernameFromURL();
  if (!username) {
    profileDetails.innerHTML = '<p class="error-msg">No username provided in URL.</p>';
    return;
  }
  try {
    const user = await fetchUser(username);
    displayUser(user);

    const repos = await fetchRepos(username);
    displayRepos(repos);
  } catch (err) {
    profileDetails.innerHTML = `<p class="error-msg">${err.message}</p>`;
  }
}

initProfile();
