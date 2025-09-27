import React, { useState } from "react";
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
    </div>
  );
}

export default App;
