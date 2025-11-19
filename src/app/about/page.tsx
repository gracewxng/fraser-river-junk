const crewMembers = [
  { name: "Lena | SFU Sustainability Co-op", focus: "Route planning & recycling audits" },
  { name: "Tyler | BCIT Civil Engineering", focus: "Heavy lifts & safety checks" },
  { name: "Maya | Langara Business", focus: "Customer care & scheduling" },
  { name: "Noah | BCIT Electrical", focus: "Donation logistics & truck maintenance" },
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="!pt-4 !pb-0 sm:!pt-6 sm:!pb-1">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-sky">
          About us
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-color-ink">
          Fraser River Junk Removal is powered by local students.
        </h1>
        <p className="mt-4 text-base text-color-body">
          We launched Fraser River Junk Removal during finals week when we
          realized classmates needed flexible, well-paying work that also
          cleaned up the city we love. Today, we coordinate crews from BCIT,
          SFU, Langara, VCC, and CapU to serve homeowners, renters, property
          managers, and contractors across Metro Vancouver.
        </p>
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-4xl border border-color-border bg-surface p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-color-ink">
            How we stand out
          </h2>
          <ul className="mt-6 space-y-4 text-sm text-color-body">
            <li>
              <span className="font-semibold text-brand-navy">Student-first:</span>{" "}
              Income goes toward tuition, and every job includes mentorship,
              leadership training, and safety refreshers.
            </li>
            <li>
              <span className="font-semibold text-brand-navy">Community-rooted:</span>{" "}
              We sponsor shoreline cleanups, alley revitalizations, and campus
              move-out donation drives.
            </li>
            <li>
              <span className="font-semibold text-brand-navy">
                Responsible disposal:
              </span>{" "}
              We follow Metro Vancouver disposal bylaws and log donation and
              recycling notes for your records.
            </li>
            <li>
              <span className="font-semibold text-brand-navy">Accessible booking:</span>{" "}
              Text, call, or fill out the quote form. We confirm within the hour
              and send live ETAs when we’re rolling up.
            </li>
          </ul>
        </div>
        <div className="rounded-4xl border border-dashed border-brand-forest/40 bg-surface-muted p-8">
          <h2 className="text-2xl font-semibold text-color-ink">
            Meet a few of our student leads
          </h2>
          <div className="mt-6 grid gap-4">
            {crewMembers.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl bg-white px-5 py-4 shadow-sm"
              >
                <p className="text-sm font-semibold text-brand-navy">
                  {member.name}
                </p>
                <p className="text-xs uppercase tracking-[0.3em] text-color-body">
                  {member.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-4xl border border-color-border bg-surface px-6 py-10 shadow-sm">
        <h2 className="text-2xl font-semibold text-color-ink">
          Community promise
        </h2>
        <p className="mt-3 text-base text-color-body">
          We’re growing slowly and intentionally: one truck, one crew, one
          neighbourhood at a time. Whether we’re clearing a laneway suite,
          hauling renovation debris, or donating an estate’s worth of furniture,
          our goal is to leave each space lighter than we found it and to keep
          tuition accessible for the students who power the work.
        </p>
      </section>
    </div>
  );
}

