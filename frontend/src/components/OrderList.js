import { useEffect, useState } from "react";
import api from "../api/api";

export default function OrderList({ reload }) {
  const [orders, setOrders] = useState([]);

  const load = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    load();
  }, [reload]);

  return (
    <div>
      <h3>Orders</h3>
      {orders.map((o) => (
        <div key={o.id}>
          Order #{o.id} - ₹{o.totalAmount}
        </div>
      ))}
    </div>
  );
}