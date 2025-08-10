from flask import Flask, request, jsonify
import os

app = Flask(__name__)

@app.route('/submit', methods=['POST'])
def submit():
    # Accept JSON or form-encoded
    data = request.get_json(silent=True) or request.form.to_dict()
    itemName = data.get('itemName')
    itemDescription = data.get('itemDescription')


    with open('submissions.txt', 'a', encoding='utf-8') as f:
        f.write(f"{itemName} :: {itemDescription}\n")

    return jsonify({"status": "ok", "received": data}), 200

if __name__ == '__main__':
    # For local dev (not used when running via gunicorn in Docker)
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=True)
