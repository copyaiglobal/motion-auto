const services = [
  {
    number: "01",
    title: "Auto Repair",
    description:
      "Warning lights, odd noises or starting trouble — we trace the exact fault and restore factory performance.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=85",
    href: "/services/auto-repair",
  },
  {
    number: "02",
    title: "Premium Detailing",
    description:
      "Deep cabin restoration and paint correction that removes swirl marks and brings back depth and gloss.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=85",
    href: "/services/premium-detailing",
  },
  {
    number: "03",
    title: "Scheduled Maintenance",
    description:
      "Interval-based oil, fluid and safety checkups that keep minor wear from turning into a breakdown.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1000&q=85",
    href: "/services/maintenance",
  },
];

const advantages = [
  {
    title: "Same-Day Updates",
    text: "Progress notes and findings sent by SMS or email while your car is in the shop.",
  },
  {
    title: "Local Shuttle & Pickup",
    text: "Complimentary drop-off and collection across central Austin during working hours.",
  },
  {
    title: "Clean Waiting Lounge",
    text: "Quiet workspace, coffee and Wi-Fi if you choose to wait on site for shorter jobs.",
  },
  {
    title: "Itemized Invoicing",
    text: "Clear parts and labor breakdown — nothing is added without your go-ahead.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[700px] items-center bg-cover bg-center pt-28 md:min-h-[760px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,5,5,0.96) 0%, rgba(5,5,5,0.82) 55%, rgba(5,5,5,0.35) 100%), url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=90')",
          backgroundPosition: "65% center",
          backgroundSize: "cover",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
                MOTION AUTOMOTIVE
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
              Precision Care <br />
              For Every <br />
              <span className="text-[#C8A45D]">Mile.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
              From routine upkeep to complex diagnostics — dealer-level equipment, clear estimates and workmanship you can rely on.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="bg-[#C8A45D] px-8 py-4 text-sm font-bold tracking-wider text-black transition hover:bg-[#dfbd7a]"
              >
                BOOK A SERVICE ↗
              </a>
              <a
                href="tel:+18005550142"
                className="inline-flex items-center justify-center border border-[#C8A45D] bg-transparent px-8 py-4 text-sm font-semibold tracking-wider text-[#C8A45D] transition hover:bg-[#C8A45D] hover:text-black"
              >
                CALL NOW ↗
              </a>
            </div>
          </div>

          <div className="mt-16 flex items-center gap-5 text-xs tracking-[0.25em] text-gray-400">
            <span className="h-px max-w-16 flex-1 bg-[#C8A45D]/70" />
            CARE THAT GOES THE EXTRA MILE
            <span className="h-px max-w-16 flex-1 bg-[#C8A45D]/70" />
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-32 w-32 border-l border-t border-[#C8A45D]/30 md:block" />
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-white/10 bg-[#111111]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4 lg:px-10">
          {[
            ["12+", "Years in Business"],
            ["42", "Point Inspection"],
            ["12", "Month Warranty"],
            ["2K+", "Vehicles Serviced"],
          ].map(([number, label]) => (
            <div key={label} className="flex items-center gap-4">
              <span className="text-2xl font-light text-[#C8A45D]">
                {number}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="bg-[#090909] px-6 pb-16 pt-16 lg:px-10 lg:pb-24 lg:pt-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
                What We Do
              </p>
              <h2 className="text-4xl font-semibold sm:text-5xl">
                Complete Care <br />
                <span className="text-gray-500">Under One Roof.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-300">
              Select a service below to see its full scope and typical turnaround time.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group overflow-hidden border border-white/10 bg-[#111111] transition duration-300 hover:-translate-y-2 hover:border-[#C8A45D]/50"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-5 left-6 text-sm tracking-widest text-[#C8A45D]">
                    {service.number}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-gray-300">
                    {service.description}
                  </p>
                  <a
                    href={service.href}
                    className="mt-7 inline-block text-xs font-bold tracking-widest text-[#C8A45D] transition group-hover:text-white"
                  >
                    VIEW SERVICE ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="border-t border-white/10 bg-[#111111] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
                Customer Reviews
              </p>
              <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Fixed Right. <br />
                <span className="text-[#C8A45D]">On Time.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-400">
              Real feedback from drivers who trust us with their daily cars and weekend vehicles.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <article className="flex flex-col justify-between border border-white/10 bg-[#090909] p-7 transition duration-300 hover:border-[#C8A45D]/50 sm:p-9">
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex gap-1 text-[#C8A45D]">★★★★★</div>
                  <span className="text-xs tracking-widest text-gray-600">01</span>
                </div>

                <h3 className="text-xl font-semibold leading-relaxed text-white">
                  &ldquo;Found the fault in 20 minutes.&rdquo;
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  My BMW had a vibration at highway speed that two other shops couldn&apos;t figure out. They sent me a video from under the car, showed the worn bushing, and had it repaired the same day.
                </p>
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-sm font-semibold text-white">Marcus T.</p>
                <p className="mt-1 text-xs text-gray-500">
                  BMW 5 Series · Suspension Repair
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between border border-[#C8A45D]/30 bg-[#151515] p-7 transition duration-300 hover:border-[#C8A45D] sm:p-9">
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex gap-1 text-[#C8A45D]">★★★★★</div>
                  <span className="text-xs tracking-widest text-gray-600">02</span>
                </div>

                <h3 className="text-xl font-semibold leading-relaxed text-white">
                  &ldquo;Interior looks brand new.&rdquo;
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  Two kids and a dog had done their worst to my Macan. After their detailing service, the seats, carpets and headliner look like new — and the paint correction removed years of swirl marks.
                </p>
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-sm font-semibold text-white">Sarah K.</p>
                <p className="mt-1 text-xs text-gray-500">
                  Porsche Macan · Full Detailing
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between border border-white/10 bg-[#090909] p-7 transition duration-300 hover:border-[#C8A45D]/50 sm:p-9">
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex gap-1 text-[#C8A45D]">★★★★★</div>
                  <span className="text-xs tracking-widest text-gray-600">03</span>
                </div>

                <h3 className="text-xl font-semibold leading-relaxed text-white">
                  &ldquo;No upsell, just honest work.&rdquo;
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  Brought my Audi in for scheduled service expecting a list of extra repairs. They confirmed everything else was in spec and finished right on schedule. Rare these days.
                </p>
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-sm font-semibold text-white">Chris D.</p>
                <p className="mt-1 text-xs text-gray-500">
                  Audi A6 · Scheduled Maintenance
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="border-t border-white/10 bg-[#0d0d0d] px-6 py-20 lg:px-10 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div className="relative">
            <img
              src="https://cdn.prod.website-files.com/69b2b5a3ea14ed7b7d7e35f1/69b2b5a6ea14ed7b7d7e3689_hero-img-01.webp"
              alt="Motion Automotive workshop"
              className="h-[480px] w-full object-cover"
            />
            <div className="absolute -bottom-5 -right-5 h-32 w-32 border-b-2 border-r-2 border-[#C8A45D]" />
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
              The Motion Difference
            </p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Built Around Your <br />
              <span className="text-[#C8A45D]">Peace of Mind.</span>
            </h2>
            <p className="mt-7 text-sm leading-8 text-gray-200">
              We specialize in European and Japanese engineering, making car care straightforward from drop-off to pickup.
            </p>

            <div className="mt-8 space-y-4">
              {advantages.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 text-sm text-gray-300"
                >
                  <span className="mt-0.5 text-[#C8A45D]">✦</span>
                  <span>
                    <span className="font-semibold text-white">{item.title}:</span>{" "}
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="/about"
              className="mt-10 inline-block border-b border-[#C8A45D] pb-2 text-xs font-bold tracking-widest text-[#C8A45D] transition hover:text-white"
            >
              MORE ABOUT US ↗
            </a>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="border-y border-white/10 bg-[#090909] px-6 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
              Brands We Service
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Specialized Tools <br />
              <span className="text-[#C8A45D]">For Your Make.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
              Our parts network and diagnostic software cover daily commuters as well as high-performance models across all major manufacturers.
            </p>
          </div>

          <div className="grid grid-cols-2 items-center gap-10 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Mercedes-Benz", slug: "mercedesbenz" },
              { name: "BMW", slug: "bmw" },
              { name: "Audi", slug: "audi" },
              { name: "Porsche", slug: "porsche" },
              { name: "Lexus", slug: "lexus" },
              { name: "Toyota", slug: "toyota" },
            ].map((brand) => (
              <div
                key={brand.slug}
                className="group flex min-h-20 items-center justify-center"
              >
                <img
                  src={
                    brand.slug === "mercedesbenz"
                      ? "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes-Benz%20free%20logo.svg"
                      : brand.slug === "lexus"
                      ? "https://commons.wikimedia.org/wiki/Special:FilePath/Lexus%20Logo.svg"
                      : `https://cdn.simpleicons.org/${brand.slug}/FFFFFF`
                  }
                  alt={`${brand.name} logo`}
                  className={`h-12 w-12 object-contain opacity-75 transition duration-300 group-hover:opacity-100 ${
                    brand.slug === "mercedesbenz" || brand.slug === "lexus"
                      ? "brightness-0 invert"
                      : ""
                  }`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#090909] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
              Common Questions
            </p>
            <h2 className="text-3xl font-semibold text-white md:text-5xl">
              Frequently Asked Questions.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
              Straight answers about visiting, booking and warranty at Motion Automotive.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {[
              {
                question: "Where are you located and what are your hours?",
                answer:
                  "We are at 4120 Industrial Blvd, Austin, TX 78745. Open Monday to Friday 08:00–18:00 and Saturday 09:00–14:00; closed Sunday.",
              },
              {
                question: "Do I need an appointment?",
                answer:
                  "Booking ahead reserves a dedicated bay and technician for your vehicle. Drop-in tours are welcome during shop hours.",
              },
              {
  question: "How is pricing calculated?",
  answer:
    "Scheduled maintenance follows fixed interval pricing based on your make and model. For diagnostics and repairs, you receive an exact written quote once the cause is identified.",
},
              {
                question: "Are repairs covered by a warranty?",
                answer:
                  "Yes. All parts and labor are backed by our 12-month / 12,000-mile warranty.",
              },
            ].map((item) => (
              <details key={item.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
                  <span className="text-base font-medium text-white transition-colors duration-300 group-hover:text-[#C8A45D] md:text-lg">
                    {item.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#C8A45D] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-5 max-w-3xl pr-10 text-sm leading-7 text-white/60">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="relative bg-cover bg-center px-6 py-28 text-center lg:px-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="relative mx-auto max-w-3xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D]">
            Book Your Visit
          </p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-6xl">
            Ready for a <br />
            <span className="text-[#C8A45D]">Better Drive?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white">
            Tell us what your car is doing — we&apos;ll take a look, explain what&apos;s needed, and get you back on the road.
          </p>
          <a
            href="/contact"
            className="mt-10 inline-block bg-[#C8A45D] px-9 py-4 text-xs font-bold tracking-widest text-black transition hover:bg-[#dfbd7a]"
          >
            BOOK A SERVICE ↗
          </a>
        </div>
      </section>
    </main>
  );
}