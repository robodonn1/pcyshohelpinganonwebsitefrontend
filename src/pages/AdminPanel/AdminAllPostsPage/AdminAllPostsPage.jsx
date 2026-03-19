import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './AdminAllPostsPage.module.css';
import PostElement from '../../PostsFeed/Components/PostsBlock/PostElement/PostElement';

function AdminAllPostsPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    const fetchPosts = async (reset = false) => {
        if (loading) return;
        setLoading(true);
        try {
            const newOffset = reset ? 0 : offset;
            const res = await axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/posts', {
                params: { offset: newOffset, limit: 20 },
                withCredentials: true
            });
            if (res.data.success) {
                if (reset) {
                    setPosts(res.data.posts);
                    setOffset(20);
                } else {
                    setPosts(prev => [...prev, ...res.data.posts]);
                    setOffset(prev => prev + 20);
                }
                setHasMore(res.data.posts.length === 20);
                setTotal(res.data.total);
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
        fetchPosts(true);
    }, []);

    const handleDeletePost = async (postId) => {
        if (!window.confirm('Вы уверены, что хотите удалить этот пост?')) return;
        try {
            const res = await axios.delete(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/admin/posts/${postId}`, {
                withCredentials: true
            });
            if (res.data.success) {
                setPosts(prev => prev.filter(p => p.id !== postId));
            } else {
                setError(res.data.error || 'Ошибка удаления');
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        }
    };

    const handleLike = async (postId) => {
        try {
            const res = await axios.post(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/${postId}/like`, {}, { withCredentials: true });
            if (res.data.success) {
                setPosts(prevPosts =>
                    prevPosts.map(post => {
                        if (post.id !== postId) return post;
                        const wasLiked = post.isLikedByMe;
                        return {
                            ...post,
                            isLikedByMe: !wasLiked,
                            likeCount: wasLiked ? post.likeCount - 1 : post.likeCount + 1
                        };
                    })
                );
            }
        } catch (e) {
            console.error('Ошибка лайка', e);
        }
    };

    const handleFavorite = async (postId) => {
        try {
            const res = await axios.post(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/${postId}/favorite`, {}, { withCredentials: true });
            if (res.data.success) {
                setPosts(prevPosts =>
                    prevPosts.map(post => {
                        if (post.id !== postId) return post;
                        const wasFavorited = post.isFavoritedByMe;
                        return {
                            ...post,
                            isFavoritedByMe: !wasFavorited,
                            favoriteCount: wasFavorited ? post.favoriteCount - 1 : post.favoriteCount + 1
                        };
                    })
                );
            }
        } catch (e) {
            console.error('Ошибка избранного', e);
        }
    };

    const handlePostClick = (postId) => {
        navigate(`/post/${postId}`);
    };

    if (loading && posts.length === 0) return <div className={styles.loading}>Загрузка...</div>;
    if (error) return <div className={styles.error}>{error}</div>;

    return (
        <div className={styles.container}>
            <h1>Все посты</h1>
            <p>Всего постов: {total}</p>
            <div className={styles.postsGrid}>
                {posts.map(post => (
                    <div key={post.id} onClick={() => handlePostClick(post.id)}>
                        <PostElement
                            postData={post}
                            user={{ isGuest: false, isAdmin: true }}
                            onLike={handleLike}
                            onFavorite={handleFavorite}
                            onDelete={handleDeletePost}
                        />
                    </div>
                ))}
            </div>
            {loading && <p>Загрузка...</p>}
            {hasMore && !loading && (
                <button onClick={() => fetchPosts()} className={styles.loadMore}>
                    Загрузить ещё
                </button>
            )}
            {posts.length === 0 && <p>Нет постов</p>}
        </div>
    );
}

export default AdminAllPostsPage;