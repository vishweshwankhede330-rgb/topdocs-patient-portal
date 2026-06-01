"use client";

import { motion } from "framer-motion";
import { LoadingState } from "@/components/shared/loading-state";
import { NextStepCard } from "@/components/shared/next-step-card";
import { usePortalOverview } from "@/hooks/use-portal-overview";
import { cn } from "@/lib/utils";

const trustCards = [
  {
    title: "Specialist-Led Care",
    description: "Every consultation is carefully reviewed and matched with the most suitable specialist.",
    className: "bg-[#EEF6F2]"
  },
  {
    title: "Top Medical Specialists",
    description: "Doctors trained at leading medical institutions across India.",
    className: "bg-[#F2F7F4]"
  },
  {
    title: "Private & Secure",
    description: "Your medical information remains confidential and protected.",
    className: "bg-[#EEF5F7]"
  },
  {
    title: "Free Follow-Up Consultation",
    description: "Additional follow-up support to ensure continuity of care.",
    className: "bg-[#F3F8F6]"
  }
];

export function DashboardClient() {
  const { data, isLoading } = usePortalOverview();

  if (isLoading || !data) {
    return <LoadingState />;
  }

  const firstName = data.patient.fullName.split(" ")[0];

  return (
    <div className="portal-dashboard min-w-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_10%_2%,rgba(15,118,110,0.12),transparent_28rem),radial-gradient(circle_at_90%_8%,rgba(46,159,107,0.13),transparent_28rem),linear-gradient(180deg,#F4F9FF_0%,#F7FCFA_100%)] px-4 py-4 sm:px-0 sm:py-0">
      <section className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-[2.35rem] border border-white/70 bg-white/82 shadow-[0_24px_70px_rgba(15,23,42,0.07)] ring-1 ring-white/70 backdrop-blur-[20px]">
          <div className="relative px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.13),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(46,159,107,0.15),transparent_42%)]" />
            <div className="relative grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,34%)]">
              <div className="min-w-0">
                <p className="inline-flex rounded-full border border-[#D9EFE5] bg-[#F3FBF7] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#2D8C67]">
                  Consultation request received
                </p>
                <h1 className="font-display mt-5 text-balance text-[2.4rem] text-[#0F172A] sm:text-[3.9rem]">
                  Welcome, <span className="text-[#0EA5E9]">{firstName}</span>
                </h1>
                <p className="mt-5 max-w-3xl text-lg font-normal leading-[1.8] text-[#475569]">
                  Your consultation request has been successfully received.
                </p>
                <p className="mt-2 max-w-3xl text-lg font-normal leading-[1.8] text-[#475569]">
                  Our medical team will guide you through every step of your consultation journey.
                </p>
              </div>

              <div className="rounded-[1.65rem] border border-white/70 bg-white/62 p-5 shadow-[0_18px_48px_rgba(15,23,42,0.07)] ring-1 ring-white/70 backdrop-blur-[20px]">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F766E]">Current Status</p>
                <p className="mt-4 text-2xl font-bold leading-tight text-[#0F172A]">
                  Consultation Request Received
                </p>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  Your case is currently under review by the Top Docs medical team.
                </p>
                <NextStepCard
                  href="/portal/assignment"
                  title="Specialist Assignment"
                  actionLabel="Continue"
                  className="mt-5 bg-[#EAF8F2]/80"
                />
              </div>
            </div>
          </div>
        </div>

        <SectionDivider />

        <section>
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#0F766E]">Why Patients Trust Top Docs</p>
            <h2 className="font-display mt-3 text-2xl text-[#0F172A] sm:text-3xl">
              Care that feels personally managed
            </h2>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {trustCards.map((card, index) => (
              <motion.article
                key={card.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={cn(
                  "flex h-full min-h-[22rem] flex-col rounded-[2rem] border border-[rgba(15,23,42,0.05)] p-7 shadow-[0_18px_55px_rgba(15,23,42,0.045)] transition duration-300 ease-out hover:shadow-[0_28px_70px_rgba(15,23,42,0.075)]",
                  card.className
                )}
              >
                <p className="font-display text-[4.1rem] font-semibold leading-[0.9] tracking-[-0.06em] text-[#1E352F] sm:text-[4.85rem]">
                  {String(index + 1).padStart(2, "0")}.
                </p>
                <div className="mt-auto pt-10">
                  <h3 className="font-display text-[1.85rem] font-semibold leading-[1.02] tracking-[-0.045em] text-[#0D2433] sm:text-[2.05rem]">
                    {card.title}
                  </h3>
                  <p className="mt-6 text-[1.05rem] font-normal leading-8 tracking-[-0.01em] text-[#425466]">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
}

function SectionDivider() {
  return <div className="my-8 h-px w-full bg-[linear-gradient(90deg,transparent,#0F766E,#2E9F6B,transparent)] opacity-35" />;
}
