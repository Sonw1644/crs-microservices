import { useState, useCallback } from 'react';
import { useCourses } from '../api/useCourses';
import SearchBox from '../components/SearchBox';
import CourseList from '../components/CourseList';
import Pagination from '../components/Pagination';

export default function CoursesPage() {
    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState(0);

    const { courses, totalPages, state, errorMessage, refetch } = useCourses(keyword, page, 5);

    const handleSearch = useCallback((newKeyword: string) => {
        setKeyword((prev) => {
            if (prev !== newKeyword) setPage(0);
            return newKeyword;
        });
    }, []);

    return (
        <div style={{ maxWidth: 880, margin: '32px auto', padding: '0 16px' }}>
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 6px 0', color: '#0f172a' }}>
                    📚 Danh sách Môn học
                </h1>
                <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>
                    Tra cứu thông tin môn học, số tín chỉ và tình trạng số lượng chỗ.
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
            />

            <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        </div>
    );
}