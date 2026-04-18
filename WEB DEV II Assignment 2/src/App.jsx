import React, { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Punit", score: 80 },
    { id: 2, name: "Amit", score: 30 },
  ]);

  const addStudent = (name, score) => {
    setStudents([
      ...students,
      { id: students.length + 1, name, score: Number(score) },
    ]);
  };

  const updateScore = (id, score) => {
    const updated = students.map((s) =>
      s.id === id ? { ...s, score: Number(score) } : s
    );
    setStudents(updated);
  };

  return (
    <div className="app">
      <Header />
      <AddStudent addStudent={addStudent} />
      <StudentList students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;
