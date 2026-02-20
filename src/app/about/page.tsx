import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";

import AboutIntro from "@/components/AboutIntro";
import { aboutSectionData } from "@/data/aboutSectionData";
export default function About() {
  return (
   <>
      <PageBanner data={pageBannerData} />
      <AboutIntro data={aboutSectionData} />
    </>
  );
}
