function Animacao(context) {
   this.context = context;
   this.sprites = [];
   this.ligado = false;
   this.processamentos = [];
   this.spritesExcluir = [];
   this.ultimoCiclo = 0;
   this.decorrido = 0;
}
Animacao.prototype = {
   novoSprite: function(sprite) {
      this.sprites.push(sprite);
      sprite.animacao = this;
   },
   ligar: function() {
      cancelAnimationFrame(this.quadro);
      this.ultimoCiclo = 0;
      this.ligado = true;
      this.proximoFrame();
   },
   desligar: function() {
      this.ligado = false;
      cancelAnimationFrame(this.quadro);
   },
   proximoFrame: function() {
      // Posso continuar?
      if ( ! this.ligado ) return;
      
      var agora = new Date().getTime();
      if (this.ultimoCiclo == 0) this.ultimoCiclo = agora;
      this.decorrido = Math.min(agora - this.ultimoCiclo, 100);

      // Atualizamos o estado dos sprites
      for (var i in this.sprites)
         this.sprites[i].atualizar();

      // Desenhamos os sprites
      for (var i in this.sprites)
         this.sprites[i].desenhar();
         
      // Processamentos gerais
      for (var i in this.processamentos)
         this.processamentos[i].processar();
         
      // Processamento de exclusões
      this.processarExclusoes();
      
      // Atualizar o instante do último ciclo
      this.ultimoCiclo = agora;

      // Chamamos o próximo ciclo
      var animacao = this;
      this.quadro = requestAnimationFrame(function() {
         animacao.proximoFrame();
      });
   },
   novoProcessamento: function(processamento) {
      this.processamentos.push(processamento);
      processamento.animacao = this;
   },
   excluirSprite: function(sprite) {
      this.spritesExcluir.push(sprite);
   },
   processarExclusoes: function() {
      // Criar novos arrays
      var novoSprites = [];
      
      // Adicionar somente se não constar no array de excluídos
      for (var i in this.sprites) {
         if (this.spritesExcluir.indexOf(this.sprites[i]) == -1)
            novoSprites.push(this.sprites[i]);
      }
      
      // Limpar os arrays de exclusões
      this.spritesExcluir = [];
      
      // Substituir os arrays velhos pelos novos
      this.sprites = novoSprites;
   }
}