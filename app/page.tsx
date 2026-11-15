import LandingPageUI from "@/components/page/LandingPageUI";
import { seoContent } from "@/utils/content";
import { ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({}: Props, parent: ResolvingMetadata) {
  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];

  // generate metadata
  const metadata = {
    title: seoContent.home.title,
    description: seoContent.home.description,
    openGraph: {
      title: seoContent.home.title,
      description: seoContent.home.description,
      images: [seoContent.home.shareImage, ...previousImages].filter(Boolean),
    },
  };

  return metadata;
}

export default function LandingPage() {
  return <LandingPageUI />;
}
