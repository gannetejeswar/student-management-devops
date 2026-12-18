
package com.example.demo.repository;

import com.example.demo.student.Student;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Repository
public class StudentRepository {

    private final List<Student> students = new ArrayList<>();
    private Long nextId = 1L;

    public List<Student> findAll() {
        return students;
    }

    public Optional<Student> findById(Long id) {
        return students.stream()
                .filter(student -> student.getId().equals(id))
                .findFirst();
    }

    public Student save(Student student) {
        student.setId(nextId++);
        students.add(student);
        return student;
    }

    public Student update(Long id, Student updatedStudent) {
        Optional<Student> existing = findById(id);

        if (existing.isPresent()) {
            Student student = existing.get();

            student.setName(updatedStudent.getName());
            student.setEmail(updatedStudent.getEmail());
            student.setCourse(updatedStudent.getCourse());
            student.setDepartment(updatedStudent.getDepartment());
            student.setPhone(updatedStudent.getPhone());

            return student;
        }

        return null;
    }

    public boolean delete(Long id) {
        return students.removeIf(student ->
                student.getId().equals(id));
    }

    // Search and filtering
    public List<Student> searchStudents(
            String name,
            String course,
            String department,
            String sortBy,
            String direction) {

        Comparator<Student> comparator;

        switch (sortBy.toLowerCase()) {
            case "email":
                comparator = Comparator.comparing(Student::getEmail);
                break;
            case "course":
                comparator = Comparator.comparing(Student::getCourse);
                break;
            default:
                comparator = Comparator.comparing(Student::getName);
        }

        if ("desc".equalsIgnoreCase(direction)) {
            comparator = comparator.reversed();
        }

        return students.stream()
                .filter(s -> name == null ||
                        s.getName().toLowerCase()
                                .contains(name.toLowerCase()))
                .filter(s -> course == null ||
                        s.getCourse().equalsIgnoreCase(course))
                .filter(s -> department == null ||
                        s.getDepartment().equalsIgnoreCase(department))
                .sorted(comparator)
                .collect(Collectors.toList());
    }
}
