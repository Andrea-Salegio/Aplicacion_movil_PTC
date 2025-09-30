const meses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

let mesActual = 0;

function mostrarMes(index) {
  const todosLosMeses = document.querySelectorAll(".mes");
  todosLosMeses.forEach((div, i) => {
    div.classList.toggle("mes-activo", i === index);
  });

  document.getElementById("mes-nombre").innerText = meses[index];
}

document.getElementById("prev").addEventListener("click", () => {
  mesActual = (mesActual - 1 + 12) % 12;
  mostrarMes(mesActual);
});

document.getElementById("next").addEventListener("click", () => {
  mesActual = (mesActual + 1) % 12;
  mostrarMes(mesActual);
});

// Mostrar el mes inicial
mostrarMes(mesActual);
