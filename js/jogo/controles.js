function ligarControlesToque() {
   document.querySelectorAll('[data-tecla]').forEach(function (botao) {
      var tecla = Number(botao.getAttribute('data-tecla'));

      botao.addEventListener('pointerdown', function (evento) {
         evento.preventDefault();
         teclado.apertar(tecla);
      });

      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (tipo) {
         botao.addEventListener(tipo, function () {
            teclado.soltar(tecla);
         });
      });
   });
}

function nomeControle(controle) {
   if (/xbox|045e/i.test(controle.id)) return 'Xbox';
   if (/playstation|dualshock|dualsense|sony|054c/i.test(controle.id)) return 'PlayStation';
   return 'genérico';
}

window.addEventListener('gamepadconnected', function (evento) {
   mostrarAviso('Controle ' + nomeControle(evento.gamepad) + ' conectado');
});

window.addEventListener('gamepaddisconnected', function () {
   mostrarAviso('Controle desconectado');
});
