// Códigos de teclas - aqui vão todos os que forem necessários
var SETA_ESQUERDA = 37;
var SETA_ACIMA = 38;
var SETA_DIREITA = 39;
var SETA_ABAIXO = 40;
var ESPACO = 32;
var ENTER = 13;
var LETRA_A = 65;
var LETRA_W = 87;
var LETRA_D = 68;
var LETRA_S = 83;

var EQUIVALENTES = [];
EQUIVALENTES[SETA_ESQUERDA] = LETRA_A;
EQUIVALENTES[SETA_ACIMA] = LETRA_W;
EQUIVALENTES[SETA_DIREITA] = LETRA_D;
EQUIVALENTES[SETA_ABAIXO] = LETRA_S;

var BOTOES_TIRO = [0];
var BOTOES_PAUSA = [8, 9];
var TECLAS_JOGO = [SETA_ESQUERDA, SETA_ACIMA, SETA_DIREITA, SETA_ABAIXO, ESPACO, ENTER];

function padsConectados() {
   return navigator.getGamepads ? navigator.getGamepads() : [];
}

function botaoApertado(pad, indice) {
   return pad.buttons[indice] && pad.buttons[indice].pressed;
}

function direcaoChapeu(pad) {
   var t = (pad.axes[9] + 1) * 3.5;
   var h = Math.round(t);
   return Math.abs(t - h) < 0.15 && h <= 7 ? h : -1;
}

function Teclado(elemento) {
   this.elemento = elemento;

   // Array de teclas pressionadas
   this.pressionadas = [];

   // Array de teclas disparadas
   this.disparadas = [];

   // Funções de disparo registradas
   this.funcoesDisparo = [];
   this.anterior = [];

   var teclado = this;

   elemento.addEventListener('keydown', function(evento) {
      if (TECLAS_JOGO.indexOf(evento.keyCode) >= 0) evento.preventDefault();
      teclado.apertar(evento.keyCode);
   });

   elemento.addEventListener('keyup', function(evento) {
      teclado.soltar(evento.keyCode);
   });

   window.addEventListener('blur', function() {
      teclado.pressionadas = [];
      teclado.disparadas = [];
   });

   (function sondar() {
      teclado.sondarControle();
      requestAnimationFrame(sondar);
   })();
}
Teclado.prototype = {
   pressionada: function(tecla) {
      return this.pressionadas[tecla] || this.pressionadas[EQUIVALENTES[tecla]] ||
         this.controle(tecla);
   },
   controle: function(tecla) {
      var pads = padsConectados();
      for (var i = 0; i < pads.length; i++) {
         var p = pads[i];
         if (!p) continue;
         var h = direcaoChapeu(p);
         if (tecla == SETA_ESQUERDA && (botaoApertado(p, 14) || p.axes[0] < -0.5 || (h >= 5 && h <= 7))) return true;
         if (tecla == SETA_DIREITA && (botaoApertado(p, 15) || p.axes[0] > 0.5 || (h >= 1 && h <= 3))) return true;
         if (tecla == SETA_ACIMA && (botaoApertado(p, 12) || p.axes[1] < -0.5 || h == 7 || h == 0 || h == 1)) return true;
         if (tecla == SETA_ABAIXO && (botaoApertado(p, 13) || p.axes[1] > 0.5 || (h >= 3 && h <= 5))) return true;
      }
      return false;
   },
   apertar: function(tecla) {
      this.pressionadas[tecla] = true;

      // Disparar somente se for o primeiro keydown da tecla
      if (this.funcoesDisparo[tecla] && !this.disparadas[tecla]) {
         this.disparadas[tecla] = true;
         this.funcoesDisparo[tecla] () ;
      }
   },
   soltar: function(tecla) {
      this.pressionadas[tecla] = false;
      this.disparadas[tecla] = false;
   },
   sondarControle: function() {
      this.atualizarBotao(ESPACO, this.botoesApertados(BOTOES_TIRO));
      this.atualizarBotao(ENTER, this.botoesApertados(BOTOES_PAUSA));
      this.atualizarBotao(SETA_ESQUERDA, this.controle(SETA_ESQUERDA));
      this.atualizarBotao(SETA_DIREITA, this.controle(SETA_DIREITA));
      this.atualizarBotao(SETA_ACIMA, this.controle(SETA_ACIMA));
      this.atualizarBotao(SETA_ABAIXO, this.controle(SETA_ABAIXO));
   },
   atualizarBotao: function(tecla, agora) {
      if (agora && !this.anterior[tecla]) this.apertar(tecla);
      if (!agora && this.anterior[tecla]) this.soltar(tecla);
      this.anterior[tecla] = agora;
   },
   botoesApertados: function(botoes) {
      var pads = padsConectados();
      for (var i = 0; i < pads.length; i++) {
         for (var j = 0; j < botoes.length; j++) {
            if (pads[i] && botaoApertado(pads[i], botoes[j])) return true;
         }
      }
      return false;
   },
   disparou: function(tecla, callback) {
      this.funcoesDisparo[tecla] = callback;
   }
}