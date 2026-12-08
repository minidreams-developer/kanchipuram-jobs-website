
"use client";

import Image from "next/image";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiHeart,
  FiHome,
  FiTrendingUp,
  FiCoffee,
  FiBriefcase,
} from "react-icons/fi";
import { motion } from "framer-motion";

const categories = [
  "Construction & Architecture",
   "Sales & Marketing",
  "Education & Training",
  "Healthcare & Wellness",
  "Food & Beverage",
  "Office & Administration",
];

const categoryIcons = [
  FiHome,
  FiBookOpen,
  FiTrendingUp,
  FiHeart,
  FiCoffee,
  FiBriefcase,
];

const categoryImages = [
  "/career-construction.png",
  "/career-sales.png",
  "/career-education.png",
  "/career-healthcare.png",
  "/career-foods.png",
  "/career-office.png",
];

type ImageAdjustment = {
  scale: number;
  x: number;
};

const imageAdjustments: Record<string, ImageAdjustment> = {
  "Construction & Architecture": { scale: 1.2, x: 2 },
  "Sales & Marketing": { scale: 0.95, x: -5 },
  "Education & Training": { scale: 0.97, x: 10 },
  "Healthcare & Wellness": { scale: 1.05, x: 10 },
  "Food & Beverage": { scale: 1.01, x: 20 },
  "Office & Administration": { scale: 1.1, x: 20 },
};

const wrap =
  "mx-auto w-[calc(100%-2rem)] sm:w-[calc(100%-4.5rem)] lg:w-full lg:max-w-[1760px] lg:px-16";

export default function JobsSection() {
  // Duplicate cards for seamless infinite scrolling
  const scrollingCategories = [...categories, ...categories];

  return (
    <section className="overflow-hidden py-24" id="jobs">
      <div className={`${wrap} mb-12`}>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[20px] font-extrabold tracking-[2px] text-[#9d536c]">
              OPPORTUNITIES, YOUR WAY
            </p>

            <h2 className="text-5xl leading-none tracking-[-3px] text-black">
              Find work that fits
              <br />
              <em className="font-normal text-[#ac1e44]">your life.</em>
            </h2>

            <p className="my-6 max-w-[410px] text-[15px] leading-7 text-[#765361]">
              Search by category, location, salary, experience, and job type to
              discover the opportunity made for you.
            </p>
          </div>

          <a
            className="inline-flex items-center gap-2 rounded border border-[#d89bad] px-[18px] py-3.5 text-xs font-bold text-[#ac1e44]"
            href="#for-employers"
          >
            For employers <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Infinite Horizontal Job Categories */}
      <div className="job-slider group relative w-full overflow-hidden">

        {/* Left Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-28" />

        {/* Right Fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-28" />

        <div className="job-track flex w-max">
          {scrollingCategories.map((category, index) => {
            const originalIndex = index % categories.length;
            const Icon = categoryIcons[originalIndex];

            // Get individual image adjustment
            const adjustment = imageAdjustments[category] ?? {
              scale: 1,
              x: 0,
            };

            return (
              <motion.a
                key={`${category}-${index}`}
                href="#contact"
                aria-hidden={index >= categories.length}
                tabIndex={index >= categories.length ? -1 : 0}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                className="group/card relative mx-3 flex h-[190px] w-[290px] shrink-0 overflow-hidden rounded-[24px] border border-[#ead1d9] bg-gradient-to-br from-[#fffafd] to-[#f9e3ea] p-5 shadow-[0_14px_35px_rgba(108,35,58,0.08)] transition-shadow duration-300 hover:shadow-[0_22px_45px_rgba(108,35,58,0.16)] sm:h-[210px] sm:w-[350px] sm:p-8"
              >
                <span className="absolute -bottom-16 right-[-18px] h-40 w-40 rounded-full border border-[#ac1e44]/10" />

                <div className="relative z-10 flex items-start gap-3">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[17px] bg-white text-[23px] text-[#ac1e44] shadow-[0_8px_18px_rgba(172,30,68,0.10)] transition-transform duration-300 group-hover/card:rotate-[-6deg] group-hover/card:scale-105">
                    <Icon aria-hidden="true" />
                  </span>

                  <div className="min-w-0 pt-1 pr-10">
                    <h3 className="max-w-[150px] text-[17px] font-bold leading-[1.18] text-[#24151a]">
                      {category}
                    </h3>

                    <p className="mt-3 max-w-[155px] text-[13px] leading-5 text-[#765361]">
                      Find trusted local opportunities.
                    </p>
                  </div>
                </div>

                <span className="absolute right-5 top-5 z-20 grid h-11 w-11 place-items-center rounded-full bg-[#ac1e44] text-lg text-white shadow-[0_8px_16px_rgba(172,30,68,0.18)] transition-transform group-hover/card:translate-x-1">
                  <FiArrowUpRight aria-hidden="true" />
                </span>

                {/* Fixed Image Container */}
                <div className="absolute bottom-0 right-5 z-[1] flex h-[160px] w-[160px] items-end justify-end overflow-hidden sm:h-[170px] sm:w-[175px]">

                  <Image
                    src={categoryImages[originalIndex]}
                    alt=""
                    width={716}
                    height={716}
                    className="h-full w-full object-contain object-bottom"
                    style={{
                      transform: `translateX(${adjustment.x}px) scale(${adjustment.scale})`,
                      transformOrigin: "bottom right",
                    }}
                  />

                </div>
              </motion.a>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-center text-xs font-medium tracking-wide text-[#9d536c]">
        Discover opportunities across every industry.
      </p>

      {/* Infinite Slider Animation */}
      <style jsx>{`
        .job-track {
          animation: job-scroll 45s linear infinite;
          will-change: transform;
        }

        .job-slider:hover .job-track {
          animation-play-state: paused;
        }

        @keyframes job-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .job-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
