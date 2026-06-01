import Image from "next/image";
import { Building2 } from "lucide-react";
import { NextStepCard } from "@/components/shared/next-step-card";

const qualifications = ["MBBS", "MS", "DNB (Obs & Gyn)", "PDCC High-Risk Pregnancy", "F.MAS"];

export default function DoctorAssignmentPage() {
  return (
    <div className="doctor-assignment-page td-blue-green-page min-w-0 px-4 py-4 sm:px-0 sm:py-0">
      <section className="td-blue-green-glow-card mx-auto max-w-5xl rounded-[1.85rem] p-5 sm:p-6 lg:p-7">
        <div className="grid items-start gap-6 md:grid-cols-[13.75rem_minmax(0,1fr)] lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-9">
          <div className="mx-auto w-full max-w-[14.5rem] md:mx-0">
            <div className="overflow-hidden rounded-[1.15rem] border border-[rgba(15,118,110,0.10)] bg-slate-50 shadow-[0_14px_34px_rgba(15,118,110,0.12)]">
              <Image
                src="/Dr-kirti-sinha.jpg"
                alt="Dr. Kirti Sinha"
                width={720}
                height={960}
                priority
                className="aspect-[5/8] h-auto w-full object-cover object-[center_18%]"
              />
            </div>
          </div>

          <div className="flex min-w-0 max-w-[46rem] flex-col items-start justify-start pt-0.5 text-left">
            <div className="w-full">
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#0F766E] sm:text-sm">
                MEDICAL REVIEWER &middot; TOP DOCS
              </p>
              <h1 className="font-display mt-1.5 max-w-full break-words text-[1.82rem] text-slate-950 sm:text-[2.08rem]">
                Dr. Kirti Sinha
              </h1>
              <p className="mt-2 max-w-full break-words text-lg font-semibold leading-snug text-[#0F766E] sm:text-[1.18rem]">
                Specialist &ndash; Obstetrics &amp; Gynaecology
              </p>

              <div className="mt-2.5 flex min-w-0 items-center gap-2 text-[0.98rem] font-medium text-slate-500">
                <Building2 className="h-4.5 w-4.5 shrink-0 text-slate-500" />
                <span className="min-w-0 break-words">AIIMS Raipur</span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-slate-500">
                <span>10+ Years Experience</span>
                <span className="text-slate-300">/</span>
                <span>120+ Consultations</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {qualifications.map((qualification) => (
                  <span
                    key={qualification}
                    className="inline-flex h-8 items-center whitespace-nowrap rounded-full bg-[#EAF8F2] px-3.5 text-sm font-semibold text-[#0F766E] shadow-[inset_0_0_0_1px_rgba(15,118,110,0.05)]"
                  >
                    {qualification}
                  </span>
                ))}
              </div>

              <p className="mt-5 w-full break-words text-left text-[0.98rem] leading-[1.7] text-slate-500">
                Dr. Kirti Sinha is an experienced Obstetrics and Gynaecology specialist. She focuses on women&apos;s
                health, pregnancy care, reproductive health, and evidence-based medical guidance. She is committed to
                providing compassionate and patient-centered care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-4 max-w-5xl">
        <NextStepCard
          href="/portal/slots"
          title="Slot Selection"
          description="Review your assigned specialist and continue to choose a consultation slot."
          actionLabel="Continue"
          glow="blueGreen"
        />
      </section>
    </div>
  );
}
