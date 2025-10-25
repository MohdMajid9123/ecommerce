import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MyContext } from "../../context/MyContext";
import { auth, db } from "../../firebase/FirebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import toast from "react-hot-toast";
import Loader from "../../components/loader/Loader";
import { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";

const Signup = () => {
  const { loading, setLoading } = useContext(MyContext);
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = async () => {
    const { name, email, password, role } = userData;

    if (!name || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      // Step 1: Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Step 2: Save user info in Firestore
      const userDoc = {
        uid: userCredential.user.uid,
        name,
        email,
        role,
        time: Timestamp.now(),
        date: new Date().toLocaleDateString("en-US", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
      };

      await addDoc(collection(db, "users"), userDoc);

      toast.success("Account created successfully!");
      setUserData({ name: "", email: "", password: "", role: "user" });

      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);

      let errorMessage = "Signup failed. Please try again.";
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "Email already in use";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password should be at least 6 characters";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address";
      }

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // enter key funtionality
  // const handleKeyDown = (e) => {
  //   e.preventDefault();
  //   if (e.key === "Enter") handleSignup();
  // };
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);
  return (
    <div
      className="flex justify-center items-center h-screen"
      data-aos="fade-right"
    >
      {loading && <Loader />}

      <div className="bg-pink-50 px-6 py-8 border border-pink-100 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-center text-2xl font-bold text-pink-500 mb-5">
          Create Account
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            name="name"
            value={userData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full bg-pink-50 border border-pink-200 px-3 py-2 rounded-md outline-none placeholder-pink-300"
            required
          />

          <input
            type="email"
            name="email"
            value={userData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full bg-pink-50 border border-pink-200 px-3 py-2 rounded-md outline-none placeholder-pink-300"
            required
          />

          <input
            type="password"
            name="password"
            value={userData.password}
            onChange={handleChange}
            // onKeyDown={handleKeyDown}
            placeholder="Password (min 6 characters)"
            className="w-full bg-pink-50 border border-pink-200 px-3 py-2 rounded-md outline-none placeholder-pink-300"
            required
            minLength={6}
          />

          <button
            onClick={handleSignup}
            disabled={loading}
            className={`cursor-pointer w-full bg-pink-500 text-white py-2 font-bold rounded-md transition ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-pink-600"
            }`}
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-pink-500 font-medium">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
