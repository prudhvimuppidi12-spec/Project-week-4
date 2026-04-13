import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="bg-image d-flex align-items-center justify-content-center"
      style={{
        height: "90vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e')"
      }}
    >
      <div
        className="text-center p-5"
        style={{
          background: "rgba(0,0,0,0.6)",
          borderRadius: "15px",
          color: "white",
          backdropFilter: "blur(6px)"
        }}
      >
        <h1 className="fw-bold display-4 text-warning">
          🏏 IPL Fan Zone 2026
        </h1>

        <p className="mt-3 fs-5">
          Book Tickets • Order Food • Enjoy Live Matches
        </p>

        <button
          className="btn btn-warning mt-3 px-4"
          onClick={() => navigate("/matches")}
        >
          Explore Matches
        </button>
      </div>
    </div>
  );
}

export default Home;