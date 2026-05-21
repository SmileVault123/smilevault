import fs from "fs";
import path from "path";

export default function AdminPage() {

  const filePath = path.join(process.cwd(), "data", "orders.json");

  const fileData = fs.readFileSync(filePath, "utf-8");

  const orders = JSON.parse(fileData);

  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="space-y-4">

        {orders.map((order: any) => (

          <div
            key={order.id}
            className="bg-white p-6 rounded-2xl shadow"
          >

            <p>
              <strong>Name:</strong> {order.name}
            </p>

            <p className="mt-2">
              <strong>Email:</strong> {order.email}
            </p>

            <p className="mt-2">
              <strong>WhatsApp:</strong> {order.whatsapp}
            </p>

            <p className="mt-2">
              <strong>Status:</strong> {order.status}
            </p>

          </div>

        ))}

      </div>

    </main>
  );
}