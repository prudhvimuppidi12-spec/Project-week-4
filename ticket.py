from flask import Blueprint, request, jsonify
from extensions import db
from models.ticket import Ticket
import random
import string

ticket_bp = Blueprint('ticket', __name__)

@ticket_bp.route('/book-ticket', methods=['POST'])
def book_ticket():
    data = request.get_json()
    print("DATA RECEIVED:", data)  # Debug

    try:
        # Generate 12 character alphanumeric ticket number
        ticket_number = ''.join(
            random.choices(string.ascii_uppercase + string.digits, k=12)
        )

        ticket = Ticket(
            user_id=1,   # temporary user
            match_id=int(data.get('match_id')),
            seat_number=data.get('seat'),   # ✅ IMPORTANT FIX
            ticket_number=ticket_number
        )

        db.session.add(ticket)
        db.session.commit()

        return jsonify({
            "message": "Ticket booked successfully",
            "ticket": ticket_number
        })

    except Exception as e:
        print("ERROR:", e)   # shows real error in terminal
        return jsonify({"error": "Ticket booking failed"}), 500