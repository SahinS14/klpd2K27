import React, {useLayoutEffect, useRef} from 'react';
import gsap from 'gsap';
function MenuDetails({id, title, children}) {
  return <dialog id={id} className="festival-rulebook competition-details" aria-labelledby={id + '-title'}>
    <form method="dialog"><button type="submit">Close ×</button></form>
    <h2 id={id + '-title'}>{title}</h2>
    {children}
  </dialog>;
}

export default function FestivalHome() {
  const entry = useRef(null);
  const challenge = useRef(null);
  const checklist = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 721px) and (min-height: 570px) and (prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(entry);
      const cards = select('.film-card');
      const cinema = gsap.timeline({
        scrollTrigger: {trigger: entry.current, start: 'top bottom', end: 'bottom bottom', scrub: true},
        defaults: {ease: 'none'}
      });
      cinema
        .fromTo(select('.competition-set'), {scale: 1.28, yPercent: 7, opacity: .5}, {
          scale: 1, yPercent: 0, opacity: 1, duration: .76
        }, 0)
        .fromTo(select('.competition-glow'), {opacity: 0, scale: .83}, {
          opacity: 1, scale: 1, duration: .72
        }, 0);
      cards.forEach((card, index) => {
        const tilt = [14, 0, -14][index];
        cinema.fromTo(card, {
          transformPerspective: 750, x: (index - 1) * 36, y: 78, rotationY: tilt * 2,
          scale: .88, autoAlpha: 0
        }, {
          x: 0, y: 0, rotationY: tilt, scale: 1, autoAlpha: 1,
          duration: .33, ease: 'power2.out'
        }, .48 + index * .115);
      });
    }, entry);
    media.add('(max-width: 720px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(entry);
      const slides = select('.desk-exposure');
      const notes = select('.desk-caption');
      gsap.set([...slides.slice(1), ...notes.slice(1)], {autoAlpha: 0});
      const scene = gsap.timeline({
        defaults: {ease: 'none'},
        scrollTrigger: {trigger: entry.current, start: 'top top', end: 'bottom bottom', scrub: true}
      });
      scene
        .fromTo(select('.desk-art'), {yPercent: -5, scale: 1.12}, {yPercent: 6, scale: 1.07, duration: 2.8}, 0)
        .fromTo(select('.desk-clapstick'), {rotation: 0}, {rotation: -21, duration: .32, ease: 'power2.out'}, .04)
        .fromTo(select('.desk-slate'), {y: 20, rotation: -6}, {y: -12, rotation: 0, duration: 2.8}, 0)
        .fromTo(select('.desk-light'), {xPercent: -10}, {xPercent: 19, duration: 2.8}, 0)
        .fromTo(slides[0], {scale: 1.1}, {scale: 1.02, duration: .74}, 0);
      [1, 2].forEach(index => {
        const at = .78 + (index - 1) * .88;
        scene
          .to(select('.desk-clapstick'), {rotation: 0, duration: .13, ease: 'power2.in'}, at)
          .to(notes[index - 1], {autoAlpha: 0, y: -9, duration: .15}, at)
          .fromTo(slides[index], {scale: 1.17, autoAlpha: 0}, {scale: 1.02, autoAlpha: 1, duration: .47}, at + .10)
          .to(select('.desk-clapstick'), {rotation: -21, duration: .22, ease: 'power2.out'}, at + .17)
          .fromTo(notes[index], {autoAlpha: 0, y: 14}, {autoAlpha: 1, y: 0, duration: .27}, at + .23);
      });
    }, entry);
    return () => media.revert();
  }, []);

  return <section className="competition-entry" id="competition" ref={entry} aria-label="The competition">
    <div className="competition-stage">
      <div className="competition-set" aria-hidden="true" />
      <div className="competition-glow" aria-hidden="true" />
      <div className="cards" id="competition-frames" aria-label="Competition film frames">
        <article className="film-card">
          <div className="card-inner">
            <div className="pocket-still"><img src="assets/post-hero/card-theme.webp" alt="A lightbulb character leaps from an animator’s sketchbook" width="900" height="506" /></div>
            <div className="frame-caption">
            <p className="eyebrow">The theme</p>
            <h2>Animated</h2>
            <p>IT STARTS WITH A SPARK.</p>
            
            </div>
          </div>
        </article>
        <article className="film-card">
          <div className="card-inner">
            <div className="pocket-still"><img src="assets/post-hero/card-competition.webp" alt="A student film crew sets up a shot" width="900" height="506" /></div>
            <div className="frame-caption">
            <p className="eyebrow">The competition</p>
            <h2>Kalpadrishya</h2>
            
            <p>One of three prompts. A crew of 4–5. And a story only you can tell.</p>
            <button className="card-link" type="button" onClick={() => challenge.current.showModal()}>Read the challenge <span aria-hidden="true">↗</span></button>
            </div>
          </div>
        </article>
        <article className="film-card">
          <div className="card-inner">
            <div className="pocket-still"><img src="assets/post-hero/card-brief.webp" alt="A clapperboard, film, and screenplay under projector light" width="900" height="506" /></div>
            <div className="frame-caption">
            <p className="eyebrow">The film brief</p>
            <h2>Your short</h2>
            
            <p>20 February 2027. Submission specifications will be announced.</p>
            <button className="card-link" type="button" onClick={() => checklist.current.showModal()}>Creative checklist <span aria-hidden="true">↗</span></button>
            </div>
          </div>
        </article>
      </div>
    </div>
    <div className="animation-desk">
      <div className="desk-art" aria-hidden="true" />
      <div className="desk-light" aria-hidden="true" />
      <div className="desk-view">
        <div className="desk-slate" aria-hidden="true">
          <img className="desk-slate-body" src="assets/post-hero/mobile-slate.webp" alt="" />
          <div className="desk-gate">
            {['theme', 'competition', 'brief'].map(frame => <img key={frame} className="desk-exposure"
              src={'assets/post-hero/card-' + frame + '.webp'} alt="" />)}
          </div>
          <div className="desk-clapstick" />
        </div>
        <div className="desk-notes">
          <article className="desk-caption">
            <h2>It starts with a spark.</h2>
            <p>Kalpadrishya is a 72-hour filmmaking competition at Silicon University, Bhubaneswar. This season’s theme is Animated.</p>
            <p className="desk-scroll">Scroll to roll the slate <span aria-hidden="true">↓</span></p>
          </article>
          <article className="desk-caption">
            <h2>Make every frame count.</h2>
            <p>Choose one of three prompts with a crew of four or five. Write, shoot, and edit an original short film.</p>
            <button className="card-link" type="button" onClick={() => challenge.current.showModal()}>Read the challenge</button>
          </article>
          <article className="desk-caption">
            <h2>That’s a wrap.</h2>
            <p>Prepare your final cut and the materials that show how you made it.</p>
            <button className="card-link" type="button" onClick={() => checklist.current.showModal()}>Creative checklist</button>
          </article>
        </div>
      </div>
    </div>
    <dialog ref={challenge} className="festival-rulebook competition-details" aria-labelledby="competition-challenge-title">
      <form method="dialog"><button type="submit">Close ×</button></form>
      <h2 id="competition-challenge-title">The 72-hour challenge</h2>
      <p>Form a team of four or five and choose one of the three prompts. Write, shoot, edit, and design a poster for your original short film within 72 hours.</p>
    </dialog>
    <dialog ref={checklist} className="festival-rulebook competition-details" aria-labelledby="competition-checklist-title">
      <form method="dialog"><button type="submit">Close ×</button></form>
      <h2 id="competition-checklist-title">Creative checklist</h2>
      <p>Prepare one organised project folder containing:</p>
      <ul><li>Final short film</li><li>Screenplay</li><li>Raw footage</li><li>Editing timeline</li><li>Movie poster</li></ul>
    </dialog>
    <MenuDetails id="menu-rules" title="Rules">
      <ol>
        <li>Enter as an inter-college team of four or five and choose one of the three prompts.</li>
        <li>Write, shoot, edit, complete post-production, and design your poster within the 72-hour window.</li>
        <li>Submit the final film, screenplay, raw footage, editing timeline, and poster in one organised folder.</li>
        <li>Films undergo authenticity and plagiarism checks. Judges assess originality, storytelling, cinematography, editing, technical execution, and creative presentation.</li>
      </ol>
    </MenuDetails>
    <MenuDetails id="menu-jury" title="Previous Judges">
      <p><strong>Swastik Dash</strong><br />Writer, filmmaker and director</p>
      <p><strong>Mayur Mahapatra</strong><br />Director, cinematographer and producer</p>
    </MenuDetails>
    <MenuDetails id="menu-team" title="Our Team">
      <p>Kalpadrishya is presented by Silicon Social Media Cell at Silicon University, Bhubaneswar.</p>
    </MenuDetails>
    <MenuDetails id="menu-gallery" title="Gallery">
      <div className="menu-gallery-stills">
        <img loading="lazy" src="assets/post-hero/card-theme.webp" alt="A lightbulb character leaps from a sketchbook" />
        <img loading="lazy" src="assets/post-hero/card-competition.webp" alt="A student film crew sets up a shot" />
        <img loading="lazy" src="assets/post-hero/card-brief.webp" alt="A clapperboard, film and screenplay" />
      </div>
    </MenuDetails>
    <MenuDetails id="menu-contact" title="Contact">
      <p><strong>Silicon Social Media Cell</strong><br />Silicon University, Bhubaneswar, Odisha</p>
      <p>Festival contact details are to be announced.</p>
    </MenuDetails>
  </section>;
}

