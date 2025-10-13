import React, { useState } from "react";
<<<<<<< HEAD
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
=======
import BillForm from "./components/BillForm";
import SanctionPage from "./components/SanctionPage";
import DVForm from "./components/DVForm";
import employeesData from "./data";

function App() {
  const [bills, setBills] = useState([]);
  const [sanctionedBills, setSanctionedBills] = useState([]);
  const [dvDetails, setDvDetails] = useState([]);
  const [currentPage, setCurrentPage] = useState("billForm"); // billForm | sanction | dv

  const handleCreateBill = (bill) => {
    setBills([...bills, bill]);
    setCurrentPage("sanction"); // move to sanction page after creating bill
  };

  const handleSanctionBill = (bill) => {
    setSanctionedBills([...sanctionedBills, bill]);

    // Generate DV number and date
    const dvNumber = dvDetails.length + 1;
    const dvDate = new Date().toISOString().split("T")[0]; // today's date
    const dvBill = { ...bill, dvNumber, dvDate };
    setDvDetails([...dvDetails, dvBill]);

    setCurrentPage("dv"); // go to DV page after sanctioning
  };

  const goBack = () => {
    if (currentPage === "dv") setCurrentPage("sanction");
    else if (currentPage === "sanction") setCurrentPage("billForm");
  };

  const goNext = () => {
    if (currentPage === "billForm") setCurrentPage("sanction");
    else if (currentPage === "sanction") setCurrentPage("dv");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Salary Bill System</h1>

      {currentPage === "billForm" && (
        <BillForm employees={employeesData} onCreate={handleCreateBill} />
      )}

      {currentPage === "sanction" && (
        <SanctionPage
          bills={bills}
          onSanction={handleSanctionBill}
          goBack={goBack}
          goNext={goNext}
        />
      )}

      {currentPage === "dv" && <DVForm dvDetails={dvDetails} goBack={goBack} />}
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
    </div>
  );
}

<<<<<<< HEAD
export default App; // Correct export: export default App
=======
export default App;
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
