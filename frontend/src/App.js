import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const [products, setProducts] = useState([]);

  const [customerId, setCustomerId] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState("");

  const [orders, setOrders] = useState([]);

  const [customers, setCustomers] = useState([]);
  const [custName, setCustName] = useState("");
  const [custEmail, setCustEmail] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  // ✅ Fetch products
  const fetchProducts = () => {
    fetch("http://localhost:8080/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  };

  const fetchCustomers = () => {
    fetch("http://localhost:8080/customers")
      .then((res) => res.json())
      .then((data) => setCustomers(data));
  };

  // ✅ Fetch orders
  const fetchOrders = () => {
    fetch("http://localhost:8080/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
    fetchCustomers(); // ADD THIS
  }, []);

  // ✅ Add product
  const addProduct = () => {
    fetch("http://localhost:8080/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        price: parseFloat(price),
      }),
    })
      .then((res) => res.json())
      .then(() => {
        setName("");
        setPrice("");
        fetchProducts();
      });
  };

  // ✅ Create order
  const createOrder = () => {
    fetch("http://localhost:8080/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerId: parseInt(customerId),
        items: [
          {
            productId: parseInt(selectedProduct),
            quantity: parseInt(quantity),
          },
        ],
      }),
    })
      .then((res) => res.json())
      .then(() => {
        setCustomerId("");
        setQuantity("");
        fetchOrders();
      });
  };

  // DELETE PRODUCT
  const deleteProduct = (id) => {
    fetch(`http://localhost:8080/products/${id}`, {
      method: "DELETE",
    }).then(() => fetchProducts());
  };

  // START EDIT
  const startEdit = (p) => {
    setEditingId(p.id);
    setEditName(p.name);
    setEditPrice(p.price);
  };

  // UPDATE PRODUCT
  const updateProduct = (id) => {
    fetch(`http://localhost:8080/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editName,
        price: parseFloat(editPrice),
      }),
    }).then(() => {
      setEditingId(null);
      fetchProducts();
    });
  };

  const addCustomer = () => {
    fetch("http://localhost:8080/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: custName,
        email: custEmail,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        setCustName("");
        setCustEmail("");
        fetchCustomers();
      });
  };

  const deleteOrder = (id) => {
    fetch(`http://localhost:8080/orders/${id}`, {
      method: "DELETE",
    }).then(() => fetchOrders());
  };

  return (
    <div className="container">
      <h1>Store Management System</h1>

      {/* ADD PRODUCT */}
      <div className="section">
        <h3>Add Product</h3>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button onClick={addProduct}>Add</button>
      </div>

      {/* PRODUCTS */}
      <div className="section">
        <h3>Products</h3>
        {products.map((p) => (
          <div key={p.id} className="list-item">
            {editingId === p.id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <input
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                />

                <button onClick={() => updateProduct(p.id)}>Save</button>
              </>
            ) : (
              <>
                {p.name} - ₹{p.price}
                <button
                  onClick={() => startEdit(p)}
                  style={{ marginLeft: "10px" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  style={{ marginLeft: "10px", background: "red" }}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      <hr />

      <div className="section">
        <h3>Add Customer</h3>

        <input
          placeholder="Name"
          value={custName}
          onChange={(e) => setCustName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={custEmail}
          onChange={(e) => setCustEmail(e.target.value)}
        />

        <button onClick={addCustomer}>Add Customer</button>
      </div>

      {/* CREATE ORDER */}
      <div className="section">
        <h3>Create Order</h3>

        <select onChange={(e) => setCustomerId(e.target.value)}>
          <option>Select Customer</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select onChange={(e) => setSelectedProduct(e.target.value)}>
          <option>Select Product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <button onClick={createOrder}>Create Order</button>
      </div>

      {/* ORDERS */}
      <div className="section">
        <h3>Orders</h3>
        {orders.map((o) => (
          <div key={o.id} className="order-card">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>Order ID:</strong> {o.id}
              </div>
              <div>
                <button
                  onClick={() => alert("Edit order: " + o.id)}
                  style={{ marginRight: "5px", padding: "4px 8px" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteOrder(o.id)}
                  style={{ background: "red", padding: "4px 8px" }}
                >
                  Delete
                </button>
              </div>
            </div>
            <div>
              <strong>Customer:</strong> {o.customer?.name}
            </div>

            <div style={{ marginTop: "8px" }}>
              <strong>Items:</strong>

              {o.items?.map((item, index) => (
                <div key={index}>
                  {item.product?.name} × {item.quantity}
                </div>
              ))}
            </div>

            <div style={{ marginTop: "8px" }}>
              <strong>Total:</strong> ₹{o.totalAmount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
