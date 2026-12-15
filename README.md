<p align="center">
  <img src="assets/logo.png" alt="Unstuck" width="120">
</p>

<h1 align="center">Unstuck</h1>

<p align="center">The AI that notices when you're lost in an app, and meets you there.</p>

<p align="center">
  <a href="https://isabellyvss.github.io/unstuck/"><strong>Try the demo</strong></a>
  <!-- pitch video: add " · <a href=\"VIDEO_URL\"><strong>Watch the pitch</strong></a>" here -->
</p>

![Four screens from the demo: the offer to help, simple mode, Marco's phone and the final screen](docs/screens.png)

## Why

My grandfather changed his phone plan without meaning to. A few taps in the app, an offer that looked like the next step, and he was on a more expensive contract. Nobody noticed until my dad saw it later.

He isn't the only one. Apps are built for people who already know where everything is. Older customers, people with low vision, tremors, dyslexia or ADHD get lost in the same screens, and the app has no idea.

Unstuck is a layer a company adds to its own app, website and chat. It picks up the signs that someone is struggling, like taps that miss, going back and forth or staying too long on one screen, and offers a simpler version of the same task. Nobody has to declare a disability to get help.

Built for **Innovate for Inclusion 2** (Microsoft and EY).

## The demo

Antonio, 76, is in the app of Fio, a made-up phone company, about to do what my grandfather did.

1. Tap around the plan list a couple of times without hitting a button. Unstuck asks if he wants the screen simpler.
2. Simple mode takes three steps: his plan today, what the Ultra plan changes in plain words (it can read it out loud), and the decision.
3. It's a big decision, so Unstuck offers to bring in someone he trusts. His son Marco gets a short summary on his own phone, sees only this decision and gives his opinion.
4. Antonio decides. Unstuck keeps how he likes things (large text, three steps, read aloud), so next time the app, the chat and the bill already start that way.

## Three rules

- It only adapts after the person says yes.
- It never stores a diagnosis. It keeps how someone likes things, not why.
- It never changes a contract on its own. The decision is always the customer's.

## Running it

No build step and no dependencies. The JavaScript uses ES modules, so serve the folder instead of opening the file directly:

```bash
git clone https://github.com/isabellyvss/unstuck.git
cd unstuck
python3 -m http.server 8000
```

Then open http://localhost:8000. It also works on a phone, full screen.

## How it's made

```
index.html        page and phone frame
css/styles.css    all styles, colors as variables at the top
js/app.js         state, actions and the missed-tap check
js/screens.js     one function per screen, from state to markup
js/icons.js       SVG icons and the Unstuck mark
```

Plain HTML, CSS and JavaScript on purpose: it's a prototype, and anyone can open it and change it.

A few things the demo does for accessibility itself:

- buttons are at least 54px tall, with a clear focus outline
- focus moves to the title of each new screen, so screen readers follow along
- read aloud uses the browser's Web Speech API
- animations switch off when the system asks for reduced motion

In the demo, "stuck" means two taps that hit nothing. A real version would combine more signals and use a language model to rewrite each step in plain words, always with the person's consent.

## Next

- A small SDK companies can add to their web and mobile apps
- The same preferences across app, website, chat and bill
- Banks, where a wrong tap can cost even more

## License

MIT
