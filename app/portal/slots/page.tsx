"use client";

import * as React from "react";
import { NextStepCard } from "@/components/shared/next-step-card";
import { cn } from "@/lib/utils";

const availableDates = [
  { id: "2026-06-01", weekday: "Mon", day: "1", month: "Jun" },
  { id: "2026-06-02", weekday: "Tue", day: "2", month: "Jun" },
  { id: "2026-06-03", weekday: "Wed", day: "3", month: "Jun" },
  { id: "2026-06-04", weekday: "Thu", day: "4", month: "Jun" },
  { id: "2026-06-05", weekday: "Fri", day: "5", month: "Jun" }
];

const slotGroups = [
  {
    label: "Morning",
    slots: ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM"]
  },
  {
    label: "Afternoon",
    slots: ["1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM"]
  },
  {
    label: "Evening",
    slots: ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM"]
  }
];

function SlotGroupLabel({ label }: { label: string }) {
  return (
    <span className="inline-flex h-9 items-center rounded-full bg-[#EAF8F2] px-4 text-sm font-semibold leading-none text-[#0F172A]">
      {label}
    </span>
  );
}

function formatSelectedDate(dateId: string) {
  const date = availableDates.find((item) => item.id === dateId);
  return date ? `${date.weekday}, ${date.day} ${date.month}` : "Select a date";
}

export default function SlotsPage() {
  const [selectedSlot, setSelectedSlot] = React.useState({
    dateId: availableDates[0].id,
    time: slotGroups[0].slots[0]
  });
  const selectedDateLabel = formatSelectedDate(selectedSlot.dateId);
  const paymentHref = `/portal/payment?date=${encodeURIComponent(selectedDateLabel)}&time=${encodeURIComponent(selectedSlot.time)}`;

  return (
    <div className="portal-slots-page td-blue-green-page min-w-0 px-4 py-4 sm:px-0 sm:py-0">
      <section className="mx-auto max-w-5xl">
        <div className="inline-flex rounded-full border border-[#0F766E]/10 bg-[#EAF8F2] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0F766E]">
          Doctor Assigned
        </div>
        <h1 className="font-display mt-4 text-[2rem] text-[#0F172A] sm:text-[2.25rem]">
          Choose Your Consultation Slot
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#64748B]">
          Select a convenient time for your consultation with Dr. Kirti Sinha.
        </p>
      </section>

      <section className="mx-auto mt-4 max-w-5xl">
        <div className="td-blue-green-glow-card rounded-[1.85rem] p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl text-[#0F172A] sm:text-3xl">
                Available Consultation Slots
              </h2>
              <p className="mt-2 text-base leading-7 text-[#64748B]">Select a convenient consultation time.</p>
            </div>
            <p className="text-sm font-semibold text-[#64748B]">All timings are shown in IST</p>
          </div>

          <div className="-mx-1 mt-6 overflow-x-auto px-1 pb-2">
            <div className="flex min-w-max gap-4">
              {availableDates.map((date) => {
                const isSelected = selectedSlot.dateId === date.id;
                return (
                  <button
                    key={date.id}
                    type="button"
                    onClick={() => setSelectedSlot((slot) => ({ ...slot, dateId: date.id }))}
                    className={cn(
                      "w-28 rounded-[20px] border p-4 text-left transition-all duration-300",
                      isSelected
                        ? "border-transparent bg-[linear-gradient(135deg,#0F766E,#2E9F6B)] text-white shadow-[0_16px_34px_rgba(15,118,110,0.22)]"
                        : "border-slate-100 bg-white text-[#0F172A] shadow-[0_10px_24px_rgba(15,23,42,0.05)] hover:-translate-y-0.5 hover:border-[#0F766E]/20 hover:shadow-[0_16px_30px_rgba(15,118,110,0.10)]"
                    )}
                  >
                    <span className={cn("block text-sm font-semibold", isSelected ? "text-white/82" : "text-[#64748B]")}>
                      {date.weekday}
                    </span>
                    <span className="mt-1 block text-2xl font-semibold leading-none">{date.day}</span>
                    <span className={cn("mt-1 block text-sm font-semibold", isSelected ? "text-white/82" : "text-[#64748B]")}>
                      {date.month}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 space-y-7">
            {slotGroups.map((group) => (
              <div key={group.label}>
                <SlotGroupLabel label={group.label} />
                <div className="mt-4 flex flex-wrap gap-3">
                  {group.slots.map((slot) => {
                    const isSelected = selectedSlot.time === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedSlot((currentSlot) => ({ ...currentSlot, time: slot }))}
                        className={cn(
                          "inline-flex h-11 min-w-24 items-center justify-center rounded-full border px-4 text-sm font-semibold transition-all duration-300",
                          isSelected
                            ? "scale-[1.03] border-transparent bg-[linear-gradient(135deg,#0F766E,#2E9F6B)] text-white shadow-[0_12px_26px_rgba(15,118,110,0.20)]"
                            : "border-slate-200 bg-white text-[#0F172A] hover:border-[#0F766E]/40 hover:bg-[#EAF8F2]"
                        )}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-5 max-w-5xl">
        <NextStepCard
          href={paymentHref}
          title="Payment"
          description="Proceed to secure payment and confirm your consultation slot."
          actionLabel="Continue"
          glow="blueGreen"
        >
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <p className="text-sm font-semibold text-[#64748B]">
              Date: <span className="text-base font-bold text-[#0F172A]">{selectedDateLabel}</span>
            </p>
            <p className="text-sm font-semibold text-[#64748B]">
              Time: <span className="text-base font-bold text-[#0F172A]">{selectedSlot.time}</span>
            </p>
          </div>
        </NextStepCard>
      </section>
    </div>
  );
}
