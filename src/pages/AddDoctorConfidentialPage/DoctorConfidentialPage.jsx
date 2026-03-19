import { useEffect, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import axios from 'axios';
import styles from './DoctorConfidential.module.css';

function DoctorConfidentialPage() {
    const navigate = useNavigate();
    const { user } = useOutletContext(); // получаем текущего пользователя
    const [issuers, setIssuers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        specializationId: '',
        workEmail: '',
        experience: '',
        workPhone: '',
        officeAddress: '',
        issuedId: '',
        series: '',
        registerNumber: '',
        registerDate: '',
        expiryDate: ''
    });

    // Загрузка списка issuers при монтировании
    useEffect(() => {
        const fetchIssuers = async () => {
            setLoading(true);
            try {
                const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/issuers', {
                    withCredentials: true
                });
                if (res.data.success) {
                    setIssuers(res.data.issuers || []);
                } else {
                    setError(res.data.error || 'Ошибка загрузки списка организаций');
                }
            } catch (err) {
                setError(err.response?.data?.error || err.message || 'Ошибка сети');
            } finally {
                setLoading(false);
            }
        };
        fetchIssuers();
    }, []);

    // Загрузка существующих данных доктора, если пользователь авторизован и является доктором
    useEffect(() => {
        const fetchDoctorData = async () => {
            // Если пользователь не авторизован или не доктор, ничего не загружаем
            if (!user || user.isGuest || user.user?.role !== 'doctor') return;

            try {
                setLoading(true);
                const res = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/getDoctor`, {
                    withCredentials: true
                });
                if (res.data.success && res.data.doctorConfidential) {
                    const { doctorConfidential } = res.data;
                    // Заполняем форму данными
                    setFormData({
                        specializationId: doctorConfidential.specializationId || '',
                        workEmail: doctorConfidential.workEmail || '',
                        experience: doctorConfidential.experience || '',
                        workPhone: doctorConfidential.workPhone || '',
                        officeAddress: doctorConfidential.officeAddress || '',
                        issuedId: doctorConfidential.license?.issuedId || '',
                        series: doctorConfidential.license?.series || '',
                        registerNumber: doctorConfidential.license?.registerNumber || '',
                        registerDate: doctorConfidential.license?.registerDate || '',
                        expiryDate: doctorConfidential.license?.expiryDate || ''
                    });
                }
                // Если данных нет (success: false или doctorConfidential === null) — оставляем форму пустой
            } catch (err) {
                // Ошибка загрузки — не показываем пользователю, просто оставляем форму пустой
                console.error('Ошибка загрузки данных доктора:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctorData();
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        // Простая валидация
        if (!formData.specializationId) {
            setError('Укажите ID специализации');
            return;
        }
        if (!formData.workEmail) {
            setError('Укажите рабочий email');
            return;
        }
        if (!formData.issuedId) {
            setError('Выберите организацию, выдавшую лицензию');
            return;
        }
        if (!formData.series) {
            setError('Укажите серию лицензии');
            return;
        }
        if (!formData.registerNumber) {
            setError('Укажите регистрационный номер');
            return;
        }
        if (!formData.registerDate) {
            setError('Укажите дату регистрации');
            return;
        }
        if (!formData.expiryDate) {
            setError('Укажите дату окончания действия');
            return;
        }

        setSubmitting(true);
        try {
            const res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/doctor-info', formData, {
                withCredentials: true,
                headers: { 'Content-Type': 'application/json' }
            });
            if (res.data.success) {
                setSuccess(true);
                // Можно перенаправить, например, на страницу профиля
                setTimeout(() => navigate(`/user/${user.id}`), 150);
            } else {
                setError(res.data.error || 'Ошибка сохранения');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message || 'Ошибка сети');
        } finally {
            setSubmitting(false);
        }
    };

    // Если пользователь не авторизован или не доктор — можно показать сообщение или редирект
    if (!user || user.isGuest) {
        return navigate('/login');
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Данные доктора</h1>
            {loading && <p className={styles.loading}>Загрузка...</p>}
            {error && <p className={styles.error}>{error}</p>}
            {success && <p className={styles.success}>Данные успешно сохранены!</p>}

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.field}>
                    <label className={styles.label}>ID специализации *</label>
                    <input
                        type="number"
                        name="specializationId"
                        value={formData.specializationId}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Рабочий email *</label>
                    <input
                        type="email"
                        name="workEmail"
                        value={formData.workEmail}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Стаж (лет)</label>
                    <input
                        type="number"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Рабочий телефон</label>
                    <input
                        type="tel"
                        name="workPhone"
                        value={formData.workPhone}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Адрес приёма</label>
                    <input
                        type="text"
                        name="officeAddress"
                        value={formData.officeAddress}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Организация, выдавшая лицензию *</label>
                    <select
                        name="issuedId"
                        value={formData.issuedId}
                        onChange={handleChange}
                        className={styles.select}
                        disabled={submitting}
                    >
                        <option value="">Выберите организацию</option>
                        {issuers.map(issuer => (
                            <option key={issuer.id} value={issuer.id}>
                                {issuer.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Серия лицензии *</label>
                    <input
                        type="text"
                        name="series"
                        value={formData.series}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Регистрационный номер *</label>
                    <input
                        type="text"
                        name="registerNumber"
                        value={formData.registerNumber}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Дата регистрации *</label>
                    <input
                        type="date"
                        name="registerDate"
                        value={formData.registerDate}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.field}>
                    <label className={styles.label}>Дата окончания *</label>
                    <input
                        type="date"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleChange}
                        className={styles.input}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.actions}>
                    <button type="submit" className={styles.button} disabled={submitting}>
                        {submitting ? 'Сохранение...' : 'Сохранить'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default DoctorConfidentialPage;