type StatCardProps = {
  value: string;
  label: string;
};

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="border border-white/10 bg-red-950/10 p-8 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04]">
      <p className="text-5xl font-light tracking-[0.08em] text-white">
        {value}
      </p>

      <p className="mt-4 text-[11px] tracking-[0.28em] text-red-500">
        {label}
      </p>
    </div>
  );
}