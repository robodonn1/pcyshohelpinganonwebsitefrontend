import { useNavigate } from 'react-router-dom';
import styles from './FunctionsBlock.module.css';

function FunctionsBlock({ user }) {
    const navigate = useNavigate();

    return (
        <>
            <div className={styles.functions}>
                <div className={styles.community}>
                    <div className={styles.communityTextBlock}>
                        <div className={styles.communityIcon}>
                            <img src="/logos/community.svg" alt="Коммьюнити иконка" />
                        </div>
                        <div className={styles.communityText}>
                            <h2>Сообщество</h2>
                            <p>Поделитесь своими переживаниями с людьмми, которые понимают вас. Получите поддержку от тех, ккто прошел похожий опыт.</p>
                        </div>
                    </div>
                    <button onClick={() => user.isGuest ? navigate('/login') : navigate(`/user/${user.id}`)}>Присоединиться</button>
                </div>
                <div className={styles.specizalists}>
                    <div className={styles.specizalistsTextBlock}>
                        <div className={styles.specizalistsIcon}>
                            <img src="/logos/specizalists.svg" alt="Специалисты иконка" />
                        </div>
                        <div className={styles.specizalistsText}>
                            <h2>Специалисты</h2>
                            <p>Получите профессиональную помощь от проверенных психологов, Все специалисты проходят верификацию.</p>
                        </div>
                    </div>
                    <button onClick={() => navigate('/post/create')}>Найти специалиста</button>
                </div>
            </div>
        </>
    );
}

export default FunctionsBlock;