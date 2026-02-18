const BASE_URL = "https://api.coingecko.com/api/v3/coins/markets";

export async function fetchCryptoData(page = 1) {
  const response = await fetch(
    `${BASE_URL}?vs_currency=usd&order=market_cap_desc&per_page=10&page=${page}`
  );
  if (!response.ok) throw new Error("Network error");
  return await response.json();
}
