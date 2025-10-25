import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { Navigation, Autoplay } from "swiper/modules";
import { slider } from "../../data";

const HoroSection = () => {
  return (
    <div className="w-full max-w-screen-xl mx-auto overflow-hidden">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 3000 }}
        loop
        className="w-full h-[250px] sm:h-[320px] md:h-[420px] lg:h-[500px]"
      >
        {slider.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="flex  w-full bg-white">
              <img
                src={item.img}
                alt={item.alt}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HoroSection;
