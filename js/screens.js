import { icons, mark, doneCheck } from './icons.js';

// Fio is a made-up carrier. Its screen is crowded on purpose:
// six plans, a flashing offer and tiny print, like the one Antonio got lost in.
const PLANS = [
  { name: 'Fio 20GB', data: '20GB + apps', extra: 'Your current plan', price: '€19.99' },
  { name: 'Fio 35GB', data: '35GB + apps', extra: 'EU roaming', price: '€26.99' },
  { name: 'Fio 50GB', data: '50GB + 5G', extra: '10GB bonus', price: '€34.99', tag: 'NEW', tone: 'new' },
  { name: 'Ultra 80GB', data: '80GB + streaming', extra: '12-month contract', price: '€44.99', tag: 'BEST SELLER', tone: 'hot' },
  { name: 'Family 2', data: '2 lines, 60GB', extra: 'Shared data', price: '€49.99' },
  { name: 'Black 120GB', data: '120GB + 3 apps', extra: '24-month contract', price: '€64.99' },
];

export const PROGRESS = { 1: 33, 2: 66, 3: 100 };

export function signalsLabel(misses) {
  if (misses === 0) return 'nothing yet';
  return misses === 1 ? '1 missed tap' : `${misses} missed taps`;
}

export function readButtonContent(reading) {
  return reading
    ? '<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Reading to you, tap to stop'
    : `${icons.speaker} Read it to me`;
}

const avatar = (size = 'md') => `<span class="avatar avatar--${size}" aria-hidden="true">M</span>`;

function planCard(plan) {
  return `
    <div class="fio-plan">
      <span class="fio-tag ${plan.tone ? `fio-tag--${plan.tone}` : ''}">${plan.tag ?? 'FIO'}</span>
      <strong>${plan.name}</strong>
      <span>${plan.data}</span>
      <span>${plan.extra}</span>
      <span class="fio-price">${plan.price}*<small>/mo</small></span>
      <button class="fio-get" data-action="pick">Get it</button>
    </div>`;
}

function offerSheet(state) {
  return `
    <div class="scrim">
      <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="offer-title">
        <span class="sheet-grip"></span>
        <div class="row">
          <div class="brand">
            ${mark(36, { gradient: true })}
            <div>
              <strong>Unstuck</strong>
              <span>Inside the Fio app</span>
            </div>
          </div>
          ${state.misses ? `<span class="chip chip--amber">Noticed <span data-signals>${signalsLabel(state.misses)}</span></span>` : ''}
        </div>
        <h2 id="offer-title" class="sheet-title rise" style="--i:1" tabindex="-1" data-focus>
          This screen looks tricky. Want me to make it simpler?
        </h2>
        <p class="lead rise" style="--i:2">You still decide everything, and you can switch back anytime.</p>
        <button class="btn btn--primary rise" style="--i:3" data-action="accept">
          <span class="sun">${icons.sparkle}</span> Yes, make it simpler
        </button>
        <button class="btn btn--secondary rise" style="--i:4" data-action="decline">Not now</button>
      </div>
    </div>`;
}

function plans(state) {
  return `
    <section class="screen fio" aria-label="Fio app, change plan">
      <header class="fio-header">
        <div class="row">
          <span class="fio-logo">fio<b>.</b></span>
          <span class="fio-icons" aria-hidden="true">${icons.search}${icons.bell}${icons.user}</span>
        </div>
        <p class="fio-crumbs">My account › Plans &amp; offers › Change plan</p>
        <p class="fio-title">Change plan</p>
        <nav class="fio-tabs" aria-hidden="true">
          <span class="is-active">Mobile</span><span>Home</span><span>TV</span><span>Bundles</span><span>Add-ons</span>
        </nav>
      </header>

      <div class="fio-body">
        <div class="fio-promo">
          <div>
            <small>BLACK WEEK · ENDS SOON</small>
            <strong>Ultra 80GB for €44.99*</strong>
            <span>+ streaming included. 12-month contract. T&amp;Cs apply.</span>
          </div>
          <span class="fio-promo-cta">See offer</span>
        </div>
        <div class="fio-list-head">
          <strong>Choose your new plan</strong>
          <span>Sort: Recommended</span>
        </div>
        <div class="fio-grid">${PLANS.map(planCard).join('')}</div>
        <p class="fio-fineprint">
          *Promotional price for the first 3 months, then standard rates apply. Subject to credit check.
          Early termination fee applies if cancelled within 12 months. Data speeds may vary. Fair use policy applies.
        </p>
      </div>

      <footer class="fio-footer">
        <span>Compare (0) · Need help? Call 1800 000 000</span>
        <span class="fio-continue">Continue</span>
      </footer>

      <div class="demo-pill">
        <span class="pulse-dot"></span>
        <span>Demo · Unstuck noticed: <span data-signals>${signalsLabel(state.misses)}</span></span>
      </div>

      ${state.offer ? offerSheet(state) : ''}
    </section>`;
}

const stepOne = () => `
  <div class="content">
    <p class="eyebrow rise">Where you are</p>
    <h1 class="title rise" style="--i:1" tabindex="-1" data-focus>Your plan today</h1>
    <div class="card rise" style="--i:2">
      <div class="row">
        <strong class="card-name">Fio 20GB</strong>
        <span class="chip">Current</span>
      </div>
      <p class="price">€19.99 <span>a month</span></p>
      <hr class="divider">
      <div class="usage">
        <div class="row"><strong>Data you use</strong><span>8 of 20 GB</span></div>
        <div class="meter"><span style="width: 40%"></span></div>
      </div>
    </div>
    <p class="note rise" style="--i:3">${icons.check} You have data left over every month.</p>
  </div>
  <div class="actions">
    <button class="btn btn--primary" data-action="next">Next</button>
    <button class="btn btn--link" data-action="back">Back</button>
  </div>`;

const stepTwo = (state) => `
  <div class="content content--tight">
    <p class="eyebrow rise">What changes</p>
    <h1 class="title title--md rise" style="--i:1" tabindex="-1" data-focus>The Ultra plan, in plain words</h1>
    <div class="card card--compact rise" style="--i:2">
      <div class="compare">
        <div><span>Today</span><strong>€19.99</strong></div>
        <span class="compare-arrow">${icons.arrow}</span>
        <div class="compare-end"><span>Ultra</span><strong>€44.99</strong></div>
      </div>
      <span class="chip chip--amber chip--big">€25 more every month</span>
      <hr class="divider">
      <div class="fact">
        <span class="fact-icon fact-icon--violet">${icons.calendar}</span>
        <div><strong>12-month contract</strong><span>Leaving early costs a fee</span></div>
      </div>
      <div class="fact">
        <span class="fact-icon">${icons.bars}</span>
        <div><strong>80 GB of data</strong><span>You use about 8 GB</span></div>
      </div>
    </div>
    <button class="btn btn--outline rise" style="--i:3" data-action="read" aria-pressed="${state.reading}">
      ${readButtonContent(state.reading)}
    </button>
  </div>
  <div class="actions">
    <button class="btn btn--primary" data-action="wantUltra">I want Ultra</button>
    <button class="btn btn--secondary" data-action="keep">Keep my plan</button>
    <button class="btn btn--link" data-action="back">Back</button>
  </div>`;

const stepThree = () => `
  <div class="content">
    <p class="eyebrow rise">Before you decide</p>
    <h1 class="title title--sm rise" style="--i:1" tabindex="-1" data-focus>
      This is a big decision. Want someone to look at it with you?
    </h1>
    <p class="lead rise" style="--i:2">I can send Marco a short summary. You still make the call.</p>
    <div class="card card--person rise" style="--i:3">
      <div class="person">
        ${avatar('lg')}
        <div><strong>Marco</strong><span>Your son · trusted person</span></div>
      </div>
      <p class="privacy">${icons.lock} Sees this decision only. No password shared.</p>
    </div>
  </div>
  <div class="actions">
    <button class="btn btn--primary" data-action="askMarco">Ask Marco</button>
    <button class="btn btn--secondary" data-action="decideAlone">Decide on my own</button>
    <button class="btn btn--link" data-action="back">Back</button>
  </div>`;

const STEPS = { 1: stepOne, 2: stepTwo, 3: stepThree };

function simple(state, { progressFrom }) {
  return `
    <section class="screen simple" aria-label="Simple mode">
      <div class="row">
        <span class="mode-pill">${mark(24)} Simple mode</span>
        <span class="step-count">Step ${state.step} of 3</span>
      </div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${state.step}">
        <span style="width: ${progressFrom}%"></span>
      </div>
      ${STEPS[state.step](state)}
    </section>`;
}

const sent = () => `
  <section class="screen centered">
    <div class="content content--center">
      <div class="calling" aria-hidden="true">
        <span class="calling-ring"></span>
        <span class="calling-ring calling-ring--late"></span>
        ${avatar('xl')}
      </div>
      <h1 class="title title--sm rise" tabindex="-1" data-focus>Summary sent to Marco</h1>
      <p class="lead lead--big rise" style="--i:1">Nothing changes until you decide.</p>
      <p class="reading-pill rise" style="--i:2">
        <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span> Marco is reading
      </p>
    </div>
    <div class="actions">
      <button class="btn btn--dark" data-action="showMarco"><span class="sun">${icons.phone}</span> Show Marco's phone</button>
      <p class="footnote">Demo only. In real life this arrives on Marco's own phone.</p>
    </div>
  </section>`;

const marco = () => `
  <section class="screen marco" aria-label="Marco's phone">
    <div class="row marco-top">
      <span>MARCO'S PHONE</span>
      <span>Demo</span>
    </div>
    <div class="notification">
      ${mark(40)}
      <div>
        <div class="row"><strong>Unstuck</strong><span>now</span></div>
        <strong class="notification-title">Dad wants to change his plan</strong>
        <span>He asked you to take a look.</span>
      </div>
    </div>
    <div class="card marco-card">
      <h1 class="marco-title" tabindex="-1" data-focus>Your dad picked the Ultra plan</h1>
      <p class="marco-prices"><strong>€19.99</strong> ${icons.arrow} <strong>€44.99</strong> <span>a month</span></p>
      <p class="marco-text">Locked in for 12 months. He uses about 8 GB, and Ultra has 80 GB.</p>
      <p class="marco-note">It's his decision. You're giving your opinion.</p>
      <button class="btn btn--primary btn--card" data-action="approve">Looks fine</button>
      <button class="btn btn--secondary btn--card" data-action="talk">Let's talk first</button>
    </div>
  </section>`;

function answer(state) {
  const copy = state.approved
    ? {
        bubble: 'Looks fine to me, Dad.',
        title: 'Marco says it looks fine',
        text: 'Now it is up to you. If you still want Ultra, just confirm.',
      }
    : {
        bubble: "Let's talk tonight, Dad. I'll call you.",
        title: 'Marco wants to talk first',
        text: 'Nothing has changed on your plan. You can decide together tonight.',
      };

  return `
    <section class="screen answer">
      <div class="content content--middle">
        <div class="bubble-row rise">
          ${avatar('md')}
          <p class="bubble">${copy.bubble}</p>
        </div>
        <h1 class="title title--md rise" style="--i:1" tabindex="-1" data-focus>${copy.title}</h1>
        <p class="lead lead--big rise" style="--i:2">${copy.text}</p>
      </div>
      <div class="actions">
        ${state.approved ? '<button class="btn btn--primary" data-action="confirm">Confirm the change</button>' : ''}
        <button class="btn btn--secondary" data-action="keep">Keep my plan</button>
      </div>
    </section>`;
}

function done(state) {
  const title = state.outcome === 'ultra' ? 'Done. Your plan is now Ultra.' : 'Your plan stays the same';

  return `
    <section class="screen centered">
      <div class="content content--middle">
        ${doneCheck}
        <h1 class="title title--md rise" style="--i:1" tabindex="-1" data-focus>${title}</h1>
        <div class="card card--compact rise" style="--i:2">
          <strong class="card-name">I saved how you like it</strong>
          <div class="chips">
            <span class="chip chip--big">Large text</span>
            <span class="chip chip--big">3 steps</span>
            <span class="chip chip--big">Read aloud</span>
          </div>
          <p class="lead lead--small">Next time, the app, the chat and your bill start this way. No need to explain again.</p>
        </div>
      </div>
      <button class="btn btn--secondary" data-action="restart">Undo and see the usual screen</button>
    </section>`;
}

export const screens = { plans, simple, sent, marco, answer, done };
