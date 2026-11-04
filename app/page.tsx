import BannerCarousel from "@/components/home/BannerCarousel";
import Achiever from "@/components/home/Achiever";
import Collaborations from "@/components/home/Collaborations";
import TrainersSection from "@/components/home/TrainersSection";
import HomeMentorsSection from "@/components/home/HomeMentorsSection";

export default function HomePage() {
  return (
    <>
      <BannerCarousel />
      <TrainersSection />
      <HomeMentorsSection />
      <Collaborations />
    </>
  );
}
