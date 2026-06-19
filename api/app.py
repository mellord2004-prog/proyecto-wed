from flask import Flask, jsonify
from flask_cors import CORS
from database import get_connection  

app = Flask(__name__)
CORS(app)

# Probar conexión al iniciar
try:
    conn = get_connection()
    conn.close()
    print("Conexión exitosa a la base de datos")
except Exception as e:
    print(f"Error al conectar: {e}")

@app.route("/verusuario", methods=['GET'])
def usuario():
    return jsonify({"nombre": "camil fernandez"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)

    