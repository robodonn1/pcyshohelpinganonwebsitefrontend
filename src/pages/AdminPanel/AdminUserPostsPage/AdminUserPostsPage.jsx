import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './AdminUserPostsPage.module.css';
import usePostActions from '../../../utils/PostUtil';
import PostElement from '../../PostsFeed/Components/PostsBlock/PostElement/PostElement';

function AdminUserPostsPage() {
    const { userId } = useParams();
    const navigate = useNavigate();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [user, setUser] = useState({});
    const { handleLike, handleFavorite, handleDelete } = usePostActions({ setPosts });

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/users/${userId}/posts`, {
                    withCredentials: true
                });
                const resu = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/users/profile/${userId}`);
                if (res.data.success) {
                    setPosts(res.data.posts);
                } else {
                    setError(res.data.error || 'Ошибка загрузки');
                }

                if (resu.data.success) {
                    setUser(resu.data.posts);
                } else {
                    setError(resu.data.error || 'Ошибка загрузки');
                }
            } catch (err) {
                setError(err.response?.data?.error || err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, [userId]);

    const handlePostClick = (postId) => {
        navigate(`/post/${postId}`);
    };

    if (loading) return <p>Загрузка...</p>;
    if (error) return <div className={styles.error}>{error}</div>;

    return (
        <div className={styles.container}>
            <h1>Посты пользователя</h1>
            <div className={styles.postsGrid}>
                {posts.map(post => (
                    <div key={post.id} onClick={() => handlePostClick(post.id)}>
                        <PostElement
                            postData={post}
                            user={user}
                            onLike={handleLike}
                            onFavorite={handleFavorite}
                            onDelete={handleDelete}
                        />
                    </div>
                ))}
            </div>
            {posts.length === 0 && <p>У пользователя нет постов</p>}
        </div>
    );
}

export default AdminUserPostsPage;