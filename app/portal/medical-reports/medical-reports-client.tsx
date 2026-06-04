"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Trash2, Upload } from "lucide-react";
import { type FileRejection, useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { acceptedReportTypes } from "@/lib/constants/portal";
import { cn, formatFileSize } from "@/lib/utils";
import { useReportUpload } from "@/hooks/use-report-upload";
import type { LocalReport } from "@/types/report";

const maxMedicalReportSize = 10 * 1024 * 1024;

const inputClassName =
  "min-h-[62px] w-full rounded-[18px] border border-[#D8ECFA] bg-white px-5 text-[17px] font-medium text-[#111827] shadow-[0_12px_34px_rgba(58,169,232,0.055)] outline-none transition placeholder:text-slate-400 focus:border-[#3AA9E8] focus:ring-4 focus:ring-[#3AA9E8]/10";

const textareaClassName =
  "min-h-[130px] w-full resize-y rounded-[18px] border border-[#D8ECFA] bg-white px-5 py-4 text-[17px] font-medium leading-8 text-[#111827] shadow-[0_12px_34px_rgba(58,169,232,0.055)] outline-none transition placeholder:text-slate-400 focus:border-[#3AA9E8] focus:ring-4 focus:ring-[#3AA9E8]/10";

export function MedicalReportsClient() {
  const router = useRouter();
  const nextHref = "/portal/doctor-profile";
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

  function handleContinue() {
    router.push(nextHref);
  }

  return (
    <div className="text-[#1F2937]">
      <section className="mx-auto w-full max-w-[820px] lg:max-w-[1350px] xl:max-w-[1400px] 2xl:max-w-[1450px]">
        <div className="rounded-[28px] border border-[#D8ECFA] bg-white/92 p-7 shadow-[0_22px_70px_rgba(58,169,232,0.09)] ring-1 ring-white/80 backdrop-blur-xl sm:p-10 lg:p-14 xl:p-16">
          <div className="max-w-4xl">
            <h1 className="font-[var(--font-display)] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F3D2E] sm:text-[2.8rem] lg:text-[3.35rem] xl:text-[3.55rem]">
              Reports &amp; Symptoms
            </h1>
            <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#4F7460] sm:text-[18px] lg:text-[20px]">
              Upload your medical records and provide additional symptom details.
            </p>
          </div>
        </div>

        <section className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
          <div
            {...getRootProps()}
            className={cn(
              "flex min-h-[22rem] flex-col items-center justify-center rounded-[24px] border border-dashed p-7 text-center transition duration-300 sm:p-10",
              isDragActive
                ? "border-[#3AA9E8] bg-[#F1F8FE] shadow-[inset_0_0_0_1px_rgba(58,169,232,0.16)]"
                : "border-[#C9D3CF] bg-white"
            )}
          >
            <input {...getInputProps()} />
            <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#F1F8FE] text-[#1F4E79] shadow-[0_12px_30px_rgba(58,169,232,0.12)]">
              <Upload className="h-7 w-7" />
            </div>
            <p className="mt-7 max-w-lg text-[18px] font-medium leading-8 text-[#4F7460] lg:text-[19px]">
              Upload reports, scans, lab results, prescriptions or discharge summaries
            </p>
            <Button
              type="button"
              size="lg"
              onClick={open}
              className="mt-5 h-14 rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] px-8 text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)]"
            >
              Choose Files
            </Button>
            <p className="mt-5 text-[15px] font-medium leading-7 text-[#4F7460]">
              Max 10 MB per file. PDF, JPEG, PNG, DOC accepted.
            </p>
          </div>

          {reports.length ? (
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {reports.map((report) => (
                <MedicalReportFile key={report.id} report={report} onRemove={() => removeReport(report)} />
              ))}
            </div>
          ) : null}
        </section>

        <form className="mt-7 rounded-[28px] border border-[#D8ECFA] bg-white p-6 shadow-[0_18px_58px_rgba(58,169,232,0.075)] sm:p-8 lg:p-10">
          <div className="space-y-8">
            <div>
              <label htmlFor="symptoms" className="text-[16px] font-semibold text-[#111827]">
                Symptoms <span className="font-medium text-[#5B8A72]">(pre-filled from your enquiry)</span>
              </label>
              <textarea id="symptoms" name="symptoms" defaultValue="pain in joints" className={cn("mt-3", textareaClassName)} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <label htmlFor="duration" className="text-[16px] font-semibold text-[#111827]">
                  Duration of symptoms
                </label>
                <input
                  id="duration"
                  name="duration"
                  type="text"
                  className={cn("mt-3", inputClassName)}
                  placeholder="e.g. 3 weeks, 6 months"
                />
              </div>
              <div>
                <label htmlFor="medicines" className="text-[16px] font-semibold text-[#111827]">
                  Current medicines
                </label>
                <input
                  id="medicines"
                  name="medicines"
                  type="text"
                  className={cn("mt-3", inputClassName)}
                  placeholder="e.g. Aspirin 75mg, Metformin 500mg"
                />
              </div>
            </div>

            <div>
              <label htmlFor="allergies" className="text-[16px] font-semibold text-[#111827]">
                Known allergies
              </label>
              <input
                id="allergies"
                name="allergies"
                type="text"
                className={cn("mt-3", inputClassName)}
                placeholder="e.g. Penicillin, NSAIDs"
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
              <Link href="/portal/assignment">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>
            <Button
              type="button"
              size="lg"
              className="h-14 rounded-2xl bg-[linear-gradient(135deg,#3AA9E8,#2F80ED)] px-8 text-white shadow-[0_18px_44px_rgba(58,169,232,0.24)] hover:shadow-[0_24px_60px_rgba(58,169,232,0.3)]"
              disabled={isUploading}
              onClick={handleContinue}
            >
              {isUploading ? "Uploading" : "Continue"}
              {!isUploading ? <ArrowRight className="h-4 w-4" /> : null}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}

function MedicalReportFile({ report, onRemove }: { report: LocalReport; onRemove: () => void }) {
  const isUploaded = report.status === "uploaded";

  return (
    <div className="rounded-[18px] border border-[#D8ECFA] bg-white p-4 shadow-[0_10px_30px_rgba(58,169,232,0.055)]">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-[#F1F8FE] text-[#1F4E79]">
          {isUploaded ? <CheckCircle2 className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[16px] font-semibold text-slate-950">{report.name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] font-semibold text-slate-500">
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
