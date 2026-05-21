"use client";

import { useState } from "react";
import { signIn, useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  const [showForm, setShowForm] = useState(false);
const [success, setSuccess] = useState(false);
const [deliveredCode, setDeliveredCode] = useState("");

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [whatsapp, setWhatsapp] = useState("");
if (!session) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <img
        src="/smileone.jpg"
        alt="Smile One"
        className="w-32 mb-6 rounded-2xl"
      />

      <h1 className="text-5xl font-bold text-blue-500">
        Smile Vault
      </h1>

      <p className="text-gray-600 mt-4 text-center">
        Login with Google to continue
      </p>

      <button
        onClick={() => signIn("google")}
        className="bg-black text-white px-8 py-3 rounded-xl mt-8"
      >
        Continue with Google
      </button>
    </main>
  );
}
  return (
    <main className="min-h-screen bg-gray-100 text-black">

      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          Smile Vault
        </h1>

        <a
          href="https://wa.me/916009323247"
          target="_blank"
          className="bg-green-500 text-white px-4 py-2 rounded-xl"
        >
          WhatsApp
        </a>
      </header>

      <div className="max-w-md mx-auto p-6">

        <h1 className="text-4xl font-bold text-center text-blue-600 mt-10">
          Smile Vault
        </h1>

        <p className="text-center text-gray-500 mt-3">
          Buy Smile One 100 BRL Codes Easily
        </p>
<button
  onClick={() => signIn("google")}
  className="w-full bg-black text-white py-3 rounded-xl mt-6"
>
  Continue with Google
</button>
        <div className="bg-white rounded-2xl p-6 mt-10 shadow">
          <img
  src="/smileone.jpg"
  alt="Smile One"
  className="rounded-xl mb-5 w-full"
/><div className="flex gap-2 mb-4">
  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
    In Stock
  </span>

  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
    Instant Delivery
  </span>
</div>
          <h2 className="text-2xl font-semibold">
            Smile One Code (100 BRL)
          </h2>

          <p className="text-gray-600 mt-2">
            Instant code delivery after payment verification.
          </p>

          <div className="mt-5">
            <p className="text-lg font-bold">
              Price: ₹XXXX
            </p>
          </div>

          <button
  onClick={() => setShowForm(true)}
  className="w-full bg-blue-600 text-white py-3 rounded-xl mt-6 hover:bg-blue-700"
>
  Buy Now
</button>
        </div>
{showForm && (

  <div className="bg-white rounded-2xl p-6 mt-8 shadow">

    <h3 className="text-2xl font-bold mb-5">
      Complete Your Order
    </h3>

    <input
  type="text"
  placeholder="Your Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full border p-3 rounded-xl mb-4"
/>

    <input
  type="email"
  placeholder="Your Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full border p-3 rounded-xl mb-4"
/>

    <input
  type="text"
  placeholder="WhatsApp Number"
  value={whatsapp}
  onChange={(e) => setWhatsapp(e.target.value)}
  className="w-full border p-3 rounded-xl mb-4"
/>

    <div className="bg-yellow-100 p-4 rounded-xl mb-4">
      <p className="font-semibold">
        Payment Method
      </p>

      <p className="mt-2 font-semibold">
  UPI ID: apuloawomi248-10@okicici
</p>

<img
  src="/qr.jpg"
  alt="QR Code"
  className="w-60 mx-auto mt-4 rounded-xl"
/>
    </div>
<input
  type="file"
  className="w-full border p-3 rounded-xl mb-4"
/>
    <button
  onClick={async () => {

    const response = await fetch("/api/submit-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        whatsapp,
      }),
    });

    const data = await response.json();

    if (data.success) {
      setSuccess(true);
    }

  }}
  className="w-full bg-green-600 text-white py-3 rounded-xl"
>
  I Have Paid
</button>

  </div>

)}{success && (

  <div className="bg-green-100 border border-green-300 p-4 rounded-2xl mt-6 text-center">

    <h3 className="text-green-700 font-bold text-xl">
      Payment Submitted Successfully
    </h3>

    <p className="text-green-600 mt-2">
  Your Smile One code has been delivered below.
</p>

{deliveredCode && (

  <div className="bg-white border border-green-300 rounded-xl p-4 mt-4">

    <p className="text-gray-500 text-sm">
      Your Code
    </p>

    <p className="text-2xl font-bold mt-2">
      {deliveredCode}
    </p>

  </div>

)}

  </div>

)}
        <div className="mt-10 text-center">
          <p className="text-gray-500">
            Need Help?
          </p>

          <a
            href="https://wa.me/916009323247"
            target="_blank"
            className="text-green-600 font-semibold"
          >
            Contact on WhatsApp
          </a>
        </div>

      </div>
    </main>
  );
}