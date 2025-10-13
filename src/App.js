import React, { useState } from "react";
import BillForm from "./components/BillForm"; // Correct import style
import SanctionPage from "./components/SanctionPage"; // Correct import style

function App() {
  const [page, setPage] = useState("billForm");

  const buttonStyle = (isActive) => ({
    padding: "10px 20px",
    marginRight: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s",
    backgroundColor: isActive ? "#007bff" : "#e9ecef",
    color: isActive ? "white" : "#495057",
  });

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          fontSize: "2.5em",
          marginBottom: "30px",
          color: "#343a40",
          borderBottom: "2px solid #007bff",
          paddingBottom: "10px",
        }}
      >
        Salary Bill System
      </h1>
      <div style={{ marginBottom: "30px" }}>
        <button
          onClick={() => setPage("billForm")}
          style={buttonStyle(page === "billForm")}
        >
          Employee Table
        </button>
        <button
          onClick={() => setPage("billTable")}
          style={buttonStyle(page === "billTable")}
        >
          Bills & DV
        </button>
      </div>
      {page === "billForm" && <BillForm />}
      {page === "billTable" && <SanctionPage />}
    </div>
  );
}

export default App; // Correct export: export default App
