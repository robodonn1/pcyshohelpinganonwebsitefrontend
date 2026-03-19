import { useRef, useEffect, useState } from 'react';
import ReviewBlock from './Review/Review';
import styles from './ReviewsBlock.module.css';
import { useNavigate } from 'react-router-dom';

const reviews = [
    { text: "Отличный сервис, всё понравилось", authorName: "Дмитрий", authorRole: "Пользователь", date: "" },
    { text: "Товар качественный, доставка быстрая. Обязательно закажу ещё", authorName: "Максим", authorRole: "Доктор", date: "" },
    { text: "Пользуюсь этим продуктом уже месяц. Доволен как слон! Рекомендую всем друзьям и знакомым. Спасибо", authorName: "Джей", authorRole: "Пользователь", date: "" },
    { text: "Заказывал в подарок жене. Она была в восторге! Упаковка красивая, внутри всё целое. Цена приятно удивила. Теперь только к вам. Спасибо за вашу работу и отличное обслуживание. Обязательно вернусь", authorName: "Лерой", authorRole: "Пользоваталь", date: "" },
    { text: "Решил обновить свою старую технику и выбрал этот смартфон после долгих раздумий и сравнения характеристик с конкурентами. Сразу скажу — не пожалел ни разу! Экран яркий и сочный, даже на солнце изображение остаётся чётким, что для меня очень важно, так как я много времени провожу на улице. Батарея держится уверенно целый день при активном использовании: мессенджеры, видео, музыка и навигатор. Отдельно хочу похвалить камеру — фотографии получаются детализированными даже в помещении при слабом освещении, а ночной режим просто преображает снимки. Процессор тянет все игры на максимальных настройках без нагрева. К сборке претензий нет, всё монолитно и приятно на ощупь. Из незначительных минусов — к стеклу быстро собираются отпечатки пальцев, но это решается чехлом и плёнкой. Доставка пришла быстрее ожидаемого, курьер был вежлив. Коробка не повреждена, внутри комплект полностью соответствовал описанию. Очень доволен покупкой и рекомендую этот магазин", authorName: "Чмоня", authorRole: "Пользоваталь", date: "" },
];

function ReviewsBlock({ isGuest }) {
    const navigate = useNavigate();
    const slider = useRef();
    const itemWidth = 834;
    const len = reviews.length;
    const totalWidth = len * itemWidth;

    const triplicatedReviews = [...reviews, ...reviews, ...reviews];

    useEffect(() => {
        if (slider.current) {
            slider.current.scrollLeft = totalWidth;
        }
    }, [totalWidth]);

    const [isProgrammatic, setIsProgrammatic] = useState(false);

    const handleScroll = () => {
        if (isProgrammatic) {
            setIsProgrammatic(false);
            return;
        }

        const scrollLeft = slider.current.scrollLeft;
        const clientWidth = slider.current.clientWidth;

        if (scrollLeft < totalWidth - itemWidth / 3 * 4) {
            const newScrollLeft = scrollLeft + totalWidth;
            setIsProgrammatic(true);

            const originalBehavior = slider.current.style.scrollBehavior;
            slider.current.style.scrollBehavior = 'auto';
            slider.current.scrollLeft = newScrollLeft - itemWidth / 3 * 4;
            slider.current.style.scrollBehavior = originalBehavior;
        }
        else if (scrollLeft > totalWidth * 2 - clientWidth + itemWidth / 3 * 4) {
            const newScrollLeft = scrollLeft - totalWidth;
            setIsProgrammatic(true);

            const originalBehavior = slider.current.style.scrollBehavior;
            slider.current.style.scrollBehavior = 'auto';
            slider.current.scrollLeft = newScrollLeft + itemWidth / 3 * 4;
            slider.current.style.scrollBehavior = originalBehavior;
        }
    };

    const handleScrollEnd = () => {
        if (isProgrammatic) {
            return;
        }
        const scrollLeft = slider.current.scrollLeft;
        const clientWidth = slider.current.clientWidth;

        if (scrollLeft < totalWidth) return
        else if (scrollLeft > totalWidth * 2 - clientWidth) return
        else {
            const nearest = Math.round(slider.current.scrollLeft / itemWidth) * itemWidth;
            const maxScroll = slider.current.scrollWidth - slider.current.clientWidth;
            const newScrollLeft = Math.max(0, Math.min(nearest, maxScroll));
            slider.current.scrollLeft = newScrollLeft;
        }
    }

    const handlePrev = () => {
        slider.current.scrollLeft -= itemWidth;
    };

    const handleNext = () => {
        slider.current.scrollLeft += itemWidth;
    };

    const handleOurReview = () => {
        if (isGuest)
            navigate('/login');
    }

    return (
        <>
            <div className={styles.reviewsBlockBg}>
                <h1>Отзывы</h1>
                <div className={styles.reviewsBlock}>
                    <button onClick={handlePrev}>{"<"}</button>
                    <div
                        className={styles.reviews}
                        ref={slider}
                        style={{ scrollBehavior: 'smooth' }}
                        onScroll={() => handleScroll()}
                        onScrollEnd={() => handleScrollEnd()}
                    >
                        {triplicatedReviews.map((review, index) => (
                            <ReviewBlock
                                reviewData={review}
                                key={`${index}-${Math.floor(index / len)}`}
                            />
                        ))}
                    </div>
                    <button onClick={handleNext}>{">"}</button>
                </div>
                <button onClick={handleOurReview}>Написать свой</button>
            </div>
        </>
    );
}

export default ReviewsBlock;