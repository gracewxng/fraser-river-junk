import Image from "next/image";
import Link from "next/link";

const serviceHighlights = [
  {
    title: "Junk Removal",
    description:
      "Apartments, garages, storage lockers, and construction debris. Pay for the labour and disposal you actually need.",
    badge: "Same-day available",
  },
  {
    title: "Moving Help",
    description:
      "Need an extra set of hands loading trucks or elevators? Our student crews muscle through the heavy stuff.",
    badge: "Labour-only option",
  },
  {
    title: "Recycling & Donations",
    description:
      "We sort each load for local charity partners and Metro Vancouver recycling depots before the landfill.",
    badge: "Landfill last resort",
  },
];

const sustainabilityStats = [
  { label: "Loads diverted from landfill in 2024", value: "72%" },
  { label: "Community partners across Metro Vancouver", value: "11" },
  { label: "Student hours volunteered since launch", value: "1,400+" },
];

const testimonials = [
  {
    quote:
      "They showed up on time, protected our lobby, and cleared two suites in under an hour. Love supporting local students.",
    name: "Marisol K.",
    detail: "Property Manager, Mount Pleasant",
  },
  {
    quote:
      "Pricing was straightforward and they donated our usable furniture the same day. Fantastic experience.",
    name: "Gavin D.",
    detail: "Homeowner, Surrey",
  },
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2 overflow-hidden py-16 text-white shadow-xl sm:py-20" style={{ backgroundImage: "url('/northshore.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/70 via-brand-sky/60 to-brand-forest/70"></div>
        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center z-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-seafoam">
              Student-owned since 2020
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Full-service junk removal, moving help, and recycling support
              across Metro Vancouver.
            </h1>
            <p className="mt-6 max-w-2xl text-base text-white/85 sm:text-lg">
              Every crew member is a local secondary and post secondary student.
              We show up with insured labour, transparent pricing, and a
              recycling-first mindset.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-brand-navy transition hover:bg-brand-seafoam"
              >
                Request a Pickup
              </Link>
              <Link
                href="tel:16043674372"
                className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/10"
              >
                Call 604-367-4372
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              <span>Fully insured</span>
              <span>Pay-by-weight options</span>
              <span>Recycling-first</span>
            </div>
          </div>
          <div className="relative rounded-3xl bg-white/10 p-6 backdrop-blur">
            <Image
              src="/logo.webp"
              alt="Fraser River Junk Removal logo"
              width={160}
              height={160}
              className="mx-auto drop-shadow-2xl"
              priority
            />
            <div className="mt-6 space-y-4 text-sm text-white/80">
              <div className="rounded-2xl border border-white/20 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.4em]">
                  How we help
                </p>
                <ul className="mt-2 list-disc space-y-2 pl-4">
                  <li>Certified weight-based pricing for large jobs</li>
                  <li>Curbside savings for DIY haulers</li>
                  <li>Student labour-only option for moves</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-10 h-32 w-32 rounded-full bg-brand-seafoam/40 blur-3xl" />
        </div>
      </section>

      <section>
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-forest">
            What we do
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-color-ink">
            Transparent services tailored to homes, strata, and contractors
          </h2>
          <p className="mt-3 text-base text-color-body">
            Friendly crews, honest rates, and flexible service tiers designed for Metro
            Vancouver families, property managers, and contractors.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {serviceHighlights.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-color-border bg-surface p-6 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-seafoam">
                {service.badge}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-color-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-color-body">
                {service.description}
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center text-sm font-semibold text-brand-navy"
              >
                Learn more →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-4xl border border-color-border bg-surface px-6 py-12 shadow-lg sm:px-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-sky">
              Student crews
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-color-ink">
              Secondary and post secondary students with professional training
            </h2>
            <p className="mt-4 text-base text-color-body">
              We wanted a job that keeps couches out of alleys and tuition paid
              on time. Each student completes safety training, Metro Vancouver
              disposal orientation, and customer service coaching before hopping
              in the truck.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-color-body">
              <li>• Clean uniforms, ID badges, and insurance certificates</li>
              <li>• Real-time text updates when we are on the way</li>
              <li>• Digital receipts with weight, recycling, and donation notes</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-surface-muted p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-forest">
              Sustainability impact
            </h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {sustainabilityStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-semibold text-brand-navy">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase text-color-body">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-sky">
            Reviews
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-color-ink">
            Trusted by neighbours, strata councils, and contractors
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-3xl border border-color-border bg-surface p-6 shadow-sm"
            >
              <p className="text-lg italic text-color-ink">
                “{testimonial.quote}”
              </p>
              <p className="mt-4 text-sm font-semibold text-brand-navy">
                {testimonial.name}
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-color-body">
                {testimonial.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-4xl bg-gradient-to-r from-brand-navy via-[#102f4d] to-brand-forest px-6 py-12 text-white shadow-xl sm:px-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-seafoam">
              Ready when you are
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white drop-shadow !text-white">
              Book a student crew to clear your space this week.
            </h2>
            <p className="mt-3 text-sm text-white drop-shadow !text-white">
              Send photos via the form or text us, and we’ll reply with a
              guaranteed pickup window plus recycle/donate recommendations.
            </p>
          </div>
          <div className="flex flex-col gap-4 text-sm font-semibold uppercase tracking-[0.3em]">
            <Link
              href="/contact"
              className="rounded-full bg-white px-5 py-3 text-center text-brand-navy"
            >
              Request a Quote
            </Link>
            <Link
              href="mailto:info@fraserriverjunkremoval.ca"
              className="rounded-full border border-white/40 px-5 py-3 text-center text-white"
            >
              Email info@fraserriverjunkremoval.ca
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
