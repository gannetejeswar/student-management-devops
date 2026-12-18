
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { Student } from "../types/Student";

interface StudentsProps {
  students: Student[];
  onAdd: () => void;
  onEdit: (student: Student) => void;
  onDelete: (id: number) => void;
}

function Students({
  students,
  onAdd,
  onEdit,
  onDelete,
}: StudentsProps) {
  return (
    <div className="content-card students-card">
      <div className="section-title">
        <div>
          <h2>Student Management</h2>
          <p>Manage all registered students.</p>
        </div>

        <button className="primary-button" onClick={onAdd}>
          <Plus size={18} />
          Add Student
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>

                <td>
                  <span
                    className={`status ${student.status.toLowerCase()}`}
                  >
                    {student.status}
                  </span>
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="edit-button"
                      title="Edit student"
                      onClick={() => onEdit(student)}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      className="delete-button"
                      title="Delete student"
                      onClick={() => {
                        if (window.confirm(
                          "Are you sure you want to delete this student?"
                        )) {
                          onDelete(student.id);
                        }
                      }}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {students.length === 0 && (
          <p className="empty-message">
            No students found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Students;
