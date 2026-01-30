from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

CAREER_MAP = {
    "data": {
        "title": "Data Scientist",
        "steps": [
            "Learn Python & statistics basics",
            "Learn data analysis (NumPy, Pandas)",
            "Learn data visualization",
            "Build data analysis projects",
            "Prepare for Data Scientist roles"
        ],
        "resources": {
            "books": [
                "Python for Data Analysis – Wes McKinney",
                "Hands-On Machine Learning – Aurélien Géron"
            ],
            "videos": [
                "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
                "https://www.youtube.com/watch?v=vmEHCJofslg"
            ]
        }
    },
    "web": {
        "title": "Web Developer",
        "steps": [
            "Learn HTML, CSS, JavaScript",
            "Learn frontend frameworks",
            "Learn backend basics",
            "Build full-stack projects",
            "Prepare for Web Developer roles"
        ],
        "resources": {
            "books": [
                "Eloquent JavaScript – Marijn Haverbeke",
                "You Don’t Know JS – Kyle Simpson"
            ],
            "videos": [
                "https://www.youtube.com/watch?v=PkZNo7MFNFg",
                "https://www.youtube.com/watch?v=G3e-cpL7ofc"
            ]
        }
    },
    "ai": {
        "title": "AI / ML Engineer",
        "steps": [
            "Learn Python & math basics",
            "Learn machine learning concepts",
            "Learn deep learning",
            "Build ML projects",
            "Prepare for AI Engineer roles"
        ],
        "resources": {
            "books": [
                "Deep Learning – Ian Goodfellow",
                "Pattern Recognition – Bishop"
            ],
            "videos": [
                "https://www.youtube.com/watch?v=GwIo3gDZCVQ",
                "https://www.youtube.com/watch?v=aircAruvnKk"
            ]
        }
    }
}

@app.route("/generate-path", methods=["POST"])
def generate_path():
    data = request.json
    interest = data.get("interest", "").lower()

    if "data" in interest:
        career_key = "data"
    elif "ai" in interest:
        career_key = "ai"
    else:
        career_key = "web"

    career = CAREER_MAP[career_key]

    return jsonify({
        "chosen_career": career["title"],
        "roadmap": career["steps"],
        "resources": career["resources"],
        "explanation": (
            f"Based on your interest in {interest}, "
            f"PathPilot generated a structured roadmap for "
            f"{career['title']}."
        )
    })

if __name__ == "__main__":
    app.run(debug=True)
