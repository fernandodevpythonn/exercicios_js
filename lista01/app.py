from controller.controller_basico import ControllerBasico

from flask import Flask


app = Flask(__name__)

ControllerBasico(app)

if __name__ == "__main__":
    app.run(debug=True)