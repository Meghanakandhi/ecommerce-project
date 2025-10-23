import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Recommendation from "../components/Recommendation";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading products...</p>;

  return (
    <div style={{ padding: 20, maxWidth: 1200, margin: "auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>Products</h1>
      <Recommendation />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 25,
          marginTop: 20,
        }}
      >
        {products.map((product) => (
          <Link
            to={`/product/${product._id}`}
            key={product._id}
            style={{
              textDecoration: "none",
              color: "inherit",
              boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
              borderRadius: 10,
              overflow: "hidden",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              backgroundColor: "#fff",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.07)";
              e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 2px 5px rgba(0,0,0,0.15)";
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: 160, objectFit: "cover" }}
            />
            <div style={{ padding: 15, width: "100%" }}>
              <h3 style={{ margin: "0 0 10px 0", fontSize: 18 }}>{product.name}</h3>
              <p style={{ margin: 0, fontWeight: "bold", fontSize: 16 }}>₹{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
