"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

// ======================================================
// NAVIGATION DATA
// แก้ชื่อเมนู / ลิงก์เมนู ได้ตรงนี้
// ======================================================
const navItems = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  { label: "MOTION CAPTURE", href: "/motion-capture" },
  { label: "PRODUCTS", href: "/products" },
  { label: "PORTFOLIO", href: "/portfolio" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // ใช้ตรวจว่าตอนนี้ผู้ใช้อยู่หน้าไหน
  // เช่น /games จะทำให้เมนู GAMES เป็นสีฟ้าและมีขีดใต้
  const pathname = usePathname();

  return (
    <header className="relative z-50 w-full border-b border-white/10 bg-black">
      {/* ======================================================
          NAVBAR WRAPPER
          จุดนี้ควบคุมความกว้าง Navbar ทั้งหมด

          เดิมใช้ max-w ทำให้จอใหญ่ 2560 โลโก้ไม่ชิดซ้าย
          ตอนนี้เปลี่ยนเป็น w-full เพื่อให้โลโก้และไอคอนขยายไปใกล้ขอบจอมากขึ้น

          ปรับระยะขอบได้ที่:
          px-6                 = มือถือ / จอเล็ก
          lg:px-8              = Desktop
          min-[2200px]:px-10   = จอใหญ่ 2560×1440
      ====================================================== */}
      <div className="mx-auto flex h-20 w-full max-w-[1540px] items-center px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
        {/* ======================================================
            LOGO
            แก้รูปโลโก้ได้ที่ /public/images/valdus-logo.png
        ====================================================== */}
        <Link href="/">
          <Image
            src="/images/valdus-logo.png"
            alt="Valdus Interactive Logo"
            width={180}
            height={60}
            priority
          />
        </Link>

        {/* ======================================================
            DESKTOP MENU
            เมนูหลักบน Desktop
        ====================================================== */}
        <nav className="ml-auto hidden items-center gap-10 md:flex">
          {navItems.map((item) => {
            // ตรวจว่าเมนูไหนคือหน้าปัจจุบัน
            // HOME ต้องตรงกับ "/" เท่านั้น
            // หน้าอื่นใช้ startsWith เพื่อรองรับหน้าลูก เช่น /games/be-lost
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative pb-3 text-sm font-medium transition ${
                  isActive
                    ? "!text-red-500"
                    : "text-white/80 hover:!text-red-500"
                }`}
              >
                {item.label}

                {/* ขีดสีฟ้าใต้เมนูที่กำลัง active */}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 h-[2px] w-10 -translate-x-1/2 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.85)]" />
                )}
              </Link>
            );
          })}
        </nav>


        {/* ======================================================
            MOBILE MENU BUTTON
        ====================================================== */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="ml-auto border border-white/15 px-4 py-2 text-[11px] font-semibold tracking-[0.25em] text-white/80 md:hidden"
        >
          {isOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {/* ======================================================
          MOBILE MENU DROPDOWN
      ====================================================== */}
      {isOpen && (
        <div className="border-t border-white/10 bg-black px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-5">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-medium tracking-[0.2em] transition ${
                    isActive
                      ? "!text-red-500"
                      : "text-white/80 hover:!text-red-500"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}