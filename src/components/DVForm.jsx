import React from "react";

function DVForm({ dvDetails, goBack }) {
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
      <h2>DV Details</h2>
      {dvDetails.length === 0 ? (
        <p>No DV details available.</p>
      ) : (
        dvDetails.map((bill, index) => (
          <div key={index} style={{ marginBottom: "30px" }}>
            <h3>
              Bill No: {bill.billNo}, Date: {bill.billDate}
            </h3>
            <p>
              DV Number: {bill.dvNumber}, DV Date: {bill.dvDate}
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={thStyle}>Person No</th>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Salary</th>
                  <th style={thStyle}>Medical</th>
                  <th style={thStyle}>Insurance</th>
                  <th style={thStyle}>Final Amount</th>
                  <th style={thStyle}>DV Number</th>
                  <th style={thStyle}>DV Date</th>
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
                    <td style={tdStyle}>{bill.dvNumber}</td>
                    <td style={tdStyle}>{bill.dvDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      )}
      <button onClick={goBack}>Back</button>
    </div>
  );
}

export default DVForm;
