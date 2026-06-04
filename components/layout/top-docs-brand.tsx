import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type TopDocsBrandProps = {
  href?: string;
  className?: string;
  logoClassName?: string;
  textClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
};

export function TopDocsBrand({
  href = "/portal",
  className,
  logoClassName,
  textClassName,
  titleClassName,
  subtitleClassName
}: TopDocsBrandProps) {
  return (
    <Link href={href} className={cn("flex min-w-0 items-center gap-3", className)}>
      <Image
        src="/top-docs.jpg"
        alt="Top Docs"
        width={112}
        height={112}
        priority
        className={cn("h-12 w-12 shrink-0 rounded-2xl object-contain lg:h-14 lg:w-14", logoClassName)}
      />
      <div className={cn("min-w-0", textClassName)}>
        <p className={cn("truncate text-sm font-bold leading-5 text-slate-950", titleClassName)}>Top Docs</p>
        <p className={cn("truncate text-xs font-medium text-muted-foreground", subtitleClassName)}>Patient Portal</p>
      </div>
    </Link>
  );
}
