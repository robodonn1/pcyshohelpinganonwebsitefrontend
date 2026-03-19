// AdminCategoriesPage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './AdminCategoriesPage.module.css';

function AdminCategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modal, setModal] = useState({ open: false, type: '', data: null });
    const [formData, setFormData] = useState({ name: '', linkName: '', type: 'advise' });

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/categories', { withCredentials: true });
            if (res.data.success) setCategories(res.data.categories);
            else setError(res.data.error || 'Ошибка загрузки');
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCategories(); }, []);

    const openCreateModal = () => {
        setModal({ open: true, type: 'create', data: null });
        setFormData({ name: '', linkName: '', type: 'advise' });
    };

    const openEditModal = (cat) => {
        setModal({ open: true, type: 'edit', data: cat });
        setFormData({ name: cat.name, linkName: cat.linkName, type: cat.type });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let res;
            if (modal.type === 'create') {
                res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/categories', formData, { withCredentials: true });
            } else {
                res = await axios.put(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/categories/${modal.data.id}`, formData, { withCredentials: true });
            }
            if (res.data.success) {
                fetchCategories();
                setModal({ open: false, type: '' });
            } else {
                setError(res.data.error || 'Ошибка сохранения');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleDelete = async (categoryId) => {
        if (!window.confirm('Удалить категорию?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/categories/${categoryId}`, { withCredentials: true });
            if (res.data.success) fetchCategories();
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
            <h1>Управление категориями</h1>
            <button className={styles.addButton} onClick={openCreateModal}>+ Добавить категорию</button>
            {loading && <p>Загрузка...</p>}
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.cardsGrid}>
                {categories.map(cat => (
                    <div key={cat.id} className={styles.card}>
                        <div><strong>ID:</strong> {cat.id}</div>
                        <div><strong>Название:</strong> {cat.name}</div>
                        <div><strong>LinkName:</strong> {cat.linkName}</div>
                        <div><strong>Тип:</strong> {cat.type}</div>
                        <div className={styles.actions}>
                            <button onClick={() => openEditModal(cat)}>✏️</button>
                            <button onClick={() => handleDelete(cat.id)}>🗑️</button>
                        </div>
                    </div>
                ))}
            </div>
            {modal.open && (
                <div className={styles.modal} onClick={() => setModal({ open: false, type: '' })}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>{modal.type === 'create' ? 'Создать категорию' : 'Редактировать категорию'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className={styles.field}>
                                <label>Название</label>
                                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                            </div>
                            <div className={styles.field}>
                                <label>LinkName</label>
                                <input type="text" name="linkName" value={formData.linkName} onChange={handleInputChange} required />
                            </div>
                            <div className={styles.field}>
                                <label>Тип</label>
                                <select name="type" value={formData.type} onChange={handleInputChange}>
                                    <option value="advise">advise</option>
                                    <option value="help">help</option>
                                </select>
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

export default AdminCategoriesPage;