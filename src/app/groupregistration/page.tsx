import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";

import {groupRegistrationData} from "@/data/groupRegistrationData"
import GroupRegistrationContent from "@/components/GroupRegistrationContent"

export default function Exhibitors() {
  return (
   <>
      <PageBanner data={pageBannerData} />
      <GroupRegistrationContent data ={groupRegistrationData} />
    </>
  );
}
