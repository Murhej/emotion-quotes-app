export default function QuoteForm({
  data,
  setData,
  onSubmit,
  loading
}) {
  return (
    <>
      <div className="controls">
        <select
          value={data.theme}
          onChange={(e) =>
            setData({ ...data, theme: e.target.value })
          }
        >
          <option value="">What do you need right now? 💭</option>
          <option value="comfort">Comfort 🤍</option>
          <option value="clarity">Clarity ✨</option>
          <option value="motivation">Motivation 🌱</option>
        </select>

        <select
          value={data.emotion}
          onChange={(e) =>
            setData({ ...data, emotion: e.target.value })
          }
        >
          <option value="">How are you feeling today? 💗</option>
          <option value="sad">Sad 😔</option>
          <option value="overwhelmed">Overwhelmed 😮‍💨</option>
          <option value="anxious">Anxious 💭</option>
        </select>
      </div>

      <div className="chat-bar">
        <input
          type="text"
          placeholder="Tell me what’s on your heart…"
          value={data.reason}
          onChange={(e) =>
            setData({ ...data, reason: e.target.value })
          }
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) {
              onSubmit();
            }
          }}
        />
        <button onClick={onSubmit} disabled={loading}>
          {loading ? "…" : "Send 💌"}
        </button>
      </div>
    </>
  );
}
