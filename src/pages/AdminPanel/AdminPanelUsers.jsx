import { useEffect, useState } from 'react';
import styles from './AdminPanel.module.css';
import axios from 'axios';

function AdminPanel() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        email: '',
        nickname: '',
        role: 'user',
        password: ''
    });

    // Загрузка пользователей
    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/admin/getUsers', {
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
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const openCreateModal = () => {
        setEditingUser(null);
        setFormData({ email: '', nickname: '', role: 'user', password: '' });
        setModalOpen(true);
    };

    const openEditModal = (user) => {
        setEditingUser(user);
        setFormData({
            email: user.email,
            nickname: user.nickname,
            role: user.role,
            password: ''
        });
        setModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (editingUser) {
                // Редактирование
                const payload = {
                    id: editingUser.id,
                    email: formData.email,
                    nickname: formData.nickname,
                    role: formData.role
                };
                if (formData.password) payload.password = formData.password;

                const res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/admin/editUser', payload, {
                    withCredentials: true
                });
                if (res.data.success) {
                    fetchUsers();
                    setModalOpen(false);
                } else {
                    setError(res.data.error || 'Ошибка редактирования');
                }
            } else {
                // Создание
                const res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/admin/createUser', {
                    email: formData.email,
                    nickname: formData.nickname,
                    role: formData.role,
                    password: formData.password
                }, { withCredentials: true });
                if (res.data.success) {
                    fetchUsers();
                    setModalOpen(false);
                } else {
                    setError(res.data.error || 'Ошибка создания');
                }
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleDelete = async (userId) => {
        if (!window.confirm('Вы уверены, что хотите удалить этого пользователя?')) return;
        try {
            // Предположим, что есть эндпоинт DELETE /users/admin/delete/:id (добавим позже)
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/admin/delete/${userId}`, {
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

    return (
        <div className={styles.container}>
            <h1>Админ-панель</h1>
            <div className={styles.tabs}>
                <button className={styles.activeTab}>Пользователи</button>
                <button>Посты</button>
                <button>Категории</button>
                <button>Теги</button>
                <button>Issuers</button>
            </div>

            <div className={styles.content}>
                <button className={styles.createBtn} onClick={openCreateModal}>+ Создать пользователя</button>
                {loading && <p>Загрузка...</p>}
                {error && <p className={styles.error}>{error}</p>}
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Email</th>
                            <th>Никнейм</th>
                            <th>Роль</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.email}</td>
                                <td>{user.nickname}</td>
                                <td>{user.role}</td>
                                <td>
                                    <button onClick={() => openEditModal(user)}>✏️</button>
                                    <button onClick={() => handleDelete(user.id)}>🗑️</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {modalOpen && (
                <div className={styles.modal} onClick={() => setModalOpen(false)}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>{editingUser ? 'Редактировать' : 'Создать'} пользователя</h2>
                        <form onSubmit={handleSubmit}>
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
                                <label>Пароль {editingUser && '(оставьте пустым, если не меняете)'}</label>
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

export default AdminPanel;