import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Food() {
  const { matchId } = useParams();
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [ticket, setTicket] = useState("");
  const [seat, setSeat] = useState("");

  // ✅ Load foods
  useEffect(() => {
    axios.get("http://127.0.0.1:5000/foods")
      .then(res => setFoods(res.data));
  }, []);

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

  // ✅ Add to cart
  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);

    let newCart;

    if (existing) {
      newCart = cart.map(c =>
        c.id === item.id ? { ...c, qty: c.qty + 1 } : c
      );
    } else {
      newCart = [...cart, { ...item, qty: 1 }];
    }

    updateCart(newCart);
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

    newCart = newCart.filter(item => item.qty > 0);
    updateCart(newCart);
  };

  // ✅ Image logic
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

  // ✅ Place order
  const placeOrder = async () => {
    if (!ticket || !seat) {
      alert("Enter ticket & seat number");
      return;
    }

    await axios.post("http://127.0.0.1:5000/order", {
      match_id: matchId,
      ticket,
      seat,
      total
    });

    navigate("/payment", { state: { total } });
  };

  return (
    <div className="container mt-4">

      <h3 className="text-center text-danger fw-bold mb-4">
        🍔 Food Menu
      </h3>

      {/* Ticket */}
      <div className="card p-3 mb-4">
        <input
          className="form-control my-2"
          placeholder="Ticket Number"
          onChange={(e) => setTicket(e.target.value)}
        />

        <input
          className="form-control my-2"
          placeholder="Seat Number"
          onChange={(e) => setSeat(e.target.value)}
        />
      </div>

      <div className="row">

        {/* Food List */}
        <div className="col-md-7">
          {foods.map(f => (
            <div key={f.id} className="card mb-3 shadow">

              <img
                src={getFoodImage(f.name)}
                style={{ height: "150px", objectFit: "cover" }}
              />

              <div className="p-3">
                <h5>{f.name}</h5>
                <p>₹{f.price}</p>

                <button
                  className="btn btn-warning"
                  onClick={() => addToCart(f)}
                >
                  Add to Cart
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* 🛒 Cart with + - */}
        <div className="col-md-5">
          <div className="card p-3 shadow">

            <h4>🛒 Cart</h4>

            {cart.length === 0 && <p>No items added</p>}

            {cart.map(item => (
              <div key={item.id} className="mb-3">

                <div className="d-flex justify-content-between">
                  <span>{item.name}</span>
                  <span>₹{item.price * item.qty}</span>
                </div>

                {/* ✅ Quantity Controls */}
                <div className="d-flex align-items-center gap-2 mt-1">

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => decreaseQty(item.id)}
                  >
                    −
                  </button>

                  <span>{item.qty}</span>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => increaseQty(item.id)}
                  >
                    +
                  </button>

                </div>

              </div>
            ))}

            <hr />
            <h5>Total: ₹{total}</h5>

            <button
              className="btn btn-primary w-100"
              onClick={placeOrder}
            >
              Proceed to Payment
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Food;