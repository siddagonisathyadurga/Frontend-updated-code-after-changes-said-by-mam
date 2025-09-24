import React from "react";

function EmployeeTable({ employees }) {
  const totalFinalAmount = employees
    .map((emp) => emp.salary - (emp.tax + emp.medical + emp.insurance))
    .reduce((sum, amt) => sum + amt, 0);

  return (
    <div style={{ marginTop: "20px" }}>
      <table border="1" style={{ width: "100%", textAlign: "center" }}>
        <thead>
          <tr>
            <th>Person No</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Tax</th>
            <th>Medical</th>
            <th>Insurance</th>
            <th>Final Amount</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => {
            const finalAmount =
              emp.salary - (emp.tax + emp.medical + emp.insurance);
            return (
              <tr key={emp.id}>
                <td>{emp.personNo}</td>
                <td>{emp.name}</td>
                <td>{emp.salary}</td>
                <td>{emp.tax}</td>
                <td>{emp.medical}</td>
                <td>{emp.insurance}</td>
                <td>
                  <b>{finalAmount}</b>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3 style={{ textAlign: "right", marginTop: "10px" }}>
        Total Final Amount: {totalFinalAmount}
      </h3>
    </div>
  );
}

export default EmployeeTable;
