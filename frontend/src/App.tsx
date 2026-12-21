
import { useEffect, useMemo, useState } from "react";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import Courses from "./pages/Courses";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import type { Student } from "./types/Student";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [students, setStudents] = useState<Student[]>([]);

  const [search, setSearch] = useState("");

  const [editingStudent, setEditingStudent] =
    useState<Student | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GET: Load students from Spring Boot
  useEffect(() => {
    const loadStudents = async () => {
      try {
        setLoading(true);

        const data = await getStudents();

        setStudents(data);
        setError("");
      } catch (err) {
        console.error("Backend connection failed:", err);
        setError("Unable to load students from backend.");
      } finally {
        setLoading(false);
      }
    };

    loadStudents();
  }, []);

  // Search students
  const filteredStudents = useMemo(() => {
    return students.filter((student) =>
      [
        student.name,
        student.email,
        student.course,
        student.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [students, search]);

  // POST / PUT: Add or update student
  const handleAddStudent = async (
    student: Omit<Student, "id">
  ) => {
    try {
      if (editingStudent) {
        const updatedStudent = await updateStudent(
          editingStudent.id,
          student
        );

        setStudents((previous) =>
          previous.map((item) =>
            item.id === editingStudent.id
              ? updatedStudent
              : item
          )
        );
      } else {
        const newStudent = await addStudent(student);

        setStudents((previous) => [
          ...previous,
          newStudent,
        ]);
      }

      setEditingStudent(null);
      setError("");
      setActivePage("Students");

    } catch (err) {
      console.error("Save failed:", err);
      setError("Unable to save student. Check backend connection.");
    }
  };

  // Edit student
  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setActivePage("Add Student");
  };

  // DELETE: Remove student from backend
  const handleDeleteStudent = async (id: number) => {
    try {
      await deleteStudent(id);

      setStudents((previous) =>
        previous.filter((student) => student.id !== id)
      );

      setError("");

    } catch (err) {
      console.error("Delete failed:", err);
      setError("Unable to delete student.");
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard students={students} />;

      case "Students":
        return (
          <Students
            students={filteredStudents}
            onAdd={() => {
              setEditingStudent(null);
              setActivePage("Add Student");
            }}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        );

      case "Add Student":
        return (
          <AddStudent
            onSubmit={handleAddStudent}
            editingStudent={editingStudent}
            onCancel={() => {
              setEditingStudent(null);
              setActivePage("Students");
            }}
          />
        );

      case "Courses":
        return <Courses />;

      case "Reports":
        return <Reports />;

      case "Settings":
        return <Settings />;

      default:
        return <Dashboard students={students} />;
    }
  };

  return (
    <Layout
      activePage={activePage}
      setActivePage={setActivePage}
      search={search}
      setSearch={setSearch}
    >
      {error && (
        <div className="p-3 text-red-600">
          {error}
        </div>
      )}

      {loading && (
        <div className="p-3">
          Loading students...
        </div>
      )}

      {renderPage()}
    </Layout>
  );
}

export default App;
