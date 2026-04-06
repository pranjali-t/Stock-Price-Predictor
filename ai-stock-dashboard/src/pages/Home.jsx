import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [stock, setStock] = useState("NIFTY");

  const handleAnalyze = () => {
    navigate("/dashboard", { state: { stock } });
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        color: "white",
        flexDirection: "column"
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>
        📊 AI Stock Predictor
      </h1>

      <select
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "5px",
          marginBottom: "20px"
        }}
      >
        <option value="NIFTY">NIFTY 50</option>
        <option value="BANKNIFTY">NIFTYBANK</option>
      </select>

      <button
        onClick={handleAnalyze}
        style={{
          padding: "10px 20px",
          background: "#22c55e",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          color: "white"
        }}
      >
        Analyze Stock
      </button>
    </div>
  );
}