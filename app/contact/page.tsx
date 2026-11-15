import ContactPageUI from "@/components/page/ContactPageUI";
import { Metadata } from "next";
import { seoContent } from "@/utils/content";


export const metadata: Metadata = {
    title: seoContent.contact.title,
  };

const Contact = () => {
    return <ContactPageUI />
}
 
export default Contact;