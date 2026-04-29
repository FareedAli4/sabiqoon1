import { useEffect, useState } from "react";
import logo from "./assets/logo.png";

export default function App() {
  const [timeLeft, setTimeLeft] = useState(72 * 60 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 text-gray-800 flex flex-col items-center px-4 py-10">

      {/* Logo */}
      <div className="mb-4">
        <img
          src={logo}
          alt="Sabiqoon Logo"
          className="w-24 md:w-28 h-24 md:h-28 object-cover rounded-full shadow-lg border-4 border-white"
        />
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-lg font-semibold text-orange-600 tracking-wide">
          Sabiqoon Collection
        </h2>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-2 leading-tight">
          Digital Marketing <br />
          <span className="text-orange-600">Online Work</span>
        </h1>

        <p className="text-gray-500 mt-3">
          Learn skills. Start earning. Change your future.
        </p>
      </div>

      {/* Offer Card */}
      <div className="bg-white shadow-xl rounded-3xl p-6 w-full max-w-xl text-center mb-6 border border-orange-100">
        <h3 className="text-xl font-semibold text-orange-500 mb-2">
          ⏳ Limited Time Offer
        </h3>

        <p className="text-gray-600 mb-2">Offer ends in:</p>

        <div className="text-2xl md:text-3xl font-bold text-gray-900 tracking-widest mb-2">
          {formatTime(timeLeft)}
        </div>

        <p className="text-sm text-gray-500">(Only 72 hours / 3 days)</p>
      </div>

      {/* Price Card */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-xl rounded-3xl p-6 w-full max-w-xl text-center mb-6">
        <p className="line-through text-orange-100 text-lg">Rs. 5000</p>
        <p className="text-4xl font-extrabold mt-1">Rs. 2500</p>
        <p className="text-sm mt-1">🔥 50% Discount Offer</p>
      </div>

      {/* Date */}
      <p className="mb-6 text-gray-700 font-medium">
        📅 Start Date: 1st May 2026
      </p>

      {/* Account Details */}
      <div className="bg-white shadow-lg rounded-3xl p-6 w-full max-w-xl mb-6 border border-orange-100">
        <h3 className="text-xl font-semibold mb-4 text-center text-orange-600">
          💳 Account Details
        </h3>

        <ul className="text-gray-700 space-y-3 text-sm md:text-base">
          <li><strong>Account Title:</strong>Muhammad Usman</li>
          <li><strong>Account Number:</strong>99370107046705</li>
          <li><strong>Bank Name:</strong>Meezan Bank</li>
          <li><strong>JazzCash:</strong> 03025691667</li>
          <li><strong>JazzCash Acc Name:</strong>Muhammad Maaz Ul Haq</li>
          
        </ul>
      </div>

      {/* Seats */}
      <div className="bg-orange-50 border border-orange-300 text-orange-800 px-6 py-4 rounded-2xl mb-6 text-center max-w-xl shadow-sm">
        ⚠️ Only <span className="font-bold">100 Seats</span> Available
      </div>

      {/* Instructions */}
      <div className="text-center mb-8">
        <p className="text-gray-600 mb-2">
          Send screenshot of payment on this number:
        </p>
        <p className="font-bold text-lg text-orange-600">
          +923253819873
        </p>
      </div>

      {/* CTA */}
      <div className="text-center">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">
          🚀 Start Your Online Earning Journey Today
        </h2>

        <a
          href="https://wa.me/923253819873"
          target="_blank"
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition transform hover:scale-105"
        >
          Apply Now on WhatsApp
        </a>
      </div>

    </div>
  );
} 
