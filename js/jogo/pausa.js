var indicePausa = 0;

function pausarJogo() {
   if (animacao.ligado) {
      animacao.desligar();
      musicaAcao.pause();
      ativarTiro(false);
      mostrarMenuPausa();
   } else {
      esconderMenuPausa();
      criadorInimigos.ultimoInimigo = new Date().getTime();
      criadorPowerUps.ultimo = new Date().getTime();
      musicaAcao.play().catch(function () {});
      animacao.ligar();
      ativarTiro(true);
   }
}

function mostrarMenuPausa() {
   indicePausa = 0;
   atualizarSelecaoPausa();
   document.getElementById('tela-pausa').classList.add('visible');
   teclado.disparou(SETA_ACIMA, function () { navegarPausa(-1); });
   teclado.disparou(SETA_ABAIXO, function () { navegarPausa(1); });
   teclado.disparou(LETRA_W, function () { navegarPausa(-1); });
   teclado.disparou(LETRA_S, function () { navegarPausa(1); });
   teclado.disparou(ESPACO, confirmarPausa);
}

function esconderMenuPausa() {
   document.getElementById('tela-pausa').classList.remove('visible');
   teclado.disparou(SETA_ACIMA, null);
   teclado.disparou(SETA_ABAIXO, null);
   teclado.disparou(LETRA_W, null);
   teclado.disparou(LETRA_S, null);
}

function atualizarSelecaoPausa() {
   var botoes = document.querySelectorAll('.acoes-pausa button');
   for (var i = 0; i < botoes.length; i++) {
      botoes[i].classList.toggle('selecionado', i == indicePausa);
   }
}

function navegarPausa(passo) {
   indicePausa = Math.max(0, Math.min(1, indicePausa + passo));
   atualizarSelecaoPausa();
}

function confirmarPausa() {
   if (indicePausa == 0) pausarJogo();
   else reiniciarPartida();
}

function escolherPausa(indice) {
   indicePausa = indice;
   atualizarSelecaoPausa();
   confirmarPausa();
}
