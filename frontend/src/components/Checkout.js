function Checkout({ total, onConfirm }) {
  return (
    <div>
      <h3>Confirm Your Order</h3>
      <p>Total: ₹{total}</p>
      <button onClick={onConfirm}>Confirm & Pay</button>
    </div>
  );
}
export default Checkout;
