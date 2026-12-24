import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ContactForm from "../../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Kanchipuram Jobs",
  description: "Get in touch with the Kanchipuram Jobs team.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center justify-center bg-[#f8f5f6] px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
