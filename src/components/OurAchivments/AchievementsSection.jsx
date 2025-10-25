import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import { recognitions } from "../../data";

const AchievementsSection = () => {
  return (
    <div className="container mx-auto px-4" data-aos="fade-up">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
        Recognition & Approvals
      </h2>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        breakpoints={{
          340: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
          1536: { slidesPerView: 5 },
        }}
        className="pb-10"
      >
        {recognitions.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="bg-white rounded-xl p-4 flex flex-col items-center justify-center text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="w-40 h-24 mb-4">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-sm text-gray-700 font-semibold">
                {item.text}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default AchievementsSection;
