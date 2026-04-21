import { useState } from "react";
import api from "../api/api";

export default function ProductForm({ refresh }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async () => {
    if (!name || !price) {
      alert("Enter valid data");
      return;
    }

    await api.post("/products", {
      name,
      price: Number(price),
    });

    setName("");
    setPrice("");

    refresh();
  };

  return (
    <div>
      <h3>Add Product</h3>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Price"
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}