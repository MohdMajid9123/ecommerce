import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MyContext } from "../../context/MyContext"; // MyContext import kiya
import { doc, getDoc, setDoc, Timestamp } from "firebase/firestore";
import toast from "react-hot-toast";
import { db } from "../../firebase";
import Loader from "../../components/loader/Loader";

const UpdateProductPage = () => {
  // MyContext se loading aur uploadImageToCloudinary ko access kiya
  const { loading, setLoading, getProductFun, uploadImageToCloudinary } =
    useContext(MyContext);

  // use navigate
  const navigate = useNavigate();
  // get id
  const { id } = useParams();
  console.log("get product id", id);

  // create state for product data including imageUrl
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

  // State for newly selected image file
  const [imageFile, setImageFile] = useState(null);
  // State for image preview (optional, for better UX)
  const [imagePreview, setImagePreview] = useState("");

  // handle the state
  const stateHandler = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  // Handle image file selection
  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file); // Nayi selected file ko store karo
      setImagePreview(URL.createObjectURL(file)); // Nayi file ka preview dikhao
    } else {
      setImageFile(null);
      setImagePreview(product.imageUrl); // Agar file unselect ho, toh existing URL ka preview dikhao
    }
  };

  // get single product function
  const getSingleProFun = async () => {
    setLoading(true);

    try {
      const productTemp = await getDoc(doc(db, "course", id));
      const productData = productTemp.data();

      setProduct({
        Course_Name: productData?.Course_Name,
        Description: productData?.Description,
        imageUrl: productData?.imageUrl || "", // Existing imageUrl load karo
        time: productData?.time,
        date: productData?.date,
      });

      setImagePreview(productData?.imageUrl || ""); // Existing image ka preview set karo
      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch product data.");
      setLoading(false);
    }
  };

  // update product function
  const updateProduct = async () => {
    setLoading(true);

    try {
      let finalImageUrl = product.imageUrl; // Default to existing image URL

      // Check if a new image file is selected
      if (imageFile) {
        // Step 1: Upload new image to Cloudinary
        const newImageUrl = await uploadImageToCloudinary(imageFile);

        if (!newImageUrl) {
          toast.error("New image upload failed. Product not updated.");
          setLoading(false);
          return;
        }
        finalImageUrl = newImageUrl; // Naya URL use karenge
      } else if (!product.imageUrl) {
        // Agar koi image nahi hai aur nayi bhi select nahi ki
        toast.error(
          "Image is required. Please upload an image or provide a valid URL."
        );
        setLoading(false);
        return;
      }

      // Basic validation for Course Name and Description (optional but good practice)
      if (!product.Course_Name || !product.Description) {
        toast.error(
          "Please fill all required fields (Course Name, Image, Description)."
        );
        setLoading(false);
        return;
      }

      // Step 2: Update product data (including potentially new imageUrl) in Firestore
      const updatedProductData = {
        ...product,
        imageUrl: finalImageUrl, // Final image URL (naya ya purana)
        time: Timestamp.now(), // Update timestamp if desired, or keep original
        date: new Date().toLocaleString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      };

      await setDoc(doc(db, "course", id), updatedProductData);
      toast.success("Product Updated Successfully");
      getProductFun(); // Refresh product list in dashboard
      setLoading(false);
      navigate("/admin-dashboard");
    } catch (error) {
      console.log("Error updating product:", error);
      toast.error("Failed to update product.");
      setLoading(false);
    }
  };

  useEffect(() => {
    getSingleProFun();
  }, [id]); // id ke change hone par dobara data fetch karein

  return (
    <div>
      <div className="flex justify-center items-center h-auto my-4">
        {loading && <Loader />}
        {/* Login Form  */}
        <div className="login_Form bg-pink-50 p-3 border border-pink-100 rounded-xl shadow-md">
          {/* Top Heading  */}
          <div className="mb-5">
            <h2 className="text-center text-2xl font-bold text-pink-500 ">
              Update Course
            </h2>
          </div>

          {/* Input One: Course Name */}
          <label
            htmlFor="courseName"
            className="block text-sm font-medium text-pink-500 mb-1"
          >
            Course Name
          </label>
          <div className="mb-1">
            <input
              type="text"
              name="Course_Name"
              id="courseName"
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
            {imagePreview && ( // Image preview section
              <div className="mt-2 w-32 h-32 overflow-hidden rounded-md border border-pink-200">
                <img
                  src={imagePreview}
                  alt="Course Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            {imageFile && (
              <p className="text-pink-400 text-sm mt-1">
                New file selected: {imageFile.name}
              </p>
            )}
            {!imagePreview && !imageFile && (
              <p className="text-red-500 text-xs mt-1">
                No image selected or loaded. Please upload one.
              </p>
            )}
          </div>
          {/* Input Two: Description */}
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

          {/* Update Product Button  */}

          <div className="mb-1">
            <button
              type="button"
              onClick={updateProduct}
              className="cursor-pointer bg-pink-500 hover:bg-pink-600 w-full text-white text-center py-1 font-bold rounded-md "
            >
              Update Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProductPage;
