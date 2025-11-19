import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <section className="!pt-4 !pb-0 sm:!pt-6 sm:!pb-1">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-sky">
          Contact
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-color-ink">
          Book a pickup or ask a question—We reply within the hour.
        </h1>
        <p className="mt-4 text-base text-color-body">
          Send photos, request pricing, or plan a recurring service. Students
          monitor the inbox and text line every day from 7am–9pm.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />
        <div className="rounded-3xl border border-color-border bg-surface p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-color-ink">
            Talk to a student coordinator
          </h2>
          <div className="mt-4 space-y-3 text-sm text-color-body">
            <p>
              Phone / Text:{" "}
              <a href="tel:16043674372" className="text-brand-navy font-semibold">
                604-367-4372
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:info@fraserriverjunkremoval.ca"
                className="text-brand-navy font-semibold"
              >
                info@fraserriverjunkremoval.ca
              </a>
            </p>
            <p>Hours: 7 days a week · 7am – 9pm</p>
            <p>
              Coverage: Vancouver, Burnaby, New West, Richmond, Surrey, Coquitlam, North Shore,
              and beyond.
            </p>
          </div>
          <div className="mt-6 rounded-2xl bg-surface-muted p-4 text-sm text-color-body">
            <p className="font-semibold text-brand-navy">Need a faster quote?</p>
            <p className="mt-2">
              Text us photos or video of the items and include your city. We’ll reply with a
              pickup window and prep tips.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

