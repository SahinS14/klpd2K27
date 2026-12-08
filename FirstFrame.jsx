import React, {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';

export default function FilmJourney() {
  const chapter = useRef(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference) and (min-height: 500px)', () => {
      const select = gsap.utils.selector(chapter);
      gsap.timeline({
        defaults: {ease: 'none'},
        scrollTrigger: {trigger: chapter.current, start: 'top bottom', end: 'bottom bottom', scrub: true}
      })
        .fromTo(select('.film-room'), {scale: 1.04}, {scale: 1.21, duration: 1}, 0)
        .fromTo(select('.film-ribbon'), {xPercent: -32, yPercent: 18, rotate: -24}, {
          xPercent: 45, yPercent: -46, rotate: 21, duration: 1
        }, 0)
        .fromTo(select('.film-lens'), {scale: .68, rotation: -34, xPercent: 12}, {
          scale: 1.28, rotation: 9, xPercent: 0, duration: .61
        }, .08)
        .fromTo(select('.film-heading span'), {yPercent: 108}, {
          yPercent: 0, stagger: .09, duration: .2, ease: 'power2.out'
        }, .27)
        .fromTo(select('.film-description'), {opacity: 0, y: 18}, {opacity: 1, y: 0, duration: .18}, .48)
        .to(select('.film-lens'), {scale: 2.55, rotation: 26, opacity: .24, duration: .31}, .69)
        .to(select('.film-vignette'), {opacity: 1, duration: .19}, .81);
    }, chapter);
    return () => motion.revert();
  }, []);

  return <section ref={chapter} className="film-chapter" aria-labelledby="first-frame">
    <div className="film-stage">
      <div className="film-room" aria-hidden="true" />
      <img className="film-lens" src="assets/production/lens.webp" alt="" />
      <img className="film-ribbon" src="assets/production/ribbon.webp" alt="" />
      <div className="film-copy">
        <h2 className="film-heading" id="first-frame">
          <span>The First</span> <span>Frame</span>
        </h2>
        <p className="film-description">Choose one of three prompts. Find the story you want to tell, then turn it into an original short film in 72 hours.</p>
      </div>
      <div className="film-vignette" aria-hidden="true" />
    </div>
  </section>;
}
