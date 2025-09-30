const ctx = document.getElementById("graficoEntrenamiento").getContext("2d");

new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Lunes-Martes", "Miércoles-Jueves", "Viernes-Sábado", "Domingo"],
    datasets: [{
      label: "Minutos de entrenamiento",
      data: [70, 45, 60, 60],
      backgroundColor: "#1b3fa5"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100
      }
    }
  }
});
