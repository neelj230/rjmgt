interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center">
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-neutral-900">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-neutral-700 mt-3">{subtitle}</p>
      )}
    </div>
  );
}
