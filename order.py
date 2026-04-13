from flask import Blueprint, request, jsonify
from extensions import db
from models.order import Order

order_bp = Blueprint('order', __name__)

@order_bp.route('/order', methods=['POST'])
def order():
    data = request.get_json()
    print("ORDER DATA:", data)

    try:
        order = Order(
            user_id=1,
            match_id=int(data.get('match_id')),
            ticket_number=data.get('ticket'),
            seat_number=data.get('seat'),   # ✅ FIXED
            total=int(data.get('total'))
        )

        db.session.add(order)
        db.session.commit()

        return jsonify({"message": "Order placed successfully"})

    except Exception as e:
        print("ORDER ERROR:", e)
        return jsonify({"error": "Order failed"}), 500