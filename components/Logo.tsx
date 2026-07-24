import Image from "next/image";
import { site } from "@/lib/site";

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <Image
      src={site.logo}
      alt={`${site.name} logo`}
      width={120}
      height={123}
      className={`${className} object-contain`}
    />
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-base font-bold tracking-wide sm:text-lg ${
            light ? "text-white" : "text-royal-900"
          }`}
        >
          {site.name}
        </span>
        <span
          className={`text-[0.65rem] font-medium tracking-[0.2em] uppercase ${
            light ? "text-gold-300" : "text-gold-600"
          }`}
        >
          {site.tagline}
        </span>
      </span>
    </span>
  );
}
