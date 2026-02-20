import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";

import {exhibitorPageData} from "@/data/exhibitorPageData"
import ExhibitorContent from "@/components/ExhibitorContent"

export default function Groupregistration() {
  return (
   <>
      <PageBanner data={pageBannerData} />
      <ExhibitorContent data ={exhibitorPageData} />
    </>
  );
}
