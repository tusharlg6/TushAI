from flask import Flask, render_template, request, jsonify
import google.generativeai as genai


API_KEY = "AIzaSyBpdTV0DqY-WG7uc3jO_qUZj0aWqyTFPxs"  
genai.configure(api_key=API_KEY)


model = genai.GenerativeModel("gemini-2.0-flash")
chat = model.start_chat()


app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/get", methods=["POST"])
def get_response():
    user_message = request.json.get("message")
    response = chat.send_message(user_message)
    return jsonify({"reply": response.text})

if __name__ == "__main__":
    app.run(debug=True)
