import { useState, useCallback } from 'react';
import axios from 'axios';
import { useCourses } from '../api/useCourses';
import { registerCourse } from '../api/registrationApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useToast';
import SearchBox from '../components/SearchBox';
import CourseList from '../components/CourseList';
import Pagination from '../components/Pagination';
import Toast from '../components/Toast';
import type { Course } from '../types/course';
import type { ApiErrorResponse } from '../types/apiError';

export default function RegisterCoursePage() {
    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState(0);
    const [registeringId, setRegisteringId] = useState<number | null>(null);

    const { user } = useAuth();
    const { toast, showToast, clearToast } = useToast();
    const { courses, totalPages, state, errorMessage, refetch } = useCourses(keyword, page, 5);

    const handleSearch = useCallback((newKeyword: string) => {
        setKeyword((prev) => {
            if (prev !== newKeyword) setPage(0);
            return newKeyword;
        });
    }, []);

    const handleRegister = async (course: Course) => {
        if (!user) return;
        setRegisteringId(course.id);
        try {
            await registerCourse({ studentId: user.id, courseId: course.id });
            showToast(`Đăng ký thành công môn "${course.tenMonHoc}"!`, 'success');
            refetch(); // Cập nhật lại số chỗ còn lại trên danh sách
        } catch (err) {
            let message = 'Đăng ký không thành công, vui lòng thử lại.';
            if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data?.message) {
                message = err.response.data.message;
            }
            showToast(message, 'error');
        } finally {
            setRegisteringId(null);
        }
    };

    return (
        <div style={{ maxWidth: 880, margin: '32px auto', padding: '32px', backgroundColor: '#ffffff', borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 6px 0', color: '#0f172a' }}>
                    📝 Đăng ký Học phần
                </h1>
                <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>
                    Chọn môn học và bấm "Đăng ký" để ghi danh học phần cho kỳ học mới.
                </p>
            </div>

            <div style={{ marginBottom: 16 }}>
                <SearchBox onSearch={handleSearch} />
            </div>

            <CourseList
                courses={courses}
                state={state}
                errorMessage={errorMessage}
                onRetry={refetch}
                onRegister={handleRegister}
                registeringId={registeringId}
            />

            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

            {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
        </div>
    );
}