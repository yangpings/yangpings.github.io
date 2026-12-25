import { useEffect, useRef } from 'react';

// Atsuki: her own chapter, on a yandere field (near-black blood red, pink). The chapter is her calling you.
// Her live 3D self (the recording from her page) fills a wide stage; her words sit over it on the left with a
// slide-to-answer control whose knob is her pixel portrait (sliding it all the way, or Enter from the keyboard,
// opens her page). On the right her messages arrive one by one, each first as a typing bubble, and between them
// they show what she does: asks before a change, plays your music, remembers, follows you to your phone, and
// measures each reply. "Built with" drifts underneath, in the hand of the hero's drift.
// The film plays only while on screen and holds still for reduced motion or the site's pause switch. Without
// script everything is shown at once. Her page in public/atsuki/ links the privacy policy and terms for Google.
const portrait = `${import.meta.env.BASE_URL}atsuki/portrait.png`;
const film = `${import.meta.env.BASE_URL}atsuki/shots/her.webm`;
const poster = `${import.meta.env.BASE_URL}atsuki/shots/her-poster.jpg`;
const page = `${import.meta.env.BASE_URL}atsuki/`;

type Line = { from: 'her' | 'you'; text: string; ask?: boolean; note?: string; lang?: string };
const chat: Line[] = [
  { from: 'her', text: 'Your advisor moved the sync to 3 pm. Shall I push the gym to 6?', ask: true },
  { from: 'you', text: 'Yes please' },
  { from: 'her', text: 'Done, both are in your calendar. Putting on Mixed Nuts while you work.' },
  { from: 'her', text: 'You told me in March early meetings wear you out. Keep tomorrow morning free?', note: 'Sent to your phone too' },
  { from: 'her', text: 'おつかれ～！！今日の予定はあと一個だけだよ', lang: 'ja', note: 'In Japanese or Chinese, if you switch her' },
  { from: 'her', text: 'Leave by 6:05 for the gym. Harbor Fwy, 18 minutes.', note: 'She plans the way there' },
];

// What she's built with.
const stack = ['Claude API', 'Tool use', 'Adaptive model routing', 'Evals + LLM judge', 'BM25 retrieval', 'Local LLM', 'Kokoro speech', 'Web Push', 'three.js + VRM'];

function useFilm(paused: boolean) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { video.pause(); return; }
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {}); else video.pause();
    }, { threshold: .15 });
    watch.observe(video);
    return () => watch.disconnect();
  }, [paused]);
  return ref;
}

// Slide to answer: drag the knob to the end of the track to open her page. A drag that stops short springs
// back; a press or tap does nothing. Enter from the keyboard follows the link.
function useAnswer() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const link = ref.current;
    const knob = link?.querySelector<HTMLElement>('.atsuki-knob');
    if (!link || !knob) return;
    let origin = 0, x = 0, dragging = false, moved = false;
    const max = () => Math.max(1, link.clientWidth - knob.offsetWidth - 12);
    const place = (value: number) => {
      x = value;
      knob.style.transform = `translateX(${value}px)`;
      link.style.setProperty('--slid', String(value / max()));
    };
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      dragging = true; moved = false; origin = event.clientX - x;
      knob.setPointerCapture(event.pointerId);
      link.classList.add('is-dragging');
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const value = Math.min(max(), Math.max(0, event.clientX - origin));
      if (value > 4) moved = true;
      place(value);
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      link.classList.remove('is-dragging');
      if (moved && x >= max() - 4) {
        place(max());
        link.classList.add('is-done');
        window.setTimeout(() => { location.href = link.href; }, 420);
      }
      else place(0);
    };
    // A press or tap never opens her page: only a full slide does (it navigates itself, below).
    // Enter from the keyboard still follows the link, as there is no way to slide from there.
    const click = (event: MouseEvent) => { if (event.detail > 0) event.preventDefault(); moved = false; };
    // A link is draggable by default; the browser's own drag would cancel the slide.
    const noDrag = (event: DragEvent) => event.preventDefault();
    link.addEventListener('dragstart', noDrag);
    knob.addEventListener('pointerdown', down);
    knob.addEventListener('pointermove', move);
    knob.addEventListener('pointerup', up);
    knob.addEventListener('pointercancel', up);
    link.addEventListener('click', click);
    return () => {
      knob.removeEventListener('pointerdown', down);
      knob.removeEventListener('pointermove', move);
      knob.removeEventListener('pointerup', up);
      knob.removeEventListener('pointercancel', up);
      link.removeEventListener('click', click);
      link.removeEventListener('dragstart', noDrag);
    };
  }, []);
  return ref;
}

export default function AtsukiSection({ paused = false }: { paused?: boolean }) {
  const filmRef = useFilm(paused);
  const answerRef = useAnswer();
  return <section id="atsuki" className="atsuki-section field-yandere" aria-labelledby="atsuki-title" data-chapter="Atsuki">
    <h2 id="atsuki-title" className="code-title">Atsuki</h2>
    <div className="atsuki-stage">
      <div className="atsuki-film">
        <video ref={filmRef} muted loop playsInline preload="metadata" poster={poster} width="1600" height="900" aria-hidden="true">
          <source src={film} type="video/webm"/>
        </video>
      </div>
      <div className="atsuki-copy">
        <h3 className="atsuki-line">Your 2D assistant</h3>
        <p className="atsuki-lead">She runs your calendar, tasks and email, plans your routes, plays your music and reads your research. She keeps you company on screen and at game night, speaks English, Japanese and Chinese, and asks before every change, on your computer and your phone.</p>
        <a className="atsuki-answer" href={page} ref={answerRef} draggable={false}>
          <span className="atsuki-fill" aria-hidden="true"/>
          <span className="atsuki-knob" aria-hidden="true"><img src={portrait} width="570" height="640" alt="" draggable={false}/></span>
          <span className="atsuki-answer-text" aria-hidden="true">slide to meet Atsuki</span>
          <span className="atsuki-answer-done" aria-hidden="true">opening…</span>
          <span className="sr-only">Meet Atsuki</span>
        </a>
      </div>
      <ol className="atsuki-chat" aria-label="Her messages">
        {chat.map((line, index) => <li key={index} className={`atsuki-msg is-${line.from}`}>
          {line.from === 'her' && <span className="atsuki-dots" aria-hidden="true"><i/><i/><i/></span>}
          <span className="sr-only">{line.from === 'her' ? 'Atsuki: ' : 'You: '}</span>
          <span className="atsuki-words" lang={line.lang}>{line.text}</span>
          {line.ask && <span className="atsuki-asks" aria-hidden="true"><b>Yes</b><b>Not now</b></span>}
          {line.note && <small className="atsuki-note">{line.note}</small>}
        </li>)}
      </ol>
    </div>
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
