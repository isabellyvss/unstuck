import { screens, PROGRESS, signalsLabel, readButtonContent } from './screens.js';

const SUMMARY_TO_READ =
  'The Ultra plan costs 44 euros 99 a month. That is 25 euros more than you pay today. ' +
  'You are locked in for 12 months. If you leave early, you pay a fee. ' +
  'It has 80 gigabytes of data, and you use about 8.';

// Two taps that hit nothing is our stand-in for "this person is stuck".
// The real thing would look at more signals: hesitation, going back and forth, zooming in.
const MISSES_BEFORE_OFFER = 2;

const initialState = {
  screen: 'plans',
  misses: 0,
  offer: false,
  step: 1,
  reading: false,
  approved: false,
  outcome: 'keep',
};

const app = document.getElementById('app');
let state = { ...initialState };
let shownProgress = 0;

const actions = {
  pick: () => setState({ offer: true }),
  accept: () => setState({ screen: 'simple', offer: false, step: 1 }),
  decline: () => setState({ offer: false, misses: 0 }),
  next: () => setState({ step: 2 }),
  read: toggleReading,
  wantUltra: () => {
    stopReading();
    setState({ step: 3 });
  },
  keep: () => {
    stopReading();
    setState({ screen: 'done', outcome: 'keep' });
  },
  askMarco: () => setState({ screen: 'sent' }),
  decideAlone: () => setState({ screen: 'done', outcome: 'ultra' }),
  back: () => {
    stopReading();
    if (state.step > 1) setState({ step: state.step - 1 });
    else setState({ screen: 'plans', misses: 0, offer: false });
  },
  showMarco: () => setState({ screen: 'marco' }),
  approve: () => setState({ screen: 'answer', approved: true }),
  talk: () => setState({ screen: 'answer', approved: false }),
  confirm: () => setState({ screen: 'done', outcome: 'ultra' }),
  restart: () => {
    stopReading();
    setState({ ...initialState });
  },
};

// Only a change of screen, step or sheet redraws everything.
// Smaller changes are patched in place so the entry animations don't replay.
const viewKey = (s) => `${s.screen}:${s.step}:${s.offer}`;

function setState(patch) {
  const before = viewKey(state);
  state = { ...state, ...patch };

  if (viewKey(state) === before) patchInPlace();
  else render();
}

function render() {
  app.innerHTML = screens[state.screen](state, { progressFrom: shownProgress });

  if (state.screen === 'simple') animateProgress();
  else shownProgress = 0;
  app.querySelector('[data-focus]')?.focus({ preventScroll: true });
}

function patchInPlace() {
  app.querySelectorAll('[data-signals]').forEach((el) => {
    el.textContent = signalsLabel(state.misses);
  });

  const readButton = app.querySelector('[data-action="read"]');
  if (readButton) {
    readButton.innerHTML = readButtonContent(state.reading);
    readButton.setAttribute('aria-pressed', String(state.reading));
  }
}

function animateProgress() {
  const bar = app.querySelector('.progress span');
  shownProgress = PROGRESS[state.step];
  bar.getBoundingClientRect(); // start from the old width so the bar slides
  bar.style.width = `${shownProgress}%`;
}

function toggleReading() {
  const synth = window.speechSynthesis;
  if (!synth) return;

  if (state.reading) {
    stopReading();
    return;
  }

  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(SUMMARY_TO_READ);
  utterance.lang = 'en-GB';
  utterance.rate = 0.9;
  utterance.onend = () => setState({ reading: false });

  setState({ reading: true });
  synth.speak(utterance);
}

function stopReading() {
  window.speechSynthesis?.cancel();
  if (state.reading) setState({ reading: false });
}

function countMissedTap() {
  const misses = state.misses + 1;
  setState({ misses, offer: misses >= MISSES_BEFORE_OFFER });
}

app.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (target) {
    actions[target.dataset.action]?.();
    return;
  }

  if (state.screen === 'plans' && !state.offer) countMissedTap();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.offer) actions.decline();
});

// Keep the whole phone in view on shorter laptop screens.
function fitDevice() {
  const scale = window.innerWidth > 820 ? Math.min(1, (window.innerHeight - 48) / 864) : 1;
  app.style.zoom = scale.toFixed(3);
}

window.addEventListener('resize', fitDevice);
fitDevice();
render();
