"use client";

import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UploadCenter } from "@/components/reports/upload-center";

export function ReportsClient() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-0">
        <Button asChild variant="ghost" className="w-fit px-0 hover:bg-transparent">
          <Link href="/portal">
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        </Button>
        <Badge variant="success" className="w-fit gap-2">
          <LockKeyhole className="h-3.5 w-3.5" />
          Private and secure
        </Badge>
      </div>

      <section className="px-4 sm:px-0">
        <div className="mb-6 max-w-3xl">
          <p className="text-sm font-semibold text-[#0F766E]">Medical report upload</p>
          <h1 className="font-display mt-3 text-balance text-3xl text-slate-950 sm:text-5xl">
            Add reports for your assigned doctor to review.
          </h1>
          <p className="mt-5 text-base leading-8 text-muted-foreground">
            Upload any reports, prescriptions, scans, or test results you may have. This step is optional.
          </p>
        </div>
        <UploadCenter />
      </section>
    </div>
  );
}
