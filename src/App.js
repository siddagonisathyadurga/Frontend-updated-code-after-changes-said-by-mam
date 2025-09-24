import React, { useState } from "react";
import employeesData from "./data";
import EmployeeTable from "./components/EmployeeTable";
import BillForm from "./components/BillForm";

function App() {
  const [bill, setBill] = useState(null);

  const handleCreateBill = (billInfo) => {
    setBill(billInfo);
    alert(`Bill Created: ${billInfo.billNo} on ${billInfo.billDate}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Salary Bill System</h2>
      <EmployeeTable employees={employeesData} />
      <BillForm onCreate={handleCreateBill} />
      {bill && (
        <div style={{ marginTop: "20px" }}>
          <h3>Bill Created!</h3>
          <p>Bill No: {bill.billNo}</p>
          <p>Bill Date: {bill.billDate}</p>
        </div>
      )}
    </div>
  );
}

export default App;
