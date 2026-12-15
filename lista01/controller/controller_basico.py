from controller.base_controller import BaseController
from flask import render_template
class ControllerBasico(BaseController):
    def __init__(self,app):
        self.rotas = [
            ('/','paginainicial',self.pagina_inicial),
            ('/cadastropagina','cadastropagina',self.pagina_cadastro),
            ('/cadastroestudante','cadastroestudante',self.pagina_cadastro_estudante),
            ('/cadastrousuario','cadastrousuario',self.pagina_cadastro_usuario)
        ]
        super().__init__(app)
    
    def pagina_inicial(self):
        return render_template("index.html")

    def pagina_cadastro(self):
        return render_template("cadastro_produto.html")
    
    def pagina_cadastro_estudante(self):
        return render_template("cadastro_estudante.html")
    
    def pagina_cadastro_usuario(self):
        return render_template("cadastro_usuario.html")