import { addDoc, collection, Timestamp } from "firebase/firestore";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { MyContext } from "../../context/MyContext"; // MyContext import kiya
import { db } from "../../firebase/FirebaseConfig";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/loader/Loader";

const AddProductPage = () => {
  // MyContext se loading aur uploadImageToCloudinary ko access kiya
  const { loading, setLoading, uploadImageToCloudinary, getProductFun } =
    useContext(MyContext);
  const navigate = useNavigate();

  // State for course data
  const [product, setProduct] = useState({
    Course_Name: "",
    Description: "",
    imageUrl: "",
    time: Timestamp.now(),
    date: new Date().toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
  });

  // State for image file (jo user select karega)
  const [imageFile, setImageFile] = useState(null);

  // Handle text input changes
  const stateHandler = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  // Handle image file selection
  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImageFile(e.target.files[0]); // Pehli selected file ko store karo
    }
  };

  const submitFuntion = async () => {
    // Validation: duration aur target ko hata diya
    if (!product.Course_Name || !product.Description || !imageFile) {
      return toast.error("All Fields Including Image Are Required");
    }

    setLoading(true); // Main form submission loading start (yeh context se aa raha hai)

    try {
      // Step 1: Upload image to Cloudinary (Ab MyContext se call ho raha hai)
      const imageUrl = await uploadImageToCloudinary(imageFile);

      if (!imageUrl) {
        toast.error("Image upload failed. Course not added.");
        setLoading(false); // Stop loading if image upload failed
        return;
      }

      // Step 2: Save product data (including imageUrl) to Firestore
      const productDataToSave = {
        ...product,
        imageUrl: imageUrl, // Cloudinary se mila URL store kiya
        time: Timestamp.now(),
        date: new Date().toLocaleString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      };

      const collectData = collection(db, "course");
      await addDoc(collectData, productDataToSave);

      toast.success("Add Course Successfully");
      getProductFun();
      navigate("/admin-dashboard");
    } catch (error) {
      console.log("Error adding course with image:", error.message);
      toast.error("Course is not added. Error: " + error.message);
    } finally {
      setLoading(false); // Main form submission loading end (yeh context se aa raha hai)
    }
  };

  return (
    <div>
      <div className="flex justify-center items-center h-screen">
        {loading && <Loader />}
        {/* Login Form  */}
        <div className="login_Form bg-pink-50 p-3 border border-pink-100 rounded-xl shadow-md">
          {/* Top Heading  */}
          <div className="mb-5">
            <h2 className="text-center text-2xl font-bold text-pink-500 ">
              Add Course
            </h2>
          </div>

          {/* Course Name */}
          <label
            htmlFor="courseName"
            className="block text-sm font-medium text-pink-500 mb-1"
          >
            Course Name
          </label>
          <div className="mb-1">
            <input
              type="text"
              id="courseName"
              name="Course_Name"
              value={product.Course_Name}
              onChange={stateHandler}
              placeholder="Course Name"
              className="bg-pink-50 text-pink-300 border border-pink-200 p-1 w-96 rounded-md outline-none placeholder-pink-300"
            />
          </div>

          {/* Input for Image File */}
          <div className="mb-1">
            <label
              htmlFor="courseImage"
              className="block text-sm font-medium text-pink-500 mb-1"
            >
              Course Image
            </label>
            <input
              type="file"
              id="courseImage"
              accept="image/*" // Only accept image files
              onChange={handleImageChange}
              className="bg-pink-50 text-pink-300 border border-pink-200 p-1 w-full rounded-md outline-none file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-pink-100 file:text-pink-700 hover:file:bg-pink-200"
            />
            {imageFile && (
              <p className="text-pink-400 text-sm mt-1">
                Selected: {imageFile.name}
              </p>
            )}
          </div>
          {/* Description */}
          <label
            htmlFor="courseDesc"
            className="block text-sm font-medium text-pink-500 mb-1"
          >
            Course Desc
          </label>
          <div className="mb-1">
            <textarea
              type="text"
              id="courseDesc"
              name="Description"
              placeholder="Description"
              value={product.Description}
              rows="2"
              onChange={stateHandler}
              className="bg-pink-50 text-pink-300 border border-pink-200 p-1 w-96 rounded-md outline-none placeholder-pink-300"
            />
          </div>

          {/* Add Product Button  */}
          <div className="mb-3">
            <button
              type="button"
              onClick={submitFuntion}
              className="cursor-pointer bg-pink-500 hover:bg-pink-600 w-full text-white text-center py-2 font-bold rounded-md "
            >
              Add Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProductPage;
