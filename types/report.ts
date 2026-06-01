export type ReportUploadStatus = "queued" | "uploading" | "uploaded" | "failed";

export type LocalReport = {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
  progress: number;
  status: ReportUploadStatus;
  storagePath?: string;
  error?: string;
};

export type PatientReportMetadata = {
  id: string;
  patient_id: string;
  consultation_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  storage_bucket: string;
  storage_path: string;
  upload_status: "uploaded";
};
