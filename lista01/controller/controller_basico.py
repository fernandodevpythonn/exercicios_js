from controller.base_controller import BaseController
from flask import render_template
class ControllerBasico(BaseController):
    def __init__(self,app):
        self.rotas = [
            ('/','paginainicial',self.pagina_inicial),
            ('/cadastropagina','cadastropagina',self.pagina_cadastro)
        ]
        super().__init__(app)
    
    def pagina_inicial(self):
        return render_template("index.html")

    def pagina_cadastro(self):
        return render_template("cadastro_produto.html")