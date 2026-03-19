import { useEffect } from 'react';
import styles from './ImageModal.module.css'; // стили ниже

function ImageModal({ src, alt, onClose }) {
    // Закрытие по Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        // Запрещаем прокрутку страницы
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'auto';
        };
    }, [onClose]);

    // Закрытие по клику на фон
    const handleOverlayClick = (e) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div className={styles.overlay} onClick={handleOverlayClick}>
            <div className={styles.modal}>
                <img src={src} alt={alt} className={styles.image} />
                <button className={styles.close} onClick={onClose}>✕</button>
            </div>
        </div>
    );
}

export default ImageModal;