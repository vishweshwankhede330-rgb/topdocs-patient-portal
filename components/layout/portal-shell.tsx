"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProgressTracker } from "@/components/layout/progress-tracker";
import { TopDocsBrand } from "@/components/layout/top-docs-brand";

const navItems = [
  { href: "/portal", label: "Dashboard", icon: Home }
];

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname === "/portal";

  return (
    <div className={cn("min-h-screen", isDashboard && "bg-[linear-gradient(180deg,#F4F9FF_0%,#F7FCFA_100%)]")}>
      <header className="sticky top-0 z-40 border-b bg-white/82 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <TopDocsBrand />
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-2xl px-4 text-sm font-semibold transition",
                    isActive ? "bg-[#EAF8F2] text-[#0F766E]" : "text-slate-500 hover:bg-slate-100 hover:text-slate-950"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-0 py-6 sm:px-6 lg:px-8 lg:py-9">
        <div className="mx-auto max-w-6xl px-4 sm:px-0">
          <ProgressTracker pathname={pathname} />
        </div>
        <div className="mt-6 min-w-0 pb-24 lg:pb-8">{children}</div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white/92 px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-sm grid-cols-1 gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-12 items-center justify-center gap-2 rounded-2xl text-sm font-semibold",
                  isActive
                    ? "bg-[linear-gradient(135deg,#0F766E,#2E9F6B)] text-white shadow-lg shadow-emerald-500/20"
                    : "bg-slate-100 text-slate-600"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
