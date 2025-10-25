import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import safety from "../../assets/images/safety.jpg";
import { useNavigate } from "react-router-dom";

const AboutInstitute = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const navigate = useNavigate();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Text Content - Left Side */}
          <div className="lg:w-2/3" data-aos="fade-right">
            <h1 className="lg:text-2xl font-bold text-indigo-700 mb-6">
              Welcome to RISE – Reliable Inclusive Skill Education Pvt. Ltd.
            </h1>

            <div className="space-y-5 text-gray-700 text-base leading-relaxed">
              <p>
                At RISE, we believe that true empowerment comes through
                inclusive and high-quality skill development. Though newly
                established, we have quickly emerged as a trusted name in
                vocational training and professional education.
              </p>
              <h4>Our Commitment to Excellence</h4>
              <p>
                Excellence isn't just a goal—it's our standard. At RISE, we’re
                driven by a deep commitment to delivering the highest quality
                training through structured programs and real-world learning
                experiences. Every course is designed to meet industry demands
                and equip learners with relevant, job-ready skills.
              </p>
            </div>

            <button
              className="cursor-pointer mt-6 bg-indigo-500 hover:bg-indigo-700 text-white px-6 py-2 rounded-md transition-all"
              onClick={() => navigate("/about")}
            >
              Read More
            </button>
          </div>

          {/* Image - Right Side */}
          <div className="lg:w-1/3 w-full" data-aos="fade-left">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src={safety}
                alt="safety"
                className="w-full h-[400px] object-cover object-center hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutInstitute;
