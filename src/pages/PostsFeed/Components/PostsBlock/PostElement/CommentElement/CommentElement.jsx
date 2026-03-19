import { useState } from 'react';
import styles from './CommentElement.module.css';

function CommentElement({ comment, currentUser, onReact, onEdit, onDelete, availableReactions }) {
    const [showReactionPicker, setShowReactionPicker] = useState(false);
    const [showBurger, setShowBurger] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(comment.text);
    const [loading, setLoading] = useState(false);

    const isAuthor = currentUser?.user?.id === comment.userInfo?.id || currentUser?.isAdmin;

    const handleReactionClick = async (reactionId) => {
        setLoading(true);
        try {
            await onReact(comment.id, reactionId);
        } finally {
            setLoading(false);
        }
        setShowReactionPicker(false);
    };

    const handleEdit = async () => {
        if (!isEditing) {
            setIsEditing(true);
            return;
        }
        setLoading(true);
        try {
            await onEdit(comment.id, editText);
            setIsEditing(false);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Удалить комментарий?')) return;
        setLoading(true);
        try {
            await onDelete(comment.id);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.comment}>
            <div className={styles.commentHeader}>
                <div className={styles.author}>
                    <img src={comment.userInfo.avatarUrl?.includes('localhost') ? comment.userInfo.avatarUrl : `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/${comment.userInfo.avatarUrl}`} alt="avatar" />
                    <div className={styles.authorText}>
                        <h4>{comment.userInfo.nickname}</h4>
                        <span>{new Date(comment.createdAt).toLocaleString()}</span>
                    </div>
                </div>
                {isAuthor && (
                    <div className={styles.burger} onClick={() => setShowBurger(!showBurger)}>
                        <span>•••</span>
                        {showBurger && (
                            <div className={styles.burgerMenu}>
                                <button onClick={() => { setIsEditing(true); setShowBurger(false); }}>Редактировать</button>
                                <button onClick={handleDelete}>Удалить</button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {isEditing ? (
                <div className={styles.editArea}>
                    <textarea value={editText} onChange={(e) => setEditText(e.target.value)} />
                    <button onClick={handleEdit} disabled={loading}>Сохранить</button>
                    <button onClick={() => setIsEditing(false)}>Отмена</button>
                </div>
            ) : (
                <p className={styles.text}>{comment.text}</p>
            )}

            <div className={styles.commentFooter}>
                <div className={styles.reactions}>
                    {comment.reactions?.map(reaction => (
                        <button
                            key={reaction.reactionId}
                            className={`${styles.reaction} ${reaction.userReacted ? styles.active : ''}`}
                            onClick={() => handleReactionClick(reaction.reactionId)}
                            disabled={loading}
                        >
                            {reaction.name} <span>{reaction.count}</span>
                        </button>
                    ))}
                </div>
                <div className={styles.actions}>
                    <button className={styles.reactionButton} onClick={() => setShowReactionPicker(!showReactionPicker)}>
                        😊
                    </button>
                    {showReactionPicker && (
                        <div className={styles.reactionPicker}>
                            {availableReactions.map(r => (
                                <button key={r.id} onClick={() => handleReactionClick(r.id)}>
                                    {r.name}
                                </button>
                            ))}
                        </div>
                    )}
                    <button>Ответить</button>
                </div>
            </div>
        </div>
    );
}

export default CommentElement;