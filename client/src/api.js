const API_URL = process.env.REACT_APP_API_URL;

export async function generateQuote(data) {
  const res = await fetch(`${API_URL}/api/quote`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
}
