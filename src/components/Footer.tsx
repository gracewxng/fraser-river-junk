import Link from "next/link";

const serviceAreas = [
  "Vancouver",
  "Burnaby",
  "New Westminster",
  "Coquitlam",
  "Richmond",
  "Surrey",
  "North Shore",
];

export default function Footer() {
  return (
    <footer className="border-t border-color-border bg-brand-navy text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-brand-seafoam">
            Fraser River Junk Removal
          </p>
          <p className="mt-3 text-sm text-white/80">
            Student-owned crews helping Metro Vancouver keep junk out of the
            landfill with honest rates, quick booking, and friendly service.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide !text-sky-300">
            Service Area
          </h3>
          <ul className="mt-3 space-y-1 text-sm text-white/80">
            {serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide !text-sky-300">
            Contact
          </h3>
          <p className="mt-3 text-sm text-white/80">
            Phone:{" "}
            <Link href="tel:16043674372" className="text-white">
              604-367-4372
            </Link>
            <br />
            Email:{" "}
            <Link href="mailto:info@fraserriverjunkremoval.ca" className="text-white">
              info@fraserriverjunkremoval.ca
            </Link>
          </p>
          <p className="mt-3 text-sm text-white/80">
            Hours: 7 days a week · 7am – 9pm
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-brand-seafoam px-5 py-3 text-sm font-semibold uppercase tracking-wide text-brand-navy transition hover:bg-white"
          >
            Book a Student Crew
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Fraser River Junk Removal. Local students. Local impact.
      </div>
    </footer>
  );
}

