import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 24px',
                backgroundColor: '#ffffff',
                borderBottom: '1px solid #e2e8f0',
                fontFamily: 'Inter, system-ui, sans-serif',
            }}
        >
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: '#0f172a' }}>Hệ thống </span>
                <Link to="/courses" style={{ textDecoration: 'none', color: '#475569', fontSize: 14 }}>
                    Danh sách môn học
                </Link>
                {isAuthenticated && user?.role === 'ADMIN' && (
                    <Link to="/admin/courses" style={{ textDecoration: 'none', color: '#2563eb', fontWeight: 600, fontSize: 14 }}>
                        Quản trị môn học
                    </Link>
                )}
                {isAuthenticated && user?.role === 'STUDENT' && (
                    <Link to="/register-course" style={{ textDecoration: 'none', color: '#059669', fontWeight: 600, fontSize: 14 }}>
                        Đăng ký học phần
                    </Link>
                )}
            </div>

            <div>
                {isAuthenticated ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 14, color: '#334155' }}>
              Xin chào, <strong>{user?.username}</strong> ({user?.role})
            </span>
                        <button
                            onClick={handleLogout}
                            style={{
                                padding: '6px 12px',
                                backgroundColor: '#f1f5f9',
                                color: '#475569',
                                border: '1px solid #cbd5e1',
                                borderRadius: 6,
                                cursor: 'pointer',
                                fontSize: 13,
                            }}
                        >
                            Đăng xuất
                        </button>
                    </div>
                ) : (
                    <Link
                        to="/login"
                        style={{
                            textDecoration: 'none',
                            padding: '6px 14px',
                            backgroundColor: '#2563eb',
                            color: '#ffffff',
                            borderRadius: 6,
                            fontSize: 13,
                            fontWeight: 500,
                        }}
                    >
                        Đăng nhập
                    </Link>
                )}
            </div>
        </nav>
    );
}