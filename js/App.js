import { fetchCryptoData } from "./API.js";
import { renderCryptos, renderLoading, applyTheme } from "./UI.js";

const state = {
  data: [],
  page: 1,
  theme: localStorage.getItem("theme") || "light"
};

const cryptoList = document.getElementById("cryptoList");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const themeToggle = document.getElementById("themeToggle");
const prevBtn = document.getElementById("prevPage");
const nextBtn = document.getElementById("nextPage");
const pageNumber = document.getElementById("pageNumber");

let chart;

init();

async function init() {
  applyTheme(state.theme);
  await loadData();
}

async function loadData() {
  renderLoading(cryptoList);
  state.data = await fetchCryptoData(state.page);
  render();
  renderChart();
  pageNumber.textContent = state.page;
}

function render() {
  let filtered = state.data.filter(c =>
    c.name.toLowerCase().includes(searchInput.value.toLowerCase())
  );

  if (sortSelect.value === "price_desc") {
    filtered.sort((a,b)=> b.current_price - a.current_price);
  }

  renderCryptos(cryptoList, filtered);
}

function renderChart() {
  const ctx = document.getElementById("marketChart").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: state.data.map(c=>c.name),
      datasets: [{
        label: "Price USD",
        data: state.data.map(c=>c.current_price)
      }]
    }
  });
}

searchInput.addEventListener("input", render);
sortSelect.addEventListener("change", render);

themeToggle.addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  localStorage.setItem("theme", state.theme);
  applyTheme(state.theme);
});

prevBtn.addEventListener("click", async () => {
  if (state.page > 1) {
    state.page--;
    await loadData();
  }
});

nextBtn.addEventListener("click", async () => {
  state.page++;
  await loadData();
});
