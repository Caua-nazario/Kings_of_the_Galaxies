function PowerUp(context, imagem) {
   this.context = context;
   this.imagem = imagem;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
}
PowerUp.prototype = {
   atualizar: function() {
      this.y +=
         this.velocidade * this.animacao.decorrido / 1000;

      if (this.y > this.context.canvas.height) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   },
   desenhar: function() {
      var ctx = this.context;
      var img = this.imagem;
      ctx.drawImage(img, this.x, this.y, img.width, img.height);
   },
   retangulosColisao: function() {
      return [ {x: this.x, y: this.y,
                largura: this.imagem.width, altura: this.imagem.height} ];
   },
   colidiuCom: function(outro) {
      if (outro instanceof Nave) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   }
}
