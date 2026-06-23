import Image from "next/image";
import Link from "next/link";

type Project = {
  title: string;
  status: string;
  description: string;
  image: string;
  href: string;
  action: string;
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={project.href}
      className="group relative h-[250px] cursor-pointer overflow-hidden rounded-md border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] min-[2200px]:h-[300px]"
    >
      {/* ======================================================
          CARD IMAGE
          รูปพื้นหลัง + ซูม/สว่างขึ้นเมื่อเอาเมาส์วาง
      ====================================================== */}
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover object-center opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:brightness-110 group-hover:opacity-90"
      />

      {/* ======================================================
          OVERLAY
          ทำให้ตัวหนังสืออ่านง่าย
      ====================================================== */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* ======================================================
          CARD CONTENT
          STATUS ยึดด้านบน / ACTION อยู่ล่าง
      ====================================================== */}
      <div className="absolute inset-0 flex flex-col px-7 py-7 min-[2200px]:px-8 min-[2200px]:py-8">
        <span className="w-fit rounded-full bg-blue-500/15 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-blue-400 min-[2200px]:text-[10px]">
          {project.status}
        </span>

        <h3 className="mt-6 text-[24px] font-black uppercase leading-none tracking-[0.14em] text-white min-[2200px]:text-[30px]">
          {project.title}
        </h3>

        <p className="mt-4 line-clamp-2 max-w-[260px] text-[13px] leading-6 text-white/70 min-[2200px]:max-w-[360px] min-[2200px]:text-[14px] min-[2200px]:leading-7">
          {project.description}
        </p>

        <div className="mt-auto">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-400 transition-all duration-300 group-hover:text-blue-300 min-[2200px]:text-[11px]">
            {project.action} →
          </span>
        </div>
      </div>
    </Link>
  );
}