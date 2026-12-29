import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808] px-6 pb-14 pt-14 lg:px-10 lg:pb-10 lg:pt-16">
      <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:pb-14">

        {/* BRAND */}
        <div>
          <Link href="/" className="group inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center border border-[#C8A45D] transition duration-300 group-hover:bg-[#C8A45D]">
              <span className="text-2xl font-semibold text-[#C8A45D] transition group-hover:text-black">
                M
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-[0.19em] text-white">
                MOTION
              </span>
              <span className="mt-0.5 text-[9px] font-semibold tracking-[0.42em] text-[#C8A45D]">
                AUTOMOTIVE
              </span>
            </div>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Independent automotive care in Austin, Texas.
          </p>
        </div>

        {/* EXPLORE */}
        <div>
          <h3 className="mb-5 text-xs font-bold tracking-[0.25em] text-[#C8A45D]">
            EXPLORE
          </h3>

          <div className="space-y-3 text-sm text-gray-400">
            <p>
              <Link href="/" className="transition hover:text-[#C8A45D]">
                Home
              </Link>
            </p>
            <p>
              <Link href="/about" className="transition hover:text-[#C8A45D]">
                About Us
              </Link>
            </p>
            <p>
              <Link href="/services" className="transition hover:text-[#C8A45D]">
                Our Services
              </Link>
            </p>
            <p>
              <Link href="/contact" className="transition hover:text-[#C8A45D]">
                Contact
              </Link>
            </p>
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="mb-5 text-xs font-bold tracking-[0.25em] text-[#C8A45D]">
            OUR SERVICES
          </h3>

          <div className="space-y-3 text-sm text-gray-400">
            <p>
              <Link
                href="/services/auto-repair"
                className="transition hover:text-[#C8A45D]"
              >
                Auto Repair
              </Link>
            </p>
            <p>
              <Link
                href="/services/premium-detailing"
                className="transition hover:text-[#C8A45D]"
              >
                Premium Detailing
              </Link>
            </p>
            <p>
              <Link
                href="/services/maintenance"
                className="transition hover:text-[#C8A45D]"
              >
                Maintenance
              </Link>
            </p>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="mb-5 text-xs font-bold tracking-[0.25em] text-[#C8A45D]">
            VISIT US
          </h3>

          <div className="space-y-3 text-sm text-gray-400">
            <p>Austin, Texas</p>
            <p>
              <a
                href="tel:+18005550142"
                className="transition hover:text-[#C8A45D]"
              >
                (800) 555-0142
              </a>
            </p>
            <p>
              <a
                href="mailto:info@motionautomotive.com"
                className="transition hover:text-[#C8A45D]"
              >
                info@motionautomotive.com
              </a>
            </p>
           <p className="text-xs uppercase tracking-widest text-gray-500">
  Mon–Fri 08:00–18:00 · Sat 09:00–14:00
</p>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="mx-auto flex max-w-7xl flex-col gap-2 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Motion Automotive. All rights reserved.</p>
        <p className="text-[11px] uppercase tracking-widest text-gray-600">
          Demo template · Sample content
        </p>
      </div>
    </footer>
  );
}