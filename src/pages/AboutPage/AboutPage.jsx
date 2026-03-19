import styles from './AboutPage.module.css';

function AboutPage() {
    return (
        <>
            <div className={styles.aboutPage}>
                <div className={styles.aboutHero}>
                    <div className={styles.aboutHeroText}>
                        <h1>Психея Пост - это место где можно быть самим собой</h1>
                        <p>Безопасная, анонимная платформа, где ты можешь делится своими переживаниями, получать поддержку от других людей и получать ответы от специалистов, которые помогут восстановить психическое здоровье.</p>
                    </div>
                    <img src="/images/cloud.svg" alt="облако" />
                </div>
                <div className={styles.advantages}>
                    <h1>Почему именно мы?</h1>
                    <div className={styles.advanteges}>
                        <div className={styles.advantage}>
                            <img src="/images/anonim.png" alt="икнока преимущества" />
                            <div className={styles.advantageText}>
                                <h2>Анонимность</h2>
                                <p>У тебя есть возможность делиться своими переживаниями анонимно. Твоя личность не может быть публична без твоего разрешения.</p>
                            </div>
                        </div>
                        <div className={styles.advantage}>
                            <img src="/images/comunity.png" alt="икнока преимущества" />
                            <div className={styles.advantageText}>
                                <h2>Поддежрка сообщества</h2>
                                <p>Люди, которые уже пережили опыт подобный твоему. Найди тех, кто может дать совет как справляться с проблемами в бытовой жизни.</p>
                            </div>
                        </div>
                        <div className={styles.advantage}>
                            <img src="/images/license.png" alt="икнока преимущества" />
                            <div className={styles.advantageText}>
                                <h2>Верифицированные специалисты</h2>
                                <p>Каждый специалист на сайте имеет медицинскую лицензию, а также прошел проверку на ее актуальность. Можете быть уверенны, все подтвержденные специалисты, являются реальными докторами.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.aboutInfo}>
                    <h1>Информация для обратной связи</h1>
                    <div className={styles.aboutInfoText}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Что-то</th>
                                    <th>Что-то</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Адрес</td>
                                    <td>г. Оренбург</td>
                                </tr>
                                <tr>
                                    <td>Почта</td>
                                    <td>psyheapost@mail.ru</td>
                                </tr>
                                <tr>
                                    <td>Номер телефона</td>
                                    <td>рандомный номер</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AboutPage;