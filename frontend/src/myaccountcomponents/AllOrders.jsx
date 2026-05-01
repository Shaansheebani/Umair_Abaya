import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Eye, XCircle } from "lucide-react";
import logo from "../assets/logo.png"
import { useSelector } from "react-redux";


/* ================= MODAL ================= */
const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div
                className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg p-6 relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-black"
                >
                    ✕
                </button>
                {children}
            </div>
        </div>
    );
};

const AllOrders = () => {
    const API_URL = import.meta.env.VITE_API_URL;

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [cancelOrderId, setCancelOrderId] = useState(null);
    const [cancelReason, setCancelReason] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [dateFilter, setDateFilter] = useState("all");
    const printRef = useRef();
    const { user } = useSelector((state) => state.auth);
    const [currentPage, setCurrentPage] = useState(1);
    const ORDERS_PER_PAGE = 5;


    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    const userId = loggedInUser?._id;
    const token = loggedInUser?.token;

    /* ================= FETCH ORDERS ================= */
    const fetchOrders = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/order`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            const allOrders = res.data.orders || [];
            const userOrders = allOrders.filter(
                (o) =>
                    o.user === userId ||
                    o.vendor === userId ||
                    o.user?._id === userId ||
                    o.vendor?._id === userId
            );
            setOrders(userOrders);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) fetchOrders();
        else setLoading(false);
    }, [userId]);

    /* ================= PRINT ================= */
    const handlePrint = () => {
        const printContent = printRef.current.innerHTML;
        const logoUrl = new URL("../assets/logo.png", import.meta.url).href;

        const win = window.open("", "", "width=900,height=650");

        win.document.write(`
    <html>
      <head>
        <title>Invoice</title>

        <style>
          @page {
            size: A4;
            margin: 20mm;
          }

          body {
            font-family: Arial, Helvetica, sans-serif;
            font-size: 13px;
            color: #111;
          }

          /* HEADER */
          .flex.items-center.justify-between {
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            margin-bottom: 16px;
          }

          .flex.items-center.justify-between img {
            height: 60px;
            max-width: 140px;
            object-fit: contain;
          }

          h1 {
            font-size: 22px;
            margin: 0;
          }

          /* TABLE */
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 14px;
          }

          th, td {
            border: 1px solid #000;
            padding: 8px;
            font-size: 13px;
          }

          th {
            background: #f2f2f2;
            text-transform: uppercase;
            font-weight: 600;
          }

          tfoot td {
            font-weight: bold;
          }

          /* FOOTER */
          .invoice-footer {
            margin-top: 40px;
            padding-top: 12px;
            border-top: 1px solid #ccc;
            text-align: center;
            font-size: 12px;
            color: #444;
          }

          .invoice-footer .company-address {
            margin-bottom: 6px;
            font-weight: 500;
          }

          .invoice-footer .thank-you {
            margin-top: 10px;
            font-weight: bold;
          }

          .invoice-footer .generated {
            font-size: 11px;
            color: #666;
            margin-top: 6px;
          }

          /* HIDE BUTTONS */
          button {
            display: none !important;
          }
        </style>
      </head>

      <body>
        ${printContent.replace(
            /<img[^>]+src="[^"]*"[^>]*>/,
            `<img src="${logoUrl}" />`
        )}

        <div class="invoice-footer">
          <div class="company-address">
            Umair Abaya, 3rd Floor, 2170, Matia Mahal Kalyan Pura , Main Bazar, 
            </br> Turkman Gate, Nera Masid , Delhi, Madhya Pradesh
          </div>

          <div class="thank-you">
            Thank you for your business!
          </div>

          <div class="generated">
            This is a computer generated invoice.
          </div>
        </div>
      </body>
    </html>
  `);

        win.document.close();
        win.focus();
        win.print();
    };




    const confirmCancelOrder = async () => {
        try {
            await axios.put(
                `${import.meta.env.VITE_API_URL}/order/${cancelOrderId}/cancel`,
                { reason: cancelReason },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            setShowCancelModal(false);
            setCancelReason("");
            setCancelOrderId(null);

            fetchOrders(); // refresh list
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [dateFilter]);

    if (loading) return <p>Loading orders...</p>;
    const filteredOrders = orders.filter((order) => {
        if (dateFilter === "all") return true;

        const orderDate = new Date(order.createdAt);
        const now = new Date();

        if (dateFilter === "today") {
            const start = new Date();
            start.setHours(0, 0, 0, 0);
            const end = new Date();
            end.setHours(23, 59, 59, 999);
            return orderDate >= start && orderDate <= end;
        }

        if (dateFilter === "week") {
            const start = new Date();
            start.setDate(start.getDate() - 6);
            start.setHours(0, 0, 0, 0);
            return orderDate >= start && orderDate <= now;
        }

        if (dateFilter === "month") {
            const start = new Date();
            start.setMonth(start.getMonth() - 1);
            start.setHours(0, 0, 0, 0);
            return orderDate >= start && orderDate <= now;
        }

        return true;
    });

    const totalPages = Math.ceil(filteredOrders.length / ORDERS_PER_PAGE);
    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * ORDERS_PER_PAGE,
        currentPage * ORDERS_PER_PAGE
    );


    return (
        <>
            <h2 className="text-2xl font-bold mb-4">My Orders</h2>

            {/* ================= DATE FILTER ================= */}
            <div className="flex items-center gap-4 mb-6">
                <label className="text-sm font-medium text-gray-600">
                    Filter:
                </label>

                <select
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="border border-gray-200 rounded px-3 py-1.5 text-sm"
                >
                    <option value="all">All Orders</option>
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">Last Month</option>
                </select>
            </div>

            {/* ================= ORDERS LIST================= */}
            <div className="space-y-4">
                {filteredOrders.length === 0 && (
                    <p className="text-center text-gray-500">
                        No orders found for selected date range
                    </p>
                )}
                {paginatedOrders.map((order) => {
                    const isCancelable = ["pending", "processing"].includes(order.status);
                    return (
                        <div
                            key={order._id}
                            className="border border-gray-200 rounded-lg shadow-sm bg-white p-4"
                        >
                            {/* TOP BAR */}
                            <div className="flex flex-wrap justify-between items-center border-b pb-3 mb-3">
                                <div className="text-sm text-gray-600 space-y-1">
                                    <p>
                                        <strong>Order #</strong> {order._id.slice(-6)}
                                    </p>

                                    <p>
                                        <strong>Order Placed:</strong>{" "}
                                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                        <br />
                                        {new Date(order.createdAt).toLocaleTimeString("en-IN", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: true,
                                        })}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="text-sm">
                                        <strong>Status:</strong>{" "}
                                        <span className="capitalize">{order.status}</span>
                                    </p>

                                    <p className="font-semibold text-lg">
                                        ₹{
                                            order.totalPriceAfterDiscount > 0
                                                ? order.totalPriceAfterDiscount
                                                : order.totalPrice
                                        }
                                    </p>
                                </div>
                            </div>

                            {/* ITEMS PREVIEW */}
                            <div className="space-y-2">
                                {order.orderItems.slice(0, 2).map((item, i) => (
                                    <div
                                        key={i}
                                        className="flex justify-between text-sm text-gray-700"
                                    >
                                        <span>
                                            {item.productName} × {item.quantity}
                                        </span>
                                        <span>
                                            ₹{
                                                item.discountPercentage > 0
                                                    ? item.priceAfterDiscount
                                                    : item.price
                                            }
                                        </span>

                                    </div>
                                ))}

                                {order.orderItems.length > 2 && (
                                    <p className="text-xs text-gray-500">
                                        + {order.orderItems.length - 2} more items
                                    </p>
                                )}
                            </div>

                            {/* ACTIONS */}
                            <div className="flex flex-wrap justify-between items-center mt-4 gap-3">
                                <button
                                    onClick={() => {
                                        setSelectedOrder(order);
                                        setShowDetailsModal(true);
                                    }}
                                    className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full flex items-center gap-1"
                                >
                                    <Eye size={16} /> View Details
                                </button>

                                {isCancelable && (
                                    <button
                                        onClick={() => {
                                            setCancelOrderId(order._id);
                                            setShowCancelModal(true);
                                        }}
                                        className="px-4 py-1.5 bg-red-50 text-red-600 rounded-full flex items-center gap-1"
                                    >
                                        <XCircle size={16} /> Cancel Order
                                    </button>

                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-6">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => p - 1)}
                        className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50"
                    >
                        Prev
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-3 py-1 border border-gray-300 rounded ${currentPage === i + 1
                                ? "bg-black text-white"
                                : "bg-white"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => p + 1)}
                        className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}


            {/* ================= DETAILS MODAL ================= */}
            <Modal
                isOpen={showDetailsModal}
                onClose={() => {
                    setShowDetailsModal(false);
                    setSelectedOrder(null);
                }}
            >
                {selectedOrder && (
                    <div ref={printRef} className="space-y-6">

                        {/* LOGO */}
                        <div className="flex items-center justify-between border-b pb-4">
                            <div>
                                <h1 className="text-2xl font-bold">Umair Abaya</h1>
                            </div>
                            <img
                                src={logo}
                                alt="Umair Abaya"
                                className="h-14 w-auto object-contain"
                                style={{ maxWidth: "120px" }}
                            />
                        </div>

                        {/* SUMMARY */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p><strong>Order ID:</strong> #{selectedOrder._id.slice(-6)}</p>
                                <p><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                                <p><strong>Status:</strong> {selectedOrder.status}</p>
                                <p><strong>Payment:</strong> {selectedOrder.paymentStatus}</p>
                            </div>
                            <div>
                                <p>
                                    <strong>Total:</strong> ₹{
                                        selectedOrder.totalPriceAfterDiscount > 0
                                            ? selectedOrder.totalPriceAfterDiscount
                                            : selectedOrder.totalPrice
                                    }
                                </p>
                                <p><strong>Paid:</strong> ₹{selectedOrder.paidAmount || 0}</p>
                                <p className="text-red-600">
                                    <strong>Due:</strong>{" "}
                                    ₹{selectedOrder.dueAmount ??
                                        (selectedOrder.totalPriceAfterDiscount ?? selectedOrder.totalPrice) -
                                        (selectedOrder.paidAmount || 0)}
                                </p>
                            </div>
                        </div>


                        {/* ================= DELIVERY ADDRESS ================= */}

                        <div className="border border-gray-300 rounded-lg mt-0 p-4">
                            <h3 className="font-medium font-bold text-gray">
                                Ship To:
                            </h3>

                            <p className="font-medium text-gray-700">
                                {user?.firmName || "—"}
                            </p>

                            <p className="font-medium text-gray-700">
                                {user?.mobile1 || "—"}
                            </p>
                            <p className="font-medium text-gray-700">
                                {selectedOrder?.shippingAddress?.address || user?.address || "—"}
                            </p>

                            <p className="text-sm text-gray-700">
                                {selectedOrder?.shippingAddress?.city || user?.city || ""}
                                {selectedOrder?.shippingAddress?.state
                                    ? `, ${selectedOrder.shippingAddress.state}`
                                    : user?.state
                                        ? `, ${user.state}`
                                        : ""}
                                {(selectedOrder?.shippingAddress?.zipCode || user?.pincode) && (
                                    <span className="font-semibold">
                                        {" - "}
                                        {selectedOrder?.shippingAddress?.zipCode || user?.pincode}
                                    </span>
                                )}
                            </p>
                        </div>



                        {/* ITEMS */}
                        {/* ================= ORDER ITEMS ================= */}
                        <div className="mt-6">
                            <h3 className="text-lg font-semibold mb-3 border-b border-gray-300 pb-2">
                                Order Items
                            </h3>

                            <div className="overflow-x-auto">
                                <table className="w-full text-sm border border-gray-300">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="px-3 py-2 text-left">Product</th>
                                            <th className="px-3 py-2 text-center">Size</th>
                                            <th className="px-3 py-2 text-center">Qty</th>
                                            <th className="px-3 py-2 text-right">Price</th>
                                            <th className="px-3 py-2 text-right">Discount</th>
                                            <th className="px-3 py-2 text-right">Final Price</th>
                                            <th className="px-3 py-2 text-right">Total</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {selectedOrder.orderItems.map((item, index) => {
                                            const discount = Number(item.discountName?.discount) || 0;

                                            const unitFinalPrice =
                                                discount > 0
                                                    ? item.price - (item.price * discount) / 100
                                                    : item.price;

                                            const total =
                                                discount > 0
                                                    ? unitFinalPrice * item.quantity
                                                    : item.price * item.quantity;

                                            return (
                                                <tr key={index} className="hover:bg-gray-50 transition">
                                                    {/* PRODUCT */}
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-3">
                                                            {item.productImage && (
                                                                <img
                                                                    src={item.productImage}
                                                                    alt={item.productName}
                                                                    className="w-12 h-14 object-cover rounded border"
                                                                />
                                                            )}
                                                            <div>
                                                                <p className="font-medium text-gray-800">
                                                                    {item.productName}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td><p className="font-medium text-center">
                                                        {item.size}
                                                    </p></td>

                                                    {/* QTY */}
                                                    <td className="text-center font-medium">
                                                        {item.quantity}
                                                    </td>

                                                    {/* ORIGINAL PRICE */}
                                                    <td className="text-center">
                                                        ₹{item.price.toFixed(2)}
                                                    </td>

                                                    {/* DISCOUNT */}
                                                    <td className="text-center">
                                                        {discount > 0 ? (
                                                            <span className="text-green-600 font-semibold">
                                                                −{discount}%
                                                            </span>
                                                        ) : (
                                                            <span className="text-gray-400">—</span>
                                                        )}
                                                    </td>

                                                    {/* FINAL PRICE */}
                                                    <td className="text-center font-medium">
                                                        ₹{unitFinalPrice.toFixed(2)}
                                                    </td>

                                                    {/* TOTAL */}
                                                    <td className="text-right font-semibold text-gray-900">
                                                        ₹{total.toFixed(2)}
                                                    </td>
                                                </tr>
                                            );
                                        })}

                                    </tbody>

                                    {/* FOOTER TOTAL */}
                                    <tfoot className="bg-gray-50">
                                        <tr>
                                            <td colSpan="6" className="border border-gray-300 px-3 py-2 text-right font-semibold">
                                                Grand Total
                                            </td>
                                            <td className="border border-gray-300 px-3 py-2 text-right font-bold">
                                                ₹{
                                                    selectedOrder.orderItems
                                                        .reduce((sum, item) => {
                                                            const discount = Number(item.discountName?.discount) || 0;

                                                            const unitFinalPrice =
                                                                discount > 0
                                                                    ? item.price - (item.price * discount) / 100
                                                                    : item.price;

                                                            return sum + unitFinalPrice * item.quantity;
                                                        }, 0)
                                                        .toFixed(2)
                                                }
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>


                        {/* CANCEL REASON */}
                        {selectedOrder.cancellationReason && (
                            <p className="text-red-600">
                                <strong>Cancel Reason:</strong> {selectedOrder.cancellationReason}
                            </p>
                        )}

                        {/* PRINT */}
                        <div className="flex justify-end">
                            <button
                                onClick={handlePrint}
                                className="px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                            >
                                🖨 Print Invoice
                            </button>
                        </div>
                    </div>
                )}
            </Modal>

            {/* ================= CANCEL ORDER MODAL (FIXED) ================= */}
            <Modal
                isOpen={showCancelModal}
                onClose={() => {
                    setShowCancelModal(false);
                    setCancelReason("");
                    setCancelOrderId(null);
                }}
            >
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-red-600">
                        Cancel Order
                    </h2>

                    <p className="text-sm text-gray-600">
                        Are you sure you want to cancel this order?
                    </p>

                    <textarea
                        value={cancelReason}
                        onChange={(e) => setCancelReason(e.target.value)}
                        placeholder="Reason for cancellation (optional)"
                        className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-red-400"
                        rows={4}
                    />

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            onClick={() => setShowCancelModal(false)}
                            className="px-4 py-2 border rounded"
                        >
                            No
                        </button>

                        <button
                            onClick={confirmCancelOrder}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                        >
                            Yes, Cancel Order
                        </button>
                    </div>
                </div>
            </Modal>

        </>
    );
};

export default AllOrders;
