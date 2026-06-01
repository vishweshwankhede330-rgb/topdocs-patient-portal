"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CalendarDays,
  Check,
  Clock3,
  CreditCard,
  Headphones,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Video,
  Wallet
} from "lucide-react";
import { NextStepCard } from "@/components/shared/next-step-card";
import { cn } from "@/lib/utils";

const paymentMethods = ["UPI", "Credit / Debit Card", "Net Banking", "Wallets"];

const trustItems = [
  { label: "Secure Payment", icon: ShieldCheck },
  { label: "Encrypted Transactions", icon: LockKeyhole },
  { label: "Instant Appointment Confirmation", icon: Check },
  { label: "Dedicated Patient Support", icon: Headphones }
];

function getPaymentIcon(method: string) {
  if (method === "UPI") return Smartphone;
  if (method === "Wallets") return Wallet;
  return CreditCard;
}

export function PaymentClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedDate = searchParams.get("date") ?? "Mon, 1 Jun";
  const selectedTime = searchParams.get("time") ?? "9:00 AM";
  const [selectedMethod, setSelectedMethod] = React.useState("UPI");
  const [isProcessing, setIsProcessing] = React.useState(false);

  const medicalReportsHref = `/portal/medical-reports?date=${encodeURIComponent(selectedDate)}&time=${encodeURIComponent(selectedTime)}`;

  const appointmentRows = [
    { label: "Doctor", value: "Dr. Kirti Sinha", icon: Stethoscope },
    { label: "Speciality", value: "Obstetrics & Gynaecology", icon: Check },
    { label: "Consultation Date", value: selectedDate, icon: CalendarDays },
    { label: "Consultation Time", value: selectedTime, icon: Clock3 },
    { label: "Consultation Mode", value: "Video Consultation", icon: Video }
  ];

  function handlePayment() {
    if (isProcessing) return;
    setIsProcessing(true);
    window.setTimeout(() => {
      router.push(medicalReportsHref);
    }, 2400);
  }

  return (
    <div className="portal-payment-page td-blue-green-page min-w-0 px-4 py-4 sm:px-0 sm:py-0">
      <section className="mx-auto max-w-5xl">
        <div className="inline-flex rounded-full border border-[#0F766E]/10 bg-[#EAF8F2] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0F766E]">
          Appointment Reserved
        </div>
        <h1 className="font-display mt-4 text-[1.75rem] text-slate-950 sm:text-[2.25rem]">
          Confirm Your Consultation
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
          Your consultation slot has been reserved. Complete payment to confirm your appointment with Dr. Kirti Sinha.
        </p>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.75rem] p-5 sm:p-6">
        <h2 className="font-display text-xl text-slate-950">Appointment Summary</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {appointmentRows.map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.label} className="flex items-center gap-3 rounded-[1.15rem] bg-slate-50 p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0F766E] shadow-sm">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">{row.label}</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-slate-950">{row.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-5 grid max-w-5xl gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="rounded-[1.75rem] border border-[rgba(15,23,42,0.06)] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:p-6">
          <h2 className="font-display text-xl text-slate-950">Payment Details</h2>
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between text-sm font-medium text-slate-600">
              <span>Consultation Fee</span>
              <span>{"\u20b9"}1000</span>
            </div>
            <div className="my-4 border-t border-dashed border-[#0F766E]/15" />
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-500">Total Amount</p>
              </div>
              <p className="text-3xl font-semibold text-[#0F766E]">{"\u20b9"}1000</p>
            </div>
          </div>
        </div>

        <div className="td-blue-green-glow-card rounded-[1.75rem] p-5 sm:p-6">
          <h2 className="font-display text-xl text-slate-950">Payment Method</h2>
          <div className="mt-4 space-y-2.5">
            {paymentMethods.map((method) => {
              const Icon = getPaymentIcon(method);
              const isSelected = selectedMethod === method;
              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => setSelectedMethod(method)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-[1.1rem] border p-3 text-left transition",
                    isSelected
                      ? "border-[#0F766E]/30 bg-[#EAF8F2] text-[#0F766E]"
                      : "border-[rgba(15,118,110,0.10)] bg-white text-slate-600 hover:bg-[#EAF8F2]"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                      isSelected ? "border-[#0F766E] bg-[#0F766E]" : "border-slate-300 bg-white"
                    )}
                  >
                    {isSelected ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
                  </span>
                  <Icon className="h-4.5 w-4.5 shrink-0" />
                  <span className="text-sm font-semibold">{method}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.5rem] p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-2.5 rounded-[1rem] bg-white p-3 text-sm font-semibold text-slate-600 shadow-sm">
                <Icon className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-5 max-w-5xl">
        <NextStepCard
          onClick={handlePayment}
          disabled={isProcessing}
          title="Medical Reports"
          description={
            isProcessing
              ? "Processing payment securely. You will be taken to medical reports automatically."
              : "Pay \u20b91000 securely to confirm your appointment and continue to medical reports."
          }
          actionLabel={isProcessing ? "Processing" : "Pay securely"}
          glow="blueGreen"
        >
          {isProcessing ? (
            <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#0F766E]/25 border-t-[#0F766E]" />
              Payment in progress
            </span>
          ) : null}
        </NextStepCard>
      </section>
    </div>
  );
}
