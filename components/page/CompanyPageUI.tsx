"use client";

import { useState, useEffect } from "react";
import SectionTitle from "../ui/SectionTitle";
import ServiceCard from "../ui/ServiceCard";
import { getTeamMembers, TeamMember } from "@/lib/sanityQueries";
import TeamCard from "../ui/TeamCard";
import ServiceSection from "../ServiceSection";
import GetInTouchButton from "../button/GetInTouchButton";
import { motion } from "framer-motion";
import { item, parentItem } from "@/utils/motion";
import PageHeroSection from "../ui/PageHeroSection";
import TeamMemberModal from "../ui/TeamMemberModal";
import {
  whatWeDoSection,
  companyPageContent,
  pageHeroContent,
  ctaBanner,
  teamSection,
} from "@/utils/content";

// Fallback team data from utils/content.ts, used while Sanity is unavailable.
const fallbackTeamMembers: TeamMember[] = teamSection.members.map((member) => ({
  _id: String(member.id),
  name: member.name,
  role: member.role,
  image: member.image ?? null,
  description: member.description,
  order: member.id,
}));

const CompanyPageUI = () => {
  const [teamMembers, setTeamMembers] =
    useState<TeamMember[]>(fallbackTeamMembers);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    async function fetchTeamMembers() {
      try {
        const members = await getTeamMembers();
        if (members.length > 0) {
          setTeamMembers(members);
        }
      } catch (error) {
        console.error('Error fetching team members:', error);
      }
    }
    fetchTeamMembers();
  }, []);

  const handleTeamCardClick = (id: string) => {
    const member = teamMembers.find(member => member._id === id);
    if (member) {
      setSelectedMember(member);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMember(null);
  };

  return (
    <main className="font-montserrat">
      <PageHeroSection title={pageHeroContent.company} bg={`bg-company-hero`} />

      <motion.section className="relative z-20 bg-foreground py-10 md:py-20">
        <motion.div {...parentItem} className="max-width">
          <motion.div variants={item} className="text-center px-4">
            <SectionTitle title={whatWeDoSection.sectionTitle} />
            <h2 className="mt-2 main-header">{whatWeDoSection.heading}</h2>
            <p className="main-h5 text-divider-300 font-inter">
              {whatWeDoSection.description}
            </p>
          </motion.div>

          <motion.div
            {...parentItem}
            className="hidden md:grid px-4 grid-cols-1 mt-[64px] md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {whatWeDoSection.services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </motion.div>
          <ServiceSection />
        </motion.div>
      </motion.section>

      <section className="relative z-20 text-white bg-stats-mbg sm:bg-stats-bg">
        <div className="bg-cover py-20 bg-[#0047AB]/95 md:bg-[#0047AB]/60">
          <motion.div
            {...parentItem}
            className="max-width px-4 flex flex-col items-center text-center"
          >
            <motion.h2
              variants={item}
              className="mt-2 text-[24px] md:text-[32px] md:leading-[64px] uppercase leading-[45px] font-semibold"
            >
              {ctaBanner.heading}
            </motion.h2>
            <GetInTouchButton />
          </motion.div>
        </div>
      </section>

      <section className="relative z-20 bg-white py-10 md:py-20">
        <motion.div {...parentItem} className="max-width">
          <motion.div variants={item} className="text-center px-4">
            <SectionTitle title={companyPageContent.whoWeAre.sectionTitle} />
            <h2 className="mt-2 main-header">
              {companyPageContent.whoWeAre.heading}
            </h2>
            <p className="main-h5 text-divider-300 font-inter">
              {companyPageContent.whoWeAre.description}
            </p>
          </motion.div>

          <motion.div
            {...parentItem}
            className="grid px-4 grid-cols-1 md:grid-cols-3 mt-[64px] gap-5"
          >
            {teamMembers.length > 0 ? (
              teamMembers.map((member) => (
                <TeamCard
                  key={member._id}
                  {...member}
                  onClick={handleTeamCardClick}
                />
              ))
            ) : (
              <p className="text-center col-span-3">No team members found.</p>
            )}
          </motion.div>
        </motion.div>
        <div id="get-in-touch" />
      </section>

      {/* Team Member Modal */}
      <TeamMemberModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </main>
  );
};

export default CompanyPageUI;