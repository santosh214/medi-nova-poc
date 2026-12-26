"use client";

import { CheckCircle2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { hospitalInfo, services } from "@/data/hospitalData";
import type { ServiceName } from "@/data/hospitalData";

interface AppointmentModalProps {
  open: boolean;
  initialService?: ServiceName;
  onClose: () => void;
}

export default function AppointmentModal({ open, initialService, onClose }: AppointmentModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    setSubmitted(false);
    setPatientName("");
  }, [open, initialService]);

  if (!open) return null;

  function submitAppointment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  }

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/60 px-4 py-8 backdrop-blur-sm"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="appointment-title" className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">The Medinova Retreat</p>
            <h2 id="appointment-title" className="mt-2 text-2xl font-bold text-ink">{submitted ? "Request details complete" : "Book an appointment"}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {submitted ? "This demo has not sent your request. Please call the retreat to confirm your appointment." : "Share your details and contact the retreat to arrange your visit."}
            </p>
          </div>
          <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close appointment form" className="focus-ring rounded-full p-2 text-muted transition hover:bg-teal-50 hover:text-ink">
            <X size={21} aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-2xl bg-teal-50 p-6 text-center">
            <CheckCircle2 className="mx-auto text-teal-600" size={42} aria-hidden="true" />
            <p className="mt-3 font-semibold text-ink">Thank you, {patientName}.</p>
            <p className="mt-2 text-sm leading-6 text-muted">To confirm your appointment, call <a href={`tel:${hospitalInfo.phoneLink}`} className="font-semibold text-teal-700 underline underline-offset-2">{hospitalInfo.phone}</a>.</p>
            <button type="button" onClick={onClose} className="focus-ring mt-5 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700">Done</button>
          </div>
        ) : (
          <form onSubmit={submitAppointment} className="mt-7 space-y-4">
            <div>
              <label htmlFor="patient-name" className="mb-1.5 block text-sm font-semibold text-ink">Patient name</label>
              <input id="patient-name" name="name" autoComplete="name" required minLength={2} value={patientName} onChange={(event) => setPatientName(event.target.value)} placeholder="Your full name" className="focus-ring w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm text-ink outline-none placeholder:text-muted/70" />
            </div>
            <div>
              <label htmlFor="patient-phone" className="mb-1.5 block text-sm font-semibold text-ink">Phone number</label>
              <input id="patient-phone" name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[0-9]{10}" title="Enter a 10-digit phone number" required placeholder="10-digit mobile number" className="focus-ring w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm text-ink outline-none placeholder:text-muted/70" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="appointment-service" className="mb-1.5 block text-sm font-semibold text-ink">Service of interest</label>
                <select id="appointment-service" name="service" required defaultValue={initialService ?? ""} className="focus-ring w-full rounded-xl border border-teal-900/15 bg-white px-4 py-3 text-sm text-ink outline-none">
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => <option key={service.name} value={service.name}>{service.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="preferred-date" className="mb-1.5 block text-sm font-semibold text-ink">Preferred date</label>
                <input id="preferred-date" name="date" type="date" min={minDate} required className="focus-ring w-full rounded-xl border border-teal-900/15 bg-white px-4 py-3 text-sm text-ink outline-none" />
              </div>
            </div>
            <button type="submit" className="focus-ring mt-2 w-full rounded-xl bg-teal-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-teal-700">Continue with appointment request</button>
            <p className="text-center text-xs text-muted">For urgent assistance, call <a href={`tel:${hospitalInfo.phoneLink}`} className="font-semibold text-teal-700 underline underline-offset-2">{hospitalInfo.phone}</a>.</p>
          </form>
        )}
      </div>
    </div>
  );
}
