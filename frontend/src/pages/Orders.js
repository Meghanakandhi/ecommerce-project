import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("http://localhost:5000/api/orders", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading orders...</p>;

  return (
    <div style={{ maxWidth: 700, margin: "28px auto", background: "#fff", padding: 30, borderRadius: 12 }}>
      <h2 style={{ marginBottom: 20 }}>My Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map(order => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 14,
              marginBottom: 18,
              background: "#f8faff"
            }}>
            <div>Order placed at: {new Date(order.createdAt).toLocaleString()}</div>
            <ul>
              {order.orderItems.map(item => (
                <li key={item.product._id}>
                  {item.product.name} × {item.qty}
                </li>
              ))}
            </ul>
            <div><b>Total: ₹{order.totalPrice}</b></div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
