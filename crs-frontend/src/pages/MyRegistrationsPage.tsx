import { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { getMyRegistrations, cancelRegistration } from '../api/registrationApi';
import { getCourseById } from '../api/courseApi';
import { useToast } from '../hooks/useToast';
import Toast from '../components/Toast';
import type { Registration } from '../types/registration';
import type { Course } from '../types/course';
import type { ApiErrorResponse } from '../types/apiError';

interface RegistrationRow extends Registration {
    courseName: string;
}

export default function MyRegistrationsPage() {
    const [rows, setRows] = useState<RegistrationRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [cancellingId, setCancellingId] = useState<number | null>(null);

    const { toast, showToast, clearToast } = useToast();

    const loadData = useCallback(async () => {
        setLoading(true);
        setLoadError(null);
        try {
            const res = await getMyRegistrations();
            const activeRegistrations = res.data.filter((r) => r.trangThai === 'DA_DANG_KY');

            // Tự động ghép tên môn học qua API composition
            const enriched = await Promise.all(
                activeRegistrations.map(async (reg) => {
                    try {
                        const courseRes = await getCourseById(reg.courseId);
                        return { ...reg, courseName: (courseRes.data as Course).tenMonHoc };
                    } catch {
                        return { ...reg, courseName: `Môn học #${reg.courseId} (Không tìm thấy thông tin)` };
                    }
                })
            );
            setRows(enriched);
        } catch (err) {
            let message = 'Không tải được danh sách đăng ký.';
            if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data?.message) {
                message = err.response.data.message;
            }
            setLoadError(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleCancel = async (row: RegistrationRow) => {
        if (!window.confirm(`Xác nhận hủy đăng ký môn "${row.courseName}"?`)) return;

        setCancellingId(row.id);
        try {
            await cancelRegistration(row.id);
            showToast(`Đã hủy đăng ký môn "${row.courseName}" thành công!`, 'success');
            loadData();
        } catch (err) {
            let message = 'Hủy đăng ký không thành công.';
            if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data?.message) {
                message = err.response.data.message;
            }
            showToast(message, 'error');
        } finally {
            setCancellingId(null);
        }
    };

    return (
        <div style={{ maxWidth: 880, margin: '32px auto', padding: '32px', backgroundColor: '#ffffff', borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 6px 0', color: '#0f172a' }}>
                    📋 Môn học Đã đăng ký
                </h1>
                <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>
                    Danh sách các học phần bạn đã đăng ký thành công trong kỳ học hiện tại.
                </p>
            </div>

            {loading && <p style={{ color: '#64748b' }}>⏳ Đang tải dữ liệu...</p>}

            {!loading && loadError && (
                <div style={{ padding: 12, backgroundColor: '#fef2f2', border: '1px solid #fee2e2', borderRadius: 8, color: '#991b1b' }}>
                    {loadError}
                </div>
            )}

            {!loading && !loadError && rows.length === 0 && (
                <div style={{ padding: '32px 0', textAlign: 'center', color: '#64748b' }}>
                    Bạn chưa đăng ký môn học nào.
                </div>
            )}

            {!loading && !loadError && rows.length > 0 && (
                <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
                        <thead>
                        <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                            <th style={{ padding: '12px 20px', fontWeight: 600, color: '#334155' }}>Tên môn học</th>
                            <th style={{ padding: '12px 20px', fontWeight: 600, color: '#334155' }}>Ngày đăng ký</th>
                            <th style={{ padding: '12px 20px', fontWeight: 600, color: '#334155', textAlign: 'center', width: 140 }}>Thao tác</th>
                        </tr>
                        </thead>
                        <tbody>
                        {rows.map((row, idx) => (
                            <tr key={row.id} style={{ borderBottom: idx === rows.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                                <td style={{ padding: '14px 20px', fontWeight: 500, color: '#0f172a' }}>{row.courseName}</td>
                                <td style={{ padding: '14px 20px', color: '#64748b' }}>{new Date(row.ngayDangKy).toLocaleString('vi-VN')}</td>
                                <td style={{ padding: '14px 20px', textAlign: 'center' }}>
                                    <button
                                        onClick={() => handleCancel(row)}
                                        disabled={cancellingId === row.id}
                                        style={{
                                            padding: '4px 12px',
                                            backgroundColor: '#fef2f2',
                                            color: '#dc2626',
                                            border: '1px solid #fecaca',
                                            borderRadius: 4,
                                            cursor: cancellingId === row.id ? 'not-allowed' : 'pointer',
                                            fontSize: 12,
                                            fontWeight: 600,
                                        }}
                                    >
                                        {cancellingId === row.id ? 'Đang hủy...' : 'Hủy đăng ký'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
        </div>
    );
}