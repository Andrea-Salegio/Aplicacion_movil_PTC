function iniciarSesion(event) {
    event.preventDefault(); // Evita que el formulario recargue la página

    // Obtener valores
    let correo = document.getElementById("correo").value.trim();
    let contrasena = document.getElementById("contrasena").value;

    // Validar correo: 
    // - Algo antes de @
    // - Dominio válido con letras, números o guiones
    // - Extensión de al menos 2 caracteres, puede incluir dominios internacionales
    const regexCorreo = /^[^\s@]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
    if (!regexCorreo.test(correo)) {
        Swal.fire({
            icon: "error",
            title: "Correo inválido",
            text: "Ingresa un correo válido"
        });
        return false;
    }

    // Validar contraseña: mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
    const regexContrasena = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!regexContrasena.test(contrasena)) {
        Swal.fire({
            icon: "error",
            title: "Contraseña inválida",
            text: "La contraseña debe tener mínimo 8 caracteres, 1 mayúscula, 1 minúscula y 1 número"
        });
        return false;
    }

    // Inicio de sesión simulado
    Swal.fire({
        icon: "success",
        title: "Inicio de sesión correcto",
        text: `Bienvenido, ${correo}`
    }).then(() => {
        // Redirigir a la página principal o planes
        window.location.href = "principal.html";
    });

    return false;
}

// Asociar la función al formulario después de que el DOM esté cargado
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");
    form.addEventListener("submit", iniciarSesion);
});
