import { useState, useEffect, useRef } from 'react';

interface SearchBoxProps {
    onSearch: (keyword: string) => void;
    placeholder?: string;
}

export default function SearchBox({ onSearch, placeholder }: SearchBoxProps) {
    const [inputValue, setInputValue] = useState('');
    const isFirstRender = useRef(true);

    // Lưu reference mới nhất của onSearch để không cần cho vào dependency array
    const onSearchRef = useRef(onSearch);
    onSearchRef.current = onSearch;

    useEffect(() => {
        // Bỏ qua lần khởi tạo đầu tiên để không gọi setPage(0) ngoài ý muốn
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timer = setTimeout(() => {
            onSearchRef.current(inputValue.trim());
        }, 400);

        return () => clearTimeout(timer);
    }, [inputValue]); // Chỉ lắng nghe khi người dùng gõ chữ

    return (
        <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={placeholder ?? '🔍 Tìm kiếm theo tên môn học...'}
            style={{
                width: '100%',
                maxWidth: 380,
                boxSizing: 'border-box',
                padding: '10px 14px',
                fontSize: 14,
                color: '#1e293b',
                border: '1px solid #cbd5e1',
                borderRadius: 6,
                outline: 'none',
            }}
        />
    );
}