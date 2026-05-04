import React, { useEffect, useState } from "react";
import axios from "axios";

const ApproveVendor = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingVendors = async () => {
    try {
      const res = await axios.get(`${API_URL}/user`);

      const pending = res.data.filter(
        (u) => u.userType === "pending_vendor" && u.isApproved === false
      );

      setVendors(pending);
    } catch (err) {
      console.error("Failed to fetch vendors", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingVendors();
  }, []);

  const approveVendor = async (id) => {
    try {
      await axios.put(`${API_URL}/user/admin/approve-vendor/${id}`);
      fetchPendingVendors(); // refresh list
    } catch (err) {
      console.error("Approval failed", err);
    }
  };

  if (loading) return <p>Loading vendors...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Approve Resellers</h2>

      {vendors.length === 0 ? (
        <p className="text-gray-500">No pending Resellers</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-left">Firm</th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Mobile</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((v) => (
                <tr key={v._id} className="border-t">
                  <td className="p-2">{v.firmName}</td>
                  <td className="p-2">{v.contactName}</td>
                  <td className="p-2">{v.mobile1}</td>
                  <td className="p-2">{v.email}</td>
                  <td className="p-2">
                    <button
                      onClick={() => approveVendor(v._id)}
                      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Approve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ApproveVendor;
