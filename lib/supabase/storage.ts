import { createSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";
import { reportBucketName } from "@/lib/constants/portal";
import type { PatientReportMetadata } from "@/types/report";

type UploadReportInput = {
  file: File;
  patientId: string;
  consultationId: string;
  reportId: string;
};

export async function uploadPatientReport({
  file,
  patientId,
  consultationId,
  reportId
}: UploadReportInput): Promise<PatientReportMetadata> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const storagePath = `${patientId}/${consultationId}/${reportId}-${safeName}`;

  if (!hasSupabaseConfig()) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return {
      id: reportId,
      patient_id: patientId,
      consultation_id: consultationId,
      file_name: file.name,
      file_type: file.type,
      file_size: file.size,
      storage_bucket: reportBucketName,
      storage_path: storagePath,
      upload_status: "uploaded"
    };
  }

  const supabase = createSupabaseBrowserClient();

  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { error: uploadError } = await supabase.storage.from(reportBucketName).upload(storagePath, file, {
    cacheControl: "3600",
    upsert: false
  });

  if (uploadError) {
    throw uploadError;
  }

  const metadata = {
    id: reportId,
    patient_id: patientId,
    consultation_id: consultationId,
    file_name: file.name,
    file_type: file.type,
    file_size: file.size,
    storage_bucket: reportBucketName,
    storage_path: storagePath,
    upload_status: "uploaded" as const
  };

  const { error: metadataError } = await supabase.from("patient_reports").insert(metadata);

  if (metadataError) {
    throw metadataError;
  }

  return metadata;
}

export async function deletePatientReport(storagePath?: string) {
  if (!storagePath || !hasSupabaseConfig()) {
    return;
  }

  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  await supabase.storage.from(reportBucketName).remove([storagePath]);
}
