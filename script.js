function handleLogin(event) {
    event.preventDefault();
    

    const usuarioInput = document.getElementById('usuario');
    const contraseñaInput = document.getElementById('contraseña');
    const errorMessage = document.getElementById('errorMessage');
    
    const usuario = usuarioInput.value;
    const contraseña = contraseñaInput.value;
    

    if (usuario === 'admin' && contraseña === '123456') {
        localStorage.setItem('logged', 'true');
        
        window.location.href = 'private.html';
    } else {

        errorMessage.style.display = 'block';
        

        usuarioInput.value = '';
        contraseñaInput.value = '';
        

        setTimeout(function() {
            errorMessage.style.display = 'none';
        }, 3000);
    }
}


function checkIfAlreadyLogged() {
    const logged = localStorage.getItem('logged');
    if (logged === 'true') {
        window.location.href = 'private.html';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    checkIfAlreadyLogged();
    

    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});