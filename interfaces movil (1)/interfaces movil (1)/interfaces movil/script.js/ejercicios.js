document.addEventListener('DOMContentLoaded', () => {
    // 1. Selecciona todos los botones "Agregar"
    const botonesAgregar = document.querySelectorAll('card exercise-card h-100'); // Usamos la clase que ya tienes
    
    botonesAgregar.forEach(button => {
        button.addEventListener('click', (evento) => {
            // Encuentra la tarjeta padre para obtener los datos
            const tarjeta = evento.currentTarget.closest('.card');
            
            // Asegúrate de que las tarjetas tengan los atributos data-* agregados en el HTML
            const nombre = tarjeta.getAttribute('data-nombre'); 
            const imagen = tarjeta.getAttribute('data-imagen');

            // Verifica si se pudo obtener la información (¡Crucial!)
            if (!nombre || !imagen) {
                 console.error('Faltan atributos de datos (data-nombre o data-imagen) en la tarjeta.');
                 return; // Detiene la ejecución si faltan datos
            }
            
            const nuevoEjercicio = { nombre: nombre, imagen: imagen };

            // Carga las rutinas existentes (usa [] si es la primera vez)
            let rutinasGuardadas = JSON.parse(localStorage.getItem('misRutinas')) || [];

            // Evita agregar duplicados por nombre
            const yaExiste = rutinasGuardadas.some(r => r.nombre === nombre);
            if (!yaExiste) {
                rutinasGuardadas.push(nuevoEjercicio);
                localStorage.setItem('misRutinas', JSON.stringify(rutinasGuardadas));
                alert(`${nombre} agregado a tus rutinas!`);
            } else {
                alert(`${nombre} ya está en tus rutinas.`);
            }

            // Opcional: Redirigir automáticamente
            // window.location.href = 'rutinas.html'; 
        });
    });
});