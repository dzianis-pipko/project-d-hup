import React from "react";
import type { Metadata } from "next";
import Contact from "@/components/pages/contact/Contact";

export const metadata: Metadata = {
  title: "Contact us | HyperHub",
  description:
    "Get in touch with the HyperHub team. Whether you have questions, feedback, or partnership inquiries, we're here to help. Reach out to us today!",
};

const ContactMain: React.FC = () => <Contact />;

export default ContactMain;
