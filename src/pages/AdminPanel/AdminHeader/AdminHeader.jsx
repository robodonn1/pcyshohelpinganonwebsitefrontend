import { useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useOutletContext } from 'react-router-dom';
import styles from './AdminHeader.module.css';

function AdminHeader() {
    const { user } = useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (user && !user.isAdmin) {
            navigate('/');
        }
    }, [user, navigate]);

    return (
        <div className={styles.adminLayout}>
            <nav className={styles.adminNav}>
                <NavLink
                    to="/admin/users"
                    className={({ isActive }) => isActive ? styles.activeLink : styles.link}
                >
                    Пользователи
                </NavLink>
                <NavLink
                    to="/admin/posts"
                    className={({ isActive }) => isActive ? styles.activeLink : styles.link}
                >
                    Посты
                </NavLink>
                <NavLink
                    to="/admin/categories"
                    className={({ isActive }) => isActive ? styles.activeLink : styles.link}
                >
                    Категории
                </NavLink>
                <NavLink
                    to="/admin/tags"
                    className={({ isActive }) => isActive ? styles.activeLink : styles.link}
                >
                    Теги
                </NavLink>
                <NavLink
                    to="/admin/issuers"
                    className={({ isActive }) => isActive ? styles.activeLink : styles.link}
                >
                    Издатели
                </NavLink>
                <NavLink
                    to="/admin/reactions"
                    className={({ isActive }) => isActive ? styles.activeLink : styles.link}
                >
                    Реакции
                </NavLink>
                <NavLink
                    to="/admin/licenses"
                    className={({ isActive }) => isActive ? styles.activeLink : styles.link}
                >
                    Лицензии
                </NavLink>
            </nav>
            <main className={styles.adminContent}>
                <Outlet context={{ user }} />
            </main>
        </div>
    );
}

export default AdminHeader;