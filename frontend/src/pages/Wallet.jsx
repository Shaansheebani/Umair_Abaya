import React, { useEffect, useState } from "react";
// import CreateWallet from "./CreateWallet";

const USER_ID = "USER_123"; // 🔁 replace with real logged-in user id

const Wallet = () => {
  const [walletExists, setWalletExists] = useState(null);
  const [balance, setBalance] = useState(0);
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔍 Check if wallet exists
  const checkWallet = async () => {
    const API_URL = import.meta.env.VITE_API_URL;
    
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/wallet/me?userId=${USER_ID}`
      );

      if (res.status === 404) {
        setWalletExists(false);
        return;
      }

      const data = await res.json();
      setWalletExists(true);
      setBalance(data.balance || 0);
      setTransactions(data.transactions || []);
    } catch (err) {
      console.error("Wallet check failed", err);
      setWalletExists(false);
    }
  };

  // 🔄 Initial check + realtime polling
  useEffect(() => {
    checkWallet();

    const interval = setInterval(() => {
      if (walletExists) {
        checkWallet();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [walletExists]);

  // 📨 Send add-money request to admin
  const addMoneyRequest = async () => {
    if (!amount || amount <= 0) {
      alert("Enter valid amount");
      return;
    }

    try {
      setLoading(true);

      await fetch("http://localhost:5000/api/wallet/add-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: USER_ID,
          amount: Number(amount),
        }),
      });

      setAmount("");
      alert("Request sent to admin for approval");

      checkWallet(); // refresh to show pending txn
    } catch (err) {
      console.error(err);
      alert("Failed to send request");
    } finally {
      setLoading(false);
    }
  };

  // ⏳ Loading state
  if (walletExists === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading wallet...</p>
      </div>
    );
  }

  // 🚫 Wallet not activated
  if (!walletExists) {
    return <CreateWallet onWalletCreated={checkWallet} />;
  }

  // ✅ Wallet Activated UI
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        {/* Header */}
        <h2 className="text-2xl font-semibold text-center mb-6">
          💳 My Wallet
        </h2>

        {/* Balance Card */}
        <div className="bg-indigo-600 text-white rounded-xl p-5 text-center mb-6">
          <p className="text-sm opacity-90">Available Balance</p>
          <h1 className="text-3xl font-bold mt-1">
            ₹{balance.toFixed(2)}
          </h1>
        </div>

        {/* Add Money */}
        <div className="flex gap-3 mb-6">
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={addMoneyRequest}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 rounded-xl transition disabled:opacity-50"
          >
            {loading ? "Sending..." : "Add"}
          </button>
        </div>

        {/* Transactions */}
        <h3 className="font-semibold mb-3">Transactions</h3>

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {transactions.length === 0 ? (
            <p className="text-center text-gray-400">
              No transactions yet
            </p>
          ) : (
            transactions.map((t) => (
              <div
                key={t.id}
                className="flex justify-between items-center bg-gray-50 p-3 rounded-xl"
              >
                <div>
                  <p className="font-medium">
                    {t.type === "Credit"
                      ? "Wallet Top-up"
                      : "Payment"}
                  </p>
                  <p className="text-xs text-gray-400">{t.date}</p>

                  <span
                    className={`text-xs font-semibold ${
                      t.status === "Pending"
                        ? "text-yellow-600"
                        : t.status === "Approved"
                        ? "text-green-600"
                        : t.status === "Rejected"
                        ? "text-red-600"
                        : ""
                    }`}
                  >
                    {t.status}
                  </span>
                </div>

                <span
                  className={`font-semibold ${
                    t.type === "Credit"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {t.type === "Credit" ? "+" : "-"}₹{t.amount}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Wallet;