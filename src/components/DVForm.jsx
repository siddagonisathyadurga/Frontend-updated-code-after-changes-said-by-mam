import React, { useEffect, useState } from "react";

function DVForm({ goBack }) {
  // NOTE: Assuming 'dvs' are stored under 'dvDetails' key based on SanctionPage.jsx
  const [dvs, setDvs] = useState([]);

  useEffect(() => {
    // Corrected key to match SanctionPage's storage key
    const stored = JSON.parse(localStorage.getItem("dvDetails")) || [];
    setDvs(stored);
  }, []);

  const thClass =
    "border border-gray-300 p-3 bg-green-100 text-center font-semibold text-gray-700";
  const tdClass = "border border-gray-300 p-2 text-center";

  return (
    <div className="mt-8 p-4 bg-white shadow-xl rounded-lg">
      <h2 className="text-3xl font-bold mb-6 text-green-700">
        Disbursement Voucher Details
      </h2>
      {dvs.length === 0 ? (
        <p className="text-lg text-gray-500">No DV details available.</p>
      ) : (
        dvs.map((bill, index) => (
          <div
            key={index}
            className="mb-8 p-4 border border-green-300 rounded-lg bg-green-50"
          >
            <h3 className="text-xl font-semibold text-green-800">
              Bill No: {bill.billNo} | Bill Date: {bill.billDate}
            </h3>
            <p className="mb-4 text-lg font-medium text-green-600">
              DV Number: <span className="font-bold">{bill.dvNumber}</span> | DV
              Date: {bill.dvDate}
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead>
                  <tr>
                    <th className={thClass}>Person No</th>
                    <th className={thClass}>Name</th>
                    <th className={thClass}>Salary</th>
                    <th className={thClass}>Medical</th>
                    <th className={thClass}>Insurance</th>
                    <th className={thClass}>Final Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {bill.employees.map((emp) => (
                    <tr
                      key={emp.personNo}
                      className="even:bg-white hover:bg-green-100"
                    >
                      <td className={tdClass}>{emp.personNo}</td>
                      <td className={tdClass}>{emp.name}</td>
                      <td className={tdClass + " text-right"}>{emp.salary}</td>
                      <td className={tdClass + " text-right"}>{emp.medical}</td>
                      <td className={tdClass + " text-right"}>
                        {emp.insurance}
                      </td>
                      <td
                        className={
                          tdClass + " text-right font-bold text-green-900"
                        }
                      >
                        {emp.salary + emp.medical + emp.insurance}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}
      <button
        onClick={goBack}
        className="mt-6 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
      >
        Back
      </button>
    </div>
  );
}

export default DVForm;
