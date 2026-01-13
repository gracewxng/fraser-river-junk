const services = [
  {
    title: "Curbside Pull-Up",
    description:
      "Place items beside a driveway or loading zone and we’ll weigh, load, and recycle. Best rate for light jobs.",
    starting: "$99 + weight",
    includes: [
      "200 lb minimum",
      "Same-day pickups",
      "Donation sorting on request",
    ],
  },
  {
    title: "Full-Service Removal",
    description:
      "Two to three students enter the home, apartment, or jobsite and remove everything safely.",
    starting: "$149 + weight",
    includes: [
      "Protective floor runners",
      "Elevator / strata coordination",
      "Digital weight ticket",
    ],
  },
  {
    title: "Labour-Only Moving Help",
    description:
      "Need muscle to load a pod or shuffle furniture? Hire trained students by the hour.",
    starting: "$80 / hr",
    includes: [
      "Two-hour minimum",
      "Dollies, straps, and blankets",
      "Add a box truck if needed",
    ],
  },
  {
    title: "Moving Services with Box Truck",
    description:
      "Full-service moving with a box truck and two trained movers. Perfect for residential moves, office relocations, or large furniture deliveries.",
    starting: "$120 / hr",
    includes: [
      "Two-hour minimum",
      "Two professional movers included",
      "Box truck with loading equipment",
      "Full-service packing assistance available",
    ],
  },
  {
    title: "Donation & Recycling Runs",
    description:
      "Perfect for estates, offices, or film sets with items still in great shape. We coordinate with local charities.",
    starting: "Custom quote",
    includes: [
      "Charity drop-offs in one trip",
      "Detailed donation receipts",
      "E-waste + mattress partners",
    ],
  },
];

const faq = [
  {
    question: "How does pricing work?",
    answer:
      "We charge a pickup fee that covers the first 200 lbs. Afterwards, we bill by certified truck scale weight plus recycling surcharges required by Metro Vancouver. Photos help us firm up the price range before we arrive.",
  },
  {
    question: "What items do you not take?",
    answer:
      "Hazardous materials (paint, chemicals), loose dirt, asbestos, and explosives can’t ride in our trucks. We’re happy to connect you with specialized partners for those items.",
  },
  {
    question: "Do you offer commercial or recurring service?",
    answer:
      "Yes—property managers, contractors, film productions, and student housing teams use our scheduled service. We can reserve weekly or monthly time slots and invoice centrally.",
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-10">
      <section className="!pt-4 !pb-0 sm:!pt-6 sm:!pb-1">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-sky">
          Services
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-color-ink">
          Rates that make sense for every type of pickup.
        </h1>
        <p className="mt-4 text-base text-color-body">
          Inspired by the clarity you see on larger operators, we streamlined
          our menu to five core services. Pick the style that fits your project,
          and we'll customize from there.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-4xl border border-color-border bg-surface p-6 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-seafoam">
              {service.starting}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-color-ink">
              {service.title}
            </h2>
            <p className="mt-3 text-sm text-color-body">{service.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-color-body">
              {service.includes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="rounded-4xl border border-dashed border-brand-sky/60 bg-surface-muted p-6">
        <h2 className="text-2xl font-semibold text-color-ink">
          How a typical pickup works
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-color-body">
          <li>
            Send photos through our contact form or text line. We reply with an
            estimate, available windows, and prep tips.
          </li>
          <li>
            The crew calls 20 minutes before arrival. We bring floor runners,
            dollies, and bins to separate recycling or donations.
          </li>
          <li>
            We do a walkthrough together, confirm the final price range, and get
            to work. Payment happens on-site once you’re satisfied.
          </li>
        </ol>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-4xl border border-color-border bg-surface p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-color-ink">FAQ</h2>
          <div className="mt-4 space-y-4">
            {faq.map((item) => (
              <details
                key={item.question}
                className="rounded-2xl border border-color-border p-4"
              >
                <summary className="cursor-pointer text-sm font-semibold text-brand-navy">
                  {item.question}
                </summary>
                <p className="mt-2 text-sm text-color-body">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="rounded-4xl bg-brand-navy p-6 text-white">
          <h2 className="text-2xl font-semibold !text-white">
            Need something not listed?
          </h2>
          <p className="mt-3 text-sm text-white/80">
            TV/film strike cleanup, hoarding support, itemized estate projects,
            or on-site staff support—we’ve likely done it. Get in touch and
            we’ll craft a plan.
          </p>
          <div className="mt-6 space-y-3 text-sm font-semibold uppercase tracking-[0.3em]">
            <a href="tel:16045550187" className="block">
              604-555-0187
            </a>
            <a href="mailto:hello@fraserriverjunkremoval.ca" className="block">
              hello@fraserriverjunkremoval.ca
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

