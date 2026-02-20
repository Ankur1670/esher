import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";

import RegistrationContent from "@/components/RegistrationContent";
import { registrationPageData } from "@/data/registrationPageData";
export default function Registration() {
  return (
   <>
      <PageBanner data={pageBannerData} />
<RegistrationContent data={registrationPageData} />
    </>
  );
}
