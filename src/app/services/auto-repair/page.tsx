import Link from "next/link";

const symptoms = [
  {
    title: "Warning light on the dash",
    detail:
      "Check engine, ABS, airbag or traction light — steady or flashing. We pull codes first, then verify the physical cause instead of replacing parts on a guess.",
  },
  {
    title: "Noise or vibration",
    detail:
      "Knocking on cold start, whining at speed, grinding under braking, or steering wheel shake. We reproduce the fault on a test drive and inspect on the lift.",
  },
  {
    title: "Fluid leak or smell",
    detail:
      "Oil spots on the driveway, sweet coolant smell, burning rubber or raw fuel. We pressure-test the system and trace the source before quoting.",
  },
  {
    title: "Car won't start or stalls",
    detail:
      "Battery, starter, alternator, fuel delivery or immobilizer. We test charging and cranking under load, not just voltage at rest.",
  },
];

const process = [
  {
    number: "01",
    title: "Drop-off & interview",
    description:
      "Five minutes with the advisor: when the issue started, under what conditions, and any recent repairs or warning messages.",
  },
  {
    number: "02",
    title: "Scan & physical check",
    description:
      "OBD-II scan plus a visual lift inspection. Fault codes are a starting point — we test the component to confirm.",
  },
  {
    number: "03",
    title: "Photo quote before work",
    description:
      "You get photos or a short video of the worn part, the repair options, and a fixed price. Nothing starts until you approve.",
  },
  {
    number: "04",
    title: "Repair & road test",
    description:
      "Agreed work is completed, fault codes cleared, and the car is road-tested before we call you to collect it.",
  },
];

const faqs = [
  {
    question: "How long does diagnostics take?",
    answer:
      "Usually 30 to 60 minutes for a standard scan and visual check. Intermittent electrical faults that need tracing can take longer — we tell you upfront if that's the case.",
  },
  {
    question: "What if you can't find the fault?",
    answer:
      "You don't pay for a guess. If we can't reproduce or confirm the issue within the diagnostic window, we explain what we tested and what data we'd need to continue.",
  },
  {
    question: "Can I bring my own parts?",
    answer:
      "For some wear items, yes — but we can only warranty our labor, not the part. Most customers prefer OE-grade parts supplied by us so the whole job stays covered.",
  },
  {
    question: "Will the warning light stay off after repair?",
    answer:
      "If the underlying fault is fixed, yes — we clear codes and run a drive cycle to confirm they don't return. If a monitor needs more miles to reset, we tell you.",
  },
];

export default function AutoRepairPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
     {/* HERO — Şəkil 1 (yağ/Mercedes) */}
<section
  className="relative flex min-h-[580px] items-center bg-cover bg-center pt-28"
  style={{
    backgroundImage:
      "linear-gradient(90deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.62) 50%, rgba(5,5,5,0.22) 100%), url('/images/auto-repair-hero.jpg')",
    backgroundPosition: "52% center",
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
          01 / Auto Repair
        </span>
      </div>

      <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
        Find the Fault.
        <br />
        <span className="text-[#C8A45D]">Fix It Once.</span>
      </h1>

      <p className="mt-7 max-w-xl text-base leading-8 text-gray-200">
       Diagnostics first, parts second. We confirm what failed before anything is replaced — and explain the options in plain language.
      </p>
    </div>
  </div>
</section>
      
      {/* SYMPTOMS */}
      <section className="bg-[#0D0D0D] px-6 pb-8 pt-14 lg:px-10 lg:pb-12 lg:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              When to Book
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              What Brings People In.
            </h2>
          </div>

          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {symptoms.map((item) => (
              <div key={item.title} className="bg-[#121212] p-7 sm:p-9">
                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS + Şəkil 2 (diaqnostika) */}
      <section className="bg-[#090909] px-6 pb-8 pt-8 lg:px-10 lg:pb-24 lg:pt-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              How a Repair Runs
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Four Steps,
              <br />
              <span className="text-[#C8A45D]">No Surprises.</span>
            </h2>

            <div className="mt-8 grid gap-8 border-t border-white/10 pt-6 sm:grid-cols-2">
              {process.map((step) => (
                <div key={step.number}>
                  <span className="text-sm font-medium tracking-widest text-[#C8A45D]">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#C8A45D]/30" />

            <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
              <img
                src="/images/auto-repair-diagnostic.jpg"
                alt="Technician inspecting an engine bay with a work light"
                loading="lazy"
                className="h-full w-full object-cover object-center brightness-95 saturate-75"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-0 bg-[#C8A45D]/10 mix-blend-overlay" />

              <p className="absolute bottom-5 left-6 text-xs uppercase tracking-[0.25em] text-white/80">
                Fault tracing — engine bay inspection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#0D0D0D] px-6 pb-16 pt-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Repair Questions
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Before You Book a Diagnostic.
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
  "linear-gradient(90deg, rgba(5,5,5,0.90) 0%, rgba(5,5,5,0.72) 45%, rgba(5,5,5,0.38) 100%), url('/images/auto-repair-cta.jpg')",
    backgroundPosition: "center",
    backgroundSize: "cover",
  }}
>
  <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
        Book a Slot
      </p>

      <h2 className="text-3xl font-semibold sm:text-4xl">
        Something Doesn&apos;t Feel Right?
      </h2>

      <p className="mt-3 max-w-xl text-sm leading-7 text-gray-50">
        Book a diagnostic slot and describe the symptoms in the form.
      </p>
    </div>

    <Link
      href="/contact"
      className="inline-block shrink-0 bg-[#C8A45D] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#dfbd7a]"
    >
      BOOK A DIAGNOSTIC ↗
    </Link>
  </div>
</section>
    </main>
  );
}