// AdminReactionsPage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './AdminReactionsPage.module.css';

function AdminReactionsPage() {
    const [reactions, setReactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modal, setModal] = useState({ open: false, type: '', data: null });
    const [formData, setFormData] = useState({ name: '', slug: '' });

    const fetchReactions = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/reactions', { withCredentials: true });
            if (res.data.success) setReactions(res.data.reactions);
            else setError(res.data.error || 'Ошибка загрузки');
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchReactions(); }, []);

    const openCreateModal = () => {
        setModal({ open: true, type: 'create', data: null });
        setFormData({ name: '', slug: '' });
    };

    const openEditModal = (reaction) => {
        setModal({ open: true, type: 'edit', data: reaction });
        setFormData({ name: reaction.name, slug: reaction.slug });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let res;
            if (modal.type === 'create') {
                res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/reactions', formData, { withCredentials: true });
            } else {
                res = await axios.put(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/reactions/${modal.data.id}`, formData, { withCredentials: true });
            }
            if (res.data.success) {
                fetchReactions();
                setModal({ open: false, type: '' });
            } else {
                setError(res.data.error || 'Ошибка сохранения');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleDelete = async (reactionId) => {
        if (!window.confirm('Удалить реакцию?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/reactions/${reactionId}`, { withCredentials: true });
            if (res.data.success) fetchReactions();
            else setError(res.data.error || 'Ошибка удаления');
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className={styles.container}>
            <h1>Управление реакциями</h1>
            <button className={styles.addButton} onClick={openCreateModal}>+ Добавить реакцию</button>
            {loading && <p>Загрузка...</p>}
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.cardsGrid}>
                {reactions.map(reaction => (
                    <div key={reaction.id} className={styles.card}>
                        <div><strong>ID:</strong> {reaction.id}</div>
                        <div><strong>Название:</strong> {reaction.name}</div>
                        <div><strong>Slug:</strong> {reaction.slug}</div>
                        <div className={styles.actions}>
                            <button onClick={() => openEditModal(reaction)}>✏️</button>
                            <button onClick={() => handleDelete(reaction.id)}>🗑️</button>
                        </div>
                    </div>
                ))}
            </div>
            {modal.open && (
                <div className={styles.modal} onClick={() => setModal({ open: false, type: '' })}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>{modal.type === 'create' ? 'Создать реакцию' : 'Редактировать реакцию'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className={styles.field}>
                                <label>Название</label>
                                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                            </div>
                            <div className={styles.field}>
                                <label>Slug</label>
                                <input type="text" name="slug" value={formData.slug} onChange={handleInputChange} required />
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

export default AdminReactionsPage;