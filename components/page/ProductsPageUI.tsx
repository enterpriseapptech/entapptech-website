"use client";

import SectionTitle from "../ui/SectionTitle";

import SolutionCard from "../ui/SolutionCard";

import GetInTouchButton from "../button/GetInTouchButton";
import { motion } from "framer-motion";
import { item, parentItem } from "@/utils/motion";
import PageHeroSection from "../ui/PageHeroSection";
import { productsSection, pageHeroContent, ctaBanner } from "@/utils/content";

const ProductsPageUI = () => {
  return (
    <main className="  font-montserrat ">
      <PageHeroSection title={pageHeroContent.products} />

      <section className="relative z-20   bg-foreground py-10 md:py-20 ">
        <motion.div {...parentItem} className=" max-width ">
          <motion.div variants={item} className=" text-center px-4 ">
            <SectionTitle title={productsSection.sectionTitle} />
            <h2 className=" mt-2 main-header">
              {productsSection.heading}
            </h2>
            <p className=" main-h5  text-divider-300  font-inter">
              {productsSection.description}
            </p>
          </motion.div>

          <motion.div
            {...parentItem}
            className="grid px-4 grid-cols-2  mt-[64px] md:grid-cols-2  gap-5 md:gap-10"
          >
            {productsSection.products.map((solution, index) => (
              <SolutionCard key={index} {...solution} />
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className=" relative z-20  text-white bg-stats-mbg  sm:bg-stats-bg ">
        <div className="  bg-cover  py-20  bg-[#0047AB]/95 md:bg-[#0047AB]/60">
          <motion.div
            {...parentItem}
            className=" max-width  px-4 flex flex-col items-center  text-center"
          >
            <motion.h2
              variants={item}
              className=" mt-2 text-[24px] md:text-[32px] md:leading-[64px] uppercase leading-[45px] font-semibold"
            >
              {ctaBanner.heading}
            </motion.h2>
            <GetInTouchButton />
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default ProductsPageUI;
