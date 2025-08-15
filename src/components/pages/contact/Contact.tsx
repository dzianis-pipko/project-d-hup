"use client";

import dynamic from "next/dynamic";
import ContactSection from "@/components/sections/contact/ContactSection";
import Breadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs";

const LazyFAQSection = dynamic(
  () => import("@/components/sections/faq/FAQSection")
);

const Contact = () => (
  <main className="page-wrapper">
    <Breadcrumbs modClasses="marginMod" />
    <ContactSection />
    <LazyFAQSection />
  </main>
);

export default Contact;
