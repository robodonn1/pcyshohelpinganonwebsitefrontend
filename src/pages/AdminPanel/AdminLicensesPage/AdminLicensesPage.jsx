// AdminLicensesPage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './AdminLicensesPage.module.css';

function AdminLicensesPage() {
    const [licenses, setLicenses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchLicenses = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/licenses', { withCredentials: true });
            if (res.data.success) {
                setLicenses(res.data.licenses);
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
        fetchLicenses();
    }, []);

    const handleStatusChange = async (licenseId, newStatus) => {
        try {
            const res = await axios.patch(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/licenses/${licenseId}`,
                { status: newStatus },
                { withCredentials: true }
            );
            if (res.data.success) {
                fetchLicenses();
            } else {
                setError(res.data.error || 'Ошибка обновления');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const pendingLicenses = licenses.filter(l => l.verificationStatus === 'pending');
    const otherLicenses = licenses.filter(l => l.verificationStatus !== 'pending');

    const renderLicenseCard = (license) => (
        <div key={license.doctorId} className={styles.card}>
            <div><strong>Доктор:</strong> {license.doctorInfo?.userInfo?.nickname || 'Неизвестно'} ({license.doctorInfo?.userInfo?.email})</div>
            <div><strong>Специализация ID:</strong> {license.doctorInfo?.specializationId}</div>
            <div><strong>Издатель:</strong> {license.issuer?.name} (ID: {license.issuedId})</div>
            <div><strong>Серия:</strong> {license.series}</div>
            <div><strong>Номер:</strong> {license.registerNumber}</div>
            <div><strong>Дата регистрации:</strong> {new Date(license.registerDate).toLocaleDateString()}</div>
            <div><strong>Дата окончания:</strong> {new Date(license.expiryDate).toLocaleDateString()}</div>
            <div><strong>Статус:</strong> {license.verificationStatus}</div>
            {license.verifiedAt && <div><strong>Дата верификации:</strong> {new Date(license.verifiedAt).toLocaleDateString()}</div>}
            <div className={styles.actions}>
                {license.verificationStatus === 'pending' && (
                    <>
                        <button onClick={() => handleStatusChange(license.doctorId, 'verified')} className={styles.approve}>✓ Принять</button>
                        <button onClick={() => handleStatusChange(license.doctorId, 'rejected')} className={styles.reject}>✗ Отклонить</button>
                    </>
                )}
            </div>
        </div>
    );

    if (loading && licenses.length === 0) return <div className={styles.loading}>Загрузка...</div>;
    if (error) return <div className={styles.error}>{error}</div>;

    return (
        <div className={styles.container}>
            <h1>Управление лицензиями</h1>

            {pendingLicenses.length > 0 && (
                <section className={styles.section}>
                    <h2>Ожидающие проверки ({pendingLicenses.length})</h2>
                    <div className={styles.cardsGrid}>
                        {pendingLicenses.map(renderLicenseCard)}
                    </div>
                </section>
            )}

            {otherLicenses.length > 0 && (
                <section className={styles.section}>
                    <h2>Все лицензии</h2>
                    <div className={styles.cardsGrid}>
                        {otherLicenses.map(renderLicenseCard)}
                    </div>
                </section>
            )}

            {licenses.length === 0 && <p>Нет лицензий для отображения</p>}
        </div>
    );
}

export default AdminLicensesPage;