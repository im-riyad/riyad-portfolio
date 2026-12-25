
type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-medium tracking-[-0.04em] text-neutral-950 sm:text-4xl md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-xl text-base leading-7 text-neutral-500 sm:text-lg sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}
