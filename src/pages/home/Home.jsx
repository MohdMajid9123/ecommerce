import AboutInstitute from "../../components/AboutInstitute/AboutInstitute";
import HeroSection from "../../components/heroSection/HeroSection";
import KeyFeatures from "../../components/keyFeatures/KeyFeatures";
import OurAchivments from "../../components/OurAchivments/OurAchivments";
import WhyWeStandOut from "../../components/WhyWeStandOut/WhyWeStandOut";
import Testimonial from "../../components/testimonial/Testimonial";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <KeyFeatures />
      <AboutInstitute />
      <OurAchivments />
      <WhyWeStandOut />
      <Testimonial />
    </>
  );
};

export default HomePage;
