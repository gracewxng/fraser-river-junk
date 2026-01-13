import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="border-b border-color-border bg-surface shadow-sm">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.webp"
              alt="Fraser River Junk Removal"
              width={64}
              height={64}
              priority
            />
            <div className="hidden sm:flex sm:flex-col">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-seafoam">
                Fraser River
              </span>
              <span className="text-xl font-semibold text-brand-navy">
                Junk Removal
              </span>
              <p className="text-xs font-medium text-color-body">
                Student crews across Metro Vancouver
              </p>
            </div>
          </Link>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-color-body md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col items-end text-right text-xs sm:text-sm">
          <span className="text-brand-navy font-semibold tracking-wide">
            Call/Text: 604-367-4372
          </span>
          <Link
            href="mailto:info@fraserriverjunkremoval.ca"
            className="text-brand-sky font-semibold tracking-wide"
          >
            info@fraserriverjunkremoval.ca
          </Link>
          <Link
            href="/contact"
            className="mt-2 rounded-full bg-brand-forest px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-lg transition hover:bg-brand-navy"
          >
            Request a Pickup
          </Link>
        </div>
      </div>
      <div className="md:hidden">
        <nav className="flex flex-wrap items-center justify-center gap-4 border-t border-color-border bg-surface-muted px-4 py-3 text-xs font-semibold uppercase tracking-wide text-color-body">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-transparent px-3 py-1 transition hover:border-brand-sky hover:text-brand-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

