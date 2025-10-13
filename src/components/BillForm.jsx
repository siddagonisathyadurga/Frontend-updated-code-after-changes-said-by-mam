<<<<<<< HEAD
import React, { useState, useEffect } from "react";
import employeesData from "../data";

function BillForm() {
  const [employees] = useState(employeesData);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [allBills, setAllBills] = useState([]);
  const [billNo, setBillNo] = useState("");
  const [billDate, setBillDate] = useState("");

  useEffect(() => {
    const storedBills = JSON.parse(localStorage.getItem("bills")) || [];
    setAllBills(storedBills);
  }, []);

  const isEmployeeInBill = (personNo) => {
    return allBills.some((bill) =>
      bill.employees.some((emp) => emp.personNo === personNo)
    );
  };

  const handleCheckbox = (personNo) => {
    if (isEmployeeInBill(personNo)) {
      alert(
        "This employee is already included in a saved bill and cannot be selected again."
      );
      return;
    }

    if (selectedEmployees.includes(personNo)) {
      setSelectedEmployees(selectedEmployees.filter((e) => e !== personNo));
    } else {
      setSelectedEmployees([...selectedEmployees, personNo]);
    }
  };

  // HANDLER: Filters the input for Bill No in real-time
  const handleBillNoChange = (e) => {
    const input = e.target.value;
    const numericInput = input.replace(/[^0-9]/g, "");
    const limitedInput = numericInput.slice(0, 6);
    setBillNo(limitedInput);
  };

  const handleCreateBill = () => {
    const billNoString = String(billNo).trim();

    if (!billNoString || !billDate || selectedEmployees.length === 0) {
      alert("Enter Bill No, Bill Date, and select employees");
      return;
    }

    const selectedForBill = employees
      .filter((e) => selectedEmployees.includes(e.personNo))
      .map((e) => ({ ...e, billNo: billNoString, billDate }));

    const newBill = {
      billNo: billNoString,
      billDate,
      employees: selectedForBill,
    };

    const storedBills = JSON.parse(localStorage.getItem("bills")) || [];
    const updatedBills = [...storedBills, newBill];

    localStorage.setItem("bills", JSON.stringify(updatedBills));
    setAllBills(updatedBills);

    setSelectedEmployees([]);
    setBillNo("");
    setBillDate("");

    alert("Bill added! Check the 'Bills & DV' tab to see it.");
  };

  // --- CALCULATE TOTAL FINAL AMOUNT ---
  const totalFinalAmount = employees.reduce((sum, emp) => {
    return sum + (emp.salary + emp.medical + emp.insurance);
  }, 0);

  // --- Styling Objects (omitted for brevity) ---
  const thStyle = {
    border: "1px solid #dee2e6",
    padding: "12px",
    backgroundColor: "#007bff",
    textAlign: "center",
    fontWeight: "600",
    color: "white",
  };
  const tdStyle = {
    border: "1px solid #dee2e6",
    padding: "10px",
    textAlign: "center",
  };
  const formGroupStyle = {
    padding: "15px",
    borderRadius: "8px",
    backgroundColor: "#e9f7ef",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
  };
  const inputStyle = {
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ced4da",
    marginLeft: "10px",
  };
  const buttonStyle = {
    backgroundColor: "#28a745",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  };
  const totalTdStyle = {
    ...tdStyle,
    fontWeight: "bold",
    backgroundColor: "#e9f7ef",
    color: "#007bff",
    textAlign: "right",
    borderTop: "3px double #007bff",
  };
  // -----------------------------------------------------

  return (
    <div>
      <h2 style={{ fontSize: "1.8em", marginBottom: "20px", color: "#343a40" }}>
        Employee Table
      </h2>
      <div style={formGroupStyle}>
=======
import React, { useState } from "react";

function BillForm({ employees, onCreate }) {
  const [billNo, setBillNo] = useState("");
  const [billDate, setBillDate] = useState("");
  const [selectedEmployees, setSelectedEmployees] = useState([]);

  const handleCheckboxChange = (emp) => {
    if (selectedEmployees.includes(emp)) {
      setSelectedEmployees(selectedEmployees.filter((e) => e !== emp));
    } else {
      setSelectedEmployees([...selectedEmployees, emp]);
    }
  };

  const handleSubmit = () => {
    if (!billNo || !billDate || selectedEmployees.length === 0) {
      alert("Please fill bill number, date, and select employees");
      return;
    }

    const bill = {
      billNo,
      billDate,
      employees: selectedEmployees.map((emp) => ({
        ...emp,
        finalAmount: emp.salary + emp.medical + emp.insurance,
      })),
    };

    onCreate(bill);
    // Reset form
    setBillNo("");
    setBillDate("");
    setSelectedEmployees([]);
  };

  const thStyle = {
    border: "1px solid #ccc",
    padding: "8px",
    backgroundColor: "#f8f8f8",
    textAlign: "center",
  };
  const tdStyle = {
    border: "1px solid #ccc",
    padding: "8px",
    textAlign: "center",
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Create Bill</h2>
      <div style={{ marginBottom: "10px" }}>
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
        <label>
          Bill No:
          <input
            type="text"
            value={billNo}
<<<<<<< HEAD
            onChange={handleBillNoChange}
            style={inputStyle}
            placeholder="Max 6 digits"
          />
        </label>
        <label>
=======
            onChange={(e) => setBillNo(e.target.value)}
          />
        </label>
        <label style={{ marginLeft: "20px" }}>
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
          Bill Date:
          <input
            type="date"
            value={billDate}
            onChange={(e) => setBillDate(e.target.value)}
<<<<<<< HEAD
            style={inputStyle}
          />
        </label>
        <button style={buttonStyle} onClick={handleCreateBill}>
          Add Bill
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      >
=======
          />
        </label>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
        <thead>
          <tr>
            <th style={thStyle}>Select</th>
            <th style={thStyle}>Person No</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Salary</th>
            <th style={thStyle}>Medical</th>
            <th style={thStyle}>Insurance</th>
            <th style={thStyle}>Final Amount</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => {
            const finalAmount = emp.salary + emp.medical + emp.insurance;
<<<<<<< HEAD
            const isInBill = isEmployeeInBill(emp.personNo);
            const isSelected = selectedEmployees.includes(emp.personNo);

            let rowColor = "white";
            if (isInBill) {
              rowColor = "#f0f0f0";
            } else if (isSelected) {
              rowColor = "#fff3cd";
            }

            return (
              <tr key={emp.personNo} style={{ backgroundColor: rowColor }}>
                <td style={tdStyle}>
                  <input
                    type="checkbox"
                    checked={isSelected || isInBill}
                    disabled={isInBill}
                    onChange={() => handleCheckbox(emp.personNo)}
=======
            return (
              <tr key={emp.personNo}>
                <td style={tdStyle}>
                  <input
                    type="checkbox"
                    checked={selectedEmployees.includes(emp)}
                    onChange={() => handleCheckboxChange(emp)}
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
                  />
                </td>
                <td style={tdStyle}>{emp.personNo}</td>
                <td style={tdStyle}>{emp.name}</td>
<<<<<<< HEAD
                <td style={{ ...tdStyle, textAlign: "right" }}>{emp.salary}</td>
                <td style={{ ...tdStyle, textAlign: "right" }}>
                  {emp.medical}
                </td>
                <td style={{ ...tdStyle, textAlign: "right" }}>
                  {emp.insurance}
                </td>
                <td
                  style={{
                    ...tdStyle,
                    textAlign: "right",
                    fontWeight: "bold",
                    color: "#28a745",
                  }}
                >
                  {finalAmount}
                </td>
=======
                <td style={tdStyle}>{emp.salary}</td>
                <td style={tdStyle}>{emp.medical}</td>
                <td style={tdStyle}>{emp.insurance}</td>
                <td style={tdStyle}>{finalAmount}</td>
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
              </tr>
            );
          })}
        </tbody>
<<<<<<< HEAD
        {/* NEW TOTAL ROW */}
        <tfoot>
          <tr>
            <td
              colSpan="6"
              style={{
                ...totalTdStyle,
                textAlign: "left",
                color: "#343a40",
                backgroundColor: "#f9f9f9",
              }}
            >
              Total Final Amount:
            </td>
            <td style={totalTdStyle}>{totalFinalAmount}</td>
          </tr>
        </tfoot>
      </table>
=======
      </table>

      <button
        style={{
          marginTop: "10px",
          padding: "6px 12px",
          backgroundColor: "#1890ff",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
        onClick={handleSubmit}
      >
        Create Bill
      </button>
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
    </div>
  );
}

export default BillForm;
