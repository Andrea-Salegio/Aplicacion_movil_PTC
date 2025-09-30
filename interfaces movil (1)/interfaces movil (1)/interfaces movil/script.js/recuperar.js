document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("formRecuperar");
    form.addEventListener("submit", recuperarContrasena);
});

function recuperarContrasena(event) {
    event.preventDefault(); // Evita recarga de página

    let correo = document.getElementById("correoRecuperar").value.trim();

    // Validar correo
    let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
        Swal.fire("Error", "Ingresa un correo válido", "error");
        return;
    }

    // Simulación de envío
    Swal.fire({
        title: "Recuperación de contraseña",
        icon: "success",
        text: `Hemos enviado un correo a: ${correo}`
    }).then(() => {
        // Redirigir al login
        window.location.href = "login.html";
    });
}
