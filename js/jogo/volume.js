var VOLUME_CHAVE = 'gamedev_volume';

var volumeGeral = 0.8;

function lerVolume() {
   try {
      var salvo = localStorage.getItem(VOLUME_CHAVE);
      if (salvo !== null && !isNaN(parseFloat(salvo))) volumeGeral = Math.max(0, Math.min(1, parseFloat(salvo)));
   }
   catch (erro) {
   }
}

function aplicarVolume() {
   SOM_TIRO.volume = 0.2 * volumeGeral;
   SOM_EXPLOSAO.volume = 0.4 * volumeGeral;
   if (musicaAcao) musicaAcao.volume = volumeGeral;
}

function definirVolume(valor) {
   volumeGeral = valor / 100;
   document.getElementById('volume-valor').textContent = valor + '%';
   try {
      localStorage.setItem(VOLUME_CHAVE, volumeGeral);
   }
   catch (erro) {
   }
   aplicarVolume();
}

function abrirConfiguracoes() {
   var controle = document.getElementById('volume');
   controle.value = Math.round(volumeGeral * 100);
   document.getElementById('volume-valor').textContent = controle.value + '%';
   document.getElementById('modal-config').classList.add('visible');
}

function fecharConfiguracoes() {
   document.getElementById('modal-config').classList.remove('visible');
}

function carregarMusicas() {
   lerVolume();
   aplicarVolume();
   musicaAcao = new Audio();
   musicaAcao.preload = 'none';
   musicaAcao.src = 'snd/intercept-vector.mp3';
   musicaAcao.volume = volumeGeral;
   musicaAcao.loop = true;
}

function configAberta() {
   return document.getElementById('modal-config').classList.contains('visible');
}

function ajustarVolume(passo) {
   var controle = document.getElementById('volume');
   definirVolume(Math.max(0, Math.min(100, parseInt(controle.value, 10) + passo)));
   controle.value = Math.round(volumeGeral * 100);
}
