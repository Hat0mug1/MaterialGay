// ==========================================
// 1. Live System Clock
// ==========================================
function updateClock() {
  const now = new Date();
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const fullMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const fullDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const mon = months[now.getMonth()];
  const d = String(now.getDate()).padStart(2, '0');
  const y = now.getFullYear();

  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');

  document.getElementById('clock-date').textContent = `${mon} ${d}, ${y}`;
  document.getElementById('clock-time').textContent = `${hh}:${mm}:${ss}`;
  document.getElementById('top-date-stamp').textContent = `${fullDays[now.getDay()]}, ${fullMonths[now.getMonth()]} ${now.getDate()}, ${y}`;
}
setInterval(updateClock, 1000);
updateClock();

// ==========================================
// 2. 2000s "The Weather Channel" Style Glossy/3D SVG Icons
// ==========================================
function createRetroWeatherSvg(type, size = 24) {
  const uid = Math.random().toString(36).substring(2, 7);

  const defs = `
    <defs>
      <radialGradient id="sunGrad_${uid}" cx="38%" cy="35%" r="60%">
        <stop offset="0%" stop-color="#ffffaa"/>
        <stop offset="45%" stop-color="#ffd700"/>
        <stop offset="85%" stop-color="#ff9900"/>
        <stop offset="100%" stop-color="#cc6600"/>
      </radialGradient>
      <linearGradient id="cloudLight_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="55%" stop-color="#e2e8f0"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
      <linearGradient id="cloudDark_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#cbd5e1"/>
        <stop offset="50%" stop-color="#64748b"/>
        <stop offset="100%" stop-color="#334155"/>
      </linearGradient>
      <linearGradient id="boltGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffff66"/>
        <stop offset="100%" stop-color="#ffaa00"/>
      </linearGradient>
    </defs>
  `;

  const sunRays = (cx, cy, rOuter, rInner) => {
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const angle = (i * 30) * Math.PI / 180;
      const x1 = cx + Math.cos(angle) * rInner;
      const y1 = cy + Math.sin(angle) * rInner;
      const x2 = cx + Math.cos(angle) * rOuter;
      const y2 = cy + Math.sin(angle) * rOuter;
      rays += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ff9900" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    return rays;
  };

  const cloudPath = (fillId, strokeColor, dx = 0, dy = 0, scale = 1) => `
    <g transform="translate(${dx}, ${dy}) scale(${scale})">
      <path d="M18,44 L48,44 C55,44 60,39 60,33 C60,27 55,22 49,22 C48,14 41,9 33,9 C26,9 20,13 18,19 C11,20 6,25 6,32 C6,39 11,44 18,44 Z"
            fill="url(#${fillId}_${uid})" stroke="${strokeColor}" stroke-width="2" stroke-linejoin="round"/>
    </g>
  `;

  let bodySvg = '';

  if (type === 'clear') {
    bodySvg = `
      ${sunRays(32, 32, 28, 20)}
      <circle cx="32" cy="32" r="16" fill="url(#sunGrad_${uid})" stroke="#b45309" stroke-width="1.8"/>
    `;
  } else if (type === 'partly') {
    bodySvg = `
      ${sunRays(24, 24, 21, 14)}
      <circle cx="24" cy="24" r="12" fill="url(#sunGrad_${uid})" stroke="#b45309" stroke-width="1.5"/>
      ${cloudPath('cloudLight', '#475569', 6, 10, 0.9)}
    `;
  } else if (type === 'cloudy') {
    bodySvg = `
      ${cloudPath('cloudDark', '#334155', 10, 2, 0.8)}
      ${cloudPath('cloudLight', '#475569', 0, 10, 0.95)}
    `;
  } else if (type === 'fog') {
    bodySvg = `
      ${cloudPath('cloudLight', '#64748b', 2, 2, 0.88)}
      <line x1="10" y1="46" x2="54" y2="46" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
      <line x1="16" y1="53" x2="48" y2="53" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
    `;
  } else if (type === 'rain') {
    bodySvg = `
      ${cloudPath('cloudDark', '#1e293b', 2, 0, 0.94)}
      <line x1="20" y1="45" x2="15" y2="56" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="31" y1="45" x2="26" y2="56" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="42" y1="45" x2="37" y2="56" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="51" y1="45" x2="46" y2="56" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
    `;
  } else if (type === 'snow') {
    bodySvg = `
      ${cloudPath('cloudLight', '#475569', 2, 0, 0.94)}
      <circle cx="20" cy="49" r="2.6" fill="#ffffff" stroke="#38bdf8" stroke-width="1.2"/>
      <circle cx="32" cy="54" r="2.6" fill="#ffffff" stroke="#38bdf8" stroke-width="1.2"/>
      <circle cx="44" cy="49" r="2.6" fill="#ffffff" stroke="#38bdf8" stroke-width="1.2"/>
      <circle cx="26" cy="58" r="2.2" fill="#ffffff" stroke="#38bdf8" stroke-width="1.2"/>
      <circle cx="39" cy="58" r="2.2" fill="#ffffff" stroke="#38bdf8" stroke-width="1.2"/>
    `;
  } else if (type === 'thunder') {
    bodySvg = `
      ${cloudPath('cloudDark', '#0f172a', 2, 0, 0.94)}
      <polygon points="34,36 24,49 32,49 27,61 43,45 34,45" fill="url(#boltGrad_${uid})" stroke="#92400e" stroke-width="1.2" stroke-linejoin="round"/>
      <line x1="18" y1="46" x2="14" y2="55" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="48" y1="46" x2="44" y2="55" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
    `;
  }

  return `<svg class="twc-icon" width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${defs}${bodySvg}</svg>`;
}

function getWeatherInfo(code) {
  if (code === 0) return { type: 'clear', label: 'Clear Sky' };
  if (code <= 2) return { type: 'partly', label: 'Partly Cloudy' };
  if (code === 3) return { type: 'cloudy', label: 'Mostly Cloudy' };
  if (code <= 48) return { type: 'fog', label: 'Fog / Mist' };
  if (code <= 67) return { type: 'rain', label: 'Rain' };
  if (code <= 77) return { type: 'snow', label: 'Snow' };
  if (code <= 82) return { type: 'rain', label: 'Showers' };
  if (code <= 99) return { type: 'thunder', label: 'Thunderstorm' };
  return { type: 'cloudy', label: 'Cloudy' };
}

// ==========================================
// 3. Weather Forecast Fetch (Open-Meteo API)
// ==========================================
async function fetchWeather() {
  const select = document.getElementById('city-select');
  const cityName = select.options[select.selectedIndex].text;
  const [lat, lon] = select.value.split(',');
  localStorage.setItem('selected_city_2002', select.value);

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    const current = getWeatherInfo(data.current.weather_code);
    const currentTemp = data.current.temperature_2m;
    const maxT = data.daily.temperature_2m_max[0];
    const minT = data.daily.temperature_2m_min[0];
    const maxRain = data.daily.precipitation_probability_max[0];

    document.getElementById('hero-icon').innerHTML = createRetroWeatherSvg(current.type, 56);
    document.getElementById('hero-title').textContent = `${cityName}: ${current.label}`;
    document.getElementById('hero-desc').innerHTML = `
      Currently <strong>${currentTemp}°C</strong>. Experience superior forecast accuracy with hourly updates!
    `;

    document.getElementById('hero-stats').innerHTML = `
      <div class="hero-stat-item">
        <div class="stat-label">Today's High</div>
        <div class="stat-price-red">${maxT}°C</div>
      </div>
      <div class="hero-stat-item">
        <div class="stat-label">Today's Low</div>
        <div class="stat-price-red">${minT}°C</div>
      </div>
      <div class="hero-stat-item">
        <div class="stat-label">Rain Chance</div>
        <div class="stat-price-red">${maxRain}%</div>
      </div>
    `;

    // Hourly Table
    const hourlyBody = document.querySelector('#hourly-table tbody');
    hourlyBody.innerHTML = '';
    const nowHour = new Date().getHours();

    for (let i = nowHour; i < nowHour + 24; i++) {
      if (!data.hourly.time[i]) break;
      const timeStr = data.hourly.time[i].split('T')[1];
      const temp = data.hourly.temperature_2m[i];
      const prob = data.hourly.precipitation_probability[i];
      const info = getWeatherInfo(data.hourly.weather_code[i]);

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${timeStr}</strong></td>
        <td><span class="condition-cell">${createRetroWeatherSvg(info.type, 21)} <span>${info.label}</span></span></td>
        <td>${temp}°C</td>
        <td class="blue-bold">${prob}%</td>
      `;
      hourlyBody.appendChild(tr);
    }

    // 7-Day Table
    const weeklyBody = document.querySelector('#weekly-table tbody');
    weeklyBody.innerHTML = '';
    const daysShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let i = 0; i < data.daily.time.length; i++) {
      const dObj = new Date(data.daily.time[i]);
      const dateStr = `${dObj.getMonth() + 1}/${dObj.getDate()} (${daysShort[dObj.getDay()]})`;
      const info = getWeatherInfo(data.daily.weather_code[i]);
      const dMax = data.daily.temperature_2m_max[i];
      const dMin = data.daily.temperature_2m_min[i];
      const dRain = data.daily.precipitation_probability_max[i];

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${dateStr}</strong></td>
        <td><span class="condition-cell">${createRetroWeatherSvg(info.type, 22)} <span>${info.label}</span></span></td>
        <td><span class="red-bold">${dMax}°C</span> / <span class="blue-bold">${dMin}°C</span></td>
        <td class="blue-bold">${dRain}%</td>
      `;
      weeklyBody.appendChild(tr);
    }
  } catch (err) {
    document.getElementById('hero-desc').textContent = 'Unable to load weather feed. Click Refresh Feed.';
  }
}

const savedCity = localStorage.getItem('selected_city_2002');
if (savedCity) {
  document.getElementById('city-select').value = savedCity;
}
document.getElementById('city-select').addEventListener('change', fetchWeather);
fetchWeather();

// ==========================================
// 4. MY★PORTAL Account + Supabase Task Manager
// ==========================================
// These are public browser credentials. Never put a service_role / sb_secret key here.
const SUPABASE_URL = 'https://dbjobpcxgdleavwusjxp.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_KJBOvcDlqE_jAGcdMtLzPQ__ML5D83H';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

let currentUser = null;
let lastLoadedUserId = null;
let portalLists = { urgent: [], later: [], place: [], book: [], watch: [] };

const authForm = document.getElementById('auth-form');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authStatus = document.getElementById('auth-status');
const authMessage = document.getElementById('auth-message');
const loginButton = document.getElementById('login-button');
const signupButton = document.getElementById('signup-button');
const logoutButton = document.getElementById('logout-button');

function setAuthMessage(message, isError = false) {
  authMessage.textContent = message;
  authMessage.classList.toggle('is-error', isError);
}

function setAuthUI(user) {
  currentUser = user;
  const loggedIn = Boolean(user);
  authStatus.textContent = loggedIn
    ? `SIGNED IN: ${user.email}`
    : 'Please log in to sync your lists.';
  authEmail.hidden = loggedIn;
  authPassword.hidden = loggedIn;
  loginButton.hidden = loggedIn;
  signupButton.hidden = loggedIn;
  logoutButton.hidden = !loggedIn;
  document.querySelectorAll('.task-entry-control').forEach(el => {
    el.disabled = !loggedIn;
  });
  if (!loggedIn) {
    portalLists = { urgent: [], later: [], place: [], book: [], watch: [] };
    renderLists();
    setAuthMessage('Log in or create an account to view and sync your personal lists.');
  }
}

async function migrateOldLocalTasks(user) {
  const migrationKey = `walmart_portal_migrated_${user.id}`;
  if (localStorage.getItem(migrationKey)) return;

  const oldData = localStorage.getItem('walmart_portal_lists');
  if (!oldData) {
    localStorage.setItem(migrationKey, 'yes');
    return;
  }

  try {
    const oldLists = JSON.parse(oldData);
    const rows = [];
    ['urgent', 'later', 'place'].forEach(category => {
      (Array.isArray(oldLists[category]) ? oldLists[category] : []).forEach(item => {
        if (item && typeof item.text === 'string' && item.text.trim()) {
          rows.push({
            user_id: user.id,
            category,
            text: item.text.trim(),
            done: Boolean(item.done)
          });
        }
      });
    });

    if (rows.length) {
      const { error } = await supabaseClient.from('portal_tasks').insert(rows);
      if (error) throw error;
    }
    localStorage.setItem(migrationKey, 'yes');
    setAuthMessage('Your previous browser lists have been imported to your account.');
  } catch (error) {
    console.error('Task migration failed:', error);
    setAuthMessage('Could not import your previous browser lists. Your cloud lists are still available.', true);
  }
}


async function loadLists(skipDayCheck = false) {
  if (!currentUser) return;
  const { data, error } = await supabaseClient
    .from('portal_tasks')
    .select('id, category, text, done, created_at, scheduled_at')
    .eq('user_id', currentUser.id)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Could not load tasks:', error);
    setAuthMessage(`Could not load your lists: ${error.message}`, true);
    return;
  }

  portalLists = { urgent: [], later: [], place: [], book: [], watch: [] };
  (data || []).forEach(item => {
    if (portalLists[item.category]) portalLists[item.category].push(item);
  });
  renderLists();

  if (!skipDayCheck) {
    await cleanupCompletedTodoOnNewDay(false);
  }
}

setInterval(() => {
  if (currentUser) {
    cleanupCompletedTodoOnNewDay(true);
  }
}, 60 * 1000);


function getLocalDayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

async function cleanupCompletedTodoOnNewDay(forceReload = false) {
  if (!currentUser) return;

  const todayKey = getLocalDayKey();
  const storageKey = `portal_todo_day_${currentUser.id}`;
  const lastDayKey = localStorage.getItem(storageKey);

  if (!lastDayKey) {
    localStorage.setItem(storageKey, todayKey);
    return;
  }

  if (lastDayKey !== todayKey) {
    localStorage.setItem(storageKey, todayKey);

    const hasDoneTodo = ['urgent', 'later'].some(cat =>
      (portalLists[cat] || []).some(item => item.done)
    );

    if (hasDoneTodo || forceReload) {
      const { error } = await supabaseClient
        .from('portal_tasks')
        .delete()
        .eq('user_id', currentUser.id)
        .in('category', ['urgent', 'later'])
        .eq('done', true);

      if (error) {
        console.error('Could not clean up completed tasks:', error);
        return;
      }
      await loadLists(true);
    }
  }
}


async function handleSignUp() {
  const email = authEmail.value.trim();
  const password = authPassword.value;
  if (!email || password.length < 6) {
    setAuthMessage('Enter a valid email and a password with at least 6 characters.', true);
    return;
  }

  signupButton.disabled = true;
  setAuthMessage('Creating your account...');
  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: window.location.origin + window.location.pathname }
  });
  signupButton.disabled = false;

  if (error) {
    setAuthMessage(error.message, true);
  } else if (data.session) {
    setAuthMessage('Account created! You are now logged in.');
  } else {
    setAuthMessage('Account created! Check your email and click the confirmation link, then return here and log in.');
  }
}

async function handleLogin(event) {
  event.preventDefault();
  const email = authEmail.value.trim();
  const password = authPassword.value;
  loginButton.disabled = true;
  setAuthMessage('Logging in...');

  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
  loginButton.disabled = false;
  if (error) setAuthMessage(error.message, true);
}

async function handleLogout() {
  const { error } = await supabaseClient.auth.signOut();
  if (error) setAuthMessage(error.message, true);
  else setAuthMessage('You have been logged out.');
}

async function onSignedIn(user) {
  if (!user) {
    lastLoadedUserId = null;
    setAuthUI(null);
    return;
  }
  if (lastLoadedUserId === user.id) return;
  lastLoadedUserId = user.id;
  setAuthUI(user);
  await migrateOldLocalTasks(user);
  await loadLists();
}

authForm.addEventListener('submit', handleLogin);
signupButton.addEventListener('click', handleSignUp);
logoutButton.addEventListener('click', handleLogout);

supabaseClient.auth.onAuthStateChange((event, session) => {
  const user = session?.user || null;
  // Defer database calls until after the auth callback completes.
  setTimeout(() => onSignedIn(user), 0);
});

async function saveLists() {
  // Task changes are written directly to Supabase by each action below.
}

function renderLists() {
  ['urgent', 'later', 'book', 'watch'].forEach(type => {
    const ul = document.getElementById(`${type}-list`);
    if (!ul) return;
    ul.innerHTML = '';

    const items = [...(portalLists[type] || [])];
    if (type === 'later') {
      items.sort((a, b) => {
        if (a.scheduled_at && b.scheduled_at) return new Date(a.scheduled_at) - new Date(b.scheduled_at);
        if (a.scheduled_at) return -1;
        if (b.scheduled_at) return 1;
        return new Date(a.created_at) - new Date(b.created_at);
      });
    }

    items.forEach(item => {
      const li = document.createElement('li');
      const dateLabel = type === 'later' && item.scheduled_at
        ? `<small class="scheduled-label">${formatScheduledDate(item.scheduled_at)}</small>`
        : '';
      li.innerHTML = `
        <label class="item-label">
          <input type="checkbox" ${item.done ? 'checked' : ''} onchange="toggleTask('${type}', '${item.id}')">
          <span class="${item.done ? 'done-item' : ''}">${escapeHtml(item.text)}${dateLabel}</span>
        </label>
        <button class="remove-link" onclick="deleteTask('${type}', '${item.id}')">[x]</button>
      `;
      ul.appendChild(li);
    });
  });

  const placeOl = document.getElementById('place-list');
  placeOl.innerHTML = '';
  portalLists.place.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="place-row">
        <a href="#" onclick="toggleTask('place', '${item.id}'); return false;" class="${item.done ? 'done-item' : ''}">${escapeHtml(item.text)}</a>
        <button class="remove-link" onclick="deleteTask('place', '${item.id}')">[x]</button>
      </div>
    `;
    placeOl.appendChild(li);
  });

  document.getElementById('count-urgent').textContent = `${portalLists.urgent.filter(i => !i.done).length} Items!`;
  document.getElementById('count-later').textContent = `${portalLists.later.filter(i => !i.done).length} Items!`;
  document.getElementById('count-place').textContent = `${portalLists.place.filter(i => !i.done).length} Spots!`;
}

function formatScheduledDate(value) {
  const date = new Date(value);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const month = date.toLocaleString('en-US', { month: 'short' });
  const day = String(date.getDate()).padStart(2, '0');
  const weekday = days[date.getDay()];
  const time = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
  return `${month} ${day} (${weekday}) · ${time}`;
}

async function addTask(type, customText = null) {
  if (!currentUser) {
    setAuthMessage('Please log in before adding a task.', true);
    return;
  }
  const input = document.getElementById(`${type}-input`);
  const text = customText !== null ? customText.trim() : input.value.trim();
  if (!text) return;

  const { error } = await supabaseClient.from('portal_tasks').insert({
    user_id: currentUser.id,
    category: type,
    text,
    done: false,
    scheduled_at: type === 'later' && customText === null ? getLaterScheduledAt() : null
  });
  if (error) {
    setAuthMessage(`Could not save task: ${error.message}`, true);
    return;
  }
  if (customText === null) input.value = '';
  await loadLists();
}

async function toggleTask(type, id) {
  if (!currentUser) return;
  const item = portalLists[type].find(task => task.id === id);
  if (!item) return;
  const { error } = await supabaseClient
    .from('portal_tasks')
    .update({ done: !item.done })
    .eq('id', id)
    .eq('user_id', currentUser.id);
  if (error) {
    setAuthMessage(`Could not update task: ${error.message}`, true);
    return;
  }
  await loadLists();
}

async function deleteTask(type, id) {
  if (!currentUser) return;
  const { error } = await supabaseClient
    .from('portal_tasks')
    .delete()
    .eq('id', id)
    .eq('user_id', currentUser.id);
  if (error) {
    setAuthMessage(`Could not delete task: ${error.message}`, true);
    return;
  }
  await loadLists();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

// ==========================================
// 5. Do Later date/time wheel selectors
// ==========================================
function setupLaterWheels() {
  const monthSelect = document.getElementById('later-month');
  const daySelect = document.getElementById('later-day');
  const weekdaySelect = document.getElementById('later-weekday');
  const timeSelect = document.getElementById('later-time');
  if (!monthSelect || !daySelect || !weekdaySelect || !timeSelect) return;

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  monthSelect.innerHTML = monthNames.map((name, index) => `<option value="${index}">${name}</option>`).join('');
  weekdaySelect.innerHTML = weekdays.map(name => `<option>${name}</option>`).join('');
  timeSelect.innerHTML = Array.from({ length: 48 }, (_, i) => {
    const hour = String(Math.floor(i / 2)).padStart(2, '0');
    const minute = i % 2 ? '30' : '00';
    return `<option value="${hour}:${minute}">${hour}:${minute}</option>`;
  }).join('');

  const now = new Date();
  const defaultDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  monthSelect.value = String(defaultDate.getMonth());
  timeSelect.value = '09:00';
  updateDayOptions(defaultDate.getDate());

  function updateDayOptions(preferredDay) {
    const month = Number(monthSelect.value);
    const year = new Date().getFullYear();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const previous = Number(daySelect.value) || preferredDay || 1;
    daySelect.innerHTML = Array.from({ length: daysInMonth }, (_, i) => `<option value="${i + 1}">${String(i + 1).padStart(2, '0')}</option>`).join('');
    daySelect.value = String(Math.min(previous, daysInMonth));
    updateWeekday();
  }

  function updateWeekday() {
    const now = new Date();
    let year = now.getFullYear();
    const [hour, minute] = (timeSelect.value || '09:00').split(':').map(Number);
    let date = new Date(year, Number(monthSelect.value), Number(daySelect.value), hour, minute);
    if (date < now) {
      year += 1;
      date = new Date(year, Number(monthSelect.value), Number(daySelect.value), hour, minute);
    }
    weekdaySelect.value = weekdays[date.getDay()];
  }

  monthSelect.addEventListener('change', () => updateDayOptions());
  daySelect.addEventListener('change', updateWeekday);
  timeSelect.addEventListener('change', updateWeekday);
  updateWeekday();
}

function getLaterScheduledAt() {
  const month = Number(document.getElementById('later-month').value);
  const day = Number(document.getElementById('later-day').value);
  const [hour, minute] = document.getElementById('later-time').value.split(':').map(Number);
  const now = new Date();
  let year = now.getFullYear();
  let scheduled = new Date(year, month, day, hour, minute, 0, 0);
  // Month/day selections that have already passed are scheduled for next year.
  if (scheduled < now) {
    year += 1;
    scheduled = new Date(year, month, day, hour, minute, 0, 0);
  }
  return scheduled.toISOString();
}

setupLaterWheels();

document.getElementById('quick-add-form').addEventListener('submit', e => {
  e.preventDefault();
  const cat = document.getElementById('quick-category').value;
  const qInput = document.getElementById('quick-input');
  if (!qInput.value.trim()) return;
  addTask(cat, qInput.value);
  qInput.value = '';
});

['urgent', 'later', 'place', 'book', 'watch'].forEach(type => {
  document.getElementById(`${type}-input`).addEventListener('keypress', e => {
    if (e.key === 'Enter') addTask(type);
  });
});

// Start with empty lists until Supabase confirms an authenticated user.
setAuthUI(null);
supabaseClient.auth.getSession().then(({ data, error }) => {
  if (error) {
    setAuthMessage(`Could not check login status: ${error.message}`, true);
    return;
  }
  onSignedIn(data.session?.user || null);
});

// ==========================================
// 6. iMac G3 OLED Pet (Multi-Expression, Teary, Auto Mood & 3-Color Shell)
// ==========================================
(function initG3Pet() {
  const screenEl = document.getElementById('pet-screen');
  const leftEyeEl = document.getElementById('pet-eye-left');
  const rightEyeEl = document.getElementById('pet-eye-right');
  const mouthEl = document.getElementById('pet-mouth');
  const moodBtn = document.getElementById('pet-mood-btn');
  const moodLabel = document.getElementById('pet-mood-label');
  const hintLabel = document.getElementById('pet-action-hint');


  // スマホ限定：横画面フルスクリーンペットモード（ボタン非表示・回転で自動切替）
  const wideBtn = document.getElementById('pet-wide-btn');

  function setPetFullscreen(active) {
    if (window.innerWidth > 900) {
      document.body.classList.remove('pet-fullscreen-active');
      return;
    }
    document.body.classList.toggle('pet-fullscreen-active', active);
  }

  if (wideBtn) {
    wideBtn.addEventListener('click', () => {
      setPetFullscreen(true);
    });
  }

  // 縦向きのままWIDEで開いたとき用の保険（ダブルタップで解除）
  screenEl.addEventListener('dblclick', () => {
    if (document.body.classList.contains('pet-fullscreen-active') && window.innerWidth <= window.innerHeight) {
      setPetFullscreen(false);
    }
  });

  // スマホを横向きにしたら自動で全画面化、縦向きに戻したら自動解除
  function syncLandscapePetMode() {
    if (window.innerWidth > 900) {
      document.body.classList.remove('pet-fullscreen-active');
      return;
    }
    const isLandscape = window.innerWidth > window.innerHeight;
    setPetFullscreen(isLandscape);
  }

  window.addEventListener('resize', syncLandscapePetMode);
  window.addEventListener('orientationchange', syncLandscapePetMode);
  syncLandscapePetMode();

  // 3色フレーム切替用
  const petBoxEl = document.getElementById('pet-sec');
  const petHeaderEl = document.getElementById('pet-box-header');
  const shellButtons = document.querySelectorAll('[data-pet-shell]');
  const shellClasses = ['color-yellow', 'color-pink', 'color-graphite'];

  if (!screenEl || !leftEyeEl || !rightEyeEl || !mouthEl) return;

  // 基本5表情 + パーツ組み合わせ3表情 = 全8パターン
  // SMILE / SAD / PLEADING は表情が崩れないよう canBlink: false
  const moods = [
    { name: 'COOL / CHILL', eye: 'face/eye.png', mouth: 'face/mouth.png', canBlink: true, teary: false },
    { name: 'SMILE :)', eye: 'face/smileeye.png', mouth: 'face/smilemouth.png', canBlink: false, teary: false },
    { name: 'MUHIHI >:3', eye: 'face/muhihieye.png', mouth: 'face/muhihimouth.png', canBlink: true, teary: false },
    { name: 'ANGRY >:(', eye: 'face/angryeye.png', mouth: 'face/angrymouth.png', canBlink: true, teary: false },
    { name: 'SAD :(', eye: 'face/sadeye.png', mouth: 'face/sadmouth.png', canBlink: false, teary: true },
    { name: 'SMUG / SLY', eye: 'face/muhihieye.png', mouth: 'face/smilemouth.png', canBlink: true, teary: false },
    { name: 'TSUNDERE', eye: 'face/angryeye.png', mouth: 'face/smilemouth.png', canBlink: true, teary: false },
    { name: 'PLEADING', eye: 'face/sadeye.png', mouth: 'face/mouth.png', canBlink: false, teary: true }
  ];

  // 画像プリロード
  [
    'face/eye.png', 'face/closeeye.png', 'face/mouth.png',
    'face/angryeye.png', 'face/angrymouth.png',
    'face/muhihieye.png', 'face/muhihimouth.png',
    'face/sadeye.png', 'face/sadmouth.png',
    'face/smileeye.png', 'face/smilemouth.png'
  ].forEach(src => {
    const img = new Image();
    img.src = src;
  });

  // フレーム色切替処理
  function applyShellColor(shellClass, titleLabel) {
    if (!petBoxEl || !shellClasses.includes(shellClass)) return;
    petBoxEl.classList.remove(...shellClasses);
    petBoxEl.classList.add(shellClass);
    if (petHeaderEl && titleLabel) {
      petHeaderEl.textContent = `G3 PET MONITOR ★ ${titleLabel}`;
    }
    localStorage.setItem('g3_pet_shell_3colors', JSON.stringify({ shellClass, titleLabel }));
  }

  shellButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyShellColor(btn.dataset.petShell, btn.dataset.petTitle);
    });
  });

  const savedShell = localStorage.getItem('g3_pet_shell_3colors');
  if (savedShell) {
    try {
      const parsed = JSON.parse(savedShell);
      applyShellColor(parsed.shellClass, parsed.titleLabel);
    } catch (_) {}
  }

  // 表情・瞬き処理
  let moodIndex = 0;
  let isBlinking = false;

  function applyMood(idx) {
    moodIndex = (idx + moods.length) % moods.length;
    const current = moods[moodIndex];
    leftEyeEl.src = current.eye;
    rightEyeEl.src = current.eye;
    mouthEl.src = current.mouth;
    screenEl.classList.toggle('is-teary', Boolean(current.teary));
    if (moodLabel) moodLabel.textContent = `MOOD: ${current.name}`;
  }

  function blinkOnce(callback) {
    const current = moods[moodIndex];
    if (isBlinking) return;

    if (!current.canBlink) {
      if (typeof callback === 'function') callback();
      return;
    }

    isBlinking = true;
    leftEyeEl.src = 'face/closeeye.png';
    rightEyeEl.src = 'face/closeeye.png';

    setTimeout(() => {
      const latest = moods[moodIndex];
      leftEyeEl.src = latest.eye;
      rightEyeEl.src = latest.eye;
      isBlinking = false;
      if (typeof callback === 'function') callback();
    }, 130);
  }

  function scheduleRandomBlink() {
    const delay = 2200 + Math.random() * 3200;
    setTimeout(() => {
      blinkOnce();
      scheduleRandomBlink();
    }, delay);
  }

  function scheduleRandomMood() {
    const delay = 8000 + Math.random() * 8000;
    setTimeout(() => {
      let nextIdx = Math.floor(Math.random() * moods.length);
      if (nextIdx === moodIndex) nextIdx = (moodIndex + 1) % moods.length;
      blinkOnce(() => applyMood(nextIdx));
      scheduleRandomMood();
    }, delay);
  }

  // Web Audio API でレトロな「ピョイッ♪」音を鳴らす（音声ファイル不要）
  let audioCtx = null;
  function playPyoiSound() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      // ピッチを素早くグイッと上げて「ピョイッ」感を出す
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.085);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.14);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.16);
    } catch (_) {}
  }

  // 画面内にハートをランダムな位置・個数・タイミングでぷわーんっと浮かせる
  function spawnFloatingHearts() {
    const heartChars = ['♥', '♡', '♥', '♡'];
    const count = 3 + Math.floor(Math.random() * 3); // 3〜5個ランダム

    for (let i = 0; i < count; i++) {
      const delay = i * 70 + Math.random() * 140; // 少しバラバラな間隔で出現
      const leftPercent = 18 + Math.random() * 64; // 画面横幅の18%〜82%の間でランダム
      const char = heartChars[Math.floor(Math.random() * heartChars.length)];

      setTimeout(() => {
        const heart = document.createElement('span');
        heart.className = 'pet-floating-heart';
        heart.textContent = char;
        heart.style.left = `${leftPercent.toFixed(1)}%`;

        // 粒ごとにほんの少しサイズや傾きもランダムに
        const scale = (0.8 + Math.random() * 0.45).toFixed(2);
        const tilt = ((Math.random() - 0.5) * 24).toFixed(1);
        heart.style.setProperty('--heart-scale', scale);
        heart.style.setProperty('--heart-tilt', `${tilt}deg`);

        screenEl.appendChild(heart);

        setTimeout(() => {
          heart.remove();
        }, 1150);
      }, delay);
    }
  }
  // 画面クリックでなでなで反応（ハート＋ピョイッ音＋表情変化）
  screenEl.addEventListener('click', () => {
    playPyoiSound();
    spawnFloatingHearts();

    screenEl.classList.add('pet-squish');
    setTimeout(() => screenEl.classList.remove('pet-squish'), 180);

    const targetMood = moodIndex === 1 ? 2 : 1;
    blinkOnce(() => {
      applyMood(targetMood);
      if (hintLabel) {
        hintLabel.textContent = targetMood === 1 ? 'Happy!' : 'Muhihi!';
        setTimeout(() => { hintLabel.textContent = '(Click screen!)'; }, 1100);
      }
    });
  });

  // MOODボタンで順番に切り替え
  if (moodBtn) {
    moodBtn.addEventListener('click', () => {
      blinkOnce(() => applyMood(moodIndex + 1));
    });
  }

  applyMood(0);
  scheduleRandomBlink();
  scheduleRandomMood();
})();

// ==========================================
// 7. Train Status Monitor (ODPT API)
// ==========================================
(function initTrainStatusMonitor() {
  const ODPT_CONSUMER_KEY = 'waxpvxu1xhaogp4h2fqofip394cinnxq94bxnl8h63k2sf3nnqm75imklo7xkc59';
  const PLACEHOLDER_KEY = 'YOUR_ODPT_CONSUMER_KEY';
  const tickerEl = document.getElementById('train-ticker');
  if (!tickerEl) return;

  const WATCH_LINES = [
    {
      key: 'tozai',
      operator: 'odpt.Operator:TokyoMetro',
      railway: 'odpt.Railway:TokyoMetro.Tozai',
      label: 'Tozai Line',
      cssClass: 'train-line-tozai'
    },
    {
      key: 'seibu',
      operator: 'odpt.Operator:Seibu',
      railway: 'odpt.Railway:Seibu.Ikebukuro',
      label: 'Seibu Ikebukuro Line',
      cssClass: 'train-line-seibu'
    },
    {
      key: 'marunouchi',
      operator: 'odpt.Operator:TokyoMetro',
      railway: 'odpt.Railway:TokyoMetro.Marunouchi',
      label: 'Marunouchi Line',
      cssClass: 'train-line-marunouchi'
    }
  ];

  function detectIssueType(textJa = '', statusText = '') {
    const combined = `${statusText} ${textJa}`;
    if (!combined.trim()) return null;
    if (/運休|運転見合わせ|見合わせ|suspend/i.test(combined)) return 'SUSPENDED';
    if (/遅延|遅れ|ダイヤ乱れ|delay/i.test(combined)) return 'DELAY';
    if (/平常|おおむね平常|通常通り|normal/i.test(combined)) return null;
    return 'INFO';
  }

  function renderTrainTicker(alerts) {
    tickerEl.classList.remove('is-static');

    if (!alerts.length) {
      tickerEl.innerHTML = `<span class="train-line-usual">★ ALL LINES USUAL — Tozai, Seibu Ikebukuro &amp; Marunouchi running normally ★</span>`;
      return;
    }

    const parts = alerts.map(item => {
      const stateWord = item.issueType === 'SUSPENDED' ? 'SUSPENDED!' : 'DELAY!';
      return `<span class="${item.cssClass}">▲ ${item.label} ${stateWord}</span>`;
    });

    tickerEl.innerHTML = parts.join(' &nbsp;/&nbsp; ');
  }

  async function fetchOperatorTrainInfo(operator) {
    const url = `https://api.odpt.org/api/v4/odpt:TrainInformation?odpt:operator=${encodeURIComponent(operator)}&acl:consumerKey=${encodeURIComponent(ODPT_CONSUMER_KEY)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`ODPT HTTP ${res.status}`);
    return res.json();
  }

  async function updateTrainStatus() {
    if (!ODPT_CONSUMER_KEY || ODPT_CONSUMER_KEY === PLACEHOLDER_KEY) {
      tickerEl.classList.add('is-static');
      tickerEl.innerHTML = `<span class="train-line-tozai">Tozai</span> / <span class="train-line-seibu">Seibu Ikebukuro</span> / <span class="train-line-marunouchi">Marunouchi</span>: Set ODPT key`;
      return;
    }

    try {
      const [metroList, seibuList] = await Promise.all([
        fetchOperatorTrainInfo('odpt.Operator:TokyoMetro'),
        fetchOperatorTrainInfo('odpt.Operator:Seibu')
      ]);

      const allRecords = [...(Array.isArray(metroList) ? metroList : []), ...(Array.isArray(seibuList) ? seibuList : [])];
      const alerts = [];

      WATCH_LINES.forEach(line => {
        const matched = allRecords.find(rec => rec['odpt:railway'] === line.railway);
        if (!matched) return;

        const textJa =
          (typeof matched['odpt:trainInformationText'] === 'object' && matched['odpt:trainInformationText']?.ja) ||
          (typeof matched['odpt:trainInformationText'] === 'string' && matched['odpt:trainInformationText']) ||
          '';
        const statusText =
          (typeof matched['odpt:trainInformationStatus'] === 'object' && matched['odpt:trainInformationStatus']?.ja) ||
          (typeof matched['odpt:trainInformationStatus'] === 'string' && matched['odpt:trainInformationStatus']) ||
          '';

        const issueType = detectIssueType(textJa, statusText);
        if (issueType) {
          alerts.push({ ...line, issueType });
        }
      });

      renderTrainTicker(alerts);
    } catch (err) {
      console.error('Train status fetch error:', err);
      tickerEl.classList.add('is-static');
      tickerEl.textContent = 'Train feed unavailable';
    }
  }

  updateTrainStatus();
  setInterval(updateTrainStatus, 2 * 60 * 1000);
})();
