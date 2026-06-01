"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock3,
  CloudUpload,
  FileText,
  ImageIcon,
  ShieldCheck,
  Stethoscope,
  Trash2
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/shared/empty-state";
import { acceptedReportTypes } from "@/lib/constants/portal";
import { cn, formatFileSize } from "@/lib/utils";
import { useReportUpload } from "@/hooks/use-report-upload";
import type { LocalReport } from "@/types/report";

type UploadCenterProps = {
  showContinueLink?: boolean;
};

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Secure Medical Records",
    description: "Your uploaded reports are securely stored and only accessible to the assigned medical team."
  },
  {
    icon: Stethoscope,
    title: "Better Consultation Preparation",
    description: "Uploading reports helps your doctor review your case before the appointment."
  },
  {
    icon: Clock3,
    title: "Faster Consultation Experience",
    description: "Providing reports in advance can reduce consultation time."
  }
];

export function UploadCenter({ showContinueLink = true }: UploadCenterProps) {
  const router = useRouter();
  const [showDevelopmentSuccessState, setShowDevelopmentSuccessState] = useState(false);
  const { reports, handleFiles, removeReport } = useReportUpload();
  const uploadedCount = reports.filter((report) => report.status === "uploaded").length;
  const hasUploadedReports = uploadedCount > 0;
  const isUploadSuccess =
    showDevelopmentSuccessState || (hasUploadedReports && reports.every((report) => report.status === "uploaded"));
  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: acceptedReportTypes,
    multiple: true,
    noClick: true,
    onDrop: handleFiles
  });

  useEffect(() => {
    if (
      process.env.NODE_ENV === "development" &&
      new URLSearchParams(window.location.search).get("uploadSuccess") === "1"
    ) {
      setShowDevelopmentSuccessState(true);
    }
  }, []);

  return (
    <div className="portal-upload-center min-w-0 space-y-4">
      <Card className="relative min-w-0 max-w-full overflow-hidden border-white/70 bg-[linear-gradient(135deg,rgba(15,118,110,0.045)_0%,rgba(46,159,107,0.055)_100%)] shadow-[0_20px_50px_rgba(15,23,42,0.06)] ring-1 ring-white/70 backdrop-blur-[20px] transition duration-300 ease-out before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.09),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(46,159,107,0.09),transparent_45%)] before:content-[''] hover:-translate-y-0.5">
        <CardContent className="p-4 sm:p-5">
          {isUploadSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 flex min-h-[16rem] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/55 p-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.82),0_20px_50px_rgba(15,23,42,0.06)] backdrop-blur-[20px] sm:min-h-[17.5rem] sm:p-6"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-white text-[#2BB673] shadow-xl shadow-emerald-500/15">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="mt-4 text-sm font-semibold text-[#158657]">Medical report upload</p>
              <h2 className="font-display mt-2 max-w-xl text-balance text-2xl text-slate-950 sm:text-3xl">
                Reports uploaded successfully
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                Your reports have been securely shared with the Top Docs medical team.
              </p>
              <Button type="button" onClick={() => router.push("/portal/assignment")} size="lg" className="mt-5">
                Continue
              </Button>
            </motion.div>
          ) : (
            <div
              {...getRootProps()}
              className={cn(
                "relative z-10 flex min-h-[16rem] min-w-0 cursor-default flex-col items-center justify-center overflow-hidden rounded-[1.8rem] border border-dashed p-5 text-center transition-all sm:min-h-[17.5rem] sm:p-7",
                isDragActive
                  ? "border-[#0F766E]/40 bg-white/65 shadow-[inset_0_0_0_1px_rgba(15,118,110,0.14),0_20px_50px_rgba(15,23,42,0.06)]"
                  : "border-white/60 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_20px_50px_rgba(15,23,42,0.06)] backdrop-blur-[20px]"
              )}
            >
              <input {...getInputProps()} />
              <motion.div
                animate={{ y: isDragActive ? -8 : 0, scale: isDragActive ? 1.05 : 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-white text-[#0F766E] shadow-xl shadow-emerald-500/15"
              >
                <CloudUpload className="h-7 w-7" />
              </motion.div>
              <p className="mt-4 text-sm font-semibold text-[#0F766E]">Medical report upload</p>
              <h2 className="font-display mt-2 max-w-2xl text-balance text-2xl text-slate-950 sm:text-3xl">
                {isDragActive ? "Drop your reports here" : "Drag and drop your medical reports"}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                Upload PDFs, prescriptions, scans, test results, or images. You can add multiple files at once.
              </p>
              <div className="mt-4 flex max-w-full flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  onClick={open}
                  size="lg"
                  className="bg-[linear-gradient(135deg,#0F766E,#2E9F6B)] shadow-[0_18px_40px_rgba(15,118,110,0.22)] hover:brightness-105"
                >
                  <CloudUpload className="h-4 w-4" />
                  Choose files
                </Button>
                {showContinueLink ? (
                  <Button
                    asChild
                    type="button"
                    size="lg"
                    variant="outline"
                    className="border-[#BBD4FF] bg-white/90 text-slate-800 hover:bg-[#EAF3FF]"
                  >
                    <Link href="/portal">Reports are optional</Link>
                  </Button>
                ) : null}
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold text-slate-500">
                <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">PDF</span>
                <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">JPG</span>
                <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">PNG</span>
                <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">15 MB each</span>
                <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">{uploadedCount} uploaded</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="min-w-0 rounded-[1.45rem] border border-white/60 bg-white/55 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.06)] backdrop-blur-[20px] transition duration-300 ease-out hover:-translate-y-0.5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF7F1] text-[#2BB673]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-2.5 text-base font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </div>
          );
        })}
      </div>

      <Card className="min-w-0 max-w-full border-white/60 bg-white/55 shadow-[0_20px_50px_rgba(15,23,42,0.06)] ring-1 ring-white/70 backdrop-blur-[20px] transition duration-300 ease-out hover:-translate-y-0.5">
        <CardContent className="p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#0F766E]">Selected reports</p>
              <h2 className="font-display mt-1 text-2xl text-slate-950">Ready for doctor review</h2>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              {reports.length} file{reports.length === 1 ? "" : "s"}
            </p>
          </div>

          {reports.length === 0 ? (
            <EmptyState
              className="mt-6"
              icon={FileText}
              title="No medical reports added yet"
              description="Reports are optional. Add them only if you already have prescriptions, scans, or test results available."
            />
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {reports.map((report) => (
                <ReportCard key={report.id} report={report} onRemove={() => removeReport(report)} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ReportCard({ report, onRemove }: { report: LocalReport; onRemove: () => void }) {
  const isImage = report.type.startsWith("image/");
  const Icon = isImage ? ImageIcon : FileText;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-[1.25rem] border bg-white shadow-sm"
    >
      <div className="flex gap-4 p-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#EAF8F2] text-[#0F766E]">
          {report.previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={report.previewUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <Icon className="h-7 w-7" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-950">{report.name}</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">{formatFileSize(report.size)}</p>
            </div>
            <Button type="button" size="icon" variant="ghost" onClick={onRemove} aria-label="Remove report">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-4">
            <div className="mb-2 flex justify-between text-xs font-semibold">
              <span
                className={cn(
                  report.status === "uploaded" && "text-emerald-700",
                  report.status === "failed" && "text-rose-700",
                  report.status !== "uploaded" && report.status !== "failed" && "text-[#0F766E]"
                )}
              >
                {report.status === "uploaded"
                  ? "Uploaded"
                  : report.status === "failed"
                    ? "Upload failed"
                    : "Uploading"}
              </span>
              <span className="text-muted-foreground">{report.progress}%</span>
            </div>
            <Progress value={report.progress} className={report.status === "failed" ? "bg-rose-100" : undefined} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
