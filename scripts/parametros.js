const parametros = new URLSearchParams(window.location.search);
const tarjeta = document.getElementById('tarjeta-resultado');
 
const nombre = parametros.get('nombre');
const email = parametros.get('email');
const edad = parametros.get('edad');
const pais = parametros.get('pais');
const terminos = parametros.get('terminos');
 
if (nombre) {
  tarjeta.innerHTML =
    '<p><strong>Nombre:</strong> ' + nombre + '</p>' +
    '<p><strong>Email:</strong> ' + email + '</p>' +
    '<p><strong>Edad:</strong> ' + edad + ' años</p>' +
    '<p><strong>País:</strong> ' + pais + '</p>';

} else {
  tarjeta.innerHTML = '<p>No se recibieron datos. Volvé al formulario para completarlo.</p>';
}
 