import Link from "next/link";

const levels = [
  {
    number: "01",
    title: "Cabin Reset",
    time: "2–3 hours",
    target: "Daily wear, kids, pets or lingering smells",
    items: [
      "Hot-water textile extraction & steam clean",
      "pH-balanced leather clean & feed",
      "Headliner, vents, console and pockets detailed",
      "Odor neutralization for smoke, food or damp",
    ],
  },
  {
    number: "02",
    title: "Paint Correction",
    time: "3–5 hours",
    target: "Wash swirls, dull clear-coat or water spots",
    items: [
      "Clear-coat thickness mapped before polishing",
      "Tar, iron fallout & mineral deposit removal",
      "Single or two-stage machine polish by test patch",
      "Hand-applied 6-month polymer protection",
    ],
  },
  {
    number: "03",
    title: "Full Inside & Out",
    time: "6–8 hours (full day)",
    target: "Full reset, pre-sale prep or post-winter clean",
    items: [
      "Combined cabin & paint scope",
      "Engine bay degreased and dressed",
      "Exterior glass polish & faded trim restored",
      "Dedicated indoor bay for the full day",
    ],
  },
];

const boundaries = [
  {
    label: "What detailing solves",
    text: "Wash-induced swirls, embedded road film, stained fabric, pet hair, stale odors, faded black trim and cloudy headlights.",
  },
  {
    label: "What needs bodywork first",
    text: "Rust bubbles, deep scratches through primer, dents, cracked bumpers or torn seat bolsters. We tell you before booking so you don't pay for polish that won't hide it.",
  },
];

const studioSteps = [
  {
    number: "01",
    title: "Clear-coat gauge check",
    text: "Every panel is measured — especially bonnet, roof and edges — so we know how much material can safely be polished without burning through.",
  },
  {
    number: "02",
    title: "Controlled prep wash",
    text: "pH-neutral snow foam, two-bucket hand wash and decontamination strips old wax and grit before any pad touches the surface.",
  },
  {
    number: "03",
    title: "Test panel approval",
    text: "We correct one section first, show you the difference under inspection lights, and agree the level before doing the rest of the car.",
  },
];

const faqs = [
  {
    question: "How long does the gloss last?",
    answer:
      "A hand-applied polymer sealant holds up around six months with pH-neutral washing. Touchless or brush tunnel washes strip it much faster. Longer-term ceramic coatings can be discussed at drop-off.",
  },
  {
    question: "Can smoke or pet odor be fully removed?",
    answer:
      "Usually yes, when it sits in carpets, seats or headliner. If odor has soaked into foam padding or ventilation ducts, we tell you upfront so you don't pay for a partial fix.",
  },
  {
    question: "Do I need to wash the car before dropping it off?",
    answer:
      "No. Pre-wash and decontamination are part of the job. Just empty personal items, child seats and loose mats if you can.",
  },
  {
    question: "Is machine polishing safe on older paint?",
    answer:
      "Yes, when clear-coat thickness is checked first. Previously resprayed or thin panels get a lighter pass or a glaze rather than aggressive cutting.",
  },
];

export default function PremiumDetailingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* HERO */}
      <section
        className="relative flex min-h-[580px] items-center bg-cover bg-center pt-28"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,5,5,0.96) 0%, rgba(5,5,5,0.80) 52%, rgba(5,5,5,0.22) 100%), url('/images/detailing-hero.jpg')",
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
                02 / Premium Detailing
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
              Correction,
              <br />
              <span className="text-[#C8A45D]">Not Cover-Up.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-200">
              Swirl marks, stains and dull clear-coat do not vanish with wax.
              We check paint thickness and cabin condition first, then recommend
              only the stage your car actually needs.
            </p>
          </div>
        </div>
      </section>

      {/* THREE LEVELS */}
      <section className="bg-[#0D0D0D] px-6 py-14 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Scope & Time
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Pick the Stage,
              <br />
              <span className="text-[#C8A45D]">Not a Marketing Name.</span>
            </h2>
          </div>

          <div className="grid gap-px bg-white/10 lg:grid-cols-3">
            {levels.map((level) => (
              <div key={level.number} className="bg-[#121212] p-7 sm:p-9">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-sm tracking-[0.2em] text-[#C8A45D]">
                    {level.number}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-gray-500">
                    {level.time}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-white">
                  {level.title}
                </h3>

                <p className="mt-2 text-xs uppercase tracking-widest text-[#C8A45D]">
                  {level.target}
                </p>

                <div className="my-6 h-px w-full bg-white/10" />

                <ul className="space-y-2.5 text-sm leading-7 text-gray-300">
                  {level.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REALISTIC BOUNDARIES */}
      <section className="bg-[#090909] px-6 py-14 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Honest Boundaries
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              What Detailing Can — and Can&apos;t — Fix.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {boundaries.map((item) => (
              <div
                key={item.label}
                className="border border-white/10 bg-[#111111] p-7 sm:p-9"
              >
                <h3 className="text-xl font-semibold text-white">
                  {item.label}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDIO PREP + IMAGE */}
      <section className="bg-[#0D0D0D] px-6 py-14 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Under Inspection Lights
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              We Measure Paint
              <br />
              <span className="text-[#C8A45D]">Before Touching It.</span>
            </h2>

            <div className="mt-8 space-y-6 border-t border-white/10 pt-6">
              {studioSteps.map((step) => (
                <div key={step.number} className="flex items-start gap-4">
                  <span className="mt-0.5 text-sm font-medium tracking-widest text-[#C8A45D]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-gray-400">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#C8A45D]/30" />

            <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
              <img
                src="/images/detailing-studio.jpg"
                alt="Pressure wash and snow foam prep in the detailing studio"
                loading="lazy"
                className="h-full w-full object-cover object-center brightness-95 saturate-75"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-0 bg-[#C8A45D]/10 mix-blend-overlay" />

              <p className="absolute bottom-5 left-6 text-xs uppercase tracking-[0.25em] text-white/80">
                Controlled prep wash — snow foam
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#090909] px-6 py-14 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Detailing Questions
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Before You Drop the Car Off.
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
            "linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.78) 48%, rgba(5,5,5,0.40) 100%), url('/images/detailing-cta.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Book the Bay
            </p>

            <h2 className="text-3xl font-semibold sm:text-4xl">
              Not Sure Which Level You Need?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-200">
              Send a few photos with the booking form or bring the car in for
              a quick condition check before scheduling.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-block shrink-0 bg-[#C8A45D] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#dfbd7a]"
          >
            BOOK DETAILING ↗
          </Link>
        </div>
      </section>
    </main>
  );
}