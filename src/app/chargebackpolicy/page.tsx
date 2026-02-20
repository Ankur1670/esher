import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";
import { chargebackPolicyData } from "@/data/chargebackPolicyData";
import ChargebackPolicyContent from "@/components/ChargebackPolicyContent";

export default function ChargebackPolicy() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <ChargebackPolicyContent data={chargebackPolicyData} />
    </>
  );
}
