import type { Consultation, Patient, ProgressStep } from "@/types/patient";

export const mockPatient: Patient = {
  id: "3dfe5a36-92b7-44bf-87ca-e0717d1d0001",
  fullName: "Aarav Mehta",
  email: "aarav.mehta@email.com",
  mobileNumber: "+91 98765 43210",
  age: 42,
  gender: "Male",
  symptoms: "Persistent fever, body ache, throat irritation, and fatigue for the last three days."
};

export const mockConsultation: Consultation = {
  id: "7cc9340d-df47-4dc8-bdf9-b5f1bb710001",
  patientId: mockPatient.id,
  status: "Consultation request received",
  currentStep: "request_received",
  submittedAt: "2026-05-30T09:30:00+05:30",
  assignedSpecialty: "General Physician"
};

const baseProgressSteps: Omit<ProgressStep, "state">[] = [
  {
    id: "request_received",
    label: "Request Received",
    description: "Your consultation request is safely with Top Docs."
  },
  {
    id: "doctor_assignment",
    label: "Doctor Assignment",
    description: "Top Docs has assigned your specialist."
  },
  {
    id: "slot_selection",
    label: "Slot Selection",
    description: "Choose a convenient consultation slot."
  },
  {
    id: "payment",
    label: "Payment",
    description: "Consultation fee and payment status appear here."
  },
  {
    id: "medical_reports",
    label: "Medical Reports",
    description: "Optionally add reports for doctor review."
  },
  {
    id: "consultation",
    label: "Consultation",
    description: "Join details will be available after scheduling."
  },
  {
    id: "prescription",
    label: "Prescription",
    description: "Your prescription will be shared after consultation."
  }
];

const stepOrder = baseProgressSteps.map((step) => step.id);

export function getCurrentStepFromPath(pathname: string): ProgressStep["id"] {
  if (pathname.startsWith("/portal/prescription")) return "prescription";
  if (pathname.startsWith("/portal/consultation")) return "consultation";
  if (pathname.startsWith("/portal/medical-reports")) return "medical_reports";
  if (pathname.startsWith("/portal/payment")) return "payment";
  if (pathname.startsWith("/portal/slots")) return "slot_selection";
  if (pathname.startsWith("/portal/slot-selection")) return "slot_selection";
  if (pathname.startsWith("/portal/assignment")) return "doctor_assignment";
  return "request_received";
}

export function getProgressSteps(pathname: string): ProgressStep[] {
  const currentStep = getCurrentStepFromPath(pathname);
  const currentIndex = stepOrder.indexOf(currentStep);

  return baseProgressSteps.map((step, index) => ({
    ...step,
    state: index < currentIndex ? "complete" : index === currentIndex ? "current" : "upcoming"
  }));
}

export const progressSteps = getProgressSteps("/portal");

export const acceptedReportTypes = {
  "application/pdf": [".pdf"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"]
};

export const maxReportSize = 15 * 1024 * 1024;
export const reportBucketName = "patient-reports";
