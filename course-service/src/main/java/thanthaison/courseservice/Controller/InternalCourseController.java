package thanthaison.courseservice.Controller;

// Tạo file mới: InternalCourseController.java

import thanthaison.courseservice.dto.CourseDTO;

import thanthaison.courseservice.service.CourseService;
import lombok.RequiredArgsConstructor;
import thanthaison.courseservice.entity.Course;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/internal/courses")
@RequiredArgsConstructor
public class InternalCourseController {
    private final CourseService courseService;

    @PatchMapping("/{id}/reserve-seat")
    public CourseDTO reserveSeat(@PathVariable Long id) {
        return courseService.reserveSeat(id);
    }

    @PatchMapping("/{id}/release-seat")
    public CourseDTO releaseSeat(@PathVariable Long id) {
        return courseService.releaseSeat(id);
    }
}