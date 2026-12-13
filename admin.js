const storageKey = 'amarjithContactSubmissions';
const submissionList = document.getElementById('submission-list');
const searchInput = document.getElementById('submission-search');

function getSubmissions() {
  const submissions = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (!Array.isArray(submissions)) throw new Error('Stored messages have an invalid format.');
  return submissions;
}

function escapeHtml(value) {
  const element = document.createElement('div');
  element.textContent = value || '';
  return element.innerHTML;
}

function formatDate(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return 'Date unavailable';
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(date);
}

function renderSubmissions() {
  let allSubmissions;
  try {
    allSubmissions = getSubmissions();
  } catch (error) {
    document.getElementById('message-count').textContent = '—';
    document.getElementById('latest-message').textContent = 'Unavailable';
    submissionList.innerHTML = `<div class="admin-empty"><h2>Could not load messages</h2><p>${escapeHtml(error.message || 'Local browser storage is unavailable.')}</p></div>`;
    return;
  }
  const query = searchInput.value.trim().toLowerCase();
  const submissions = allSubmissions.filter((item) =>
    [item.name, item.email, item.opportunity, item.interest, item.message]
      .join(' ')
      .toLowerCase()
      .includes(query)
  );
  document.getElementById('message-count').textContent = allSubmissions.length;
  document.getElementById('latest-message').textContent =
    allSubmissions.length ? formatDate(allSubmissions[0].submittedAt) : 'None';

  if (!submissions.length) {
    submissionList.innerHTML = '<div class="admin-empty"><h2>No messages found</h2><p>Messages submitted in this browser will appear here.</p></div>';
    return;
  }

  submissionList.innerHTML = submissions.map((item) => `
    <article class="submission-card">
      <div class="submission-meta">
        <strong>${escapeHtml(item.name)}</strong>
        <time>${formatDate(item.submittedAt)}</time>
      </div>
      <a href="mailto:${escapeHtml(item.email)}">${escapeHtml(item.email)}</a>
      <div class="submission-tags">
        <span>${escapeHtml(item.opportunity || 'Not specified')}</span>
        <span>${escapeHtml(item.interest || 'Not specified')}</span>
      </div>
      <p>${escapeHtml(item.message)}</p>
    </article>
  `).join('');
}

searchInput.addEventListener('input', renderSubmissions);
document.getElementById('clear-submissions').addEventListener('click', () => {
  if (!confirm('Permanently clear all messages stored in this browser?')) return;
  try {
    localStorage.removeItem(storageKey);
    renderSubmissions();
  } catch (error) {
    submissionList.innerHTML = '<div class="admin-empty"><h2>Could not clear messages</h2><p>Local browser storage is unavailable.</p></div>';
  }
});

document.getElementById('refresh-submissions').addEventListener('click', renderSubmissions);
window.addEventListener('storage', (event) => {
  if (event.key === storageKey) renderSubmissions();
});
renderSubmissions();
