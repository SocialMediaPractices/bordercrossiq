import { CrossingReport } from "@/types/report";

// In-memory store for reports (replace with a real database in production)
const reports: (CrossingReport & { id: string; createdAt: string })[] = [];

export function addReport(report: CrossingReport) {
  const entry = {
    ...report,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  reports.push(entry);
  return entry;
}

export function getReports() {
  return [...reports].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getRecentReports(crossingId?: string) {
  const all = getReports();
  if (crossingId) {
    return all.filter((r) => r.crossingId === crossingId);
  }
  return all;
}
