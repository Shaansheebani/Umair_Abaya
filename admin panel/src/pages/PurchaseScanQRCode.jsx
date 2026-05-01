import { useRef, useState, useEffect } from "react";
import {
  QrCode,
  Camera,
  AlertCircle,
  CheckCircle,
  Loader2,
  X,
  Scan,
  ShoppingCart,
  Keyboard,
} from "lucide-react";
import axios from "axios";
import { BrowserMultiFormatReader } from "@zxing/library";

const PurchaseScanQRCode = () => {
  const videoRef = useRef(null);
  const codeReaderRef = useRef(null);

  const [product, setProduct] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState(null);
  const [barcode, setBarcode] = useState("");
  const [loading, setLoading] = useState(false);
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showAddToCartModal, setShowAddToCartModal] = useState(false);
  const [scannedProduct, setScannedProduct] = useState(null);
  const [cartQuantity, setCartQuantity] = useState("1");
  const [cartQuantityError, setCartQuantityError] = useState(null);
  const [cartLoading, setCartLoading] = useState(false);
  const [manualBarcode, setManualBarcode] = useState("");
  const [scanTimeout, setScanTimeout] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    codeReaderRef.current = new BrowserMultiFormatReader();
    return () => codeReaderRef.current?.reset();
  }, []);

  const getProductByBarcode = async (barcode) => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/purchase/barcode/${barcode}`
      );
      return res.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "Product not found");
    }
  };

  const addToCart = async (barcode, quantity) => {
    setCartLoading(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/cart/addByBarcode`, {
        barcode,
        quantity,
      });

      setShowAddToCartModal(false);
      setScannedProduct(null);
      setCartQuantity("1");
      setManualBarcode(""); // ✅ RESET MANUAL INPUT
      setError(null);
      setSuccessMessage("Product added to cart successfully!");
      setScanning(false); // prevent auto-scan restart

      // ⏳ SMALL DELAY + PAGE REFRESH
      setTimeout(() => {
        window.location.reload();
      }, 400);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to add product to cart"
      );
    } finally {
      setCartLoading(false);
    }
  };

  useEffect(() => {
    if (!scanning || !videoRef.current) return;

    let timeoutId = null;

    const scanStart = async () => {
      try {
        const devices = await codeReaderRef.current.listVideoInputDevices();
        const backCam =
          devices.find((d) => d.label.toLowerCase().includes("back")) ||
          devices[0];

        codeReaderRef.current.decodeFromVideoDevice(
          backCam.deviceId,
          videoRef.current,
          (result, err) => {
            if (result) {
              const code = result.getText().trim();
              setBarcode(code);
              handleScannedProduct(code);
              codeReaderRef.current.reset();
              clearTimeout(timeoutId);
            }
            if (err && err.name !== "NotFoundException") console.warn(err);
          }
        );

        timeoutId = setTimeout(() => {
          setScanTimeout(true);
          setScanning(false);
          codeReaderRef.current.reset();
          setError("Scanning timed out!");
        }, 30000);
      } catch {
        setError("Camera access blocked!");
        setScanning(false);
      }
    };

    scanStart();
    return () => codeReaderRef.current.reset();
  }, [scanning]);


  const handleScannedProduct = async (code) => {
    setError(null);
    setLoading(true);

    try {
      setBarcode(code); // ✅ REQUIRED for manual add-to-cart to work

      const data = await getProductByBarcode(code);

      setScannedProduct(data?.product ?? data?.data ?? data);
      setShowAddToCartModal(true);
      setScanning(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const startScanning = () => {
    setScanTimeout(false);
    setSuccessMessage("");
    setShowAddToCartModal(false);
    setError(null);
    setScanning(true);
  };

  const stopScanning = () => {
    codeReaderRef.current.reset();
    setScanning(false);
  };

  const handleQuantityChange = (value) => {
    setCartQuantity(value);
    const q = Number(value);

    if (!value) setCartQuantityError("Required");
    else if (q < 1) setCartQuantityError("Invalid");
    else if (scannedProduct && q > scannedProduct.stock)
      setCartQuantityError(`Only ${scannedProduct.stock} left`);
    else setCartQuantityError(null);
  };

  const closeAddToCartModal = () => {
    setShowAddToCartModal(false);
    setCartQuantity("1");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <QrCode className="h-8 w-8" />
              <h1 className="text-2xl font-bold">Purchase Scanner</h1>
            </div>

            {scanning && (
              <button
                onClick={stopScanning}
                className="p-2 rounded-full bg-white/20 hover:bg-white/40 transition"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* ALERTS */}
        <div className="px-6 pt-4">
          {error && (
            <div className="flex items-center bg-red-50 text-red-700 p-3 rounded-lg mb-4 border border-red-200">
              <AlertCircle className="mr-2" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="flex items-center bg-green-50 text-green-700 p-3 rounded-lg mb-4 border border-green-200">
              <CheckCircle className="mr-2" />
              <span>{successMessage}</span>
            </div>
          )}

          {scanTimeout && (
            <div className="flex items-center bg-yellow-50 text-yellow-700 p-3 rounded-lg mb-4 border border-yellow-200">
              <AlertCircle className="mr-2" />
              <span>Scanning timed out. Try again.</span>
            </div>
          )}
        </div>

        {/* SCANNER / MANUAL ENTRY */}
        <div className="px-6 pb-6">
          {scanning ? (
            <div className="relative">
              <div className="relative aspect-square overflow-hidden rounded-lg border-2 border-blue-400">
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-cover"
                  playsInline
                  muted
                />
              </div>
              <p className="text-center text-gray-500 mt-3">
                {loading ? "Processing..." : "Point camera at barcode"}
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center py-8 space-y-4">
              <div className="relative">
                <div className="w-40 h-40 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center border-2 border-dashed border-blue-200">
                  <QrCode className="h-20 w-20 text-blue-400" />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-blue-500 rounded-full p-3 shadow-lg">
                  <Scan className="h-6 w-6 text-white" />
                </div>
              </div>

              {/* MANUAL BARCODE INPUT FIXED */}
              <div className="w-full max-w-xs">
                <label className="text-sm font-medium mb-1 block">
                  Enter Barcode Manually
                </label>

                <div className="flex gap-2">
                  <input
                    className="border px-3 py-2 rounded-md w-full focus:ring-2 focus:ring-blue-500"
                    value={manualBarcode}
                    onChange={(e) => setManualBarcode(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setScanning(false);
                        handleScannedProduct(manualBarcode);
                      }
                    }}
                  />

                  <button
                    className="p-2 bg-blue-600 text-white rounded-md"
                    onClick={() => {
                      setScanning(false);
                      handleScannedProduct(manualBarcode);
                    }}
                  >
                    <Keyboard className="h-5 w-5" />
                  </button>
                </div>

                <p className="text-sm text-gray-500 mt-1">
                  Supported formats: QR Code, EAN-13, Code 128, UPC-A, UPC-E,
                  Code 39, ITF
                </p>
              </div>

              <button
                onClick={startScanning}
                className="w-full max-w-xs py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition flex items-center justify-center space-x-2"
              >
                <Camera className="h-5 w-10" /> Start Scanning
              </button>
            </div>
          )}

          {/* CART MODAL */}
          {showAddToCartModal && scannedProduct && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div
                className="
        bg-white rounded-lg max-w-md w-full shadow-xl relative p-6
        max-md:max-h-[90vh] max-md:overflow-y-auto
      "
              >

                {/* Header */}
                <div className="flex justify-between items-start sticky top-0 bg-white pb-3 border-b z-10">
                  <h2 className="text-xl font-bold">Add to Cart</h2>
                  <button onClick={closeAddToCartModal}>
                    <X size={24} />
                  </button>
                </div>

                {/* Product Title */}
                <p className="text-lg font-semibold mt-3">{scannedProduct.name}</p>

                {/* Price + Stock */}
                <div className="grid grid-cols-2 gap-2 text-sm mt-1">
                  <p>
                    <b>₹{scannedProduct.price}</b>
                  </p>
                  <p>Stock: {scannedProduct.stock}</p>
                </div>

                {/* Product Details */}
                <div className="mb-4 space-y-3 mt-4">
                  <p className="text-lg font-medium text-gray-800">
                    {scannedProduct.name}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Price:</span>
                      <p className="font-semibold">
                        ₹{scannedProduct.price?.toFixed(2) || "0.00"}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Stock:</span>
                      <p className="font-semibold">
                        {scannedProduct.stock || 0} available
                      </p>
                    </div>
                  </div>

                  <div>
                    <span className="text-gray-600">Barcode:</span>
                    <p className="font-mono text-sm">{barcode}</p>
                  </div>

                  {scannedProduct.barcode && (
                    <div>
                      <span className="text-gray-600">Barcode Image:</span>
                      <img
                        src={scannedProduct.barcode}
                        alt="Barcode"
                        className="w-32 h-auto mt-1 border border-gray-200 rounded"
                        onError={(e) => {
                          console.log("Failed to load barcode image");
                          e.target.style.display = "none";
                        }}
                      />
                    </div>
                  )}

                  {scannedProduct.description && (
                    <div>
                      <span className="text-gray-600">Description:</span>
                      <p className="text-sm mt-1">
                        {scannedProduct.description}
                      </p>
                    </div>
                  )}

                  {scannedProduct.category && (
                    <div>
                      <span className="text-gray-600">Category:</span>
                      <p className="text-sm mt-1">
                        {scannedProduct.category?.name || "N/A"}
                      </p>
                    </div>
                  )}

                  {scannedProduct.size && scannedProduct.size.length > 0 && (
                    <div>
                      <span className="text-gray-600">Sizes:</span>
                      <p className="text-sm mt-1">
                        {scannedProduct.size.join(", ")}
                      </p>
                    </div>
                  )}
                </div>

                {/* Quantity Input */}
                <input
                  className="border p-2 rounded-md w-full mt-1"
                  value={cartQuantity}
                  type="number"
                  min="1"
                  onChange={(e) => handleQuantityChange(e.target.value)}
                />

                {cartQuantityError && (
                  <p className="text-red-500 text-sm">
                    {cartQuantityError}
                  </p>
                )}

                {/* Sticky Footer Button */}
                <div className="sticky bottom-0 bg-white py-3 border-t mt-4">
                  <button
                    disabled={cartQuantityError || cartLoading}
                    onClick={() => addToCart(barcode, Number(cartQuantity))}
                    className="bg-blue-600 text-white px-4 py-3 w-full rounded-lg flex items-center justify-center gap-2"
                  >
                    {cartLoading ? <Loader2 className="animate-spin" /> : <ShoppingCart />}
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          )}


          {barcode && !scanning && !showAddToCartModal && (
            <p className="text-gray-600 mt-3 text-sm text-center">
              Scanned Barcode: {barcode}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PurchaseScanQRCode;
