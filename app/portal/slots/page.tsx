"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AvailableDate = {
  id: string;
  weekday: string;
  day: string;
  month: string;
};

const slotGroups = [
  { label: "Morning", slots: ["10:00 AM", "11:30 AM"] },
  { label: "Afternoon", slots: ["02:00 PM"] },
  { label: "Evening", slots: ["06:45 PM", "08:00 PM"] }
];

function formatDateId(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getAvailableDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Array.from({ length: 5 }, (_, index): AvailableDate => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);

    return {
      id: formatDateId(date),
      weekday: new Intl.DateTimeFormat("en-IN", { weekday: "short" }).format(date),
      day: new Intl.DateTimeFormat("en-IN", { day: "numeric" }).format(date),
      month: new Intl.DateTimeFormat("en-IN", { month: "short" }).format(date)
    };
  });
}

function formatSelectedDate(dateId: string | null, availableDates: AvailableDate[]) {
  const date = availableDates.find((item) => item.id === dateId);
  return date ? `${date.weekday}, ${date.day} ${date.month}` : "";
}

export default function SlotsPage() {
  const router = useRouter();
  const availableDates = React.useMemo(() => getAvailableDates(), []);
  const [selectedDateId, setSelectedDateId] = React.useState<string | null>(null);
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);
  const [isCreatingMeeting, setIsCreatingMeeting] = React.useState(false);
  const [creationError, setCreationError] = React.useState<string | null>(null);
  const selectedDateLabel = formatSelectedDate(selectedDateId, availableDates);
  const canContinue = Boolean(selectedDateId && selectedTime);

  function handleDateSelect(dateId: string) {
    setSelectedDateId(dateId);
    setSelectedTime(null);
    setCreationError(null);
  }

  async function handleContinue() {
    if (!selectedDateId || !selectedTime || isCreatingMeeting) return;

    setIsCreatingMeeting(true);
    setCreationError(null);

    try {
      const response = await fetch("/api/zoom/create-meeting", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          dateId: selectedDateId,
          dateLabel: selectedDateLabel,
          timeSlot: selectedTime
        })
      });

      const data = (await response.json()) as {
        appointmentId?: string;
        meetingId?: string;
        scheduledTime?: string;
        error?: string;
      };

      if (!response.ok || !data.appointmentId) {
        throw new Error(data.error || "Unable to create Zoom meeting. Please retry.");
      }

      const params = new URLSearchParams({
        date: selectedDateLabel,
        time: selectedTime,
        appointmentId: data.appointmentId,
        meetingId: data.meetingId ?? "",
        scheduledTime: data.scheduledTime ?? ""
      });

      router.push(`/portal/payment?${params.toString()}`);
    } catch (error) {
      setCreationError(error instanceof Error ? error.message : "Unable to create Zoom meeting. Please retry.");
    } finally {
      setIsCreatingMeeting(false);
    }
  }

  return (
    <div className="text-[#1F2937]">
      <section className="mx-auto w-full max-w-[820px] lg:max-w-[1350px] xl:max-w-[1400px] 2xl:max-w-[1450px]">
        <div className="rounded-[28px] border border-[#D8ECFA] bg-white/92 p-7 shadow-[0_22px_70px_rgba(58,169,232,0.09)] ring-1 ring-white/80 backdrop-blur-xl sm:p-10 lg:p-14 xl:p-16">
          <div className="max-w-4xl">
            <h1 className="font-[var(--font-display)] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[2.8rem] lg:text-[3.35rem] xl:text-[3.55rem]">
              Select Consultation Slot
            </h1>
            <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#4F7460] sm:text-[18px] lg:text-[20px]">
              Choose your preferred consultation date and time. Available slots are based on the doctor&apos;s schedule.
            </p>
          </div>
        </div>

        <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#F1F8FE] text-[#1F4E79]">
              <CalendarDays className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
                Choose a date
              </h2>
              <p className="mt-2 text-[16px] leading-7 text-[#4F7460]">Select one available consultation date.</p>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {availableDates.map((date) => {
              const isSelected = selectedDateId === date.id;
              return (
                <button
                  key={date.id}
                  type="button"
                  onClick={() => handleDateSelect(date.id)}
                  className={cn(
                    "rounded-[20px] border p-5 text-left shadow-[0_12px_34px_rgba(58,169,232,0.055)] transition duration-300 hover:-translate-y-0.5",
                    isSelected
                      ? "border-[#3AA9E8] bg-[#F1F8FE] ring-4 ring-[#3AA9E8]/10"
                      : "border-[#D8ECFA] bg-white hover:border-[#3AA9E8]/60 hover:bg-[#F8FCFF]"
                  )}
                >
                  <span className="block text-[15px] font-semibold text-[#4F7460]">{date.weekday}</span>
                  <span className="mt-2 block text-[34px] font-bold leading-none text-[#111827]">{date.day}</span>
                  <span className="mt-2 block text-[15px] font-semibold text-[#3AA9E8]">{date.month}</span>
                </button>
              );
            })}
          </div>
        </section>

        {selectedDateId ? (
          <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
            <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
              Choose a time slot
            </h2>
            <p className="mt-2 text-[16px] leading-7 text-[#4F7460]">Available slots for {selectedDateLabel}.</p>

            <div className="mt-7 space-y-7">
              {slotGroups.map((group) => (
                <div key={group.label}>
                  <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#1F4E79]">{group.label}</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {group.slots.map((slot) => {
                      const isSelected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setSelectedTime(slot);
                            setCreationError(null);
                          }}
                          className={cn(
                            "min-h-[62px] rounded-[18px] border px-5 text-left text-[17px] font-semibold shadow-[0_12px_34px_rgba(58,169,232,0.055)] transition duration-300 hover:-translate-y-0.5",
                            isSelected
                              ? "border-[#3AA9E8] bg-[#F1F8FE] text-[#1F4E79] ring-4 ring-[#3AA9E8]/10"
                              : "border-[#D8ECFA] bg-white text-[#111827] hover:border-[#3AA9E8]/60 hover:bg-[#F8FCFF]"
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
          </section>
        ) : null}

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 rounded-2xl border-[#D8ECFA] px-7 text-[#1F4E79] hover:border-[#3AA9E8] hover:bg-[#F1F8FE]"
          >
            <Link href="/portal/doctor-profile">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>
          <Button
            type="button"
            size="lg"
            disabled={!canContinue || isCreatingMeeting}
            onClick={handleContinue}
            className="h-14 rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] px-8 text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)] disabled:bg-slate-300 disabled:shadow-none"
          >
            {isCreatingMeeting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                Creating meeting
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
        {creationError ? (
          <p className="mt-4 max-w-2xl rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-[15px] font-medium text-red-700">
            {creationError}
          </p>
        ) : null}
      </section>
    </div>
  );
}
