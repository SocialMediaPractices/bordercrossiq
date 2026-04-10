"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BORDER_CROSSINGS } from "@/types/report";

interface Report {
  id: string;
  crossingId: string;
  crossingName: string;
  direction: string;
  travelMode: string;
  waitMinutes: number;
  notes?: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reports")
      .then((r) => r.json())
      .then((data) => setReports(data.reports || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function formatTime(minutes: number) {
    if (minutes < 60) return `${minutes}m`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  }

  function timeAgo(dateStr: string) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  }

  // Aggregate latest reports per crossing
  const latestByCrossing = BORDER_CROSSINGS.map((crossing) => {
    const crossingReports = reports.filter(
      (r) => r.crossingId === crossing.id
    );
    const latest = crossingReports[0];
    return { crossing, latest, count: crossingReports.length };
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-1">Dashboard</h2>
      <p className="text-gray-500 mb-6">Current border crossing wait times</p>

      <Link
        href="/report"
        className="block w-full bg-[#00bcd4] text-white text-center font-semibold rounded-xl py-4 mb-6 hover:bg-[#0097a7] transition-colors"
      >
        + Report Wait Time
      </Link>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : reports.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-3">📋</div>
          <p className="text-gray-500">No reports yet</p>
          <p className="text-gray-400 text-sm">
            Be the first to report a wait time!
          </p>
        </div>
      ) : (
        <>
          <h3 className="font-semibold text-lg mb-3">Recent Reports</h3>
          <div className="space-y-3">
            {reports.slice(0, 10).map((report) => (
              <div
                key={report.id}
                className="border border-gray-200 rounded-xl p-4"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-semibold">{report.crossingName}</div>
                    <div className="text-sm text-gray-500 capitalize">
                      {report.direction} &middot; {report.travelMode}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-[#00bcd4]">
                      {formatTime(report.waitMinutes)}
                    </div>
                    <div className="text-xs text-gray-400">
                      {timeAgo(report.createdAt)}
                    </div>
                  </div>
                </div>
                {report.notes && (
                  <p className="text-sm text-gray-500 bg-gray-50 rounded-lg p-2 mt-2">
                    {report.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {latestByCrossing.some((c) => c.latest) && (
        <>
          <h3 className="font-semibold text-lg mt-8 mb-3">
            Crossings Overview
          </h3>
          <div className="space-y-2">
            {latestByCrossing
              .filter((c) => c.latest)
              .map(({ crossing, latest, count }) => (
                <div
                  key={crossing.id}
                  className="flex justify-between items-center border border-gray-200 rounded-xl p-3"
                >
                  <div>
                    <div className="font-medium">{crossing.name}</div>
                    <div className="text-xs text-gray-400">
                      {count} report{count !== 1 ? "s" : ""}
                    </div>
                  </div>
                  <div className="text-lg font-bold text-[#00bcd4]">
                    {formatTime(latest.waitMinutes)}
                  </div>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}
