// Atsuki: her own chapter. Gold field, a plain list of what she does, and one button to her
// page in public/atsuki/ (which also links the privacy policy and terms for Google's sign-in screen).
const page = `${import.meta.env.BASE_URL}atsuki/`;

const features = [
  'Asks before it acts',
  'Reads pictures',
  'Stays on my computer',
  'Measured',
];

export default function AtsukiSection() {
  return <section id="atsuki" className="atsuki-section field-gold" aria-labelledby="atsuki-title" data-chapter="Atsuki">
    <div className="atsuki-copy">
      <h2 id="atsuki-title" className="code-title">Atsuki</h2>
      <ul className="atsuki-points">
        {features.map(feature => <li key={feature}><strong>{feature}</strong></li>)}
      </ul>
      <a className="atsuki-try" href={page}>Try Atsuki</a>
    </div>
  </section>;
}
