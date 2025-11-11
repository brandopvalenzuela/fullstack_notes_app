from flask import Flask, jsonify
from flask_cors import CORS #Ncesario para que JavaScript pueda acceder

#1. Configuración
app = Flask(__name__)
#Habilita CORS para permitir que el frontend acceda a la API 
CORS(app)

#Base de datos simulada (lista simple)
notes = [
    {"id": 1, "content": "Aprender Git y la terminal es la base"},
    {"id": 2, "content": "Hoy ocnfiguré NVM para Javascript"},
    {"id": 3, "content": "Recordatorio: Practicar Python con entornos virtuales"}
]

#2. La ruta de la API
@app.route('/api/notes', methods=['GET'])
def get_notes():
    #Devuelve la lista de notas en forma JSON
    return jsonify(notes)

#3. Ejecución del Servidor
if __name__ == '__main__':
    #Ejecuta el servidor en el puerto 5000
    app.run(debug=True, port=5000)