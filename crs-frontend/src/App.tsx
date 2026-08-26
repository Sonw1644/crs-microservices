import { useState, useCallback } from 'react';
import { useCourses } from './api/useCourses';
import SearchBox from './components/SearchBox';
import CourseList from './components/CourseList';
import Pagination from './components/Pagination';

export default function App() {
    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState(0);

    const { courses, totalPages, state, errorMessage, refetch } = useCourses(keyword, page, 1);

    // Memoize hàm tìm kiếm để không bị tạo lại mỗi khi page thay đổi
    const handleSearch = useCallback((newKeyword: string) => {
        setKeyword((prevKeyword) => {
            if (prevKeyword !== newKeyword) {
                setPage(0); // Chỉ reset về trang đầu khi từ khóa khác từ khóa cũ
            }
            return newKeyword;
        });
    }, []);

    return (
        <div
            style={{
                minHeight: '100vh',
                backgroundColor: '#f8fafc',
                padding: '48px 16px',
                fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                boxSizing: 'border-box',
            }}
        >
            <div
                style={{
                    maxWidth: 820,
                    margin: '0 auto',
                    backgroundColor: '#ffffff',
                    borderRadius: 12,
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
                    border: '1px solid #e2e8f0',
                    padding: '32px',
                }}
            >
                {/* Header */}
                <div style={{ marginBottom: 24, textAlign: 'left' }}>
                    <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 6px 0', color: '#0f172a' }}>
                        📚 Danh sách Môn học
                    </h1>
                    <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>
                        Tra cứu thông tin môn học, số tín chỉ và tình trạng số lượng chỗ mở đăng ký.
                    </p>
                </div>

                {/* Ô tìm kiếm */}
                <div style={{ marginBottom: 20 }}>
                    <SearchBox onSearch={handleSearch} />
                </div>

                {/* Bảng dữ liệu môn học */}
                <CourseList
                    courses={courses}
                    state={state}
                    errorMessage={errorMessage}
                    onRetry={refetch}
                />

                {/* Thanh chuyển trang */}
                <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                />
            </div>
        </div>
    );
}