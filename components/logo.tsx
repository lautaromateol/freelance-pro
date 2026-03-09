import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  textClassName?: string;
  showText?: boolean;
}

export function Logo({ textClassName, showText = true }: LogoProps) {
  return (
    <Link href="/" className="flex items-center gap-x-2.5 group select-none">
      <div className="relative size-8 shrink-0">
        <Image
          src="/logo.svg"
          fill
          className="object-contain"
          alt="FreelancePro logo"
        />
      </div>
      {/* {showText && (
        <span
          className={cn(
            "font-display font-bold text-[25px] leading-none tracking-[-0.01em] hidden sm:inline-flex items-baseline gap-[2px]",
            textClassName
          )}
        >
          FreelancePRO
        </span>
      )} */}
    </Link>
  );
}
