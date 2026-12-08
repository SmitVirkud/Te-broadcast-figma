const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const sidebarScrim = document.getElementById('sidebarScrim');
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
  sidebarScrim.classList.remove('visible');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  sidebarScrim.classList.toggle('visible', open);
  menuToggle.setAttribute('aria-expanded', String(open));
});
sidebarScrim.addEventListener('click', closeSidebar);

const sectionNames = {
  overview: 'Dashboard',
  academics: 'Academic progress',
  faculty: 'Faculty',
  attendance: 'Attendance',
  schedule: 'Timetable',
  approvals: 'Review queue',
  notices: 'Notices'
};

document.querySelectorAll('[data-section]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const section = link.dataset.section;
    document.querySelectorAll('.nav-link[data-section]').forEach((item) => {
      item.classList.toggle('active', item.dataset.section === section);
    });
    document.getElementById('currentPage').textContent = sectionNames[section] || 'Dashboard';
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeSidebar();
    history.replaceState(null, '', `#${section}`);
  });
});

document.getElementById('departmentReport').addEventListener('click', () => {
  showToast('Sample data only; connect a reporting source to export a live report.');
});
document.querySelector('.notification-button').addEventListener('click', () => {
  showToast('Department notifications are sample dashboard data.');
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

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && searchInput.value.trim()) {
    const query = searchInput.value.trim().toLowerCase();
    const selectors = '.summary-card, .hod-subject, .hod-faculty, .schedule-item, .hod-queue-item, .hod-notice';
    const matches = [...document.querySelectorAll(selectors)]
      .filter((item) => item.textContent.toLowerCase().includes(query));
    showToast(matches.length ? `${matches.length} matching updates found` : 'No matching updates found');
    matches[0]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    searchInput.blur();
  }
  if (event.key === 'Escape') {
    searchInput.value = '';
    searchInput.blur();
  }
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === 'Escape') closeSidebar();
});
