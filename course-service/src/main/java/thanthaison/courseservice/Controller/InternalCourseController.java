package thanthaison.courseservice.Controller;

import thanthaison.courseservice.dto.CourseDTO;
import thanthaison.courseservice.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/internal/courses")
@RequiredArgsConstructor
public class InternalCourseController {
    private final CourseService courseService;

    // Đổi sang @PutMapping để khớp với request PUT trên Postman và FeignClient
    @PutMapping("/{id}/reserve-seat")
    public CourseDTO reserveSeat(@PathVariable Long id) {
        return courseService.reserveSeat(id);
    }

    // Đổi sang @PutMapping cho thao tác trả lại chỗ khi sinh viên hủy môn
    @PutMapping("/{id}/release-seat")
    public CourseDTO releaseSeat(@PathVariable Long id) {
        return courseService.releaseSeat(id);
    }
}