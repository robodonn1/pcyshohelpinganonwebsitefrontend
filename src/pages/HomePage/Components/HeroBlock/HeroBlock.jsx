import { useNavigate } from 'react-router-dom';
import styles from './HeroBlock.module.css';

function HeroBlock() {
    const navigate = useNavigate();

    const handleLink = () => {
        navigate('/post/create');
    }

    return (
        <>
            <div className={styles.hero}>
                <div className={styles.heroText}>
                    <div className={styles.heroTitle}>
                        <h1>Поделись тем, что на душе. Получи поддержку.</h1>
                        <p>Анонимно. Бесплатно. С заботой.</p>
                    </div>
                    <button onClick={handleLink}>Получить поддержку</button>
                </div>
                <img src="/images/cloud.svg" alt="Облако" />
            </div>
        </>
    );
}

export default HeroBlock;