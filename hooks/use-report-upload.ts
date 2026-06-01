"use client";

import { useCallback } from "react";
import { toast } from "sonner";
import { acceptedReportTypes, maxReportSize, mockConsultation, mockPatient } from "@/lib/constants/portal";
import { uploadPatientReport } from "@/lib/supabase/storage";
import { useUploadStore } from "@/stores/upload-store";
import type { LocalReport } from "@/types/report";

type UseReportUploadOptions = {
  maxFileSize?: number;
  maxFileSizeLabel?: string;
};

export function useReportUpload(options: UseReportUploadOptions = {}) {
  const { reports, addReports, updateReport, removeReport } = useUploadStore();
  const maxFileSize = options.maxFileSize ?? maxReportSize;
  const maxFileSizeLabel = options.maxFileSizeLabel ?? "15 MB";

  const uploadOne = useCallback(
    async (report: LocalReport) => {
      updateReport(report.id, { status: "uploading", progress: 8 });

      const timer = window.setInterval(() => {
        updateReport(report.id, {
          progress: Math.min(92, report.progress + Math.floor(Math.random() * 18) + 8)
        });
      }, 280);

      try {
        const metadata = await uploadPatientReport({
          file: report.file,
          patientId: mockPatient.id,
          consultationId: mockConsultation.id,
          reportId: report.id
        });

        window.clearInterval(timer);
        updateReport(report.id, {
          status: "uploaded",
          progress: 100,
          storagePath: metadata.storage_path
        });
      } catch (error) {
        window.clearInterval(timer);
        updateReport(report.id, {
          status: "failed",
          progress: 0,
          error: error instanceof Error ? error.message : "Upload failed"
        });
      }
    },
    [updateReport]
  );

  const handleFiles = useCallback(
    (files: File[]) => {
      const validReports: LocalReport[] = [];

      for (const file of files) {
        const isAccepted = Object.keys(acceptedReportTypes).includes(file.type);
        if (!isAccepted) {
          toast.error(`${file.name} is not a supported file type.`);
          continue;
        }

        if (file.size > maxFileSize) {
          toast.error(`${file.name} is larger than ${maxFileSizeLabel}.`);
          continue;
        }

        validReports.push({
          id: crypto.randomUUID(),
          file,
          name: file.name,
          size: file.size,
          type: file.type,
          previewUrl: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
          progress: 0,
          status: "queued"
        });
      }

      if (!validReports.length) return;

      addReports(validReports);
      toast.success(`${validReports.length} report${validReports.length > 1 ? "s" : ""} added.`);
      validReports.forEach(uploadOne);
    },
    [addReports, maxFileSize, maxFileSizeLabel, uploadOne]
  );

  const remove = useCallback(
    (report: LocalReport) => {
      if (report.previewUrl) {
        URL.revokeObjectURL(report.previewUrl);
      }
      removeReport(report.id);
      toast.message("Report removed");
    },
    [removeReport]
  );

  return {
    reports,
    handleFiles,
    removeReport: remove
  };
}
