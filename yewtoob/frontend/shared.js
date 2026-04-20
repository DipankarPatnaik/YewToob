// shared.js — Shared utilities for all Yewtoob pages

const API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:5000/api'
  : '/api';

/* ---- Auth helpers ---- */
const Auth = {
  getToken:    ()        => localStorage.getItem('yt_token'),
  getUser:     ()        => JSON.parse(localStorage.getItem('yt_user') || 'null'),
  isLoggedIn:  ()        => !!localStorage.getItem('yt_token'),
  save:        (t, u)    => { localStorage.setItem('yt_token', t); localStorage.setItem('yt_user', JSON.stringify(u)); },
  logout:      ()        => { localStorage.removeItem('yt_token'); localStorage.removeItem('yt_user'); window.location.href = 'login.html'; }
};

/* ---- Fetch wrapper ---- */
async function apiFetch(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (Auth.isLoggedIn()) headers['Authorization'] = `Bearer ${Auth.getToken()}`;
  const res = await fetch(API + path, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

/* ---- Number formatters ---- */
function fmtViews(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace('.0','') + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1).replace('.0','') + 'K';
  return String(n);
}
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)    return 'just now';
  if (m < 60)   return m + ' min ago';
  const h = Math.floor(m / 60);
  if (h < 24)   return h + ' hour' + (h > 1 ? 's' : '') + ' ago';
  const d = Math.floor(h / 24);
  if (d < 7)    return d + ' day' + (d > 1 ? 's' : '') + ' ago';
  const w = Math.floor(d / 7);
  if (w < 52)   return w + ' week' + (w > 1 ? 's' : '') + ' ago';
  return Math.floor(w / 52) + ' year(s) ago';
}

/* ---- Toast notifications ---- */
function toast(msg, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

/* ---- Navbar render (called on every page) ---- */
function renderNavbar(activePage = '') {
  const user = Auth.getUser();
  const el = document.getElementById('navbar');
  if (!el) return;
  el.innerHTML = `
    <div class="navbar-left">
      <button class="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
      <a href="index.html" class="logo">
        <span class="logo-icon">▶</span>
        <span>Yewtoob</span>
      </a>
    </div>
    <div class="navbar-center">
      <form class="search-form" id="search-form">
        <input class="search-input" type="text" id="search-input"
               placeholder="Search videos…" autocomplete="off"
               value="${new URLSearchParams(window.location.search).get('q') || ''}"/>
        <button class="search-btn" type="submit" aria-label="Search">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </button>
      </form>
    </div>
    <div class="navbar-right">
      ${user ? `
        <a href="upload.html" class="nav-icon-btn" title="Upload">
          <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12l4-4 4 4"/>
          </svg>
        </a>
        <a href="profile.html" class="nav-user">
          <div class="avatar">${user.username[0]}</div>
        </a>
      ` : `
        <a href="login.html" class="nav-auth-btn">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span>Sign in</span>
        </a>
      `}
    </div>
  `;

  // Search handler
  document.getElementById('search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('search-input').value.trim();
    if (q) window.location.href = `search.html?q=${encodeURIComponent(q)}`;
  });

  // Hamburger
  document.getElementById('hamburger')?.addEventListener('click', toggleSidebar);
}

/* ---- Category nav ---- */
const CATEGORIES = ['All','Education','Programming','Tech','Music','Gaming','Vlogs','Science','News'];

function renderCategoryNav(activeCategory = 'All') {
  const wrap = document.getElementById('category-nav');
  if (!wrap) return;
  const highlight = document.createElement('div');
  highlight.className = 'cat-highlight';
  highlight.id = 'cat-highlight';
  wrap.appendChild(highlight);

  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-btn' + (cat === activeCategory ? ' active' : '');
    btn.textContent = cat;
    btn.dataset.cat = cat;
    btn.addEventListener('click', () => {
      wrap.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      moveHighlight(btn);
      if (typeof onCategoryChange === 'function') onCategoryChange(cat);
    });
    wrap.appendChild(btn);
  });

  // Position highlight on first active
  requestAnimationFrame(() => {
    const active = wrap.querySelector('.cat-btn.active');
    if (active) moveHighlight(active);
  });
}

function moveHighlight(btn) {
  const hl = document.getElementById('cat-highlight');
  if (!hl) return;
  const nav = document.getElementById('category-nav');
  const navRect = nav.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();
  hl.style.left  = (btnRect.left - navRect.left + nav.scrollLeft) + 'px';
  hl.style.width = btnRect.width + 'px';
}

/* ---- Sidebar ---- */
let sidebarOpen = true;
function toggleSidebar() {
  sidebarOpen = !sidebarOpen;
  const sb = document.getElementById('sidebar');
  const mc = document.getElementById('main-content');
  if (!sb) return;
  if (window.innerWidth <= 900) {
    sb.classList.toggle('mobile-open');
  } else {
    sb.classList.toggle('collapsed', !sidebarOpen);
    mc?.classList.toggle('expanded', !sidebarOpen);
  }
}

function renderSidebar(activePage = '') {
  const el = document.getElementById('sidebar');
  if (!el) return;
  const links = [
    { icon: homeIcon,     label: 'Home',        href: 'index.html',   id: 'home' },
    { icon: trendingIcon, label: 'Trending',     href: 'index.html',   id: 'trending' },
    { icon: subIcon,      label: 'Subscriptions',href: 'index.html',   id: 'subs' },
  ];
  el.innerHTML = `
    ${links.map(l => `
      <a href="${l.href}" class="sidebar-item${activePage === l.id ? ' active' : ''}">
        ${l.icon} <span>${l.label}</span>
      </a>
    `).join('')}
    <hr class="sidebar-divider"/>
    <div class="sidebar-label">You</div>
    <a href="profile.html" class="sidebar-item${activePage === 'profile' ? ' active' : ''}">
      ${userIcon} <span>Profile</span>
    </a>
    <a href="upload.html" class="sidebar-item${activePage === 'upload' ? ' active' : ''}">
      ${uploadIcon} <span>Upload</span>
    </a>
    <hr class="sidebar-divider"/>
    <div class="sidebar-label">More</div>
    <a href="#" class="sidebar-item">${settingsIcon} <span>Settings</span></a>
    ${Auth.isLoggedIn() ? `<a href="#" class="sidebar-item" onclick="Auth.logout()">${logoutIcon} <span>Sign out</span></a>` : ''}
  `;
}

/* ---- SVG Icons ---- */
const homeIcon     = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
const trendingIcon = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`;
const subIcon      = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>`;
const userIcon     = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
const uploadIcon   = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>`;
const settingsIcon = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
const logoutIcon   = `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;

/* ---- Video card builder ---- */
function buildVideoCard(video) {
  const card = document.createElement('div');
  card.className = 'video-card';
  card.innerHTML = `
    <div class="video-card-thumb">
      <img src="${video.thumbnailUrl}" alt="${video.title}" loading="lazy"
           onerror="this.src='https://picsum.photos/seed/${video._id}/480/270'"/>
      <span class="video-duration">${video.duration || '0:00'}</span>
    </div>
    <div class="video-card-info">
      <div class="channel-avatar">${(video.channelName || 'Y')[0]}</div>
      <div class="video-meta">
        <div class="video-title">${video.title}</div>
        <div class="video-channel">${video.channelName}</div>
        <div class="video-stats">${fmtViews(video.views)} views · ${timeAgo(video.createdAt)}</div>
      </div>
    </div>
  `;
  card.addEventListener('click', () => {
    window.location.href = `watch?id=${video._id}`;
  });
  return card;
}

/* ---- Skeleton cards ---- */
function buildSkeletonCards(n, container) {
  for (let i = 0; i < n; i++) {
    container.innerHTML += `
      <div class="skeleton-card">
        <div class="skeleton skeleton-thumb"></div>
        <div class="video-card-info">
          <div class="skeleton skeleton-avatar"></div>
          <div style="flex:1">
            <div class="skeleton skeleton-line"></div>
            <div class="skeleton skeleton-line short"></div>
          </div>
        </div>
      </div>`;
  }
}
