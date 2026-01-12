import React from "react";

function EmployeeTable({ employees, selectedEmployees, onSelect }) {
  return (
    <div style={{ width: "100%", marginTop: "20px" }}>
      <table
        style={{
          width: "100%",
          maxWidth: "1600px",
          borderCollapse: "collapse",
          border: "1px solid #000",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th style={{ width: "50px" }}>Select</th>
            <th style={{ width: "100px" }}>Person No</th>
            <th style={{ width: "200px" }}>Name</th>
            <th style={{ width: "150px" }}>Salary</th>
            <th style={{ width: "150px" }}>Medical</th>
            <th style={{ width: "150px" }}>Insurance</th>
            <th style={{ width: "150px" }}>Final Amount</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.personNo}>
              <td style={{ textAlign: "center" }}>
                <input
                  type="checkbox"
                  checked={selectedEmployees.includes(emp.personNo)}
                  onChange={() => onSelect(emp.personNo)}
                />
              </td>
              <td>{emp.personNo}</td>
              <td>{emp.name}</td>
              <td>{emp.salary}</td>
              <td>{emp.medical}</td>
              <td>{emp.insurance}</td>
              {/* MATH FIXED: Summing the fields */}
              <td>{emp.salary + emp.medical + emp.insurance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
