import SectionTitle from "./SectionTitle";

type PageHeroProps = {
  label: string;
  title: string;
  description?: string;
};

export default function PageHero({ label, title, description }: PageHeroProps) {
  return (
    <section className="px-6 pb-24 pt-36">
      <div className="mx-auto max-w-7xl">
        <SectionTitle label={label} title={title} description={description} />

        <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />
      </div>
    </section>
  );
}