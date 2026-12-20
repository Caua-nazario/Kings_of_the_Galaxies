var imagensComErro = 0;

function carregarImagens() {
   imagens = {
      espaco: 'fundo-espaco.png',
      estrelas: 'fundo-estrelas.png',
      nuvens: 'fundo-nuvens.png',
      nave: 'nave-spritesheet.png',
      escorpiao: 'escorpiao.png',
      vespa: 'vespa.png',
      explosao: 'explosao.png',
      laser: 'laser.png',
      powerup: 'powerup.png',
      escudo: 'escudo.png',
      velocidade: 'velocidade.png'
   };

   for (var i in imagens) {
      var img = new Image();
      img.src = 'img/' + imagens[i];
      img.onload = carregando;
      img.onerror = function () {
         imagensComErro++;
         carregando();
      };
      totalImagens++;
      imagens[i] = img;
   }
}

function carregando() {
   context.save();

   if (imagens.espaco.naturalWidth) context.drawImage(imagens.espaco, 0, 0, canvas.width, canvas.height);

   // Overlay escuro
   context.fillStyle = 'rgba(5, 11, 20, 0.55)';
   context.fillRect(0, 0, canvas.width, canvas.height);

   context.fillStyle = '#d8e6ef';
   context.font = '700 36px Orbitron, sans-serif';
   context.textAlign = 'center';
   context.fillText('GameDev', canvas.width / 2, 180);

   context.fillStyle = '#2ec4b6';
   context.font = '600 16px Rajdhani, sans-serif';
   context.fillText('CARREGANDO...', canvas.width / 2, 220);

   carregadas++;
   var tamanhoTotal = 280;
   var tamanho = carregadas / totalImagens * tamanhoTotal;
   var barX = (canvas.width - tamanhoTotal) / 2;

   context.fillStyle = 'rgba(46, 196, 182, 0.2)';
   context.fillRect(barX, 250, tamanhoTotal, 8);
   context.fillStyle = '#2ec4b6';
   context.fillRect(barX, 250, tamanho, 8);

   context.restore();

   if (carregadas == totalImagens) {
      if (imagensComErro) {
         context.fillStyle = '#ff6b6b';
         context.font = '600 16px Rajdhani, sans-serif';
         context.textAlign = 'center';
         context.fillText('Falha ao carregar ' + imagensComErro + ' imagem(ns)', canvas.width / 2, 300);
         context.fillText('Verifique a pasta img/ do jogo', canvas.width / 2, 324);
         return;
      }
      iniciarObjetos();
      mostrarTelaInicial();
   }
}
