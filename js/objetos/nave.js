function Nave(context, teclado, imagem, imgExplosao, imgTiro) {
   this.context = context;
   this.teclado = teclado;
   this.imagem = imagem;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
   this.spritesheet = new Spritesheet(context, imagem, 3, 2);
   this.spritesheet.linha = 0;
   this.spritesheet.intervalo = 100;
   this.imgExplosao = imgExplosao;
   this.imgTiro = imgTiro;
   this.acabaramVidas = null;
   this.vidasExtras = 3;
   this.tempoDisparoDuplo = 0;
   this.tempoEscudo = 0;
   this.tempoVelocidade = 0;
}
Nave.prototype = {
   atualizar: function() {
      var incremento = 
          this.velocidade * (this.tempoVelocidade > 0 ? 1.7 : 1) * this.animacao.decorrido / 1000;

      if (this.tempoDisparoDuplo > 0)
         this.tempoDisparoDuplo -= this.animacao.decorrido;
      if (this.tempoEscudo > 0)
         this.tempoEscudo -= this.animacao.decorrido;
      if (this.tempoVelocidade > 0)
         this.tempoVelocidade -= this.animacao.decorrido;
      
      if (this.teclado.pressionada(SETA_ESQUERDA) && this.x > 0)
         this.x -= incremento;
         
      if (this.teclado.pressionada(SETA_DIREITA) && 
               this.x < this.context.canvas.width - 36)
         this.x += incremento;
         
      if (this.teclado.pressionada(SETA_ACIMA) && this.y > 0)
         this.y -= incremento;
         
      if (this.teclado.pressionada(SETA_ABAIXO) &&
               this.y < this.context.canvas.height - 48)
         this.y += incremento;
   },
   desenhar: function() {
      if (this.teclado.pressionada(SETA_ESQUERDA))
         this.spritesheet.linha = 1;
      else if (this.teclado.pressionada(SETA_DIREITA))
         this.spritesheet.linha = 2;
      else
         this.spritesheet.linha = 0;      
      
      if (this.tempoDisparoDuplo > 0) {
         var ctx = this.context;
         ctx.save();
         ctx.globalAlpha = 0.35;
         ctx.fillStyle = '#ffe66d';
         ctx.beginPath();
         ctx.ellipse(this.x + 18, this.y + 26, 24, 28, 0, 0, 2 * Math.PI);
         ctx.fill();
         ctx.restore();
      }

      if (this.tempoEscudo > 0 && (this.tempoEscudo > 3000 || Math.floor(this.tempoEscudo / 150) % 2 == 1)) {
         var ctx = this.context;
         ctx.save();
         ctx.globalAlpha = 0.35;
         ctx.fillStyle = '#4dd8ff';
         ctx.beginPath();
         ctx.ellipse(this.x + 18, this.y + 26, 34, 36, 0, 0, 2 * Math.PI);
         ctx.fill();
         ctx.restore();
      }

      this.spritesheet.desenhar(this.x, this.y);
      this.spritesheet.proximoQuadro();
   },
   atirar: function() {
      if (this.animacao.sprites.indexOf(this) < 0) return;
      var t = new Tiro(this.context, this.imgTiro, this);
      this.animacao.novoSprite(t);
      this.colisor.novoSprite(t);

      if (this.tempoDisparoDuplo > 0) {
         t.x = this.x + 9;
         var t2 = new Tiro(this.context, this.imgTiro, this);
         t2.x = this.x + 27;
         t.pontos = 15;
         t2.pontos = 15;
         this.animacao.novoSprite(t2);
         this.colisor.novoSprite(t2);
      }
   },
   retangulosColisao: function() {
      // Estes valores vão sendo ajustados aos poucos
      var rets = 
      [ 
         {x: this.x+2, y: this.y+19, largura: 9, altura: 13},
         {x: this.x+13, y: this.y+3, largura: 10, altura: 33},
         {x: this.x+25, y: this.y+19, largura: 9, altura: 13}
      ];
      
      
      return rets;
   },
   colidiuCom: function(outro) {
      if (outro instanceof PowerUp) {
         this.tempoDisparoDuplo = 10000;
      }

      if (outro instanceof Escudo) {
         this.tempoEscudo = 15000;
      }

      if (outro instanceof Velocidade) {
         this.tempoVelocidade = 10000;
      }

      // Se colidiu com um Inimigo...
      if (outro instanceof Inimigo && this.tempoEscudo > 0) {
         this.animacao.excluirSprite(outro);
         this.colisor.excluirSprite(outro);

         var explosao = new Explosao(this.context, this.imgExplosao, outro.x, outro.y);
         this.animacao.novoSprite(explosao);
      }
      else if (outro instanceof Inimigo) {
         this.animacao.excluirSprite(this);
         this.animacao.excluirSprite(outro);
         this.colisor.excluirSprite(this);
         this.colisor.excluirSprite(outro);
         
         var exp1 = new Explosao(this.context, this.imgExplosao,
                                 this.x, this.y);
         var exp2 = new Explosao(this.context, this.imgExplosao,
                                 outro.x, outro.y);
         
         this.animacao.novoSprite(exp1);
         this.animacao.novoSprite(exp2);
         
         var nave = this;
         exp1.fimDaExplosao = function() {
            nave.vidasExtras--;
            
            if (nave.vidasExtras < 0) {
               if (nave.acabaramVidas) nave.acabaramVidas();
            }
            else {
               // Recolocar a nave no engine
               nave.colisor.novoSprite(nave);
               nave.animacao.novoSprite(nave);
               
               nave.posicionar();
               nave.tempoEscudo = 3000;
            }
         }
      }
   },
   posicionar: function() {
      var canvas = this.context.canvas;
      this.x = canvas.width / 2 - 18;  // 36 / 2
      this.y = canvas.height - 48;
   }
}