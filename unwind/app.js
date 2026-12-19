'use strict';

const byId = id => document.getElementById(id);
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const duration = seconds => seconds % 60 ? `${seconds} sec` : `${seconds / 60} min`;
const timestamp = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');

const theme = byId('theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', dark);
  theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  theme.innerHTML = icon(dark ? 'sun' : 'moon');
}
setTheme(systemDark.matches);
theme.onclick = () => setTheme(document.documentElement.dataset.theme !== 'dark');

byId('about').onclick = () => byId('help').showModal();
byId('help').querySelector('button').onclick = () => byId('help').close();

for (const routine of routines) {
  const button = document.createElement('button');
  const seconds = routine.steps.reduce((sum, step) => sum + step[1], 0);
  button.className = 'routine ' + routine.scene;
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = `
    <span class="routine-title">${routine.name}</span>
    <span class="meta">${icon('time')}${duration(seconds)}<i></i>${routine.steps.length} steps</span>
    <span class="play">${icon('play')}</span>
    <svg class="grain" aria-hidden="true"><rect width="100%" height="100%" filter="url(#paper)"/></svg>`;
  button.onclick = () => openPractice(routine);
  byId('routines').append(button);
}

// Work with simple keyboard spellings, including "childs pose" and "cat cow".
const normalize = value => value.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const categories = {Breathing: 'wind', Relaxation: 'lotus', Movement: 'stretch'};
const library = Object.entries(exercises).map(([id, exercise]) => {
  const {name, category, seconds, keywords} = exercise;
  const button = document.createElement('button');
  button.className = 'exercise';
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = `
    <span class="badge ${categories[category]}">${icon(categories[category])}</span>
    <span class="exercise-title">${name}</span>
    <span class="length">${duration(seconds)}</span>${icon('angle')}`;
  button.onclick = () => openPractice({name: 'Individual practice', steps: [[id, seconds]]});
  byId('exercises').append(button);
  return {button, category, text: normalize([name, category, keywords].join(' '))};
});

const search = byId('search');
const filters = [...document.querySelectorAll('.filters button')];
function browse() {
  const words = normalize(search.value).split(' ');
  const selected = filters.find(button => button.getAttribute('aria-pressed') === 'true');
  let count = 0;
  for (const item of library) {
    const matches = (selected === filters[0] || selected.textContent === item.category)
      && words.every(word => item.text.includes(word));
    item.button.hidden = !matches;
    if (matches) count++;
  }
  byId('clear').hidden = !search.value;
  byId('empty').hidden = count !== 0;
  byId('results').textContent = count + (count === 1 ? ' exercise' : ' exercises') + ' found';
}
search.oninput = browse;
byId('clear').onclick = () => {
  search.value = '';
  browse();
  search.focus();
};
for (const button of filters) {
  button.onclick = () => {
    filters.forEach(filter => filter.setAttribute('aria-pressed', filter === button));
    browse();
  };
}
byId('clear-filters').onclick = () => {
  search.value = '';
  filters[0].click();
  search.focus();
};
browse();

const player = byId('player');
const toggle = byId('toggle');
const skip = byId('skip');
const restart = byId('restart');
let session, index, remaining, state, deadline, interval;
let screenLock;

// A silent step change is easy to miss if the phone goes to sleep.
// Continue normally if the browser or power-saving mode declines the lock.
async function syncScreen() {
  if (!navigator.wakeLock) return;
  if (state !== 'running' || document.hidden) {
    const held = screenLock;
    screenLock = null;
    if (held) await held.release().catch(() => {});
    return;
  }
  if (screenLock && !screenLock.released) return;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (state !== 'running' || document.hidden || (screenLock && !screenLock.released)) {
      await lock.release();
    } else {
      screenLock = lock;
    }
  } catch { /* The timer works without a wake lock. */ }
}

function openPractice(practice) {
  session = practice;
  reset();
  player.showModal();
  player.scrollTop = 0;
}

function reset() {
  clearInterval(interval);
  index = 0;
  remaining = session.steps[0][1] * 1000;
  state = 'ready';
  renderStep();
}

function paintTime() {
  const text = timestamp(Math.ceil(remaining / 1000));
  if (byId('clock').textContent !== text) byId('clock').textContent = text;
  const fraction = remaining / (session.steps[index][1] * 1000);
  byId('arc').style.strokeDashoffset = 100 * (1 - fraction);
}

function setButton(button, label, symbol) {
  button.querySelector('use').setAttribute('href', '#' + symbol);
  button.querySelector('span').textContent = label;
}

function renderState() {
  syncScreen();
  const running = state === 'running';
  const finished = state === 'finished';
  const actions = {ready: 'Start', running: 'Pause', paused: 'Resume', finished: 'Start again'};
  setButton(toggle, actions[state], running ? 'pause' : 'play');
  byId('phase').textContent = {ready: 'Ready', running: 'Remaining', paused: 'Paused', finished: 'Finished'}[state];
  byId('announcement').textContent = [
    byId('practice-name').textContent, byId('step-title').textContent, byId('phase').textContent
  ].join('. ');
  if (finished && (document.activeElement === skip || document.activeElement === restart)) toggle.focus();
  restart.hidden = skip.hidden = finished;
  paintTime();
}

function renderStep() {
  const {name, steps} = session;
  const exercise = exercises[steps[index][0]];
  const finished = state === 'finished';
  const isRoutine = steps.length > 1;
  const last = index === steps.length - 1;
  const info = isRoutine && !finished ? ` · Step ${index + 1} of ${steps.length}` : '';
  byId('practice-name').textContent = name + info;
  byId('segments').replaceChildren(...steps.map((step, i) => {
    const segment = document.createElement('span');
    if (i <= index || finished) segment.className = 'filled';
    return segment;
  }));
  byId('segments').hidden = !isRoutine;
  byId('step-title').textContent = finished ? 'Practice complete' : exercise.name;
  byId('instructions').replaceChildren(...exercise.cues.map(cue => {
    const item = document.createElement('li');
    item.textContent = cue;
    return item;
  }));
  byId('instructions').hidden = finished;
  setButton(skip, last ? 'Finish' : 'Skip', last ? 'check' : 'next');
  byId('up-next').textContent = finished ? 'Take a moment before you move on.'
    : last ? 'Pause or finish whenever you like.'
    : `Up next · ${exercises[steps[index + 1][0]].name}`;
  renderState();
}

function finish() {
  clearInterval(interval);
  state = 'finished';
  remaining = 0;
  renderStep();
}

// Carry elapsed time across boundaries, even if the browser suspended callbacks.
function tick() {
  if (state !== 'running') return;
  const now = Date.now();
  const previous = index;
  while (now >= deadline) {
    if (index === session.steps.length - 1) return finish();
    index++;
    deadline += session.steps[index][1] * 1000;
  }
  remaining = deadline - now;
  if (previous !== index) renderStep();
  else paintTime();
}

toggle.onclick = () => {
  if (state === 'running') {
    tick();
    if (state === 'finished') return;
    clearInterval(interval);
    state = 'paused';
  } else {
    if (state === 'finished') reset();
    state = 'running';
    deadline = Date.now() + remaining;
    interval = setInterval(tick, 200);
  }
  renderState();
};
skip.onclick = () => {
  if (index === session.steps.length - 1) return finish();
  index++;
  remaining = session.steps[index][1] * 1000;
  if (state === 'running') deadline = Date.now() + remaining;
  renderStep();
};
restart.onclick = reset;
byId('close').onclick = () => player.close();
player.onclose = () => {
  clearInterval(interval);
  state = 'closed';
  syncScreen();
};
document.addEventListener('visibilitychange', () => {
  tick();
  syncScreen();
});
window.addEventListener('pageshow', tick);
