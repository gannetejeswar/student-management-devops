
package com.example.demo.service;

import com.example.demo.dto.StudentRequest;
import com.example.demo.dto.StudentResponse;
import com.example.demo.student.Student;
import com.example.demo.repository.StudentRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    // Convert Student model to Response DTO
    private StudentResponse convertToResponse(Student student) {
        return new StudentResponse(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getCourse(),
                student.getStatus()
        );
    }

    // Convert Request DTO to Student model
    private Student convertToModel(StudentRequest request) {
        return new Student(
                null,
                request.getName(),
                request.getEmail(),
                request.getCourse(),
                request.getStatus()
        );
    }

    // Get all students
    public List<StudentResponse> getAllStudents() {
        return repository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get student by ID
    public Optional<StudentResponse> getStudentById(Long id) {
        return repository.findById(id)
                .map(this::convertToResponse);
    }

    // Create student
    public StudentResponse createStudent(StudentRequest request) {
        Student saved = repository.save(convertToModel(request));
        return convertToResponse(saved);
    }

    // Update student
    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student updated = repository.update(
                id, convertToModel(request));

        return updated == null ? null : convertToResponse(updated);
    }

    // Delete student
    public boolean deleteStudent(Long id) {
        return repository.delete(id);
    }

    // Search, filter, sort and pagination
    public List<StudentResponse> searchStudents(
            String name,
            String course,
            String status,
            String sortBy,
            String direction,
            int page,
            int size) {

        List<Student> filtered = repository.searchStudents(
                name, course, status, sortBy, direction);

        int start = page * size;

        if (start >= filtered.size()) {
            return List.of();
        }

        int end = Math.min(start + size, filtered.size());

        return filtered.subList(start, end)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }
}
