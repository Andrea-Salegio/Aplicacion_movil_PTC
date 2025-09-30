document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('contenedor-rutinas');
    
    // Carga las rutinas desde el almacenamiento local
    const rutinasGuardadas = JSON.parse(localStorage.getItem('misRutinas')) || [];

    if (rutinasGuardadas.length === 0) {
        contenedor.innerHTML = '<p>Aún no has agregado ninguna rutina. ¡Empieza a entrenar!</p>';
        return;
    }

    // Genera el HTML para cada rutina
    rutinasGuardadas.forEach((rutina, index) => {
        // Esta estructura simula el diseño que tienes en imgRutinas.jpg
        const rutinaHTML = `
            <div class="card-rutina">
                <img src="${rutina.imagen}" alt="${rutina.nombre}" style="width: 100px;">
                <div class="info-rutina">
                    <h4>Rutina ${index + 1}</h4>
                    <p>${rutina.nombre}</p>
                </div>
                <button class="btn-ver">Ver</button>
            </div>
        `;
        contenedor.innerHTML += rutinaHTML;
    });
});