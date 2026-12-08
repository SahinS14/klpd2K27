import React from 'react';
import {createRoot} from 'react-dom/client';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {playOpening} from './preloader.js';
import './projection-menu.js';
import 'lenis/dist/lenis.css';
import TrainHero from './TrainHero.jsx';
import FestivalHome from './FestivalHome.jsx';

gsap.registerPlugin(ScrollTrigger);

let root;

window.showHero = () => {
  root = createRoot(document.getElementById('page'));
  root.render(<><TrainHero /><FestivalHome /></>);
  requestAnimationFrame(() => {
    const soundtrack = document.querySelector('#site-soundtrack');
    const soundButton = document.querySelector('#site-sound-toggle');
    if (!soundtrack || !soundButton || soundButton.dataset.ready) return;
    soundButton.dataset.ready = 'true';
    soundtrack.volume = 0.7;
    soundtrack.addEventListener('error', () => { soundButton.dataset.audioError = String(soundtrack.error?.code || 'unknown'); });
    soundtrack.addEventListener('playing', () => { soundButton.setAttribute('aria-pressed', 'true'); soundButton.setAttribute('aria-label', 'Turn soundtrack off'); });
    soundtrack.addEventListener('pause', () => { soundButton.setAttribute('aria-pressed', 'false'); soundButton.setAttribute('aria-label', 'Turn soundtrack on'); });
    soundButton.addEventListener('click', async () => {
      if (soundtrack.paused) {
        try { await soundtrack.play(); }
        catch { soundButton.setAttribute('aria-label', 'Soundtrack could not start. Tap to retry'); }
      } else soundtrack.pause();
    });
  });
};

window.unmountHero = () => {
  root?.unmount();
  root = null;
};

playOpening();


