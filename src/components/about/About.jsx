import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import safety from "../../assets/images/about_image.jpg";
import { useNavigate } from "react-router-dom";
// import right_arrow from "../../assets/images/right-arrow.png";

const About = () => {
  useEffect(() => {
    // Initialize AOS only once when the component mounts
    AOS.init({
      duration: 800, // global duration for animations
      once: true, // animate only once
      easing: "ease-in-out", // default easing for animations
      // Add other global AOS settings here if needed
    });
    // Optional: Refresh AOS if content changes dynamically after initial load
    // AOS.refresh();
  }, []);
  // navigation
  const navigate = useNavigate();
  return (
    <section
      className="py-16 md:py-20 bg-white"
      aria-labelledby="about-rise-heading"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-14" data-aos="fade-up">
          <h2
            id="about-rise-heading"
            className="text-3xl md:text-4xl font-extrabold text-blue-800 mb-2"
          >
            About <span className="text-indigo-600">RISE</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
        </div>
        {/* Content Layout */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-16">
          {/* Image Section */}
          <div className="md:w-1/2" data-aos="fade-right" data-aos-delay="100">
            <img
              src={safety}
              alt="People collaborating and learning, symbolizing skill development and safety training at RISE."
              className="w-full h-[500px] sm:h-[300px] md:h-[400px] lg:h-[600px] object-cover object-center 
                         rounded-xl shadow-lg 
                         transform transition-transform duration-700 hover:scale-[1.02]" // Enhanced hover effect
              loading="lazy"
            />
          </div>

          {/* Text Content Section */}
          <div className="md:w-1/2" data-aos="fade-left" data-aos-delay="200">
            <h3 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">
              Our Journey: Empowering Futures
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              At RISE (Reliable Inclusive Skill Education Pvt. Ltd.)*, we
              believe that true empowerment comes through inclusive and
              high-quality skill development. Though newly established, we have
              quickly emerged as a trusted name in vocational training and
              professional education.
            </p>
            <h4 className="text-xl md:text-2xl font-semibold text-blue-700 mb-3 mt-6">
              Our Commitment to Excellence
            </h4>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Excellence isn't just a goal—it's our standard. We are driven by a
              deep commitment to delivering the highest quality training through
              structured programs and real-world learning experiences. Every
              course is designed to meet industry demands and equip learners
              with relevant, job-ready skills.
            </p>
            <h4 className="text-xl md:text-2xl font-semibold text-blue-700 mb-3 mt-6">
              Skilled Team of Professionals
            </h4>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Our strength lies in our qualified and dedicated team of
              professionals. Each stream at RISE is led by experienced trainers
              and domain experts who are passionate about nurturing talent and
              building futures. Their commitment ensures every student receives
              focused attention, hands-on learning, and ongoing mentorship.
            </p>
            <h4 className="text-xl md:text-2xl font-semibold text-blue-700 mb-3 mt-6">
              Rapid Growth, Real Impact
            </h4>
            <p className="text-gray-700 mb-4 leading-relaxed">
              In a short span since our inception, RISE has already trained 200+
              students across various disciplines. More importantly, over 90% of
              our trainees have successfully secured placements in reputed
              organizations—a testament to our practical approach, strong
              industry connections, and the trust employers place in our
              students.
            </p>
            <h4 className="text-xl md:text-2xl font-semibold text-blue-700 mb-3 mt-6">
              Why Choose RISE?
            </h4>
            <ul className="list-none space-y-2 text-gray-700 mb-6">
              {" "}
              {/* Using ul for lists */}
              <li className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✔</span>{" "}
                Industry-aligned curriculum
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✔</span> Expert
                trainers for each domain
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✔</span> Practical,
                hands-on training
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✔</span> Strong
                placement support
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✔</span> Focus on
                inclusive and accessible education
              </li>
            </ul>
            <h3 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4 mt-8">
              Join the RISE Movement
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Whether you’re a student seeking the right start, a professional
              looking to upskill, or an organization looking for skilled
              talent—RISE is your partner in growth. Step into a future of
              possibilities with Reliable Inclusive Skill Education Pvt. Ltd.
            </p>
            <br />

            <p className="flex">
              {/* <img src={right_arrow} className="w-4" alt="" /> */}
              Together, let’s
              <button onClick={() => navigate("/contact")}>
                <span className="cursor-pointer font-extrabold text-indigo-600 pl-2">
                  RISE
                </span>
                .
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
