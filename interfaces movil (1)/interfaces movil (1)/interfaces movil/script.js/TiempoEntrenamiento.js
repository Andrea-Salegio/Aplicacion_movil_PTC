//Aca la api JEANCARLO
async function fetchData() {
  // Aquí iría tu fetch real
  // const res = await fetch("");
  // return await res.json();

  return {
    labels: ["Lunes", "Miércoles", "Jueves", "Sábado", "Domingo"],
    chart: [50, 30, 20, 40, 60],
    activities: [
      { fecha: "14/03/2025", duracion: "60 min." },
      { fecha: "20/03/2025", duracion: "30 min." },
      { fecha: "25/03/2025", duracion: "35 min." },
      { fecha: "30/03/2025", duracion: "65 min." },
    ]
  };
}

async function renderPage() {
  const data = await fetchData();

  // Gráfica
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

  
  const list = document.getElementById("activityList");
  list.innerHTML = "";
  data.activities.forEach(act => {
    const div = document.createElement("div");
    div.className = "activity";
    div.innerHTML = `
      <span class="date">${act.fecha}</span>
      <span class="time">${act.duracion}</span>
    `;
    list.appendChild(div);
  });
}

renderPage();
