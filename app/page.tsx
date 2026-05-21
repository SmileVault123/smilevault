"use client";

import { useState } from "react";
import { signIn, useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [deliveredCode, setDeliveredCode] = useState("");

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [utr, setUtr] = useState("");
  const [saving, setSaving] = useState(false);

  const price = 100;
  const totalPrice = price * quantity;

  const handleQuantity = (value: number) => {
    setQuantity((prev) => Math.max(1, prev + value));
  };

  if (!session) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
        <img
          src="/smileone.jpg"
          alt="Smile One"
          className="w-32 mb-6 rounded-2xl shadow-lg"
        />

        <h1 className="text-5xl font-bold text-blue-500">Smile Vault</h1>

        <p className="text-gray-600 mt-4 text-center max-w-sm">
          Login with Google to continue and purchase Smile One codes securely.
        </p>

        <button
          onClick={() => signIn("google")}
          className="bg-black text-white px-8 py-3 rounded-xl mt-8 shadow-md hover:bg-gray-900"
        >
          Continue with Google
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 text-black">
      <header className="bg-white shadow-sm px-4 py-5 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-600">Smile Vault</h1>
            <p className="text-sm text-gray-500 mt-1">Logged in as {session.user?.email}</p>
          </div>

          <a
            href="https://wa.me/916009323247"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center bg-green-500 text-white px-4 py-2 rounded-xl shadow-sm hover:bg-green-600"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center mt-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-blue-600">
            Smile Vault
          </h1>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Buy Smile One 100 BRL codes easily with Google sign-in, instant checkout, and verified payment entry.
          </p>
        </div>

        <div className="bg-white rounded-[28px] p-6 md:p-8 mt-8 shadow-sm">
          <img
            src="/smileone.jpg"
            alt="Smile One"
            className="rounded-3xl mb-6 w-full object-cover"
          />

          <div className="flex flex-wrap gap-3 mb-5">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
              In Stock
            </span>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              Instant Delivery
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-semibold">Smile One Code (100 BRL)</h2>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Get your redemption code instantly after verifying your payment details.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-lg font-bold">Price: ₹{price}</p>
              <p className="text-sm text-gray-500 mt-1">Total updates automatically with quantity.</p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-full border border-gray-200 bg-gray-50 px-3 py-2 max-w-xs mx-auto">
              <button
                type="button"
                onClick={() => handleQuantity(-1)}
                disabled={quantity === 1}
                className="h-10 w-10 rounded-full bg-white text-lg font-bold text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                −
              </button>
              <span className="min-w-[2rem] text-center font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => handleQuantity(1)}
                className="h-10 w-10 rounded-full bg-white text-lg font-bold text-gray-700 shadow-sm transition hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-3xl bg-blue-50 p-4 sm:p-5">
            <p className="text-sm text-gray-600">Total amount</p>
            <p className="text-2xl font-bold text-blue-600">₹{totalPrice}</p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-blue-600 text-white py-3 rounded-2xl mt-6 text-lg font-semibold hover:bg-blue-700 transition"
          >
            Buy Now
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-[28px] p-6 md:p-8 mt-8 shadow-sm">
            <h3 className="text-2xl font-bold mb-5">Complete Your Order</h3>

            <div className="grid gap-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-200 p-4 rounded-2xl focus:border-blue-400 focus:outline-none"
              />

              <input
                type="email"
                value={session.user?.email ?? ""}
                disabled
                className="w-full border border-gray-200 p-4 rounded-2xl bg-gray-100 text-gray-700"
              />

              <input
                type="text"
                placeholder="WhatsApp Number"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full border border-gray-200 p-4 rounded-2xl focus:border-blue-400 focus:outline-none"
              />

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  UTR Number / Transaction ID
                </label>
                <input
                  type="text"
                  placeholder="Enter UTR / Transaction ID"
                  value={utr}
                  onChange={(e) => setUtr(e.target.value)}
                  required
                  className="w-full border border-gray-200 p-4 rounded-2xl focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div className="bg-yellow-100 p-4 rounded-2xl">
                <p className="font-semibold text-gray-800">Payment Method</p>
                <p className="mt-2 text-gray-700">UPI ID: apuloawomi248-10@okicici</p>
                <img
                  src="/qr.jpg"
                  alt="QR Code"
                  className="w-full max-w-xs mx-auto mt-4 rounded-2xl"
                />
              </div>

              <button
                onClick={async () => {
                  if (!utr.trim()) {
                    alert("Please enter your UTR / Transaction ID.");
                    return;
                  }

                  if (!name.trim() || !whatsapp.trim()) {
                    alert("Please complete all required fields.");
                    return;
                  }

                  setSaving(true);

                  try {
                    const response = await fetch("/api/submit-order", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        name,
                        email: session.user?.email ?? "",
                        whatsapp,
                        quantity,
                        utr,
                        timestamp: new Date().toISOString(),
                      }),
                    });

                    const data = await response.json();

                    if (data.success) {
                      setSuccess(true);
                      setShowForm(false);
                      setName("");
                      setWhatsapp("");
                      setQuantity(1);
                      setUtr("");

                      const codeResponse = await fetch("/api/get-code");
                      const codeData = await codeResponse.json();

                      if (codeData.success) {
                        setDeliveredCode(codeData.code);
                      } else {
                        setDeliveredCode("");
                      }
                    } else {
                      alert("Unable to submit order. Please try again.");
                    }
                  } catch (error) {
                    alert("Something went wrong. Please try again.");
                  } finally {
                    setSaving(false);
                  }
                }}
                className="w-full bg-green-600 text-white py-3 rounded-2xl font-semibold hover:bg-green-700 transition disabled:opacity-60"
                disabled={saving}
              >
                {saving ? "Submitting..." : "I Have Paid"}
              </button>
            </div>
          </div>
        )}

        {success && (
          <div className="bg-green-100 border border-green-300 p-5 rounded-[28px] mt-8 text-center">
            <h3 className="text-green-700 font-bold text-xl">Payment Submitted Successfully</h3>
            <p className="text-green-600 mt-2">Your Smile One code has been delivered below.</p>

            {deliveredCode ? (
              <div className="bg-white border border-green-300 rounded-3xl p-5 mt-4">
                <p className="text-gray-500 text-sm">Your Code</p>
                <p className="text-2xl font-bold mt-2">{deliveredCode}</p>
              </div>
            ) : (
              <p className="text-gray-600 mt-4">We are processing your code delivery and will update you shortly.</p>
            )}
          </div>
        )}

        <div className="mt-10 text-center">
          <p className="text-gray-500">Need Help?</p>
          <a
            href="https://wa.me/916009323247"
            target="_blank"
            rel="noreferrer"
            className="text-green-600 font-semibold"
          >
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}