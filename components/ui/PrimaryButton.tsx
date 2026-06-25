import Link from "next/link";

type PrimaryButtonProps = {
  href: string;
  children: React.ReactNode;
};

export default function PrimaryButton({ href, children }: PrimaryButtonProps) {
  return (
    <Link
      href={href}
      className="inline-block border border-red-500/70 px-8 py-4 text-[12px] font-semibold tracking-[0.18em] text-white transition-all duration-300 hover:border-red-500 hover:bg-red-500/10 hover:shadow-[0_0_28px_rgba(239,68,68,0.35)]"
    >
      {children}
    </Link>
  );
}