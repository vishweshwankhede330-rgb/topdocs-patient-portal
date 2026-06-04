"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProgressTracker } from "@/components/layout/progress-tracker";

const previousStepByPath = [
  { match: "/portal/prescription", href: "/portal/consultation" },
  { match: "/portal/consultation", href: "/portal/payment" },
  { match: "/portal/medical-reports", href: "/portal/payment" },
  { match: "/portal/payment", href: "/portal/slots" },
  { match: "/portal/slots", href: "/portal/doctor-profile" },
  { match: "/portal/slot-selection", href: "/portal/doctor-profile" },
  { match: "/portal/doctor-profile", href: "/portal/medical-reports" },
  { match: "/portal/assignment", href: "/portal" }
];

function getPreviousStepHref(pathname: string) {
  return previousStepByPath.find((item) => pathname.startsWith(item.match))?.href;
}

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname === "/portal";
  const previousHref = getPreviousStepHref(pathname);
  const showShellBack =
    !pathname.startsWith("/portal/assignment") &&
    !pathname.startsWith("/portal/medical-reports") &&
    !pathname.startsWith("/portal/doctor-profile") &&
    !pathname.startsWith("/portal/payment") &&
    !pathname.startsWith("/portal/consultation") &&
    !pathname.startsWith("/portal/slots") &&
    !pathname.startsWith("/portal/slot-selection");

  return (
    <div className={cn("min-h-screen bg-[#FAFBF8]", isDashboard && "bg-[#FAFBF8]")}>
      <div className="flex min-h-screen flex-col md:flex-row">
        <ProgressTracker pathname={pathname} />

        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 md:px-7 md:py-10 lg:px-7 lg:py-12 xl:px-8 2xl:px-10">
          <div className={cn("min-w-0", !isDashboard && "pb-8")}>{children}</div>

          {!isDashboard && previousHref && showShellBack ? (
            <div className="mx-auto mt-5 max-w-5xl">
              <Link
                href={previousHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-4 text-[15px] font-semibold text-[#0369A1] transition duration-300 hover:-translate-x-1 hover:bg-[#E0F2FE]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
