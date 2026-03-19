import { Link } from 'react-router-dom';
import styles from './Burger.module.css';

function Burger({ user, isLoading, error, handleSumbit }) {

    return (
        <>
            <div className={styles.burger}>
                <div className={styles.user}>
                    <img src={isLoading ? "" : user?.avatarUrl?.includes('localhost:3000') ? user?.avatarUrl : `http://localhost:3000/${user?.avatarUrl}`} alt="Аватар" />
                    <div className={styles.userInfo}>
                        <h1>{user?.nickname}</h1>
                        <p>{user?.email}</p>
                    </div>
                </div>
                <Link className={styles.link} to={`/user/${user.id}`}>Профиль</Link>
                <form onSubmit={handleSumbit}>
                    <button type="submit" disabled={isLoading}>Выйти</button>
                    <p>{error}</p>
                </form>
            </div>
        </>
    );
}

export default Burger;