import { useEffect, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import styles from './AddConfidentialPage.module.css';
import axios from 'axios';

function ConfidentialForm() {
    const navigate = useNavigate();
    const { user } = useOutletContext(); // получаем данные пользователя (isGuest, isDoctor, etc)
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Состояния формы
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        middleName: '',
        hasMiddleName: false,
        birthdate: '',
        profileDescription: '',
        showConfidential: false,
        showPosts: false,
    });
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [existingAvatar, setExistingAvatar] = useState(null); // для режима редактирования

    // Определяем режим: если у пользователя уже есть confidential данные, то редактирование
    const [isEditing, setIsEditing] = useState(false);
    const { handleUserUpdate } = useOutletContext();

    useEffect(() => {
        handleUserUpdate();
        const fetchProfile = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/profile/${user.user?.id}`, { withCredentials: true });
                if (res.data.success) {
                    const profile = res.data.profile;
                    if (profile.confidential) {
                        // Есть confidential — режим редактирования
                        setIsEditing(true);
                        setFormData({
                            firstName: profile.confidential.fullName?.split(' ')[1] || '',
                            lastName: profile.confidential.fullName?.split(' ')[0] || '',
                            middleName: profile.confidential.fullName?.split(' ')[2] || '',
                            hasMiddleName: !!profile.confidential.fullName?.split(' ')[2],
                            birthdate: profile.confidential.birthdate || '',
                            profileDescription: profile.confidential.profileDescription || '',
                            showConfidential: profile.user.showConfidential || false,
                            showPosts: profile.user.showPosts || false,
                        });
                        if (profile.user.avatarUrl) {
                            setExistingAvatar(profile.user.avatarUrl);
                        }
                    } else {
                        // Нет confidential — режим добавления
                        setIsEditing(false);
                        // можно установить значения по умолчанию
                    }
                }
            } catch (e) {
                setError('Ошибка загрузки профиля');
                console.log(e);
            } finally {
                setLoading(false);
            }
        };
        if (user && !user.isGuest) {
            fetchProfile();
        } else {
            navigate('/login');
        }
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleMiddleNameToggle = (e) => {
        setFormData(prev => ({ ...prev, hasMiddleName: e.target.checked }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);
        setSubmitting(true);

        // Валидация (можно добавить больше)
        if (!formData.firstName.trim()) {
            setError('Введите имя');
            setSubmitting(false);
            return;
        }
        if (!formData.lastName.trim()) {
            setError('Введите фамилию');
            setSubmitting(false);
            return;
        }
        // остальная валидация...

        const data = new FormData();
        data.append('firstName', formData.firstName);
        data.append('lastName', formData.lastName);
        data.append('hasMiddleName', formData.hasMiddleName);
        if (formData.hasMiddleName) data.append('middleName', formData.middleName);
        if (formData.birthdate) data.append('birthdate', formData.birthdate);
        data.append('profileDescription', formData.profileDescription);
        data.append('showConfidential', formData.showConfidential);
        data.append('showPosts', formData.showPosts);
        if (avatarFile) data.append('avatar', avatarFile);

        try {
            const url = isEditing
                ? 'http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/editConfidential'
                : 'http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/addConfidential';
            const res = await axios.post(url, data, {
                withCredentials: true,
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            if (res.data.success) {
                setSuccess(true);
                setTimeout(() => navigate(`/user/${user.user.id}`), 1500);
            } else {
                setError(res.data.error || 'Ошибка сохранения');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message || 'Ошибка сети');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div>Загрузка...</div>;

    return (
        <div className={styles.container}>
            <h1>{isEditing ? 'Редактирование профиля' : 'Заполнение профиля'}</h1>
            {success && <p className={styles.success}>Данные сохранены! Перенаправление...</p>}
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label>Фамилия</label>
                    <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Имя</label>
                    <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>
                        <input
                            type="checkbox"
                            name="hasMiddleName"
                            checked={formData.hasMiddleName}
                            onChange={handleMiddleNameToggle}
                        />
                        Есть отчество
                    </label>
                </div>
                {formData.hasMiddleName && (
                    <div className={styles.formGroup}>
                        <label>Отчество</label>
                        <input
                            type="text"
                            name="middleName"
                            value={formData.middleName}
                            onChange={handleInputChange}
                        />
                    </div>
                )}
                <div className={styles.formGroup}>
                    <label>Дата рождения</label>
                    <input
                        type="date"
                        name="birthdate"
                        value={formData.birthdate}
                        onChange={handleInputChange}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Описание профиля</label>
                    <textarea
                        name="profileDescription"
                        rows={4}
                        value={formData.profileDescription}
                        onChange={handleInputChange}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Аватар</label>
                    {(avatarPreview || existingAvatar) && (
                        <div className={styles.avatarPreview}>
                            <img
                                src={avatarPreview || (existingAvatar && `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${existingAvatar}`)}
                                alt="preview"
                                style={{ maxWidth: '100px', maxHeight: '100px', borderRadius: '50%' }}
                            />
                        </div>
                    )}
                    <input type="file" accept="image/*" onChange={handleFileChange} />
                </div>

                <div className={styles.formGroup}>
                    <label>Показывать личные данные другим пользователям?</label>
                    <div className={styles.radioGroup}>
                        <label>
                            <input
                                type="radio"
                                name="showConfidential"
                                value="true"
                                checked={formData.showConfidential === true}
                                onChange={() => setFormData(prev => ({ ...prev, showConfidential: true }))}
                            />
                            Да
                        </label>
                        <label style={{ marginLeft: '20px' }}>
                            <input
                                type="radio"
                                name="showConfidential"
                                value="false"
                                checked={formData.showConfidential === false}
                                onChange={() => setFormData(prev => ({ ...prev, showConfidential: false }))}
                            />
                            Нет
                        </label>
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label>Показывать мои посты другим пользователям?</label>
                    <div className={styles.radioGroup}>
                        <label>
                            <input
                                type="radio"
                                name="showPosts"
                                value="true"
                                checked={formData.showPosts === true}
                                onChange={() => setFormData(prev => ({ ...prev, showPosts: true }))}
                            />
                            Да
                        </label>
                        <label style={{ marginLeft: '20px' }}>
                            <input
                                type="radio"
                                name="showPosts"
                                value="false"
                                checked={formData.showPosts === false}
                                onChange={() => setFormData(prev => ({ ...prev, showPosts: false }))}
                            />
                            Нет
                        </label>
                    </div>
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" disabled={submitting}>
                    {submitting ? 'Сохранение...' : (isEditing ? 'Сохранить' : 'Добавить')}
                </button>
            </form>
        </div>
    );
}

export default ConfidentialForm;