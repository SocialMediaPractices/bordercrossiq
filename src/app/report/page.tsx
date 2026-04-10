"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import {
  BORDER_CROSSINGS,
  WAIT_TIME_OPTIONS,
} from "@/types/report";

const TOTAL_STEPS = 5;

type Direction = "northbound" | "southbound";
type TravelMode = "vehicle" | "pedestrian";

export default function ReportPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [crossingId, setCrossingId] = useState("");
  const [direction, setDirection] = useState<Direction | "">("");
  const [travelMode, setTravelMode] = useState<TravelMode | "">("");
  const [waitMinutes, setWaitMinutes] = useState<number | null>(null);
  const [customMinutes, setCustomMinutes] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const selectedCrossing = BORDER_CROSSINGS.find((c) => c.id === crossingId);

  function canProceed() {
    switch (step) {
      case 1:
        return crossingId !== "";
      case 2:
        return direction !== "";
      case 3:
        return travelMode !== "";
      case 4:
        return waitMinutes !== null || customMinutes !== "";
      case 5:
        return true;
      default:
        return false;
    }
  }

  function goBack() {
    if (step > 1) {
      setError("");
      setStep(step - 1);
    } else {
      router.push("/dashboard");
    }
  }

  function goNext() {
    if (!canProceed()) return;
    setError("");
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    }
  }

  async function submitReport() {
    const finalMinutes = waitMinutes ?? parseInt(customMinutes, 10);
    if (isNaN(finalMinutes) || finalMinutes < 0) {
      setError("Please enter a valid wait time");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crossingId,
          crossingName: selectedCrossing?.name ?? crossingId,
          direction,
          travelMode,
          waitMinutes: finalMinutes,
          notes: notes.trim() || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Server error");
      }

      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit report"
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">Report submitted!</h2>
        <p className="text-gray-500 mb-6">
          Thank you for helping the community. Your report helps others plan
          their crossing.
        </p>
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-[#00bcd4] text-white font-semibold rounded-xl px-8 py-3 hover:bg-[#0097a7] transition-colors"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <button
        onClick={goBack}
        className="text-[#00bcd4] font-medium mb-4 flex items-center gap-1 hover:underline"
      >
        &larr; Back
      </button>

      <ProgressBar current={step} total={TOTAL_STEPS} />

      <div className="mt-6">
        {/* Step 1: Select Crossing */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-1">Select border crossing</h2>
            <p className="text-gray-500 mb-6">
              Choose the crossing you&apos;re reporting about
            </p>
            <div className="space-y-2">
              {BORDER_CROSSINGS.map((crossing) => (
                <button
                  key={crossing.id}
                  onClick={() => setCrossingId(crossing.id)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    crossingId === crossing.id
                      ? "border-[#00bcd4] bg-cyan-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="font-semibold">{crossing.name}</div>
                  <div className="text-sm text-gray-500">
                    {crossing.city}, {crossing.state}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Direction */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold mb-1">Which direction?</h2>
            <p className="text-gray-500 mb-6">
              Are you heading into the US or Mexico?
            </p>
            <div className="space-y-3">
              {(
                [
                  { value: "northbound", label: "Northbound", desc: "Entering the United States" },
                  { value: "southbound", label: "Southbound", desc: "Entering Mexico" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setDirection(opt.value)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    direction === opt.value
                      ? "border-[#00bcd4] bg-cyan-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="font-semibold">{opt.label}</div>
                  <div className="text-sm text-gray-500">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Travel Mode */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold mb-1">How are you crossing?</h2>
            <p className="text-gray-500 mb-6">Vehicle or on foot?</p>
            <div className="space-y-3">
              {(
                [
                  { value: "vehicle", label: "Vehicle", desc: "Car, truck, or motorcycle" },
                  { value: "pedestrian", label: "Pedestrian", desc: "Walking across" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setTravelMode(opt.value)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    travelMode === opt.value
                      ? "border-[#00bcd4] bg-cyan-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="font-semibold">{opt.label}</div>
                  <div className="text-sm text-gray-500">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Wait Time */}
        {step === 4 && (
          <div>
            <h2 className="text-2xl font-bold mb-1">How long is the wait?</h2>
            <p className="text-gray-500 mb-6">
              Your best estimate helps everyone
            </p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-500 rounded-xl px-4 py-3 mb-4 font-medium">
                {error}
              </div>
            )}

            <div className="mb-4">
              <p className="font-semibold mb-3">Estimated time</p>
              <div className="grid grid-cols-4 gap-2">
                {WAIT_TIME_OPTIONS.map((opt) => (
                  <button
                    key={opt.minutes}
                    onClick={() => {
                      setWaitMinutes(opt.minutes);
                      setCustomMinutes("");
                    }}
                    className={`py-3 px-2 rounded-xl border-2 text-center font-medium transition-all ${
                      waitMinutes === opt.minutes
                        ? "border-[#00bcd4] bg-cyan-50 text-[#0097a7]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <input
                type="number"
                min="0"
                max="600"
                placeholder="Custom"
                value={customMinutes}
                onChange={(e) => {
                  setCustomMinutes(e.target.value);
                  setWaitMinutes(null);
                }}
                className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-[#00bcd4] transition-colors"
              />
              <span className="text-gray-500 font-medium">min</span>
            </div>

            <div>
              <p className="font-semibold mb-2">Notes (optional)</p>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. construction, extra lanes open..."
                rows={3}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#00bcd4] transition-colors resize-none"
              />
            </div>
          </div>
        )}

        {/* Step 5: Confirm */}
        {step === 5 && (
          <div>
            <h2 className="text-2xl font-bold mb-1">Confirm your report</h2>
            <p className="text-gray-500 mb-6">
              Review the details before submitting
            </p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-500 rounded-xl px-4 py-3 mb-4 font-medium">
                {error}
              </div>
            )}

            <div className="space-y-3 bg-gray-50 rounded-xl p-5">
              <div className="flex justify-between">
                <span className="text-gray-500">Crossing</span>
                <span className="font-semibold">{selectedCrossing?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Direction</span>
                <span className="font-semibold capitalize">{direction}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Travel mode</span>
                <span className="font-semibold capitalize">{travelMode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Wait time</span>
                <span className="font-semibold">
                  {waitMinutes ?? customMinutes} min
                </span>
              </div>
              {notes && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Notes</span>
                  <span className="font-semibold text-right max-w-[60%]">
                    {notes}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Navigation buttons */}
      <div className="mt-8">
        {step < TOTAL_STEPS ? (
          <button
            onClick={goNext}
            disabled={!canProceed()}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
              canProceed()
                ? "bg-[#00bcd4] text-white hover:bg-[#0097a7]"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        ) : (
          <button
            onClick={submitReport}
            disabled={submitting}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
              submitting
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#00bcd4] text-white hover:bg-[#0097a7]"
            }`}
          >
            {submitting ? "Submitting..." : "Submit Report"}
          </button>
        )}
      </div>
    </div>
  );
}
