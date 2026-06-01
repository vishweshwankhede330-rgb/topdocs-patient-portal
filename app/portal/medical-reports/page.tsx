import { Suspense } from "react";
import { MedicalReportsClient } from "./medical-reports-client";

export default function MedicalReportsPage() {
  return (
    <Suspense fallback={null}>
      <MedicalReportsClient />
    </Suspense>
  );
}
