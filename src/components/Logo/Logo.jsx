import { useNavigate } from 'react-router-dom';
import styles from './Logo.module.css';

function Logo() {
    const navigate = useNavigate()

    return (
        <>
            <div onClick={() => navigate('/home')} className={styles.logo}>
                <img src="/logos/logo.svg" alt="Логотип" />
                <div className={styles.logoText}>
                    <h1>Психея</h1>
                    <p>пост</p>
                </div>
            </div>
        </>
    );
}

export default Logo;