const STORAGE_KEY = "fittrack-data-v1";
const defaultData = { steps: 0, calories: 0, water: 0, weights: [] };
let data;
try { data = { ...defaultData, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; }
catch { data = { ...defaultData }; }

const $ = (id) => document.getElementById(id);
const format = (n) => Number(n || 0).toLocaleString("en-IN");
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function render() {
  $("stepsValue").textContent = format(data.steps);
  $("caloriesValue").innerHTML = `${format(data.calories)} <em>kcal</em>`;
  $("waterValue").innerHTML = `${format(data.water)} <em>/ 8 glasses</em>`;
  $("stepsBar").style.width = `${Math.min(100, data.steps / 10000 * 100)}%`;
  $("caloriesBar").style.width = `${Math.min(100, data.calories / 500 * 100)}%`;
  $("waterBar").style.width = `${Math.min(100, data.water / 8 * 100)}%`;
  $("stepsRemaining").textContent = format(Math.max(0, 10000 - data.steps));
  const latest = data.weights[0];
  $("weightValue").innerHTML = latest ? `${latest.value.toFixed(1)} <em>kg</em>` : `-- <em>kg</em>`;
  $("weightHint").textContent = latest ? `Last updated ${latest.date}` : "Add your latest weight below";
  $("weightBar").style.width = latest ? "100%" : "0%";
  const history = $("weightHistory");
  history.innerHTML = data.weights.length ? data.weights.slice(0, 5).map(w =>
    `<div class="history-row"><span>${w.date}</span><strong>${w.value.toFixed(1)} kg</strong></div>`
  ).join("") : '<p class="empty-state">Your weight entries will appear here.</p>';
}
const now = new Date();
$("todayLabel").textContent = now.toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric" }).toUpperCase();
$("dateChip").textContent = now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

$("activityForm").addEventListener("submit", (event) => {
  event.preventDefault();
  data.steps = Math.max(0, Number($("stepsInput").value));
  data.calories = Math.max(0, Number($("caloriesInput").value));
  data.water = Math.max(0, Number($("waterInput").value));
  save(); render();
  $("activityMessage").textContent = "✓ Activity saved successfully!";
});
$("weightForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = Number($("weightInput").value);
  if (!value || value <= 0) return;
  data.weights.unshift({ value, date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" }) });
  data.weights = data.weights.slice(0, 20);
  save(); render(); $("weightInput").value = "";
});
render();
