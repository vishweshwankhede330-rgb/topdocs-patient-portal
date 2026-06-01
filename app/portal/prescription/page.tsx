import { CheckCircle2, Clock3, FileText, Hourglass, ShieldCheck } from "lucide-react";

const nextSteps = [
  "Attend your scheduled consultation.",
  "Doctor reviews your symptoms and reports.",
  "Prescription is generated if medically required.",
  "Prescription becomes available here for download."
];

export default function PrescriptionPage() {
  return (
    <div className="portal-prescription-page td-blue-green-page min-w-0 px-4 py-4 sm:px-0 sm:py-0">
      <section className="mx-auto max-w-5xl">
        <div className="inline-flex rounded-full border border-[#0F766E]/10 bg-[#EAF8F2] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0F766E]">
          Prescription
        </div>
        <h1 className="font-display mt-4 text-[1.75rem] text-slate-950 sm:text-[2.25rem]">
          Prescription Status
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
          Your prescription will be available after the doctor completes your consultation.
        </p>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.75rem] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 shadow-sm">
              <Hourglass className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-amber-700">Pending</p>
              <h2 className="font-display mt-1 text-xl text-slate-950">Waiting for Doctor Review</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                The doctor will prepare your prescription after the consultation. Once available, it will appear here
                automatically.
              </p>
            </div>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-amber-700">
            <Clock3 className="h-3.5 w-3.5" />
            Pending
          </div>
        </div>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.75rem] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF8F2] text-[#0F766E]">
            <ShieldCheck className="h-4.5 w-4.5" />
          </div>
          <h2 className="font-display text-xl text-slate-950">What happens next?</h2>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {nextSteps.map((step, index) => (
            <div key={step} className="flex gap-3 rounded-[1.15rem] bg-slate-50 p-4">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#0F766E] shadow-sm">
                {index + 1}
              </div>
              <p className="text-sm font-medium leading-6 text-slate-600">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.75rem] p-6 text-center sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF8F2] text-[#0F766E]">
          <FileText className="h-6 w-6" />
        </div>
        <h2 className="font-display mt-4 text-xl text-slate-950">No prescription available yet</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
          When your doctor uploads a prescription, you will be able to view and download it from this page.
        </p>
        <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Secure prescription storage enabled
        </div>
      </section>
    </div>
  );
}
