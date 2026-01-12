import React, { useState, useEffect } from "react";

function SanctionPage() {
  const [bills, setBills] = useState([]);
  const [selectedBills, setSelectedBills] = useState([]);
  const [inputDvNo, setInputDvNo] = useState("");
  const [inputDvDate, setInputDvDate] = useState("");

  useEffect(() => {
    const storedBills = JSON.parse(localStorage.getItem("bills")) || [];
    setBills(storedBills);
  }, []);

  const handleCreateDV = () => {
    if (selectedBills.length === 0 || !inputDvNo || !inputDvDate) {
      alert("Select bills and enter DV No & Date");
      return;
    }

    const billsToProcess = bills.filter((b) =>
      selectedBills.includes(b.billNo)
    );
    const empIds = billsToProcess.flatMap((b) =>
      b.employees.map((e) => e.personNo)
    );

    fetch("http://localhost:8080/api/employees/saveDv", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        dvNo: inputDvNo,
        dvDate: inputDvDate,
        employeeIds: empIds,
      }),
    }).then((res) => {
      if (res.ok) {
        alert("✅ DV Sanctioned!");
        const updatedBills = bills.map((b) =>
          selectedBills.includes(b.billNo)
            ? {
                ...b,
                dvNo: inputDvNo,
                dvDate: inputDvDate,
                status: "Sanctioned",
              }
            : b
        );
        setBills(updatedBills);
        localStorage.setItem("bills", JSON.stringify(updatedBills));
        setSelectedBills([]);
      }
    });
  };

  const orangeTh = {
    border: "1px solid #dee2e6",
    padding: "10px",
    backgroundColor: "#f0ad4e",
    color: "white",
  };
  const greenTh = {
    border: "1px solid #dee2e6",
    padding: "10px",
    backgroundColor: "#5cb85c",
    color: "white",
  };
  const tdStyle = {
    border: "1px solid #dee2e6",
    padding: "10px",
    textAlign: "center",
  };

  // Filter bills for the second table
  const sanctionedBills = bills.filter((b) => b.status === "Sanctioned");

  // Helper to calculate total for any set of bills
  const calculateTotal = (billList) => {
    return billList.reduce((acc, bill) => {
      return (
        acc +
        bill.employees.reduce((empAcc, emp) => {
          return (
            empAcc +
            (Number(emp.salary) + Number(emp.medical) + Number(emp.insurance))
          );
        }, 0)
      );
    }, 0);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Bills Awaiting Sanction (Includes Sanctioned Bills)</h2>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="DV Number"
          value={inputDvNo}
          onChange={(e) => setInputDvNo(e.target.value)}
          style={{ padding: "5px", marginRight: "10px" }}
        />
        <input
          type="date"
          value={inputDvDate}
          onChange={(e) => setInputDvDate(e.target.value)}
          style={{ padding: "5px", marginRight: "10px" }}
        />
        <button
          style={{
            backgroundColor: "#d9534f",
            color: "white",
            padding: "8px 15px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={handleCreateDV}
        >
          Create DV for Selected Bills (Pending Only)
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: "50px",
        }}
      >
        <thead>
          <tr>
            <th style={orangeTh}>Select</th>
            <th style={orangeTh}>Status</th>
            <th style={orangeTh}>DV No</th>
            <th style={orangeTh}>DV Date</th>
            <th style={orangeTh}>Bill No</th>
            <th style={orangeTh}>Bill Date</th>
            <th style={orangeTh}>Person No</th>
            <th style={orangeTh}>Name</th>
            <th style={orangeTh}>Final Amount</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) =>
            bill.employees.map((emp, idx) => (
              <tr key={emp.personNo + bill.billNo}>
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    <input
                      type="checkbox"
                      checked={
                        selectedBills.includes(bill.billNo) ||
                        bill.status === "Sanctioned"
                      }
                      disabled={bill.status === "Sanctioned"}
                      onChange={() =>
                        setSelectedBills((prev) =>
                          prev.includes(bill.billNo)
                            ? prev.filter((b) => b !== bill.billNo)
                            : [...prev, bill.billNo]
                        )
                      }
                    />
                  </td>
                )}
                {idx === 0 && (
                  <td
                    rowSpan={bill.employees.length}
                    style={{
                      ...tdStyle,
                      color: bill.status === "Sanctioned" ? "green" : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {bill.status}
                  </td>
                )}
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    {bill.dvNo}
                  </td>
                )}
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    {bill.dvDate}
                  </td>
                )}
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    {bill.billNo}
                  </td>
                )}
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    {bill.billDate}
                  </td>
                )}
                <td style={tdStyle}>{emp.personNo}</td>
                <td style={tdStyle}>{emp.name}</td>
                <td style={tdStyle}>
                  {Number(emp.salary) +
                    Number(emp.medical) +
                    Number(emp.insurance)}
                </td>
              </tr>
            ))
          )}
          {/* TOTAL ROW FOR FIRST TABLE */}
          <tr>
            <td
              colSpan="8"
              style={{ ...tdStyle, fontWeight: "bold", textAlign: "right" }}
            >
              Total Final Amount
            </td>
            <td style={{ ...tdStyle, fontWeight: "bold", color: "#28a745" }}>
              {calculateTotal(bills)}
            </td>
          </tr>
        </tbody>
      </table>

      <h2>DV Table (Sanctioned Bills Only)</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={greenTh}>DV No</th>
            <th style={greenTh}>DV Date</th>
            <th style={greenTh}>Bill No</th>
            <th style={greenTh}>Bill Date</th>
            <th style={greenTh}>Person No</th>
            <th style={greenTh}>Name</th>
            <th style={greenTh}>Salary</th>
            <th style={greenTh}>Medical</th>
            <th style={greenTh}>Insurance</th>
            <th style={greenTh}>Final Amount</th>
          </tr>
        </thead>
        <tbody>
          {sanctionedBills.map((bill) =>
            bill.employees.map((emp, idx) => (
              <tr key={"dv-" + emp.personNo + bill.billNo}>
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    {bill.dvNo}
                  </td>
                )}
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    {bill.dvDate}
                  </td>
                )}
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    {bill.billNo}
                  </td>
                )}
                {idx === 0 && (
                  <td rowSpan={bill.employees.length} style={tdStyle}>
                    {bill.billDate}
                  </td>
                )}
                <td style={tdStyle}>{emp.personNo}</td>
                <td style={tdStyle}>{emp.name}</td>
                <td style={tdStyle}>{emp.salary}</td>
                <td style={tdStyle}>{emp.medical}</td>
                <td style={tdStyle}>{emp.insurance}</td>
                <td
                  style={{ ...tdStyle, fontWeight: "bold", color: "#28a745" }}
                >
                  {Number(emp.salary) +
                    Number(emp.medical) +
                    Number(emp.insurance)}
                </td>
              </tr>
            ))
          )}
          {/* TOTAL ROW FOR SECOND TABLE */}
          <tr>
            <td
              colSpan="9"
              style={{ ...tdStyle, fontWeight: "bold", textAlign: "right" }}
            >
              Total Final Amount
            </td>
            <td style={{ ...tdStyle, fontWeight: "bold", color: "#28a745" }}>
              {calculateTotal(sanctionedBills)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export default SanctionPage;
