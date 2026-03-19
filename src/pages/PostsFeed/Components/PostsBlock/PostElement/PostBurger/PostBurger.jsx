import styles from './PostBurger.module.css';

function PostBurger({ isAuthor, showBurger, isLoading, error, navigate, onLikeClick, onFavoriteClick, onDeleteClick, postId }) {
    return (
        <div className={styles.postburger} style={showBurger ? { padding: '15px' } : { padding: '0px' }}>
            <button onClick={onLikeClick} disabled={isLoading}>
                Поставить лайк
            </button>
            <button onClick={onFavoriteClick} disabled={isLoading}>
                Добавить в избранное
            </button>
            {isAuthor && (
                <button onClick={() => navigate(`/post/${postId}/edit`)} disabled={isLoading}>
                    Редактировать пост
                </button>
            )}
            {isAuthor && (
                <button onClick={onDeleteClick} disabled={isLoading}>
                    Удалить пост
                </button>
            )}
            {error && <p>{error}</p>}
        </div>
    );
}

export default PostBurger;