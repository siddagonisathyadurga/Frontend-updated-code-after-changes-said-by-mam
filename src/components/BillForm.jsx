import React, { useState, useEffect } from "react";

function BillForm() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [billNo, setBillNo] = useState("");
  const [billDate, setBillDate] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/employees")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data)) setEmployees(data);
      })
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

  const handleCreateBill = () => {
    if (!billNo || !billDate || selectedEmployees.length === 0) {
      alert("Fill all fields and select employees");
      return;
    }

    const billRequest = {
      billNo: String(billNo),
      billDate: billDate,
      employeeIds: selectedEmployees,
    };

    fetch("http://localhost:8080/api/employees/saveBill", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(billRequest),
    }).then((res) => {
      if (res.ok) {
        alert("✅ Bill saved to Database!");
        const selectedDetails = employees.filter((e) =>
          selectedEmployees.includes(e.personNo)
        );

        const newBillEntry = {
          billNo,
          billDate,
          employees: selectedDetails,
          status: "Pending",
          dvNo: "",
          dvDate: "",
        };

        const existingBills = JSON.parse(localStorage.getItem("bills")) || [];
        localStorage.setItem(
          "bills",
          JSON.stringify([...existingBills, newBillEntry])
        );
        window.location.reload();
      }
    });
  };

  const thStyle = {
    border: "1px solid #dee2e6",
    padding: "12px",
    backgroundColor: "#007bff",
    textAlign: "center",
    color: "white",
  };
  const tdStyle = {
    border: "1px solid #dee2e6",
    padding: "10px",
    textAlign: "center",
  };

  return (
    <div>
      <h2 style={{ fontSize: "1.8em", marginBottom: "20px" }}>
        Employee Table
      </h2>
      <div
        style={{
          padding: "15px",
          backgroundColor: "#e9f7ef",
          marginBottom: "20px",
          display: "flex",
          gap: "20px",
          borderRadius: "8px",
        }}
      >
        <label>
          Bill No:{" "}
          <input
            type="text"
            value={billNo}
            onChange={(e) => setBillNo(e.target.value)}
            style={{ padding: "5px" }}
          />
        </label>
        <label>
          Bill Date:{" "}
          <input
            type="date"
            value={billDate}
            onChange={(e) => setBillDate(e.target.value)}
            style={{ padding: "5px" }}
          />
        </label>
        <button
          style={{
            backgroundColor: "#28a745",
            color: "white",
            padding: "8px 15px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={handleCreateBill}
        >
          Add Bill
        </button>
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
          {employees.map((emp) => (
            <tr key={emp.personNo}>
              <td style={tdStyle}>
                <input
                  type="checkbox"
                  checked={
                    selectedEmployees.includes(emp.personNo) ||
                    emp.status === "BILL GENERATED"
                  }
                  disabled={emp.status === "BILL GENERATED"}
                  onChange={() =>
                    setSelectedEmployees((prev) =>
                      prev.includes(emp.personNo)
                        ? prev.filter((p) => p !== emp.personNo)
                        : [...prev, emp.personNo]
                    )
                  }
                />
              </td>
              <td style={tdStyle}>{emp.personNo}</td>
              <td style={tdStyle}>{emp.name}</td>
              <td style={tdStyle}>{emp.salary}</td>
              <td style={tdStyle}>{emp.medical}</td>
              <td style={tdStyle}>{emp.insurance}</td>
              <td style={{ ...tdStyle, fontWeight: "bold", color: "#28a745" }}>
                {Number(emp.salary) +
                  Number(emp.medical) +
                  Number(emp.insurance)}
              </td>
            </tr>
          ))}

          {/* TOTAL ROW - Only Final Amount calculated */}
          <tr>
            <td
              colSpan="6"
              style={{
                ...tdStyle,
                fontWeight: "bold",
                textAlign: "right",
                paddingRight: "30px",
              }}
            >
              Total Final Amount
            </td>
            <td style={{ ...tdStyle, fontWeight: "bold", color: "#28a745" }}>
              {employees.reduce(
                (acc, emp) =>
                  acc +
                  (Number(emp.salary || 0) +
                    Number(emp.medical || 0) +
                    Number(emp.insurance || 0)),
                0
              )}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default BillForm;
