"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, CloudUpload, FileText, LockKeyhole, Trash2 } from "lucide-react";
import { type FileRejection, useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { acceptedReportTypes } from "@/lib/constants/portal";
import { cn, formatFileSize } from "@/lib/utils";
import { useReportUpload } from "@/hooks/use-report-upload";
import type { LocalReport } from "@/types/report";

const maxMedicalReportSize = 10 * 1024 * 1024;

export function MedicalReportsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedDate = searchParams.get("date") ?? "Mon, 1 Jun";
  const selectedTime = searchParams.get("time") ?? "9:00 AM";
  const consultationHref = `/portal/consultation?date=${encodeURIComponent(selectedDate)}&time=${encodeURIComponent(selectedTime)}`;
  const { reports, handleFiles, removeReport } = useReportUpload({
    maxFileSize: maxMedicalReportSize,
    maxFileSizeLabel: "10 MB"
  });
  const isUploading = reports.some((report) => report.status === "queued" || report.status === "uploading");

  const handleRejectedFiles = React.useCallback((rejections: FileRejection[]) => {
    rejections.forEach((rejection) => {
      const isTooLarge = rejection.errors.some((error) => error.code === "file-too-large");
      toast.error(
        isTooLarge
          ? `${rejection.file.name} is larger than 10 MB.`
          : `${rejection.file.name} is not a supported file type.`
      );
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: acceptedReportTypes,
    maxSize: maxMedicalReportSize,
    multiple: true,
    noClick: true,
    onDrop: handleFiles,
    onDropRejected: handleRejectedFiles
  });

  return (
    <div className="portal-medical-reports-page td-blue-green-page min-w-0 px-4 py-4 sm:px-0 sm:py-0">
      <section className="mx-auto max-w-5xl">
        <div className="inline-flex rounded-full border border-[#0F766E]/10 bg-[#EAF8F2] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#0F766E]">
          Medical Reports
        </div>
        <h1 className="font-display mt-4 text-[1.85rem] text-slate-950 sm:text-[2.35rem]">
          Medical Reports
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
          Optional, but helpful for your consultation.
        </p>
        <p className="mt-2 max-w-3xl text-base leading-7 text-muted-foreground">
          Sharing previous reports, prescriptions, lab results, or scans can help your doctor better understand your
          case before the consultation.
        </p>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.85rem] p-5 sm:p-6">
        <div
          {...getRootProps()}
          className={cn(
            "flex min-h-[17rem] flex-col items-center justify-center rounded-[1.65rem] border border-dashed p-6 text-center transition duration-300",
            isDragActive
              ? "border-[#0F766E]/45 bg-white/72 shadow-[inset_0_0_0_1px_rgba(15,118,110,0.14)]"
              : "border-white/70 bg-white/58 shadow-[inset_0_1px_0_rgba(255,255,255,0.82)]"
          )}
        >
          <input {...getInputProps()} />
          <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-white text-[#0F766E] shadow-xl shadow-emerald-500/15">
            <CloudUpload className="h-7 w-7" />
          </div>
          <p className="mt-4 text-sm font-semibold text-[#0F766E]">Optional medical documents</p>
          <h2 className="font-display mt-2 text-balance text-2xl text-slate-950 sm:text-3xl">
            {isDragActive ? "Drop your medical reports here" : "Drag & Drop Medical Reports"}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            Or browse files from your device. Supported formats: PDF, JPG, PNG.
          </p>
          <Button type="button" onClick={open} size="lg" className="mt-5">
            Browse Files
          </Button>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold text-slate-500">
            <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">PDF</span>
            <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">JPG</span>
            <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">PNG</span>
            <span className="rounded-full bg-white px-3 py-1.5 shadow-sm">10 MB per file</span>
          </div>
        </div>

        <div className="mt-4 rounded-[1.25rem] border border-[#0F766E]/10 bg-white/72 p-4">
          <p className="text-sm font-semibold text-slate-950">Uploading reports is optional.</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            You can continue without uploading any documents.
          </p>
        </div>

        {reports.length ? (
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {reports.map((report) => (
              <MedicalReportFile key={report.id} report={report} onRemove={() => removeReport(report)} />
            ))}
          </div>
        ) : null}

        <div className="mt-5 flex items-start gap-3 rounded-[1.25rem] bg-[#F3F9FF] p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0F766E] shadow-sm">
            <LockKeyhole className="h-4.5 w-4.5" />
          </div>
          <p className="text-sm font-medium leading-6 text-slate-600">
            Your documents are securely shared only with the assigned medical team and doctor.
          </p>
        </div>
      </section>

      <section className="td-blue-green-glow-card mx-auto mt-5 max-w-5xl rounded-[1.5rem] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button asChild variant="outline" size="lg" className="sm:min-w-40">
            <Link href={consultationHref}>Skip for Now</Link>
          </Button>
          <Button
            type="button"
            size="lg"
            className="sm:min-w-40"
            disabled={isUploading}
            onClick={() => router.push(consultationHref)}
          >
            {isUploading ? "Uploading" : "Continue"}
          </Button>
        </div>
      </section>
    </div>
  );
}

function MedicalReportFile({ report, onRemove }: { report: LocalReport; onRemove: () => void }) {
  const isUploaded = report.status === "uploaded";

  return (
    <div className="rounded-[1.25rem] border border-[rgba(15,23,42,0.06)] bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-[#EAF8F2] text-[#0F766E]">
          {isUploaded ? <CheckCircle2 className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-950">{report.name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
            <span>{formatFileSize(report.size)}</span>
            <span className={cn(isUploaded ? "text-[#0F766E]" : "text-slate-500")}>
              {isUploaded ? "Uploaded successfully" : report.status === "failed" ? "Upload failed" : "Uploading"}
            </span>
          </div>
        </div>
        <Button type="button" size="icon" variant="ghost" onClick={onRemove} aria-label="Remove file">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <Progress value={report.progress} className="mt-4" />
    </div>
  );
}
