const team = [
  {
    number: "01",
    name: "Daniel Reyes",
    role: "Founder & Master Technician",
    specialty: "BMW · Mercedes-Benz · Audi · Porsche",
    years: "20+ yrs",
  },
  {
    number: "02",
    name: "Priya Nair",
    role: "Lead Diagnostics Technician",
    specialty: "Electrical faults · hybrid & EV systems",
    years: "12 yrs",
  },
  {
    number: "03",
    name: "Tomas Kowalski",
    role: "Body & Paint Specialist",
    specialty: "Paint correction · detailing · panel repair",
    years: "15 yrs",
  },
  {
    number: "04",
    name: "James Okafor",
    role: "Service Advisor",
    specialty: "Quotes · scheduling · customer communication",
    years: "8 yrs",
  },
];

const principles = [
  {
    number: "01",
    title: "Salaried technicians — no commission",
    description:
      "Nobody on the floor earns extra for finding extra work. Recommendations follow wear and safety measurements.",
  },
  {
    number: "02",
    title: "Repair first, replace second",
    description:
      "If a component can be safely rebuilt to factory specs, we choose that over a costly replacement.",
  },
  {
    number: "03",
    title: "Open workshop — see the work",
    description:
      "You are welcome to stand by the lift during booked work and ask questions as the job progresses.",
  },
  {
    number: "04",
    title: "Continuous platform training",
    description:
      "Specialists complete annual manufacturer-level courses on new drivetrains and diagnostic protocols.",
  },
];

const workshopSpecs = [
  "6 lifts (2 heavy-duty for SUVs & vans)",
  "Climate-controlled paint booth & isolated detailing studio",
  "Multi-brand diagnostic software for European, Japanese & US makes",
  "Direct parts network with next-day delivery",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* HERO */}
      <section
        className="relative flex min-h-[700px] items-center bg-cover bg-center pt-28"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.55) 55%, rgba(5,5,5,0.12) 100%), url('/images/about-hero.png')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
                ABOUT MOTION AUTOMOTIVE
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
              Driven by <br />
              Craftsmanship, <br />
              <span className="text-[#C8A45D]">Not Quotas.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
              Founded as an independent alternative to dealership service desks — where technicians solve problems instead of chasing monthly numbers.
            </p>
          </div>

          <div className="mt-20 flex items-center gap-5 text-xs tracking-[0.25em] text-gray-400">
            <span className="h-px max-w-16 flex-1 bg-[#C8A45D]/70" />
            INDEPENDENT WORKSHOP · SINCE 2014
            <span className="h-px max-w-16 flex-1 bg-[#C8A45D]/70" />
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-[#0D0D0D] px-6 pt-16 pb-6 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
                How It Started
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Built From <br />
              <span className="text-[#C8A45D]">The Ground Up.</span>
            </h2>

            <p className="mt-8 text-base leading-8 text-gray-400">
              Motion Automotive opened in 2014 on the east side of Austin, founded by Daniel Reyes after twelve years in dealership service departments. He saw a clear gap: drivers rarely got to speak directly with the person fixing their car.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-400">
              What began as a two-bay neighborhood garage grew through word of mouth into a ten-person crew across six bays. Today we handle everything from complex diagnostics to cosmetic restoration — and Daniel still walks the floor every morning.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#C8A45D]/30" />
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
              <img
                src="https://images.pexels.com/photos/33253286/pexels-photo-33253286.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Motion Automotive workshop"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-[#090909] px-6 pt-16 pb-16 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
                The Team
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Experienced Hands <br />
              <span className="text-[#C8A45D]">On Every Vehicle.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400">
              Each department is led by a senior specialist dedicated to their specific craft.
            </p>
          </div>

          {/* TEAM PHOTO */}
          <div className="relative mb-12">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#C8A45D]/30" />
            <div className="relative aspect-[16/9] overflow-hidden lg:aspect-[21/9]">
              <img
                src="/images/team.jpg"
                alt="Motion Automotive team in the workshop"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-6 text-xs uppercase tracking-[0.25em] text-white/85">
                Diagnostics · Body &amp; paint · Service desk
              </p>
            </div>
          </div>

          <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="group bg-[#101010] p-8 transition-colors duration-300 hover:bg-[#171717] sm:p-10"
              >
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-sm tracking-[0.2em] text-[#C8A45D]">
                    {member.number}
                  </span>
                  <span className="h-px w-10 bg-[#C8A45D]/50 transition-all duration-300 group-hover:w-16" />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {member.name}
                </h3>

                <p className="mt-3 text-sm font-medium tracking-wide text-[#C8A45D]">
                  {member.role}
                </p>

                <div className="my-6 h-px w-full bg-white/10" />

                <p className="text-sm leading-7 text-gray-300">
                  {member.specialty}
                </p>

                <p className="mt-4 text-xs uppercase tracking-widest text-gray-500">
                  {member.years} experience
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-[#0D0D0D] px-6 pt-12 pb-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
                How We Work
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Four Rules <br />
              <span className="text-[#C8A45D]">We Don&apos;t Break.</span>
            </h2>
          </div>

          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.number} className="bg-[#121212] p-8 sm:p-10">
                <span className="text-sm tracking-[0.2em] text-[#C8A45D]">
                  {p.number}
                </span>

                <h3 className="mt-4 text-xl font-semibold text-white sm:text-2xl">
                  {p.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKSHOP */}
      <section className="bg-[#090909] px-6 pt-6 pb-14 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-2 lg:gap-24">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="/images/workshop.jpg"
                alt="Technicians inspecting a vehicle on the lift at Motion Automotive"
                className="h-full w-full object-cover object-center brightness-90 saturate-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-[#C8A45D]/10 mix-blend-overlay" />
              <p className="absolute bottom-5 left-6 text-xs uppercase tracking-[0.25em] text-white/80">
                Inspection on the lift — diagnostics in progress
              </p>
            </div>
            <div className="absolute -bottom-4 -left-4 h-24 w-24 border-b border-l border-[#C8A45D]/60" />
          </div>

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
                The Facility
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Equipped for <br />
              <span className="text-[#C8A45D]">Modern Engineering.</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-400">
              Our facility separates heavy mechanical repairs from cosmetic restoration on the north wing to keep dust and contaminants away from freshly corrected paintwork.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-gray-300">
              {workshopSpecs.map((spec) => (
                <li key={spec}>— {spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-[#111111] px-6 py-20 lg:px-10 lg:py-28">
        <div
          className="absolute inset-0 -z-20 bg-cover"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1800')",
            backgroundPosition: "center 70%",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#090909]/65 via-[#090909]/40 to-[#090909]/25" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
                Visit Us
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Come See the <br />
              <span className="text-[#C8A45D]">Workshop.</span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-gray-300">
              Drop by for a look around and meet the team. Call ahead if you want a lift booked for service work.
            </p>

            <a
              href="/contact"
              className="mt-10 inline-flex items-center gap-4 border border-[#C8A45D] bg-[#C8A45D] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-black transition-all duration-300 hover:bg-transparent hover:text-[#C8A45D]"
            >
              BOOK A VISIT <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}