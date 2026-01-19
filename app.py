import os
import google.generativeai as genai
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Google GenAI
api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    print("Warning: GOOGLE_API_KEY not found in environment variables.")

genai.configure(api_key=api_key)

# Initialize Flask App
# We serve static files from 'static/dist' because that's where Vite builds to.
app = Flask(__name__, static_folder='static/dist', static_url_path='')
CORS(app)  # Enable CORS for all routes

# Model Configuration
generation_config = {
  "temperature": 0.7,
  "top_p": 0.95,
  "max_output_tokens": 2048,
}

model = genai.GenerativeModel(
  model_name="gemini-1.5-flash",
  generation_config=generation_config,
)

@app.route("/")
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route("/consultar", methods=["POST"])
def consultar_ia():
    try:
        data = request.json
        user_input = data.get("pregunta")

        if not user_input:
            return jsonify({"error": "No 'pregunta' provided"}), 400

        # Chat session logic could be added here if history is needed, 
        # for now acting as single turn.
        chat = model.start_chat() 
        response = chat.send_message(user_input)

        return jsonify({"respuesta": response.text})

    except Exception as e:
        print(f"Error during generation: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5000, debug=True)
