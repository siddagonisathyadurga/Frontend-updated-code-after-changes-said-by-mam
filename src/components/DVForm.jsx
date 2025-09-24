import React, { useState } from "react";

function DVForm({ onAddDV }) {
  const [dvNo, setDvNo] = useState("");
  const [dvDate, setDvDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddDV({ dvNo, dvDate });
    setDvNo("");
    setDvDate("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <label>DV No: </label>
      <input value={dvNo} onChange={(e) => setDvNo(e.target.value)} required />
      <label style={{ marginLeft: "10px" }}>DV Date: </label>
      <input
        type="date"
        value={dvDate}
        onChange={(e) => setDvDate(e.target.value)}
        required
      />
      <button type="submit" style={{ marginLeft: "10px" }}>
        Add DV
      </button>
    </form>
  );
}

export default DVForm;
