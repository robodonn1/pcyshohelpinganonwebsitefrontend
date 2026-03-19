import { useNavigate, useOutletContext, useParams } from 'react-router-dom';
import PostElement from './Components/PostsBlock/PostElement/PostElement';
import styles from './PostPage.module.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import usePostActions from '../../utils/PostUtil';
import usePostTime from '../../utils/PostTimeUtil';

function PostPage() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { id } = useParams();
    const [posts, setPosts] = useState([]);

    const { user } = useOutletContext();
    const { handleLike, handleFavorite, handleDelete } = usePostActions({ setPosts });
    const [commentText, setCommentText] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('user');
    const { formatDate } = usePostTime();

    const getPost = async () => {
        try {
            setLoading(true);

            const res = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/${id}`, { withCredentials: true });

            if (res.data.success)
                setPosts([res.data.post]);
            else
                setError(res.data.error);
        } catch (e) {
            setError(e.response.data.error ?? "Ошибка сервера");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getPost();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (user?.isGuest)
            navigate('/login');

        try {
            setLoading(true);

            const res = await axios.post(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/${id}/comments/create`,
                {
                    text: commentText,
                    commentType: selectedCategory
                }, { withCredentials: true }
            );

            if (res.data.success)
                getPost();
            else
                setError(res.data.error);
        } catch (e) {
            setError(e.response.data.error ?? e.message ?? "Ошибка сервера");
        } finally {
            setLoading(false);
        }
    }

    if (loading) return (<>Загрузка...</>);
    else if (error) return (<>{error}</>);
    else return (
        <>
            <div className={styles.postPage}>
                <PostElement
                    postData={posts[0]}
                    user={user}
                    onLike={handleLike}
                    onFavorite={handleFavorite}
                    onDelete={handleDelete}
                />
                <div className={styles.commentSection}>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="text">Написать комментарий</label>
                        <textarea name="text" id="" style={{ resize: 'none' }} value={commentText} onInput={(e) => setCommentText(e.target.value)} maxLength={1000} />
                        <button type="submit" disabled={!user.isGuest && selectedCategory == 'doctor' && !(user.isDoctor || user.isAdmin)} style={!user.isGuest && selectedCategory == 'doctor' && !(user.isDoctor || user.isAdmin) ? { filter: 'brightness(0.8)' } : { filter: 'brightness(1)' }}>Отправить</button>
                    </form>
                    <div className={styles.commentTypes}>
                        <h1 className={selectedCategory == 'user' ? styles.selected : ''} onClick={() => setSelectedCategory('user')}>Общее</h1>
                        <h1 className={selectedCategory == 'doctor' ? styles.selected : ''} onClick={() => setSelectedCategory('doctor')}>Специалсты</h1>
                    </div>
                    <div className={styles.comments}>
                        {
                            posts[0]?.comments?.map(comment => (
                                (comment?.commentType == selectedCategory) && (
                                    <div className={styles.comment}>
                                        <div className={styles.author}>
                                            <img src={comment.userInfo.avatarUrl.includes('localhost') ? comment.userInfo.avatarUrl : `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${comment.userInfo.avatarUrl}`} alt="Аватар" />
                                            <div className={styles.authorText}>
                                                <h1>{comment.userInfo.nickname}</h1>
                                                <p>{formatDate(comment.createdAt)}</p>
                                            </div>
                                        </div>
                                        <h1>{comment.text}</h1>
                                    </div>
                                )
                            ))
                        }
                    </div>
                </div>
            </div>
        </>
    );
}

export default PostPage;