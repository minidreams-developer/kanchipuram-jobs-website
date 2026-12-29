"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import appStoreButton from "../app/assets/Storebutton/appstoreBtn-CXHM3aaZ.svg";
import playStoreButton from "../app/assets/Storebutton/playstoreBtn-C0Szw4ml.svg";
import logo from "../app/assets/Kanchipuram Jobs logo/Logo file formats/Kanchipuram Jobs logo PNG-01.png";
import {
  FiArrowUpRight,
  FiInfo,
  FiMail,
  FiList,
  FiMenu,
  FiUser,
  FiUsers,
  FiX,
} from "react-icons/fi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  const pathname = usePathname();
  const isInnerPage = pathname !== "/";

  const homeLink = pathname === "/" ? "#top" : "/";
  const sectionLink = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = [
        "top",
        "how-it-works",
        "about",
        "jobseeker",
        "recruiter",
      ]
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => Boolean(section));

      const current = sections.reduce<HTMLElement | undefined>(
        (latest, section) => {
          return section.getBoundingClientRect().top <= 130 ? section : latest;
        },
        undefined,
      );

      if (current) {
        setActiveSection(current.id);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    if (!menuOpen) {
      drawer.close();
      return;
    }

    drawer.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktopQuery.matches) setMenuOpen(false);
    };
    desktopQuery.addEventListener("change", closeOnDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener("change", closeOnDesktop);
      drawer.close();
    };
  }, [menuOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute("href");

    if (!href) return;

    const targetId = href.startsWith("/#")
      ? href.slice(2)
      : href.startsWith("#")
        ? href.slice(1)
        : "";

    const target = targetId ? document.getElementById(targetId) : null;

    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const navigationItems = [
    {
      label: "About us",
      id: "AboutPlatform",
      icon: FiInfo,
    },
    {
      label: "How it works",
      id: "HowItWorks",
      icon: FiList,
    },
    {
      label: "Job Seeker",
      id: "JobSeekersSection",
      icon: FiUser,
    },
    {
      label: "Recruiter",
      id: "RecruitersSection",
      icon: FiUsers,
    },
  ];

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || isInnerPage
          ? "border-b border-[#ead9de] bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto grid w-full max-w-[1760px] grid-cols-[1fr_auto] items-center px-4 transition-all duration-300 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-16 ${
          scrolled || isInnerPage ? "h-[72px]" : "h-[86px]"
        }`}
      >
        {/* Logo */}
        <a
          className="flex shrink-0 items-center justify-self-start"
          href={homeLink}
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={logo}
            alt="Kanchipuram Jobs"
            width={250}
            height={80}
            className={`object-contain transition-all duration-300 ${
              scrolled || isInnerPage
                ? "h-[48px] w-auto"
                : "h-[52px] w-auto sm:h-[60px] lg:h-[65px]"
            }`}
            priority
          />
        </a>

        {/* Desktop Navigation */}
        <div
          className={`hidden items-center justify-center gap-8 whitespace-nowrap text-[16px] font-semibold lg:flex ${
            scrolled || isInnerPage ? "text-[#815566]" : "text-white"
          }`}
        >
          {navigationItems.map(({ label, id, icon: Icon }) => (
            <a
              key={id}
              onClick={handleNavClick}
              href={sectionLink(id)}
              className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#ac1e44] ${
                activeSection === id
                  ? "border-[#ac1e44] text-[#ac1e44]"
                  : "border-transparent"
              }`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </a>
          ))}

          {/* Contact */}
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 border-transparent py-2 transition hover:-translate-y-0.5 hover:border-[#ac1e44] hover:text-[#ac1e44]"
          >
            <FiMail size={18} aria-hidden="true" />
            Contact
          </Link>
        </div>

        {/* Download App Buttons */}
        <div className="hidden items-center gap-2 justify-self-end lg:flex">
          <span className={`mr-1 whitespace-nowrap text-sm font-semibold ${scrolled || isInnerPage ? "text-[#815566]" : "text-white"}`}>
            Download App
          </span>
          <a
            href={sectionLink("app-downloads")}
            aria-label="Get the app on Google Play"
            title="Google Play"
            className="grid h-11 w-11 place-items-center rounded-xl bg-[#ac1e44] text-white transition hover:bg-[#891735]"
          >
            <FaGooglePlay size={20} aria-hidden="true" />
          </a>
          <a
            href={sectionLink("app-downloads")}
            aria-label="Get the app on the App Store"
            title="App Store"
            className="grid h-11 w-11 place-items-center rounded-xl bg-[#ac1e44] text-white transition hover:bg-[#891735]"
          >
            <FaApple size={24} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className={`relative z-[53] grid h-11 w-11 shrink-0 place-items-center rounded-xl border lg:hidden ${
            scrolled || isInnerPage
              ? "border-[#ead9de] bg-white text-[#ac1e44]"
              : "border-white/30 bg-black/20 text-white"
          }`}
        >
          {menuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
        </button>
      </div>

      {/* Mobile drawer uses the browser's modal focus handling. */}
      <dialog
        ref={drawerRef}
        id="mobile-navigation"
        aria-labelledby="mobile-navigation-title"
        onCancel={() => setMenuOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 backdrop:bg-transparent lg:hidden"
      >
      {menuOpen && (
        <>
          {/* Full Screen Dark Overlay */}
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-black/50"
            onClick={() => setMenuOpen(false)}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute inset-y-0 right-0 w-[min(88vw,350px)] overflow-y-auto overscroll-contain border-l border-[#ead9de] bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] text-[#24151a] shadow-[-12px_0_40px_rgba(36,21,26,0.2)]"
          >
            <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#f0e2e6] pb-4 pl-3">
              <h2 id="mobile-navigation-title" className="text-[11px] font-extrabold tracking-[2px] text-[#9d536c]">
                KANCHIPURAM JOBS
              </h2>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#ead9de] text-[#ac1e44] hover:bg-[#fff1f5]"
              >
                <FiX size={23} aria-hidden="true" />
              </button>
            </div>

            {navigationItems.map(({ label, id, icon: Icon }) => (
              <a
                key={id}
                href={sectionLink(id)}
                onClick={(event) => {
                  handleNavClick(event);
                  setMenuOpen(false);
                }}
                className="flex items-center gap-3 rounded-2xl px-3 py-4 text-[15px] font-semibold transition-colors hover:bg-[#fff1f5]"
              >
                <Icon size={19} aria-hidden="true" className="text-[#ac1e44]" />

                {label}

                <FiArrowUpRight size={17} className="ml-auto text-[#b06a80]" />
              </a>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center gap-3 rounded-2xl px-3 py-4 text-left text-[15px] font-semibold transition-colors hover:bg-[#fff1f5]"
            >
              <FiMail size={19} className="text-[#ac1e44]" />
              Contact
              <FiArrowUpRight size={17} className="ml-auto text-[#b06a80]" />
            </Link>

            {/* Policy Links */}
            <div className="mt-3 border-t border-[#f0e2e6] pt-3">
              <a
                href="/terms-and-conditions"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-3 text-[14px] font-medium text-[#815566] hover:text-[#ac1e44]"
              >
                Terms &amp; Conditions
              </a>

              <a
                href="/js-privacy-policy"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-3 text-[14px] font-medium text-[#815566] hover:text-[#ac1e44]"
              >
                Job Seekers Privacy Policy
              </a>

              <a
                href="/recruiter-privacy-policy"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-3 text-[14px] font-medium text-[#815566] hover:text-[#ac1e44]"
              >
                Recruiter Privacy Policy
              </a>

              <a
                href="/refund-policy"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-3 text-[14px] font-medium text-[#815566] hover:text-[#ac1e44]"
              >
                Refund Policy
              </a>
            </div>

            <div className="mt-5 border-t border-[#f0e2e6] px-3 py-5">
              <p className="mb-3 text-sm font-semibold text-[#815566]">Download App</p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={sectionLink("app-downloads")}
                  onClick={() => setMenuOpen(false)}
                  aria-label="Get the app on Google Play"
                  className="flex min-h-11 items-center transition hover:opacity-80"
                >
                  <Image src={playStoreButton} alt="Get it on Google Play" className="h-auto w-full" />
                </a>
                <a
                  href={sectionLink("app-downloads")}
                  onClick={() => setMenuOpen(false)}
                  aria-label="Get the app on the App Store"
                  className="flex min-h-11 items-center transition hover:opacity-80"
                >
                  <Image src={appStoreButton} alt="Download on the App Store" className="h-auto w-full" />
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
      </dialog>

    </nav>
  );
}
