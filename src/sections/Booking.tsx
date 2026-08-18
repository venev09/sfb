import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Button } from "../components/Button";
import { SERVICES } from "../data/services";
import { BARBERS } from "../data/barbers";
import { TIME_SLOTS } from "../data/timeSlots";
import { BUSINESS_HOURS } from "../config/site";
import type { BookingFormData, BookingFormErrors } from "../types";

const INITIAL_FORM: BookingFormData = {
  name: "",
  phone: "",
  serviceId: "",
  barberId: "any",
  date: "",
  time: "",
  notes: "",
};

const PHONE_PATTERN = /^[+]?[\d\s-]{7,15}$/;

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function validate(data: BookingFormData): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!PHONE_PATTERN.test(data.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!data.serviceId) {
    errors.serviceId = "Please choose a service.";
  }
  if (!data.date) {
    errors.date = "Please select a date.";
  } else {
    const selected = new Date(data.date);
    const today = new Date(todayISO());
    if (selected < today) {
      errors.date = "Date cannot be in the past.";
    } else {
      const dayName = selected.toLocaleDateString("en-US", { weekday: "long" });
      const businessDay = BUSINESS_HOURS.find((day) => day.day === dayName);
      if (businessDay?.closed) {
        errors.date = `We're closed on ${dayName}s, please pick another date.`;
      }
    }
  }
  if (!data.time) {
    errors.time = "Please pick a time slot.";
  }

  return errors;
}

export function Booking() {
  const [formData, setFormData] = useState<BookingFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function updateField<K extends keyof BookingFormData>(field: K, value: BookingFormData[K]) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    // TODO: replace with real API call, e.g.
    // await fetch("/api/bookings", { method: "POST", body: JSON.stringify(formData) })
    console.log("Booking submitted:", formData);

    setIsSubmitted(true);
  }

  function handleReset() {
    setFormData(INITIAL_FORM);
    setErrors({});
    setIsSubmitted(false);
  }

  const selectedService = SERVICES.find((service) => service.id === formData.serviceId);
  const selectedBarber = BARBERS.find((barber) => barber.id === formData.barberId);

  return (
    <section id="booking" className="bg-surface px-4 sm:px-6 py-24">
      <div className="mx-auto max-w-2xl flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Reserve your chair"
          title="Book an Appointment"
          subtitle="Fill out the form below and we'll see you in the chair. Fields marked * are required."
        />

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex w-full flex-col items-center gap-4 rounded-lg border border-gold/40 bg-surface-light p-8 text-center"
            role="status"
          >
            <CheckCircle2 size={48} className="text-gold" aria-hidden="true" />
            <h3 className="text-2xl text-fg normal-case">You're booked, {formData.name}!</h3>
            <p className="text-fg/70 max-w-md">
              {selectedService?.name} with {selectedBarber?.name} on{" "}
              {new Date(formData.date).toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}{" "}
              at {formData.time}. We'll call {formData.phone} to confirm shortly.
            </p>
            <Button type="button" variant="secondary" onClick={handleReset}>
              Book Another Appointment
            </Button>
          </motion.div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Full Name" htmlFor="name" error={errors.name} required>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClasses(Boolean(errors.name))}
                  placeholder="John Smith"
                />
              </Field>

              <Field label="Phone Number" htmlFor="phone" error={errors.phone} required>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={inputClasses(Boolean(errors.phone))}
                  placeholder="0897 822 217"
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Service" htmlFor="service" error={errors.serviceId} required>
                <select
                  id="service"
                  value={formData.serviceId}
                  onChange={(event) => updateField("serviceId", event.target.value)}
                  aria-invalid={Boolean(errors.serviceId)}
                  aria-describedby={errors.serviceId ? "service-error" : undefined}
                  className={inputClasses(Boolean(errors.serviceId))}
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} &mdash; {service.price}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Preferred Barber" htmlFor="barber">
                <select
                  id="barber"
                  value={formData.barberId}
                  onChange={(event) => updateField("barberId", event.target.value)}
                  className={inputClasses(false)}
                >
                  {BARBERS.map((barber) => (
                    <option key={barber.id} value={barber.id}>
                      {barber.name}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Date" htmlFor="date" error={errors.date} required>
              <input
                id="date"
                type="date"
                min={todayISO()}
                value={formData.date}
                onChange={(event) => updateField("date", event.target.value)}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? "date-error" : undefined}
                className={inputClasses(Boolean(errors.date))}
              />
            </Field>

            <fieldset>
              <legend className="mb-2 block text-sm font-medium text-fg/80">
                Time Slot <span className="text-gold">*</span>
              </legend>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const isActive = formData.time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => updateField("time", slot)}
                      className={`rounded-sm border px-2 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "border-gold bg-gold text-bg"
                          : "border-border bg-bg text-fg/70 hover:border-gold/50"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              {errors.time && (
                <p id="time-error" role="alert" className="mt-2 text-sm text-red-400">
                  {errors.time}
                </p>
              )}
            </fieldset>

            <Field label="Notes (optional)" htmlFor="notes">
              <textarea
                id="notes"
                rows={3}
                value={formData.notes}
                onChange={(event) => updateField("notes", event.target.value)}
                className={inputClasses(false)}
                placeholder="Anything we should know before your visit?"
              />
            </Field>

            <Button type="submit" variant="primary" className="w-full">
              Confirm Booking
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}

function inputClasses(hasError: boolean) {
  return `w-full rounded-sm border bg-bg px-4 py-3 text-fg placeholder:text-fg/40 focus:outline-none focus:ring-2 focus:ring-gold/60 ${
    hasError ? "border-red-500" : "border-border"
  }`;
}

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

function Field({ label, htmlFor, error, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-fg/80">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
