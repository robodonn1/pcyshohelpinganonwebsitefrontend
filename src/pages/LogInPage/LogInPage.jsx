import { useEffect, useState } from 'react';
import styles from './LogInPage.module.css';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import axios from 'axios';

function LogInPage() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({ email: "", password: "" });

    const { user, handleUserUpdate } = useOutletContext();

    useEffect(() => {
        if (user?.user)
            navigate('/');
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email) { setError("Заполните почту"); return }
        if (!formData.password) { setError("Заполните пароль правильно"); return }

        setError("");

        try {
            setIsLoading(true);

            const res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/login', {
                email: formData.email,
                password: formData.password,
            }, { withCredentials: true });

            if (res.data.success) {
                setError("Вы успешно вошли в аккаунт");
                handleUserUpdate();
                await new Promise(resolve => setTimeout(resolve, 500));
                navigate('/');
            }
        } catch (error) {
            setError(error.response.data?.error || error.message || "Ошибка при авторизации");
        } finally {
            setIsLoading(false);
        }
        return false;
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData((pref => ({
            ...pref,
            [name]: value,
        })));
    }


    return (
        <>
            <div className={styles.container}>
                <h1 className={styles.title}>Вход в аккаунт</h1>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label className={styles.label} htmlFor="email">Почта</label>
                        <input className={styles.input} type="text" name="email" id="" value={formData.email} onChange={handleInputChange} disabled={isLoading} maxLength={30} minLength={8}/>
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label} htmlFor="password">Пароль</label>
                        <input className={styles.input} type="password" name="password" id="" value={formData.password} onChange={handleInputChange} disabled={isLoading} maxLength={30} minLength={8}/>
                    </div>

                    <button className={styles.button} type="submit" disabled={isLoading}>Войти</button>

                    <h1>{error}</h1>

                    <p>Уже есть аккаунт? <Link to="/signup">Зарегистрироваться</Link></p>
                </form>
            </div>
        </>
    );
}

export default LogInPage;