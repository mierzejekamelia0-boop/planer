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

    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.innerHTML = `
      <div class="exercise-top">
        <div>
          <div class="exercise-name">${ex.name}</div>
          <div class="exercise-meta">${ex.sets} serie × ${ex.reps}</div>
        </div>
        <button class="demo-btn" onclick="toggleDemo('demo_${exIdx}', 'stage_${exIdx}', '${ex.anim}')">🧊 Pokaz 3D</button>
      </div>
      <div class="demo-panel" id="demo_${exIdx}">
        <div class="svg-stage" id="stage_${exIdx}" style="height:220px;"></div>
        <div class="demo-cue">💡 ${ex.cue}</div>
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

function toggleDemo(panelId, stageId, animType) {
  const panel = document.getElementById(panelId);
  const isOpening = !panel.classList.contains('open');
  panel.classList.toggle('open');
  if (isOpening) {
    mount3DExercise(stageId, animType);
  } else {
    destroy3DScene(stageId);
  }
}
