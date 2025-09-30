async function renderChart() {
  // Aca va el endpoint jeanshi
  const data = {
    labels: ["Lunes", "Miércoles", "Jueves", "Sábado", "Domingo"],
    chart: [50, 30, 20, 40, 60]
  };

  const ctx = document.getElementById("trainingChart");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: data.labels,
      datasets: [{
        data: data.chart,
        backgroundColor: "#1f66e0" 
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { color: "#46505b" } },
        x: { ticks: { color: "#46505b" } }
      }
    }
  });
}

renderChart();
