
import AboutUsPageUI from "@/components/page/AboutUsPageUI";
import { Metadata } from "next";
import { seoContent } from "@/utils/content";


export const metadata: Metadata = {
    title: seoContent.about.title,
  };

const AboutUs = () => {
    return <AboutUsPageUI />
}
 
export default AboutUs;