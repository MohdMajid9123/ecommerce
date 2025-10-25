import { useEffect } from "react";
import { reasons } from "../../data";
import AOS from "aos";
import "aos/dist/aos.css";

const WhyWeStandOut = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4" data-aos="fade-up">
        <div className="text-center mb-10 md:mb-14" data-aos="fade-up">
          <h1 className=" lg:text-2xl font-extrabold text-blue-800 mb-2">
            WHY CHOOSE OUR RISE
          </h1>
          <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item) => {
            const { id, alt, description, src, title } = item;
            return (
              <div
                key={id}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start space-x-4"
                data-aos="fade-up"
                data-aos-delay={id * 100}
              >
                {/* Image Section */}
                <img src={src} alt={alt} className="w-12 h-12" />
                {/* Text Section */}
                <div>
                  <h2 className="font-bold text-blue-900 mb-2 first-letter:uppercase">
                    {title}
                  </h2>
                  <p className="text-gray-700 text-sm first-letter:uppercase text-justify ">
                    {description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition duration-300 font-medium">
            View All
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhyWeStandOut;
