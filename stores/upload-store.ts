import { create } from "zustand";
import type { LocalReport } from "@/types/report";

type UploadState = {
  reports: LocalReport[];
  addReports: (reports: LocalReport[]) => void;
  updateReport: (id: string, patch: Partial<LocalReport>) => void;
  removeReport: (id: string) => void;
  clearCompleted: () => void;
};

export const useUploadStore = create<UploadState>((set) => ({
  reports: [],
  addReports: (reports) => set((state) => ({ reports: [...reports, ...state.reports] })),
  updateReport: (id, patch) =>
    set((state) => ({
      reports: state.reports.map((report) => (report.id === id ? { ...report, ...patch } : report))
    })),
  removeReport: (id) =>
    set((state) => ({
      reports: state.reports.filter((report) => report.id !== id)
    })),
  clearCompleted: () =>
    set((state) => ({
      reports: state.reports.filter((report) => report.status !== "uploaded")
    }))
}));
