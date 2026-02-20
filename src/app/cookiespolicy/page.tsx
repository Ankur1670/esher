import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";
import { cookiePolicyData } from "@/data/cookiePolicyData";
import CookiePolicyContent from "@/components/CookiePolicyContent";

export default function Cookiespolicy() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <CookiePolicyContent data={cookiePolicyData} />
    </>
  );
}