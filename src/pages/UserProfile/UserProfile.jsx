import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import styles from './UserProfile.module.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import usePostTime from '../../utils/PostTimeUtil';
import PostElement from '../PostsFeed/Components/PostsBlock/PostElement/PostElement';
import usePostActions from '../../utils/PostUtil';

function UserProfile() {
    const { handleUserUpdate, user: currentUser } = useOutletContext(); // текущий пользователь из контекста
    const navigate = useNavigate();

    const { formatRussianDate } = usePostTime();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [userPosts, setUserPosts] = useState([]);
    const [userProfile, setUserProfile] = useState({});

    const { handleLike, handleFavorite, handleDelete } = usePostActions(setUserPosts);

    // Определяем, может ли текущий пользователь редактировать этот профиль
    const canEdit = currentUser?.user?.id === id || currentUser?.isAdmin;

    useEffect(() => {
        handleUserUpdate();

        const fetchUser = async () => {
            setLoading(true);

            try {
                const res = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/profile/${id}`, { withCredentials: true });
                const resPosts = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/profile/${id}/posts`, { withCredentials: true });

                if (res.data.success)
                    setUserProfile(res.data.profile);
                else
                    setError(res.data.error);

                if (resPosts.data.success)
                    setUserPosts(resPosts.data.posts);

            } catch (e) {
                setError(e.response?.data?.error ?? e.message ?? 'Ошибка сервера');
            } finally {
                setLoading(false);
            }
        }
        fetchUser();
    }, [id]);

    if (loading) return (<>Загрузка...</>);
    else if (error) return (<>{error}</>);
    else return (
        <>
            <div className={styles.userProfile}>
                {/* Аватар и основная информация */}
                <div className={styles.userInfo}>
                    <img
                        src={userProfile?.user?.avatarUrl?.includes('localhost') ? userProfile?.user?.avatarUrl : `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${userProfile?.user?.avatarUrl}`}
                        alt="Аватар"
                        className={styles.avatar}
                    />
                    <div className={styles.userInfoText}>
                        <h1>{userProfile?.user?.nickname}</h1>
                        <p>{
                            userProfile?.user?.role == 'user'
                                ? 'Пользователь'
                                : userProfile?.user?.role == 'doctor'
                                    ? 'Доктор'
                                    : userProfile?.user?.role == 'admin'
                                        ? 'Админ'
                                        : 'Неизвестно'
                        }</p>
                        {/* Кнопка админ-панели */}
                        {currentUser?.isAdmin && (
                            <button onClick={() => navigate('/admin')} className={styles.adminButton}>
                                Админ-панель
                            </button>
                        )}
                    </div>
                </div>

                {/* Конфиденциальные данные */}
                {
                    (canEdit || userProfile?.user?.showConfidential) ? (
                        <div className={styles.userConfidential}>
                            <div className={styles.blockHeader}>
                                <h1 className={styles.blockTitle}>Информация о пользователе</h1>
                                {canEdit && (
                                    userProfile?.confidential ? (
                                        <Link to={`/user/${userProfile?.user?.id}/addConfidential`}>Изменить профиль</Link>
                                    ) : (
                                        <Link to={`/user/${userProfile?.user?.id}/addConfidential`}>Добавить информацию о себе</Link>
                                    )
                                )}
                            </div>
                            {userProfile?.confidential ? (
                                <table className={styles.infoTable}>
                                    <tbody>
                                        <tr className={styles.infoRow}>
                                            <th className={styles.infoLabel}>Полное имя</th>
                                            <th className={styles.infoValue}>{userProfile.confidential.fullName}</th>
                                        </tr>
                                        <tr className={styles.infoRow}>
                                            <th className={styles.infoLabel}>День рождения</th>
                                            <th className={styles.infoValue}>{userProfile.confidential.birthdate ? formatRussianDate(new Date(userProfile.confidential.birthdate)) : '—'}</th>
                                        </tr>
                                        <tr className={styles.infoRow}>
                                            <th className={styles.infoLabel}>Описание профиля</th>
                                            <th className={styles.infoValue}>{userProfile.confidential.profileDescription || '—'}</th>
                                        </tr>
                                    </tbody>
                                </table>
                            ) : (
                                <p className={styles.noData}>Нет данных для отображения</p>
                            )}
                        </div>
                    ) : (
                        <p>Скрыто</p>
                    )
                }

                {/* Докторская информация */}
                {
                    (userProfile?.doctor) ? (
                        <div className={styles.doctorConfidential}>
                            <div className={styles.blockHeader}>
                                <h1 className={styles.blockTitle}>Информация о специалисте</h1>
                                {canEdit && (
                                    <Link to={`/user/${userProfile.user.id}/addDoctor`}>Изменить данные о специалисте</Link>
                                )}
                            </div>
                            <table className={styles.infoTable}>
                                <tbody>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Специальность</th>
                                        <th className={styles.infoValue}>{userProfile?.specialization?.name || '—'}</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Опыт работы</th>
                                        <th className={styles.infoValue}>{userProfile?.doctor?.experience} {
                                            userProfile?.doctor?.experience ? (
                                                String(userProfile.doctor.experience).slice(-1) == '1' ? 'год' :
                                                    String(userProfile.doctor.experience).slice(-1) > '4' ? 'лет' : 'года'
                                            ) : '—'
                                        }</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Рабочая почта</th>
                                        <th className={styles.infoValue}>{userProfile?.doctor?.workEmail || '—'}</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Рабочий телефон</th>
                                        <th className={styles.infoValue}>{userProfile?.doctor?.workPhone || '—'}</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Адрес офиса</th>
                                        <th className={styles.infoValue}>{userProfile?.doctor?.officeAddress || '—'}</th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        canEdit && (
                            <div className={styles.beaDcotro}>
                                <button onClick={() => navigate(`/user/${userProfile?.user?.id}/addDoctor`)}>Стать доктором</button>
                            </div>
                        )
                    )
                }

                {/* Лицензия */}
                {
                    userProfile?.license && (
                        <div className={styles.usersLicense}>
                            <h1 className={styles.blockTitle}>Информация о лицензии специалиста</h1>
                            <table className={styles.infoTable}>
                                <tbody>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Выдал документ</th>
                                        <th className={styles.infoValue}>{userProfile.license.issuer?.name || '—'}</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>ОГРН</th>
                                        <th className={styles.infoValue}>{userProfile.license.issuer?.ogrn || '—'}</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>ИНН</th>
                                        <th className={styles.infoValue}>{userProfile.license.issuer?.inn || '—'}</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Регистрационный номер</th>
                                        <th className={styles.infoValue}>{userProfile.license.registerNumber}</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Дата регистрации</th>
                                        <th className={styles.infoValue}>{userProfile.license.registerDate ? formatRussianDate(new Date(userProfile.license.registerDate)) : '—'}</th>
                                    </tr>
                                    <tr className={styles.infoRow}>
                                        <th className={styles.infoLabel}>Статус подтверждения на сайте</th>
                                        <th className={styles.infoValue}>
                                            {userProfile.license.verificationStatus == 'verified'
                                                ? 'Верифицирована'
                                                : userProfile.license.verificationStatus == 'pending'
                                                    ? 'Отправлена на проверку'
                                                    : userProfile.license.verificationStatus == 'rejected'
                                                        ? 'Отклонена'
                                                        : '—'
                                            }
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )
                }

                {/* Посты пользователя */}
                {
                    userProfile?.user?.showPosts && (
                        <div className={styles.usersPosts}>
                            <h1 className={styles.blockTitle}>Посты пользователя</h1>
                            {userPosts.map(post => (
                                <PostElement
                                    key={post.id}
                                    postData={post}
                                    user={currentUser}
                                    onLike={handleLike}
                                    onFavorite={handleFavorite}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    )
                }
            </div>
        </>
    );
}

export default UserProfile;