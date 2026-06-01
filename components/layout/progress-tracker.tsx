"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const journeySteps = [
  { id: "request_received", label: "Request Received" },
  { id: "doctor_assignment", label: "Doctor Assignment" },
  { id: "slot_selection", label: "Slot Selection" },
  { id: "payment", label: "Payment" },
  { id: "medical_reports", label: "Medical Reports" },
  { id: "consultation", label: "Consultation" },
  { id: "prescription", label: "Prescription" }
];

function getCompletedCount(pathname: string) {
  if (pathname.startsWith("/portal/prescription")) return 7;
  if (pathname.startsWith("/portal/consultation")) return 5;
  if (pathname.startsWith("/portal/medical-reports")) return 4;
  if (pathname.startsWith("/portal/payment")) return 3;
  if (pathname.startsWith("/portal/slots") || pathname.startsWith("/portal/slot-selection")) return 2;
  if (pathname.startsWith("/portal/assignment")) return 1;
  return 0;
}

export function ProgressTracker({ pathname }: { pathname: string }) {
  const completedCount = getCompletedCount(pathname);
  const isWelcomePage = pathname === "/portal";

  return (
    <section className={cn(isWelcomePage ? "td-glow-card" : "td-blue-green-glow-card", "rounded-[2rem] p-5")}>
      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-[58rem] items-start px-2 xl:min-w-0">
          {journeySteps.map((step, index) => {
            const isComplete = index < completedCount;
            const isCurrent = index === completedCount && completedCount < journeySteps.length;
            const isUpcoming = !isComplete && !isCurrent;

            return (
              <div key={step.id} className="flex flex-1 items-start">
                <div className="flex min-w-[6.75rem] flex-col items-center text-center xl:min-w-0">
                  <motion.div
                    animate={
                      isCurrent
                        ? {
                            scale: [1, 1.06, 1],
                            boxShadow: [
                              "0 0 0 0 rgba(15,118,110,0.18)",
                              "0 0 0 8px rgba(15,118,110,0.08)",
                              "0 0 0 0 rgba(15,118,110,0)"
                            ]
                          }
                        : { scale: 1 }
                    }
                    transition={isCurrent ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" } : undefined}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold transition-colors",
                      isComplete && "border-[#2D8C67] bg-[#2D8C67] text-white",
                      isCurrent && "border-[#0F766E] bg-[linear-gradient(135deg,#0F766E,#2E9F6B)] text-white",
                      isUpcoming && "border-slate-200 bg-white text-slate-300"
                    )}
                  >
                    {isComplete ? <Check className="h-4 w-4" /> : null}
                    {isCurrent ? <span className="h-2.5 w-2.5 rounded-full bg-white" /> : null}
                  </motion.div>
                  <p
                    className={cn(
                      "mt-2 max-w-[6.75rem] text-[13px] font-semibold leading-4",
                      isComplete && "text-[#1E293B]",
                      isCurrent && "text-[#0F766E]",
                      isUpcoming && "text-slate-400"
                    )}
                  >
                    {step.label}
                  </p>
                </div>
                {index < journeySteps.length - 1 ? (
                  <div className="mx-2 mt-4 h-px flex-1 overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: index < completedCount ? "100%" : "0%" }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full rounded-full bg-[#2D8C67]"
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
