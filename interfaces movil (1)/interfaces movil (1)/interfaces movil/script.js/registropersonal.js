document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form-container");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita recargar la página

        // Capturamos los valores de los campos
        const duiInput = document.getElementById("dui");
        let dui = duiInput.value.trim();
        const nombre = document.getElementById("nombre").value.trim();
        const genero = document.getElementById("genero").value;
        const nacimientoInput = document.getElementById("nacimiento");
        const nacimiento = new Date(nacimientoInput.value);
        const correo = document.getElementById("correo").value.trim();
        const telefono = document.getElementById("telefono").value.trim();

        // Validaciones básicas
        if (!dui || !nombre || !genero || !nacimientoInput.value || !correo || !telefono) {
            Swal.fire("Error", "Todos los campos son obligatorios", "error");
            return;
        }

        // Formatear DUI: agregar guion después del octavo dígito
        dui = dui.replace(/\D/g, ""); // Eliminar cualquier no número
        if (dui.length > 8) {
            dui = dui.slice(0, 8) + "-" + dui.slice(8, 9);
        }
        duiInput.value = dui;

        // Validar DUI
        const duiRegex = /^\d{8}-\d$/;
        if (!duiRegex.test(dui)) {
            Swal.fire("Error", "Ingresa un DUI válido (formato 00000000-0)", "error");
            return;
        }

        // Validar correo
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo)) {
            Swal.fire("Error", "Ingresa un correo válido", "error");
            return;
        }

        // Validar teléfono: solo números, entre 8 y 10 dígitos
        const telRegex = /^\d{8,10}$/;
        if (!telRegex.test(telefono)) {
            Swal.fire("Error", "Ingresa un número de teléfono válido", "error");
            return;
        }

        // Validar fecha de nacimiento: fecha válida y no futura
        const hoy = new Date();
        if (isNaN(nacimiento.getTime()) || nacimiento > hoy) {
            Swal.fire("Error", "Ingresa una fecha de nacimiento válida", "error");
            return;
        }

        // Todo correcto: mostrar alerta de éxito y redirigir
        Swal.fire({
            icon: "success",
            title: "Registro exitoso",
            text: "Tus datos han sido validados correctamente"
        }).then(() => {
            window.location.href = "planes.html";
        });
    });

    // Formateo de DUI mientras se escribe
    const duiInput = document.getElementById("dui");
    duiInput.addEventListener("input", () => {
        let valor = duiInput.value.replace(/\D/g, "");
        if (valor.length > 8) {
            valor = valor.slice(0, 8) + "-" + valor.slice(8, 9);
        }
        duiInput.value = valor;
    });
});
