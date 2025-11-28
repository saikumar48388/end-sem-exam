import React, { useReducer } from "react";
import "./App.css";

// Initial student list
const initialStudents = [
  { id: 1, name: "Ravi", status: "Not Marked" },
  { id: 2, name: "Sita", status: "Not Marked" },
  { id: 3, name: "Kiran", status: "Not Marked" },
];

// Reducer function
function attendanceReducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((student) =>
        student.id === action.id ? { ...student, status: "Present" } : student
      );

    case "MARK_ABSENT":
      return state.map((student) =>
        student.id === action.id ? { ...student, status: "Absent" } : student
      );

    case "RESET":
      return state.map((student) => ({ ...student, status: "Not Marked" }));

    default:
      return state;
  }
}

function App() {
  const [students, dispatch] = useReducer(attendanceReducer, initialStudents);

  return (
    <div className="container">
      <h1>Attendance Management using useReducer</h1>

      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.id}</td>
              <td>{stu.name}</td>
              <td>{stu.status}</td>
              <td>
                <button
                  onClick={() =>
                    dispatch({ type: "MARK_PRESENT", id: stu.id })
                  }
                >
                  Present
                </button>

                <button
                  onClick={() =>
                    dispatch({ type: "MARK_ABSENT", id: stu.id })
                  }
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="reset" onClick={() => dispatch({ type: "RESET" })}>
        Reset Attendance
      </button>
    </div>
  );
}

export default App;