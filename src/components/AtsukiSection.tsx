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

// Atsuki: her own chapter. Gold field. On the left, a sun: "Try Atsuki" is the disc in the
// middle and her features are five rays that turn slowly around it (the labels stay upright).
// Title and one-line description run across the top; the portrait sits on the right on a
// burgundy panel, a little lower; "Built with" runs underneath both.
// The button opens her page in public/atsuki/, which links the privacy policy and terms for
// Google's sign-in screen.
const portrait = `${import.meta.env.BASE_URL}atsuki/portrait.png`;
const page = `${import.meta.env.BASE_URL}atsuki/`;

const features = ['Asks before it acts', 'Reads pictures', 'Stays on your computer', 'Morning check-ins', 'Measured'];

// What she's built with.
const stack = [
  'Claude API', 'Tool use', 'Prompt caching', 'Vision input', 'Human-in-the-loop approvals',
  'Prompt-injection defenses', 'Code-graded evals', 'Google Workspace APIs', 'aiohttp WebSockets', 'React + TypeScript',
];

export default function AtsukiSection() {
  const sunRef = useSunSpeed();
  return <section id="atsuki" className="atsuki-section field-gold" aria-labelledby="atsuki-title" data-chapter="Atsuki">
    <header className="atsuki-head">
      <h2 id="atsuki-title" className="code-title">Atsuki</h2>
      <p className="atsuki-lead">A personal assistant that reads your calendar, to-dos and email under user control.</p>
    </header>
    <div className="atsuki-copy">
      <div className="atsuki-sun" ref={sunRef}>
        <ul className="atsuki-rays" aria-label="Features">
          {features.map((feature, index) => <li key={feature} style={{ '--a': `${index * 72 - 90}deg` } as CSSProperties}>
            <span className="atsuki-ray" aria-hidden="true"/>
            <span className="atsuki-ray-tip"><strong>{feature}</strong></span>
          </li>)}
        </ul>
        <a className="atsuki-try" href={page}>Try Atsuki</a>
      </div>
    </div>
    <figure className="atsuki-portrait">
      <img src={portrait} width="570" height="640" loading="lazy"
        alt="Pixel-art portrait of Atsuki: a dark bob, red eyes, and a bloody knife"/>
    </figure>
    <div className="atsuki-built">
      <h3 className="atsuki-stack-title">Built with</h3>
      <ul className="atsuki-stack">{stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
    </div>
  </section>;
}
