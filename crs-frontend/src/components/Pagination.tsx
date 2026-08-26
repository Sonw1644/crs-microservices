interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i);

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 24 }}>
            <button
                disabled={currentPage === 0}
                onClick={() => onPageChange(currentPage - 1)}
                style={{
                    padding: '6px 12px',
                    border: '1px solid #cbd5e1',
                    borderRadius: 6,
                    backgroundColor: currentPage === 0 ? '#f1f5f9' : '#ffffff',
                    color: currentPage === 0 ? '#94a3b8' : '#334155',
                    cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
                    fontSize: 13,
                    fontWeight: 500,
                }}
            >
                &larr; Trang trước
            </button>

            {pages.map((p) => {
                const isActive = p === currentPage;
                return (
                    <button
                        key={p}
                        onClick={() => onPageChange(p)}
                        style={{
                            width: 32,
                            height: 32,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: isActive ? '1px solid #3b82f6' : '1px solid #cbd5e1',
                            borderRadius: 6,
                            backgroundColor: isActive ? '#3b82f6' : '#ffffff',
                            color: isActive ? '#ffffff' : '#334155',
                            cursor: 'pointer',
                            fontSize: 13,
                            fontWeight: isActive ? 600 : 400,
                        }}
                    >
                        {p + 1}
                    </button>
                );
            })}

            <button
                disabled={currentPage >= totalPages - 1}
                onClick={() => onPageChange(currentPage + 1)}
                style={{
                    padding: '6px 12px',
                    border: '1px solid #cbd5e1',
                    borderRadius: 6,
                    backgroundColor: currentPage >= totalPages - 1 ? '#f1f5f9' : '#ffffff',
                    color: currentPage >= totalPages - 1 ? '#94a3b8' : '#334155',
                    cursor: currentPage >= totalPages - 1 ? 'not-allowed' : 'pointer',
                    fontSize: 13,
                    fontWeight: 500,
                }}
            >
                Trang sau &rarr;
            </button>
        </div>
    );
}