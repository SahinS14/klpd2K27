import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import gsap from 'gsap';

const eras = [
  ['silent', 'silent-town', 'silent-cinema'],
  ['golden', 'golden-town', 'movie-palace'],
  ['neon', 'neon-town', 'multiplex']
];

function Art({name, className, folder = 'journey'}) {
  return <img src={'assets/' + folder + '/' + name + '.webp'} className={className} alt="" draggable="false" />;
}

function Countdown() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const time = Math.max(0, Math.floor((Date.parse('2027-02-12T00:00:00+05:30') - now) / 1000));
  const units = [Math.floor(time / 86400), Math.floor(time / 3600) % 24, Math.floor(time / 60) % 60, time % 60];
  return <div className="scene-countdown" role="timer" aria-label="Countdown to festival">
    {['Days', 'Hours', 'Minutes', 'Seconds'].map((label, i) =>
      <span className="countdown-tile" key={label}><b>{String(units[i]).padStart(2, '0')}</b><small>{label}</small></span>)}
  </div>;
}

export default function TrainHero() {
  const scene = useRef(null);
  const loop = useRef(null);
  const wantsPlayback = useRef(true);
  const [playing, setPlaying] = useState(true);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(scene);
      const duration = 33;
      const ride = gsap.timeline({repeat: -1});
      loop.current = ride;
      ride.paused(!wantsPlayback.current);
      select('.cinema-era').forEach((layer, index) => {
        const at = index * 11;
        ride.set(layer, {opacity: 1}, at)
          .fromTo(layer.querySelector('.era-distance'), {xPercent: -6}, {xPercent: 6, duration: 11, ease: 'none', immediateRender: false}, at)
          .fromTo(layer.querySelector('.era-street'), {xPercent: -11}, {xPercent: 11, duration: 11, ease: 'none', immediateRender: false}, at)
          .fromTo(select('.journey-exposure'), {opacity: 1}, {opacity: 0, duration: .65, immediateRender: false}, at)
          .to(select('.journey-exposure'), {opacity: 1, duration: .52}, at + 10.48)
          .set(layer, {opacity: 0}, at + 11);
      });
      ride.fromTo(select('.rail-ties'), {x: -48}, {x: 0, duration: 1 / 3, repeat: 98, ease: 'none'}, 0)
        .fromTo(select('.rail-arches'), {xPercent: -16.6667}, {xPercent: 0, duration: 3, repeat: 10, ease: 'none'}, 0)
        .fromTo(select('.journey-train'), {xPercent: 2}, {xPercent: -2, duration: duration / 2, yoyo: true, repeat: 1, ease: 'sine.inOut'}, 0)
        .fromTo(select('.journey-cloud'), {xPercent: -12, y: 0}, {xPercent: 12, y: -7, duration: duration / 2, yoyo: true, repeat: 1, ease: 'sine.inOut'}, 0)
        .fromTo(select('.sky-birds'), {x: '-12vw', opacity: .6}, {x: '110vw', duration, ease: 'none'}, 0)
        .fromTo(select('.train-steam'), {x: 0, opacity: 0}, {keyframes: [{x: 12, y: -8, opacity: .62}, {x: 44, y: -25, opacity: 0}], duration: 3, repeat: 10, ease: 'none'}, 0)
        .fromTo(select('.trackside'), {xPercent: -100}, {xPercent: 115, duration: 8.25, repeat: 3, ease: 'none'}, 0);
      return () => { loop.current = null; };
    }, scene);
    return () => media.revert();
  }, []);

  return <section className="cinema-journey restored-journey" aria-label="Journey through cinema">
    <div className="living-scene" ref={scene}>
      <div className="journey-art" aria-hidden="true">
        {eras.map(([era, town, theatre]) => <div key={era} className={'cinema-era era-' + era}>
          <div className="era-sky" /><div className="era-ground" />
          <div className="era-distance"><Art name={town} className="era-skyline era-skyline--left" /><Art name={town} className="era-skyline era-skyline--right" /></div>
          <div className="era-street"><Art name={town} className="era-block" /><Art name={theatre} className="era-theatre" /></div>
        </div>)}
        <div className="journey-sky">
          <Art name="dusk-cloud" className="journey-cloud journey-cloud--left" />
          <Art name="silver-cloud" className="journey-cloud journey-cloud--right" />
          <div className="journey-moon"><Art name="lunar-disc" /></div>
          <Art name="flock" folder="hero" className="sky-birds sky-birds--flock" />
          <Art name="swallow" folder="hero" className="sky-birds sky-birds--swallow" />
        </div>
        <div className="journey-exposure" />
        <div className="rail-foundation">
          <div className="valley-ridge"><Art name="tropical-ridge" className="ridge-left" /><Art name="tropical-ridge" className="ridge-right" /></div>
          <div className="valley-mist" /><div className="rail-arches" />
        </div>
        <div className="railway"><div className="rail-ties" /><div className="rail rail--far" /><div className="rail rail--near" /></div>
        <div className="journey-train"><Art name="steam" folder="hero" className="train-steam" /><Art name="locomotive" folder="hero" className="train-cars" /></div>
        <div className="trackside"><Art name="rail-signal" className="trackside-signal" /><Art name="signal-cabin" className="trackside-cabin" /></div>
        <div className="valley-foreground">
          <div className="valley-canopy"><Art name="valley-canopy" className="canopy-left" /><Art name="valley-canopy" className="canopy-right" /></div>
          <div className="valley-lamps"><Art name="valley-lamps" /><span className="lantern-light lantern-light--tall" /><span className="lantern-light lantern-light--short" /></div>
          <div className="valley-blooms"><Art name="valley-blooms" /><span className="lantern-light lantern-light--ground" /></div>
        </div>
        <div className="journey-grain" />
      </div>
      <header className="scene-controls">
        <a className="scene-brand" href="#/" aria-label="Kalpadrishya home"><span aria-hidden="true">✳</span></a>
        <div className="scene-actions">
          <button id="site-sound-toggle" className="scene-sound" type="button" aria-label="Turn soundtrack on" aria-pressed="false"><span aria-hidden="true">♫</span></button>
          <button className="scene-motion" type="button" onClick={() => { wantsPlayback.current = !playing; loop.current?.paused(playing); setPlaying(!playing); }} aria-label={playing ? 'Pause journey' : 'Play journey'}>{playing ? 'Ⅱ' : '▶'}</button>
          <button className="menu-toggle" type="button" aria-controls="projection-menu" aria-expanded="false" aria-haspopup="dialog"><span>Menu</span><span className="menu-icon" aria-hidden="true" /></button>
        </div>
      </header>
      <div className="festival-title"><p>Silicon Social Media Cell Presents</p><h1>Kalpadrishya</h1></div>
      <Countdown />
    </div>
  </section>;
}
