import { useEffect, useState } from "react";

function Recommendation() {
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products/recommendations")
      .then(res => res.json())
      .then(setRecs);
  }, []);

  if (!recs.length) return null;

  return (
    <div style={{ marginBottom: 28 }}>
      <h2 style={{ margin: "0 0 10px 0" }}>Recommended Products</h2>
      <div style={{
        display: "flex", gap: 16, overflowX: "auto", padding: "7px 0"
      }}>
        {recs.map(item => (
          <div key={item._id} style={{
            borderRadius: 10,
            background: "#f5f6fa",
            minWidth: 130,
            boxShadow: "0 2px 6px rgba(0,0,0,0.07)",
            textAlign: "center",
            padding: 8,
          }}>
            <img src={item.image} alt={item.name} style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 10 }} />
            <div style={{ fontSize: 14 }}>{item.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recommendation;
