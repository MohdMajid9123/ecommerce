import React from "react";
import AchievementsCounter from "./AchievementsCounter";
import AchievementsSection from "./AchievementsSection";
// import bg1 from "../../assets/images/1.jpg";
// import bg1 from '../../assets/images/'

const OurAchivments = () => {
  return (
    <div
      className="relative bg-fixed bg-cover bg-center"
      style={{
        // backgroundImage: `url(${bg1})`,
        backgroundSize: "cover",
        minHeight: "100vh",
        backgroundBlendMode: "overlay",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
      }}
    >
      {/* Content */}
      <div className="relative z-10 py-16 space-y-20">
        <AchievementsCounter />
        <AchievementsSection />
      </div>
    </div>
  );
};

export default OurAchivments;
