import { X } from "lucide-react";

const Sidebar = ({ active, setActive, sidebarOpen, setSidebarOpen }) => {
  const menu = [
    { key: "orders", label: "My Orders" },
    { key: "account", label: "Account Details" },
    { key: "profile", label: "Edit Profile" },
    { key: "password", label: "Change Password" },
    { key: "feedback", label: "Feedback" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-full w-72 bg-white z-50 transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0`}
      >
        {/* Mobile Header */}
        <div className="lg:hidden flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">My Account</h2>
          <button onClick={() => setSidebarOpen(false)}>
            <X />
          </button>
        </div>

        {/* Menu */}
        <div className="p-4 space-y-2">
          {menu.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                setActive(item.key);
                setSidebarOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition
                ${
                  active === item.key
                    ? "bg-gray-900 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
