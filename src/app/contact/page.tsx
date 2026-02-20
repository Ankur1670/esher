import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";

import {contactPageData} from "@/data/contactPageData"
import ContactContent from "@/components/ContactContent"

export default function Contact() {
  return (
   <>
      <PageBanner data={pageBannerData} />
      <ContactContent data ={contactPageData} />
    </>
  );
}
