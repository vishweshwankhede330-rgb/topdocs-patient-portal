import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const qualifications = ["MBBS", "MS", "DNB (Obs & Gyn)", "PDCC High-Risk Pregnancy", "F.MAS"];

export default function DoctorProfilePage() {
  return (
    <div className="text-[#1F2937]">
      <section className="mx-auto w-full max-w-[820px] lg:max-w-[1350px] xl:max-w-[1400px] 2xl:max-w-[1450px]">
        <div className="rounded-[28px] border border-[#D8ECFA] bg-white/92 p-7 shadow-[0_22px_70px_rgba(58,169,232,0.09)] ring-1 ring-white/80 backdrop-blur-xl sm:p-10 lg:p-14 xl:p-16">
          <div className="max-w-4xl">
            <h1 className="font-[var(--font-display)] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[2.8rem] lg:text-[3.35rem] xl:text-[3.55rem]">
              Your Assigned Doctor
            </h1>
            <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#4F7460] sm:text-[18px] lg:text-[20px]">
              A verified specialist matched to your case.
            </p>
          </div>
        </div>

        <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)] xl:gap-10">
            <div className="mx-auto w-full max-w-[18rem] lg:mx-0">
              <div className="overflow-hidden rounded-[22px] border border-[#D8ECFA] bg-[#F1F8FE] shadow-[0_18px_48px_rgba(58,169,232,0.12)]">
                <Image
                  src="/Dr-kirti-sinha.jpg"
                  alt="Dr. Kirti Sinha"
                  width={720}
                  height={960}
                  priority
                  className="aspect-[4/5.35] h-auto w-full object-cover object-[center_18%]"
                />
              </div>
            </div>

            <div className="min-w-0 self-center">
              <p className="text-[14px] font-semibold uppercase tracking-[0.16em] text-[#3AA9E8]">
                Medical Reviewer &middot; Top Docs
              </p>

              <h2 className="font-[var(--font-display)] mt-2 text-[2.45rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[3.1rem] lg:text-[3.45rem]">
                Dr. Kirti Sinha
              </h2>

              <p className="mt-3 text-[19px] font-semibold leading-7 text-[#3AA9E8]">
                Specialist - Obstetrics &amp; Gynaecology
              </p>

              <div className="mt-3 flex min-w-0 items-center gap-2 text-[16px] font-medium text-[#4F7460]">
                <Building2 className="h-4.5 w-4.5 shrink-0 text-[#1F4E79]" />
                <span className="min-w-0 break-words">AIIMS Raipur</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold text-[#4F7460]">
                <span>10+ Years Experience</span>
                <span className="text-[#AFC5BB]">/</span>
                <span>120+ Consultations</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {qualifications.map((qualification) => (
                  <span
                    key={qualification}
                    className="inline-flex h-9 items-center whitespace-nowrap rounded-full bg-[#F1F8FE] px-4 text-[14px] font-semibold text-[#1F4E79] shadow-[inset_0_0_0_1px_rgba(58,169,232,0.12)]"
                  >
                    {qualification}
                  </span>
                ))}
              </div>

              <p className="mt-7 max-w-4xl text-[17px] font-normal leading-8 text-[#4F7460]">
                Dr. Kirti Sinha is an experienced Obstetrics and Gynaecology specialist. She focuses on women&apos;s
                health, pregnancy care, reproductive health, and evidence-based medical guidance. She is committed to
                providing compassionate and patient-centered care.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 rounded-2xl border-[#D8ECFA] px-7 text-[#1F4E79] hover:border-[#3AA9E8] hover:bg-[#F1F8FE]"
          >
            <Link href="/portal/medical-reports">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="h-14 rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] px-8 text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)]"
          >
            <Link href="/portal/slots">
              Select this doctor
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
