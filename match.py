from flask import Blueprint, jsonify
from models.match import Match
from datetime import date

match_bp = Blueprint("match", __name__)

@match_bp.route("/matches")
def get_matches():
    matches = Match.query.all()

    return jsonify([
        {
            "id": m.id,
            "team1": m.team1,
            "team2": m.team2,
            "date": m.date,
            "time": m.time,
            "venue": m.venue,
            "status": m.status
        } for m in matches
    ])


# Only today or ongoing matches for food
@match_bp.route("/food-matches")
def food_matches():
    today = str(date.today())

    matches = Match.query.filter(
        (Match.date == today) | (Match.status == "ongoing")
    ).all()

    return jsonify([
        {
            "id": m.id,
            "team1": m.team1,
            "team2": m.team2
        } for m in matches
    ])