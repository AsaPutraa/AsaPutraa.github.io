export default function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <header className="section-heading" data-reveal="mask">
      {eyebrow && (
        <span className="mask-line">
          <p className="eyebrow mask-inner">{eyebrow}</p>
        </span>
      )}
      <span className="mask-line">
        <h2 id={id} className="mask-inner mask-inner-title">
          {title}
        </h2>
      </span>
      {description && <p className="section-heading-desc">{description}</p>}
    </header>
  );
}
