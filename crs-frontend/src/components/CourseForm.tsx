import { useState, useEffect } from 'react';
import type { Course, CourseFormValues } from '../types/course';
import { emptyCourseForm } from '../types/course';

interface CourseFormProps {
    editingCourse: Course | null; // null = chế độ Thêm; có giá trị = chế độ Sửa
    onSubmit: (values: CourseFormValues) => Promise<void>;
    onCancel: () => void;
    submitting: boolean;
    serverError: string | null;
}

export default function CourseForm({
                                       editingCourse,
                                       onSubmit,
                                       onCancel,
                                       submitting,
                                       serverError,
                                   }: CourseFormProps) {
    const [values, setValues] = useState<CourseFormValues>(emptyCourseForm);
    const [clientErrors, setClientErrors] = useState<Partial<CourseFormValues>>({});

    // Cập nhật lại form mỗi khi bấm nút Sửa trên từng dòng
    useEffect(() => {
        if (editingCourse) {
            setValues({
                tenMonHoc: editingCourse.tenMonHoc,
                soTinChi: String(editingCourse.soTinChi),
                soChoToiDa: String(editingCourse.soChoToiDa),
            });
        } else {
            setValues(emptyCourseForm);
        }
        setClientErrors({});
    }, [editingCourse]);

    const validate = (): boolean => {
        const errors: Partial<CourseFormValues> = {};
        if (!values.tenMonHoc.trim()) {
            errors.tenMonHoc = 'Tên môn học không được để trống';
        }

        const soTinChi = Number(values.soTinChi);
        if (!values.soTinChi || isNaN(soTinChi) || soTinChi <= 0) {
            errors.soTinChi = 'Số tín chỉ phải là số lớn hơn 0';
        }

        const soChoToiDa = Number(values.soChoToiDa);
        if (!values.soChoToiDa || isNaN(soChoToiDa) || soChoToiDa <= 0) {
            errors.soChoToiDa = 'Số chỗ tối đa phải là số lớn hơn 0';
        }

        setClientErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        await onSubmit(values);
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                padding: 20,
                borderRadius: 10,
                marginBottom: 24,
            }}
        >
            <h3 style={{ margin: '0 0 16px 0', fontSize: 16, color: '#0f172a' }}>
                {editingCourse ? '✏️ Cập nhật thông tin môn học' : '➕ Thêm môn học mới'}
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 4 }}>
                        Tên môn học
                    </label>
                    <input
                        type="text"
                        value={values.tenMonHoc}
                        onChange={(e) => setValues({ ...values, tenMonHoc: e.target.value })}
                        placeholder="Ví dụ: Lập trình Java"
                        style={{
                            width: '100%',
                            boxSizing: 'border-box',
                            padding: '8px 12px',
                            fontSize: 14,
                            border: clientErrors.tenMonHoc ? '1px solid #ef4444' : '1px solid #cbd5e1',
                            borderRadius: 6,
                            outline: 'none',
                            backgroundColor: '#ffffff',
                        }}
                    />
                    {clientErrors.tenMonHoc && (
                        <span style={{ color: '#dc2626', fontSize: 12, marginTop: 4, display: 'block' }}>
              {clientErrors.tenMonHoc}
            </span>
                    )}
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 4 }}>
                        Số tín chỉ
                    </label>
                    <input
                        type="number"
                        value={values.soTinChi}
                        onChange={(e) => setValues({ ...values, soTinChi: e.target.value })}
                        placeholder="Ví dụ: 3"
                        style={{
                            width: '100%',
                            boxSizing: 'border-box',
                            padding: '8px 12px',
                            fontSize: 14,
                            border: clientErrors.soTinChi ? '1px solid #ef4444' : '1px solid #cbd5e1',
                            borderRadius: 6,
                            outline: 'none',
                            backgroundColor: '#ffffff',
                        }}
                    />
                    {clientErrors.soTinChi && (
                        <span style={{ color: '#dc2626', fontSize: 12, marginTop: 4, display: 'block' }}>
              {clientErrors.soTinChi}
            </span>
                    )}
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 4 }}>
                        Số chỗ tối đa
                    </label>
                    <input
                        type="number"
                        value={values.soChoToiDa}
                        onChange={(e) => setValues({ ...values, soChoToiDa: e.target.value })}
                        placeholder="Ví dụ: 40"
                        style={{
                            width: '100%',
                            boxSizing: 'border-box',
                            padding: '8px 12px',
                            fontSize: 14,
                            border: clientErrors.soChoToiDa ? '1px solid #ef4444' : '1px solid #cbd5e1',
                            borderRadius: 6,
                            outline: 'none',
                            backgroundColor: '#ffffff',
                        }}
                    />
                    {clientErrors.soChoToiDa && (
                        <span style={{ color: '#dc2626', fontSize: 12, marginTop: 4, display: 'block' }}>
              {clientErrors.soChoToiDa}
            </span>
                    )}
                </div>
            </div>

            {serverError && (
                <div
                    style={{
                        marginTop: 12,
                        padding: '8px 12px',
                        backgroundColor: '#fee2e2',
                        color: '#b91c1c',
                        borderRadius: 6,
                        fontSize: 13,
                    }}
                >
                    {serverError}
                </div>
            )}

            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                <button
                    type="submit"
                    disabled={submitting}
                    style={{
                        padding: '8px 18px',
                        backgroundColor: '#2563eb',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: 6,
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: submitting ? 'not-allowed' : 'pointer',
                    }}
                >
                    {submitting ? 'Đang lưu...' : editingCourse ? 'Cập nhật' : 'Thêm mới'}
                </button>

                {editingCourse && (
                    <button
                        type="button"
                        onClick={onCancel}
                        style={{
                            padding: '8px 16px',
                            backgroundColor: '#e2e8f0',
                            color: '#334155',
                            border: 'none',
                            borderRadius: 6,
                            fontSize: 13,
                            fontWeight: 500,
                            cursor: 'pointer',
                        }}
                    >
                        Hủy
                    </button>
                )}
            </div>
        </form>
    );
}