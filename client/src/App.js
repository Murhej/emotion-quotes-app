import { useState } from "react";
import { generateQuote } from "./api";
import QuoteResult from "./components/QuoteResult";
import QuoteForm from "./components/QuoteForm";
import "./App.css";

export default function App() {
  const [formData, setFormData] = useState({
    emotion: "",
    theme: "",
    reason: ""
  });

  const [result, setResult] = useState({
    quote: "",
    reflection: ""
  });

  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!formData.reason) return;
    setLoading(true);
    const res = await generateQuote(formData);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="app-container">
      <div className="card">

        {/* 🎂 BIRTHDAY HEADER */}
        <div className="birthday-header">
          <h1>Happy Birthday ❤️</h1>
          <p>
            I made this just for you.
            Whenever you feel happy, sad, overwhelmed,
            or just need comfort — this space is yours.
          </p>
        </div>

        {/* 💬 OUTPUT */}
        <div className="output-area">
          <QuoteResult
            quote={result.quote}
            reflection={result.reflection}
          />
        </div>

        {/* ✍️ INPUT */}
        <div className="form-wrapper">
          <QuoteForm
            data={formData}
            setData={setFormData}
            onSubmit={submit}
            loading={loading}
          />
        </div>

        {/* 💝 FOOTER */}
        <div className="gift-footer">
          Made with love, just for you ❤️
        </div>

      </div>
    </div>
  );
}
