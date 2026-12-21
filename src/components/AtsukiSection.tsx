import { useEffect, useRef, type CSSProperties } from 'react';

// Hovering the sun spins it faster. The CSS animations keep running; only their playback
// rate is eased up and back down, so the rays never jump. Paused or reduced motion still wins.
const HOVER_RATE = 5;
function useSunSpeed() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sun = ref.current;
    if (!sun) return;
    let target = 1, rate = 1, frame = 0;
    const step = () => {
      rate += (target - rate) * .08;
      if (Math.abs(target - rate) < .01) rate = target;
      sun.getAnimations({ subtree: true }).forEach(animation => { animation.playbackRate = rate; });
      frame = rate === target ? 0 : requestAnimationFrame(step);
    };
    const go = (next: number) => { target = next; if (!frame) frame = requestAnimationFrame(step); };
    const enter = () => go(HOVER_RATE), leave = () => go(1);
    sun.addEventListener('pointerenter', enter);
    sun.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); sun.removeEventListener('pointerenter', enter); sun.removeEventListener('pointerleave', leave); };
  }, []);
  return ref;
}

// Atsuki: her own chapter, on a yandere field (near-black blood red, pink rays). On the left, a sun: "Try Atsuki" is the disc in the
// middle, with a slow ping around it, and her features are five rays that turn slowly around it (the labels stay upright).
// On the right, her call window: the recording of her live 3D self from her page, cropped to her, with the pixel
// portrait as the caller badge in its corner. "Built with" drifts underneath, in the hand of the hero's drift.
// The film plays only while on screen, and holds still for reduced motion or the site's pause switch.
// The button opens her page in public/atsuki/, which links the privacy policy and terms for
// Google's sign-in screen.
const portrait = `${import.meta.env.BASE_URL}atsuki/portrait.png`;
const film = `${import.meta.env.BASE_URL}atsuki/shots/her.webm`;
const poster = `${import.meta.env.BASE_URL}atsuki/shots/her-poster.jpg`;
const page = `${import.meta.env.BASE_URL}atsuki/`;

const features = ['Asks before it acts', 'Video-calls you', 'Remembers months back', 'Follows you to your iPhone', 'Measured, not guessed'];

// What she's built with.
const stack = ['Claude API', 'Tool use', 'Evals + LLM judge', 'BM25 retrieval', 'Web Push', 'three.js + VRM'];

function useFilm(paused: boolean) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) { video.pause(); return; }
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {}); else video.pause();
    }, { threshold: .15 });
    watch.observe(video);
    return () => watch.disconnect();
  }, [paused]);
  return ref;
}

export default function AtsukiSection({ paused = false }: { paused?: boolean }) {
  const sunRef = useSunSpeed();
  const filmRef = useFilm(paused);
  return <section id="atsuki" className="atsuki-section field-yandere" aria-labelledby="atsuki-title" data-chapter="Atsuki">
    <header className="atsuki-head">
      <h2 id="atsuki-title" className="code-title">Atsuki</h2>
      <p className="atsuki-lead">A yandere secretary on a video call and on your iPhone: she reads your calendar, to-dos and email, plays your music and writes your files, asks before every change, and every reply is measured.</p>
    </header>
    <div className="atsuki-copy">
      <div className="atsuki-sun" ref={sunRef}>
        <ul className="atsuki-rays" aria-label="Features">
          {features.map((feature, index) => <li key={feature} style={{ '--a': `${index * 72 - 90}deg` } as CSSProperties}>
            <span className="atsuki-ray" aria-hidden="true"/>
            <span className="atsuki-ray-tip"><strong>{feature}</strong></span>
          </li>)}
        </ul>
        <span className="atsuki-ping" aria-hidden="true"/>
        <span className="atsuki-ping is-late" aria-hidden="true"/>
        <a className="atsuki-try" href={page}>Try Atsuki</a>
      </div>
    </div>
    <figure className="atsuki-call">
      <a className="atsuki-call-frame" href={page} tabIndex={-1} aria-hidden="true">
        <video ref={filmRef} muted loop playsInline preload="metadata" poster={poster} width="1600" height="900">
          <source src={film} type="video/webm"/>
        </video>
      </a>
      <img className="atsuki-badge" src={portrait} width="570" height="640" loading="lazy"
        alt="Pixel-art portrait of Atsuki: a dark bob, red eyes, and a bloody knife"/>
      <figcaption>Her live 3D self</figcaption>
    </figure>
    <div className="atsuki-built">
      <h3 className="atsuki-stack-title">Built with</h3>
      <ul className="sr-only">{stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
      <div className="atsuki-drift" aria-hidden="true">
        {[{ speed: 46 }, { speed: 58, reverse: true }].map((row, i) => <div key={i} className={`atsuki-drift-row${row.reverse ? ' is-reverse' : ''}`} style={{ animationDuration: `${row.speed}s` }}>
          {[0, 1].map(copy => <span key={copy} className="drift-set">{(row.reverse ? [...stack].reverse() : stack).map(tool => <span key={tool} className="atsuki-drift-word">{tool}</span>)}</span>)}
        </div>)}
      </div>
    </div>
  </section>;
}
