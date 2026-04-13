import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // ✅ Load cart
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // ✅ Save cart helper
  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // ✅ Increase qty
  const increaseQty = (id) => {
    const newCart = cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );
    updateCart(newCart);
  };

  // ✅ Decrease qty
  const decreaseQty = (id) => {
    let newCart = cart.map(item =>
      item.id === id ? { ...item, qty: item.qty - 1 } : item
    );

    // Remove item if qty = 0
    newCart = newCart.filter(item => item.qty > 0);

    updateCart(newCart);
  };

  // ✅ Image function
  const getFoodImage = (name) => {
    const item = name.toLowerCase();

    if (item.includes("burger")) return "/images/burger.jpg";
    if (item.includes("pizza")) return "/images/pizza.jpg";
    if (item.includes("fries")) return "/images/fries.jpg";
    if (item.includes("biryani")) return "/images/biryani.jpg";
    if (item.includes("coke") || item.includes("drink")) return "/images/coke.jpg";
    if (item.includes("popcorn")) return "/images/popcorn.jpg";

    return "/images/burger.jpg";
  };

  // ✅ Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container mt-4">

      <h3 className="text-danger fw-bold mb-4">🛒 Your Cart</h3>

      {cart.length === 0 && <h5>No items in cart</h5>}

      {cart.map(item => (
        <div key={item.id} className="card p-3 mb-3 shadow-sm">

          <div className="d-flex justify-content-between align-items-center">

            <div className="d-flex align-items-center gap-3">
              <img
                src={getFoodImage(item.name)}
                style={{
                  width: "70px",
                  height: "70px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />

              <div>
                <h6>{item.name}</h6>
                <small className="text-muted">Fresh & Tasty</small>

                {/* ✅ Quantity Controls */}
                <div className="mt-2 d-flex align-items-center gap-2">

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => decreaseQty(item.id)}
                  >
                    −
                  </button>

                  <span className="fw-bold">{item.qty}</span>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => increaseQty(item.id)}
                  >
                    +
                  </button>

                </div>
              </div>
            </div>

            <h6>₹{item.price * item.qty}</h6>

          </div>

        </div>
      ))}

      <hr />

      <h4>Total: ₹{total}</h4>

      <button
        className="btn btn-success w-100 mt-3"
        onClick={() => navigate("/payment", { state: { total } })}
      >
        Proceed to Payment
      </button>

    </div>
  );
}

export default Cart;