function criacaoInimigos() {
   criadorInimigos = {
      ultimoInimigo: new Date().getTime(),
      intervalo: 1000,

      processar: function () {
         var agora = new Date().getTime();
         var pontos = painel.pontuacao;
         var nivel = pontos / PONTOS_POR_ONDA;
         var onda = ondaPorPontos(pontos);

         if (onda != ondaAtual) {
            ondaAtual = onda;
            mostrarAviso('Onda ' + onda);
         }

         if (agora - this.ultimoInimigo > this.intervalo) {
            novosInimigos(nivel);
            this.ultimoInimigo = agora;

            var minimo = Math.max(450, 1000 - 200 * nivel);
            var maximo = Math.max(800, 1500 - 200 * nivel);
            this.intervalo = minimo + Math.random() * (maximo - minimo);
         }
      }
   };

   animacao.novoProcessamento(criadorInimigos);
}

function intervaloDoPoder() {
   return 30000 + Math.random() * 5000;
}

function criacaoPowerUps() {
   criadorPowerUps = {
      ultimo: new Date().getTime(),
      intervalo: intervaloDoPoder(),

      processar: function () {
         var agora = new Date().getTime();

         if (nave.tempoDisparoDuplo > 0 || nave.tempoEscudo > 0 || nave.tempoVelocidade > 0)
            this.ultimo = agora;

         if (agora - this.ultimo > this.intervalo) {
            novoPowerUp();
            this.ultimo = agora;
            this.intervalo = intervaloDoPoder();
         }
      }
   };

   animacao.novoProcessamento(criadorPowerUps);
}

function novoPowerUp() {
   var tipos = [
      function () { return new PowerUp(context, imagens.powerup); },
      function () { return new Velocidade(context, imagens.velocidade); }
   ];

   if (ondaPorPontos(painel.pontuacao) >= 2)
      tipos.push(function () { return new Escudo(context, imagens.escudo); });

   lancarPowerUp(tipos[Math.floor(Math.random() * tipos.length)]());
}

function lancarPowerUp(powerup) {
   var caixa = powerup.retangulosColisao()[0];

   powerup.velocidade = 120;
   powerup.x = Math.floor(Math.random() * (canvas.width - caixa.largura + 1));
   powerup.y = -caixa.altura;

   animacao.novoSprite(powerup);
   colisor.novoSprite(powerup);
}

function novosInimigos(nivel) {
   var xsOcupados = [];
   var quantidade = Math.random() < Math.min(0.6, 0.2 + 0.1 * nivel) ? 2 : 1;

   for (var i = 0; i < quantidade; i++) {
      novoInimigo(nivel, xsOcupados);
   }
}

function novoInimigo(nivel, xsOcupados) {
   var imgInimigo = Math.random() < 0.5 ? imagens.escorpiao : imagens.vespa;
   var inimigo = new Inimigo(context, imgInimigo, imagens.explosao);

   inimigo.velocidade = Math.min(400 + 70 * nivel, 1000) + Math.random() * 200;

   do {
      inimigo.x = Math.floor(Math.random() * (canvas.width - inimigo.largura + 1));
   } while (xsOcupados.some(function (x) { return Math.abs(x - inimigo.x) < 150; }));
   xsOcupados.push(inimigo.x);

   inimigo.y = -inimigo.altura;

   animacao.novoSprite(inimigo);
   colisor.novoSprite(inimigo);
}
