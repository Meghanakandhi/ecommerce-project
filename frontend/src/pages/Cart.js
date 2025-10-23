import { useState, useEffect } from "react";
import { Card, CardContent, Typography, IconButton, Grid, Button } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  const updateQuantity = (id, qty) => {
    const updatedCart = cart
      .map(item => item._id === id ? { ...item, qty: Number(qty) } : item)
      .filter(item => item.qty > 0);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div style={{ maxWidth: 650, margin: "25px auto" }}>
      <Typography variant="h4">Your Cart</Typography>
      {cart.length === 0 ? (
        <Typography variant="h6" sx={{ mt: 2 }}>Your cart is empty.</Typography>
      ) : (
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {cart.map(item => (
            <Grid item xs={12} key={item._id}>
              <Card>
                <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <Typography variant="h6">{item.name}</Typography>
                    <Typography variant="body2">Price: ₹{item.price}</Typography>
                  </div>
                  <div>
                    <input
                      type="number"
                      min={0}
                      value={item.qty}
                      onChange={e => updateQuantity(item._id, e.target.value)}
                      style={{ width: 50, marginRight: 14 }}
                    />
                    <IconButton onClick={() => removeItem(item._id)} color="error">
                      <DeleteIcon />
                    </IconButton>
                  </div>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      <Typography variant="h5" color="primary" sx={{ mt: 4 }}>
        Total: ₹{totalPrice}
      </Typography>
      {cart.length > 0 && (
        <Button variant="contained" color="primary" sx={{ mt: 2 }}>
          Checkout
        </Button>
      )}
    </div>
  );
}

export default Cart;
