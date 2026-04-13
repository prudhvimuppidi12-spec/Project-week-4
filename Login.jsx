import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 bg-image"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e')"
      }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{
          width: "350px",
          background: "rgba(255,255,255,0.9)",
          borderRadius: "15px"
        }}
      >
        <h3 className="text-center mb-3 text-danger fw-bold">IPL Login</h3>

        <input className="form-control my-2" placeholder="Email" />
        <input className="form-control my-2" type="password" placeholder="Password" />

        <button
          className="btn btn-primary w-100 mt-2"
          onClick={() => navigate("/home")}
        >
          Login
        </button>

        <p className="text-center mt-3">
          New user?{" "}
          <span
            style={{ cursor: "pointer", color: "red", fontWeight: "bold" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;