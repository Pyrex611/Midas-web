"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { submitBookingAction } from "@/app/actions/booking";

interface Day {
  dayName: string;
  dayNumber: number;
  fullDate: string;
}

const FALLBACK_SLOTS = ["09:00", "10:30", "11:30", "13:00", "14:30", "15:30", "16:30"];

// Format local YYYY-MM-DD avoiding UTC day-shift
const formatLocalYMD = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function CalEmbed() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [dates, setDates] = useState<Day[]>([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    volume: "25,000 - 75,000",
    infrastructure: "Google Workspace",
  });

  // Initialize upcoming 10 business days
  useEffect(() => {
    const days: Day[] = [];
    const today = new Date();
    for (let offset = 1; days.length < 10; offset++) {
      const d = new Date(today);
      d.setDate(today.getDate() + offset);
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        days.push({
          dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
          dayNumber: d.getDate(),
          fullDate: formatLocalYMD(d),
        });
      }
    }
    setDates(days);
    setSelectedDate(days[0]?.fullDate || "");
  }, []);

  // Fetch live slots for selected date
  useEffect(() => {
    if (!selectedDate) return;
    const controller = new AbortController();
    setLoadingSlots(true);

    fetch(`/api/calendar/slots?date=${selectedDate}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((data: { slots?: string[] }) => {
        const list = data.slots ?? [];
        setSlots(list);
        setSelectedSlot(list[0] ?? "");
      })
      .catch((e) => {
        if (e.name === "AbortError") return;
        setSlots(FALLBACK_SLOTS);
        setSelectedSlot("10:30");
      })
      .finally(() => setLoadingSlots(false));

    return () => controller.abort();
  }, [selectedDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await submitBookingAction({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        phone: form.phone.trim(),
        volume: form.volume,
        infrastructure: form.infrastructure,
        slotTime: `${selectedDate}T${selectedSlot}:00`,
        timezone: "America/New_York",
      });

      if (res.success) {
        setStep(3);
      } else {
        setError(res.message || "Unable to confirm booking. Please try again.");
      }
    } catch {
      setError("Network error. Please try again or reach out directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleFieldChange = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="space-y-6">
      {/* Stepper Header */}
      <div className="flex items-center justify-between pb-4 border-b border-midas-line">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-midas-tint border border-midas-line text-midas-purple font-mono font-bold text-xs flex items-center justify-center">
            {step === 3 ? "✓" : `0${step}`}
          </div>
          <div>
            <h3 className="text-sm font-bold text-midas-ink">
              {step === 1 && "Select Time Slot (15 Min)"}
              {step === 2 && "Outbound Infrastructure Intake"}
              {step === 3 && "Strategy Session Confirmed"}
            </h3>
            <p className="text-[11px] text-midas-muted">
              {step === 1 && "Live sender reputation review & architecture map"}
              {step === 2 && "Step 2 of 2: Inbound requirements"}
              {step === 3 && "Google Meet link dispatched"}
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> Confidential
        </span>
      </div>

      {/* STEP 1: DATE & SLOT SELECTION */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-midas-muted mb-2.5">
              <CalendarIcon className="w-4 h-4 text-midas-purple" aria-hidden="true" />
              Select Date (Eastern Time)
            </label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none" role="group" aria-label="Available consultation dates">
              {dates.map((d) => (
                <button
                  key={d.fullDate}
                  type="button"
                  onClick={() => setSelectedDate(d.fullDate)}
                  className={`flex-none min-w-[64px] h-14 rounded-xl text-center p-2 border transition-all text-xs ${
                    selectedDate === d.fullDate
                      ? "bg-purple-600 text-white border-purple-600 font-bold shadow-xs"
                      : "bg-white border-midas-line text-midas-ink hover:border-midas-purple font-semibold"
                  }`}
                  aria-pressed={selectedDate === d.fullDate}
                >
                  <small className="block text-[10px] uppercase opacity-75">{d.dayName}</small>
                  <span className="text-base font-bold leading-none">{d.dayNumber}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-midas-muted mb-2.5">
              <Clock className="w-4 h-4 text-midas-purple" aria-hidden="true" />
              Available Consultation Slots
            </label>
            
            {loadingSlots ? (
              <div className="py-10 grid place-items-center">
                <Loader2 className="w-6 h-6 text-midas-purple animate-spin" aria-label="Loading available time slots" />
              </div>
            ) : slots.length === 0 ? (
              <p className="text-xs text-midas-muted py-6 text-center">
                No remaining slots for this date. Please select another business day.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Time slots">
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSlot(s)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-mono font-bold transition-all ${
                      selectedSlot === s
                        ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white border-amber-500 shadow-xs"
                        : "bg-white border-midas-line text-midas-ink hover:border-midas-purple"
                    }`}
                    aria-pressed={selectedSlot === s}
                  >
                    {s} EST
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!selectedSlot}
            onClick={() => setStep(2)}
            className="w-full btn btn--primary btn--lg text-xs font-bold"
          >
            Continue to Details <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* STEP 2: INTAKE QUESTIONNAIRE */}
      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-midas-muted uppercase mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-zinc-400 absolute left-3 top-3" aria-hidden="true" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleFieldChange("name")}
                  placeholder="Sarah Jenkins"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-midas-muted uppercase mb-1">
                Work Email *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-3" aria-hidden="true" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={handleFieldChange("email")}
                  placeholder="sarah@company.com"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-midas-muted uppercase mb-1">
                Company Name *
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-zinc-400 absolute left-3 top-3" aria-hidden="true" />
                <input
                  type="text"
                  required
                  value={form.company}
                  onChange={handleFieldChange("company")}
                  placeholder="Acme Growth Inc."
                  className="w-full pl-9 pr-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-midas-muted uppercase mb-1">
                Telephone (Optional)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-zinc-400 absolute left-3 top-3" aria-hidden="true" />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={handleFieldChange("phone")}
                  placeholder="+1 (555) 000-0000"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-midas-muted uppercase mb-1">
                Current Sending Volume
              </label>
              <select
                value={form.volume}
                onChange={handleFieldChange("volume")}
                className="w-full px-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
              >
                <option value="10,000 - 25,000">10,000 - 25,000 emails/mo</option>
                <option value="25,000 - 75,000">25,000 - 75,000 emails/mo</option>
                <option value="75,000 - 250,000+">75,000 - 250,000+ emails/mo</option>
                <option value="Setup Phase">New Setup / Pre-Launch</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-midas-muted uppercase mb-1">
                Primary Outbound Setup
              </label>
              <select
                value={form.infrastructure}
                onChange={handleFieldChange("infrastructure")}
                className="w-full px-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
              >
                <option value="Google Workspace">Google Workspace</option>
                <option value="Microsoft 365">Microsoft 365</option>
                <option value="Mailgun / SendGrid">Mailgun / SendGrid</option>
                <option value="Custom SMTP / Mixed">Custom SMTP / Mixed</option>
              </select>
            </div>
          </div>

          {error && <p className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn btn--ghost px-4 text-xs font-bold"
            >
              <ArrowLeft className="w-4 h-4 mr-1" aria-hidden="true" /> Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 btn btn--primary text-xs font-bold"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1 animate-spin" aria-hidden="true" /> Reserving Strategy Call...
                </>
              ) : (
                "Confirm Consultation Booking →"
              )}
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: CONFIRMATION STATE */}
      {step === 3 && (
        <div className="py-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-midas-ink">Strategy Consultation Reserved</h3>
          <p className="text-xs text-midas-muted max-w-sm mx-auto leading-relaxed">
            Calendar invitation and Google Meet connection details have been dispatched to <strong>{form.email}</strong>.
          </p>

          <div className="p-4 bg-midas-canvas border border-midas-line rounded-2xl max-w-md mx-auto text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-midas-muted">Date:</span>
              <strong className="text-midas-ink">{selectedDate}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-midas-muted">Time:</span>
              <strong className="text-midas-ink">{selectedSlot} EST</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-midas-muted">Company:</span>
              <strong className="text-midas-ink">{form.company}</strong>
            </div>
          </div>

          <div className="pt-2">
            <Link href="/" className="btn btn--ghost text-xs font-bold">
              Return to Homepage
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}