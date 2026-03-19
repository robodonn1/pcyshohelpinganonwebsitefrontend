import axios from "axios";
import { useOutletContext } from "react-router-dom";

function usePostActions({ setPosts }) {
    const { user } = useOutletContext();

    const handleLike = async (postId) => {
        if (user?.isGuest) {
            return;
        }

        try {
            const res = await axios.post(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/${postId}/like`, {}, { withCredentials: true });
            if (res.data.success) {
                setPosts(prevPosts =>
                    prevPosts.map(post => {
                        if (post.id !== postId) return post;
                        // Переключаем флаг и корректируем счётчик
                        const wasLiked = post.isLikedByMe;
                        return {
                            ...post,
                            isLikedByMe: !wasLiked,
                            likeCount: wasLiked ? post.likeCount - 1 : post.likeCount + 1
                        };
                    })
                );
            } else {
                console.error(res.data.error);
            }
        } catch (e) {
            console.error('Ошибка лайка', e);
        }
    };

    const handleFavorite = async (postId) => {
        if (user?.isGuest) return;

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
            } else {
                console.error(res.data.error);
            }
        } catch (e) {
            console.error('Ошибка избранного', e);
        }
    };

    const handleDelete = async (postId, navigate, setIsLoading, setError) => {
        if (user.isGuest && !user.isAdmin) {
            navigate('/login');
            return;
        }
        setIsLoading(true);
        try {
            const res = await axios.post(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/${postId}/delete`, {}, { withCredentials: true });
            if (res.data.success) {
                navigate('/feed');
            } else {
                setError(res.data.error);
            }
        } catch (e) {
            console.error(e);
        } 
    };

    return { handleLike, handleFavorite, handleDelete };
}

export default usePostActions;