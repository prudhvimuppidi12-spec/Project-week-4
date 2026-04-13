from flask import Flask
from flask_cors import CORS
from config import Config
from extensions import db, jwt
from dotenv import load_dotenv

# 🔹 Import all routes
from routes.auth import auth_bp
from routes.match import match_bp
from routes.ticket import ticket_bp
from routes.food import food_bp
from routes.order import order_bp
from routes.chat_routes import chat_bp   # 🤖 Chatbot

# 🔹 Load environment variables (.env)
load_dotenv()

# 🔹 Initialize app
app = Flask(__name__)
app.config.from_object(Config)

# 🔹 Initialize extensions
db.init_app(app)
jwt.init_app(app)
CORS(app)

# 🔹 Register all blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(match_bp)
app.register_blueprint(ticket_bp)
app.register_blueprint(food_bp)
app.register_blueprint(order_bp)
app.register_blueprint(chat_bp)   # 🤖 chatbot route

# 🔹 Default route
@app.route("/")
def home():
    return "🚀 Stadium Backend Running Successfully"

# 🔹 Run server
if __name__ == "__main__":
    with app.app_context():
        db.create_all()   # creates tables if not exist

    app.run(debug=True)