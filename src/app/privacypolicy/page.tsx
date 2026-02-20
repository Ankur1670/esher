import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";
import { privacyPolicyData } from "@/data/privacyPolicyData";
import PrivacyPolicyContent from "@/components/PrivacyPolicyContent";

export default function PrivacyPolicy() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <PrivacyPolicyContent data={privacyPolicyData} />
    </>
  );
}