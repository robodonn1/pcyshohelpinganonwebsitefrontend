import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './AdminUsersPage.module.css';

function AdminUsersPage() {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        email: '',
        nickname: '',
        role: 'user',
        password: '',
        showConfidential: false,
        showPosts: false
    });

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users', {
                withCredentials: true
            });
            if (res.data.success) {
                setUsers(res.data.users);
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
        fetchUsers();
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const openEditModal = (user) => {
        setEditingUser(user);
        setFormData({
            email: user.email,
            nickname: user.nickname,
            role: user.role,
            password: '',
            showConfidential: user.showConfidential,
            showPosts: user.showPosts
        });
        setModalOpen(true);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        if (!editingUser) return;
        try {
            const payload = {
                id: editingUser.id,
                email: formData.email,
                nickname: formData.nickname,
                role: formData.role,
                showConfidential: formData.showConfidential,
                showPosts: formData.showPosts
            };
            if (formData.password) payload.password = formData.password;

            const res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/edit', payload, {
                withCredentials: true
            });
            if (res.data.success) {
                fetchUsers();
                setModalOpen(false);
            } else {
                setError(res.data.error || 'Ошибка редактирования');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleDelete = async (userId) => {
        if (!window.confirm('Вы уверены, что хотите удалить этого пользователя?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}`, {
                withCredentials: true
            });
            if (res.data.success) {
                fetchUsers();
            } else {
                setError(res.data.error || 'Ошибка удаления');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleViewPosts = (userId) => {
        navigate(`/admin/users/${userId}/posts`);
    };

    const handleViewFavorites = (userId) => {
        navigate(`/admin/users/${userId}/favorites`);
    };

    const handleCardClick = (userId) => {
        navigate(`/admin/users/${userId}`);
    };

    return (
        <div className={styles.container}>
            <h1>Управление пользователями</h1>
            {loading && <p className={styles.loading}>Загрузка...</p>}
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.userGrid}>
                {users.map(user => (
                    <div
                        key={user.id}
                        className={styles.userCard}
                        onClick={() => handleCardClick(user.id)}
                    >
                        <div className={styles.cardContent}>
                            <div className={styles.field}>
                                <span className={styles.label}>ID:</span>
                                <span className={styles.value}>{user.id}</span>
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Аватар:</span>
                                <img
                                    src={user.avatarUrl?.includes('localhost') ? user.avatarUrl : `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${user.avatarUrl}`}
                                    alt="avatar"
                                    className={styles.avatar}
                                />
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Никнейм:</span>
                                <span className={styles.value}>{user.nickname}</span>
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Email:</span>
                                <span className={styles.value}>{user.email}</span>
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Роль:</span>
                                <span className={styles.value}>{user.role}</span>
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Показывать confidential:</span>
                                <span className={styles.value}>{user.showConfidential ? 'Да' : 'Нет'}</span>
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Показывать посты:</span>
                                <span className={styles.value}>{user.showPosts ? 'Да' : 'Нет'}</span>
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Дата регистрации:</span>
                                <span className={styles.value}>{new Date(user.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                        <div className={styles.actions} onClick={e => e.stopPropagation()}>
                            <button onClick={() => handleViewPosts(user.id)}>📄 Посты</button>
                            <button onClick={() => handleViewFavorites(user.id)}>⭐ Избранное</button>
                            <button onClick={() => openEditModal(user)}>✏️ Редактировать</button>
                            <button onClick={() => handleDelete(user.id)}>🗑️ Удалить</button>
                        </div>
                    </div>
                ))}
            </div>

            {modalOpen && (
                <div className={styles.modal} onClick={() => setModalOpen(false)}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>Редактировать пользователя</h2>
                        <form onSubmit={handleEditSubmit}>
                            <div className={styles.field}>
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className={styles.field}>
                                <label>Никнейм</label>
                                <input
                                    type="text"
                                    name="nickname"
                                    value={formData.nickname}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className={styles.field}>
                                <label>Роль</label>
                                <select name="role" value={formData.role} onChange={handleInputChange}>
                                    <option value="user">user</option>
                                    <option value="doctor">doctor</option>
                                    <option value="admin">admin</option>
                                </select>
                            </div>
                            <div className={styles.field}>
                                <label>
                                    <input
                                        type="checkbox"
                                        name="showConfidential"
                                        checked={formData.showConfidential}
                                        onChange={handleInputChange}
                                    />
                                    Показывать confidential
                                </label>
                            </div>
                            <div className={styles.field}>
                                <label>
                                    <input
                                        type="checkbox"
                                        name="showPosts"
                                        checked={formData.showPosts}
                                        onChange={handleInputChange}
                                    />
                                    Показывать посты
                                </label>
                            </div>
                            <div className={styles.field}>
                                <label>Новый пароль (оставьте пустым, если не меняете)</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    minLength={8}
                                    maxLength={16}
                                />
                            </div>
                            <div className={styles.actions}>
                                <button type="submit">Сохранить</button>
                                <button type="button" onClick={() => setModalOpen(false)}>Отмена</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminUsersPage;