const html = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light' || savedTheme === 'dark') {
  html.setAttribute('data-theme', savedTheme);
}

function syncButtonLabel() {
  if (!toggleBtn) return;
  const isDark = html.getAttribute('data-theme') !== 'light';
  toggleBtn.textContent = isDark ? 'Light' : 'Dark';
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#090d16' : '#f8fafc');
  }
}

syncButtonLabel();

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    syncButtonLabel();
  });
}
