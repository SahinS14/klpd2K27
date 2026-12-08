import React, {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
import FirstFrame from './FirstFrame.jsx';
import RulesChapter from './RulesChapter.jsx';

const editorialFrames = [
  ['write', 'Screenplay'], ['shoot', 'Dailies'], ['edit', 'Editing timeline'],
  ['projection', 'Final cut'], ['screening', 'Screening']
];

function ProductionChapter({type, title, children, art}) {
  const chapter = useRef(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference) and (min-height: 500px)', () => {
      const find = gsap.utils.selector(chapter);
      const timeline = gsap.timeline({
        defaults: {ease: 'none'},
        scrollTrigger: {trigger: chapter.current, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true}
      });
      if (type === 'assembly') {
        timeline
          .fromTo(find('.assembly-body'), {xPercent: -42, rotate: -13}, {xPercent: 0, rotate: 0, duration: .65}, 0)
          .fromTo(find('.assembly-optic'), {xPercent: 115, yPercent: -30, rotate: 23}, {
            xPercent: 0, yPercent: 0, rotate: 0, duration: .65
          }, 0)
          .to(find('.assembly-unit'), {scale: 1.23, duration: .35}, .65);
      } else if (type === 'edit') {
        timeline
          .fromTo(find('.editorial-strip'), {x: 0}, {
            x: () => -Math.max(0, find('.editorial-strip')[0].scrollWidth - chapter.current.clientWidth),
            duration: 1
          }, 0);
      } else {
        timeline
          .fromTo(find('.film-room'), {scale: 1}, {scale: 1.34, duration: 1}, 0)
          .fromTo(find('.premiere-light'), {opacity: .08}, {opacity: .65, duration: .65}, 0);
      }
      timeline.fromTo(find('.production-chapter-copy'), {y: 28, opacity: .3}, {
        y: 0, opacity: 1, duration: .33, ease: 'power2.out'
      }, .1);
    }, chapter);
    return () => motion.revert();
  }, [type]);

  return <section className={'film-chapter production-chapter production-chapter--' + type}
    ref={chapter} aria-labelledby={'production-' + type}>
    <div className="film-stage">
      {art}
      <div className="film-copy production-chapter-copy">
        <h2 className="film-heading" id={'production-' + type}>{title}</h2>
        <div className="film-description">{children}</div>
      </div>
    </div>
  </section>;
}

export default function FilmJourney() {
  return <>
    <FirstFrame />
    <ProductionChapter type="assembly" title="Make the film" art={
      <div className="assembly-unit" aria-hidden="true">
        <img className="assembly-body" src="assets/production/camera.webp" alt="" />
        <img className="assembly-optic" src="assets/production/camera-lens.webp" alt="" />
      </div>
    }>
      Build a crew of four or five. Write, shoot, edit, and design your poster within 72 hours.
    </ProductionChapter>
    <ProductionChapter type="edit" title="The Final Cut" art={<>
      <div className="film-room edit-backdrop" aria-hidden="true" />
      <ul className="editorial-strip" aria-label="From screenplay to screening">
        {editorialFrames.map(([asset, caption]) => <li key={asset}>
          <img src={'assets/preloader/standalone/' + asset + '.webp'} alt="" />
          <span>{caption}</span>
        </li>)}
      </ul>
    </>}>
      Submit your finished film along with your screenplay, raw footage, editing timeline, and movie poster.
    </ProductionChapter>
    <ProductionChapter type="premiere" title="The Screening" art={<>
      <div className="film-room premiere-backdrop" aria-hidden="true" />
      <div className="premiere-light" aria-hidden="true" />
    </>}>
      See the films on the big screen and discover what other crews made from the same prompts.
    </ProductionChapter>
    <RulesChapter />
  </>;
}
