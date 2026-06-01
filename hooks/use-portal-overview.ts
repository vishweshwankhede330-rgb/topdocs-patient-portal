"use client";

import { useQuery } from "@tanstack/react-query";
import { getPortalOverview } from "@/lib/queries/patient";
import { mockConsultation, mockPatient, progressSteps } from "@/lib/constants/portal";

export function usePortalOverview() {
  return useQuery({
    queryKey: ["portal-overview"],
    queryFn: getPortalOverview,
    initialData: {
      patient: mockPatient,
      consultation: mockConsultation,
      progressSteps
    }
  });
}
