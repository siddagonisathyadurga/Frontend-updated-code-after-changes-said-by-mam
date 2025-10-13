import React from "react";

function NotSelectedTable({ employees }) {
  if (!employees || employees.length === 0) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Employees Not Selected for Bill</h3>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          border: "1px solid #000",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Person No
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Name</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Salary</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Medical
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Insurance
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Final Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.personNo}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {emp.personNo}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {emp.name}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {emp.salary}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {emp.medical}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {emp.insurance}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {emp.finalAmount}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default NotSelectedTable;
