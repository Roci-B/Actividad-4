const formulario = document.getElementById('formulario-registro');

formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    document.querySelectorAll('.error').forEach(function (span) {
        span.textContent = '';
    });

    let esValido = true;

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const edad = document.getElementById('edad').value.trim();
    const pais = document.getElementById('pais').value;
    const terminos = document.getElementById('terminos').checked;

    // min 5 caracteres
    if (nombre.length < 5) {
        document.getElementById('error-nombre').textContent = 'El nombre debe tener al menos 5 caracteres.';
        esValido = false;
    }

    // formato de email 
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        document.getElementById('error-email').textContent = 'Ingresá un email con formato válido.';
        esValido = false;
    }

    // edad entre 18 y 60
    const edadNumero = Number(edad);
    if (edad === '' || isNaN(edadNumero) || edadNumero < 18 || edadNumero > 60) {
        document.getElementById('error-edad').textContent = 'La edad debe estar entre 18 y 60 años.';
        esValido = false;
    }

    // pais seleccionado
    if (pais === '') {
        document.getElementById('error-pais').textContent = 'Seleccioná un país.';
        esValido = false;
    }

    // terminos aceptados
    if (!terminos) {
        document.getElementById('error-terminos').textContent = 'Debés aceptar los términos y condiciones.';
        esValido = false;
    }

    if (esValido) {
        const parametros = new URLSearchParams({ nombre, email, edad, pais, terminos });
        window.location.href = 'resultado.html?' + parametros.toString();
    }
});
