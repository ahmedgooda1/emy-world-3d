// ---------------------------------------------------------------- talking
// One panel, built once, reused for every person. It holds a name, a line and up to three
// choices, and it never covers the joystick: on a phone the thumb has to stay where it was.

let root = null;
let nameEl = null;
let roleEl = null;
let lineEl = null;
let choicesEl = null;
let onEscape = null;

function build() {
  root = document.createElement('div');
  root.id = 'talkPanel';
  root.className = 'talk-panel hidden';
  root.innerHTML = `
    <div class="talk-head"><span class="talk-name"></span><span class="talk-role"></span></div>
    <div class="talk-line"></div>
    <div class="talk-choices"></div>
  `;
  document.body.appendChild(root);
  nameEl = root.querySelector('.talk-name');
  roleEl = root.querySelector('.talk-role');
  lineEl = root.querySelector('.talk-line');
  choicesEl = root.querySelector('.talk-choices');
}

export function isOpen() {
  return !!root && !root.classList.contains('hidden');
}

export function open({ name, role, line, choices }) {
  if (!root) build();
  nameEl.textContent = name || '';
  roleEl.textContent = role || '';
  lineEl.textContent = line || '';
  choicesEl.innerHTML = '';
  (choices || []).forEach((c) => {
    const b = document.createElement('button');
    b.className = 'talk-choice' + (c.primary ? ' primary' : '');
    b.textContent = c.label;
    b.onclick = () => c.onClick && c.onClick();
    choicesEl.appendChild(b);
  });
  root.classList.remove('hidden');
  document.body.classList.add('talking');
  onEscape = () => close();
  window.addEventListener('keydown', escKey);
}

function escKey(e) {
  if (e.key === 'Escape') close();
}

export function say(line, choices) {
  if (!root) return;
  lineEl.textContent = line || '';
  choicesEl.innerHTML = '';
  (choices || []).forEach((c) => {
    const b = document.createElement('button');
    b.className = 'talk-choice' + (c.primary ? ' primary' : '');
    b.textContent = c.label;
    b.onclick = () => c.onClick && c.onClick();
    choicesEl.appendChild(b);
  });
}

export function close() {
  if (!root) return;
  root.classList.add('hidden');
  document.body.classList.remove('talking');
  window.removeEventListener('keydown', escKey);
  onEscape = null;
}
