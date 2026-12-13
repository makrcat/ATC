const MS_PER_DAY = 86400000;
const REPO = 'makrcat/site';

const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const setText = (id, text) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
};

function relativeLabel(date) {
  const diff = Math.round((startOfDay(new Date()) - startOfDay(date)) / MS_PER_DAY);
  if (diff === 0) return 'today';
  if (diff === 1) return '1 day ago';
  if (diff > 1) return `${diff} days ago`;
  return diff === -1 ? 'in 1 day' : `in ${-diff} days`;
}

const formatDate = d =>
  `${d.getMonth() + 1}.${d.getDate()}.${String(d.getFullYear()).slice(-2)}`;

function annotateDates() {
  document.querySelectorAll('.date').forEach(el => {
    const parts = el.textContent.trim().split('/');
    if (parts.length !== 3) return;

    const [m, d, y] = parts.map(n => parseInt(n, 10));
    const date = new Date(y < 100 ? y + 2000 : y, m - 1, d);

    el.textContent += ` [${relativeLabel(date)}]`;
  });
}

async function loadLatestCommit() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/commits?per_page=1`);
    if (!res.ok) throw new Error('Status ' + res.status);

    const { commit } = (await res.json())[0];
    const date = new Date(commit.committer.date);

    setText('commit-message', `"${commit.message}"`);
    setText('last-commit', `last git commit on: ${formatDate(date)} [${relativeLabel(date)}]`);
  } catch (err) {
    console.error('Error fetching commit:', err);
    setText('commit-message', 'Unavailable');
    setText('last-commit', 'last git commit on: unavailable');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  annotateDates();
  loadLatestCommit();
});