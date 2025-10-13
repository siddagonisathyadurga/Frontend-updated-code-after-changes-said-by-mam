<<<<<<< HEAD
import React, { useState, useEffect } from "react";

function SanctionPage() {
  const [bills, setBills] = useState([]);
  const [selectedBills, setSelectedBills] = useState([]);

  const [dvDetails, setDvDetails] = useState([]);

  // Fetch data every time the component mounts or the tab is switched
  useEffect(() => {
    const storedBills = JSON.parse(localStorage.getItem("bills")) || [];
    setBills(storedBills);

    const storedDV = JSON.parse(localStorage.getItem("dvDetails")) || [];
    setDvDetails(storedDV);
  }, []);

  // --- Helper function to check if a bill has a DV ---
  const getDvStatus = (billNo) => {
    const dv = dvDetails.find((d) => d.billNo === billNo);
    if (dv) {
      return { isSanctioned: true, dvNumber: dv.dvNumber, dvDate: dv.dvDate };
    }
    return { isSanctioned: false, dvNumber: "", dvDate: "" };
  };

  // --- Handlers for Bills Awaiting Sanction ---

  const handleBillCheckbox = (billNo) => {
    // Prevent selecting bills that are already sanctioned
    if (getDvStatus(billNo).isSanctioned) {
      alert("This bill is already sanctioned and cannot be selected.");
      return;
    }

    if (selectedBills.includes(billNo)) {
      setSelectedBills(selectedBills.filter((b) => b !== billNo));
    } else {
      setSelectedBills([...selectedBills, billNo]);
    }
  };

  const handleDeleteBills = () => {
    if (selectedBills.length === 0) {
      alert("Select at least one bill to delete.");
      return;
    }

    if (
      window.confirm(
        `Are you sure you want to delete ${selectedBills.length} selected bill(s)?`
      )
    ) {
      // Bills must not be sanctioned to be deleted
      const deletableBills = selectedBills.filter(
        (billNo) => !getDvStatus(billNo).isSanctioned
      );

      if (deletableBills.length < selectedBills.length) {
        alert(
          "Some selected bills are already sanctioned and cannot be deleted."
        );
      }

      const updatedBills = bills.filter(
        (bill) => !deletableBills.includes(bill.billNo)
      );

      setBills(updatedBills);
      setSelectedBills([]);
      localStorage.setItem("bills", JSON.stringify(updatedBills));

      alert(
        "Selected non-sanctioned bills have been deleted! Employees are now re-selectable."
      );
    }
  };

  const handleCreateDV = () => {
    if (selectedBills.length === 0) {
      alert("Select at least one bill to create DV");
      return;
    }

    let newDVList = [...dvDetails];

    // Filter out bills that have already been sanctioned to prevent duplicates
    const billsToSanction = selectedBills.filter(
      (billNo) => !getDvStatus(billNo).isSanctioned
    );

    if (billsToSanction.length === 0) {
      alert("All selected bills are already sanctioned.");
      setSelectedBills([]);
      return;
    }

    billsToSanction.forEach((billNo) => {
      const bill = bills.find((b) => b.billNo === billNo);

      const dvNumber = "";
      const dvDate = new Date().toISOString().split("T")[0];

      const tempId = newDVList.length + 1 + Math.random();

      newDVList.push({ ...bill, dvNumber, dvDate, tempId });

      // We no longer remove the bill from the 'bills' list here
    });

    setDvDetails(newDVList);
    setSelectedBills([]);

    localStorage.setItem("dvDetails", JSON.stringify(newDVList));

    alert(
      "DV created for selected bills! The bills remain visible above with their new status."
    );
  };

  // --- HANDLER: Deletes all DV records ---
  const handleDeleteAllDV = () => {
    if (dvDetails.length === 0) {
      alert("There are no DV records to delete.");
      return;
    }

    if (
      window.confirm(
        `Are you sure you want to delete ALL ${dvDetails.length} DV record(s)? This action cannot be undone.`
      )
    ) {
      setDvDetails([]);
      localStorage.setItem("dvDetails", JSON.stringify([]));
      alert(
        "All DV records have been successfully deleted! Bills are now unsanctioned."
      );
    }
  };

  // --- CALCULATE TOTAL FINAL AMOUNT FOR BILLS AWAITING SANCTION ---
  const totalBillsFinalAmount = bills.reduce((total, bill) => {
    const billTotal = bill.employees.reduce((sum, emp) => {
      return sum + (emp.salary + emp.medical + emp.insurance);
    }, 0);
    return total + billTotal;
  }, 0);

  // --- CALCULATE TOTAL FINAL AMOUNT FOR DV TABLE ---
  const totalDVFinalAmount = dvDetails.reduce((total, dv) => {
    const dvTotal = dv.employees.reduce((sum, emp) => {
      return sum + (emp.salary + emp.medical + emp.insurance);
    }, 0);
    return total + dvTotal;
  }, 0);

  // --- Styling Objects ---
  const billThStyle = {
    border: "1px solid #dee2e6",
    padding: "12px",
    backgroundColor: "#f0ad4e",
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  };
  const dvThStyle = {
    border: "1px solid #dee2e6",
    padding: "12px",
    backgroundColor: "#5cb85c",
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  };
  const tdStyle = {
    border: "1px solid #dee2e6",
    padding: "10px",
    textAlign: "center",
  };
  const deleteButtonStyle = {
    marginTop: "15px",
    marginLeft: "10px",
    backgroundColor: "#dc3545",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  };
  const createDVButtonStyle = {
    marginTop: "15px",
    backgroundColor: "#d9534f",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  };
  const totalBillTdStyle = {
    ...tdStyle,
    fontWeight: "bold",
    backgroundColor: "#fcf8e3",
    color: "#f0ad4e",
    textAlign: "right",
    borderTop: "3px double #f0ad4e",
  };
  const totalDvTdStyle = {
    ...tdStyle,
    fontWeight: "bold",
    backgroundColor: "#e6f7ff",
    color: "#5cb85c",
    textAlign: "right",
    borderTop: "3px double #5cb85c",
  };
  const dvSeparatorStyle = {
    borderTop: "3px solid black",
    backgroundColor: "#f9f9f9",
  };
  // -----------------------------------------------------

  return (
    <div style={{ marginTop: "40px" }}>
      {/* Bill Table Section */}
      <h2 style={{ fontSize: "1.8em", marginBottom: "20px", color: "#343a40" }}>
        Bills Awaiting Sanction (Includes Sanctioned Bills)
      </h2>
      {bills.length === 0 ? (
        <p style={{ color: "#6c757d", fontSize: "1.2em" }}>
          No bills available.
        </p>
      ) : (
        <>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            <thead>
              <tr>
                <th style={billThStyle}>Select</th>
                <th style={billThStyle}>Status</th>
                <th style={billThStyle}>DV No</th>
                <th style={billThStyle}>DV Date</th>
                <th style={billThStyle}>Bill No</th>
                <th style={billThStyle}>Bill Date</th>
                <th style={billThStyle}>Person No</th>
                <th style={billThStyle}>Name</th>
                <th style={{ ...billThStyle, textAlign: "right" }}>Salary</th>
                <th style={{ ...billThStyle, textAlign: "right" }}>Medical</th>
                <th style={{ ...billThStyle, textAlign: "right" }}>
                  Insurance
                </th>
                <th style={{ ...billThStyle, textAlign: "right" }}>
                  Final Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {bills.map((bill) => {
                const dvStatus = getDvStatus(bill.billNo);
                const isSanctioned = dvStatus.isSanctioned;

                return bill.employees.map((emp, idx) => {
                  const finalAmount = emp.salary + emp.medical + emp.insurance;
                  const isFirstRow = idx === 0;

                  // Highlight sanctioned rows
                  const rowBg = isSanctioned
                    ? "#e6f7ff"
                    : selectedBills.includes(bill.billNo)
                    ? "#fcf8e3"
                    : "white";

                  return (
                    <tr
                      key={emp.personNo + bill.billNo}
                      style={{ backgroundColor: rowBg }}
                    >
                      {isFirstRow && (
                        <td
                          rowSpan={bill.employees.length}
                          style={{
                            ...tdStyle,
                            verticalAlign: "top",
                            backgroundColor: "#f9f9f9",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={
                              selectedBills.includes(bill.billNo) ||
                              isSanctioned
                            }
                            disabled={isSanctioned}
                            onChange={() => handleBillCheckbox(bill.billNo)}
                          />
                        </td>
                      )}

                      {/* STATUS COLUMN */}
                      {isFirstRow && (
                        <td
                          rowSpan={bill.employees.length}
                          style={{
                            ...tdStyle,
                            verticalAlign: "top",
                            fontWeight: "bold",
                            color: isSanctioned ? "#5cb85c" : "#dc3545",
                          }}
                        >
                          {isSanctioned ? "Sanctioned" : "Pending"}
                        </td>
                      )}

                      {/* DV NO & DATE (Shows actual data if sanctioned, else blank) */}
                      <td
                        style={{
                          ...tdStyle,
                          color: isSanctioned ? "#007bff" : "inherit",
                        }}
                      >
                        {isSanctioned ? dvStatus.dvNumber : ""}
                      </td>
                      <td style={tdStyle}>
                        {isSanctioned ? dvStatus.dvDate : ""}
                      </td>

                      <td style={tdStyle}>{bill.billNo}</td>
                      <td style={tdStyle}>{bill.billDate}</td>
                      <td style={tdStyle}>{emp.personNo}</td>
                      <td style={{ ...tdStyle, textAlign: "left" }}>
                        {emp.name}
                      </td>
                      <td style={{ ...tdStyle, textAlign: "right" }}>
                        {emp.salary}
                      </td>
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
                          color: "#f0ad4e",
                        }}
                      >
                        {finalAmount}
                      </td>
                    </tr>
                  );
                });
              })}
            </tbody>
            <tfoot>
              <tr>
                {/* CORRECTED COLSPAN: 11 (Covers all columns EXCEPT the final amount column) */}
                <td
                  colSpan="11"
                  style={{
                    ...totalBillTdStyle,
                    textAlign: "left",
                    color: "#343a40",
                    backgroundColor: "#f9f9f9",
                    fontWeight: "bold",
                  }}
                >
                  Total Amount for All Bills:
                </td>
                <td style={totalBillTdStyle}>{totalBillsFinalAmount}</td>
              </tr>
            </tfoot>
          </table>
          <button style={createDVButtonStyle} onClick={handleCreateDV}>
            Create DV for Selected Bills (Pending Only)
          </button>

          <button style={deleteButtonStyle} onClick={handleDeleteBills}>
            Delete Selected Bills (Pending Only)
          </button>
        </>
      )}
      ---
      {/* DV Table Section (Remains the same, shows only sanctioned bills) */}
      <h2
        style={{
          fontSize: "1.8em",
          marginTop: "40px",
          marginBottom: "20px",
          color: "#343a40",
        }}
      >
        DV Table (Sanctioned Bills Only)
      </h2>
      {dvDetails.length === 0 ? (
        <p style={{ color: "#6c757d", fontSize: "1.2em" }}>
          No DV created yet.
        </p>
      ) : (
        <>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            <thead>
              <tr>
                <th style={dvThStyle}>DV No</th>
                <th style={dvThStyle}>DV Date</th>
                <th style={dvThStyle}>Bill No</th>
                <th style={dvThStyle}>Bill Date</th>
                <th style={dvThStyle}>Person No</th>
                <th style={dvThStyle}>Name</th>
                <th style={{ ...dvThStyle, textAlign: "right" }}>Salary</th>
                <th style={{ ...dvThStyle, textAlign: "right" }}>Medical</th>
                <th style={{ ...dvThStyle, textAlign: "right" }}>Insurance</th>
                <th style={{ ...dvThStyle, textAlign: "right" }}>
                  Final Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {dvDetails.map((dv) => {
                return dv.employees.map((emp, idx) => {
                  const finalAmount = emp.salary + emp.medical + emp.insurance;
                  const dvIdentifier = `${dv.billNo}-${dv.tempId}-${emp.personNo}`;
                  const isFirstRow = idx === 0;

                  const rowStyle = isFirstRow
                    ? dvSeparatorStyle
                    : { backgroundColor: "#f9f9f9" };

                  return (
                    <tr key={dvIdentifier} style={rowStyle}>
                      {isFirstRow && (
                        <td
                          rowSpan={dv.employees.length}
                          style={{
                            ...tdStyle,
                            verticalAlign: "top",
                            fontWeight: "bold",
                            color: "#007bff",
                            ...rowStyle,
                          }}
                        >
                          {dv.dvNumber}
                        </td>
                      )}
                      {isFirstRow && (
                        <td
                          rowSpan={dv.employees.length}
                          style={{
                            ...tdStyle,
                            verticalAlign: "top",
                            ...rowStyle,
                          }}
                        >
                          {dv.dvDate}
                        </td>
                      )}

                      <td style={{ ...tdStyle, ...rowStyle }}>{dv.billNo}</td>
                      <td style={{ ...tdStyle, ...rowStyle }}>{dv.billDate}</td>

                      <td style={{ ...tdStyle, ...rowStyle }}>
                        {emp.personNo}
                      </td>
                      <td
                        style={{ ...tdStyle, textAlign: "left", ...rowStyle }}
                      >
                        {emp.name}
                      </td>
                      <td
                        style={{ ...tdStyle, textAlign: "right", ...rowStyle }}
                      >
                        {emp.salary}
                      </td>
                      <td
                        style={{ ...tdStyle, textAlign: "right", ...rowStyle }}
                      >
                        {emp.medical}
                      </td>
                      <td
                        style={{ ...tdStyle, textAlign: "right", ...rowStyle }}
                      >
                        {emp.insurance}
                      </td>
                      <td
                        style={{
                          ...tdStyle,
                          textAlign: "right",
                          fontWeight: "bold",
                          color: "#5cb85c",
                          ...rowStyle,
                        }}
                      >
                        {finalAmount}
                      </td>
                    </tr>
                  );
                });
              })}
            </tbody>
            <tfoot>
              <tr>
                {/* CORRECTED COLSPAN: 9 (Covers all columns EXCEPT the final amount column) */}
                <td
                  colSpan="9"
                  style={{
                    ...totalDvTdStyle,
                    textAlign: "left",
                    color: "#343a40",
                    backgroundColor: "#f9f9f9",
                    fontWeight: "bold",
                  }}
                >
                  Total Final Amount for All DVs:
                </td>
                <td style={totalDvTdStyle}>{totalDVFinalAmount}</td>
              </tr>
            </tfoot>
          </table>
          <button
            style={{
              ...deleteButtonStyle,
              marginLeft: "0px",
              backgroundColor: "#343a40",
            }}
            onClick={handleDeleteAllDV}
          >
            Delete All DV Records
          </button>
        </>
      )}
=======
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
>>>>>>> ad5f35cd67fbd7fddfc65bf322baf797d0500a24
    </div>
  );
}

export default SanctionPage;
