import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { MyContext } from "../../context/MyContext";
import Loader from "../loader/Loader";

const Course = () => {
  const navigate = useNavigate();
  const { loading, getProduct } = useContext(MyContext);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {loading && <Loader />}
      {/* Header */}
      <header className="bg-blue-900 text-white py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">
            Reliable Inclusive Skill Education Pvt. Ltd.
          </h1>
          <p className="text-lg">Fire and Safety Training and Courses</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 flex-grow">
        <h1 className="text-3xl font-semibold text-blue-800 text-center mb-3">
          Our Courses
        </h1>
        <div className="w-24 h-1 mx-auto mb-8 bg-yellow-500 rounded-full"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getProduct.map((item, index) => {
            const { Course_Name, Description, imageUrl } = item;
            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className=" mb-1">
                  <img
                    src={imageUrl}
                    className="transition-all hover:scale-105"
                    width="100%"
                    alt="course image"
                  />
                </div>
                <div className="p-4 text-center">
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">
                    {Course_Name}
                  </h4>
                  <p className="text-gray-600 mb-4 text-justify">
                    {Description}
                  </p>

                  <button
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md transition-all w-full cursor-pointer"
                    onClick={() => navigate("/contact")}
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};
export default Course;
