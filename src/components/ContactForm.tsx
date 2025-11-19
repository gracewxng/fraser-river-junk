"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState("submitting");
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(formData.entries())),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setFormState("success");
      event.currentTarget.reset();
    } catch (error) {
      console.error(error);
      setFormState("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-color-border bg-surface p-6 shadow-lg"
    >
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-color-ink">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className="mt-1 w-full rounded-xl border border-color-border px-4 py-3 text-sm text-color-ink focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-seafoam/50"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-color-ink">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            className="mt-1 w-full rounded-xl border border-color-border px-4 py-3 text-sm text-color-ink focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-seafoam/50"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold text-color-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            required
            className="mt-1 w-full rounded-xl border border-color-border px-4 py-3 text-sm text-color-ink focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-seafoam/50"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="city" className="text-sm font-semibold text-color-ink">
            City
          </label>
          <select
            id="city"
            name="city"
            className="mt-1 w-full rounded-xl border border-color-border px-4 py-3 text-sm text-color-ink focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-seafoam/50"
          >
            <option>Vancouver</option>
            <option>Burnaby</option>
            <option>New Westminster</option>
            <option>Richmond</option>
            <option>Surrey</option>
            <option>Coquitlam</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-semibold text-color-ink">
            Service Needed
          </label>
          <select
            id="service"
            name="service"
            className="mt-1 w-full rounded-xl border border-color-border px-4 py-3 text-sm text-color-ink focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-seafoam/50"
          >
            <option>Junk Removal</option>
            <option>Moving Help</option>
            <option>Donation Drop-Off</option>
            <option>Recycling Support</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="details" className="text-sm font-semibold text-color-ink">
          Tell us about the pickup
        </label>
        <textarea
          id="details"
          name="details"
          rows={4}
          className="mt-1 w-full rounded-xl border border-color-border px-4 py-3 text-sm text-color-ink focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-seafoam/50"
          placeholder="Example: 2-bedroom apartment clear-out, includes sofa, mattresses, and boxes."
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-brand-navy px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-brand-forest disabled:cursor-not-allowed disabled:opacity-60"
        disabled={formState === "submitting"}
      >
        {formState === "submitting" && "Sending..."}
        {formState === "idle" && "Request a Quote"}
        {formState === "success" && "Request Sent!"}
        {formState === "error" && "Something went wrong"}
      </button>
      {formState === "success" && (
        <p className="text-center text-xs font-medium text-brand-forest">
          Thanks! A student coordinator will reply within the hour.
        </p>
      )}
      {formState === "error" && (
        <p className="text-center text-xs font-medium text-red-600">
          There was an issue sending your request. Please email us directly.
        </p>
      )}
    </form>
  );
}

