import { useEffect } from 'react';

interface ToastProps {
    message: string;
    type: 'success' | 'error';
    onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(onClose, 3500);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div
            style={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                padding: '12px 20px',
                borderRadius: 8,
                color: '#ffffff',
                backgroundColor: type === 'success' ? '#16a34a' : '#dc2626',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontSize: 14,
                fontWeight: 500,
            }}
        >
            <span>{type === 'success' ? '' : '⚠️'} {message}</span>
            <button
                onClick={onClose}
                style={{
                    background: 'none',
                    border: 'none',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontSize: 16,
                    fontWeight: 'bold',
                }}
            >
                &times;
            </button>
        </div>
    );
}