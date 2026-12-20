var RANKING_KEY = 'gamedev_ranking_v2';

var RANKING_INICIAL = [
   {nome: 'CAUA NAZARIO', pontos: 5000},
   {nome: 'LUAN NAZARIO', pontos: 4500},
   {nome: 'RODRIGO', pontos: 3750},
   {nome: 'JOAO GABRIEL', pontos: 3000},
   {nome: 'GUSTAVO SZ', pontos: 2500}
];

var RANKING_TOP = 5;

var CARACTERES_INVISIVEIS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u061C\u200B-\u200F\u2028\u2029\u202A-\u202E\u2060-\u2069\uFEFF]/g;

/* —— Ranking —— */
function obterRanking() {
   try {
      var raw = localStorage.getItem(RANKING_KEY);
      var lista = raw ? JSON.parse(raw) : RANKING_INICIAL.slice();
      return Array.isArray(lista) ? lista.filter(registroValido) : [];
   } catch (e) {
      return [];
   }
}

function registroValido(registro) {
   return !!registro && typeof registro.nome == 'string' && registro.nome.length <= 12 &&
      typeof registro.pontos == 'number' && isFinite(registro.pontos) && registro.pontos >= 0;
}

function salvarRanking(lista) {
   try {
      localStorage.setItem(RANKING_KEY, JSON.stringify(lista.slice(0, 10)));
   } catch (e) {
   }
}

function registrarPontuacao(pontos) {
   if (!pontos || pontos <= 0) return;

   var lista = obterRanking();
   var entraNoTop = lista.length < RANKING_TOP || pontos > lista[RANKING_TOP - 1].pontos;

   if (!entraNoTop) return;

   var nome = prompt('Nova pontuação no ranking!\nDigite seu nome (máx. 12 letras):', 'Piloto');
   if (nome === null) return;
   nome = nome.replace(CARACTERES_INVISIVEIS, '').replace(/\s+/g, ' ').trim();
   nome = (nome || 'Piloto').substring(0, 12).toUpperCase();

   lista.push({ nome: nome, pontos: pontos });
   lista.sort(function (a, b) { return b.pontos - a.pontos; });
   salvarRanking(lista);
}

var CORES_TROFEU = ['#e8c547', '#b8c5d0', '#c48a4a'];

function trofeu(cor) {
   return '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="' + cor + '" d="M6 3h12v5a6 6 0 0 1-12 0V3zM2.5 4H6v3a3 3 0 0 1-3.5-3zM21.5 4H18v3a3 3 0 0 0 3.5-3zM10 14h4v3h3v2H7v-2h3v-3z"/></svg>';
}

function escaparHtml(texto) {
   return String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function linhasRanking(lista, limite) {
   if (!lista.length) return '<li class="rank-empty">Nenhum recorde ainda — seja o primeiro!</li>';
   return lista.slice(0, limite).map(function (item, i) {
      return '<li>' +
         '<span class="rank-icone">' + (i < 3 ? trofeu(CORES_TROFEU[i]) : '') + '</span>' +
         '<span class="rank-pos">' + (i + 1) + 'º</span>' +
         '<span class="rank-nome">' + escaparHtml(item.nome) + '</span>' +
         '<span class="rank-pts">' + item.pontos + ' pts</span>' +
         '</li>';
   }).join('');
}

function renderizarRanking() {
   document.getElementById('lista-ranking').innerHTML = linhasRanking(obterRanking(), RANKING_TOP);
}
