const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const sidebarScrim = document.getElementById('sidebarScrim');
const toast = document.getElementById('toast');
const assignmentDialog = document.getElementById('assignmentDialog');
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
  overview: 'Dashboard', classes: 'My Classes', attendance: 'Attendance',
  assignments: 'Assignments', students: 'Students', notices: 'Notices'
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

document.getElementById('createAssignment').addEventListener('click', () => assignmentDialog.showModal());
document.getElementById('assignmentForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  showToast(`Assignment “${data.get('title')}” created`);
  assignmentDialog.close();
  event.currentTarget.reset();
});

document.querySelectorAll('[data-action="attendance"]').forEach((button) => {
  button.addEventListener('click', () => showToast(`${button.closest('.teacher-class').querySelector('h3').textContent}: attendance register opened`));
});
document.querySelectorAll('[data-action="register"]').forEach((button) => {
  button.addEventListener('click', () => showToast('Attendance register opened'));
});
document.getElementById('viewSchedule').addEventListener('click', () => showToast('Showing today’s teaching schedule'));
document.getElementById('scheduleOptions').addEventListener('click', () => showToast('Schedule options'));
document.getElementById('logoutButton').addEventListener('click', () => showToast('You have safely logged out'));
document.querySelector('.notification-button').addEventListener('click', () => showToast('You’re all caught up on notifications'));

document.getElementById('todayLabel').textContent = new Intl.DateTimeFormat('en', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
}).format(new Date()).toUpperDate();
document.getElementById('scheduleDay').textContent = new Intl.DateTimeFormat('en', {
  weekday: 'long', day: 'numeric', month: 'short'
}).format(new Date()).toUpperCase();

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && searchInput.value.trim()) {
    const query = searchInput.value.trim().toLowerCase();
    const matches = [...document.querySelectorAll('.teacher-class, .schedule-item, .attendance-table tbody tr, .assignment-item')]
      .filter((item) => item.textContent.toLowerCase().includes(query));
    showToast(matches.length ? `${matches.length} matching result${matches.length === 1 ? '' : 's'} found` : 'No matching classes, students, or assignments');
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
