import { Suspense } from "react";
import { ConsultationClient } from "./consultation-client";

export default function ConsultationPage() {
  return (
    <Suspense fallback={null}>
      <ConsultationClient />
    </Suspense>
  );
}
