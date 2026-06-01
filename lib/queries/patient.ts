import { mockConsultation, mockPatient, progressSteps } from "@/lib/constants/portal";

export async function getPortalOverview() {
  return {
    patient: mockPatient,
    consultation: mockConsultation,
    progressSteps
  };
}
