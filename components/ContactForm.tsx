"use client";

import { FormEvent, useState } from "react";
import { BsPeople } from "react-icons/bs";
import { FiCheck, FiClock, FiMail, FiPhoneCall } from "react-icons/fi";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      className="w-full max-w-xl rounded-[28px] bg-white p-6 text-[#24151a] shadow-[0_20px_60px_rgba(74,20,39,0.10)] sm:p-8"
      aria-labelledby="contact-form-title"
    >
   

      {submitted ? (
        <div className="py-10 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#e8f7ee] text-2xl text-[#218449]">
            <FiCheck aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-2xl font-bold">
            Thank you for reaching out!
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#68636a]">
            We have received your message and will get back to you soon.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-7 rounded-lg bg-[#ac1e44] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#891735]"
          >
            Send another message
          </button>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-[#ac1e44]">
              <FiMail aria-hidden="true" /> Contact us
            </span>
            <h2 id="contact-form-title" className="mt-2 text-2xl font-bold sm:text-3xl">
              How can we help?
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#68636a]">
              Send us a message and our team will connect with you.
            </p>
          </div>

             <div className="mb-6 grid gap-3 rounded-2xl bg-[#fff7f9] p-4 text-sm sm:grid-cols-2">
        <a
          href="mailto:support@kanchipuramjobs.in"
          className="flex min-w-0 items-center gap-2 text-[#68636a] transition hover:text-[#ac1e44]"
        >
          <FiMail aria-hidden="true" className="shrink-0 text-[#ac1e44]" />
          <span className="truncate">support@kanchipuramjobs.in</span>
        </a>
        <a
          href="tel:995294926"
          className="flex items-center gap-2 text-[#68636a] transition hover:text-[#ac1e44]"
        >
          <FiPhoneCall aria-hidden="true" className="shrink-0 text-[#ac1e44]" />
           9952949296
        </a>
        <div className="flex items-start gap-2 text-[#68636a] sm:col-span-2">
          <FiClock aria-hidden="true" className="mt-0.5 shrink-0 text-[#ac1e44]" />
          <span>Call response & Email Support available  </span>

            {/* <span>  Monday - Friday  | 10:00 AM - 05:00 PM</span> */}
         
        </div>
         <div className="flex items-start gap-2 text-[#68636a] sm:col-span-2">
          <BsPeople aria-hidden="true" className="mt-0.5 shrink-0 text-[#ac1e44]" />
          {/* <span>Call response & Email Support available  </span> */}

            <span>  Monday - Friday  | 10:00 AM - 05:00 PM</span>
         
        </div>
      </div>
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm font-semibold">
              Name
              <input
                required
                name="name"
                autoComplete="name"
                className="mt-2 w-full rounded-xl border border-[#ead9de] px-4 py-3 font-normal outline-none focus:border-[#ac1e44]"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm font-semibold">
              Phone no
              <input
                required
                type="tel"
                name="phone-no"
                autoComplete="tel"
                className="mt-2 w-full rounded-xl border border-[#ead9de] px-4 py-3 font-normal outline-none focus:border-[#ac1e44]"
                placeholder="+91 XXXXX-XXXXX"
              />
            </label>
            <label className="block text-sm font-semibold">
              Email
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                className="mt-2 w-full rounded-xl border border-[#ead9de] px-4 py-3 font-normal outline-none focus:border-[#ac1e44]"
                placeholder="you@example.com"
              />
            </label>
            <label className="block text-sm font-semibold">
              Message
              <textarea
                required
                name="message"
                rows={4}
                className="mt-2 w-full resize-y rounded-xl border border-[#ead9de] px-4 py-3 font-normal outline-none focus:border-[#ac1e44]"
                placeholder="Tell us how we can help"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#ac1e44] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#891735]"
            >
              Send message
            </button>
          </form>
        </>
      )}
    </section>
  );
}
