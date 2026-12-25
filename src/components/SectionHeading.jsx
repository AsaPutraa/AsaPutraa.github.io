export default function SectionHeading({ title, description, id }) {
  return (
    <header className="section-heading" data-reveal>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}
