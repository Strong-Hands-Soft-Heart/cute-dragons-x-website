/** What every page does: films that play while you see them, music, "Stop moving", roars, and stars behind the mouse. */
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const kept = { get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch { /* private window */ } } };

let still = kept.get('still') === 'yes';
const films = [...document.querySelectorAll<HTMLVideoElement>('[data-film]')];
const seen = new Set<HTMLVideoElement>();

function run(film: HTMLVideoElement) {
  if (seen.has(film) && !still && !calm.matches) film.play().then(() => film.classList.add('on'), () => {});
  else film.pause();
}
const watch = new IntersectionObserver((all) => {
  for (const one of all) {
    const film = one.target as HTMLVideoElement;
    if (one.isIntersecting) seen.add(film); else seen.delete(film);
    run(film);
  }
}, { rootMargin: '15% 0px' });
films.forEach((film) => watch.observe(film));
calm.addEventListener('change', () => films.forEach(run));

const stopButton = document.querySelector<HTMLButtonElement>('[data-still]');
function setStill(on: boolean) {
  still = on;
  root.classList.toggle('still', on);
  stopButton?.setAttribute('aria-pressed', String(on));
  kept.set('still', on ? 'yes' : 'no');
  films.forEach(run);
}
if (still) setStill(true);
stopButton?.addEventListener('click', () => setStill(!still));

/* Music only starts when somebody presses the button. */
let tune: HTMLAudioElement | undefined;
const music = document.querySelector<HTMLButtonElement>('[data-music]');
music?.addEventListener('click', () => {
  if (!tune) { tune = new Audio('/sound/title.mp3'); tune.loop = true; tune.volume = 0.6; }
  const on = tune.paused;
  if (on) void tune.play(); else tune.pause();
  music.setAttribute('aria-pressed', String(on));
});

/* Anything with data-roar says hello when pressed. */
document.addEventListener('click', (e) => {
  const who = (e.target as Element).closest<HTMLElement>('[data-roar]');
  if (!who) return;
  const roar = new Audio(`/sound/roar-${who.dataset.roar}.mp3`);
  roar.volume = 0.7;
  void roar.play().catch(() => {});
  const look = who.querySelector('img') ?? who;
  if (!calm.matches) look.animate([{ scale: '1' }, { scale: '1.12 0.9' }, { scale: '0.94 1.1' }, { scale: '1' }], { duration: 420, easing: 'ease-out' });
});

/* Stars behind the mouse, like every good home page of 1996. */
if (matchMedia('(pointer: fine)').matches) {
  const paint = ['#ffe11f', '#ff3d9e', '#1fc3ff', '#a6ee2d', '#ffffff'];
  let last = 0;
  addEventListener('pointermove', (e) => {
    if (still || calm.matches || e.timeStamp - last < 45) return;
    last = e.timeStamp;
    const star = document.createElement('span');
    star.textContent = '★';
    star.setAttribute('aria-hidden', 'true');
    star.style.cssText = `position:fixed;z-index:60;left:${e.clientX}px;top:${e.clientY}px;color:${paint[Math.floor(Math.random() * paint.length)]};font-size:${14 + Math.random() * 20}px;pointer-events:none;-webkit-text-stroke:1.5px #2e0f6b;paint-order:stroke fill;line-height:1`;
    document.body.append(star);
    const x = Math.random() * 60 - 30;
    star.animate([{ transform: 'translate(-50%,-50%)' }, { transform: `translate(calc(-50% + ${x}px), 60px) rotate(${x * 6}deg) scale(0.2)`, opacity: 0.6 }], { duration: 750, easing: 'ease-in' }).onfinish = () => star.remove();
  }, { passive: true });
}
