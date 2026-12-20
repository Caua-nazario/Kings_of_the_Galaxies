// Canvas e Context
var canvas = document.getElementById('canvas_animacao');

var context = canvas.getContext('2d');

// Variáveis principais
var imagens, animacao, teclado, colisor, nave, criadorInimigos, criadorPowerUps, espaco, estrelas, nuvens, painel;

var totalImagens = 0, carregadas = 0;

var musicaAcao, avisoTimer, ondaAtual = 0;
