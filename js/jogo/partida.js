function iniciarObjetos() {
   animacao = new Animacao(context);
   teclado = new Teclado(document);
   colisor = new Colisor();
   espaco = new Fundo(context, imagens.espaco);
   estrelas = new Fundo(context, imagens.estrelas);
   nuvens = new Fundo(context, imagens.nuvens);
   nave = new Nave(context, teclado, imagens.nave, imagens.explosao, imagens.laser);
   painel = new Painel(context, nave);

   animacao.novoSprite(espaco);
   animacao.novoSprite(estrelas);
   animacao.novoSprite(nuvens);
   animacao.novoSprite(painel);
   animacao.novoSprite(nave);

   colisor.novoSprite(nave);
   animacao.novoProcessamento(colisor);

   configuracoesIniciais();
}

function configuracoesIniciais() {
   espaco.velocidade = 60;
   estrelas.velocidade = 150;
   nuvens.velocidade = 500;

   nave.posicionar();
   nave.velocidade = 200;

   criacaoInimigos();
   criacaoPowerUps();

   nave.acabaramVidas = function () {
      animacao.desligar();
      gameOver();
   };

   colisor.aoColidir = function (o1, o2) {
      if ((o1 instanceof Tiro && o2 instanceof Inimigo) ||
         (o1 instanceof Inimigo && o2 instanceof Tiro))
         painel.pontuacao += (o1 instanceof Tiro ? o1 : o2).pontos;
   };
}

function reiniciarPartida() {
   esconderMenuPausa();
   limparObjetos();
   animacao.processarExclusoes();
   painel.pontuacao = 0;
   ondaAtual = 0;
   nave.vidasExtras = 3;
   nave.tempoDisparoDuplo = 0;
   nave.tempoEscudo = 0;
   nave.tempoVelocidade = 0;
   nave.posicionar();
   if (animacao.sprites.indexOf(nave) < 0) animacao.novoSprite(nave);
   if (colisor.sprites.indexOf(nave) < 0) colisor.novoSprite(nave);
   criadorInimigos.ultimoInimigo = new Date().getTime();
   criadorInimigos.intervalo = 1000;
   criadorPowerUps.ultimo = new Date().getTime();
   criadorPowerUps.intervalo = intervaloDoPoder();
   musicaAcao.currentTime = 0;
   musicaAcao.play().catch(function () {});
   animacao.ligar();
   ativarTiro(true);
}

function ativarTiro(ativar) {
   if (ativar) {
      teclado.disparou(ESPACO, function () {
         nave.atirar();
      });
   } else {
      teclado.disparou(ESPACO, null);
   }
}

function iniciarJogo() {
   document.getElementById('tela-inicial').classList.remove('visible');
   document.body.classList.add('em-jogo');
   ondaAtual = 0;
   document.getElementById('game-over').classList.remove('visible');

   criadorInimigos.ultimoInimigo = new Date().getTime();
   criadorInimigos.intervalo = 1000;
   criadorPowerUps.ultimo = new Date().getTime();
   criadorPowerUps.intervalo = intervaloDoPoder();
   painel.pontuacao = 0;

   ativarTiro(true);
   teclado.disparou(ENTER, pausarJogo);

   musicaAcao.play().catch(function () {});
   animacao.ligar();
}

function gameOver() {
   ativarTiro(false);
   teclado.disparou(ENTER, null);

   musicaAcao.pause();
   musicaAcao.currentTime = 0.0;

   var pontosFinais = painel.pontuacao;
   registrarPontuacao(pontosFinais);

   document.getElementById('game-over').textContent = 'GAME OVER · ' + pontosFinais + ' pts';
   document.getElementById('game-over').classList.add('visible');

   nave.vidasExtras = 3;
   nave.tempoDisparoDuplo = 0;
   nave.tempoEscudo = 0;
   nave.tempoVelocidade = 0;
   nave.posicionar();
   animacao.novoSprite(nave);
   colisor.novoSprite(nave);

   limparObjetos();
   mostrarTelaInicial();
}

function limparObjetos() {
   for (var i = 0; i < animacao.sprites.length; i++) {
      var sprite = animacao.sprites[i];
      if (sprite instanceof Inimigo || sprite instanceof PowerUp || sprite instanceof Escudo || sprite instanceof Velocidade || sprite instanceof Tiro || sprite instanceof Explosao) {
         animacao.excluirSprite(sprite);
         colisor.excluirSprite(sprite);
      }
   }
   colisor.processarExclusoes();
}
