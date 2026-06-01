"use client";

import { useSearchParams } from "next/navigation";
import { Clock3, LockKeyhole, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NextStepCard } from "@/components/shared/next-step-card";

export function ConsultationClient() {
  const searchParams = useSearchParams();
  const selectedTime = searchParams.get("time") ?? "9:00 AM";

  return (
    <div className="portal-consultation-page td-blue-green-page min-w-0 px-4 py-4 sm:px-0 sm:py-0">
      <section className="mx-auto max-w-5xl">
        <div className="inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
          Appointment Confirmed
        </div>
        <h1 className="font-display mt-4 text-[1.75rem] text-slate-950 sm:text-[2.25rem]">
          Your Consultation Is Confirmed
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
          Your payment is complete. Meeting access will open closer to your scheduled consultation time.
        </p>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.75rem] p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[1.15rem] bg-slate-50 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0F766E] shadow-sm">
              <Clock3 className="h-4.5 w-4.5" />
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Scheduled Time</p>
            <p className="mt-1 text-sm font-semibold text-slate-950">{selectedTime}</p>
          </div>
          <div className="rounded-[1.15rem] bg-slate-50 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0F766E] shadow-sm">
              <Video className="h-4.5 w-4.5" />
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Meeting Status</p>
            <p className="mt-1 text-sm font-semibold text-slate-950">Room locked until appointment window</p>
          </div>
          <div className="rounded-[1.15rem] bg-slate-50 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0F766E] shadow-sm">
              <LockKeyhole className="h-4.5 w-4.5" />
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Zoom Details</p>
            <p className="mt-1 text-sm font-semibold text-slate-950">Link activates before consultation</p>
          </div>
        </div>

        <div className="mt-5 rounded-[1.35rem] border border-[rgba(15,118,110,0.10)] bg-[#EAF8F2]/70 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0F766E] shadow-sm">
              <LockKeyhole className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="font-display text-lg text-slate-950">Join Meeting</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                The consultation room will become available before the appointment.
              </p>
            </div>
          </div>
          <Button disabled size="lg" className="mt-4 h-12 w-full rounded-[1.15rem]">
            Join Meeting
          </Button>
        </div>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.5rem] p-4 text-center sm:p-5">
        <div className="mx-auto max-w-xl">
          <NextStepCard
            href="/portal/prescription"
            title="Prescription"
            description="Continue to prescription status after your consultation."
            actionLabel="View status"
            className="p-3.5"
            glow="blueGreen"
          />
        </div>
      </section>
    </div>
  );
}
