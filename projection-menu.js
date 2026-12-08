import { gsap } from 'gsap';

document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.querySelector('#projection-menu');
  const closeButton = dialog.querySelector('.projection-close');
  const room = dialog.querySelector('.projection-room');
  const walker = dialog.querySelector('.projection-walker');
  const sprite = dialog.querySelector('.walker-sprite');
  const idle = dialog.querySelector('.walker-idle');
  const shot = dialog.querySelector('.walker-shot');
  const light = dialog.querySelector('.projection-light');
  const lens = dialog.querySelector('.projection-lens-origin');
  const lamp = dialog.querySelector('.projection-lamp');
  const glow = dialog.querySelector('.lamp-glow');
  const flowers = dialog.querySelector('.projection-flowers');
  const shutter = dialog.querySelector('.projection-shutter');
  const gate = dialog.querySelector('.gate-transition');
  const strip = gate.querySelector('.gate-strip');
  const gateLight = gate.querySelector('.gate-light');
  const machine = gate.querySelector('.gate-machine');
  const gateIndex = gate.querySelector('.gate-entries');
  const heading = dialog.querySelector('h2');
  const links = [...dialog.querySelectorAll('nav button')];
  const frameArt = links.map((link) => link.dataset.frame);
  const entries = links.map((link, index) => {
    const entry = document.createElement('li');
    entry.textContent = link.textContent.trim();
    gateIndex.append(entry);

    const frame = document.createElement('div');
    frame.className = 'gate-frame';
    const artwork = new Image();
    artwork.alt = '';
    artwork.dataset.src = frameArt[index];
    frame.append(artwork);
    strip.append(frame);
    return entry;
  });
  const reels = [...dialog.querySelectorAll('.projection-reel')];
  const animated = [room, walker, sprite, idle, shot, light, lamp, glow, flowers, shutter, gate, strip, gateLight, heading, ...links, ...reels];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const target = { x: 0, y: 0 };


  let toggle;
  let sequence;
  let ambient = [];
  let spotlight;
  let litLink;
  let closing = false;
  let destination;
  let gateAssets;

  function notifyHero() {
    document.dispatchEvent(new Event('projectionchange'));
  }

  function renderBeam() {
    const frame = dialog.getBoundingClientRect();
    const source = lens.getBoundingClientRect();
    const x = source.left - frame.left + dialog.scrollLeft;
    const y = source.top - frame.top + dialog.scrollTop;
    const dx = target.x - x;
    const dy = target.y - y;
    light.style.width = `${Math.hypot(dx, dy)}px`;
    light.style.transform = `translate(${x}px, ${y}px) rotate(${Math.atan2(dy, dx)}rad)`;
  }

  function aimAt(link, immediate = false) {
    if (!dialog.open || closing) return;
    if (litLink !== link) {
      litLink?.classList.remove('is-lit');
      litLink = link;
      litLink.classList.add('is-lit');
    }
    const frame = dialog.getBoundingClientRect();
    const cell = link.getBoundingClientRect();
    const to = {
      x: cell.left - frame.left + dialog.scrollLeft + cell.width * 0.46,
      y: cell.top - frame.top + dialog.scrollTop + cell.height * 0.5,
    };
    spotlight?.kill();
    if (immediate || reduce.matches) {
      Object.assign(target, to);
      renderBeam();
    } else {
      spotlight = gsap.to(target, { ...to, duration: 0.24, ease: 'power3.out', onUpdate: renderBeam });
    }
  }

  function alignBeam() {
    if (litLink) aimAt(litLink, true);
  }

  function walk(timeline, { to, from, at, duration = 0.86, cycles = 1 }) {
    const step = { frame: 0 };
    const direction = to < from ? -1 : 1;
    timeline
      .set([sprite, idle], { scaleX: direction }, at)
      .set(sprite, { opacity: 1, backgroundPosition: '0% 50%' }, at)
      .set(idle, { opacity: 0 }, at)
      .fromTo(walker, { xPercent: from }, { xPercent: to, duration, ease: 'none', immediateRender: false }, at)
      .to(step, {
        frame: 6 * cycles, duration, ease: 'none', onUpdate() {
          sprite.style.backgroundPosition = `${(Math.min(6 * cycles - 1, Math.floor(step.frame)) % 6) * 20}% 50%`;
        },
      }, at)
      .to(sprite, { opacity: 0, duration: 0.13 }, at + duration - 0.04)
      .to(idle, { opacity: 1, duration: 0.13 }, at + duration - 0.04);
  }

  function startRoomMotion() {
    const portrait = window.matchMedia('(max-aspect-ratio: 1/1)').matches;
    const artworkWidth = Math.max(room.clientWidth, room.clientHeight * 1672 / 941);
    const crop = portrait ? (artworkWidth - room.clientWidth) * 0.24 : 0;
    const railing = Math.min(room.clientWidth * 0.67, artworkWidth * 0.49 - crop);
    const farEnd = (railing - walker.offsetLeft - walker.offsetWidth * 0.55) / walker.offsetWidth * 100;
    const sway = { repeat: -1, yoyo: true, ease: 'sine.inOut' };
    const pacing = gsap.timeline({ repeat: -1 });
    pacing
      .to(idle, { rotation: -2.3, duration: 0.9, ease: 'sine.inOut' }, 0)
      .to(idle, { rotation: 0, duration: 0.56, ease: 'sine.inOut' }, 0.9);
    walk(pacing, { from: 0, to: farEnd, at: 1.65, duration: 2.15, cycles: 3 });
    pacing.to(idle, { rotation: 1.8, duration: 1.1, ease: 'sine.inOut' }, 4.0)
      .to(idle, { rotation: 0, duration: 0.62, ease: 'sine.inOut' }, 4.85);
    walk(pacing, { from: farEnd, to: 0, at: 5.4, duration: 2.15, cycles: 3 });
    pacing.to(idle, { rotation: 0, duration: 1.1 }, 7.75);
    ambient = [
      gsap.to(reels, { rotation: (index) => index === 0 ? -360 : 360, duration: 12, repeat: -1, ease: 'none' }),
      gsap.fromTo(flowers, { rotation: -2, skewX: -1.5 }, { rotation: 3.5, skewX: 1, duration: 3.2, ...sway }),
      gsap.fromTo(lamp, { rotation: -5 }, { rotation: 5, duration: 2.4, ...sway }),
      gsap.to(glow, { opacity: 0.61, scale: 0.93, duration: 0.63, ...sway }),
      pacing,
    ];
  }

  function showMenu(trigger) {
    if (dialog.open) return;
    toggle = trigger;
    const scene = location.hash.slice(2);
    const current = links.find(link => link.dataset.scene === scene) ?? links[0];
    links.forEach(link => link === current ? link.setAttribute('aria-current', 'page') : link.removeAttribute('aria-current'));
    if (!gateAssets) {
      const machineArt = new Image();
      machineArt.src = 'assets/menu/film-gate.webp';
      const images = [...strip.querySelectorAll('img')];
      images.forEach((image) => { image.src = image.dataset.src; });
      gateAssets = [machineArt, ...images];
    }
    destination = undefined;
    gate.hidden = true;
    links.forEach((link) => link.classList.remove('is-exposed'));
    closing = false;
    gsap.set(animated, { clearProps: 'all' });
    dialog.showModal();
    toggle.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('projection-open');
    notifyHero();
    aimAt(current, true);
    current.focus({ preventScroll: true });

    if (reduce.matches) return;

    gsap.set(walker, { xPercent: -78 });
    gsap.set(sprite, { opacity: 1 });
    gsap.set(idle, { opacity: 0 });
    sequence = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete() {
        alignBeam();
        startRoomMotion();
      },
    });
    sequence
      .from(room, { opacity: 0.45, duration: 0.62 }, 0)
      .fromTo(shutter, { y: 0, yPercent: 0 }, { y: 0, yPercent: -105, duration: 0.44 }, 0)
      .from(light, { opacity: 0, duration: 0.4 }, 0.28)
      .from(heading, { opacity: 0, y: 8, duration: 0.24 }, 0.19)
      .from(links, { opacity: 0.35, x: 10, duration: 0.26, stagger: 0.065 }, 0.31);
    walk(sequence, { from: -78, to: 0, at: 0.08 });
  }

  function resetMenu() {
    dialog.close();
    toggle.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('projection-open');
    notifyHero();
    closing = false;
  }

  function finishClose() {
    const target = destination?.dataset.target;
    resetMenu();
    toggle.focus({preventScroll: true});
    if (!target) return;
    const behavior = reduce.matches ? 'auto' : 'smooth';
    if (target === 'home') {
      window.scrollTo({top: 0, behavior});
      return;
    }
    const section = document.getElementById(target);
    if (section instanceof HTMLDialogElement) section.showModal();
    else section?.scrollIntoView({behavior, block: matchMedia('(max-width: 720px)').matches ? 'start' : 'end'});
  }

  window.addEventListener('pageshow', (event) => {
    if (event.persisted && closing) resetMenu();
  });

  function showGate(index, offset = index) {
    entries.forEach((entry, entryIndex) => {
      entry.classList.toggle('is-registered', entryIndex === index && offset === index);
    });
    gate.hidden = false;
    gsap.set(strip, { yPercent: -offset * 100 });
  }

  function hideMenu(link) {
    if (closing || !dialog.open) return;
    if (link) aimAt(link, true);
    closing = true;
    destination = link;
    sequence?.kill();
    spotlight?.kill();
    ambient.forEach((animation) => animation.kill());
    ambient = [];
    if (reduce.matches) {
      finishClose();
      return;
    }

    sequence = gsap.timeline({ onComplete: finishClose });
    if (link) {
      const index = links.indexOf(link);
      const adjacent = index === 0 ? 1 : index - 1;
      sequence
        .to(link, { scale: 0.975, duration: 0.08, ease: 'power2.out' }, 0)
        .to(link, { scale: 1, duration: 0.15, ease: 'power3.out' }, 0.08)
        .to([sprite, idle], { opacity: 0, duration: 0.14 }, 0)
        .to(shot, { opacity: 1, duration: 0.18 }, 0)
        .call(() => link.classList.add('is-exposed'), [], 0.18)
        .call(() => showGate(index, adjacent), [], 0.28)
        .fromTo(gate, { opacity: 0 }, { opacity: 1, duration: 0.34, immediateRender: false }, 0.28)
        .to(strip, { yPercent: -index * 100, duration: 0.62, ease: 'sine.inOut' }, 0.48)
        .fromTo(machine, { '--film-travel': '0px' }, { '--film-travel': index === 0 ? '24px' : '-24px', duration: 0.62, ease: 'sine.inOut' }, 0.48)
        .call(() => entries[index].classList.add('is-registered'), [], 1.1)
        .to(gateLight, { opacity: 1, duration: 0.35, ease: 'sine.out' }, 1.05);
      return;
    }

    sequence
      .to([heading, ...links, light], { opacity: 0, duration: 0.13, ease: 'power2.in' }, 0)
      .to(shutter, { yPercent: 0, duration: 0.2, ease: 'power2.inOut' }, 0);
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[aria-controls="projection-menu"]');
    if (trigger) showMenu(trigger);
  });
  closeButton.addEventListener('click', () => hideMenu());
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    hideMenu();
  });
  dialog.addEventListener('scroll', alignBeam, { passive: true });
  window.addEventListener('resize', alignBeam);
  links.forEach((link) => {
    link.addEventListener('pointerenter', () => aimAt(link));
    link.addEventListener('focus', () => aimAt(link));
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      hideMenu(link);
    });
  });
});
