import { useMemo, useState } from "react";
import { useStore } from "../store/useStore";

export default function Members() {
  const { students, setStudents } = useStore();
  const [search, setSearch] = useState("");

  const filteredStudents = useMemo(() => {
    return students.filter(
      (student) =>
        // Added optional chaining (?.) to prevent crashes if name/mobile is missing
        student?.name?.toLowerCase().includes(search.toLowerCase()) ||
        student?.mobile?.includes(search)
    );
  }, [students, search]);

  const toggleFeeStatus = (id) => {
    const updated = students.map((student) =>
      student.id === id
        ? { ...student, feePaid: !student.feePaid }
        : student
    );
    setStudents(updated);
  };

  const markAttendance = (id) => {
    const currentTime = new Date().toLocaleString();
    const updated = students.map((student) =>
      student.id === id
        ? {
            ...student,
            presentToday: true,
            attendanceHistory: [
              ...(student.attendanceHistory || []),
              currentTime,
            ],
          }
        : student
    );
    setStudents(updated);
  };

  return (
    <div className="members-page">
      <div className="page-header">
        <div>
          <h1>Balaji Library</h1>
          <p>Manage all library students</p>
        </div>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by student name or mobile..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Mobile</th>
              <th>Fee Paid</th>
              <th>Status</th>
              <th>Attendance</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.mobile}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={student.feePaid}
                    onChange={() => toggleFeeStatus(student.id)}
                  />
                </td>
                <td>
                  {student.presentToday ? (
                    <span className="present-badge">Present</span>
                  ) : (
                    <span className="absent-badge">Absent</span>
                  )}
                </td>
                <td>
                  <button
                    className="attendance-btn"
                    onClick={() => markAttendance(student.id)}
                  >
                    Mark Attendance
                  </button>
                </td>
              </tr>
            ))}

            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-state">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}