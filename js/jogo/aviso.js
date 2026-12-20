function mostrarAviso(texto) {
   var aviso = document.getElementById('aviso');
   aviso.textContent = texto;
   aviso.classList.add('visible');
   clearTimeout(avisoTimer);
   avisoTimer = setTimeout(function () {
      aviso.classList.remove('visible');
   }, 2500);
}
