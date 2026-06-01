"use client";

import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type NextStepCardProps = {
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  title: string;
  description?: string;
  actionLabel?: string;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  glow?: "teal" | "blueGreen";
};

const cardClassName =
  "group block w-full rounded-[1.5rem] p-5 text-left transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(15,118,110,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]";

function CardContent({
  title,
  description,
  actionLabel,
  children
}: Omit<NextStepCardProps, "href" | "onClick" | "className" | "disabled">) {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0F766E]">
        Next Step
      </p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[22px] font-bold leading-tight text-[#0F172A]">{title}</p>
          {description ? <p className="mt-2 text-[15px] font-medium leading-7 text-[#334155]">{description}</p> : null}
          {children}
        </div>
        {actionLabel ? (
          <span
            className="inline-flex h-11 shrink-0 items-center rounded-full bg-[linear-gradient(135deg,#0F766E,#2E9F6B)] px-5 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(15,118,110,0.18)] transition"
          >
            {actionLabel}
          </span>
        ) : null}
      </div>
    </>
  );
}

export function NextStepCard({
  href,
  onClick,
  title,
  description,
  actionLabel,
  children,
  className,
  disabled,
  glow = "teal"
}: NextStepCardProps) {
  const glowClassName = glow === "blueGreen" ? "td-blue-green-glow-card" : "td-glow-card";

  if (href && !disabled) {
    return (
      <Link href={href} className={cn(glowClassName, cardClassName, "cursor-pointer", className)}>
        <CardContent title={title} description={description} actionLabel={actionLabel}>
          {children}
        </CardContent>
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        glowClassName,
        cardClassName,
        disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer",
        className
      )}
    >
      <CardContent title={title} description={description} actionLabel={actionLabel}>
        {children}
      </CardContent>
    </button>
  );
}
