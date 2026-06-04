import { CheckCircle2, Clock3, FileText, Hourglass, ShieldCheck } from "lucide-react";

const nextSteps = [
  "Attend your scheduled consultation.",
  "Doctor reviews your symptoms and reports.",
  "Prescription is generated if medically required.",
  "Prescription becomes available here for download."
];

export default function PrescriptionPage() {
  return (
    <div className="text-[#1F2937]">
      <section className="mx-auto w-full max-w-[820px] lg:max-w-[1350px] xl:max-w-[1400px] 2xl:max-w-[1450px]">
        <div className="rounded-[28px] border border-[#D8ECFA] bg-white/92 p-7 shadow-[0_22px_70px_rgba(58,169,232,0.09)] ring-1 ring-white/80 backdrop-blur-xl sm:p-10 lg:p-14 xl:p-16">
          <div className="max-w-4xl">
            <div className="inline-flex rounded-full border border-[#B9E0F8] bg-[#E0F2FE] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0369A1]">
              Prescription
            </div>
            <h1 className="mt-7 font-[var(--font-display)] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[2.8rem] lg:text-[3.35rem] xl:text-[3.55rem]">
              Prescription Status
            </h1>
            <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#4F7460] sm:text-[18px] lg:text-[20px]">
              Your prescription will be available after the doctor completes your consultation.
            </p>
          </div>
        </div>

      <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-amber-50 text-amber-600">
              <Hourglass className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[14px] font-semibold uppercase tracking-[0.13em] text-amber-700">Pending</p>
              <h2 className="mt-2 font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
                Waiting for Doctor Review
              </h2>
              <p className="mt-3 max-w-3xl text-[16px] leading-7 text-[#4F7460]">
                The doctor will prepare your prescription after the consultation. Once available, it will appear here
                automatically.
              </p>
            </div>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-amber-700">
            <Clock3 className="h-3.5 w-3.5" />
            Pending
          </div>
        </div>
      </section>

      <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#F1F8FE] text-[#1F4E79]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
            What happens next?
          </h2>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {nextSteps.map((step, index) => (
            <div key={step} className="flex gap-3 rounded-[18px] border border-[#D8ECFA] bg-[#F8FCFF] p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[14px] font-semibold text-[#1F4E79] shadow-sm">
                {index + 1}
              </div>
              <p className="text-[16px] font-medium leading-7 text-[#4F7460]">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 text-center shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#F1F8FE] text-[#1F4E79]">
          <FileText className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-[var(--font-display)] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-[#0F3D2E]">
          No prescription available yet
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[16px] leading-7 text-[#4F7460]">
          When your doctor uploads a prescription, you will be able to view and download it from this page.
        </p>
        <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-[12px] font-semibold text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Secure prescription storage enabled
        </div>
      </section>
      </section>
    </div>
  );
}
