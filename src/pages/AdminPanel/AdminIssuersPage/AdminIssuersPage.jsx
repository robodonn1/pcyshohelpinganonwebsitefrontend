// AdminIssuersPage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './AdminIssuersPage.module.css';

function AdminIssuersPage() {
    const [issuers, setIssuers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modal, setModal] = useState({ open: false, type: '', data: null });
    const [formData, setFormData] = useState({ name: '', ogrn: '', inn: '' });

    const fetchIssuers = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/issuers', { withCredentials: true });
            if (res.data.success) setIssuers(res.data.issuers);
            else setError(res.data.error || 'Ошибка загрузки');
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchIssuers(); }, []);

    const openCreateModal = () => {
        setModal({ open: true, type: 'create', data: null });
        setFormData({ name: '', ogrn: '', inn: '' });
    };

    const openEditModal = (issuer) => {
        setModal({ open: true, type: 'edit', data: issuer });
        setFormData({ name: issuer.name, ogrn: issuer.ogrn, inn: issuer.inn });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let res;
            if (modal.type === 'create') {
                res = await axios.post('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/issuers', formData, { withCredentials: true });
            } else {
                res = await axios.put(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/issuers/${modal.data.id}`, formData, { withCredentials: true });
            }
            if (res.data.success) {
                fetchIssuers();
                setModal({ open: false, type: '' });
            } else {
                setError(res.data.error || 'Ошибка сохранения');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleDelete = async (issuerId) => {
        if (!window.confirm('Удалить издателя?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/issuers/${issuerId}`, { withCredentials: true });
            if (res.data.success) fetchIssuers();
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
            <h1>Управление издателями</h1>
            <button className={styles.addButton} onClick={openCreateModal}>+ Добавить издателя</button>
            {loading && <p>Загрузка...</p>}
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.cardsGrid}>
                {issuers.map(issuer => (
                    <div key={issuer.id} className={styles.card}>
                        <div><strong>ID:</strong> {issuer.id}</div>
                        <div><strong>Название:</strong> {issuer.name}</div>
                        <div><strong>ОГРН:</strong> {issuer.ogrn}</div>
                        <div><strong>ИНН:</strong> {issuer.inn}</div>
                        <div className={styles.actions}>
                            <button onClick={() => openEditModal(issuer)}>✏️</button>
                            <button onClick={() => handleDelete(issuer.id)}>🗑️</button>
                        </div>
                    </div>
                ))}
            </div>
            {modal.open && (
                <div className={styles.modal} onClick={() => setModal({ open: false, type: '' })}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>{modal.type === 'create' ? 'Создать издателя' : 'Редактировать издателя'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className={styles.field}>
                                <label>Название</label>
                                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                            </div>
                            <div className={styles.field}>
                                <label>ОГРН</label>
                                <input type="text" name="ogrn" value={formData.ogrn} onChange={handleInputChange} required />
                            </div>
                            <div className={styles.field}>
                                <label>ИНН</label>
                                <input type="text" name="inn" value={formData.inn} onChange={handleInputChange} required />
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

export default AdminIssuersPage;