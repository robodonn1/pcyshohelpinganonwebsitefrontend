import { Link } from 'react-router-dom';
import styles from './Burger.module.css';

function Burger({ user, isLoading, error, handleSumbit }) {

    return (
        <>
            <div className={styles.burger}>
                <div className={styles.user}>
                    <img src={isLoading ? "" : user?.avatarUrl?.includes('cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev') ? user?.avatarUrl : `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${user?.avatarUrl}`} alt="Аватар" />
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