import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Matches() {
  const [matches, setMatches] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/matches")
      .then(res => setMatches(res.data));
  }, []);

  // ✅ Team Images
  const matchImages = {
    CSK: "/images/csk.jpg",
    MI: "/images/mi.jpg",
    RCB: "/images/rcb.jpg",
    KKR: "/images/kkr.jpg",
    SRH: "/images/srh.jpg",
    DC: "/images/dc.jpg",
    GT: "/images/gt.jpg",
    RR: "/images/rr.jpg"
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold mb-4">🏏 IPL Matches</h2>

      <div className="row">
        {matches.map(m => (
          <div className="col-md-6 mb-4" key={m.id}>
            <div className="card shadow-lg border-0">

              <img
                src={
                  matchImages[m.team1] ||
                  matchImages[m.team2] ||
                  "/images/cricket.jpg"
                }
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h5 className="fw-bold">
                  {m.team1} vs {m.team2}
                </h5>

                <p className="text-muted">{m.time}</p>

                <button
                  className="btn btn-primary me-2"
                  onClick={() => navigate(`/ticket/${m.id}`)}
                >
                  Book Ticket
                </button>

                <button
                  className="btn btn-success"
                  onClick={() => navigate(`/food/${m.id}`)}
                >
                  Order Food
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Matches;