import { useState } from "react";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";

import Sidebar from "../myaccountcomponents/Sidebar";
import AllOrders from "../myaccountcomponents/AllOrders";
import AccountDetails from "../myaccountcomponents/AccountDetails";
import Profile from "../myaccountcomponents/Profile";
import ChangePassword from "../myaccountcomponents/ChangePassword";
import Feedback from "../myaccountcomponents/Feedback";

const MyAccount = () => {
  const [active, setActive] = useState("orders");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (active) {
      case "orders":
        return <AllOrders />;
      case "account":
        return <AccountDetails />;
      case "profile":
        return <Profile />;
      case "password":
        return <ChangePassword />;
      case "feedback":
        return <Feedback />;
      default:
        return null;
    }
  };

  return (
    <>
      <Navbar />

      {/* ✅ navbar overlap fix */}
      <div className="pt-24 min-h-screen bg-gray-100">
        {/* Mobile Header */}
        <div className="lg:hidden px-4 mb-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="w-full py-3 bg-gray-900 text-white rounded-lg font-medium"
          >
            My Account Menu
          </button>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <Sidebar
            active={active}
            setActive={setActive}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />

          {/* Main Content */}
          <main className="flex-1 px-4 lg:px-8 pb-10">
            <div className="bg-white rounded-xl shadow-sm p-6">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default MyAccount;
