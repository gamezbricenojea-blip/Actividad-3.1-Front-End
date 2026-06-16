

const formulario = document.getElementById('loginForm');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const usuarioInput = document.getElementById('usuario').value;
    const contrasenaInput = document.getElementById('contrasena').value;

    localStorage.setItem('usuarioGuardado', usuarioInput);
    localStorage.setItem('contrasenaGuardada', contrasenaInput);

    console.log('Datos guardados con éxito.');
    alert('¡Datos de inicio de sesión guardados localmente!');
    
    formulario.reset();
});