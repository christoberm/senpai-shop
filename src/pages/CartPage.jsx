import { useCart } from "../context/CardContext";

function CartPage() {
  const { cart } = useCart();

  return (
    <div>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id}>
            <img src={item.thumbnail} width="100" />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <p>Qty: {item.quantity}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CartPage;