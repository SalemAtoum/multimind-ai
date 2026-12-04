/**
 * ui.js
 * Pure UI helper functions — DOM building, animations, notifications.
 * No business logic here; keep it presentation-only.
 */

/* ----------------------------------------------------------------
   TOAST NOTIFICATION
   ---------------------------------------------------------------- */

/**
 * Show a temporary toast message at the bottom-right of the screen.
 * @param {string} message
 * @param {number} [duration=2200] - ms before auto-removal
 */
function showToast(message, duration = 2200) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), duration);
}

/* ----------------------------------------------------------------
   TYPING ANIMATION
   ---------------------------------------------------------------- */

/**
 * Types text character-by-character into a DOM element.
 * Scrolls the chat container after every batch of characters.
 *
 * @param {HTMLElement} el       - Target element to type into
 * @param {string}      text     - Full text to type
 * @param {number}      delay    - ms per character (scaled by speed)
 * @returns {Promise<void>}
 */
async function typeText(el, text, delay) {
  const chat = document.getElementById('chat');
  const lines = text.split('\n');
  let raw = '';   // raw text accumulator

  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    const isLast = li === lines.length - 1;

    for (let ci = 0; ci < line.length; ci++) {
      raw += line[ci];
      const isLastChar = isLast && ci === line.length - 1;

      // Show typed content with blinking cursor unless finished
      el.innerHTML = formatContent(raw) + (isLastChar ? '' : '<span class="cursor">▋</span>');

      // Scroll every 4 chars to keep output in view
      if (ci % 4 === 0) {
        chat.scrollTop = chat.scrollHeight;
      }

      await sleep(delay);
    }

    raw += '\n';
    await sleep(delay * 4);   // brief pause at line-breaks for readability
  }

  // Final render without cursor
  el.innerHTML = formatContent(text);
  chat.scrollTop = chat.scrollHeight;
}

/* ----------------------------------------------------------------
   CONTENT FORMATTING
   ---------------------------------------------------------------- */

/**
 * Converts plain text with markdown-lite syntax to safe HTML.
 * Supported: **bold**, line-breaks, horizontal rules.
 *
 * @param {string} text
 * @returns {string} HTML string
 */
function formatContent(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^---$/gm, '<hr style="border:none;border-top:1px solid #ffffff18;margin:12px 0">')
    .replace(/\n/g, '<br>');
}

/* ----------------------------------------------------------------
   MESSAGE BUILDERS
   ---------------------------------------------------------------- */

/**
 * Creates and appends a typing-indicator message row to the chat.
 * @param {Object} agent - Agent config object from AGENTS array
 * @param {boolean} hidden - Whether to hide the element initially
 * @returns {HTMLElement} The created element
 */
function createTypingMessage(agent, hidden) {
  const el = document.createElement('div');
  el.className = 'msg';
  el.id = 'typing-msg';
  if (hidden) el.style.display = 'none';

  el.innerHTML = `
    <div class="msg-header">
      <div class="msg-avatar"
           style="background:${agent.color}22; border:1px solid ${agent.color}44">
        ${agent.emoji}
      </div>
      <div>
        <div class="msg-name" style="color:${agent.color}">${agent.name} Agent</div>
        <div class="msg-subtitle">${agent.role}…</div>
      </div>
    </div>
    <div class="typing-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;

  document.getElementById('chat').appendChild(el);
  scrollChat();
  return el;
}

/**
 * Creates and appends a regular agent message row to the chat.
 * @param {Object} agent   - Agent config object
 * @param {string} bubbleId - Unique id for the inner bubble element
 * @param {boolean} hidden  - Whether to hide the element initially
 * @returns {HTMLElement} The bubble element (where text will be typed)
 */
function createAgentMessage(agent, bubbleId, hidden) {
  const wrap = document.createElement('div');
  wrap.className = 'msg';
  if (hidden) wrap.style.display = 'none';

  wrap.innerHTML = `
    <div class="msg-header">
      <div class="msg-avatar"
           style="background:${agent.color}22; border:1px solid ${agent.color}44">
        ${agent.emoji}
      </div>
      <div>
        <div class="msg-name" style="color:${agent.color}">${agent.name} Agent</div>
        <div class="msg-subtitle">${agent.role}</div>
      </div>
    </div>
    <div class="msg-bubble ${agent.cls}" id="${bubbleId}"></div>
  `;

  document.getElementById('chat').appendChild(wrap);
  scrollChat();
  return document.getElementById(bubbleId);
}

/**
 * Creates and appends the special Final Output card to the chat.
 * @param {Object} agent - Final agent config
 * @returns {{ wrap: HTMLElement, contentEl: HTMLElement }}
 */
function createFinalCard(agent) {
  const wrap = document.createElement('div');
  wrap.className = 'msg msg-final';

  wrap.innerHTML = `
    <div class="msg-header">
      <div class="msg-avatar"
           style="background:${agent.color}22; border:1px solid ${agent.color}44">
        ${agent.emoji}
      </div>
      <div>
        <div class="msg-name" style="color:${agent.color}">${agent.name} Agent</div>
        <div class="msg-subtitle">${agent.role}</div>
      </div>
    </div>
    <div class="final-card">
      <div class="final-card-header">
        <div class="final-badge">⭐ Final Deliverable</div>
        <div class="final-actions">
          <button class="action-btn" id="btn-copy">📋 Copy</button>
          <button class="action-btn" id="btn-pdf">⬇️ PDF</button>
          <button class="action-btn" id="btn-regen">🔄 Regenerate</button>
        </div>
      </div>
      <div class="final-content" id="final-content"></div>
    </div>
  `;

  document.getElementById('chat').appendChild(wrap);
  scrollChat();

  return {
    wrap,
    contentEl: document.getElementById('final-content'),
  };
}

/* ----------------------------------------------------------------
   TIMELINE HELPERS
   ---------------------------------------------------------------- */

/**
 * Sets a timeline step to "active" state.
 * @param {string} agentId
 */
function timelineActivate(agentId) {
  const step = document.getElementById('tstep-' + agentId);
  if (step) step.className = 't-step active';
}

/**
 * Marks a timeline step as "done".
 * @param {string} agentId
 */
function timelineDone(agentId) {
  const step = document.getElementById('tstep-' + agentId);
  const dot  = document.getElementById('tdot-'  + agentId);
  if (step) step.className = 't-step done';
  if (dot)  dot.innerHTML  = '✓';
}

/**
 * Resets all timeline steps to their initial state.
 */
function timelineReset() {
  AGENTS.forEach(a => {
    const step = document.getElementById('tstep-' + a.id);
    const dot  = document.getElementById('tdot-'  + a.id);
    if (step) step.className = 't-step';
    if (dot)  dot.innerHTML  = a.emoji;
  });
}

/* ----------------------------------------------------------------
   UTILITIES
   ---------------------------------------------------------------- */

/** Scroll the chat panel to the bottom. */
function scrollChat() {
  const chat = document.getElementById('chat');
  chat.scrollTop = chat.scrollHeight;
}

/**
 * Async sleep helper.
 * @param {number} ms
 * @returns {Promise<void>}
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
