from flask import Blueprint, request
from models.user import User
from extensions import db
from flask_jwt_extended import create_access_token

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json
    user = User(email=data["email"], password=data["password"])
    db.session.add(user)
    db.session.commit()
    return {"msg": "Registered"}

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    user = User.query.filter_by(email=data["email"], password=data["password"]).first()

    if not user:
        return {"msg": "Invalid"}, 401

    token = create_access_token(identity=user.id)
    return {"token": token}