// AdminTagsPage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './AdminTagsPage.module.css';

function AdminTagsPage() {
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modal, setModal] = useState({ open: false, type: '', data: null });
    const [formData, setFormData] = useState({ name: '', slug: '' });

    const fetchTags = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/tags', { withCredentials: true });
            if (res.data.success) setTags(res.data.tags);
            else setError(res.data.error || 'Ошибка загрузки');
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchTags(); }, []);

    const openCreateModal = () => {
        setModal({ open: true, type: 'create', data: null });
        setFormData({ name: '', slug: '' });
    };

    const openEditModal = (tag) => {
        setModal({ open: true, type: 'edit', data: tag });
        setFormData({ name: tag.name, slug: tag.slug });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let res;
            if (modal.type === 'create') {
                res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/tags', formData, { withCredentials: true });
            } else {
                res = await axios.put(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/tags/${modal.data.id}`, formData, { withCredentials: true });
            }
            if (res.data.success) {
                fetchTags();
                setModal({ open: false, type: '' });
            } else {
                setError(res.data.error || 'Ошибка сохранения');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleDelete = async (tagId) => {
        if (!window.confirm('Удалить тег?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/tags/${tagId}`, { withCredentials: true });
            if (res.data.success) fetchTags();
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
            <h1>Управление тегами</h1>
            <button className={styles.addButton} onClick={openCreateModal}>+ Добавить тег</button>
            {loading && <p>Загрузка...</p>}
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.cardsGrid}>
                {tags.map(tag => (
                    <div key={tag.id} className={styles.card}>
                        <div><strong>ID:</strong> {tag.id}</div>
                        <div><strong>Название:</strong> {tag.name}</div>
                        <div><strong>Slug:</strong> {tag.slug}</div>
                        <div className={styles.actions}>
                            <button onClick={() => openEditModal(tag)}>✏️</button>
                            <button onClick={() => handleDelete(tag.id)}>🗑️</button>
                        </div>
                    </div>
                ))}
            </div>
            {modal.open && (
                <div className={styles.modal} onClick={() => setModal({ open: false, type: '' })}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>{modal.type === 'create' ? 'Создать тег' : 'Редактировать тег'}</h2>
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

export default AdminTagsPage;