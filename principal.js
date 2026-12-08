const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const scrim = document.getElementById('sidebarScrim');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
}

function closeSidebar() {
  sidebar.classList.remove('open');
  scrim.classList.remove('visible');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  scrim.classList.toggle('visible', open);
  menuToggle.setAttribute('aria-expanded', String(open));
});
scrim.addEventListener('click', closeSidebar);

const sectionNames = {
  overview: 'Dashboard', academics: 'Academics', people: 'People',
  operations: 'Operations', schedule: 'Schedule', approvals: 'Approvals', notices: 'Notices'
};

document.querySelectorAll('[data-section]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const section = link.dataset.section;
    document.querySelectorAll('.nav-link[data-section]').forEach((item) => {
      item.classList.toggle('active', item.dataset.section === section);
    });
    document.getElementById('currentPage').textContent = sectionNames[section];
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', `#${section}`);
    closeSidebar();
  });
});

document.getElementById('reportButton').addEventListener('click', () => {
  showToast('Dashboard figures are sample data; connect a reporting source for live reports.');
});
document.querySelector('.notification-button').addEventListener('click', () => {
  showToast('Notifications shown here are sample data.');
});
document.getElementById('logoutButton').addEventListener('click', () => {
  showToast('Demo view only; no account session is connected.');
});
document.getElementById('todayLabel').textContent = new Intl.DateTimeFormat('en', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
}).format(new Date()).toUpperCase();
document.getElementById('scheduleDay').textContent = new Intl.DateTimeFormat('en', {
  weekday: 'long', day: 'numeric', month: 'short'
}).format(new Date()).toUpperCase();

const search = document.getElementById('searchInput');
search.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && search.value.trim()) {
    const query = search.value.trim().toLowerCase();
    const selectors = '.summary-card,.principal-program,.people-metrics>div,.operations-list>div,.schedule-item,.approval-list article,.principal-notice';
    const matches = [...document.querySelectorAll(selectors)]
      .filter((item) => item.textContent.toLowerCase().includes(query));
    showToast(matches.length ? `${matches.length} matching updates found` : 'No matching updates found');
    matches[0]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    search.blur();
  }
  if (event.key === 'Escape') {
    search.value = '';
    search.blur();
  }
});
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    search.focus();
  }
  if (event.key === 'Escape') closeSidebar();
});
