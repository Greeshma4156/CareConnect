from flask import Flask, request, jsonify
import openai

app = Flask(__name__)

# OpenAI API key setup
openai.api_key = "YOUR_OPENAI_API_KEY"

@app.route('/chat', methods=['POST'])
def chat():
    user_message = request.json.get('message', '')

    if not user_message:
        return jsonify({'reply': 'Please provide a valid question.'}), 400

    try:
        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are a virtual doctor. Provide concise and accurate answers to health-related questions."},
                {"role": "user", "content": user_message}
            ]
        )
        ai_reply = response.choices[0].message.content
        return jsonify({'reply': ai_reply})

    except Exception as e:
        return jsonify({'reply': 'Sorry, I am unable to process your request at the moment.'}), 500

if __name__ == '__main__':
    app.run(debug=True)
