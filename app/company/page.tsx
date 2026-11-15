import CompanyPageUI from "@/components/page/CompanyPageUI";
import { Metadata } from "next";
import { seoContent } from "@/utils/content";

export const metadata: Metadata = {
  title: seoContent.company.title,
};

const Company = () => {
  return <CompanyPageUI />;
};

export default Company;
