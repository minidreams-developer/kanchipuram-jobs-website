
import Image from "next/image";
import Link from "next/link";
import logo from "../app/assets/Kanchipuram Jobs logo/Logo file formats/logo1.png";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#ac1e44] px-0 py-10 font-sans text-white md:py-12"
    >
      <div className="mx-auto grid w-[calc(100%-2.5rem)] gap-6 border-b border-white/25 pb-8 sm:w-[calc(100%-4.5rem)] md:grid-cols-[1.7fr_1fr_1fr] md:gap-8 md:pb-10 lg:w-full lg:max-w-[1760px] lg:px-16">

        {/* Logo */}
        <Link
          className="flex items-center justify-start gap-2.5"
          href="/"
        >
          <Image
            src={logo}
            alt="Kanchipuram Jobs"
            width={260}
            height={82}
            className="h-[56px] w-[180px] translate-x-0 object-contain object-left sm:h-[62px] sm:w-[200px] md:object-center lg:-translate-x-8"
          />
        </Link>

        {/* Contact */}
        <div>
          <small className="mb-2 block text-sm font-medium text-[#f1c7d3] md:mb-3">
            Write to us
          </small>
          <a
            className="break-words text-base font-medium transition-colors hover:text-white/80 sm:text-lg"
            href="mailto:support@kanchipuramjobs.in"
          >
             support@kanchipuramjobs.in
          </a>
        </div>

        {/* Location */}
        <div className="md:text-right">
          <small className="mb-2 block text-sm font-medium text-[#f1c7d3] md:mb-3">
            Built for Kanchipuram
          </small>
          <span className="text-base leading-relaxed sm:text-lg">
            Kanchipuram district
            <br />
            Tamil Nadu
          </span>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mx-auto flex w-[calc(100%-2.5rem)] flex-col justify-between gap-5 pt-6 text-sm leading-relaxed text-[#f0becd] sm:w-[calc(100%-4.5rem)] md:flex-row md:items-end md:gap-6 lg:w-full lg:max-w-[1760px] lg:px-16">

        {/* Copyright */}
        <div className="space-y-3 md:space-y-4">
          <span className="block font-medium text-white">
           Copyright @2026  Kanchipuramjobs.in
          </span>

          <span className="block">
            Powered by Siva Sakthi Staffing Solutions
          </span>
        </div>

        {/* Policies and Credits */}
        <div className="flex w-full flex-col items-start gap-5 md:w-auto md:items-end">
          <div className="grid w-full grid-cols-2 items-start gap-x-4 gap-y-3 md:flex md:flex-wrap md:justify-end md:gap-x-5">
            <a
              href="/terms-and-conditions"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </a>

            <a
              href="/js-privacy-policy"
              className="transition-colors hover:text-white"
            >
              Job Seekers Privacy Policy
            </a>

            <a
              href="/recruiter-privacy-policy"
              className="transition-colors hover:text-white"
            >
              Recruiter Privacy Policy
            </a>


            <a
              href="/refund-policy"
              className="transition-colors hover:text-white"
            >
              Refund Policy
            </a>
          </div>

          <a>

            Designed by ITBoomi
          </a>
       
        </div>
      </div>
    </footer>
  );
}
