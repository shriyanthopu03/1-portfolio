interface NewspaperHeadingProps {
  id: string;
  children: string;
  tilt?: "left" | "right";
}

export function NewspaperHeading({
  id,
  children,
  tilt = "left",
}: NewspaperHeadingProps) {
  return (
    <div
      className={`reveal-heading newspaper-heading-wrap newspaper-heading-wrap--${tilt}`}
      data-cursor-theme="light"
    >
      <span className="newspaper-heading__tape" aria-hidden="true" />
      <div className="newspaper-heading">
        <span className="newspaper-heading__columns" aria-hidden="true" />
        <h2 id={id} className="section-title newspaper-heading__text">
          {children}
        </h2>
      </div>
    </div>
  );
}
