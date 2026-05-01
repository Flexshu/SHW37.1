const API_URL = '/api/users';

function getRoleBadgeClass(role) {
  const map = {
    Admin: 'badge-admin',
    Editor: 'badge-editor',
    Viewer: 'badge-viewer',
  };
  return map[role] ?? 'badge-default';
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    year: 'numeric', month: 'short', day: '2-digit',
  });
}

function renderUsers(users) {
  const tbody = document.getElementById('user-table-body');

  if (!users.length) {
    tbody.innerHTML = '<tr id="empty-row"><td colspan="5">No users found.</td></tr>';
    return;
  }

  tbody.innerHTML = users.map(user => `
    <tr>
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td><span class="badge ${getRoleBadgeClass(user.role)}">${user.role}</span></td>
      <td>${formatDate(user.createdAt)}</td>
    </tr>
  `).join('');
}

function setStatus(text, type = '') {
  const el = document.getElementById('status');
  el.textContent = text;
  el.className = type;
}

async function loadUsers() {
  try {
    setStatus('Loading…', 'loading');
    const response = await fetch(API_URL);

    if (!response.ok) throw new Error(`Server error: ${response.status}`);

    const users = await response.json();
    renderUsers(users);
    setStatus(`${users.length} user${users.length !== 1 ? 's' : ''}`);
  } catch (err) {
    setStatus('Failed to load', 'error');
    document.getElementById('user-table-body').innerHTML =
      `<tr id="empty-row"><td colspan="5">Error: ${err.message}</td></tr>`;
    console.error(err);
  }
}

document.addEventListener('DOMContentLoaded', loadUsers);