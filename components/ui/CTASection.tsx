import PrimaryButton from "./PrimaryButton";

type CTASectionProps = {
  label: string;
  title: string;
  buttonText: string;
  buttonHref: string;
};

export default function CTASection({
  label,
  title,
  buttonText,
  buttonHref,
}: CTASectionProps) {
  return (
    <section className="px-6 pb-28">
      <div className="mx-auto max-w-7xl border border-white/10 bg-red-950/10 p-10 md:p-14">
        <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
          {label}
        </p>

        <h2 className="whitespace-pre-line max-w-3xl text-4xl font-light leading-tight tracking-[0.08em] md:text-6xl">
          {title}
        </h2>

        <div className="mt-8">
          <PrimaryButton href={buttonHref}>
            {buttonText}
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}