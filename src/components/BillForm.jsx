import React, { useState } from "react";

function BillForm({ onCreate }) {
  const [billNo, setBillNo] = useState("");
  const [billDate, setBillDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate({ billNo, billDate });
    setBillNo("");
    setBillDate("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <label>Bill No: </label>
      <input
        value={billNo}
        onChange={(e) => setBillNo(e.target.value)}
        required
      />
      <label style={{ marginLeft: "10px" }}>Bill Date: </label>
      <input
        type="date"
        value={billDate}
        onChange={(e) => setBillDate(e.target.value)}
        required
      />
      <button type="submit" style={{ marginLeft: "10px" }}>
        Create Bill
      </button>
    </form>
  );
}

export default BillForm;
