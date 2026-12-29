const serviceDetails = [
  {
    number: "01",
    tag: "REPAIR",
    eyebrow: "Auto Repair",
    title: "Getting to the",
    titleAccent: "Source of the Problem.",
    description:
      "Mechanical and electrical troubleshooting for drivability, braking and starting faults — isolated accurately before any parts are ordered.",
    includes: [
      "Computer diagnostic scan",
      "Engine, transmission & drivetrain repairs",
      "Brakes, suspension & steering",
      "Electrical faults, battery & charging",
      "Cooling system & A/C repair",
    ],
    meta: "Diagnosis from 30 min · Most repairs 1–3 days",
    image:
      "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Automotive repair and workshop service",
    caption: "01 / REPAIR",
    ctaHref: "/services/auto-repair",
    ctaLabel: "SEE REPAIR DETAILS",
    reverse: false,
  },
  {
    number: "02",
    tag: "DETAILING",
    eyebrow: "Premium Detailing",
    title: "A Closer Look at",
    titleAccent: "Every Detail.",
    description:
      "A standard wash only removes surface dust. Here we extract embedded contaminants, correct paint defects and refresh the cabin.",
    includes: [
      "Interior extraction: seats, carpets, headliner",
      "Leather cleaning & conditioning",
      "Clay bar & iron decontamination",
      "Polish & swirl-mark removal",
      "Wax or 6-month sealant finish",
    ],
    meta: "Full detail 4–6 hours · By appointment",
    image:
      "https://images.unsplash.com/photo-1746079074522-2b14240d932c?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Premium vehicle detailing",
    caption: "02 / DETAILING",
    ctaHref: "/services/premium-detailing",
    ctaLabel: "SEE DETAILING DETAILS",
    reverse: true,
  },
  {
    number: "03",
    tag: "MAINTENANCE",
    eyebrow: "Scheduled Maintenance",
    title: "Consistency",
    titleAccent: "Keeps You Moving.",
    description:
      "Mileage-based servicing tailored to your interval — replacing worn fluids and checking safety systems on schedule.",
    includes: [
      "Full-synthetic oil & filter change",
      "Brake pads, rotors & fluid flush",
      "Coolant, transmission & differential fluids",
      "Belts, hoses & charging check",
      "Tire rotation & alignment check",
    ],
    meta: "Routine service 2–4 hours · Same-day turnaround",
    image:
      "https://images.unsplash.com/photo-1723099971299-3789db53604c?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Vehicle maintenance inspection",
    caption: "03 / MAINTENANCE",
    ctaHref: "/services/maintenance",
    ctaLabel: "SEE MAINTENANCE DETAILS",
    reverse: false,
  },
];

const symptoms = [
  {
    symptom: "Dashboard warning light, unusual noise, vibration or starting issues",
    label: "Auto Repair",
    href: "/services/auto-repair",
  },
  {
    symptom: "Stained upholstery, dull or swirled clearcoat, lingering cabin odors",
    label: "Premium Detailing",
    href: "/services/premium-detailing",
  },
  {
    symptom: "Mileage interval reached, fluid top-up or pre-trip safety check",
    label: "Scheduled Maintenance",
    href: "/services/maintenance",
  },
  {
    symptom: "Several concerns at once — or unsure which service fits",
    label: "Combined Visit",
    href: "/contact",
  },
];

const faqs = [
  {
    question: "Can I combine multiple services in one visit?",
    answer:
      "Yes. Mention both when booking — for example, maintenance plus detailing — so we can reserve enough time and finish everything in one drop-off.",
  },
  {
    question: "What should I bring to my appointment?",
    answer:
      "Your vehicle registration and any recent service records. For mechanical issues, note whether the symptom is constant or intermittent.",
  },
  {
    question: "How do I choose between repair and maintenance?",
    answer:
      "If you notice a change in how the car drives, sounds or handles, book a diagnostic repair. If everything feels normal and you simply hit a mileage milestone, choose scheduled maintenance.",
  },
  {
    question: "Do you offer pre-purchase inspections?",
    answer:
      "Yes. Our evaluation includes a full computer scan, lift inspection, paint-depth check and road test before you buy a used vehicle.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* HERO */}
      <section
        className="relative flex min-h-[620px] items-center bg-cover bg-center pt-32"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,5,5,0.94) 0%, rgba(5,5,5,0.78) 55%, rgba(5,5,5,0.35) 100%), url('https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=2000&q=85')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
                Our Services
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
              Repair. Detail. <br />
              <span className="text-[#C8A45D]">Maintain.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
              What each service covers, how long it takes, and how to pick the right option for your vehicle.
            </p>

            <a
              href="#service-list"
              className="mt-10 inline-block bg-[#C8A45D] px-8 py-4 text-sm font-bold tracking-wider text-black transition hover:bg-[#dfbd7a]"
            >
              EXPLORE SERVICES ↗
            </a>
          </div>

          <div className="mt-24 flex items-center gap-5 text-xs tracking-[0.25em] text-gray-400">
            <span className="h-px max-w-16 flex-1 bg-[#C8A45D]/70" />
            MECHANICAL · COSMETIC · PREVENTATIVE
            <span className="h-px max-w-16 flex-1 bg-[#C8A45D]/70" />
          </div>
        </div>
      </section>

      {/* SERVICE DETAILS */}
      <section
        id="service-list"
        className="bg-[#090909] px-6 pt-8 pb-0 lg:px-10 lg:pt-12 lg:pb-0"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
              Service Breakdown
            </p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              What&apos;s Included. <br />
              <span className="text-[#C8A45D]">How Long It Takes.</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-gray-400">
              Review the exact checklist and estimated bay time for each department.
            </p>
          </div>

          {serviceDetails.map((service) => (
            <article
              key={service.number}
              className="grid items-center gap-10 border-t border-white/10 py-16 md:grid-cols-2 md:gap-16"
            >
              <div
                className={`relative overflow-hidden ${
                  service.reverse ? "order-1 md:order-2" : ""
                }`}
              >
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-[340px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[420px]"
                />
                <span
                  className={`absolute bottom-5 text-sm tracking-widest text-[#C8A45D] ${
                    service.reverse ? "right-5" : "left-5"
                  }`}
                >
                  {service.caption}
                </span>
              </div>

              <div className={service.reverse ? "order-2 md:order-1" : ""}>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
                  {service.eyebrow}
                </p>
                <h3 className="text-3xl font-semibold leading-tight sm:text-4xl">
                  {service.title} <br />
                  <span className="text-gray-500">{service.titleAccent}</span>
                </h3>
                <p className="mt-6 text-sm leading-8 text-gray-400">
                  {service.description}
                </p>

                <ul className="mt-7 space-y-3 text-sm text-gray-300">
                  {service.includes.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>

                <p className="mt-6 text-xs uppercase tracking-widest text-gray-400">
                  {service.meta}
                </p>

                <a
                  href={service.ctaHref}
                  className="mt-8 inline-block border-b border-[#C8A45D] pb-2 text-xs font-bold tracking-widest text-[#C8A45D] transition hover:text-white"
                >
                  {service.ctaLabel} ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SYMPTOM → SERVICE */}
      <section className="border-t border-white/10 bg-[#111111] px-6 py-14 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
              Quick Guide
            </p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Match the Symptom <br />
              <span className="text-[#C8A45D]">to the Service.</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-gray-400">
              Select the scenario that best describes your car to jump straight to the right solution.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {symptoms.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group flex items-start justify-between gap-6 border border-white/10 bg-[#090909] p-7 transition duration-300 hover:border-[#C8A45D]/60"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#C8A45D]">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-gray-300">
                    {item.symptom}
                  </p>
                </div>
                <span className="shrink-0 text-lg text-[#C8A45D] transition duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES FAQ */}
      <section className="bg-[#090909] px-6 pt-14 pb-16 lg:px-10 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
              Service Questions
            </p>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Questions About <br />
              <span className="text-[#C8A45D]">Specific Services.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
              Helpful details on combining visits, preparing for drop-off, and pre-purchase checks.
            </p>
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

      {/* SERVICES CTA */}
      <section
        className="relative overflow-hidden bg-cover bg-center px-6 py-24 lg:px-10 lg:py-32"
        style={{
  backgroundImage:
    "linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.78) 48%, rgba(5,5,5,0.42) 100%), url('/images/maintenance-cta.jpg')",
  backgroundPosition: "center 35%",
  backgroundSize: "cover",
}}
      >
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
            Schedule Your Visit
          </p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Know What You Need? <br />
            <span className="text-[#C8A45D]">Let&apos;s Book It.</span>
          </h2>
<p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-300 sm:text-base">
  Send your vehicle details and preferred service — during opening hours we usually confirm within two hours.
</p>
          <a
            href="/contact"
            className="mt-10 inline-block bg-[#C8A45D] px-9 py-4 text-sm font-bold tracking-widest text-black transition hover:bg-[#dfbd7a]"
          >
            BOOK A SERVICE ↗
          </a>
        </div>
      </section>
    </main>
  );
}