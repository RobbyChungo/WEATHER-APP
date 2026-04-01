const chartData = {
  labels: data.map((d) => d.date),
  datasets: [
    {
      label: "Temperature (°C)",
      data: data.map((d) => d.temp),
      borderColor: "#fff",
      backgroundColor: "rgba(255,255,255,0.2)",
      tension: 0.4,
      pointBackgroundColor: "#fff",
    },
  ],
};

const options = {
  plugins: {
    legend: {
      labels: {
        color: "white",
      },
    },
  },
  scales: {
    x: {
      ticks: { color: "white" },
    },
    y: {
      ticks: { color: "white" },
    },
  },
};