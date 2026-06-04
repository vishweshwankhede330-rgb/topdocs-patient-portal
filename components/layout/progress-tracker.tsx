"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { TopDocsBrand } from "@/components/layout/top-docs-brand";

const journeySteps = [
  { id: "welcome", label: "Welcome" },
  { id: "case_details", label: "Case Details" },
  { id: "reports_symptoms", label: "Reports & Symptoms" },
  { id: "doctor_profile", label: "Doctor Profile" },
  { id: "slot_selection", label: "Slot Selection" },
  { id: "payment", label: "Payment" },
  { id: "consultation", label: "Consultation" },
  { id: "prescription", label: "Prescription" }
];

function getCurrentIndex(pathname: string) {
  if (pathname.startsWith("/portal/prescription")) return 7;
  if (pathname.startsWith("/portal/consultation")) return 6;
  if (pathname.startsWith("/portal/payment")) return 5;
  if (pathname.startsWith("/portal/slots") || pathname.startsWith("/portal/slot-selection")) return 4;
  if (pathname.startsWith("/portal/doctor-profile")) return 3;
  if (pathname.startsWith("/portal/medical-reports") || pathname.startsWith("/portal/reports")) return 2;
  if (pathname.startsWith("/portal/assignment")) return 1;
  return 0;
}

export function ProgressTracker({ pathname }: { pathname: string }) {
  const currentIndex = getCurrentIndex(pathname);

  return (
    <>
      <aside className="hidden min-h-screen w-[260px] shrink-0 bg-[#1F4E79] px-5 py-9 text-white shadow-[14px_0_44px_rgba(31,78,121,0.18)] md:block lg:w-[300px] lg:px-6 xl:w-[320px] xl:px-7 xl:py-10">
        <TopDocsBrand
          logoClassName="rounded-none bg-transparent"
          titleClassName="text-[24px] font-bold leading-7 text-white"
          subtitleClassName="hidden"
        />

        <nav className="mt-14 space-y-4">
          {journeySteps.map((step, index) => {
            const isComplete = index < currentIndex;
            const isCurrent = index === currentIndex;
            const isUpcoming = !isComplete && !isCurrent;

            return (
              <div
                key={step.id}
                className={cn(
                  "flex items-center gap-4 rounded-[10px] px-4 py-4 transition duration-300",
                  isComplete && "bg-white/12 text-white",
                  isCurrent &&
                    "border border-white/28 bg-white/18 text-white shadow-[inset_4px_0_0_rgba(255,255,255,0.85),0_16px_34px_rgba(15,23,42,0.12)] backdrop-blur-xl",
                  isUpcoming && "bg-transparent text-white/85 hover:bg-white/10 hover:text-white"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold",
                    isComplete && "bg-[#22C55E] text-white",
                    isCurrent && "bg-white text-[#1F4E79]",
                    isUpcoming && "bg-white/14 text-white/85"
                  )}
                >
                  {isComplete ? <Check className="h-4 w-4" /> : index + 1}
                </span>
                <span className="text-[18px] font-semibold leading-6">{step.label}</span>
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          className="mt-10 h-[54px] w-full rounded-[10px] border border-white/28 text-[16px] font-medium text-white/85 transition duration-300 hover:border-white/55 hover:bg-white/12 hover:text-white"
        >
          Sign out
        </button>
      </aside>

      <section className="sticky top-0 z-30 border-b border-[#D8ECFA] bg-white/94 px-4 py-3 shadow-[0_10px_30px_rgba(58,169,232,0.06)] backdrop-blur-xl md:hidden">
        <div className="mb-3">
          <TopDocsBrand />
        </div>
        <div className="overflow-x-auto pb-1">
          <div className="flex min-w-max items-center gap-3">
            {journeySteps.map((step, index) => {
              const isComplete = index < currentIndex;
              const isCurrent = index === currentIndex;

              return (
                <div key={step.id} className="flex items-center gap-3">
                  <motion.div
                    animate={isCurrent ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                    transition={isCurrent ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : undefined}
                    className={cn(
                      "flex h-10 min-w-32 items-center gap-2 rounded-full border px-3 text-sm font-semibold",
                      isComplete && "border-[#BBF7D0] bg-[#ECFDF3] text-[#166534]",
                      isCurrent && "border-[#3AA9E8] bg-[#3AA9E8] text-white shadow-[0_8px_18px_rgba(58,169,232,0.18)]",
                      !isComplete && !isCurrent && "border-[#D8ECFA] bg-[#F1F8FE] text-[#1F2937]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                        isComplete && "bg-[#16A34A] text-white",
                        isCurrent && "bg-white text-[#3AA9E8]",
                        !isComplete && !isCurrent && "bg-white text-[#3AA9E8]"
                      )}
                    >
                      {isComplete ? <Check className="h-3.5 w-3.5" /> : index + 1}
                    </span>
                    {step.label}
                  </motion.div>
                  {index < journeySteps.length - 1 ? (
                    <span className={cn("h-px w-7", isComplete ? "bg-[#16A34A]" : isCurrent ? "bg-[#3AA9E8]" : "bg-[#CBD5E1]")} />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
