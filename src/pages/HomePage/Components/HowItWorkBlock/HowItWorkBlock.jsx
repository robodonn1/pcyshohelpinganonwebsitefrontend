import styles from './HowItWorkBlock.module.css';

function HowItWorkBlock() {
    return (
        <div className={styles.howItWork}>
            <div className={styles.howTitle}>
                <h1>Как это работает</h1>
                <p>Три простых шага</p>
            </div>
            <div className={styles.howSteps}>
                <div className={styles.howStep}>
                    <div className={styles.howIcon}>
                        <img src="" alt="" />
                    </div>
                    <div className={styles.howText}>
                        <h3>Напишите пост</h3>
                        <p>Поделитесь своими мыслями, чувствами и переживаниями, которые помогут справиться с вашей ситуацией</p>
                    </div>
                    <div className={styles.stepNum}>
                        <h2>1</h2>
                    </div>
                </div>
                <div className={styles.howStep}>
                    <div className={styles.howIcon}>
                        <img src="" alt="" />
                    </div>
                    <div className={styles.howText}>
                        <h3>Напишите пост</h3>
                        <p>Поделитесь своими мыслями, чувствами и переживаниями, которые помогут справиться с вашей ситуацией</p>
                    </div>
                    <div className={styles.stepNum}>
                        <h2>2</h2>
                    </div>
                </div>
                <div className={styles.howStep}>
                    <div className={styles.howIcon}>
                        <img src="" alt="" />
                    </div>
                    <div className={styles.howText}>
                        <h3>Напишите пост</h3>
                        <p>Поделитесь своими мыслями, чувствами и переживаниями, которые помогут справиться с вашей ситуацией</p>
                    </div>
                    <div className={styles.stepNum}>
                        <h2>3</h2>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HowItWorkBlock;