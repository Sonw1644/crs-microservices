import { useState, useCallback } from 'react';
import axios from 'axios';
import { useCourses } from '../api/useCourses';
import { createCourse, updateCourse, deleteCourse } from '../api/courseApi';
import SearchBox from '../components/SearchBox';
import CourseList from '../components/CourseList';
import Pagination from '../components/Pagination';
import CourseForm from '../components/CourseForm';
import type { Course, CourseFormValues } from '../types/course';
import type { ApiErrorResponse } from '../types/apiError';

export default function AdminCoursesPage() {
    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState(0);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const { courses, totalPages, state, errorMessage, refetch } = useCourses(keyword, page, 5);

    const triggerSuccess = (msg: string) => {
        setSuccessMessage(msg);
        setTimeout(() => setSuccessMessage(null), 3000);
    };

    const handleSearch = useCallback((newKeyword: string) => {
        setKeyword((prev) => {
            if (prev !== newKeyword) setPage(0);
            return newKeyword;
        });
    }, []);

    const extractErrorMessage = (err: unknown): string => {
        if (axios.isAxiosError<ApiErrorResponse>(err)) {
            const data = err.response?.data;
            if (data?.message) return data.message;
            if (data && typeof data === 'object') {
                const firstFieldError = Object.values(data).find((v) => typeof v === 'string');
                if (firstFieldError) return firstFieldError as string;
            }
            if (err.response?.status === 401 || err.response?.status === 403) {
                return 'Bạn không có quyền thực hiện thao tác này (yêu cầu quyền Admin).';
            }
        }
        return 'Đã xảy ra lỗi, vui lòng thử lại.';
    };

    const handleFormSubmit = async (values: CourseFormValues) => {
        setSubmitting(true);
        setFormError(null);
        try {
            if (editingCourse) {
                await updateCourse(editingCourse.id, values);
                triggerSuccess(`Cập nhật môn "${values.tenMonHoc}" thành công!`);
            } else {
                await createCourse(values);
                triggerSuccess(`Thêm mới môn "${values.tenMonHoc}" thành công!`);
            }
            setEditingCourse(null);
            refetch();
        } catch (err) {
            setFormError(extractErrorMessage(err));
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (course: Course) => {
        if (!window.confirm(`Xác nhận xóa môn học "${course.tenMonHoc}"?`)) return;
        try {
            await deleteCourse(course.id);
            triggerSuccess(`Đã xóa môn "${course.tenMonHoc}" thành công!`);
            refetch();
        } catch (err) {
            alert(extractErrorMessage(err));
        }
    };

    return (
        <div style={{ maxWidth: 880, margin: '32px auto', padding: '0 16px' }}>
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 6px 0', color: '#0f172a' }}>
                    ⚙️ Quản lý Môn học (Admin)
                </h1>
                <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>
                    Thêm mới, sửa đổi hoặc xóa các môn học trong hệ thống.
                </p>
            </div>

            {successMessage && (
                <div
                    style={{
                        padding: '10px 16px',
                        backgroundColor: '#ecfdf5',
                        border: '1px solid #a7f3d0',
                        borderRadius: 8,
                        color: '#065f46',
                        fontSize: 14,
                        marginBottom: 16,
                    }}
                >
                    ✅ {successMessage}
                </div>
            )}

            <CourseForm
                editingCourse={editingCourse}
                onSubmit={handleFormSubmit}
                onCancel={() => setEditingCourse(null)}
                submitting={submitting}
                serverError={formError}
            />

            <div style={{ marginBottom: 16 }}>
                <SearchBox onSearch={handleSearch} />
            </div>

            <CourseList
                courses={courses}
                state={state}
                errorMessage={errorMessage}
                onRetry={refetch}
                onEdit={setEditingCourse}
                onDelete={handleDelete}
            />

            <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        </div>
    );
}