import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './AdminUserDetailPage.module.css';

function AdminUserDetailPage() {
    const { userId } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modal, setModal] = useState({ open: false, type: '', data: null });

    // Загрузка полных данных пользователя
    const fetchUser = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}/profile`, {
                withCredentials: true
            });
            if (res.data.success) {
                setUser(res.data.user);
            } else {
                setError(res.data.error || 'Ошибка загрузки');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, [userId]);

    // Удаление пользователя
    const handleDeleteUser = async () => {
        if (!window.confirm('Вы уверены, что хотите полностью удалить пользователя?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}`, {
                withCredentials: true
            });
            if (res.data.success) {
                navigate('/admin/users');
            } else {
                setError(res.data.error || 'Ошибка удаления');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    // Удаление конфиденциальной информации
    const handleDeleteConfidential = async () => {
        if (!window.confirm('Удалить конфиденциальные данные?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}/confidential`, {
                withCredentials: true
            });
            if (res.data.success) {
                fetchUser(); // обновляем данные
            } else {
                setError(res.data.error || 'Ошибка удаления');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    // Удаление докторской информации (вместе с лицензией)
    const handleDeleteDoctor = async () => {
        if (!window.confirm('Удалить докторскую информацию и лицензию?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}/doctor`, {
                withCredentials: true
            });
            if (res.data.success) {
                fetchUser();
            } else {
                setError(res.data.error || 'Ошибка удаления');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    // Удаление только лицензии
    const handleDeleteLicense = async () => {
        if (!window.confirm('Удалить лицензию?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}/license`, {
                withCredentials: true
            });
            if (res.data.success) {
                fetchUser();
            } else {
                setError(res.data.error || 'Ошибка удаления');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    // Сохранение основной информации (через модалку)
    const handleEditUserSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const payload = {
            id: userId,
            email: formData.get('email'),
            nickname: formData.get('nickname'),
            role: formData.get('role'),
            showConfidential: formData.get('showConfidential') === 'on',
            showPosts: formData.get('showPosts') === 'on'
        };
        const password = formData.get('password');
        if (password) payload.password = password;

        try {
            const res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/edit', payload, {
                withCredentials: true
            });
            if (res.data.success) {
                fetchUser();
                setModal({ open: false, type: '' });
            } else {
                setError(res.data.error || 'Ошибка редактирования');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    // Сохранение конфиденциальных данных (через модалку)
    const handleEditConfidentialSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const payload = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            hasMiddleName: formData.get('hasMiddleName') === 'on',
            middleName: formData.get('middleName'),
            birthdate: formData.get('birthdate'),
            profileDescription: formData.get('profileDescription')
        };

        try {
            const res = await axios.post(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}/confidential`, payload, {
                withCredentials: true
            });
            if (res.data.success) {
                fetchUser();
                setModal({ open: false, type: '' });
            } else {
                setError(res.data.error || 'Ошибка сохранения');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    // Сохранение докторских данных (через модалку)
    const handleEditDoctorSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const payload = {
            specializationId: formData.get('specializationId'),
            workEmail: formData.get('workEmail'),
            experience: formData.get('experience'),
            workPhone: formData.get('workPhone'),
            officeAddress: formData.get('officeAddress'),
            issuedId: formData.get('issuedId'),
            series: formData.get('series'),
            registerNumber: formData.get('registerNumber'),
            registerDate: formData.get('registerDate'),
            expiryDate: formData.get('expiryDate')
        };

        try {
            const res = await axios.post(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}/doctor`, payload, {
                withCredentials: true
            });
            if (res.data.success) {
                fetchUser();
                setModal({ open: false, type: '' });
            } else {
                setError(res.data.error || 'Ошибка сохранения');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    if (loading) return <div className={styles.loading}>Загрузка...</div>;
    if (error) return <div className={styles.error}>{error}</div>;
    if (!user) return <div className={styles.error}>Пользователь не найден</div>;

    return (
        <div className={styles.container}>
            <h1>Профиль пользователя {user.nickname}</h1>
            <div className={styles.sections}>
                {/* Основная информация */}
                <section className={styles.section}>
                    <h2>Основная информация</h2>
                    <div className={styles.info}>
                        <p><strong>ID:</strong> {user.id}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Никнейм:</strong> {user.nickname}</p>
                        <p><strong>Роль:</strong> {user.role}</p>
                        <p><strong>Показывать конфиденциальные данные:</strong> {user.showConfidential ? 'Да' : 'Нет'}</p>
                        <p><strong>Показывать посты:</strong> {user.showPosts ? 'Да' : 'Нет'}</p>
                        <p><strong>Дата регистрации:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                    </div>
                    <button onClick={() => setModal({ open: true, type: 'user', data: user })}>
                        Редактировать
                    </button>
                </section>

                {/* Конфиденциальная информация */}
                <section className={styles.section}>
                    <h2>Конфиденциальные данные</h2>
                    {user.confidential ? (
                        <div className={styles.info}>
                            <p><strong>Полное имя:</strong> {user.confidential.fullName || '—'}</p>
                            <p><strong>Дата рождения:</strong> {user.confidential.birthdate || '—'}</p>
                            <p><strong>Описание:</strong> {user.confidential.profileDescription || '—'}</p>
                        </div>
                    ) : (
                        <p>Нет конфиденциальных данных</p>
                    )}
                    {user.confidential ? (
                        <>
                            <button onClick={() => setModal({ open: true, type: 'confidential', data: user.confidential })}>
                                Редактировать
                            </button>
                            <button onClick={handleDeleteConfidential}>Удалить</button>
                        </>
                    ) : (
                        <button onClick={() => navigate(`/admin/users/${userId}/add-confidential`)}>
                            Добавить
                        </button>
                    )}
                </section>

                {/* Докторская информация */}
                <section className={styles.section}>
                    <h2>Докторская информация</h2>
                    {user.doctorInfo ? (
                        <div className={styles.info}>
                            <p><strong>Специализация ID:</strong> {user.doctorInfo.specializationId}</p>
                            <p><strong>Рабочий email:</strong> {user.doctorInfo.workEmail}</p>
                            <p><strong>Стаж:</strong> {user.doctorInfo.experience || '—'}</p>
                            <p><strong>Телефон:</strong> {user.doctorInfo.workPhone || '—'}</p>
                            <p><strong>Адрес:</strong> {user.doctorInfo.officeAddress || '—'}</p>
                            <h3>Лицензия</h3>
                            {user.doctorInfo.license ? (
                                <div>
                                    <p><strong>Серия:</strong> {user.doctorInfo.license.series}</p>
                                    <p><strong>Номер:</strong> {user.doctorInfo.license.registerNumber}</p>
                                    <p><strong>Дата регистрации:</strong> {user.doctorInfo.license.registerDate}</p>
                                    <p><strong>Дата окончания:</strong> {user.doctorInfo.license.expiryDate}</p>
                                    <p><strong>Статус:</strong> {user.doctorInfo.license.verificationStatus}</p>
                                    <p><strong>Issuer ID:</strong> {user.doctorInfo.license.issuedId}</p>
                                </div>
                            ) : (
                                <p>Нет лицензии</p>
                            )}
                        </div>
                    ) : (
                        <p>Нет докторской информации</p>
                    )}
                    {user.doctorInfo && (
                        <>
                            <button onClick={() => setModal({ open: true, type: 'doctor', data: user.doctorInfo })}>
                                Редактировать доктора
                            </button>
                            <button onClick={handleDeleteDoctor}>Удалить доктора</button>
                            {user.doctorInfo.license && (
                                <button onClick={handleDeleteLicense}>Удалить лицензию</button>
                            )}
                        </>
                    )}
                </section>
            </div>

            {/* Кнопка удаления всего пользователя */}
            <div className={styles.deleteUser}>
                <button onClick={handleDeleteUser} className={styles.danger}>Удалить пользователя</button>
            </div>

            {/* Модалки */}
            {modal.open && modal.type === 'user' && (
                <div className={styles.modal} onClick={() => setModal({ open: false, type: '' })}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>Редактировать пользователя</h2>
                        <form onSubmit={handleEditUserSubmit}>
                            <div className={styles.field}>
                                <label>Email</label>
                                <input type="email" name="email" defaultValue={modal.data.email} required />
                            </div>
                            <div className={styles.field}>
                                <label>Никнейм</label>
                                <input type="text" name="nickname" defaultValue={modal.data.nickname} required />
                            </div>
                            <div className={styles.field}>
                                <label>Роль</label>
                                <select name="role" defaultValue={modal.data.role}>
                                    <option value="user">user</option>
                                    <option value="doctor">doctor</option>
                                    <option value="admin">admin</option>
                                </select>
                            </div>
                            <div className={styles.field}>
                                <label>
                                    <input type="checkbox" name="showConfidential" defaultChecked={modal.data.showConfidential} />
                                    Показывать конфиденциальные данные
                                </label>
                            </div>
                            <div className={styles.field}>
                                <label>
                                    <input type="checkbox" name="showPosts" defaultChecked={modal.data.showPosts} />
                                    Показывать посты
                                </label>
                            </div>
                            <div className={styles.field}>
                                <label>Новый пароль (оставьте пустым, если не меняете)</label>
                                <input type="password" name="password" minLength={8} maxLength={16} />
                            </div>
                            <div className={styles.actions}>
                                <button type="submit">Сохранить</button>
                                <button type="button" onClick={() => setModal({ open: false, type: '' })}>Отмена</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {modal.open && modal.type === 'confidential' && (
                <div className={styles.modal} onClick={() => setModal({ open: false, type: '' })}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>Редактировать конфиденциальные данные</h2>
                        <form onSubmit={handleEditConfidentialSubmit}>
                            <div className={styles.field}>
                                <label>Имя</label>
                                <input type="text" name="firstName" defaultValue={modal.data?.fullName?.split(' ')[1] || ''} />
                            </div>
                            <div className={styles.field}>
                                <label>Фамилия</label>
                                <input type="text" name="lastName" defaultValue={modal.data?.fullName?.split(' ')[0] || ''} />
                            </div>
                            <div className={styles.field}>
                                <label>
                                    <input type="checkbox" name="hasMiddleName" /> Есть отчество
                                </label>
                            </div>
                            <div className={styles.field}>
                                <label>Отчество</label>
                                <input type="text" name="middleName" />
                            </div>
                            <div className={styles.field}>
                                <label>Дата рождения</label>
                                <input type="date" name="birthdate" defaultValue={modal.data?.birthdate || ''} />
                            </div>
                            <div className={styles.field}>
                                <label>Описание профиля</label>
                                <textarea name="profileDescription" defaultValue={modal.data?.profileDescription || ''} />
                            </div>
                            <div className={styles.actions}>
                                <button type="submit">Сохранить</button>
                                <button type="button" onClick={() => setModal({ open: false, type: '' })}>Отмена</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {modal.open && modal.type === 'doctor' && (
                <div className={styles.modal} onClick={() => setModal({ open: false, type: '' })}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>Редактировать докторскую информацию</h2>
                        <form onSubmit={handleEditDoctorSubmit}>
                            <div className={styles.field}>
                                <label>ID специализации</label>
                                <input type="number" name="specializationId" defaultValue={modal.data?.specializationId || ''} required />
                            </div>
                            <div className={styles.field}>
                                <label>Рабочий email</label>
                                <input type="email" name="workEmail" defaultValue={modal.data?.workEmail || ''} required />
                            </div>
                            <div className={styles.field}>
                                <label>Стаж (лет)</label>
                                <input type="number" name="experience" defaultValue={modal.data?.experience || ''} />
                            </div>
                            <div className={styles.field}>
                                <label>Рабочий телефон</label>
                                <input type="tel" name="workPhone" defaultValue={modal.data?.workPhone || ''} />
                            </div>
                            <div className={styles.field}>
                                <label>Адрес приёма</label>
                                <input type="text" name="officeAddress" defaultValue={modal.data?.officeAddress || ''} />
                            </div>
                            <h3>Лицензия</h3>
                            <div className={styles.field}>
                                <label>ID организации (Issuer)</label>
                                <input type="number" name="issuedId" defaultValue={modal.data?.license?.issuedId || ''} required />
                            </div>
                            <div className={styles.field}>
                                <label>Серия</label>
                                <input type="text" name="series" defaultValue={modal.data?.license?.series || ''} required />
                            </div>
                            <div className={styles.field}>
                                <label>Регистрационный номер</label>
                                <input type="text" name="registerNumber" defaultValue={modal.data?.license?.registerNumber || ''} required />
                            </div>
                            <div className={styles.field}>
                                <label>Дата регистрации</label>
                                <input type="date" name="registerDate" defaultValue={modal.data?.license?.registerDate || ''} required />
                            </div>
                            <div className={styles.field}>
                                <label>Дата окончания</label>
                                <input type="date" name="expiryDate" defaultValue={modal.data?.license?.expiryDate || ''} required />
                            </div>
                            <div className={styles.actions}>
                                <button type="submit">Сохранить</button>
                                <button type="button" onClick={() => setModal({ open: false, type: '' })}>Отмена</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminUserDetailPage;