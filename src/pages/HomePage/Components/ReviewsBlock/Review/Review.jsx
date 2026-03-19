import styles from './Review.module.css';

function ReviewBlock({reviewData}) {

    return (
        <>
            <div className={styles.review}>
                <div className={styles.reviewTop}>
                    <h3>"</h3>
                    <p>{(reviewData.text.length > 400) ? reviewData.text.slice(0, 400) + '...' : reviewData.text}</p>
                </div>
                <div className={styles.reviewBottom}>
                    <div className={styles.reviewUser}>
                        <img src="" alt="Аватар пользователя" />
                        <div className={styles.reviewUserInfo}>
                            <h4>{reviewData.authorName}</h4>
                            <p>{reviewData.authorRole}</p>
                        </div>
                    </div>
                    <div className={styles.reviewDate}>
                        <p>24.12.2024</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ReviewBlock;