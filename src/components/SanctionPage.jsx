import React, { useState, useEffect } from "react";

function SanctionPage() {
  const [bills, setBills] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [inputDvNo, setInputDvNo] = useState("");
  const [inputDvDate, setInputDvDate] = useState("");

  useEffect(() => {
    const storedBills = JSON.parse(localStorage.getItem("bills")) || [];
    setBills(storedBills);
  }, []);

  // RESTRICTION: Only Numbers, Max length 7 (less than 8)
  const handleDvNoChange = (e) => {
    const value = e.target.value;
    // Remove anything that isn't a number and limit to 7 digits
    const numericValue = value.replace(/[^0-9]/g, "").slice(0, 7);
    setInputDvNo(numericValue);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  };

  const selectedDVAmount = bills.reduce((acc, bill) => {
    const billTotal = bill.employees.reduce((empAcc, emp) => {
      const rowKey = `${bill.billNo}-${emp.personNo}`;
      if (selectedRows.includes(rowKey)) {
        return empAcc + (Number(emp.salary) + Number(emp.medical) + Number(emp.insurance));
      }
      return empAcc;
    }, 0);
    return acc + billTotal;
  }, 0);

  const handleCreateDV = () => {
    // Length Validation: Must be 3 or more
    if (inputDvNo.length < 3) {
      alert("DV Number must be at least 3 digits long.");
      return;
    }

    if (selectedRows.length === 0 || !inputDvNo || !inputDvDate) {
      alert("Select at least one row and enter DV No & Date");
      return;
    }

    const empIds = [];
    bills.forEach(bill => {
      bill.employees.forEach(emp => {
        if (selectedRows.includes(`${bill.billNo}-${emp.personNo}`)) {
          empIds.push(emp.personNo);
        }
      });
    });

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
        const updatedBills = bills.map((b) => {
          const updatedEmployees = b.employees.map(emp => {
            if (selectedRows.includes(`${b.billNo}-${emp.personNo}`)) {
              return { ...emp, status: "Sanctioned", dvNo: inputDvNo, dvDate: inputDvDate };
            }
            return emp;
          });
          return { ...b, employees: updatedEmployees };
        });

        setBills(updatedBills);
        localStorage.setItem("bills", JSON.stringify(updatedBills));
        setSelectedRows([]);
        setInputDvNo(""); 
        setInputDvDate(""); 
      }
    });
  };

  const orangeTh = { border: "1px solid #dee2e6", padding: "10px", backgroundColor: "#f0ad4e", color: "white" };
  const greenTh = { border: "1px solid #dee2e6", padding: "10px", backgroundColor: "#5cb85c", color: "white" };
  const tdStyle = { border: "1px solid #dee2e6", padding: "10px", textAlign: "center" };

  return (
    <div style={{ marginTop: "30px" }}>
      <div style={{ marginBottom: "15px", display: "flex", gap: "20px", alignItems: "center" }}>
        <label>
          DV Number:{" "}
          <input 
            type="text" 
            value={inputDvNo} 
            onChange={handleDvNoChange}
            style={{ padding: "5px" }} 
            // Placeholder removed as requested
          />
        </label>
        <label>DV Date: <input type="date" value={inputDvDate} onChange={(e) => setInputDvDate(e.target.value)} style={{ padding: "5px" }} /></label>
        <label style={{ marginLeft: "10px" }}>
          DV Amount: <input type="text" readOnly value={selectedDVAmount} style={{ padding: "5px", width: "120px", fontWeight: "bold", backgroundColor: "#f8f9fa", border: "1px solid #ced4da" }} />
        </label>
        
        <button
          style={{ 
            backgroundColor: "#d9534f", 
            color: "white", 
            padding: "8px 15px", 
            border: "none", 
            borderRadius: "5px", 
            cursor: selectedRows.length === 0 ? "not-allowed" : "pointer",
            opacity: selectedRows.length === 0 ? 0.7 : 1
          }}
          onClick={handleCreateDV}
          disabled={selectedRows.length === 0}
        >
          Add DV
        </button>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "50px" }}>
        <thead>
          <tr>
            <th style={orangeTh}>Select</th>
            <th style={orangeTh}>Status</th>
            <th style={orangeTh}>Person No</th>
            <th style={orangeTh}>Name</th>
            <th style={orangeTh}>Bill Number</th>
            <th style={orangeTh}>Bill Date</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) =>
            bill.employees.map((emp) => {
              const rowKey = `${bill.billNo}-${emp.personNo}`;
              const isSanctioned = emp.status === "Sanctioned";
              return (
                <tr key={rowKey}>
                  <td style={tdStyle}>
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(rowKey) || isSanctioned}
                      disabled={isSanctioned}
                      onChange={() =>
                        setSelectedRows((prev) =>
                          prev.includes(rowKey) ? prev.filter((r) => r !== rowKey) : [...prev, rowKey]
                        )
                      }
                    />
                  </td>
                  <td style={{ ...tdStyle, color: isSanctioned ? "green" : "red", fontWeight: "bold" }}>
                    {isSanctioned ? "Sanctioned" : "Pending"}
                  </td>
                  <td style={tdStyle}>{emp.personNo}</td>
                  <td style={tdStyle}>{emp.name}</td>
                  <td style={tdStyle}>{bill.billNo}</td>
                  <td style={tdStyle}>{formatDate(bill.billDate)}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      <h2>DV Table (Sanctioned Bills Only)</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={greenTh}>Person No</th>
            <th style={greenTh}>Name</th>
            <th style={greenTh}>DV Number</th>
            <th style={greenTh}>DV Date</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) =>
            bill.employees.map((emp) => {
              if (emp.status !== "Sanctioned") return null;
              return (
                <tr key={"dv-" + bill.billNo + emp.personNo}>
                  <td style={tdStyle}>{emp.personNo}</td>
                  <td style={tdStyle}>{emp.name}</td>
                  <td style={tdStyle}>{emp.dvNo || bill.dvNo}</td>
                  <td style={tdStyle}>{formatDate(emp.dvDate || bill.dvDate)}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SanctionPage;