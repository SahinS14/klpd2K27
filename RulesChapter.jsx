import React, {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';

const rules = [
  ['Team and prompt', 'Enter as an inter-college team of four or five and choose one of the three prompts revealed at the start.'],
  ['The 72-hour window', 'Write, shoot, edit, complete post-production, and design your poster within the announced window.'],
  ['What to submit', 'Submit one organised folder with the final film, screenplay, raw footage, editing timeline, and poster.'],
  ['How judging works', 'Films undergo authenticity and plagiarism checks. Judges assess originality, storytelling, cinematography, editing, technical execution, and creative presentation.']
];

export default function RulesChapter() {
  const chapter = useRef(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference) and (min-height: 500px)', () => {
      const select = gsap.utils.selector(chapter);
      gsap.timeline({
        defaults: {ease: 'none'},
        scrollTrigger: {trigger: chapter.current, start: 'top bottom', end: 'bottom bottom', scrub: true}
      })
        .fromTo(select('.rules-desk'), {scale: 1.13, yPercent: -3}, {scale: 1.02, yPercent: 0, duration: 1}, 0)
        .fromTo(select('.rules-slate'), {xPercent: 40, yPercent: 22, rotate: -22, scale: .78}, {
          xPercent: -11, yPercent: -18, rotate: 9, scale: 1.08, duration: 1
        }, 0);

      select('.rules-entry').forEach(entry => {
        gsap.fromTo(entry, {y: 26, opacity: .3}, {
          y: 0, opacity: 1, ease: 'none',
          scrollTrigger: {trigger: entry, start: 'top 91%', end: 'top 64%', scrub: true}
        });
      });
    }, chapter);
    return () => motion.revert();
  }, []);

  return <section className="festival-rules" id="rules" ref={chapter} aria-labelledby="festival-rules-title">
    <div className="rules-stage" aria-hidden="true">
      <div className="rules-desk" />
      <img className="rules-slate" src="assets/production/rules-slate.webp" alt="" loading="lazy" />
    </div>
    <div className="rules-content">
      <header className="rules-heading">
        <h2 className="film-heading" id="festival-rules-title">Rules</h2>
        <p>What your crew needs to know before the clock starts.</p>
      </header>
      <ol className="rules-list">
        {rules.map(([title, description]) => <li className="rules-entry" key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ol>
    </div>
  </section>;
}
