"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Wallet
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const paymentMethods = ["UPI", "Credit / Debit Card", "Net Banking", "Wallet"];

const summaryRows = [
  { label: "Assigned Doctor", value: "Dr. Kirti Sinha" },
  { label: "Speciality", value: "Obstetrics & Gynaecology" },
  { label: "Hospital", value: "AIIMS Raipur" },
  { label: "Consultation Type", value: "First consultation" },
  { label: "Patient Name", value: "Vishwesh Wankhede" }
];

const trustItems = ["Secure Payment", "Encrypted Transaction", "Verified Specialist", "Slot Reserved After Payment"];

const importantNotes = [
  "Consultation confirmed after successful payment",
  "Appointment details shared via WhatsApp and Email",
  "Reports can still be uploaded before consultation",
  "Rescheduling subject to doctor availability"
];

function getPaymentIcon(method: string) {
  if (method === "UPI") return Smartphone;
  if (method === "Wallet") return Wallet;
  return CreditCard;
}

export function PaymentClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedDate = searchParams.get("date") ?? "Selected date";
  const selectedTime = searchParams.get("time") ?? "Selected time";
  const appointmentId = searchParams.get("appointmentId") ?? "";
  const meetingId = searchParams.get("meetingId") ?? "";
  const scheduledTime = searchParams.get("scheduledTime") ?? "";
  const [selectedMethod, setSelectedMethod] = React.useState("UPI");
  const [isProcessing, setIsProcessing] = React.useState(false);

  const consultationParams = new URLSearchParams({
    date: selectedDate,
    time: selectedTime
  });

  if (appointmentId) consultationParams.set("appointmentId", appointmentId);
  if (meetingId) consultationParams.set("meetingId", meetingId);
  if (scheduledTime) consultationParams.set("scheduledTime", scheduledTime);

  const consultationHref = `/portal/consultation?${consultationParams.toString()}`;
  const appointmentRows = [
    ...summaryRows.slice(0, 3),
    { label: "Consultation Date", value: selectedDate },
    { label: "Consultation Time", value: selectedTime },
    ...summaryRows.slice(3)
  ];

  function handlePayment() {
    if (isProcessing) return;
    setIsProcessing(true);
    window.setTimeout(() => {
      router.push(consultationHref);
    }, 1800);
  }

  return (
    <div className="text-[#1F2937]">
      <section className="mx-auto w-full max-w-[820px] lg:max-w-[1350px] xl:max-w-[1400px] 2xl:max-w-[1450px]">
        <div className="rounded-[28px] border border-[#D8ECFA] bg-white/92 p-7 shadow-[0_22px_70px_rgba(58,169,232,0.09)] ring-1 ring-white/80 backdrop-blur-xl sm:p-10 lg:p-14 xl:p-16">
          <div className="max-w-4xl">
            <h1 className="font-[var(--font-display)] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[2.8rem] lg:text-[3.35rem] xl:text-[3.55rem]">
              Payment
            </h1>
            <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#4F7460] sm:text-[18px] lg:text-[20px]">
              Review your consultation details and complete payment to confirm your appointment.
            </p>
          </div>
        </div>

        <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#F1F8FE] text-[#1F4E79]">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
                Consultation Summary
              </h2>
              <p className="mt-2 text-[16px] leading-7 text-[#4F7460]">Confirm these details before proceeding.</p>
            </div>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {appointmentRows.map((row) => (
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

        <section className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <div className="rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
            <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
              Payment Summary
            </h2>

            <div className="mt-7 space-y-4 text-[17px] font-medium text-[#4F7460]">
              <div className="flex items-center justify-between gap-6">
                <span>Consultation Fee</span>
                <span className="font-semibold text-[#111827]">{"\u20b9"}999</span>
              </div>
              <div className="flex items-center justify-between gap-6">
                <span>Platform Fee</span>
                <span className="font-semibold text-[#111827]">{"\u20b9"}0</span>
              </div>
              <div className="flex items-center justify-between gap-6">
                <span>Taxes</span>
                <span className="font-semibold text-[#111827]">Included</span>
              </div>
              <div className="border-t border-dashed border-[#D8ECFA] pt-5">
                <div className="flex items-end justify-between gap-6">
                  <span className="text-[18px] font-semibold text-[#0F3D2E]">Total Amount</span>
                  <span className="text-[2.35rem] font-bold leading-none text-[#1F4E79]">{"\u20b9"}999</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
            <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
              Payment Method
            </h2>

            <div className="mt-7 space-y-3">
              {paymentMethods.map((method) => {
                const Icon = getPaymentIcon(method);
                const isSelected = selectedMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setSelectedMethod(method)}
                    className={cn(
                      "flex min-h-[58px] w-full items-center gap-3 rounded-[18px] border px-4 text-left text-[16px] font-semibold shadow-[0_10px_28px_rgba(58,169,232,0.045)] transition duration-300 hover:-translate-y-0.5",
                      isSelected
                        ? "border-[#3AA9E8] bg-[#F1F8FE] text-[#1F4E79] ring-4 ring-[#3AA9E8]/10"
                        : "border-[#D8ECFA] bg-white text-[#111827] hover:border-[#3AA9E8]/60 hover:bg-[#F8FCFF]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                        isSelected ? "border-[#3AA9E8] bg-[#3AA9E8]" : "border-[#D8ECFA] bg-white"
                      )}
                    >
                      {isSelected ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
                    </span>
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    {method}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8">
            <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
              Trust & Security
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {trustItems.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[18px] border border-[#D8ECFA] bg-[#F8FCFF] p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF7F1] text-[#16A34A]">
                    {item.includes("Secure") ? <ShieldCheck className="h-4 w-4" /> : item.includes("Encrypted") ? <LockKeyhole className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                  </span>
                  <span className="text-[15px] font-semibold text-[#1F2937]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8">
            <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
              Important Information
            </h2>
            <ul className="mt-6 space-y-3">
              {importantNotes.map((note) => (
                <li key={note} className="flex gap-3 text-[16px] leading-7 text-[#4F7460]">
                  <Check className="mt-1 h-4.5 w-4.5 shrink-0 text-[#16A34A]" />
                  <span>{note}</span>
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
            <Link href="/portal/slots">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>
          <Button
            type="button"
            size="lg"
            disabled={isProcessing}
            onClick={handlePayment}
            className="h-14 rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] px-8 text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)] disabled:bg-slate-300 disabled:shadow-none"
          >
            {isProcessing ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                Processing
              </>
            ) : (
              <>
                Proceed to Payment
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </section>
    </div>
  );
}
