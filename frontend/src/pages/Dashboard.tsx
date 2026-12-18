
import {
  Users,
  BookOpen,
  UserCheck,
  Clock,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import StatCard from "../components/StatCard";
import type { Student } from "../types/Student";

interface DashboardProps {
  students: Student[];
}

function Dashboard({ students }: DashboardProps) {
  const active = students.filter(
    (s) => s.status === "Active"
  ).length;

  const pending = students.filter(
    (s) => s.status === "Pending"
  ).length;

  const chartData = [
    { month: "Jan", students: 400 },
    { month: "Feb", students: 550 },
    { month: "Mar", students: 700 },
    { month: "Apr", students: 820 },
    { month: "May", students: 900 },
    { month: "Jun", students: 1050 },
  ];

  return (
    <div>
      <div className="page-heading">
        <h1>Good Morning, Admin! 👋</h1>
        <p>Here's what's happening in your institution.</p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={students.length}
          icon={Users}
          color="#6257e8"
          description="Registered students"
        />

        <StatCard
          title="Courses"
          value="18"
          icon={BookOpen}
          color="#16a36a"
          description="Available courses"
        />

        <StatCard
          title="Active Students"
          value={active}
          icon={UserCheck}
          color="#e99a2e"
          description="Currently enrolled"
        />

        <StatCard
          title="Pending Reviews"
          value={pending}
          icon={Clock}
          color="#e65c68"
          description="Needs attention"
        />
      </div>

      <div className="dashboard-grid">
        <section className="content-card chart-card">
          <h2>Student Overview</h2>
          <p>Student enrollment growth</p>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis dataKey="month" />
                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="#6257e8"
                  fill="#6257e8"
                  fillOpacity={0.15}
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="content-card recent-card">
          <div className="section-title">
            <h2>Recent Students</h2>
            <span>{students.length} records</span>
          </div>

          {students.slice(0, 5).map((student) => (
            <div className="recent-student" key={student.id}>
              <div className="student-avatar">
                {student.name.charAt(0)}
              </div>

              <div className="student-info">
                <h4>{student.name}</h4>
                <p>{student.course}</p>
              </div>

              <span
                className={`status ${student.status.toLowerCase()}`}
              >
                {student.status}
              </span>
            </div>
          ))}

          {students.length === 0 && (
            <p>No students registered yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
