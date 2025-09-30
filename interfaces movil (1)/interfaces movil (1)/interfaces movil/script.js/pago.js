function validarFormulario() {
    let titular = document.getElementById("titular").value.trim();
    let tarjeta = document.getElementById("tarjeta").value.trim();
    let cvv = document.getElementById("cvv").value.trim();
    let vencimiento = document.getElementById("vencimiento").value.trim();
    let postal = document.getElementById("postal").value.trim();
    let calle = document.getElementById("calle").value.trim();
    let numero = document.getElementById("numero").value.trim();
    let colonia = document.getElementById("colonia").value.trim();
    let departamento = document.getElementById("departamento").value.trim();
    let municipio = document.getElementById("municipio").value.trim();
    let periodo = document.getElementById("periodo").value;
    let terms = document.getElementById("terms").checked;

    // Validar titular: letras, acentos y espacios
    if(!/^[A-Za-zÀ-ÿ\s]+$/.test(titular)){
        Swal.fire("Error", "El nombre del titular solo debe contener letras y espacios", "error");
        return false;
    }

    // Validar número de tarjeta
    if(!/^\d{16}$/.test(tarjeta)){
        Swal.fire("Error", "El número de tarjeta debe tener 16 dígitos", "error");
        return false;
    }

    // Validar CVV
    if(!/^\d{3}$/.test(cvv)){
        Swal.fire("Error", "El CVV debe tener 3 dígitos", "error");
        return false;
    }

    // Validar vencimiento (MM/AA)
    if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(vencimiento)){
        Swal.fire("Error", "El vencimiento debe estar en formato MM/AA", "error");
        return false;
    }

    // Validar código postal
    if(!/^\d{3,10}$/.test(postal)){
        Swal.fire("Error", "El código postal debe tener entre 3 y 10 números", "error");
        return false;
    }

    // Validar campos de dirección
    if(calle === "" || numero === "" || colonia === "" || departamento === "" || municipio === ""){
        Swal.fire("Error", "Todos los campos de dirección son obligatorios", "error");
        return false;
    }

    // Validar periodo
    if(periodo === ""){
        Swal.fire("Error", "Debe seleccionar un período de pago", "error");
        return false;
    }

    // Validar términos
    if(!terms){
        Swal.fire("Error", "Debe aceptar los términos y condiciones", "error");
        return false;
    }

    // Si todo está bien
    Swal.fire({
        icon: "success",
        title: "¡Pago exitoso!",
        text: "Su pago ha sido procesado correctamente."
    }).then(() => {
        window.location.href = "principal.html";
    });

    return false;
}

// Formatear automáticamente el campo de vencimiento a MM/AA
document.getElementById("vencimiento").addEventListener("input", function(e) {
    let value = e.target.value.replace(/\D/g, "");
    
    if (value.length > 4) value = value.slice(0, 4);

    if (value.length > 2) {
        value = value.slice(0, 2) + "/" + value.slice(2);
    }

    e.target.value = value;
});

// Evitar que se ingresen números en el campo titular
document.getElementById("titular").addEventListener("input", function(e){
    e.target.value = e.target.value.replace(/[^A-Za-zÀ-ÿ\s]/g, "");
});
