"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, LockKeyhole, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

const preparationItems = [
  "Keep your reports ready",
  "Sit in a quiet environment",
  "Ensure stable internet connection",
  "Join 5 minutes before appointment",
  "Keep your medication list available"
];

function getCountdownParts(scheduledAt: string | null, now: number) {
  if (!scheduledAt) {
    return { days: "--", hours: "--", minutes: "--" };
  }

  const diff = Math.max(0, new Date(scheduledAt).getTime() - now);
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0")
  };
}

export function ConsultationClient() {
  const searchParams = useSearchParams();
  const selectedDate = searchParams.get("date") ?? "Selected date";
  const selectedTime = searchParams.get("time") ?? "Selected time";
  const appointmentId = searchParams.get("appointmentId") ?? "";
  const meetingId = searchParams.get("meetingId") ?? "";
  const scheduledTime = searchParams.get("scheduledTime");
  const [now, setNow] = React.useState(() => Date.now());
  const [joinError, setJoinError] = React.useState<string | null>(null);
  const [isJoining, setIsJoining] = React.useState(false);
  const prescriptionHref = `/portal/prescription?date=${encodeURIComponent(selectedDate)}&time=${encodeURIComponent(selectedTime)}`;

  React.useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const unlockTime = scheduledTime ? new Date(scheduledTime).getTime() - 15 * 60 * 1000 : null;
  const canJoin = Boolean(unlockTime && now >= unlockTime);
  const countdown = getCountdownParts(scheduledTime, now);

  async function handleJoin() {
    if (!canJoin || isJoining) return;

    setIsJoining(true);
    setJoinError(null);

    try {
      const params = new URLSearchParams();
      if (appointmentId) params.set("appointmentId", appointmentId);
      if (meetingId) params.set("meetingId", meetingId);

      const response = await fetch(`/api/zoom/join?${params.toString()}`, { cache: "no-store" });
      const data = (await response.json()) as { joinUrl?: string; error?: string };

      if (!response.ok || !data.joinUrl) {
        throw new Error(data.error || "Consultation link is not available yet.");
      }

      window.location.assign(data.joinUrl);
    } catch (error) {
      setJoinError(error instanceof Error ? error.message : "Consultation link is not available yet.");
      setIsJoining(false);
    }
  }

  return (
    <div className="text-[#1F2937]">
      <section className="mx-auto w-full max-w-[820px] lg:max-w-[1350px] xl:max-w-[1400px] 2xl:max-w-[1450px]">
        <div className="rounded-[28px] border border-[#D8ECFA] bg-white/92 p-7 shadow-[0_22px_70px_rgba(58,169,232,0.09)] ring-1 ring-white/80 backdrop-blur-xl sm:p-10 lg:p-14 xl:p-16">
          <div className="max-w-4xl">
            <h1 className="font-[var(--font-display)] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[2.8rem] lg:text-[3.35rem] xl:text-[3.55rem]">
              Consultation Confirmed
            </h1>
            <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#4F7460] sm:text-[18px] lg:text-[20px]">
              Your appointment has been successfully scheduled. Join the consultation at the scheduled time using the
              details below.
            </p>
          </div>
        </div>

        <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
          <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
            Appointment Details
          </h2>

          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Doctor", value: "Dr. Kirti Sinha" },
              { label: "Consultation Date", value: selectedDate },
              { label: "Consultation Time", value: selectedTime },
              { label: "Status", value: "Confirmed" }
            ].map((row) => (
              <div
                key={row.label}
                className="rounded-[20px] border border-[#D8ECFA] bg-white p-5 shadow-[0_12px_34px_rgba(58,169,232,0.055)]"
              >
                <p className="text-[14px] font-semibold uppercase tracking-[0.13em] text-[#3C6F90]">{row.label}</p>
                <p className="mt-3 text-[18px] font-semibold leading-snug text-[#111827] lg:text-[19px]">{row.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <div className="rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#F1F8FE] text-[#1F4E79]">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
                  Join Video Consultation
                </h2>
                <p className="mt-2 text-[16px] leading-7 text-[#4F7460]">
                  Join button will be available 15 minutes before your consultation.
                </p>
              </div>
            </div>

            <div className="mt-7 rounded-[24px] border border-[#D8ECFA] bg-[#F8FCFF] p-5">
              <p className="text-[14px] font-semibold uppercase tracking-[0.13em] text-[#3C6F90]">
                Consultation starts in
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Days", value: countdown.days },
                  { label: "Hours", value: countdown.hours },
                  { label: "Minutes", value: countdown.minutes }
                ].map((item) => (
                  <div key={item.label} className="rounded-[18px] border border-[#D8ECFA] bg-white p-4 text-center">
                    <p className="text-[1.7rem] font-bold leading-none text-[#1F4E79]">{item.value}</p>
                    <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4F7460]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Button
              type="button"
              disabled={!canJoin || isJoining}
              size="lg"
              onClick={handleJoin}
              className="mt-7 h-14 w-full rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)] disabled:bg-slate-300 disabled:shadow-none"
            >
              {!canJoin ? (
                <>
                  <LockKeyhole className="h-4 w-4" />
                  Available 15 minutes before consultation
                </>
              ) : isJoining ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                  Opening consultation
                </>
              ) : (
                <>
                  Join Consultation
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
            {joinError ? (
              <p className="mt-4 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-[15px] font-medium text-red-700">
                {joinError}
              </p>
            ) : null}
          </div>
        </section>

        <section className="mt-7">
          <div className="rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8">
            <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
              Before Your Consultation
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {preparationItems.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-[18px] border border-[#D8ECFA] bg-[#F8FCFF] p-4 text-[15px] font-semibold text-[#1F2937]"
                >
                  <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#16A34A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 rounded-2xl border-[#D8ECFA] px-7 text-[#1F4E79] hover:border-[#3AA9E8] hover:bg-[#F1F8FE]"
          >
            <Link href="/portal/payment">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="h-14 rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] px-8 text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)]"
          >
            <Link href={prescriptionHref}>
              Continue to Prescription
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
