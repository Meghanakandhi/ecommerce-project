import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardMedia, CardContent, Typography, Button } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  if (!product) return <Typography variant="h6">Loading...</Typography>;

  const addToCartAndGo = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const exist = cart.find(item => item._id === product._id);
    if (exist) {
      exist.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <Card sx={{ maxWidth: 480, margin: "40px auto" }}>
      <CardMedia
        component="img"
        height="220"
        image={product.image}
        alt={product.name}
      />
      <CardContent>
        <Typography variant="h5">{product.name}</Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>{product.description}</Typography>
        <Typography variant="body2"><b>Category:</b> {product.category}</Typography>
        <Typography variant="h6" sx={{ mt: 2 }} color="primary"><b>Price:</b> ₹{product.price}</Typography>
        <Button
          onClick={addToCartAndGo}
          variant="contained"
          color="primary"
          startIcon={<AddShoppingCartIcon />}
          sx={{ mt: 3 }}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}

export default ProductPage;
