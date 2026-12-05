const todayKey = new Date().toISOString().split('T')[0];
let selectedDay = new Date().getDay();

let state = JSON.parse(localStorage.getItem('ritualFitState')) || {
  habits: DEFAULT_HABITS,
  logs: {},
};

function saveState() {
  localStorage.setItem('ritualFitState', JSON.stringify(state));
}

function getTodayLog() {
  if (!state.logs[todayKey]) {
    state.logs[todayKey] = { completedHabits: [], workoutDone: false, sets: {} };
  }
  return state.logs[todayKey];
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

function renderHabits() {
  const log = getTodayLog();
  const morningEl = document.getElementById('morningHabitsList');
  const eveningEl = document.getElementById('eveningHabitsList');
  morningEl.innerHTML = '';
  eveningEl.innerHTML = '';

  state.habits.forEach(habit => {
    const isDone = log.completedHabits.includes(habit.id);
    const item = document.createElement('div');
    item.className = `habit-item ${isDone ? 'done' : ''}`;
    item.innerHTML = `
      <div class="habit-left" onclick="toggleHabit('${habit.id}')">
        <div class="checkbox">
          ${isDone ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#052e16" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
        </div>
        <span class="habit-text">${habit.text}${habit.isWorkoutLink ? '<span class="habit-badge">Auto z treningu</span>' : ''}</span>
      </div>
      ${!habit.isWorkoutLink ? `<button class="delete-btn" onclick="deleteHabit('${habit.id}')" title="Usuń">✕</button>` : ''}
    `;
    if (habit.period === 'evening') {
      eveningEl.appendChild(item);
    } else {
      morningEl.appendChild(item);
    }
  });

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
    let setsHtml = '';
    for (let s = 1; s <= ex.sets; s++) {
      const isDone = completedSets.includes(s);
      setsHtml += `<button class="set-btn ${isDone ? 'completed' : ''}" onclick="toggleSet('${setKey}', ${s})">${isDone ? '✓' : s}</button>`;
    }

    // Jeśli ćwiczenie ma szczegółowe kroki (Checklistę), generujemy listę punktowaną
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
          <div class="exercise-meta">${ex.sets} serie × ${ex.reps}</div>
        </div>
        <button class="demo-btn" onclick="toggleDemo('demo_${exIdx}')">🔍 Biomechanika 3D</button>
      </div>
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
      <div class="sets-row">${setsHtml}</div>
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

/* Timer */
let timerInterval = null;
let secondsLeft = 0;

function startTimer(sec) {
  clearInterval(timerInterval);
  secondsLeft = sec;
  document.getElementById('timerBar').classList.add('visible');
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    secondsLeft--;
    updateTimerDisplay();
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const s = String(secondsLeft % 60).padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;
}

function stopTimer() {
  clearInterval(timerInterval);
  document.getElementById('timerBar').classList.remove('visible');
}

/* Stats & Heatmap */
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
    const cell = document.createElement('div');
    cell.className = 'heat-cell';
    cell.textContent = d.getDate();

    if (log) {
      const ratio = state.habits.length ? log.completedHabits.length / state.habits.length : 0;
      if (ratio >= 0.8 || log.workoutDone) cell.classList.add('heat-lvl-3');
      else if (ratio >= 0.4) cell.classList.add('heat-lvl-2');
      else if (ratio > 0) cell.classList.add('heat-lvl-1');
    }
    grid.appendChild(cell);
    d.setDate(d.getDate() + 1);
  }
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
      saveState();
      renderHabits();
      renderWorkout();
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
}

renderDateHeader();
renderHabits();
renderDayPills();
renderWorkout();
