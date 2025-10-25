import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { keyFeature } from "../../data";
import { useNavigate } from "react-router-dom";
const KeyFeatures = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);
  const navigate = useNavigate();
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <h1
          className="lg:text-2xl font-bold text-center text-indigo-700 mb-14 uppercase"
          data-aos="fade-up"
        >
          A Leader in Innovative Fire & Safety Training and Research
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {keyFeature.map((item) => {
            const { id, name, desc, src } = item;

            return (
              <div
                key={id}
                className="bg-blue-50 p-6 rounded-2xl border border-blue-200 shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center"
                data-aos="zoom-in"
              >
                <img src={src} alt="Courses Icon" className="w-16 h-16 mb-4" />

                <h2 className="text-xl  font-bold text-blue-900 mb-3">
                  {name}
                </h2>
                <p className="text-gray-700 mb-6 text-center">{desc}</p>
                <button
                  className=" cursor-pointer bg-indigo-500 hover:bg-indigo-700 text-white px-6 py-2 rounded-md transition-all"
                  onClick={() => navigate("/course")}
                >
                  Explore
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
