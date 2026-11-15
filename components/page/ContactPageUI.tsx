"use client";

import GetInTouch from "../GetInTouch";

import PageHeroSection from "../ui/PageHeroSection";
import { pageHeroContent } from "@/utils/content";

const ContactPageUI = () => {
  return (
    <main className="  font-montserrat ">
      <PageHeroSection title={pageHeroContent.contact} bg={`bg-contact-hero-bg`} />

      <GetInTouch />
    </main>
  );
};

export default ContactPageUI;
