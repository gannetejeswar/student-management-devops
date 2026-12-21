
package com.example.demo.dto;

public class StudentResponse {

    private Long id;
    private String name;
    private String email;
    private String course;
    private String status;

    public StudentResponse() {
    }

    public StudentResponse(Long id, String name, String email,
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
