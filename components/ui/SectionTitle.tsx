type SectionTitleProps = {
  label: string;
  title: string;
  description?: string;
};

export default function SectionTitle({
  label,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div>
      <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
        {label}
      </p>

      <h2 className="whitespace-pre-line text-4xl font-light leading-tight tracking-[0.08em] text-white md:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mt-8 max-w-2xl text-base leading-8 text-white/60">
          {description}
        </p>
      )}
    </div>
  );
}