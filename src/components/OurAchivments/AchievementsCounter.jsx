import React, { useState, useEffect } from "react";
import { achievements } from "../../data";
import AOS from "aos";
import "aos/dist/aos.css";

const AchievementsCounter = () => {
  const [counters, setCounters] = useState(
    achievements.map((a) => ({ ...a, current: 0 }))
  );

  useEffect(() => {
    AOS.init({ duration: 800 });

    const duration = 2000;
    const incrementTime = 30;
    const steps = duration / incrementTime;

    const intervals = achievements.map((item) => {
      const increment = item.end / steps;

      return setInterval(() => {
        setCounters((prev) =>
          prev.map((c) =>
            c.id === item.id && c.current < item.end
              ? { ...c, current: Math.ceil(c.current + increment) }
              : c
          )
        );
      }, incrementTime);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <div className="container mx-auto px-4" data-aos="fade-up">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
        Our Achievements
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {counters.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-6 text-center transition-transform hover:scale-105"
          >
            <div className="text-3xl md:text-4xl font-bold text-indigo-700 mb-2">
              {item.current}+
            </div>
            <p className="text-gray-600 text-sm">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementsCounter;
