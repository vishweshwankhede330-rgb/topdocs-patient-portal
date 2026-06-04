"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LoadingState } from "@/components/shared/loading-state";
import { usePortalOverview } from "@/hooks/use-portal-overview";

const patientInfo = [
  { label: "Name", value: "Vishwesh Wankhede" },
  { label: "Email", value: "vishweshwankhede330@gmail.com" },
  { label: "Phone", value: "8080060336" },
  { label: "Specialty", value: "Orthopaedics" }
];

export function DashboardClient() {
  const { data, isLoading } = usePortalOverview();

  if (isLoading || !data) {
    return <LoadingState />;
  }

  return (
    <div className="text-[#1F2937]">
      <section className="mx-auto w-full max-w-[820px] lg:max-w-[1350px] xl:max-w-[1400px] 2xl:max-w-[1450px]">
        <div className="rounded-[28px] border border-[#D8ECFA] bg-white/92 p-7 shadow-[0_22px_70px_rgba(58,169,232,0.09)] ring-1 ring-white/80 backdrop-blur-xl sm:p-10 lg:p-14 xl:p-16">
          <div className="inline-flex rounded-full border border-[#B9E0F8] bg-[#E0F2FE] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
            Orthopaedics
          </div>

          <h1 className="mt-7 font-[var(--font-display)] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[2.8rem] lg:text-[3.35rem] xl:text-[3.55rem]">
            Welcome, Vishwesh
          </h1>

          <p className="mt-7 max-w-4xl text-[16px] font-normal leading-[1.6] text-[#4F7460] sm:text-[18px] lg:text-[20px]">
            Your consultation request has been received. Follow the steps on the left to complete your patient journey.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:gap-7">
          {patientInfo.map((item) => (
            <div
              key={item.label}
              className="rounded-[18px] border border-[#D8ECFA] bg-white p-6 shadow-[0_16px_46px_rgba(58,169,232,0.065)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_58px_rgba(58,169,232,0.09)] lg:p-7"
            >
              <p className="text-[14px] font-semibold uppercase tracking-[0.13em] text-[#0369A1]">{item.label}</p>
              <p className="mt-3 truncate text-[18px] font-semibold text-[#111827] lg:text-[20px]">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[22px] border border-[#D8ECFA] border-l-4 border-l-[#3AA9E8] bg-white p-6 shadow-[0_16px_46px_rgba(58,169,232,0.065)] lg:p-7">
          <p className="text-[14px] font-semibold uppercase tracking-[0.13em] text-[#0369A1]">Initial Symptoms</p>
          <p className="mt-3 text-[18px] font-medium leading-8 text-[#1F2937] lg:text-[20px]">{data.patient.symptoms}</p>
        </div>

        <Link
          href="/portal/assignment"
          className="mt-9 inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] px-7 text-base font-semibold text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)] sm:w-auto sm:min-w-[21rem] lg:h-[58px]"
        >
          Continue to Case Details
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
