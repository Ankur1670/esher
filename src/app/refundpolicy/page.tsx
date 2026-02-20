import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";
import { refundPolicyData } from "@/data/refundPolicyData";
import RefundPolicyContent from "@/components/RefundPolicyContent";

export default function RefundPolicy() {
  return (
    <>
      <PageBanner data={pageBannerData} />
      <RefundPolicyContent data={refundPolicyData} />
    </>
  );
}
