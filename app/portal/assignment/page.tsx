import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const consultationTypes = ["First consultation", "Second opinion", "Follow-up"];

const inputClassName =
  "min-h-[62px] w-full rounded-[18px] border border-[#D8ECFA] bg-white px-5 text-[17px] font-medium text-[#111827] shadow-[0_12px_34px_rgba(58,169,232,0.055)] outline-none transition placeholder:text-slate-400 focus:border-[#3AA9E8] focus:ring-4 focus:ring-[#3AA9E8]/10";

const textareaClassName =
  "min-h-[140px] w-full resize-y rounded-[18px] border border-[#D8ECFA] bg-white px-5 py-4 text-[17px] font-medium leading-8 text-[#111827] shadow-[0_12px_34px_rgba(58,169,232,0.055)] outline-none transition placeholder:text-slate-400 focus:border-[#3AA9E8] focus:ring-4 focus:ring-[#3AA9E8]/10";

export default function CaseDetailsPage() {
  return (
    <div className="text-[#1F2937]">
      <section className="mx-auto w-full max-w-[820px] lg:max-w-[1350px] xl:max-w-[1400px] 2xl:max-w-[1450px]">
        <div className="rounded-[28px] border border-[#D8ECFA] bg-white/92 p-7 shadow-[0_22px_70px_rgba(58,169,232,0.09)] ring-1 ring-white/80 backdrop-blur-xl sm:p-10 lg:p-14 xl:p-16">
          <div className="max-w-4xl">
            <h1 className="font-[var(--font-display)] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[2.8rem] lg:text-[3.35rem] xl:text-[3.55rem]">
              Case Details
            </h1>
            <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#4F7460] sm:text-[18px] lg:text-[20px]">
              Help the specialist understand your situation better.
            </p>
          </div>
        </div>

        <form className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
          <div className="space-y-8">
            <fieldset>
              <legend className="text-[16px] font-semibold text-[#111827]">Consultation type</legend>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {consultationTypes.map((type, index) => (
                  <label key={type} className="group cursor-pointer">
                    <input
                      type="radio"
                      name="consultationType"
                      defaultChecked={index === 0}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "flex min-h-[58px] items-center gap-3 rounded-[16px] border border-[#D8ECFA] bg-white px-5 text-[16px] font-semibold text-[#1F2937] shadow-[0_10px_28px_rgba(58,169,232,0.05)] transition duration-300",
                        "group-hover:border-[#3AA9E8]/50 group-hover:bg-[#F1F8FE]",
                        "peer-checked:border-[#3AA9E8] peer-checked:bg-[#EAF6FE] peer-checked:text-[#0F3D2E] peer-checked:ring-4 peer-checked:ring-[#3AA9E8]/10"
                      )}
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current">
                        <span className="h-2.5 w-2.5 rounded-full bg-current opacity-0 transition peer-checked:opacity-100" />
                      </span>
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="diagnosis" className="text-[16px] font-semibold text-[#111827]">
                Current diagnosis / reason for consultation
              </label>
              <input
                id="diagnosis"
                name="diagnosis"
                type="text"
                className={cn("mt-3", inputClassName)}
                placeholder="e.g. Suspected coronary artery disease"
              />
            </div>

            <div>
              <label htmlFor="caseDetails" className="text-[16px] font-semibold text-[#111827]">
                Case details <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="caseDetails"
                name="caseDetails"
                required
                className={cn("mt-3", textareaClassName, "min-h-[190px]")}
                placeholder="Describe the case in detail - timeline, existing reports, treatments so far..."
              />
            </div>

            <div>
              <label htmlFor="previousOpinion" className="text-[16px] font-semibold text-[#111827]">
                What did the first doctor say? <span className="font-medium text-[#5B8A72]">(optional)</span>
              </label>
              <textarea
                id="previousOpinion"
                name="previousOpinion"
                className={cn("mt-3", textareaClassName)}
                placeholder="Summarise the previous doctor's assessment or recommendation..."
              />
            </div>

            <div>
              <label htmlFor="questions" className="text-[16px] font-semibold text-[#111827]">
                Specific doubts or questions <span className="font-medium text-[#5B8A72]">(optional)</span>
              </label>
              <textarea
                id="questions"
                name="questions"
                className={cn("mt-3", textareaClassName)}
                placeholder="List any specific questions you'd like the specialist to address..."
              />
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 rounded-2xl border-[#D8ECFA] px-7 text-[#1F4E79] hover:border-[#3AA9E8] hover:bg-[#F1F8FE]"
            >
              <Link href="/portal">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="h-14 rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] px-8 text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)]"
            >
              <Link href="/portal/medical-reports">
                Save &amp; Continue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
