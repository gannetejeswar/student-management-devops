
import axios from "axios";
import type { Student } from "../types/Student";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getStudents = async (): Promise<Student[]> => {
  const response = await API.get("/students");
  return response.data;
};

export const getStudentById = async (id: number): Promise<Student> => {
  const response = await API.get(`/students/${id}`);
  return response.data;
};

export const addStudent = async (
  student: Omit<Student, "id">
): Promise<Student> => {
  const response = await API.post("/students", student);
  return response.data;
};

export const updateStudent = async (
  id: number,
  student: Partial<Student>
): Promise<Student> => {
  const response = await API.put(`/students/${id}`, student);
  return response.data;
};

export const deleteStudent = async (id: number): Promise<void> => {
  await API.delete(`/students/${id}`);
};
