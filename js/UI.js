export function renderLoading(container) {
  container.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    container.innerHTML += '<div class="card skeleton"></div>';
  }
}

export function renderCryptos(container, data) {
  container.innerHTML = data.map(coin => `
    <div class="card">
      <img src="${coin.image}" width="40" />
      <h3>${coin.name}</h3>
      <p>💲 ${coin.current_price}</p>
    </div>
  `).join("");
}

export function applyTheme(theme) {
  document.body.className = theme;
}
