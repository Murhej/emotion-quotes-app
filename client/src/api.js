export async function generateQuote(data) {
  const res = await fetch("http://localhost:5000/api/quote", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return res.json();
}
