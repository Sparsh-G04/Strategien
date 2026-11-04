import type { Metadata } from "next";
import SectionHeading from "@/components/shared/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";
import OfficeMap from "@/components/contact/OfficeMap";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Strategien Sports Academy. Send us a message on WhatsApp or visit our office.",
};

export default function ContactPage() {
  return (
    <div className="container-page py-8 lg:py-12">
      <SectionHeading
        title="Contact Us"
        subtitle="Have a question or want to join? Reach out — we'd love to hear from you."
        as="h1"
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <ContactForm />
        <OfficeMap />
      </div>
    </div>
  );
}
