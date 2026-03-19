import { useEffect, useState } from 'react';
import styles from './LogInPage.module.css';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import axios from 'axios';

function SignUpPage() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        email: "",
        nickname: "",
        password: "",
        confirmPassword: ""
    });

    const { user, handleUserUpdate } = useOutletContext();

    useEffect(() => {
        if (user?.user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Валидация
        if (!formData.email) {
            setError("Введите email");
            return;
        }
        if (!formData.nickname) {
            setError("Введите никнейм");
            return;
        }
        if (!formData.password) {
            setError("Введите пароль");
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError("Пароли не совпадают");
            return;
        }

        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
        if (!emailRegex.test(formData.email)) {
            setError("Некорректный email");
            return;
        }
        const nicknameRegex = /^[a-zA-Z0-9_-]{6,16}$/;
        if (!nicknameRegex.test(formData.nickname)) {
            setError("Никнейм должен быть 6–16 символов: латиница, цифры, _ или -");
            return;
        }
        const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,16}$/;
        if (!passwordRegex.test(formData.password)) {
            setError("Пароль должен содержать 8–16 символов, цифру, заглавную, строчную буквы и спецсимвол");
            return;
        }

        setError("");

        try {
            setIsLoading(true);

            const res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/createAccount', {
                email: formData.email,
                nickname: formData.nickname,
                password: formData.password,
            }, { withCredentials: true });

            if (res.data.success) {
                setError("Аккаунт успешно создан!");
                    handleUserUpdate();
                setTimeout(() => {
                    navigate('/');
                    
                }, 1000);
            } else {
                setError(res.data.error || "Ошибка регистрации");
            }
        } catch (error) {
            setError(error.response?.data?.error || error.message || "Ошибка при регистрации");
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Регистрация</h1>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                    <label className={styles.label} htmlFor="email">Почта</label>
                    <input
                        className={styles.input}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={isLoading}
                        maxLength={30}
                        required
                    />
                </div>
                <div className={styles.field}>
                    <label className={styles.label} htmlFor="nickname">Никнейм</label>
                    <input
                        className={styles.input}
                        type="text"
                        name="nickname"
                        value={formData.nickname}
                        onChange={handleInputChange}
                        disabled={isLoading}
                        maxLength={16}
                        minLength={6}
                        required
                    />
                </div>
                <div className={styles.field}>
                    <label className={styles.label} htmlFor="password">Пароль</label>
                    <input
                        className={styles.input}
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        disabled={isLoading}
                        maxLength={16}
                        minLength={8}
                        required
                    />
                </div>
                <div className={styles.field}>
                    <label className={styles.label} htmlFor="confirmPassword">Подтверждение пароля</label>
                    <input
                        className={styles.input}
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        disabled={isLoading}
                        maxLength={16}
                        minLength={8}
                        required
                    />
                </div>

                <button className={styles.button} type="submit" disabled={isLoading}>Зарегистрироваться</button>

                {error && <p className={styles.error}>{error}</p>}

                <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
            </form>
        </div>
    );
}

export default SignUpPage;