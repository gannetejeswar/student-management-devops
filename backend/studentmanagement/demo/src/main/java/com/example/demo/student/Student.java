

package com.example.demo.student;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;

public class Student {

    private Long id;

    @NotBlank(message = "Student name is required")
    @Size(min = 3, max = 50,
          message = "Name must be between 3 and 50 characters")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;

    @NotBlank(message = "Course is required")
    private String course;

    @NotBlank(message = "Status is required")
    @Pattern(
        regexp = "Active|Pending|Inactive",
        message = "Status must be Active, Pending, or Inactive"
    )
    private String status;

    public Student() {
    }

    public Student(Long id, String name, String email,
                   String course, String status) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.course = course;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
