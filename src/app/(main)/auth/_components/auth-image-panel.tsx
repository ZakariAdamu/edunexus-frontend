"use client";

import { useState } from "react";

import Image from "next/image";
import { usePathname } from "next/navigation";

import { GraduationCap } from "lucide-react";

export function AuthImagePanel() {
  const pathname = usePathname();
  const isRegisterPage = pathname.startsWith("/auth/register");
  const imageUrl = isRegisterPage
    ? process.env.NEXT_PUBLIC_AUTH_REGISTER_IMAGE_URL?.trim()
    : process.env.NEXT_PUBLIC_AUTH_LOGIN_IMAGE_URL?.trim();
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showImage = Boolean(imageUrl) && imageUrl !== failedUrl;

  return (
    <section
      aria-label="EduNexus school community"
      className="relative isolate h-full w-full overflow-hidden bg-[#080B08]"
      data-auth-image-for={isRegisterPage ? "register" : "login"}
    >
      {showImage && imageUrl ? (
        <Image
          src={imageUrl}
          alt="Students learning together in a school classroom"
          fill
          sizes="(max-width: 1023px) 50vw, 50vw"
          unoptimized
          className="object-cover object-center"
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#151A16]">
          <div className="absolute inset-0 bg-[linear-gradient(145deg,#151A16_0%,#080B08_100%)]" />
          <div className="absolute inset-y-[14%] right-[9%] w-[56%] rounded-[45%] border border-[#39FF14]/15" />
          <div className="absolute inset-y-[21%] right-[16%] w-[42%] rounded-[45%] border border-white/10" />
          <GraduationCap className="absolute top-1/2 right-[24%] size-28 -translate-y-1/2 text-[#39FF14]/20" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#080B08]/95 via-[#080B08]/15 to-[#080B08]/10"
      />

      <div className="absolute inset-x-7 bottom-8 z-10 max-w-xl lg:inset-x-10 lg:bottom-12">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl border border-[#39FF14]/35 bg-[#080B08]/50 text-[#39FF14]">
            <GraduationCap className="size-5" aria-hidden="true" />
          </span>
          <h1 className="text-2xl font-semibold text-white">EduNexus</h1>
        </div>
        <p className="mt-4 text-sm font-semibold text-[#39FF14]">Learn · Manage · Thrive</p>
        <p className="mt-2 max-w-lg text-sm leading-6 text-white/90 sm:text-base sm:leading-7">
          Empowering schools, connecting communities and transforming learning through intelligent education technology.
        </p>
      </div>
    </section>
  );
}
