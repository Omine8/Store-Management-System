import { useEffect, useState } from "react";
import api from "../api/api";

export default function ProductList({ reload }) {
  const [products, setProducts] = useState([]);

  const load = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    load();
  }, [reload]);

  const deleteProduct = (id) => {
    fetch(`http://localhost:8080/products/${id}`, {
      method: "DELETE",
    }).then(() => fetchProducts());
  };

  return (
    <div>
      <h3>Products</h3>
      {products.map((p) => (
        <div key={p.id} className="list-item">
          {p.name} - ₹{p.price}
          <button
            style={{ marginLeft: "10px", background: "red" }}
            onClick={() => deleteProduct(p.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
