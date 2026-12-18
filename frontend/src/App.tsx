
import { useMemo, useState } from "react";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import Courses from "./pages/Courses";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import type { Student } from "./types/Student";

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Rahul Kumar",
    email: "rahul@college.edu",
    course: "Computer Science",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@college.edu",
    course: "Information Technology",
    status: "Active",
  },
  {
    id: 3,
    name: "Arjun Reddy",
    email: "arjun@college.edu",
    course: "Electronics",
    status: "Pending",
  },
  {
    id: 4,
    name: "Ananya Das",
    email: "ananya@college.edu",
    course: "Data Science",
    status: "Active",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [students, setStudents] =
    useState<Student[]>(initialStudents);

  const [search, setSearch] = useState("");

  const [editingStudent, setEditingStudent] =
    useState<Student | null>(null);

  const filteredStudents = useMemo(() => {
    return students.filter((student) =>
      [
        student.name,
        student.email,
        student.course,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [students, search]);

  const handleAddStudent = (
    student: Omit<Student, "id">
  ) => {
    if (editingStudent) {
      setStudents((previous) =>
        previous.map((item) =>
          item.id === editingStudent.id
            ? { ...student, id: item.id }
            : item
        )
      );
    } else {
      const newStudent: Student = {
        ...student,
        id:
          Math.max(0, ...students.map((s) => s.id)) + 1,
      };

      setStudents((previous) => [
        ...previous,
        newStudent,
      ]);
    }

    setEditingStudent(null);
    setActivePage("Students");
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setActivePage("Add Student");
  };

  const handleDeleteStudent = (id: number) => {
    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );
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
      {renderPage()}
    </Layout>
  );
}

export default App;

