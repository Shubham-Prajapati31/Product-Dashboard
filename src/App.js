import axios from "axios";
import { useEffect, useState } from "react";
import Dashboard from './components/Dashboard';
import Loader from './components/Loader';
import './App.css'; 

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.post("https://script.google.com/macros/s/AKfycbxaqkrDOgvD0joGvY5PLsS6tlW43zEV6T4UXknzxedDrKxwbffQuzJ370-EW8fCueblFg/exec", 
      JSON.stringify({ accessToken: "mySecret123" }), 
      { headers: { "Content-Type": "text/plain;charset=utf-8" } }
    )
    .then(res => {
      if (res.data.success) {
        setData(res.data.data);
      } else {
        setError(res.data.error);
      }
    })
    .catch(() => setError("API failed"))
    .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-wrapper">
      {loading ? (
        <Loader />
      ) : error ? (
        <div className="error-container">
          <div className="error-icon">❌</div>
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">Retry</button>
        </div>
      ) : (
        <Dashboard products={data.products} />
      )}
    </div>
  );
}

export default App;
