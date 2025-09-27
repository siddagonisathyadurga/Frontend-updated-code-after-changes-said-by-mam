import React from "react";

function SanctionPage({ bills, onSanction, goBack, goNext }) {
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
      <h2>Sanction Bills</h2>
      {bills.length === 0 ? (
        <p>No bills to sanction.</p>
      ) : (
        bills.map((bill, index) => {
          const totalFinalAmount = bill.employees.reduce(
            (sum, emp) => sum + emp.finalAmount,
            0
          );

          return (
            <div key={index} style={{ marginBottom: "30px" }}>
              <h3>
                Bill No: {bill.billNo}, Date: {bill.billDate}
              </h3>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={thStyle}>Person No</th>
                    <th style={thStyle}>Name</th>
                    <th style={thStyle}>Salary</th>
                    <th style={thStyle}>Medical</th>
                    <th style={thStyle}>Insurance</th>
                    <th style={thStyle}>Final Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {bill.employees.map((emp) => (
                    <tr key={emp.personNo}>
                      <td style={tdStyle}>{emp.personNo}</td>
                      <td style={tdStyle}>{emp.name}</td>
                      <td style={tdStyle}>{emp.salary}</td>
                      <td style={tdStyle}>{emp.medical}</td>
                      <td style={tdStyle}>{emp.insurance}</td>
                      <td style={tdStyle}>{emp.finalAmount}</td>
                    </tr>
                  ))}
                  <tr
                    style={{ fontWeight: "bold", backgroundColor: "#e6f7ff" }}
                  >
                    <td colSpan="2" style={tdStyle}>
                      TOTAL
                    </td>
                    <td style={tdStyle}>-</td>
                    <td style={tdStyle}>-</td>
                    <td style={tdStyle}>-</td>
                    <td style={tdStyle}>{totalFinalAmount}</td>
                  </tr>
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
                onClick={() => onSanction(bill)}
              >
                Sanction Bill
              </button>
            </div>
          );
        })
      )}
      <div style={{ marginTop: "20px" }}>
        <button onClick={goBack} style={{ marginRight: "10px" }}>
          Back
        </button>
        <button onClick={goNext}>Next</button>
      </div>
    </div>
  );
}

export default SanctionPage;
