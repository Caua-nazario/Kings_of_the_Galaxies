var indiceMenu = 1;

function abrirModal(titulo, idCorpo) {
   document.getElementById('modal-titulo').textContent = titulo;
   var corpos = document.querySelectorAll('.modal-corpo');
   for (var i = 0; i < corpos.length; i++) {
      corpos[i].style.display = corpos[i].id == idCorpo ? '' : 'none';
   }
   document.getElementById('modal').classList.add('visible');
}

function fecharModal() {
   document.getElementById('modal').classList.remove('visible');
}

function abrirControles() {
   abrirModal('Controles', 'modal-controles');
}

function abrirRankingCompleto() {
   document.getElementById('modal-ranking').innerHTML = linhasRanking(obterRanking(), 10);
   abrirModal('Ranking completo', 'modal-ranking');
}

function menuAtivo() {
   return document.getElementById('tela-inicial').classList.contains('visible') &&
      !document.getElementById('modal').classList.contains('visible') &&
      !configAberta();
}

function atualizarSelecaoMenu() {
   var botoes = document.querySelectorAll('.acoes button');
   for (var i = 0; i < botoes.length; i++) {
      botoes[i].classList.toggle('selecionado', i == indiceMenu);
   }
}

function navegarMenu(passo) {
   if (configAberta()) return ajustarVolume(passo * 10);
   if (!menuAtivo()) return;
   var total = document.querySelectorAll('.acoes button').length;
   indiceMenu = Math.max(0, Math.min(total - 1, indiceMenu + passo));
   atualizarSelecaoMenu();
}

function ativarMenu() {
   if (configAberta()) fecharConfiguracoes();
   else if (document.getElementById('modal').classList.contains('visible')) fecharModal();
   else if (menuAtivo()) document.querySelectorAll('.acoes button')[indiceMenu].click();
}

function mostrarTelaInicial() {
   // Desenha o fundo animado parado sob o menu
   context.drawImage(imagens.espaco, 0, 0, canvas.width, canvas.height);
   renderizarRanking();
   indiceMenu = 1;
   atualizarSelecaoMenu();
   teclado.disparou(SETA_ESQUERDA, function () { navegarMenu(-1); });
   teclado.disparou(SETA_DIREITA, function () { navegarMenu(1); });
   teclado.disparou(LETRA_A, function () { navegarMenu(-1); });
   teclado.disparou(LETRA_D, function () { navegarMenu(1); });
   teclado.disparou(ESPACO, ativarMenu);
   teclado.disparou(ENTER, ativarMenu);
   document.body.classList.remove('em-jogo');
   document.getElementById('tela-inicial').classList.add('visible');
}

function alternarTelaCheia() {
   var botao = document.getElementById('botao-tela-cheia');
   botao.blur();
   if (document.fullscreenElement) {
      document.exitFullscreen().catch(function () {});
   }
   else {
      document.documentElement.requestFullscreen().catch(function () {});
   }
}

function atualizarBotaoTelaCheia() {
   document.getElementById('botao-tela-cheia').textContent = document.fullscreenElement ? 'SAIR DA TELA CHEIA' : 'TELA CHEIA';
}

function ligarTelaCheia() {
   if (!document.fullscreenEnabled) {
      document.getElementById('botao-tela-cheia').style.display = 'none';
      return;
   }
   document.addEventListener('fullscreenchange', atualizarBotaoTelaCheia);
}

function ligarBotoes() {
   document.getElementById('botao-tela-cheia').addEventListener('click', alternarTelaCheia);
   document.getElementById('btn-controles').addEventListener('click', abrirControles);
   document.getElementById('btn-jogar').addEventListener('click', iniciarJogo);
   document.getElementById('btn-ranking-completo').addEventListener('click', abrirRankingCompleto);
   document.getElementById('btn-configuracoes').addEventListener('click', abrirConfiguracoes);
   document.getElementById('modal-config').addEventListener('click', function (evento) {
      if (evento.target === this) fecharConfiguracoes();
   });
   document.getElementById('volume').addEventListener('input', function () {
      definirVolume(this.value);
   });
   document.getElementById('btn-voltar-config').addEventListener('click', fecharConfiguracoes);
   document.getElementById('modal').addEventListener('click', function (evento) {
      if (evento.target === this) fecharModal();
   });
   document.getElementById('btn-voltar-modal').addEventListener('click', fecharModal);
   document.getElementById('btn-continuar').addEventListener('click', function () { escolherPausa(0); });
   document.getElementById('btn-reiniciar').addEventListener('click', function () { escolherPausa(1); });
}

function ajustarCanvas() {
   var shell = document.querySelector('.game-shell');
   if (!shell.clientHeight) return;
   var largura = Math.min(Math.max(Math.round(500 * shell.clientWidth / shell.clientHeight), 500), 890);
   if (largura == canvas.width) return;
   var anterior = canvas.width;
   canvas.width = largura;
   if (nave) nave.x = nave.x * largura / anterior;
   redesenharCanvas();
}

function redesenharCanvas() {
   if (!imagens || !imagens.espaco || !imagens.espaco.naturalWidth) return;
   if (!animacao || document.getElementById('tela-inicial').classList.contains('visible')) {
      context.drawImage(imagens.espaco, 0, 0, canvas.width, canvas.height);
   } else if (!animacao.ligado) {
      for (var i in animacao.sprites) animacao.sprites[i].desenhar();
   }
}
