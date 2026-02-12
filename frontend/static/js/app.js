const form = document.getElementById("projectForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const area = document.getElementById("area").value;
  const floors = document.getElementById("floors").value;
  const targetDays = document.getElementById("timeline").value;

  renderWorkers({
    Masons: 12,
    Helpers: 18,
    SteelWorkers: 6,
    Carpenters: 5,
    Supervisors: 2
  });

  renderTimeline(floors, targetDays);

  renderCosts({
    Labor: 4500000,
    Materials: 7000000,
    Overhead: 1200000
  });

  renderMaterials({
    Cement: "1200 bags",
    Steel: "18 tons",
    Sand: "3500 cft",
    Water: "4,00,000 liters"
  });

  renderWeeklySchedule();
  renderBlueprintSVG(area, floors);
});

/* ================= RENDER FUNCTIONS ================= */

function renderWorkers(data) {
  const el = document.getElementById("workers");
  el.innerHTML = "";
  for (let k in data) el.innerHTML += card(k, data[k]);
}

function renderCosts(data) {
  const el = document.getElementById("costs");
  el.innerHTML = "";
  for (let k in data) el.innerHTML += card(k, "₹ " + data[k].toLocaleString());
  drawCostChart(data);
}

function renderMaterials(data) {
  const el = document.getElementById("materials");
  el.innerHTML = "";
  for (let k in data) el.innerHTML += card(k, data[k]);
}

function renderTimeline(floors, days) {
  const el = document.getElementById("timelineResult");
  el.textContent = days
    ? `Accelerated completion in ${days} days`
    : floors === "G+2"
      ? "Estimated duration: 180 days"
      : "Estimated duration: 240 days";
}

function renderWeeklySchedule() {
  const el = document.getElementById("weeklySchedule");
  el.innerHTML = "";

  const phases = [
    "Site Preparation",
    "Foundation",
    "Structure",
    "Masonry",
    "Plumbing & Electrical",
    "Finishing"
  ];

  phases.forEach((phase, i) => {
    el.innerHTML += `
      <div class="week-card">
        <h3>Week ${i + 1}</h3>
        <p>${phase}</p>
      </div>
    `;
  });
}

function renderBlueprintSVG(area, floors) {
  const canvas = document.getElementById("blueprintCanvas");

  const floorCount = floors === "G+3" ? 4 : floors === "G+2" ? 3 : 2;

  let svgContent = "";

  for (let i = 0; i < floorCount; i++) {
    svgContent += `
      <g transform="translate(0, ${i * 220})">
        <rect x="20" y="20" width="260" height="160"
          fill="none" stroke="#8fd3ff" stroke-width="2" />
        <line x1="150" y1="20" x2="150" y2="180" stroke="#8fd3ff" />
        <text x="30" y="40" fill="#8fd3ff">Living</text>
        <text x="170" y="40" fill="#8fd3ff">Bedroom</text>
        <text x="100" y="200" fill="#8fd3ff">
          Floor ${i} (${area} sq.yd)
        </text>
      </g>
    `;
  }

  canvas.innerHTML = `
    <svg viewBox="0 0 300 ${floorCount * 220}">
      ${svgContent}
    </svg>
  `;
}
document.getElementById("exportBtn").addEventListener("click", () => {
  window.print();
});


function drawCostChart(data) {
  const ctx = document.getElementById("costChart");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: Object.keys(data),
      datasets: [{
        label: "Cost (₹)",
        data: Object.values(data),
        backgroundColor: "#3fa9f5"
      }]
    }
  });
}

function card(title, value) {
  return `
    <div class="result-box">
      <h3>${title}</h3>    is it correct  
      <p>${value}</p>
    </div>
  `;
}
function renderIntensity(days) {
  const fill = document.getElementById("intensityFill");
  const intensity = days ? Math.min(100, 120 - days) : 60;
  fill.style.width = intensity + "%";
}
