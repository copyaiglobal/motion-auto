import Link from "next/link";

const stages = [
  {
    number: "01",
    title: "Minor Interval",
    due: "Every 10,000–15,000 km / 12 months",
    summary: "Routine oil service plus a full safety walk-around.",
    items: [
      "Engine oil & filter matched to manufacturer approval spec",
      "Tire tread depth (mm) and pressure recorded",
      "Brake pad thickness measured — not guessed by eye",
      "Battery load test and charging output check",
      "Lights, wipers, coolant level & washer top-up",
    ],
  },
  {
    number: "02",
    title: "Major Interval",
    due: "Every 30,000–60,000 km / 24 months",
    summary: "Fluid and filter work tied to your service book.",
    items: [
      "Everything in the Minor Interval",
      "Brake fluid moisture test & replacement if due",
      "Cabin pollen filter & engine air filter",
      "Spark plugs (petrol) or fuel filter (diesel) per schedule",
      "Suspension joints, boots & exhaust condition check",
    ],
  },
  {
    number: "03",
    title: "Age & Wear Items",
    due: "Measured each visit — replaced only when out of spec",
    summary: "No calendar guesswork; numbers decide.",
    items: [
      "Brake discs checked against minimum thickness",
      "Coolant strength & corrosion protection tested",
      "Gearbox / differential fluid by make-specific interval",
      "Serpentine belt cracking and tensioner check",
      "Shock absorbers, top mounts & bushings inspected",
    ],
  },
];

const invoicePoints = [
  {
    label: "Oil spec written down",
    text: "Viscosity and manufacturer approval code printed on the invoice — not just a generic oil weight.",
  },
  {
    label: "Measurements, not adjectives",
    text: "Tire depth in millimetres, pad life in percent, battery load result — so you see why something needs attention.",
  },
  {
    label: "Parts with numbers",
    text: "Filters, fluids and wear parts listed with part numbers; old parts kept for inspection on request.",
  },
  {
    label: "Ranked next-due list",
    text: "Anything not replaced today is sorted into: do now, due within months, or monitor at next visit.",
  },
];

const faqs = [
  {
    question: "Does independent servicing keep my manufacturer warranty?",
    answer:
      "In most markets, yes — provided the service follows the maker's schedule, uses fluids with the correct approval spec, and the date/mileage is recorded. Keep the itemized invoice as proof.",
  },
  {
    question: "How do I know whether I need a minor or major service?",
    answer:
      "Bring the service book or tell us your mileage and last service date. We check the schedule for your exact model and confirm what is actually due before booking.",
  },
  {
    question: "Can I wait while the car is serviced?",
    answer:
      "For a minor oil service, usually yes — around two to three hours. Major services or jobs that need ordered parts are better left for the day.",
  },
  {
    question: "What if the inspection finds worn parts?",
    answer:
      "We measure them and rank the urgency: safety issue now, due in a few months, or fine until next visit. Nothing gets replaced without your approval.",
  },
];

export default function MaintenancePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* HERO */}
      <section
        className="relative flex min-h-[580px] items-center bg-cover bg-center pt-28"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.78) 52%, rgba(5,5,5,0.24) 100%), url('/images/maintenance-hero.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
          <Link
            href="/services"
            className="mb-8 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gray-300 transition hover:text-[#C8A45D]"
          >
            ← All Services
          </Link>

          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
                03 / Scheduled Maintenance
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
              By the Book.
              <br />
              <span className="text-[#C8A45D]">No Extras Added.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-200">
              Servicing follows the manufacturer interval for your make and
              model. Wear items are measured in millimetres and percentages —
              then ranked by urgency instead of pushed as a package.
            </p>
          </div>
        </div>
      </section>

      {/* INTERVAL STAGES */}
      <section className="bg-[#0D0D0D] px-6 py-14 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Service Stages
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              What Falls Due,
              <br />
              <span className="text-[#C8A45D]">At Which Interval.</span>
            </h2>
          </div>

          <div className="grid gap-px bg-white/10 lg:grid-cols-3">
            {stages.map((stage) => (
              <div key={stage.number} className="bg-[#121212] p-7 sm:p-9">
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm tracking-[0.2em] text-[#C8A45D]">
                    {stage.number}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-white">
                  {stage.title}
                </h3>

                <p className="mt-2 text-xs uppercase tracking-widest text-[#C8A45D]">
                  {stage.due}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {stage.summary}
                </p>

                <div className="my-6 h-px w-full bg-white/10" />

                <ul className="space-y-2.5 text-sm leading-7 text-gray-300">
                  {stage.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVOICE / MEASUREMENT + IMAGE */}
      <section className="bg-[#090909] px-6 py-14 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              On Every Invoice
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Documented Numbers,
              <br />
              <span className="text-[#C8A45D]">Not Verbal Promises.</span>
            </h2>

            <div className="mt-8 space-y-6 border-t border-white/10 pt-6">
              {invoicePoints.map((point) => (
                <div key={point.label}>
                  <h3 className="text-lg font-semibold text-white">
                    {point.label}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-400">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#C8A45D]/30" />

            <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
              <img
                src="/images/maintenance-bay.jpg"
                alt="Technician measuring brake and suspension wear during scheduled service"
                loading="lazy"
                className="h-full w-full object-cover object-center brightness-95 saturate-75"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-0 bg-[#C8A45D]/10 mix-blend-overlay" />

              <p className="absolute bottom-5 left-6 text-xs uppercase tracking-[0.25em] text-white/80">
                Wear measurement — service bay
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#0D0D0D] px-6 py-14 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Maintenance Questions
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Before Your Next Interval.
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqs.map((item) => (
              <details key={item.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-medium text-white transition hover:text-[#C8A45D]">
                  {item.question}
                  <span className="shrink-0 text-xl font-light text-[#C8A45D] transition duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-5 max-w-3xl text-sm leading-7 text-gray-400">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="relative border-t border-white/10 bg-cover bg-center px-6 py-20 lg:px-10 lg:py-24"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.78) 48%, rgba(5,5,5,0.42) 100%), url('/images/maintenance-cta.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Book a Service
            </p>

            <h2 className="text-3xl font-semibold sm:text-4xl">
              Due for Your Next Interval?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-200">
              Send your make, model and current mileage — we will confirm
              exactly which service your schedule calls for.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-block shrink-0 bg-[#C8A45D] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#dfbd7a]"
          >
            BOOK MAINTENANCE ↗
          </Link>
        </div>
      </section>
    </main>
  );
}