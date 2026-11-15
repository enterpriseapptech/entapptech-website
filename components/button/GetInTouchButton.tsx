"use client";

import { item } from "@/utils/motion";
import { motion } from "framer-motion";
import { ctaBanner } from "@/utils/content";

const GetInTouchButton = () => {
  return (
    <motion.button
      variants={item}
      className="uppercase hover:scale-95 duration-500 transition-all max-w-[220px] bg-secondary w-full
       mx-auto px-10 mt-[32px] h-[50px] rounded-[5px] text-white font-semibold"
      onClick={() => {
        const element = document.getElementById("get-in-touch");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }}
    >
      {ctaBanner.buttonText}
    </motion.button>
  );
};

export default GetInTouchButton;
