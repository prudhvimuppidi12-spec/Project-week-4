from flask import Blueprint, jsonify
from models.food import FoodItem

food_bp = Blueprint('food', __name__)

@food_bp.route('/foods', methods=['GET'])
def get_foods():
    foods = FoodItem.query.all()

    return jsonify([
        {
            "id": f.id,
            "name": f.name,
            "price": f.price
        } for f in foods
    ])