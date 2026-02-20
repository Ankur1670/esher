import PageBanner from "@/components/PageBanner";
import { pageBannerData } from "@/data/pageBannerData";

import {hotelTravelData} from "@/data/hotelTravelData"
import HotelTravelContent from "@/components/HotelTravelContent"

export default function Hoteltravel() {
  return (
   <>
      <PageBanner data={pageBannerData} />
      <HotelTravelContent data ={hotelTravelData} />
    </>
  );
}
