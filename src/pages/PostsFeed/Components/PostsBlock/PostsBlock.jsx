import PostElement from './PostElement/PostElement';
import styles from './PostsBlock.module.css';

function PostsBlock({ isLoading, error, posts, user, onLike, onFavorite, onDelete }) {
    if (isLoading) return <h1>Загрузка...</h1>;
    if (error) return <h1>{error}</h1>;

    return (
        <div className={styles.posts}>
            {posts.map((post) => (
                <PostElement
                    key={post.id} // лучше использовать уникальный id, а не индекс
                    postData={post}
                    user={user}
                    onLike={onLike}
                    onFavorite={onFavorite}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default PostsBlock;