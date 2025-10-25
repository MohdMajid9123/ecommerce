import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { createContext, useState, useEffect } from "react";
import toast from "react-hot-toast"; // toast import kiya
import axios from "axios"; // axios import kiya
import { db } from "../firebase/FirebaseConfig";

const MyContext = createContext();

const MyContextProvider = ({ children }) => {
  // create loading state
  const [loading, setLoading] = useState(false);
  // get product by firestore
  const [getProduct, setGetProduct] = useState([]);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);
    getProductFun();
  }, []);

  const login = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // get product funtion
  const getProductFun = async () => {
    setLoading(true);

    try {
      // get product by firestore
      const q = query(collection(db, "course"), orderBy("time"));

      //
      const querySnapshot = await getDocs(q);

      const queryData = [];

      querySnapshot.forEach((doc) => {
        queryData.push({ ...doc.data(), id: doc.id });
      });

      if (queryData.length === 0) {
        toast.error("No Product found");
        setGetProduct([]);
        setLoading(false);
        return;
      }
      setGetProduct(queryData);
      toast.success("get product Data Successfully");
      setLoading(false);
    } catch (error) {
      console.log("get product error", error.message);
      toast.error("Failed to get product");
      setLoading(false);
    }
  };

  // New: Function to upload image to Cloudinary (moved from AddProductPage.jsx)
  const uploadImageToCloudinary = async (file) => {
    // Ye do values aapko Cloudinary dashboard se milengi
    const CLOUD_NAME = "dm9fynfdh"; // <-- Aapka Cloud Name
    const UPLOAD_PRESET = "my_image"; // <-- Aapka Upload Preset Name

    if (!file) return null;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);
    // Optional: Agar aapko Cloudinary mein 'images' folder mein upload karna hai,
    // aur aapne yeh setting upload preset mein nahi ki hai, toh is line ko uncomment karein:
    // formData.append("folder", "images");

    try {
      setLoading(true); // Context se loading control kiya ja raha hai
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData
      );
      toast.success("Image uploaded to Cloudinary!");
      return response.data.secure_url; // Cloudinary se mila image URL
    } catch (error) {
      console.error("Error uploading image to Cloudinary:", error);
      toast.error("Failed to upload image to Cloudinary.");
      return null;
    } finally {
      setLoading(false); // Loading OFF after image upload attempt
    }
  };

  return (
    <MyContext.Provider
      value={{
        loading,
        setLoading,
        user,
        login,
        logout,
        getProduct,
        getProductFun,
        uploadImageToCloudinary,
      }}
    >
      {children}
    </MyContext.Provider>
  );
};

export { MyContext, MyContextProvider };
