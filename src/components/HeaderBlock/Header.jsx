import { useLocation, useNavigate } from 'react-router-dom';
import Logo from '../Logo/Logo';
import styles from './Header.module.css'
import Links from '../Links/Links';
import Burger from '../Burger/Burger';
import { useState } from 'react';
import axios from 'axios';

function Header({ user, loading, handleUserUpdate }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [showBurger, setShowBurger] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSumbit = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);

            const res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/logout', {}, { withCredentials: true });

            if (res.data.success) {
                setShowBurger(false);
                handleUserUpdate();
                setTimeout(() => navigate('/'), 150)
            }
            else
                setError(res.data.error);
        } catch (e) {
            console.log(e);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>

            <header style={location.pathname == "/feed" ? { marginBottom: '0px' } : { marginBottom: '60px' }}>
                <div className={styles.header}>
                    <Logo />
                    <div className={styles.navigation}>
                        <Links />
                        {
                            loading ? (
                                <div></div>
                            ) : (user?.isGuest ? (
                                <button onClick={() => navigate('/login')}>Войти</button>
                            ) : (
                                <button onClick={() => { setShowBurger(!showBurger); }}><img style={{ filter: "invert(1)" }} src="/images/menubar.png" alt="меню" /></button>
                            ))
                        }
                        {
                            showBurger ? <Burger user={loading ? {} : user.user} handleSumbit={handleSumbit} isLoading={isLoading} error={error} /> : <div style={{ position: "absolute" }}></div>
                        }
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;