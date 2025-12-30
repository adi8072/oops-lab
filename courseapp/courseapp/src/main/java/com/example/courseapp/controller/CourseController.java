package com.example.courseapp.controller;

import com.example.courseapp.model.Course;
import com.example.courseapp.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/courses")
@CrossOrigin(origins = "*")   // frontend ke liye VERY IMPORTANT
public class CourseController {

    @Autowired
    private CourseRepository courseRepository;

    // ================== GET ALL COURSES ==================
    @GetMapping
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    // ================== ADD COURSE ==================
    @PostMapping
    public Course addCourse(@RequestBody Course course) {
        return courseRepository.save(course);
    }

    // ================== UPDATE COURSE ==================
    @PutMapping("/{id}")
    public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {

        Course existingCourse = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        existingCourse.setCourseCode(course.getCourseCode());
        existingCourse.setCourseName(course.getCourseName());

        return courseRepository.save(existingCourse);
    }

    // ================== DELETE COURSE ==================
    @DeleteMapping("/{id}")
    public void deleteCourse(@PathVariable Long id) {
        courseRepository.deleteById(id);
    }
}
