import { LuPhone } from "react-icons/lu";
import { TbClockHour4 } from "react-icons/tb";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { motion } from "framer-motion";
import { headerBannerContent } from "@/utils/content";

const getSocialIcon = (platform: string) => {
  switch (platform) {
    case "twitter":
      return <FaTwitter size={16} />;
    case "facebook":
      return <FaFacebookF size={16} />;
    case "linkedin":
      return <FaLinkedinIn size={16} />;
    default:
      return null;
  }
};

const HeaderBanner = ({ scroll }: { scroll: boolean }) => {
  return (
    <motion.div
      className={`text-white  px-4  bg-primary  h-[0px]  overflow-hidden flex duration-500 transition-all items-center text-[14px] font-montserrat top-0 sticky ${
        scroll ? " md:h-[0px]" : "md:h-[50px]"
      }`}
    >
      <div className=" text-white  px-4 items-center flex-1 hidden md:flex justify-between max-width ">
        <div className=" flex items-center gap-5">
          <div className=" flex items-center gap-2">
            <TbClockHour4 size={16} className=" text-secondary" />
            <span>{headerBannerContent.hours}</span>
          </div>
          <div className=" flex items-center gap-2">
            <LuPhone size={16} className=" text-secondary" />
            <span>{headerBannerContent.phone}</span>
          </div>
        </div>
        <div className=" flex  flex-1  justify-end items-center gap-10">
          <div className=" flex items-center gap-5">
            {headerBannerContent.socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {getSocialIcon(social.platform)}
              </a>
            ))}
          </div>
          <button
            className={`uppercase bg-secondary px-5 overflow-hidden  items-center justify-center duration-500 transition-all ${
              scroll ? " h-[0px] overflow-hidden" : "h-[50px]"
            }`}
          >
            {headerBannerContent.appointmentButtonText}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default HeaderBanner;
