export type ConsultationStep =
  | "request_received"
  | "doctor_assignment"
  | "slot_selection"
  | "payment"
  | "medical_reports"
  | "consultation"
  | "prescription";

export type Patient = {
  id: string;
  fullName: string;
  email?: string;
  mobileNumber: string;
  age: number;
  gender: string;
  symptoms: string;
};

export type Consultation = {
  id: string;
  patientId: string;
  status: string;
  currentStep: ConsultationStep;
  submittedAt: string;
  assignedSpecialty: string;
};

export type ProgressStep = {
  id: ConsultationStep;
  label: string;
  description: string;
  state: "complete" | "current" | "upcoming";
};
