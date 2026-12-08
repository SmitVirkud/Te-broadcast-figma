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

/* ---------- Navigation ---------- */
const sectionNames = {
  overview: 'Dashboard', academics: 'Academics', people: 'People',
  operations: 'Operations', schedule: 'Schedule', approvals: 'Approvals', notices: 'Notices'
};
const trackedSections = ['academics', 'people', 'operations', 'schedule', 'approvals', 'notices'];
let navLockUntil = 0;

function setActiveSection(section) {
  if (!sectionNames[section]) return;
  document.querySelectorAll('.nav-link[data-section]').forEach((item) => {
    const isActive = item.dataset.section === section;
    item.classList.toggle('active', isActive);
    if (isActive) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  });
  document.getElementById('currentPage').textContent = sectionNames[section];
}

function goToSection(section, smooth = true) {
  const target = document.getElementById(section);
  if (!target) return;
  navLockUntil = Date.now() + 800; // ignore scroll updates while the smooth scroll runs
  setActiveSection(section);
  target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
}

document.querySelectorAll('[data-section]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const section = link.dataset.section;
    goToSection(section);
    history.replaceState(null, '', `#${section}`);
    closeSidebar();
  });
});

// Highlight the section currently in view while scrolling
let scrollTicking = false;
function updateActiveFromScroll() {
  scrollTicking = false;
  if (Date.now() < navLockUntil) return;
  const offset = 140;
  let current = 'overview';
  let bestTop = -Infinity;
  trackedSections.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top <= offset && top >= bestTop) {
      bestTop = top;
      current = id;
    }
  });
  setActiveSection(current);
}
// Capture phase so scrolling inside any container (or the window) is detected
document.addEventListener('scroll', () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateActiveFromScroll);
  }
}, true);

// Honour a hash such as #approvals on page load
window.addEventListener('load', () => {
  const hash = location.hash.slice(1);
  if (hash && sectionNames[hash]) goToSection(hash, false);
});

/* ---------- Buttons ---------- */
document.getElementById('reportButton').addEventListener('click', () => {
  showToast('Dashboard figures are sample data; connect a reporting source for live reports.');
});
document.querySelector('.notification-button').addEventListener('click', () => {
  showToast('Notifications shown here are sample data.');
});
document.getElementById('logoutButton').addEventListener('click', () => {
  showToast('Demo view only; no account session is connected.');
});

/* ---------- Dates, greeting, shortcut hint ---------- */
const now = new Date();

document.getElementById('todayLabel').textContent = new Intl.DateTimeFormat('en', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
}).format(now).toUpperCase();
document.getElementById('scheduleDay').textContent = new Intl.DateTimeFormat('en', {
  weekday: 'long', day: 'numeric', month: 'short'
}).format(now).toUpperCase();

const hour = now.getHours();
document.getElementById('greeting').textContent =
  hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
document.getElementById('shortcutHint').textContent = isApple ? '⌘ K' : 'Ctrl K';

function localISODate(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
document.querySelectorAll('time[data-days-ago]').forEach((el) => {
  const date = new Date(now);
  date.setDate(date.getDate() - Number(el.dataset.daysAgo));
  el.setAttribute('datetime', localISODate(date));
});

/* ---------- Schedule status tags (based on the device clock) ---------- */
(function renderScheduleStatus() {
  const items = [...document.querySelectorAll('.schedule-item[data-start]')];
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  let nextAssigned = false;
  items.forEach((item) => {
    const [h, m] = item.dataset.start.split(':').map(Number);
    const info = item.querySelector('.schedule-info');
    if (!info) return;
    info.querySelectorAll('.schedule-tag').forEach((tag) => tag.remove());
    const tag = document.createElement('span');
    tag.className = 'schedule-tag';
    if (h * 60 + m <= minutesNow) {
      tag.textContent = 'Completed';
    } else if (!nextAssigned) {
      tag.textContent = 'Up next';
      tag.classList.add('upcoming-tag');
      nextAssigned = true;
    } else {
      tag.textContent = 'Later';
    }
    info.appendChild(tag);
  });
})();

/* ---------- Search ---------- */
const search = document.getElementById('searchInput');
const searchSelectors = [
  '.summary-card', '.principal-banner', '.principal-program', '.people-metrics>div',
  '.operations-list>div', '.schedule-item', '.approval-list article', '.principal-notice',
  '.panel-header'
].join(',');

function clearSearchHighlights() {
  document.querySelectorAll('.search-hit').forEach((el) => el.classList.remove('search-hit'));
}

search.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && search.value.trim()) {
    const query = search.value.trim().toLowerCase();
    clearSearchHighlights();
    const matches = [...document.querySelectorAll(searchSelectors)]
      .filter((item) => item.textContent.toLowerCase().includes(query));
    matches.forEach((item) => item.classList.add('search-hit'));
    showToast(matches.length
      ? `${matches.length} matching update${matches.length === 1 ? '' : 's'} found`
      : 'No matching updates found');
    matches[0]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    search.blur();
  }
  if (event.key === 'Escape') {
    search.value = '';
    clearSearchHighlights();
    search.blur();
  }
});
search.addEventListener('input', () => {
  if (!search.value.trim()) clearSearchHighlights();
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    search.focus();
  }
  if (event.key === 'Escape') closeSidebar();
});
