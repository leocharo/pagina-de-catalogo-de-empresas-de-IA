// Alternar visibilidad de contraseña
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const button = field.nextElementSibling;

    if (field.type === 'password') {
        field.type = 'text';
        button.textContent = '🙈';
    } else {
        field.type = 'password';
        button.textContent = '👁️';
    }
}

// Cambiar a formulario de registro
function switchToRegister() {
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('registerForm').classList.add('active');
    clearAlerts();
}

// Cambiar a formulario de login
function switchToLogin() {
    document.getElementById('registerForm').classList.remove('active');
    document.getElementById('loginForm').classList.add('active');
    clearAlerts();
}

// Limpiar alertas
function clearAlerts() {
    document.querySelectorAll('.alert').forEach(alert => {
        alert.classList.remove('show');
    });
}

// Mostrar alerta
function showAlert(type, message, formType) {
    const alertId = formType === 'login' ? 'loginAlert' : 'registerAlert';
    const alert = document.getElementById(alertId);

    alert.className = `alert ${type} show`;
    alert.textContent = message;

    setTimeout(() => {
        alert.classList.remove('show');
    }, 5000);
}

// Manejar login (simulado - conectar con backend)
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Validación básica
    if (!email || !password) {
        showAlert('alert-error', 'Por favor completa todos los campos', 'login');
        return;
    }

    // Simulación de login (aquí conectarás con tu backend PHP)
    console.log('Login attempt:', { email, password });

    // Ejemplo de respuesta exitosa
    showAlert('alert-success', '¡Inicio de sesión exitoso! Redirigiendo...', 'login');

    // Aquí harás la petición real a tu backend:
    /*
    fetch('tu-backend-url/login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showAlert('alert-success', 'Login exitoso', 'login');
            // Guardar token y redirigir
            localStorage.setItem('token', data.token);
            setTimeout(() => window.location.href = 'dashboard.html', 1500);
        } else {
            showAlert('alert-error', data.message, 'login');
        }
    })
    .catch(error => {
        showAlert('alert-error', 'Error de conexión', 'login');
    });
    */
}

// Manejar registro (simulado - conectar con backend)
function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const role = document.getElementById('registerRole').value;

    // Validaciones
    if (!name || !email || !password || !confirmPassword || !role) {
        showAlert('alert-error', 'Por favor completa todos los campos', 'register');
        return;
    }

    if (password !== confirmPassword) {
        showAlert('alert-error', 'Las contraseñas no coinciden', 'register');
        return;
    }

    if (password.length < 8) {
        showAlert('alert-error', 'La contraseña debe tener al menos 8 caracteres', 'register');
        return;
    }

    if (!document.getElementById('acceptTerms').checked) {
        showAlert('alert-error', 'Debes aceptar los términos y condiciones', 'register');
        return;
    }

    // Simulación de registro (aquí conectarás con tu backend PHP)
    console.log('Register attempt:', { name, email, password, role });

    // Ejemplo de respuesta exitosa
    showAlert('alert-success', '¡Cuenta creada exitosamente! Redirigiendo al login...', 'register');

    setTimeout(() => {
        switchToLogin();
    }, 2000);

    // Aquí harás la petición real a tu backend:
    /*
    fetch('tu-backend-url/register.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password, role })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showAlert('alert-success', 'Registro exitoso', 'register');
            setTimeout(() => switchToLogin(), 2000);
        } else {
            showAlert('alert-error', data.message, 'register');
        }
    })
    .catch(error => {
        showAlert('alert-error', 'Error de conexión', 'register');
    });
    */
}