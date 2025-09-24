import React, { useState } from "react";

function SanctionPage({ employees, onSanction }) {
  const [selected, setSelected] = useState([]);

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSanction = () => {
    onSanction(selected);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Sanction Employees</h3>
      {employees.map((emp) => (
        <div key={emp.id}>
          <input
            type="checkbox"
            checked={selected.includes(emp.id)}
            onChange={() => toggleSelect(emp.id)}
          />
          {emp.personNo} - {emp.name}
        </div>
      ))}
      <button onClick={handleSanction} style={{ marginTop: "10px" }}>
        Sanction Selected
      </button>
    </div>
  );
}

export default SanctionPage;
