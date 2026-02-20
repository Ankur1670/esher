import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";

import {individualRegistrationData} from "@/data/individualRegistrationData"
import IndividualRegistrationContent from "@/components/IndividualRegistrationContent"

export default function Individualregistration() {
  return (
   <>
      <PageBanner data={pageBannerData} />
      <IndividualRegistrationContent data ={individualRegistrationData} />
    </>
  );
}
