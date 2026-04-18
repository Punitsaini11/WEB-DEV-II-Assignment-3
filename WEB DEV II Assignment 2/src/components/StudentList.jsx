import React from "react";

function StudentList({ students, updateScore }) {
  return (
    <div>
      {students.map((s) => (
        <div key={s.id} className="card">
          <p><b>{s.name}</b></p>

          <input
            type="number"
            value={s.score}
            onChange={(e) => updateScore(s.id, e.target.value)}
          />

          <p className={s.score >= 40 ? "pass" : "fail"}>
            {s.score >= 40 ? "Pass" : "Fail"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default StudentList;
