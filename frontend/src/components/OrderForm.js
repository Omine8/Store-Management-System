import { useState, useEffect } from "react";
import api from "../api/api";

export default function OrderForm({ refresh }) {
  const [products, setProducts] = useState([]);
  const [customerId, setCustomerId] = useState(1);
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data));
  }, []);

  const handleOrder = async () => {
    await api.post("/orders", {
      customerId: Number(customerId),
      items: [
        {
          productId: Number(productId),
          quantity: Number(quantity),
        },
      ],
    });

    refresh();
  };

  return (
    <div>
      <h3>Create Order</h3>

      <input
        value={customerId}
        onChange={(e) => setCustomerId(e.target.value)}
        placeholder="Customer ID"
      />

      <select onChange={(e) => setProductId(e.target.value)}>
        <option>Select Product</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      <input
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        placeholder="Quantity"
      />

      <button onClick={handleOrder}>Create Order</button>
    </div>
  );
}