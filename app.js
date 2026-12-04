/**
 * app.js
 * Main application controller.
 * Handles state, events, and orchestrates the agent simulation flow.
 *
 * ── State ──────────────────────────────────────────────────────
 *   speed      : 'slow' | 'normal' | 'fast'
 *   showSteps  : boolean
 *   isRunning  : boolean
 *
 * ── API hook ──────────────────────────────────────────────────
 *   To connect a real backend, replace the getMockSteps() call in
 *   startGeneration() with fetchSteps() (implementation below).
 * ──────────────────────────────────────────────────────────────
 */

/* ----------------------------------------------------------------
   APP STATE
   ---------------------------------------------------------------- */
const state = {
  speed:     'normal',   // 'slow' | 'normal' | 'fast'
  showSteps: true,
  isRunning: false,
};

/** Multiplier applied to every delay. Lower = faster. */
const SPEED_MULTIPLIER = { slow: 1.8, normal: 1.0, fast: 0.35 };

/* ----------------------------------------------------------------
   EXAMPLE PROMPTS
   ---------------------------------------------------------------- */
const EXAMPLE_PROMPTS = [
  'Write a marketing strategy for a sustainable fashion startup',
  'Explain quantum computing and its business applications',
  'Create a 30-day social media plan for a fitness coach',
  'Analyse pros and cons of remote work for tech companies',
  'Write a pitch deck outline for an AI-powered healthcare app',
];

/* ----------------------------------------------------------------
   INIT — runs after DOM is ready
   ---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  buildChips();
  buildAgentsList();
  buildTimeline();
  attachEventListeners();
});

/* ----------------------------------------------------------------
   DOM BUILDERS
   ---------------------------------------------------------------- */

function buildChips() {
  const container = document.getElementById('chips');
  EXAMPLE_PROMPTS.forEach(prompt => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.textContent = prompt.length > 44 ? prompt.slice(0, 41) + '…' : prompt;
    chip.title = prompt;
    chip.addEventListener('click', () => {
      document.getElementById('prompt').value = prompt;
      document.getElementById('prompt').focus();
    });
    container.appendChild(chip);
  });
}

function buildAgentsList() {
  const container = document.getElementById('agents-list');
  AGENTS.forEach(agent => {
    const item = document.createElement('div');
    item.className = 'agent-item';
    item.innerHTML = `
      <div class="agent-dot" style="background:${agent.color}"></div>
      <span class="agent-name">${agent.name}</span>
      <span class="agent-role">${agent.role.split(' ')[0]}s</span>
    `;
    container.appendChild(item);
  });
}

function buildTimeline() {
  const container = document.getElementById('timeline-steps');
  AGENTS.forEach(agent => {
    const step = document.createElement('div');
    step.className = 't-step';
    step.id = 'tstep-' + agent.id;
    step.innerHTML = `
      <div class="t-dot" id="tdot-${agent.id}">${agent.emoji}</div>
      <div class="t-label">${agent.name}</div>
    `;
    container.appendChild(step);
  });
}

/* ----------------------------------------------------------------
   EVENT LISTENERS
   ---------------------------------------------------------------- */

function attachEventListeners() {
  // Generate button
  document.getElementById('btn-gen').addEventListener('click', startGeneration);

  // Textarea — submit on Ctrl/Cmd + Enter
  document.getElementById('prompt').addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') startGeneration();
  });

  // Toggle show/hide steps
  document.getElementById('toggle-steps').addEventListener('click', toggleSteps);

  // Speed buttons
  document.querySelectorAll('.speed-btn').forEach(btn => {
    btn.addEventListener('click', () => setSpeed(btn.dataset.speed, btn));
  });
}

/* ----------------------------------------------------------------
   CONTROLS
   ---------------------------------------------------------------- */

function toggleSteps() {
  state.showSteps = !state.showSteps;
  const toggle = document.getElementById('toggle-steps');
  toggle.classList.toggle('on', state.showSteps);

  // Show / hide intermediate messages (not the final card)
  document.querySelectorAll('.msg:not(.msg-final)').forEach(msg => {
    msg.style.display = state.showSteps ? '' : 'none';
  });
}

function setSpeed(newSpeed, btnEl) {
  state.speed = newSpeed;
  document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

/* ----------------------------------------------------------------
   GENERATION FLOW
   ---------------------------------------------------------------- */

async function startGeneration() {
  const prompt = document.getElementById('prompt').value.trim();

  if (!prompt) {
    showToast('Please enter a prompt first!');
    return;
  }

  if (state.isRunning) {
    showToast('Team is still working — please wait.');
    return;
  }

  // ── Setup ──────────────────────────────────────────────────
  state.isRunning = true;
  setButtonLoading(true);
  clearChat();
  showTimeline();
  showLiveIndicator(true);
  timelineReset();

  const spd   = SPEED_MULTIPLIER[state.speed];
  const steps = getMockSteps(prompt);   // ← swap for fetchSteps(prompt) when backend ready

  // ── Process each agent step ────────────────────────────────
  for (let i = 0; i < steps.length; i++) {
    const step  = steps[i];
    const agent = AGENTS.find(a => a.id === step.agent);
    if (!agent) continue;

    const isFinal  = step.agent === 'final';
    const isHidden = !state.showSteps && !isFinal;

    // 1. Activate timeline
    timelineActivate(agent.id);

    // 2. Show typing indicator
    const typingEl = createTypingMessage(agent, isHidden);
    await sleep(1600 * spd);
    typingEl.remove();

    // 3. Render message
    if (isFinal) {
      await renderFinalCard(agent, step.content, spd);
    } else {
      const bubbleId = `bubble-${i}`;
      const bubbleEl = createAgentMessage(agent, bubbleId, isHidden);
      await typeText(bubbleEl, step.content, 12 * spd);
    }

    // 4. Mark timeline done
    timelineDone(agent.id);
    await sleep(350 * spd);
  }

  // ── Done ──────────────────────────────────────────────────
  showLiveIndicator(false);
  state.isRunning = false;
  setButtonLoading(false);
  scrollChat();
}

/* ----------------------------------------------------------------
   FINAL CARD RENDER
   ---------------------------------------------------------------- */

async function renderFinalCard(agent, content, spd) {
  const { contentEl } = createFinalCard(agent);

  // Wire up action buttons
  document.getElementById('btn-copy').addEventListener('click', () => {
    const text = document.getElementById('final-content')?.innerText ?? '';
    navigator.clipboard.writeText(text)
      .then(() => showToast('Copied to clipboard!'))
      .catch(() => showToast('Clipboard not available in this context.'));
  });

  document.getElementById('btn-pdf').addEventListener('click', () => {
    showToast('PDF export ready — connect backend to activate.');
  });

  document.getElementById('btn-regen').addEventListener('click', () => {
    if (!state.isRunning) startGeneration();
    else showToast('Team is still working…');
  });

  await typeText(contentEl, content, 13 * spd);
}

/* ----------------------------------------------------------------
   API (REAL BACKEND)
   Replace getMockSteps() with this function when your backend is up.
   ---------------------------------------------------------------- */

/**
 * Fetches steps from your real API endpoint.
 * @param {string} prompt
 * @returns {Promise<Array<{agent: string, content: string}>>}
 */
async function fetchSteps(prompt) {
  const res = await fetch('/generate', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ prompt }),
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  // Expected: { steps: [{ agent, content }, ...] }
  if (!data.steps || !Array.isArray(data.steps)) {
    throw new Error('Unexpected API response shape.');
  }

  return data.steps;
}

/* ----------------------------------------------------------------
   UI HELPERS (app-level)
   ---------------------------------------------------------------- */

function setButtonLoading(loading) {
  const btn = document.getElementById('btn-gen');
  btn.disabled = loading;
  btn.innerHTML = loading
    ? '<span class="btn-icon">⏳</span><span class="btn-text">Team is working…</span>'
    : '<span class="btn-icon">🚀</span><span class="btn-text">Launch the Team</span>';
}

function clearChat() {
  const chat = document.getElementById('chat');
  chat.innerHTML = '';
}

function showTimeline() {
  document.getElementById('timeline').style.display = 'block';
}

function showLiveIndicator(visible) {
  const el = document.getElementById('live-ind');
  if (visible) el.classList.add('visible');
  else         el.classList.remove('visible');
}
