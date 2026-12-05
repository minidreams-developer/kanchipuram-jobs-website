
import Image from "next/image";
import logo from "../app/assets/Kanchipuram Jobs logo/Logo file formats/logo1.png";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#ac1e44] px-0 py-12 font-sans text-white"
    >
      <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1160px] gap-8 border-b border-white/25 pb-10 sm:w-[calc(100%-4.5rem)] md:grid-cols-[1.7fr_1fr_1fr] md:gap-10">

        {/* Logo */}
        <a
          className="flex items-center gap-2.5"
          href="#top"
        >
          <Image
            src={logo}
            alt="Kanchipuram Jobs"
            width={260}
            height={82}
            className="h-[68px] w-[220px] object-contain sm:h-[76px] sm:w-[250px]"
          />
        </a>

        {/* Contact */}
        <div>
          <small className="mb-3 block text-sm font-medium text-[#f1c7d3]">
            Write to us
          </small>
          <a
            className="text-base font-medium transition-colors hover:text-white/80 sm:text-lg"
            href="mailto:support@kanchipuramjobs.com"
          >
             support@kanchipuramjobs.com
          </a>
        </div>

        {/* Location */}
        <div>
          <small className="mb-3 block text-sm font-medium text-[#f1c7d3]">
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
      <div className="mx-auto flex w-[calc(100%-2rem)] max-w-[1160px] flex-col justify-between gap-6 pt-6 text-sm text-[#f0becd] sm:w-[calc(100%-4.5rem)] md:flex-row md:items-end">

        {/* Copyright */}
        <div className="space-y-4">
          <span className="block font-medium text-white">
            © 2026 Kanchipuram Jobs
          </span>

          <span className="block">
            Powered by Sivasakthi Solutions
          </span>
        </div>

        {/* Policies and Credits */}
        <div className="flex flex-col gap-5 md:items-end">
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            <a
              href="/terms-and-conditions"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </a>

            <a
              href="/job-seeker-privacy-policy"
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

          <span>
            Designed by ITBoomi
          </span>
        </div>
      </div>
    </footer>
  );
}
