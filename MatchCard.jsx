function MatchCard({ match }) {
  return (
    <div className="card p-3 shadow mb-3">
      <h5>{match.team1} vs {match.team2}</h5>
      <p>{match.venue} | {match.time}</p>

      <button className="btn btn-success me-2"
        onClick={() => window.location = `/ticket/${match.id}`}>
        Book Ticket 🎟️
      </button>

      <button className="btn btn-warning"
        onClick={() => window.location = `/food/${match.id}`}>
        Order Food 🍔
      </button>
    </div>
  );
}

export default MatchCard;