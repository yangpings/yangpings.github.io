// Atsuki: her own chapter. Gold field, the case for her on the left, her pixel portrait
// (rebuilt from my illustration) on the right on a burgundy panel. The pages it links to
// live in public/atsuki/ (home, privacy policy, terms) for Google's sign-in screen.
const portrait = `${import.meta.env.BASE_URL}atsuki/portrait.png`;
const page = (file = '') => `${import.meta.env.BASE_URL}atsuki/${file}`;

const points = [
  ['Asks before it acts', 'Every change to my calendar or to-dos waits for my yes, enforced in code, so neither the model nor a malicious email can skip it.'],
  ['Reads pictures', 'A syllabus or a flyer becomes a repeating series of events, every other week included, with reminders before each one.'],
  ['Stays on my computer', 'A Windows app around a React chat, reachable only from my own machine, behind a key that changes every time it starts.'],
  ['Measured', '139 automated tests, and a fixed set of questions graded in code, including a prompt-injection email.'],
];

export default function AtsukiSection() {
  return <section id="atsuki" className="atsuki-section field-gold" aria-labelledby="atsuki-title" data-chapter="Atsuki">
    <div className="atsuki-copy">
      <h2 id="atsuki-title" className="code-title">Atsuki</h2>
      <p className="atsuki-lead">A personal assistant that reads my calendar, to-dos and email, and changes nothing until I press Yes.</p>
      <ul className="atsuki-points">
        {points.map(([title, text]) => <li key={title}><strong>{title}</strong>{text}</li>)}
      </ul>
      <p className="atsuki-links">
        <a className="text-link" href={page()}>About Atsuki</a>
        <a className="text-link" href={page('privacy.html')}>Privacy policy</a>
        <a className="text-link" href={page('terms.html')}>Terms of service</a>
      </p>
    </div>
    <figure className="atsuki-portrait">
      <img src={portrait} width="570" height="640" loading="lazy"
        alt="Pixel-art portrait of Atsuki: a dark bob, red eyes, and a bloody knife"/>
      <figcaption>Her portrait, rebuilt in pixels from one of my illustrations.</figcaption>
    </figure>
  </section>;
}
