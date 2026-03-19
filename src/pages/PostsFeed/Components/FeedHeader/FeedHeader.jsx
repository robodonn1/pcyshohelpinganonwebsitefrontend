import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './FeedHeader.module.css';

function FeedHeader({ categories, selectedCategoryId, onCategorySelect, searchQuery, onSearchChange }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const navigate = useNavigate();

    // Первые две категории – видимые, остальные – в дропдаун
    const visibleCategories = categories.slice(0, 2);
    const hiddenCategories = categories.slice(2);

    const handleCategoryClick = (categoryId) => {
        onCategorySelect(categoryId);
        setIsDropdownOpen(false);
    };

    return (
        <div className={styles.feedHeaderBg}>
            <div className={styles.feedHeader}>
                <div className={styles.categories}>
                    <h1
                        onClick={() => handleCategoryClick(null)}
                        className={selectedCategoryId === null ? styles.selected : ''}
                    >
                        Общее
                    </h1>

                    {visibleCategories.map(cat => (
                        <h1
                            key={cat.id}
                            onClick={() => handleCategoryClick(cat.id)}
                            className={selectedCategoryId === cat.id ? styles.selected : ''}
                        >
                            {cat.name}
                        </h1>
                    ))}

                    {hiddenCategories.length > 0 && (
                        <div className={styles.moreContainer}>
                            <h1
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className={isDropdownOpen ? styles.selected : ''}
                            >
                                Еще
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down inline-block ml-1 w-4 h-4">
                                    <path d="m6 9 6 6 6-6"></path>
                                </svg>
                            </h1>
                            {isDropdownOpen && (
                                <div className={styles.dropdown}>
                                    {hiddenCategories.map(cat => (
                                        <div
                                            key={cat.id}
                                            onClick={() => handleCategoryClick(cat.id)}
                                            className={selectedCategoryId === cat.id ? styles.selectedItem : ''}
                                        >
                                            {cat.name}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <div className={styles.filters}>
                    <div className={styles.searchInput}>
                        <label htmlFor="searchText"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8A8A]"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg></label>
                        <input
                            type="text"
                            placeholder="Поиск постов..."
                            id="searchText"
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                    <button onClick={() => navigate('/post/create')}>+</button>
                </div>
            </div>
        </div>
    );
}

export default FeedHeader;