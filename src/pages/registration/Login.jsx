import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MyContext } from "../../context/MyContext";
import toast from "react-hot-toast";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase/FirebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";
import Loader from "../../components/loader/Loader";
import { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";

const Login = () => {
  const { loading, setLoading, login } = useContext(MyContext);
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo({ ...userInfo, [name]: value });
  };

  const loginFunction = async () => {
    if (!userInfo.email || !userInfo.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      // Step 1: Sign in with Firebase
      await signInWithEmailAndPassword(auth, userInfo.email, userInfo.password);

      // Step 2: Get user data from Firestore
      const q = query(
        collection(db, "users"),
        where("email", "==", userInfo.email)
      );

      const querySnapshot = await getDocs(q);

      let userData = null;
      querySnapshot.forEach((doc) => {
        userData = doc.data();
      });

      if (!userData) {
        toast.error("User data not found");
        return;
      }

      // Step 3: Save to context (also saves to localStorage)
      login(userData);
      toast.success("Login successful");
      setUserInfo({ email: "", password: "" });

      // Step 4: Redirect
      switch (userData.role) {
        case "admin":
          navigate("/admin-dashboard");
          break;
        case "user":
          navigate("/user-dashboard");
          break;
        default:
          toast.error("Unknown user role");
      }
    } catch (error) {
      console.error("Login error:", error);

      switch (error.code) {
        case "auth/user-not-found":
          toast.error("User not found");
          break;
        case "auth/wrong-password":
          toast.error("Wrong password");
          break;
        case "auth/too-many-requests":
          toast.error("Too many attempts. Try again later.");
          break;
        default:
          toast.error("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);
  return (
    <div
      className="flex justify-center items-center h-screen"
      data-aos="fade-left"
    >
      {loading && <Loader />}

      <div className="login-form bg-pink-50 px-4 md:px-8 py-6 border border-pink-100 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-center text-2xl font-bold text-pink-500 mb-5">
          Login
        </h2>

        <div className="space-y-4">
          <input
            type="email"
            name="email"
            value={userInfo.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full bg-pink-50 border border-pink-200 px-3 py-2 rounded-md outline-none placeholder-pink-300"
            required
          />

          <input
            type="password"
            name="password"
            value={userInfo.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full bg-pink-50 border border-pink-200 px-3 py-2 rounded-md outline-none placeholder-pink-300"
            // required
            // onKeyDown={handleKeyDown}
          />

          <button
            onClick={loginFunction}
            disabled={loading}
            className={`cursor-pointer w-full bg-pink-500 text-white py-2 font-bold rounded-md transition ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-pink-600"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-pink-500 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
