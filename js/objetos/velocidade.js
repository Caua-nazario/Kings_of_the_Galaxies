function Velocidade(context, imagem) {
   this.context = context;
   this.imagem = imagem;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
   this.spritesheet = new Spritesheet(context, imagem, 1, 6);
   this.spritesheet.intervalo = 100;
   this.largura = imagem.width / 6;
   this.altura = imagem.height;
}
Velocidade.prototype = {
   atualizar: function() {
      this.y +=
         this.velocidade * this.animacao.decorrido / 1000;

      if (this.y > this.context.canvas.height) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   },
   desenhar: function() {
      this.spritesheet.desenhar(this.x, this.y);
      this.spritesheet.proximoQuadro();
   },
   retangulosColisao: function() {
      return [ {x: this.x, y: this.y, largura: this.largura, altura: this.altura} ];
   },
   colidiuCom: function(outro) {
      if (outro instanceof Nave) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   }
}
