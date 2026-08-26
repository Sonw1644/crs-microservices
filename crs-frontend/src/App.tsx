import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import CoursesPage from './pages/CoursesPage';
import AdminCoursesPage from './pages/AdminCoursesPage';
import RegisterCoursePage from './pages/RegisterCoursePage';

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
                    <Navbar />
                    <Routes>
                        {/* Chuyển hướng mặc định về danh sách môn học */}
                        <Route path="/" element={<Navigate to="/courses" replace />} />

                        {/* Tuyến đường công khai */}
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/courses" element={<CoursesPage />} />

                        {/* Tuyến đường chỉ dành cho Admin */}
                        <Route
                            path="/admin/courses"
                            element={
                                <ProtectedRoute requiredRole="ADMIN">
                                    <AdminCoursesPage />
                                </ProtectedRoute>
                            }
                        />

                        {/* Tuyến đường chỉ dành cho Sinh viên */}
                        <Route
                            path="/register-course"
                            element={
                                <ProtectedRoute requiredRole="STUDENT">
                                    <RegisterCoursePage />
                                </ProtectedRoute>
                            }
                        />

                        {/* Route fallback nếu gõ sai URL */}
                        <Route path="*" element={<Navigate to="/courses" replace />} />
                    </Routes>
                </div>
            </AuthProvider>
        </BrowserRouter>
    );
}