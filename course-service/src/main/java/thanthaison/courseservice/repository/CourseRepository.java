package thanthaison.courseservice.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Page;
import thanthaison.courseservice.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    boolean existsByTenMonHocIgnoreCase(String tenMonHoc);
    Page<Course> findByTenMonHocContainingIgnoreCase(String keyword, Pageable pageable);
}
