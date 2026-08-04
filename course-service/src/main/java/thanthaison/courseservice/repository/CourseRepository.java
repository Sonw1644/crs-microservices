package thanthaison.courseservice.repository;



import thanthaison.courseservice.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    // Phương thức kiểm tra trùng tên môn học (không phân biệt hoa thường)
    boolean existsByTenMonHocIgnoreCase(String tenMonHoc);
}
