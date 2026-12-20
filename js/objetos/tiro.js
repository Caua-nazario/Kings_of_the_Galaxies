var SOM_TIRO = new Audio();
SOM_TIRO.src = 'snd/tiro.mp3';
SOM_TIRO.volume = 0.2;
SOM_TIRO.load();

function Tiro(context, imagem, nave) {
   this.context = context;
   this.imagem = imagem;
   
   // Posicionar o tiro no bico da nave
   this.largura = 6;
   this.altura = 40;
   this.x = nave.x + 15;  // 36 / 2 - largura / 2
   this.y = nave.y - this.altura;
   this.velocidade = 400;
   this.pontos = 10;

   this.spritesheet = new Spritesheet(context, imagem, 1, 6);
   this.spritesheet.intervalo = 60;

   SOM_TIRO.currentTime = 0.0;
   SOM_TIRO.play().catch(function () {});
}
Tiro.prototype = {
   atualizar: function() {
      this.y -= 
         this.velocidade * this.animacao.decorrido / 1000;
      
      // Excluir o tiro quando sumir da tela
      if (this.y < -this.altura) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   },
   desenhar: function() {
      this.spritesheet.desenhar(this.x + this.largura / 2 - this.imagem.width / 12,
         this.y + this.altura - this.imagem.height + 22);
      this.spritesheet.proximoQuadro();
   },
   retangulosColisao: function() {
      return [ {x: this.x, y: this.y, largura: this.largura,
            altura: this.altura} ];
   },
   colidiuCom: function(outro) {
   
   }
}