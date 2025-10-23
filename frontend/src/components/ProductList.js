import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardMedia, Typography, IconButton, Grid, Box } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

function ProductList({ products }) {
  const navigate = useNavigate();

  const addToCartAndRedirect = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const exist = cart.find((item) => item._id === product._id);
    if (exist) {
      exist.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  if (!products.length) return <Typography variant="h6">No products found.</Typography>;

  return (
    <Grid container spacing={3} sx={{ mt: 2 }}>
      {products.map((p) => (
        <Grid item xs={12} sm={6} md={4} key={p._id}>
          <Card sx={{ position: "relative" }}>
            <Link to={`/product/${p._id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <CardMedia
                component="img"
                height="160"
                image={p.image}
                alt={p.name}
              />
              <CardContent>
                <Typography gutterBottom variant="h6">
                  {p.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ₹{p.price}
                </Typography>
              </CardContent>
            </Link>
            <Box sx={{ position: "absolute", top: 8, right: 8 }}>
              <IconButton color="primary" onClick={() => addToCartAndRedirect(p)}>
                <AddShoppingCartIcon fontSize="large" />
              </IconButton>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default ProductList;
