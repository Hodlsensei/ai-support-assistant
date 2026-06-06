import { useState } from "react";
import SupportForm from "./components/SupportForm";
import ResponseCard from "./components/ResponseCard";
import "./App.css";

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="app">
      <header>
        <h1>🛎️ Worknoon Support Assistant</h1>
        <p>Submit your request and our AI will assist you instantly.</p>
      </header>

      <main>
        <SupportForm setResponse={setResponse} setLoading={setLoading} />
        {loading && <div className="loading">⏳ Analyzing your request...</div>}
        {response && !loading && <ResponseCard data={response} />}
      </main>
    </div>
  );
}

export default App;