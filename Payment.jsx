import { useLocation } from "react-router-dom";

function Payment() {
  const location = useLocation();
  const total = location.state?.total || 0;

  return (
    <div className="container text-center mt-5">
      <div className="card p-4 shadow">
        <h2 className="text-danger">💳 Payment</h2>
        <h4>Total Amount: ₹{total}</h4>

        <button
          className="btn btn-primary mt-3"
          onClick={() => alert("Payment Successful!")}
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default Payment;