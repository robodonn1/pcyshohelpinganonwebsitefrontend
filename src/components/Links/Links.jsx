import { Link } from 'react-router-dom';
import styles from './Links.module.css';

function Links() {
    return (
        <>
            <div className={styles.links}>
                <Link to="/feed" className={styles.link}>Лента постов</Link>
                <Link to="/about" className={styles.link}>О проекте</Link>
            </div>
        </>
    );
}

export default Links;