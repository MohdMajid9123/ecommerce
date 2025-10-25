import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MyContext } from "../../context/MyContext";
import Loader from "../../components/loader/Loader"; // Correct path assuming components folder
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/FirebaseConfig";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { loading, setLoading, getProduct, getProductFun } =
    useContext(MyContext);

  const navigate = useNavigate();

  // delete funtion

  const deleteFun = async (id) => {
    setLoading(true);
    try {
      await deleteDoc(doc(db, "course", id));
      toast.success("course deleted successfully");
      getProductFun();
      setLoading(false);
    } catch (error) {
      console.log("course not deleted");
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="py-5 flex justify-between items-center">
        {/* text  */}
        <h1 className=" text-xl text-pink-300 font-bold">All Courses</h1>{" "}
        {/* Updated text */}
        {/* Add Product Button  */}
        <Link to={"/addproduct"}>
          <button className="cursor-pointer px-5 py-2 bg-pink-50 border border-pink-100 rounded-lg text-pink-500 hover:bg-pink-100 transition-all duration-200">
            Add Course
          </button>
        </Link>
      </div>

      <div className="flex justify-center relative top-20">
        {loading && <Loader />}
      </div>

      {/* table  */}
      <div className="w-full overflow-x-auto mb-5">
        {/* Check if getProduct has data before rendering table */}
        {getProduct && getProduct.length > 0 ? (
          <table className="w-full text-left border border-collapse sm:border-separate border-pink-100 text-pink-400">
            <tbody>
              <tr>
                <th
                  scope="col"
                  className="h-auto px-2 text-center text-md border-l first:border-l-0 border-pink-100 text-slate-700 bg-slate-100 font-bold fontPara"
                >
                  S.No.
                </th>
                <th
                  scope="col"
                  className="h-auto px-2 text-center text-md border-l first:border-l-0 border-pink-100 text-slate-700 bg-slate-100 font-bold fontPara"
                >
                  Image
                </th>
                <th
                  scope="col"
                  className="h-auto px-2 text-center text-md border-l first:border-l-0 border-pink-100 text-slate-700 bg-slate-100 font-bold fontPara"
                >
                  Course Name
                </th>

                <th
                  scope="col"
                  className="h-auto px-2 text-center text-md font-bold fontPara border-l first:border-l-0 border-pink-100 text-slate-700 bg-slate-100"
                >
                  Description
                </th>
                <th
                  scope="col"
                  className="h-auto px-2 text-center text-md font-bold fontPara border-l first:border-l-0 border-pink-100 text-slate-700 bg-slate-100"
                >
                  Date
                </th>
                <th
                  scope="col"
                  className="h-auto px-2 text-center text-md font-bold fontPara border-l first:border-l-0 border-pink-100 text-slate-700 bg-slate-100"
                >
                  Action (Edit)
                </th>
                <th
                  scope="col"
                  className="h-auto px-2 text-center text-md font-bold fontPara border-l first:border-l-0 border-pink-100 text-slate-700 bg-slate-100"
                >
                  Action (Delete)
                </th>
              </tr>
            </tbody>
            <tbody>
              {getProduct.map((item, index) => {
                const { Course_Name, Description, date, id, imageUrl } = item;
                return (
                  <tr key={id} className="text-pink-300">
                    {/* Using item.id for key */}
                    <td className="h-auto px-1 text-center text-md transition duration-300 border-t border-l first:border-l-0 border-pink-100 stroke-slate-500 text-slate-500 ">
                      {index + 1}
                    </td>
                    <td className="h-auto px-1 text-center text-md transition duration-300 border-t border-l first:border-l-0 border-pink-100 stroke-slate-500 text-slate-500 ">
                      {/* Image display */}
                      {imageUrl && (
                        <img
                          src={imageUrl}
                          alt="Course"
                          className="w-16 h-16 object-cover mx-auto rounded-md"
                        />
                      )}
                    </td>
                    <td className="h-auto px-1 text-center text-md transition duration-300 border-t border-l first:border-l-0 border-pink-100 stroke-slate-500 text-slate-500 first-letter:uppercase ">
                      {Course_Name}
                    </td>

                    {/* Duration and Target Audience data cells removed */}
                    <td className="h-auto px-1 wrap-anywhere text-md transition duration-300 border-t border-l first:border-l-0 border-pink-100 stroke-slate-500 text-slate-500 first-letter:uppercase ">
                      {Description.slice(0, 70) +
                        (Description.length > 70 ? "..." : "")}
                    </td>
                    <td className="h-auto px-1 text-center text-md transition duration-300 border-t border-l first:border-l-0 border-pink-100 stroke-slate-500 text-slate-500 first-letter:uppercase ">
                      {date}
                    </td>
                    <td
                      onClick={() => {
                        navigate(`/updateproduct/${id}`);
                      }}
                      className="h-auto px-1 text-center text-md transition duration-300 border-t border-l first:border-l-0 border-pink-100 stroke-slate-500 text-slate-500  cursor-pointer "
                    >
                      Edit
                    </td>
                    <td
                      onClick={() => deleteFun(id)}
                      className="h-auto px-1 text-center text-md transition duration-300 border-t border-l first:border-l-0 border-pink-100 stroke-slate-500 text-red-500 cursor-pointer "
                    >
                      Delete
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          // Message if no products are available
          <p className="text-center text-pink-400 text-lg mt-10">
            No courses available to display.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
