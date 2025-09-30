function registrarUsuario(event) {
    event.preventDefault(); // Evita recarga de página

    // Obtener valores de los campos
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correoRegistro").value.trim();
    const contrasena = document.getElementById("contrasenaRegistro").value;

    // Validar nombre (solo letras y espacios, mínimo 2 caracteres)
    const regexNombre = /^[A-Za-zÀ-ÿ\u00f1\u00d1'’\-\s]{2,}$/;
    if (!regexNombre.test(nombre)) {
        Swal.fire({
            icon: "error",
            title: "Nombre inválido",
            text: "Ingresa un nombre válido (solo letras y espacios, mínimo 2 caracteres)"
        });
        return false;
    }

    // Validar correo
    const regexCorreo = /^[^\s@]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
    if (!regexCorreo.test(correo)) {
        Swal.fire({
            icon: "error",
            title: "Correo inválido",
            text: "Ingresa un correo válido"
        });
        return false;
    }

    // Validar contraseña (mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número)
    const regexContrasena = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!regexContrasena.test(contrasena)) {
        Swal.fire({
            icon: "error",
            title: "Contraseña inválida",
            text: "La contraseña debe tener mínimo 8 caracteres, 1 mayúscula, 1 minúscula y 1 número"
        });
        return false;
    }

    // Simulación de registro exitoso
    Swal.fire({
        icon: "success",
        title: "Registro exitoso",
        html: `Bienvenido, <b>${nombre}</b>.<br>Se ha registrado el correo: <b>${correo}</b>`
    }).then(() => {
        // Redirigir a la siguiente página
        window.location.href = "registropersonal.html";
    });

    return false;
}

// Asociar la función al formulario después de que cargue el DOM
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");
    form.addEventListener("submit", registrarUsuario);
});
