import { useState } from 'react';
import styles from './PostElement.module.css';
import PostBurger from './PostBurger/PostBurger';
import { useNavigate } from 'react-router-dom';
import ImageModal from './ImageModal/ImageModal';
import usePostTime from '../../../../../utils/PostTimeUtil';


function PostElement({ postData, user, onLike, onFavorite, onDelete }) {
    const [showBurger, setShowBurger] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);
    const navigate = useNavigate();
    const { formatDate } = usePostTime();

    const isLiked = postData.isLikedByMe || false;
    const isFavorited = postData.isFavoritedByMe || false;

    const likeCount = postData.likeCount || 0;
    const favoriteCount = postData.favoriteCount || 0;

    const images = postData.images || [];
    const count = images.length;
    const gridClass =
        count === 1 ? styles.oneImage :
            count === 2 ? styles.twoImages :
                count === 3 ? styles.threeImages :
                    count === 4 ? styles.fourImages :
                        count >= 5 ? styles.manyImages : '';

    const handleLikeClick = async (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (user.isGuest) {
            navigate('/login');
            return;
        }
        setIsLoading(true);
        try {
            await onLike(postData.id);
        } catch (err) {
            // ошибка уже обработана в onLike, но можно показать уведомление
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFavoriteClick = async (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (user?.isGuest) {
            navigate('/login');
            return;
        }
        setIsLoading(true);
        try {
            await onFavorite(postData.id);
        } catch (e) {
            setError(e.response?.data?.error || 'Ошибка удаления');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeletePost = async (e) => {
        e.preventDefault();
        if (user?.isGuest && !user?.isAdmin) {
            navigate('/login');
            return;
        }
        setIsLoading(true);
        try {
            await onDelete(postData.id, navigate, setIsLoading, setError);
        } catch (e) {
            setError(e.response?.data?.error || 'Ошибка удаления');
        } finally {
            setIsLoading(false);
        }
    };

    const handleImageClick = (e, imageUrl) => {
        e.stopPropagation();
        setSelectedImage(imageUrl.includes('localhost') ? imageUrl : `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${imageUrl}`)
    }

    return (
        <div className={styles.post} onClick={() => navigate(`/post/${postData.id}`)}>
            <div className={styles.postTop}>
                <div className={styles.postTopTop}>
                    <div className={styles.postAuthor}>
                        <img
                            src={!postData.authorUser
                                ? (
                                    `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/serverFiles/users/guest/ava.png`
                                ) : (
                                    postData.authorUser?.avatarUrl?.includes('localhost')
                                        ? postData.authorUser.avatarUrl
                                        : `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${postData.authorUser?.avatarUrl}`
                                )
                            }
                            alt="Аватар"
                        />
                        <div className={styles.postAuthorData}>
                            <h1>{!postData.authorUser ? ('Гость ') : (postData.authorUser.nickname)}</h1>
                            <span>•</span>
                            <p>{formatDate(postData.createdAt)}</p>
                        </div>
                    </div>
                    <div onClick={(e) => e.stopPropagation()}>
                        <h1 onClick={() => setShowBurger(!showBurger)}>•••</h1>
                        {showBurger && (
                            <PostBurger
                                postId={postData.id}
                                isAuthor={postData.isAuthor}
                                showBurger={showBurger}
                                isLoading={isLoading}
                                error={error}
                                navigate={navigate}
                                onLikeClick={handleLikeClick}
                                onFavoriteClick={handleFavoriteClick}
                                onDeleteClick={handleDeletePost}
                            />
                        )}
                    </div>
                </div>
                <div className={styles.postCategory}>
                    <h1>{postData.category.name}</h1>
                </div>
            </div>
            <div className={styles.postData}>
                <div className={styles.postDataText}>
                    <h1>{postData.title}</h1>
                    <p>{postData.text}</p>
                </div>
                <div className={count === 0 ? (styles.noImage) : (styles.postDataImages)}>
                    {images.length > 0 && (
                        <div className={`${styles.postDataImages} ${gridClass}`}>
                            {images.map((image, index) => (
                                <div key={index} className={styles.imageWrapper}>
                                    <img
                                        src={image.url.includes('localhost') ? image.url : `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${image.url}`}
                                        alt={`post-image-${index}`}
                                        onClick={(e) => handleImageClick(e, image.url)}
                                        loading="lazy"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {selectedImage && (
                    <ImageModal
                        src={selectedImage}
                        alt="Увеличенное изображение"
                        onClose={() => setSelectedImage(null)}
                    />
                )}
                <div className={styles.likeandfavorite}>
                    <form onSubmit={handleLikeClick} onClick={(e) => e.stopPropagation()}>
                        <button type="submit" disabled={isLoading}>
                            <img
                                src={isLiked ? `/images/like.svg` : `/images/unlike.svg`}
                                alt="Лайк"
                            />
                            <p>{likeCount}</p>
                        </button>
                    </form>
                    <form onSubmit={handleFavoriteClick} onClick={(e) => e.stopPropagation()}>
                        <button type="submit" disabled={isLoading}>
                            <img
                                src={isFavorited ? `/images/favorite.svg` : `/images/unfavorite.svg`}
                                alt="Любимое"
                            />
                            <p>{favoriteCount}</p>
                        </button>
                    </form>
                </div>
                <div className={styles.postDataTags}>
                    {postData.tags.map((tag, index) => (
                        <p key={index}>
                            #{tag.name.trim().split(/\s+/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('')}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PostElement;