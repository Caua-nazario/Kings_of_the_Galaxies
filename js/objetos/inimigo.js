function Inimigo(context, imagem, imgExplosao) {
   this.context = context;
   this.imagem = imagem;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
   this.imgExplosao = imgExplosao;
   this.spritesheet = new Spritesheet(context, imagem, 1, 4);
   this.spritesheet.intervalo = 150;
   this.largura = imagem.width / 4;
   this.altura = imagem.height;
}
Inimigo.prototype = {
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
      if (outro instanceof Tiro) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
         this.animacao.excluirSprite(outro);
         this.colisor.excluirSprite(outro);

         var explosao = new Explosao(this.context, this.imgExplosao,
                                     this.x, this.y);
         this.animacao.novoSprite(explosao);
      }
   }
}
