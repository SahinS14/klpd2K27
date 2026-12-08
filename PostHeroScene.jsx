import React, {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';

const clamp = value => Math.max(0, Math.min(1, value));
const segment = (position, start, end) => {
  const t = clamp((position - start) / (end - start));
  return t * t * (3 - 2 * t);
};

export default function PostHeroScene() {
  const scene = useRef(null);

  useLayoutEffect(() => {
    const screenRoot = scene.current;
    const feature = screenRoot.parentElement;
    const query = name => screenRoot.querySelector('.post-journey-' + name);
    const [strip, filmFrames, reel, wheel, slate, camera, flash, screen, light, award, ticket] =
      ['strip', 'frames', 'reel', 'wheel', 'slate', 'camera', 'flash', 'screen', 'light', 'award', 'ticket'].map(query);
    const chapters = [...feature.querySelectorAll('.story-chapter')];
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      let beatPoints = [];
      function paint() {
        const scroll = window.scrollY;
        const beat = Math.max(0, beatPoints.findLastIndex(point => scroll >= point));
        const next = beatPoints[beat + 1];
        const fraction = next === undefined ? 0 : clamp((scroll - beatPoints[beat]) / Math.max(1, next - beatPoints[beat]));
        const position = beat + fraction;
        const phase = (start, end) => segment(position, start, end);
        const pulse = (enter, ready, leave, gone) => phase(enter, ready) * (1 - phase(leave, gone));

        const feed = phase(0, .85);
        const capture = phase(1.65, 2.85);
        const winding = phase(2.8, 3.95);
        const projection = phase(3.75, 4.35);
        const curtain = phase(5.55, 6.25);
        const slateVisibility = pulse(.68, 1.1, 1.58, 2.12);
        const cameraVisibility = pulse(1.55, 2, 2.7, 3.25);
        const awardVisibility = pulse(4.75, 5.22, 5.62, 6.06);
        const ticketEntry = phase(5.72, 6.38);

        strip.style.transform = `translate3d(${-42 + feed * 40 + capture * 13 - winding * 19}%, ${13 - feed * 19 - capture * 18 - winding * 10}%, 0) rotate(${-21 + capture * 27 - winding * 18}deg) scaleX(${.52 + feed * .48 - winding * .39})`;
        strip.style.opacity = phase(0, .34) * (1 - phase(4.05, 4.65));
        filmFrames.style.transform = `translate3d(${-feed * 17 - capture * 22 - winding * 55}%, 0, 0)`;

        reel.style.transform = `translate3d(${-34 + winding * 76 - projection * 78}%, ${14 - winding * 29 - projection * 15}%, 0) scale(${.86 + winding * .23 - projection * .27})`;
        reel.style.opacity = phase(0, .3) * (1 - curtain);
        wheel.style.transform = `rotate(${feed * 140 + capture * 115 + winding * 375 + projection * 165 + phase(4.35, 5.6) * 190}deg)`;

        slate.style.opacity = slateVisibility;
        slate.style.transform = `translate3d(${24 * (1 - slateVisibility)}%, ${-35 + phase(.68, 1.43) * 46}%, 0) rotate(${-24 + phase(1.22, 1.43) * 29}deg)`;
        camera.style.opacity = cameraVisibility;
        camera.style.transform = `translate3d(${48 - phase(1.55, 2.35) * 62}%, ${14 - capture * 29}%, 0) rotate(${12 - capture * 20}deg)`;
        flash.style.opacity = .76 * pulse(1.4, 1.44, 1.46, 1.56) + .8 * pulse(2.18, 2.23, 2.25, 2.41);

        light.style.opacity = projection * (1 - curtain);
        light.style.transform = `scaleX(${.15 + projection * .85})`;
        screen.style.opacity = projection * (1 - curtain);
        screen.style.transform = `translate3d(0, ${10 - projection * 10 - curtain * 12}%, 0) scale(${.82 + projection * .18})`;
        award.style.opacity = awardVisibility;
        award.style.transform = `translate3d(0, ${38 * (1 - awardVisibility)}%, 0) rotate(${-15 * (1 - awardVisibility)}deg)`;
        ticket.style.opacity = ticketEntry;
        ticket.style.transform = `translate3d(${28 * (1 - ticketEntry)}%, ${36 * (1 - ticketEntry)}%, 0) rotate(${-22 + ticketEntry * 12}deg)`;
      }
      function measure() {
        beatPoints = chapters.map(chapter => chapter.getBoundingClientRect().top + window.scrollY - window.innerHeight * .28);
        beatPoints.push(chapters.at(-1).getBoundingClientRect().bottom + window.scrollY);
        paint();
      }
      gsap.timeline({scrollTrigger: {
        trigger: feature, start: 'top bottom', end: 'bottom bottom', onRefresh: measure, onUpdate: paint
      }});
      measure();
      return () => screenRoot.querySelectorAll('.post-film-journey *').forEach(el => el.removeAttribute('style'));
    }, screenRoot);
    return () => motion.revert();
  }, []);

  return <div ref={scene} className="post-feature-screen" aria-hidden="true">
        <img src="assets/post-hero/screen.webp" alt="" className="post-feature-backdrop" />
        <div className="post-feature-mask"></div>
        <div className="post-film-journey">
          <div className="post-journey-light"></div>
          <div className="post-journey-screen"><img src="assets/post-hero/production.webp" alt="" loading="lazy" /></div>
          <div className="post-journey-strip"><div className="post-journey-frames">
            <img src="assets/post-hero/storyboard.webp" alt="" loading="lazy" />
            <img src="assets/post-hero/production.webp" alt="" loading="lazy" />
            <img src="assets/post-hero/edit.webp" alt="" loading="lazy" />
            <img src="assets/post-hero/cinema.webp" alt="" loading="lazy" />
          </div></div>
          <div className="post-journey-reel"><div className="post-journey-wheel"><i></i><i></i><i></i><i></i><i></i></div></div>
          <img className="post-journey-slate" src="assets/post-hero/clapper.webp" alt="" loading="lazy" />
          <img className="post-journey-camera" src="assets/post-hero/camera.webp" alt="" loading="lazy" />
          <div className="post-journey-flash"></div>
          <img className="post-journey-award" src="assets/post-hero/award.webp" alt="" loading="lazy" />
          <img className="post-journey-ticket" src="assets/post-hero/tickets.webp" alt="" loading="lazy" />
        </div>
      </div>;
}
