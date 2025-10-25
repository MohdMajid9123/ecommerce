import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css"; // react-tabs की डिफ़ॉल्ट CSS फ़ाइल
import OrderDetails from "../../components/admin/OrderDetails";
import ProductDetails from "../../components/admin/ProductDetails";
import UserDetails from "../../components/admin/UserDetails";
import { useContext } from "react";
import { MyContext } from "../../context/MyContext";

const AdminDashboard = () => {
  // get data by localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const { getProduct } = useContext(MyContext);
  return (
    <div>
      {/* Top */}
      <div className="top mb-5 px-5 mt-5">
        <div className=" bg-pink-50 py-5 border border-pink-100 rounded-lg">
          <h1 className=" text-center text-2xl font-bold text-pink-500">
            Admin Dashboard
          </h1>
        </div>
      </div>

      <div className="px-5">
        {/* Mid  */}
        <div className="mid mb-5">
          {/* main  */}
          <div className=" bg-pink-50 py-5 rounded-xl border border-pink-100">
            {/* image  */}
            <div className="flex justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/128/2202/2202112.png"
                alt="Admin Icon"
              />
            </div>
            {/* text  */}
            <div className="">
              <h1 className=" text-center text-lg text-pink-500">
                <span className=" font-bold">Name :</span> {user?.name}
              </h1>
              <h1 className=" text-center text-lg text-pink-500">
                <span className=" font-bold">Email :</span> {user?.email}
              </h1>
              <h1 className=" text-center text-lg text-pink-500">
                <span className=" font-bold">Role :</span> {user?.role}
              </h1>
              <h1 className=" text-center text-lg text-pink-500">
                <span className=" font-bold">Joined On :</span>
                {user?.date ? user.date.substring(0, 10) : "N/A"}{" "}
                {/* Add a check for user.date */}
              </h1>
            </div>
          </div>
        </div>

        {/* Bottom - Tabs Section */}

        <div className="w-full p-4 border border-gray-200 rounded-lg shadow-md">
          <Tabs className="flex flex-col w-full">
            <TabList className="flex flex-row border-b border-gray-200 mb-4 justify-around -mt-px">
              <Tab
                className="py-2 px-3 text-lg font-medium cursor-pointer text-gray-700 hover:bg-pink-100 rounded-t-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50"
                selectedClassName="border-b-2 border-pink-500 text-pink-600 font-bold" // Active tab style
              >
                Orders
              </Tab>
              <Tab
                className="py-2 px-3 text-lg font-medium cursor-pointer text-gray-700 hover:bg-pink-100 rounded-t-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50"
                selectedClassName="border-b-2 border-pink-500 text-pink-600 font-bold" // Active tab style
              >
                Products ({getProduct.length})
              </Tab>
              <Tab
                className="py-2 px-3 text-lg font-medium cursor-pointer text-gray-700 hover:bg-pink-100 rounded-t-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50"
                selectedClassName="border-b-2 border-pink-500 text-pink-600 font-bold" // Active tab style
              >
                Users
              </Tab>
            </TabList>
            {/* TabPanel content ke liye alag div ki zaroorat nahi, Tabs component ke andar hi handle hota hai */}
            {/* Agar TabPanel ko wrap karna ho, toh yeh div tab panels ka parent hoga */}
            <div className="mt-4">
              {/* Content ke liye top margin */}
              <TabPanel>
                <OrderDetails />
              </TabPanel>
              <TabPanel>
                <ProductDetails />
              </TabPanel>
              <TabPanel>
                <UserDetails />
              </TabPanel>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
