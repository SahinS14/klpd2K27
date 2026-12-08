import gsap from 'gsap';

const cuts = [
  ['write', 'Write'], ['slate', 'Shoot'], ['edit', 'Edit'],
  ['shoot', ''], ['lighting', ''], ['sound', ''], ['screening', ''], ['projection', '']
];
const wordHold = .36;
const imageHold = .14;
const asset = name => 'assets/preloader/standalone/' + name + '.webp';

export function playOpening() {
  const intro = document.querySelector('#opening-montage');
  const navigation = performance.getEntriesByType('navigation')[0];
  if (!['', '#/', '#/home'].includes(location.hash) || navigation?.type === 'back_forward') return;
  if (!intro || !intro.showModal) return;

  const montage = intro.querySelector('.opening-pages');
  const scene = montage.querySelector('.opening-scene');
  const reel = montage.querySelector('.opening-reel');
  const word = intro.querySelector('.opening-word');
  const title = intro.querySelector('.opening-title');
  const light = intro.querySelector('.opening-light');
  const ink = title.querySelector('.opening-title-ink');
  const skip = intro.querySelector('.opening-skip');
  const sound = document.querySelector('#site-sound-toggle');
  const soundtrack = document.querySelector('#site-soundtrack');
  const shutter = intro.querySelectorAll('.opening-shutter');
  const timeline = gsap.timeline({paused: true, onComplete: finish});
  let active = true;

  sound.addEventListener('click', async () => {
    if (soundtrack.paused) {
      try {
        await soundtrack.play();
        sound.setAttribute('aria-label', 'Turn soundtrack off');
        sound.setAttribute('aria-pressed', 'true');
      } catch {
        sound.setAttribute('aria-label', 'Soundtrack unavailable');
      }
    } else {
      soundtrack.pause();
      sound.setAttribute('aria-label', 'Turn soundtrack on');
      sound.setAttribute('aria-pressed', 'false');
    }
  });

  soundtrack.volume = 0.35;
  soundtrack.play().then(() => {
    sound.setAttribute('aria-pressed', 'true');
    sound.setAttribute('aria-label', 'Turn soundtrack off');
  }).catch(() => {
    const startAfterGesture = () => {
      soundtrack.play().then(() => {
        sound.setAttribute('aria-pressed', 'true');
        sound.setAttribute('aria-label', 'Turn soundtrack off');
      }).catch(() => {});
      window.removeEventListener('pointerdown', startAfterGesture);
      window.removeEventListener('keydown', startAfterGesture);
    };
    window.addEventListener('pointerdown', startAfterGesture, {once: true});
    window.addEventListener('keydown', startAfterGesture, {once: true});
  });

  function finish() {
    if (!active) return;
    active = false;
    timeline.kill();
    intro.close();
    document.documentElement.classList.remove('opening-active');
    window.removeEventListener('hashchange', finish);
  }

  intro.addEventListener('cancel', event => {
    event.preventDefault();
    finish();
  }, {once: true});
  skip.addEventListener('click', finish, {once: true});
  window.addEventListener('hashchange', finish, {once: true});
  document.documentElement.classList.add('opening-active');
  intro.showModal();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.set(title, {autoAlpha: 1});
    timeline.to(intro, {opacity: 0, duration: .25}, .75).play();
    return;
  }

  const images = new Map();
  for (const [name] of cuts) {
    if (images.has(name)) continue;
    const image = new Image();
    image.src = asset(name);
    images.set(name, image);
  }

  let at = .02;
  cuts.forEach(([name, label], index) => {
    const hold = label ? wordHold : imageHold;
    timeline.call(() => {
      const image = images.get(name);
      if (image.naturalWidth) scene.src = image.src;
      word.textContent = label;
    }, [], at);
    timeline.fromTo(scene, {scale: 1.10, xPercent: index % 2 ? 1.5 : -1.5}, {
      scale: 1.04, xPercent: 0, duration: hold, ease: 'none', immediateRender: false
    }, at);
    at += hold;
  });

  timeline.fromTo(reel, {opacity: 0, xPercent: 35, rotation: -12}, {
    opacity: .68, xPercent: -8, rotation: 5, duration: .55, ease: 'power2.out'
  }, at - .44);

  timeline
    .fromTo(light, {opacity: 0, xPercent: -36}, {
      opacity: .72, xPercent: 10, duration: .72, ease: 'sine.inOut'
    }, at - .35)
    .to(light, {opacity: 0, xPercent: 38, duration: .62, ease: 'sine.out'}, at + .37)
    .set(word, {autoAlpha: 0}, at)
    .to(montage, {opacity: .16, scale: 1.12, duration: .5}, at)
    .fromTo(title, {autoAlpha: 0, scale: 2.5}, {autoAlpha: 1, scale: 1, duration: .65, ease: 'power3.out'}, at - .03)
    .fromTo(ink, {opacity: 1, backgroundPosition: '50% 15%'}, {
      opacity: 0, backgroundPosition: '50% 75%', duration: .42, ease: 'power2.inOut'
    }, at + .45)
    .to(shutter, {scaleY: 1, duration: .32, ease: 'power2.in'}, at + .93)
    .set([title, montage, word, skip], {visibility: 'hidden'}, at + 1.25)
    .set(intro, {backgroundColor: 'transparent'}, at + 1.25)
    .to(shutter, {scaleY: 0, duration: .53, ease: 'power3.inOut'}, at + 1.27);

  Promise.allSettled(['write', 'slate', 'edit'].map(name => images.get(name).decode())).then(() => {
    if (active) timeline.play();
  });
  window.setTimeout(() => { if (active && timeline.paused()) timeline.play(); }, 500);
}
