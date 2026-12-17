// Atsuki: her own chapter. Gold field, the case for her on the left, her pixel portrait
// on the right on a burgundy panel. The button opens her page in public/atsuki/, which
// links the privacy policy and terms for Google's sign-in screen.
const portrait = `${import.meta.env.BASE_URL}atsuki/portrait.png`;
const page = `${import.meta.env.BASE_URL}atsuki/`;

const points = [
  ['Asks before it acts', 'Every change to my calendar or to-dos waits for my yes, enforced in code, so neither the model nor a malicious email can skip it.'],
  ['Reads pictures', 'A syllabus or a flyer becomes a repeating series of events, every other week included, with reminders before each one.'],
  ['Stays on my computer', 'A Windows app around a React chat, reachable only from my own machine, behind a key that changes every time it starts.'],
  ['Measured', '139 automated tests, and a fixed set of questions graded in code, including a prompt-injection email.'],
];

// What she's built with.
const stack = [
  'Claude API', 'Tool use', 'Prompt caching', 'Vision input', 'Server-side web search',
  'Human-in-the-loop approvals', 'Prompt-injection defenses', 'Code-graded evals',
  'Google Calendar', 'Google Tasks', 'Gmail', 'Google Drive', 'OAuth 2.0', 'RFC 5545 recurrence (RRULE)',
  'Python', 'asyncio', 'aiohttp WebSockets', 'React', 'TypeScript', 'Vite', 'pywebview', 'PyInstaller',
  'pytest-asyncio', 'GitHub Actions CI',
];

export default function AtsukiSection() {
  return <section id="atsuki" className="atsuki-section field-gold" aria-labelledby="atsuki-title" data-chapter="Atsuki">
    <div className="atsuki-copy">
      <h2 id="atsuki-title" className="code-title">Atsuki</h2>
      <p className="atsuki-lead">A personal assistant that reads my calendar, to-dos and email under user control.</p>
      <ul className="atsuki-points">
        {points.map(([title, text]) => <li key={title}><strong>{title}</strong>{text}</li>)}
      </ul>
      <a className="atsuki-try" href={page}>Try Atsuki</a>
      <h3 className="atsuki-stack-title">Built with</h3>
      <ul className="atsuki-stack">{stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
    </div>
    <figure className="atsuki-portrait">
      <img src={portrait} width="570" height="640" loading="lazy"
        alt="Pixel-art portrait of Atsuki: a dark bob, red eyes, and a bloody knife"/>
    </figure>
  </section>;
}
