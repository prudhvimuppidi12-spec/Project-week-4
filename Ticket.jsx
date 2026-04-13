import { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Ticket() {
  const { matchId } = useParams();
  const [seat, setSeat] = useState("");

  const book = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/book-ticket", {
        match_id: matchId,
        seat: seat
      });

      alert("Ticket Booked: " + res.data.ticket);
    } catch {
      alert("Error booking ticket");
    }
  };

  return (
    <div className="container mt-5">
  <div className="card p-4 shadow">
    <h3 className="text-danger fw-bold">🎟 Book Ticket</h3>

    <input
      className="form-control my-3"
      placeholder="Seat Number"
      onChange={(e) => setSeat(e.target.value)}
    />

    <button className="btn btn-primary w-100" onClick={book}>
      Book Ticket
    </button>
  </div>
</div>
  );
}

export default Ticket;