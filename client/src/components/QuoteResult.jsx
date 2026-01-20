export default function QuoteResult({ quote, reflection }) {
  if (!quote && !reflection) {
    return (
      <div className="placeholder-box">
        Whenever you’re ready, share a thought —
        something meaningful will appear here 💗
      </div>
    );
  }

  // Try to extract a clean quote
  let quoteText = quote;
  let artist = "";

  if (quote && quote.includes("—")) {
    const parts = quote.split("—");
    quoteText = parts[0].trim();
    artist = parts[1].trim();
  }

  return (
    <>
      {/* 💖 QUOTE */}
      {quote && (
        <div className="quote-card">
          <p className="quote-intro">Just for you 💖</p>

          <p className="quote-text">
            “{quoteText}”
          </p>

          {artist && (
            <p className="quote-artist">— {artist}</p>
          )}
        </div>
      )}

      {/* 💭 REFLECTION */}
      {reflection && (
        <div className="reflection-card">
          <p className="reflection-title">
            A gentle thought 💭
          </p>
          <p>{reflection}</p>
        </div>
      )}
    </>
  );
}
