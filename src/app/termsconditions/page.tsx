import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";
import { termsConditionsData } from "@/data/termsConditionsData";
import TermsConditionsContent from "@/components/TermsConditionsContent";

export default function Terms() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <TermsConditionsContent data={termsConditionsData} />
    </>
  );
}
