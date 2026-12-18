
import type { FormEvent } from "react";
import type { Student } from "../types/Student";

interface AddStudentProps {
  onSubmit: (student: Omit<Student, "id">) => void;
  editingStudent: Student | null;
  onCancel: () => void;
}

function AddStudent({
  onSubmit,
  editingStudent,
  onCancel,
}: AddStudentProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    onSubmit({
      name: String(data.get("name")),
      email: String(data.get("email")),
      course: String(data.get("course")),
      status: editingStudent?.status ?? "Active",
    });
  };

  return (
    <div className="content-card form-card">
      <h2>
        {editingStudent ? "Edit Student" : "Register New Student"}
      </h2>

      <p>Enter the student's information.</p>

      <form onSubmit={handleSubmit} className="student-form">
        <label>
          Full Name
          <input
            name="name"
            type="text"
            defaultValue={editingStudent?.name ?? ""}
            placeholder="Enter full name"
            required
          />
        </label>

        <label>
          Email Address
          <input
            name="email"
            type="email"
            defaultValue={editingStudent?.email ?? ""}
            placeholder="Enter email address"
            required
          />
        </label>

        <label>
          Course
          <select
            name="course"
            defaultValue={editingStudent?.course ?? ""}
            required
          >
            <option value="">Select Course</option>
            <option value="Computer Science">
              Computer Science
            </option>
            <option value="Information Technology">
              Information Technology
            </option>
            <option value="Electronics">
              Electronics
            </option>
            <option value="Data Science">
              Data Science
            </option>
            <option value="Mechanical">
              Mechanical
            </option>
          </select>
        </label>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="primary-button">
            {editingStudent ? "Update Student" : "Save Student"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddStudent;
