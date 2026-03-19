

function usePostTime() {
    function formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();

        const diffMs = now - date;
        const diffSeconds = Math.floor(diffMs / 1000);
        const diffMinutes = Math.floor(diffSeconds / 60);
        const diffHours = Math.floor(diffMinutes / 60);
        const diffDays = Math.floor(diffHours / 24);

        // Меньше минуты
        if (diffSeconds < 60) {
            return 'только что';
        }

        // Меньше часа
        if (diffMinutes < 60) {
            return formatRussianTime(diffMinutes, 'минута', 'минуты', 'минут');
        }

        // Меньше 24 часов
        if (diffHours < 24) {
            return formatRussianTime(diffHours, 'час', 'часа', 'часов');
        }

        // Меньше 7 дней
        if (diffDays < 7) {
            return formatRussianTime(diffDays, 'день', 'дня', 'дней');
        }

        // Форматируем дату
        return formatRussianDate(date);
    }

    // Вспомогательная функция для склонений
    function formatRussianTime(value, one, two, five) {
        const lastDigit = value % 10;
        const lastTwoDigits = value % 100;

        if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
            return `${value} ${five} назад`;
        }

        if (lastDigit === 1) {
            return `${value} ${one} назад`;
        }

        if (lastDigit >= 2 && lastDigit <= 4) {
            return `${value} ${two} назад`;
        }

        return `${value} ${five} назад`;
    }

    // Форматирование даты
    function formatRussianDate(date) {
        const day = date.getDate();
        const month = date.toLocaleString('ru', { month: 'long' });
        const year = date.getFullYear();
        const currentYear = new Date().getFullYear();

        if (year !== currentYear) {
            return `${day} ${month} ${year}`;
        }

        return `${day} ${month}`;
    }

    return { formatDate, formatRussianDate, formatRussianTime }
}

export default usePostTime;