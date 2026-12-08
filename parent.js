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
  const open = sidebar.classList.toggle('open');
  sidebarScrim.classList.toggle('visible', open);
  menuToggle.setAttribute('aria-expanded', String(open));
});
sidebarScrim.addEventListener('click', closeSidebar);

const sectionNames = {
  overview: 'Dashboard', attendance: 'Attendance', academics: 'Academic progress',
  fees: 'Fee details', schedule: 'Timetable', notices: 'Notices'
};
document.querySelectorAll('[data-section]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const section = link.dataset.section;
    document.querySelectorAll('.nav-link[data-section]').forEach((item) => {
      item.classList.toggle('active', item.dataset.section === section);
    });
    document.getElementById('currentPage').textContent = sectionNames[section] || 'Dashboard';
    const target = document.getElementById(section);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (section !== 'overview' && !target) showToast(`${sectionNames[section]} selected`);
    closeSidebar();
    history.replaceState(null, '', `#${section}`);
  });
});

document.getElementById('contactButton').addEventListener('click', () => {
  window.location.href = 'mailto:support@vidyalankar.edu?subject=Parent%20enquiry%20about%20Jay';
});
document.getElementById('fullTimetable').addEventListener('click', () => showToast('Showing Jay’s class timetable'));
document.getElementById('scheduleButton').addEventListener('click', () => showToast('Timetable options'));
document.getElementById('logoutButton').addEventListener('click', () => showToast('You have safely logged out'));
document.querySelector('.notification-button').addEventListener('click', () => showToast('You’re all caught up on notifications'));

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
    const matches = [...document.querySelectorAll('.summary-card, .progress-subject, .schedule-item, .parent-notice')]
      .filter((item) => item.textContent.toLowerCase().includes(query));
    showToast(matches.length ? `${matches.length} matching update${matches.length === 1 ? '' : 's'} found` : 'No matching updates found');
    if (matches[0]) matches[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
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
