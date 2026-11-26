import Image from "next/image";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/constants/site";

interface LogoProps {
  className?: string;
  imageClassName?: string;
  variant?: "dark" | "light";
}

export function Logo({ className, imageClassName, variant = "dark" }: LogoProps) {
  return (
    <div
      className={cn(
        "flex items-center",
        variant === "light" && "rounded-md bg-white px-2 py-1",
        className
      )}
    >
      <Image
        src="/images/logo-transparent.png"
        alt={SITE_CONFIG.fullName}
        width={1600}
        height={471}
        className={cn("h-12 w-auto sm:h-16", imageClassName)}
        priority
      />
    </div>
  );
}
