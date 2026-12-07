const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const sidebarScrim = document.getElementById('sidebarScrim');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarScrim.classList.remove('visible');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('open');
  sidebarScrim.classList.toggle('visible', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
sidebarScrim.addEventListener('click', closeSidebar);

const pageNames = {
  dashboard: 'Dashboard', payments: 'Payment Info', registration: 'Registration',
  notice: 'Notice', result: 'Result', attendance: 'Attendance', courses: 'Courses'
};

document.querySelectorAll('[data-page]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const page = link.dataset.page;
    document.querySelectorAll('.nav-link[data-page]').forEach((item) => {
      item.classList.toggle('active', item.dataset.page === page);
    });
    document.getElementById('currentPage').textContent = pageNames[page] || 'Dashboard';
    if (page !== 'dashboard') showToast(`${pageNames[page]} selected`);
    closeSidebar();
    history.replaceState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && searchInput.value.trim()) {
    showToast(`Searching for “${searchInput.value.trim()}”`);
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

document.getElementById('scheduleButton').addEventListener('click', () => {
  document.querySelector('.schedule-panel').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.getElementById('allScheduleButton').addEventListener('click', () => showToast('You’re viewing all classes for today'));
document.getElementById('logoutButton').addEventListener('click', () => showToast('You have been safely logged out'));
document.querySelector('.notification-button').addEventListener('click', () => showToast('You’re all caught up on notifications'));

document.getElementById('todayLabel').textContent = new Intl.DateTimeFormat('en', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
}).format(new Date()).toUpperCase();
