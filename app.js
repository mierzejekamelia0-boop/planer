const SUPABASE_URL = 'https://pkscgpwfinesbjsgdhxi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_aiL7kGQK34KpUB5GjSF56g_NEGHlblj';

const sbClient = (window.supabase && SUPABASE_URL.startsWith('http'))
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const todayKey = new Date().toISOString().split('T')[0];
let selectedDay = new Date().getDay();
let habitFilter = 'all';
let selectedHeatmapKey = todayKey;
let isRegisterMode = false;
let currentUser = null;

const DEFAULT_MEASUREMENTS = [
  { date: '2026-11-01', weight: 97.5, waist: null, hips: null, thigh: null },
  { date: '2026-11-15', weight: 97.0, waist: null, hips: null, thigh: null }
];

function getDefaultState() {
  return {
    habits: DEFAULT_HABITS,
    logs: {},
    goalWeight: 60,
    measurements: DEFAULT_MEASUREMENTS
  };
}

let state = JSON.parse(localStorage.getItem('ritualFitState')) || getDefaultState();
if (!state.goalWeight) state.goalWeight = 60;
if (!Array.isArray(state.measurements)) state.measurements = DEFAULT_MEASUREMENTS;

async function syncStateToCloud() {
  if (!sbClient || !currentUser) return;
  try {
    await sbClient
      .from('user_states')
      .upsert({
        user_id: currentUser.id,
        state_data: state,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
  } catch (_) {}
}

async function loadStateFromCloud(userId) {
  if (!sbClient || !userId) return;
  try {
    const { data, error } = await sbClient
      .from('user_states')
      .select('state_data')
      .eq('user_id', userId)
      .maybeSingle();

    if (!error && data && data.state_data && Object.keys(data.state_data).length > 0) {
      state = {
        ...getDefaultState(),
        ...data.state_data
      };
      if (!state.goalWeight) state.goalWeight = 60;
      if (!Array.isArray(state.measurements)) state.measurements = DEFAULT_MEASUREMENTS;
      localStorage.setItem('ritualFitState', JSON.stringify(state));
    } else {
      await syncStateToCloud();
    }
  } catch (_) {}
}

function saveState() {
  localStorage.setItem('ritualFitState', JSON.stringify(state));
  syncStateToCloud();
}

function toggleAuthMode() {
  isRegisterMode = !isRegisterMode;
  document.getElementById('authError').textContent = '';
  document.getElementById('authTitle').textContent = isRegisterMode ? 'Załóż konto w Ritual & Fit' : 'Zaloguj się do Ritual & Fit';
  document.getElementById('authSubmitBtn').textContent = isRegisterMode ? 'Utwórz konto' : 'Zaloguj się';
  document.getElementById('authSwitchBtn').textContent = isRegisterMode
    ? 'Masz już konto? Zaloguj się'
    : 'Nie masz jeszcze konta? Załóż konto';
}

document.getElementById('authForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = document.getElementById('authError');
  errEl.textContent = '';

  if (!sbClient) {
    errEl.textContent = 'Uzupełnij SUPABASE_URL oraz SUPABASE_ANON_KEY w app.js.';
    return;
  }

  const email = document.getElementById('authEmail').value.trim();
  const password = document.getElementById('authPassword').value;
  const submitBtn = document.getElementById('authSubmitBtn');
  submitBtn.disabled = true;

  try {
    if (isRegisterMode) {
      const { data, error } = await sbClient.auth.signUp({ email, password });
      if (error) throw error;
      if (data.session) {
        await handleSession(data.session);
      } else {
        errEl.style.color = '#6ee7b7';
        errEl.textContent = 'Konto utworzone! Sprawdź skrzynkę e-mail (jeśli włączono potwierdzanie) i zaloguj się.';
      }
    } else {
      const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await handleSession(data.session);
    }
  } catch (err) {
    errEl.style.color = '#fda4af';
    errEl.textContent = err.message || 'Błąd logowania lub rejestracji.';
  } finally {
    submitBtn.disabled = false;
  }
});

async function logoutUser() {
  if (!sbClient) return;
  await sbClient.auth.signOut();
  currentUser = null;
  document.getElementById('userBar').style.display = 'none';
  document.getElementById('authOverlay').classList.add('visible');
}

async function handleSession(session) {
  const overlay = document.getElementById('authOverlay');
  const userBar = document.getElementById('userBar');
  const emailLabel = document.getElementById('userEmailLabel');

  if (!sbClient) {
    overlay.classList.remove('visible');
    renderAllViews();
    return;
  }

  if (session && session.user) {
    currentUser = session.user;
    overlay.classList.remove('visible');
    userBar.style.display = 'flex';
    emailLabel.textContent = currentUser.email;
    await loadStateFromCloud(currentUser.id);
    renderAllViews();
  } else {
    currentUser = null;
    userBar.style.display = 'none';
    overlay.classList.add('visible');
  }
}

function getTodayLog() {
  if (!state.logs[todayKey]) {
    state.logs[todayKey] = { completedHabits: [], workoutDone: false, sets: {}, setDetails: {} };
  }
  if (!state.logs[todayKey].sets) state.logs[todayKey].sets = {};
  if (!state.logs[todayKey].setDetails) state.logs[todayKey].setDetails = {};
  return state.logs[todayKey];
}

function usesWeight(ex) {
  if (typeof ex.hasWeight === 'boolean') return ex.hasWeight;
  const n = (ex.name || '').toLowerCase();
  const nonWeightedKeywords = [
    'rower', 'bieżni', 'wioślarz', 'ergometr', 'spacer', 'rozciąganie',
    'plank', 'deska', 'dead bug', 'martwy robak', 'crunches', 'spięcia', 'jednonóż na macie'
  ];
  return !nonWeightedKeywords.some(kw => n.includes(kw));
}

function getPreviousExerciseLog(setKey) {
  const pastDates = Object.keys(state.logs)
    .filter(d => d < todayKey)
    .sort((a, b) => b.localeCompare(a));

  for (const dateStr of pastDates) {
    const pastLog = state.logs[dateStr];
    if (!pastLog) continue;
    const details = pastLog.setDetails && pastLog.setDetails[setKey];
    const doneSets = pastLog.sets && pastLog.sets[setKey];
    const hasDetails = details && Object.values(details).some(v => v && (v.weight !== '' || v.reps !== ''));
    if (hasDetails || (doneSets && doneSets.length > 0)) {
      return { date: dateStr, details: details || {}, doneSets: doneSets || [] };
    }
  }
  return null;
}

function renderDateHeader() {
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  document.getElementById('todayDateLabel').textContent = new Date().toLocaleDateString('pl-PL', options);
}

function calculateStreak() {
  let streak = 0;
  const d = new Date();
  for (let i = 0; i < 365; i++) {
    const key = d.toISOString().split('T')[0];
    const log = state.logs[key];
    const hasAny = log && (log.completedHabits.length > 0 || log.workoutDone);
    if (hasAny) {
      streak++;
    } else if (i > 0) {
      break;
    }
    d.setDate(d.getDate() - 1);
  }
  document.getElementById('streakCount').textContent = streak;
  document.getElementById('statStreak').textContent = streak;
}

function setHabitFilter(filterName, btnEl) {
  habitFilter = filterName;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderHabits();
}

function createHabitElement(habit, isDone) {
  const item = document.createElement('div');
  item.className = `habit-item ${isDone ? 'done' : ''}`;
  item.innerHTML = `
    <div class="habit-left" onclick="toggleHabit('${habit.id}')">
      <div class="checkbox">
        ${isDone ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#052e16" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
      </div>
      <span class="habit-text">${habit.text}${habit.isWorkoutLink ? '<span class="habit-badge">Auto z treningu</span>' : ''}</span>
    </div>
    ${!habit.isWorkoutLink ? `<button type="button" class="delete-btn" onclick="deleteHabit('${habit.id}')" title="Usuń">✕</button>` : ''}
  `;
  return item;
}

function renderHabits() {
  const log = getTodayLog();
  const morningEl = document.getElementById('morningHabitsList');
  const eveningEl = document.getElementById('eveningHabitsList');
  const morningSection = document.getElementById('morningSection');
  const eveningSection = document.getElementById('eveningSection');

  morningEl.innerHTML = '';
  eveningEl.innerHTML = '';

  morningSection.style.display = habitFilter === 'evening' ? 'none' : 'block';
  eveningSection.style.display = habitFilter === 'morning' ? 'none' : 'block';

  let morningTotal = 0;
  let morningDone = 0;
  let eveningTotal = 0;
  let eveningDone = 0;

  state.habits.forEach(habit => {
    const isDone = log.completedHabits.includes(habit.id);
    if (habit.period === 'evening') {
      eveningTotal++;
      if (isDone) eveningDone++;
      eveningEl.appendChild(createHabitElement(habit, isDone));
    } else {
      morningTotal++;
      if (isDone) morningDone++;
      morningEl.appendChild(createHabitElement(habit, isDone));
    }
  });

  document.getElementById('morningCounter').textContent = `${morningDone}/${morningTotal}`;
  document.getElementById('eveningCounter').textContent = `${eveningDone}/${eveningTotal}`;

  const eveningSummaryEl = document.getElementById('eveningSummary');
  const eveningLeft = eveningTotal - eveningDone;
  if (eveningTotal === 0) {
    eveningSummaryEl.textContent = 'Brak nawyków wieczornych.';
    eveningSummaryEl.className = 'evening-summary';
  } else if (eveningLeft === 0) {
    eveningSummaryEl.textContent = '🌙 Wieczorna pielęgnacja i regeneracja w 100% odhaczone!';
    eveningSummaryEl.className = 'evening-summary ready';
  } else {
    eveningSummaryEl.textContent = `🌙 Wieczór przed snem: pozostało ${eveningLeft} z ${eveningTotal} kroków.`;
    eveningSummaryEl.className = 'evening-summary';
  }

  const total = state.habits.length;
  const doneCount = log.completedHabits.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  document.getElementById('progressText').textContent = `${doneCount} / ${total} (${pct}%)`;
  document.getElementById('progressBar').style.width = `${pct}%`;

  calculateStreak();
  renderStats();
}

function toggleHabit(id) {
  const log = getTodayLog();
  const idx = log.completedHabits.indexOf(id);
  if (idx > -1) {
    log.completedHabits.splice(idx, 1);
  } else {
    log.completedHabits.push(id);
  }
  saveState();
  renderHabits();
}

function deleteHabit(id) {
  state.habits = state.habits.filter(h => h.id !== id);
  saveState();
  renderHabits();
}

document.getElementById('addHabitForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('newHabitInput');
  const period = document.getElementById('newHabitPeriod').value;
  if (!input.value.trim()) return;
  state.habits.push({
    id: 'h_' + Date.now(),
    text: input.value.trim(),
    period
  });
  input.value = '';
  saveState();
  renderHabits();
});

function renderDayPills() {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const container = document.getElementById('dayPills');
  container.innerHTML = '';
  order.forEach(dayIdx => {
    const btn = document.createElement('button');
    btn.className = `day-pill ${selectedDay === dayIdx ? 'active' : ''}`;
    btn.textContent = WORKOUT_PLAN[dayIdx].dayName;
    btn.onclick = () => {
      selectedDay = dayIdx;
      renderDayPills();
      renderWorkout();
    };
    container.appendChild(btn);
  });
}

function updateSetDetail(setKey, setNum, field, val) {
  const log = getTodayLog();
  if (!log.setDetails[setKey]) log.setDetails[setKey] = {};
  if (!log.setDetails[setKey][setNum]) log.setDetails[setKey][setNum] = { weight: '', reps: '' };
  log.setDetails[setKey][setNum][field] = val;
  saveState();
}

function renderWorkout() {
  const plan = WORKOUT_PLAN[selectedDay];
  const log = getTodayLog();
  document.getElementById('workoutTitle').textContent = plan.title;
  document.getElementById('workoutSubtitle').textContent = plan.subtitle;

  const list = document.getElementById('exercisesList');
  list.innerHTML = '';

  plan.exercises.forEach((ex, exIdx) => {
    const setKey = `${selectedDay}_${exIdx}`;
    const completedSets = log.sets[setKey] || [];
    const currentDetails = log.setDetails[setKey] || {};
    const prevLog = getPreviousExerciseLog(setKey);
    const showWeight = usesWeight(ex);

    let prevBadgeHtml = '';
    if (prevLog) {
      const summaryParts = [];
      for (let s = 1; s <= ex.sets; s++) {
        const d = prevLog.details[s];
        if (d && (d.weight || d.reps)) {
          const wStr = showWeight && d.weight ? `${d.weight} kg` : '';
          const rStr = d.reps ? (showWeight && wStr ? `× ${d.reps}` : `${d.reps}`) : '';
          summaryParts.push(`S${s}: ${wStr} ${rStr}`.trim());
        }
      }
      if (summaryParts.length > 0) {
        prevBadgeHtml = `<div class="prev-perf-badge">📊 <b>Ostatnio (${prevLog.date}):</b> ${summaryParts.join(' • ')}</div>`;
      } else {
        prevBadgeHtml = `<div class="prev-perf-badge">📊 <b>Ostatnio (${prevLog.date}):</b> zaliczone ${prevLog.doneSets.length}/${ex.sets} serii</div>`;
      }
    }

    let setsHtml = '<div class="sets-table">';
    for (let s = 1; s <= ex.sets; s++) {
      const isDone = completedSets.includes(s);
      const curSet = currentDetails[s] || { weight: '', reps: '' };
      const prevSet = (prevLog && prevLog.details && prevLog.details[s]) || { weight: '', reps: '' };
      const weightPlaceholder = prevSet.weight || 'kg';
      const repsPlaceholder = prevSet.reps || ex.reps;

      const weightInputHtml = showWeight ? `
          <div class="set-input-wrap">
            <input type="number" step="0.5" min="0" max="500"
              value="${curSet.weight}"
              placeholder="${weightPlaceholder}"
              aria-label="Ciężar seria ${s}"
              onchange="updateSetDetail('${setKey}', ${s}, 'weight', this.value)" />
            <span>kg</span>
          </div>` : '';

      setsHtml += `
        <div class="set-log-row ${showWeight ? '' : 'no-weight'} ${isDone ? 'done' : ''}">
          <span class="set-label">Seria ${s}</span>
          ${weightInputHtml}
          <div class="set-input-wrap">
            <input type="number" step="1" min="0" max="3600"
              value="${curSet.reps}"
              placeholder="${repsPlaceholder}"
              aria-label="Powtórzenia lub czas seria ${s}"
              onchange="updateSetDetail('${setKey}', ${s}, 'reps', this.value)" />
            <span>${showWeight ? 'powt.' : 'wynik'}</span>
          </div>
          <button type="button" class="set-check-btn ${isDone ? 'completed' : ''}" onclick="toggleSet('${setKey}', ${s})">
            ${isDone ? '✓' : '○'}
          </button>
        </div>
      `;
    }
    setsHtml += '</div>';

    let stepsHtml = '';
    if (ex.steps && ex.steps.length > 0) {
      stepsHtml = `<div class="demo-steps">`;
      ex.steps.forEach((step, idx) => {
        stepsHtml += `<div class="step-item"><b>${idx + 1}.</b> ${step}</div>`;
      });
      stepsHtml += `</div>`;
    }

    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.innerHTML = `
      <div class="exercise-top">
        <div>
          <div class="exercise-name">${ex.name}</div>
          <div class="exercise-meta">${ex.sets} serie × ${ex.reps} • Zaliczono: ${completedSets.length}/${ex.sets}</div>
        </div>
        <button type="button" class="demo-btn" onclick="toggleDemo('demo_${exIdx}')">🔍 Biomechanika 3D</button>
      </div>
      ${prevBadgeHtml}
      <div class="demo-panel" id="demo_${exIdx}">
        <div class="svg-stage">
          <img src="${ex.img}" alt="Model Biomechaniczny 3D" onerror="this.src='fallback_3d.png'; this.onerror=null;" />
        </div>
        <div class="blueprint-meta">
          <div class="meta-row"><span>Główne zaangażowanie:</span> <span>${ex.target || 'm. zaangażowane'}</span></div>
          <div class="meta-row"><span>Wymagany kąt/ruch:</span> <span>${ex.angle || 'Ruch w płaszczyźnie anatomicznej'}</span></div>
        </div>
        <div class="demo-cue">💡 <b>Zasada:</b> ${ex.cue}</div>
        ${stepsHtml}
      </div>
      ${setsHtml}
    `;
    list.appendChild(card);
  });

  const finishBtn = document.getElementById('finishWorkoutBtn');
  if (log.workoutDone) {
    finishBtn.className = 'finish-workout-btn done';
    finishBtn.textContent = 'Trening zaliczony na dzisiaj ✓';
  } else {
    finishBtn.className = 'finish-workout-btn';
    finishBtn.textContent = 'Zakończ dzisiejszy trening ✓';
  }
}

function toggleDemo(id) {
  document.getElementById(id).classList.toggle('open');
}

function toggleSet(setKey, setNum) {
  const log = getTodayLog();
  if (!log.sets[setKey]) log.sets[setKey] = [];
  const idx = log.sets[setKey].indexOf(setNum);
  if (idx > -1) {
    log.sets[setKey].splice(idx, 1);
  } else {
    log.sets[setKey].push(setNum);
    startTimer(90);
  }
  saveState();
  renderWorkout();
}

function toggleWorkoutComplete() {
  const log = getTodayLog();
  log.workoutDone = !log.workoutDone;
  const workoutHabit = state.habits.find(h => h.isWorkoutLink);
  if (workoutHabit) {
    const idx = log.completedHabits.indexOf(workoutHabit.id);
    if (log.workoutDone && idx === -1) {
      log.completedHabits.push(workoutHabit.id);
    } else if (!log.workoutDone && idx > -1) {
      log.completedHabits.splice(idx, 1);
    }
  }
  saveState();
  renderWorkout();
  renderHabits();
}

/* Timer & Alert */
let timerInterval = null;
let secondsLeft = 0;
let isTimerPaused = false;

function playTimerAlert() {
  if (navigator.vibrate) {
    navigator.vibrate([250, 120, 250, 120, 400]);
  }
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.62);
  } catch (_) {}
}

function runTimerTick() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (isTimerPaused) return;
    secondsLeft--;
    updateTimerDisplay();
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      secondsLeft = 0;
      updateTimerDisplay();
      playTimerAlert();
    }
  }, 1000);
}

function startTimer(sec) {
  isTimerPaused = false;
  secondsLeft = sec;
  document.getElementById('timerPauseBtn').textContent = '❚❚';
  document.getElementById('timerBar').classList.add('visible');
  updateTimerDisplay();
  runTimerTick();
}

function togglePauseTimer() {
  if (secondsLeft <= 0) return;
  isTimerPaused = !isTimerPaused;
  document.getElementById('timerPauseBtn').textContent = isTimerPaused ? '▶' : '❚❚';
}

function updateTimerDisplay() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const s = String(secondsLeft % 60).padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(timerInterval);
  isTimerPaused = false;
  document.getElementById('timerBar').classList.remove('visible');
}

/* Weight & Measurements */
function getSortedMeasurements() {
  return [...state.measurements].sort((a, b) => a.date.localeCompare(b.date));
}

function updateGoalWeight(val) {
  const parsed = parseFloat(val);
  if (!isNaN(parsed) && parsed >= 35 && parsed <= 250) {
    state.goalWeight = parsed;
    saveState();
    renderMeasurements();
  }
}

function renderWeightChart(sorted) {
  const box = document.getElementById('weightChartBox');
  const deltaEl = document.getElementById('weightTrendDelta');

  if (sorted.length < 2) {
    box.innerHTML = '<p class="empty-hint">Dodaj co najmniej dwa pomiary wagi, aby zobaczyć linię trendu.</p>';
    deltaEl.textContent = sorted.length === 1 ? `Start: ${sorted[0].weight.toFixed(1)} kg` : 'Brak danych';
    return;
  }

  const firstW = sorted[0].weight;
  const lastW = sorted[sorted.length - 1].weight;
  const diff = (lastW - firstW).toFixed(1);
  deltaEl.textContent = `${diff > 0 ? '+' : ''}${diff} kg od pierwszego wpisu`;

  const width = 380;
  const height = 145;
  const padX = 28;
  const padY = 20;

  const weights = sorted.map(m => m.weight);
  const minW = Math.min(...weights, state.goalWeight) - 0.8;
  const maxW = Math.max(...weights) + 0.8;
  const spanW = maxW - minW || 1;

  const points = sorted.map((m, idx) => {
    const x = padX + (idx / (sorted.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (m.weight - minW) / spanW) * (height - padY * 2);
    return { x, y, weight: m.weight, date: m.date.slice(5) };
  });

  const goalY = padY + (1 - (state.goalWeight - minW) / spanW) * (height - padY * 2);
  const polylinePts = points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dotsSvg = points.map(p => `
    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#f43f5e" />
    <text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="700">${p.weight.toFixed(1)}</text>
    <text x="${p.x.toFixed(1)}" y="${height - 4}" text-anchor="middle" fill="#94a3b8" font-size="8.5">${p.date}</text>
  `).join('');

  box.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Wykres trendu wagi">
      <line x1="${padX}" y1="${goalY.toFixed(1)}" x2="${width - padX}" y2="${goalY.toFixed(1)}" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4 4" />
      <text x="${width - padX}" y="${(goalY - 4).toFixed(1)}" text-anchor="end" fill="#6ee7b7" font-size="8.5">Cel ${state.goalWeight.toFixed(1)} kg</text>
      <polyline fill="none" stroke="#fb7185" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${polylinePts}" />
      ${dotsSvg}
    </svg>
  `;
}

function renderMeasurements() {
  const goalInput = document.getElementById('goalWeightInput');
  if (goalInput) goalInput.value = state.goalWeight;
  document.getElementById('weightGoalBadge').textContent = `Cel: ${Number(state.goalWeight).toFixed(1)} kg`;

  const dateInput = document.getElementById('measDate');
  if (dateInput && !dateInput.value) dateInput.value = todayKey;

  const sorted = getSortedMeasurements();
  const latest = sorted[sorted.length - 1];
  const startW = sorted[0] ? sorted[0].weight : null;

  if (latest) {
    document.getElementById('currentWeightVal').textContent = `${latest.weight.toFixed(1)} kg`;
    const left = Math.max(0, latest.weight - state.goalWeight);
    document.getElementById('remainingWeightVal').textContent = left > 0 ? `${left.toFixed(1)} kg` : 'Cel osiągnięty!';

    const totalToLose = startW && startW > state.goalWeight ? startW - state.goalWeight : 0;
    let pct = 0;
    if (latest.weight <= state.goalWeight) {
      pct = 100;
    } else if (totalToLose > 0 && startW) {
      pct = Math.min(100, Math.max(0, Math.round(((startW - latest.weight) / totalToLose) * 100)));
    }
    document.getElementById('weightProgressBar').style.width = `${pct}%`;
  } else {
    document.getElementById('currentWeightVal').textContent = '— kg';
    document.getElementById('remainingWeightVal').textContent = '— kg';
    document.getElementById('weightProgressBar').style.width = '0%';
  }

  renderWeightChart(sorted);

  const histEl = document.getElementById('measurementsHistoryList');
  histEl.innerHTML = '';

  [...sorted].reverse().forEach((m, revIdx) => {
    const originalIdx = sorted.length - 1 - revIdx;
    const parts = [];
    if (m.waist) parts.push(`Talia: ${m.waist} cm`);
    if (m.hips) parts.push(`Biodra: ${m.hips} cm`);
    if (m.thigh) parts.push(`Udo: ${m.thigh} cm`);

    const row = document.createElement('div');
    row.className = 'history-item';
    row.innerHTML = `
      <div>
        <div class="history-date">${m.date}</div>
        <div class="history-weight">${Number(m.weight).toFixed(1)} kg</div>
        ${parts.length ? `<div class="history-subs">${parts.join(' • ')}</div>` : ''}
      </div>
      <button type="button" class="delete-btn" onclick="deleteMeasurement('${m.date}', ${originalIdx})" title="Usuń">✕</button>
    `;
    histEl.appendChild(row);
  });
}

function deleteMeasurement(dateStr, indexInSorted) {
  const sorted = getSortedMeasurements();
  const target = sorted[indexInSorted];
  if (!target) return;
  state.measurements = state.measurements.filter(m => !(m.date === target.date && m.weight === target.weight));
  saveState();
  renderMeasurements();
}

document.getElementById('measurementForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const dateVal = document.getElementById('measDate').value || todayKey;
  const weightVal = parseFloat(document.getElementById('measWeight').value);
  if (isNaN(weightVal)) return;

  const waistVal = parseFloat(document.getElementById('measWaist').value);
  const hipsVal = parseFloat(document.getElementById('measHips').value);
  const thighVal = parseFloat(document.getElementById('measThigh').value);

  const entry = {
    date: dateVal,
    weight: weightVal,
    waist: !isNaN(waistVal) ? waistVal : null,
    hips: !isNaN(hipsVal) ? hipsVal : null,
    thigh: !isNaN(thighVal) ? thighVal : null
  };

  const existingIdx = state.measurements.findIndex(m => m.date === dateVal);
  if (existingIdx > -1) {
    state.measurements[existingIdx] = entry;
  } else {
    state.measurements.push(entry);
  }

  document.getElementById('measWeight').value = '';
  document.getElementById('measWaist').value = '';
  document.getElementById('measHips').value = '';
  document.getElementById('measThigh').value = '';

  saveState();
  renderMeasurements();
});

/* Stats & Chain Heatmap */
function renderDayDetail(key) {
  const detailEl = document.getElementById('selectedDayDetail');
  const log = state.logs[key];
  if (!log) {
    detailEl.textContent = `${key}: brak odnotowanych nawyków ani treningu.`;
    return;
  }
  const hCount = (log.completedHabits || []).length;
  const wText = log.workoutDone ? 'Trening ukończony ✓' : 'Brak zaliczonego treningu';
  detailEl.textContent = `${key}: odhaczone nawyki ${hCount}/${state.habits.length} • ${wText}.`;
}

function renderStats() {
  let totalWorkouts = 0;
  Object.values(state.logs).forEach(l => {
    if (l.workoutDone) totalWorkouts++;
  });
  document.getElementById('statWorkouts').textContent = totalWorkouts;

  const grid = document.getElementById('heatmapGrid');
  grid.innerHTML = '';
  const d = new Date();
  d.setDate(d.getDate() - 27);

  for (let i = 0; i < 28; i++) {
    const key = d.toISOString().split('T')[0];
    const log = state.logs[key];
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = `heat-cell ${selectedHeatmapKey === key ? 'selected-day' : ''}`;
    cell.textContent = d.getDate();

    if (log) {
      const ratio = state.habits.length ? log.completedHabits.length / state.habits.length : 0;
      if (ratio >= 0.8 || log.workoutDone) cell.classList.add('heat-lvl-3');
      else if (ratio >= 0.4) cell.classList.add('heat-lvl-2');
      else if (ratio > 0) cell.classList.add('heat-lvl-1');
    }

    cell.onclick = () => {
      selectedHeatmapKey = key;
      renderStats();
    };

    grid.appendChild(cell);
    d.setDate(d.getDate() + 1);
  }

  renderDayDetail(selectedHeatmapKey);
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ritual-fit-backup-${todayKey}.json`;
  a.click();
}

function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      state = JSON.parse(ev.target.result);
      if (!state.goalWeight) state.goalWeight = 60;
      if (!Array.isArray(state.measurements)) state.measurements = DEFAULT_MEASUREMENTS;
      saveState();
      renderAllViews();
      alert('Kopia zapasowa została przywrócona!');
    } catch {
      alert('Nieprawidłowy plik kopii zapasowej.');
    }
  };
  reader.readAsText(file);
}

function switchTab(tabName, btnEl) {
  document.querySelectorAll('.tab-view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');
  btnEl.classList.add('active');
  if (tabName === 'measurements') renderMeasurements();
}

function renderAllViews() {
  renderDateHeader();
  renderHabits();
  renderDayPills();
  renderWorkout();
  renderMeasurements();
}

renderAllViews();

if (sbClient) {
  sbClient.auth.getSession().then(({ data: { session } }) => handleSession(session));
  sbClient.auth.onAuthStateChange((_event, session) => {
    handleSession(session);
  });
} else {
  document.getElementById('authOverlay').classList.add('visible');
}
