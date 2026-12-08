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
};

window.unmountHero = () => {
  root?.unmount();
  root = null;
};

playOpening();

const soundtrack = document.querySelector('#site-soundtrack');
const soundButton = document.querySelector('#site-sound-toggle');
soundButton.addEventListener('click', async () => {
  if (soundtrack.paused) {
    try {
      await soundtrack.play();
      soundButton.setAttribute('aria-pressed', 'true');
      soundButton.setAttribute('aria-label', 'Turn soundtrack off');
    } catch {}
  } else {
    soundtrack.pause();
    soundButton.setAttribute('aria-pressed', 'false');
    soundButton.setAttribute('aria-label', 'Turn soundtrack on');
  }
});
