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
        <label>
          Bill No:
          <input
            type="text"
            value={billNo}
            onChange={(e) => setBillNo(e.target.value)}
          />
        </label>
        <label style={{ marginLeft: "20px" }}>
          Bill Date:
          <input
            type="date"
            value={billDate}
            onChange={(e) => setBillDate(e.target.value)}
          />
        </label>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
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
            return (
              <tr key={emp.personNo}>
                <td style={tdStyle}>
                  <input
                    type="checkbox"
                    checked={selectedEmployees.includes(emp)}
                    onChange={() => handleCheckboxChange(emp)}
                  />
                </td>
                <td style={tdStyle}>{emp.personNo}</td>
                <td style={tdStyle}>{emp.name}</td>
                <td style={tdStyle}>{emp.salary}</td>
                <td style={tdStyle}>{emp.medical}</td>
                <td style={tdStyle}>{emp.insurance}</td>
                <td style={tdStyle}>{finalAmount}</td>
              </tr>
            );
          })}
        </tbody>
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
    </div>
  );
}

export default BillForm;
