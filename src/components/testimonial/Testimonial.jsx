import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import AOS from "aos";
import "aos/dist/aos.css";
import { testimonials } from "../../data";

const Testimonial = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="py-16 bg-gray-50" data-aos="fade-up">
      <div className="container mx-auto px-4">
        {/* Heading and Subheading */}

        <div className="text-center" data-aos="fade-up">
          <h1 className=" lg:text-2xl font-extrabold text-blue-800 mb-2">
            TESTIMONIALS
          </h1>
        </div>
        <p className="text-center text-gray-600 mb-4">
          Hear from our students and partners about their experience with RISE
        </p>
        <div className="w-24 h-1 mb-6 bg-yellow-500 mx-auto rounded-full"></div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.map((item) => {
            const { id, img, name, post, alt, text } = item;
            return (
              <SwiperSlide key={id}>
                <div
                  className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full relative"
                  data-aos="fade-up"
                >
                  {/* Image Section */}
                  <img
                    src={img}
                    alt={alt}
                    className="rounded-full object-cover mb-4 shadow-sm]"
                    style={{ width: "40px", height: "40px" }}
                    loading="lazy"
                  />
                  <p className="text-gray-600 mb-6 text-justify">{text}</p>
                  <h4 className="font-semibold text-orange-500">{name}</h4>
                  <p className="text-sm text-gray-500">{post}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonial;
