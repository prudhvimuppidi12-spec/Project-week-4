import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:5000/register", {
        email,
        password
      });

      alert("Registered Successfully!");
      navigate("/");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 bg-image"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1593341646782-e0b495cff86d')" // 🏏 Different cricket image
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
        <h3 className="text-center mb-3 text-danger fw-bold">
          Create Account
        </h3>

        <input
          className="form-control my-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control my-2"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-primary w-100 mt-2"
          onClick={register}
        >
          Register
        </button>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <span
            style={{ cursor: "pointer", color: "red", fontWeight: "bold" }}
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;