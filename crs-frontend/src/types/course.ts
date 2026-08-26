export interface Course {
    id: number;
    tenMonHoc: string;
    soTinChi: number;
    soChoConLai: number;
    soChoToiDa: number;
}

export interface PagedResponse<T> {
    content: T[];
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
}

// Kiểu dữ liệu dùng riêng cho CourseForm
export interface CourseFormValues {
    tenMonHoc: string;
    soTinChi: string;   // Dùng string để dễ kiểm soát input rỗng phía Client
    soChoToiDa: string;
}

export const emptyCourseForm: CourseFormValues = {
    tenMonHoc: '',
    soTinChi: '',
    soChoToiDa: '',
};