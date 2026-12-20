import dayjs from "dayjs";
import apiClient from "@/shared/lib/apiClient";
import { unwrap } from "@/shared/lib/apiResponse";
import type { ExportJobStatus } from "@/shared/types/api";

export type ExportRangeOption = "today" | "week" | "month" | "all";

export const buildExportDateRange = (range: ExportRangeOption) => {
  const today = dayjs();
  if (range === "today") {
    const date = today.format("YYYY-MM-DD");
    return { from: date, to: date };
  }
  if (range === "week") {
    return {
      from: today.subtract(6, "day").format("YYYY-MM-DD"),
      to: today.format("YYYY-MM-DD"),
    };
  }
  if (range === "month") {
    return {
      from: today.startOf("month").format("YYYY-MM-DD"),
      to: today.format("YYYY-MM-DD"),
    };
  }
  return {};
};

export const pollExportJob = async (
  jobId: string,
  onProgress: (percent: number) => void,
) => {
  const deadline = Date.now() + 30000;
  let job = unwrap<ExportJobStatus>(
    await apiClient.get(`/reports/jobs/${jobId}`),
  );
  while (
    job.status !== "done" &&
    job.status !== "failed" &&
    Date.now() < deadline
  ) {
    await new Promise((resolve) => window.setTimeout(resolve, 1500));
    job = unwrap<ExportJobStatus>(
      await apiClient.get(`/reports/jobs/${jobId}`),
    );
    onProgress(90);
  }
  return job;
};
