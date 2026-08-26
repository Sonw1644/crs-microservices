import type { Course } from '../types/course';
import type { LoadState } from '../api/useCourses';

interface CourseListProps {
    courses: Course[];
    state: LoadState;
    errorMessage: string;
    onRetry: () => void;
    onEdit?: (course: Course) => void;
    onDelete?: (course: Course) => void;
}

export default function CourseList({
                                       courses,
                                       state,
                                       errorMessage,
                                       onRetry,
                                       onEdit,
                                       onDelete,
                                   }: CourseListProps) {
    if (state === 'loading') {
        return (
            <div style={{ padding: '48px 0', textAlign: 'center', color: '#64748b' }}>
                <p style={{ fontSize: 14, margin: 0 }}>Đang tải danh sách môn học...</p>
            </div>
        );
    }

    if (state === 'error') {
        return (
            <div
                style={{
                    padding: 16,
                    backgroundColor: '#fef2f2',
                    border: '1px solid #fee2e2',
                    borderRadius: 8,
                    color: '#991b1b',
                    textAlign: 'center',
                    margin: '16px 0',
                }}
            >
                <p style={{ margin: '0 0 10px 0', fontSize: 14 }}>{errorMessage}</p>
                <button
                    onClick={onRetry}
                    style={{
                        padding: '6px 14px',
                        backgroundColor: '#dc2626',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 6,
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: 500,
                    }}
                >
                    Thử lại
                </button>
            </div>
        );
    }

    if (state === 'empty') {
        return (
            <div style={{ padding: '48px 0', textAlign: 'center', color: '#64748b' }}>
                <p style={{ fontSize: 14, margin: 0 }}>Không tìm thấy môn học nào phù hợp.</p>
            </div>
        );
    }

    const showActions = !!onEdit || !!onDelete;

    return (
        <div
            style={{
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                overflow: 'hidden',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            }}
        >
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
                <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                    <th style={{ padding: '12px 20px', fontWeight: 600, color: '#334155' }}>Tên môn học</th>
                    <th style={{ padding: '12px 20px', fontWeight: 600, color: '#334155', textAlign: 'center', width: 110 }}>
                        Số tín chỉ
                    </th>
                    <th style={{ padding: '12px 20px', fontWeight: 600, color: '#334155', textAlign: 'center', width: 150 }}>
                        Số chỗ còn lại
                    </th>
                    {showActions && (
                        <th style={{ padding: '12px 20px', fontWeight: 600, color: '#334155', textAlign: 'center', width: 140 }}>
                            Thao tác
                        </th>
                    )}
                </tr>
                </thead>
                <tbody>
                {courses.map((course, idx) => {
                    const isFull = course.soChoConLai === 0;
                    return (
                        <tr
                            key={course.id}
                            style={{
                                borderBottom: idx === courses.length - 1 ? 'none' : '1px solid #f1f5f9',
                                backgroundColor: '#ffffff',
                            }}
                        >
                            <td style={{ padding: '14px 20px', fontWeight: 500, color: '#0f172a' }}>
                                {course.tenMonHoc}
                            </td>
                            <td style={{ padding: '14px 20px', textAlign: 'center', color: '#475569' }}>
                                {course.soTinChi}
                            </td>
                            <td style={{ padding: '14px 20px', textAlign: 'center' }}>
                  <span
                      style={{
                          display: 'inline-block',
                          padding: '4px 10px',
                          borderRadius: 12,
                          fontSize: 13,
                          fontWeight: 600,
                          backgroundColor: isFull ? '#fee2e2' : '#f0fdf4',
                          color: isFull ? '#dc2626' : '#16a34a',
                      }}
                  >
                    {course.soChoConLai} / {course.soChoToiDa}
                  </span>
                            </td>
                            {showActions && (
                                <td style={{ padding: '14px 20px', textAlign: 'center' }}>
                                    {onEdit && (
                                        <button
                                            onClick={() => onEdit(course)}
                                            style={{
                                                padding: '4px 10px',
                                                backgroundColor: '#eff6ff',
                                                color: '#2563eb',
                                                border: '1px solid #bfdbfe',
                                                borderRadius: 4,
                                                cursor: 'pointer',
                                                fontSize: 12,
                                                fontWeight: 600,
                                                marginRight: 6,
                                            }}
                                        >
                                            Sửa
                                        </button>
                                    )}
                                    {onDelete && (
                                        <button
                                            onClick={() => onDelete(course)}
                                            style={{
                                                padding: '4px 10px',
                                                backgroundColor: '#fef2f2',
                                                color: '#dc2626',
                                                border: '1px solid #fecaca',
                                                borderRadius: 4,
                                                cursor: 'pointer',
                                                fontSize: 12,
                                                fontWeight: 600,
                                            }}
                                        >
                                            Xóa
                                        </button>
                                    )}
                                </td>
                            )}
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}