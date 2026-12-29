"use client";
import { useState, useEffect } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("09:00");
  const [today, setToday] = useState("");

  // Keçmiş tarixlərin seçilməməsi üçün bugünkü tarixi brauzerdə hesablayırıq
  useEffect(() => {
    const d = new Date();
    const formatted = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
    setToday(formatted);
  }, []);

  const timeSlots = [
    "08:00",
    "09:00",
    "10:30",
    "12:00",
    "14:00",
    "15:30",
    "17:00",
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* HERO */}
      <section className="relative flex items-center border-b border-white/10 px-6 pt-24 lg:min-h-[480px] lg:px-10 lg:pt-28">
        <div className="mx-auto w-full max-w-7xl py-10 lg:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#C8A45D] lg:mb-6">
            Contact &amp; Online Booking
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            Reserve Your Bay <br />
            <span className="text-[#C8A45D]">In Minutes.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400">
            Pick a preferred date and time slot online, or call our service desk directly during business hours.
          </p>
          <a
            href="tel:+18005550142"
            className="mt-10 inline-flex items-center justify-center border border-[#C8A45D] bg-[#C8A45D] px-8 py-4 text-sm font-semibold tracking-wider text-black transition hover:bg-transparent hover:text-[#C8A45D]"
          >
            CALL (800) 555-0142 ↗
          </a>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-6 py-12 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* LEFT — DETAILS */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D] lg:mb-5">
              Workshop Details
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Find the Shop. <br />
              <span className="text-[#C8A45D]">Talk to a Person.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              Stop by during operating hours or use the details below. Online reservations lock in your preferred drop-off slot fastest.
            </p>

            <div className="mt-8 space-y-6 lg:mt-10 lg:space-y-8">
              <div className="border-b border-white/10 pb-5 lg:pb-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Phone
                </p>
                <a
                  href="tel:+18005550142"
                  className="text-lg font-medium transition hover:text-[#C8A45D]"
                >
                  (800) 555-0142
                </a>
              </div>

              <div className="border-b border-white/10 pb-5 lg:pb-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Email
                </p>
                <a
                  href="mailto:info@motionautomotive.com"
                  className="text-lg font-medium break-all transition hover:text-[#C8A45D]"
                >
                  info@motionautomotive.com
                </a>
              </div>

              <div className="border-b border-white/10 pb-5 lg:pb-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Address
                </p>
                <p className="text-lg font-medium leading-snug">
                  4120 Industrial Blvd <br />
                  Austin, TX 78745
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=4120+Industrial+Blvd+Austin+TX+78745"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs font-bold tracking-widest text-[#C8A45D] transition hover:text-white"
                >
                  OPEN IN GOOGLE MAPS ↗
                </a>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500 lg:mb-4">
                  Opening Hours
                </p>
                <div className="space-y-3 text-sm text-gray-400">
                  <div className="flex justify-between gap-4">
                    <span>Monday – Friday</span>
                    <span className="text-white">08:00 – 18:00</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Saturday</span>
                    <span className="text-white">09:00 – 14:00</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Sunday</span>
                    <span className="text-white">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* WHAT HAPPENS NEXT */}
            <div className="mt-10 border border-white/10 bg-[#111111] p-6 lg:mt-12">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
                How Online Booking Works
              </p>
              <ol className="space-y-3 text-sm leading-7 text-gray-400">
                <li>
                  <span className="mr-2 text-[#C8A45D]">01</span> Choose your date, time slot, and service type.
                </li>
                <li>
                  <span className="mr-2 text-[#C8A45D]">02</span> Our advisor verifies parts availability and locks in your bay.
                </li>
                <li>
                  <span className="mr-2 text-[#C8A45D]">03</span> Arrive at your scheduled time — our waiting lounge is open for quick visits.
                </li>
              </ol>
            </div>
          </div>

          {/* RIGHT — ONLINE APPOINTMENT FORM */}
          <div className="border border-white/10 bg-[#111111] p-6 sm:p-10 lg:p-12">
            {submitted ? (
              <div className="flex min-h-[480px] flex-col justify-center">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D]">
                  Appointment Requested
                </p>
                <h2 className="text-3xl font-semibold leading-tight">
                  Your Slot Is <br />
                  <span className="text-[#C8A45D]">Reserved.</span>
                </h2>
                <div className="mt-6 border border-[#C8A45D]/30 bg-[#090909] p-5 text-sm">
                  <p className="text-gray-400">Requested Date &amp; Time:</p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {appointmentDate || "Next Available"} at {appointmentTime}
                  </p>
                </div>
                <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
                  This is a demo booking interface. In the live system, a confirmation SMS and calendar invite are sent automatically once an advisor assigns your technician.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 inline-flex w-fit items-center gap-3 border border-[#C8A45D] bg-transparent px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#C8A45D] transition hover:bg-[#C8A45D] hover:text-black"
                >
                  BOOK ANOTHER APPOINTMENT ↗
                </button>
              </div>
            ) : (
              <>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A45D] lg:mb-4">
                  Online Appointment
                </p>
                <h2 className="text-3xl font-semibold">Schedule Your Visit.</h2>
                <p className="mt-3 text-sm leading-7 text-gray-400 lg:mt-4">
                  Fields marked * are required. Select a date and time below to reserve a dedicated service bay.
                </p>

                <form
                  className="mt-7 space-y-5 lg:mt-9 lg:space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
                    <div>
                      <label className="mb-2 block text-xs text-gray-400">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Your name"
                        className="w-full border border-white/10 bg-[#090909] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#C8A45D]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs text-gray-400">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="(512) 555-0199"
                        className="w-full border border-white/10 bg-[#090909] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#C8A45D]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
                    <div>
                      <label className="mb-2 block text-xs text-gray-400">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="you@example.com"
                        className="w-full border border-white/10 bg-[#090909] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#C8A45D]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs text-gray-400">
                        Vehicle (Year, Make &amp; Model) *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. 2019 BMW 530i"
                        className="w-full border border-white/10 bg-[#090909] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#C8A45D]"
                      />
                    </div>
                  </div>

                  {/* DATE & SERVICE SELECTION */}
                  <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
                    <div>
                      <label className="mb-2 block text-xs text-gray-400">
                        Service Needed *
                      </label>
                      <select
                        required
                        defaultValue=""
                        className="w-full border border-white/10 bg-[#090909] px-4 py-4 text-sm text-gray-300 outline-none transition focus:border-[#C8A45D]"
                      >
                        <option
                          value=""
                          disabled
                          className="bg-[#090909] text-gray-500"
                        >
                          Select a service
                        </option>
                        <option
                          value="auto-repair"
                          className="bg-[#090909] text-white"
                        >
                          Auto Repair / Diagnostics
                        </option>
                        <option
                          value="premium-detailing"
                          className="bg-[#090909] text-white"
                        >
                          Premium Detailing
                        </option>
                        <option
                          value="maintenance"
                          className="bg-[#090909] text-white"
                        >
                          Scheduled Maintenance
                        </option>
                        <option
                          value="pre-purchase"
                          className="bg-[#090909] text-white"
                        >
                          Pre-Purchase Inspection
                        </option>
                        <option
                          value="other"
                          className="bg-[#090909] text-white"
                        >
                          Not Sure / Other
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs text-gray-400">
                        Preferred Date *
                      </label>
                      <input
                        required
                        type="date"
                        min={today || undefined}
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        className="w-full border border-white/10 bg-[#090909] px-4 py-4 text-sm text-white outline-none transition [color-scheme:dark] focus:border-[#C8A45D]"
                      />
                    </div>
                  </div>

                  {/* INTERACTIVE TIME SLOTS */}
                  <div>
                    <label className="mb-3 block text-xs text-gray-400">
                      Select Time Slot *
                    </label>
                    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setAppointmentTime(slot)}
                          className={`border py-3 text-xs font-semibold tracking-wider transition ${
                            appointmentTime === slot
                              ? "border-[#C8A45D] bg-[#C8A45D] text-black"
                              : "border-white/10 bg-[#090909] text-gray-300 hover:border-[#C8A45D]/50"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-gray-400">
                      Notes or Symptoms *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="e.g. Vibration above 65 mph, started two weeks ago"
                      className="w-full resize-none border border-white/10 bg-[#090909] px-4 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#C8A45D]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#C8A45D] px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#d8b875]"
                  >
                    CONFIRM APPOINTMENT ↗
                  </button>

                  <p className="text-center text-xs text-gray-500">
                    During opening hours we confirm your reservation within two hours.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}