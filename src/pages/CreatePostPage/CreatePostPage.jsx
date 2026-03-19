import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // добавим useNavigate для редиректа
import styles from './CreatePostPage.module.css'; // можно переименовать в PostForm.module.css
import axios from 'axios';

function PostForm() {
    const navigate = useNavigate();
    const { id } = useParams(); // если есть, значит редактирование
    const isEditing = !!id; // или location.pathname.includes('/edit')

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        text: "",
        categoryId: "",
    });
    const [selectedTagIds, setSelectedTagIds] = useState([]);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [existingImages, setExistingImages] = useState([]); // для режима редактирования

    // Загрузка категорий и тегов (общая часть)
    useEffect(() => {
        const fetchCommonData = async () => {
            try {
                const [catRes, tagsRes] = await Promise.all([
                    axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/categories', { withCredentials: true }),
                    axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/tags', { withCredentials: true })
                ]);
                if (catRes.data.success) {
                    setCategories(catRes.data.categories);
                } else {
                    setError(catRes.data.error);
                }
                if (tagsRes.data.success) {
                    setTags(tagsRes.data.tags);
                }
            } catch (e) {
                setError(e.response?.data?.error ?? "Ошибка загрузки данных");
            }
        };
        fetchCommonData();
    }, []);

    // Загрузка данных поста при редактировании
    useEffect(() => {
        if (isEditing) {
            const fetchPost = async () => {
                try {
                    setLoading(true);
                    const res = await axios.get(`http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/${id}`, { withCredentials: true });
                    if (res.data.success) {
                        const post = res.data.post;
                        setFormData({
                            title: post.title,
                            text: post.text,
                            categoryId: post.categoryId,
                        });
                        setSelectedTagIds(post.tags.map(t => t.id));
                        setExistingImages(post.images || []); // предполагаем, что сервер возвращает images
                    } else {
                        setError(res.data.error);
                    }
                } catch (e) {
                    setError(e.response?.data?.error ?? "Ошибка загрузки поста");
                } finally {
                    setLoading(false);
                }
            };
            fetchPost();
        } else {
            setLoading(false); // для создания ничего не загружаем дополнительно
        }
    }, [id, isEditing]);

    // Обработчики формы
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCategoryChange = (e) => {
        setFormData(prev => ({ ...prev, categoryId: e.target.value }));
    };

    const handleTagToggle = (tagId) => {
        setSelectedTagIds(prev =>
            prev.includes(tagId) ? prev.filter(id => id !== tagId) : [...prev, tagId]
        );
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 5) {
            setError("Можно загрузить не более 5 изображений");
            return;
        }
        setSelectedFiles(files);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess(false);
        setSubmitting(true);

        // Валидация
        if (!formData.title.trim()) {
            setError("Заголовок не может быть пустым");
            setSubmitting(false);
            return;
        }
        if (!formData.text.trim()) {
            setError("Текст поста не может быть пустым");
            setSubmitting(false);
            return;
        }
        if (!formData.categoryId) {
            setError("Выберите категорию");
            setSubmitting(false);
            return;
        }

        const form = new FormData();
        form.append('title', formData.title);
        form.append('text', formData.text);
        form.append('categoryId', formData.categoryId);
        form.append('tagIds', JSON.stringify(selectedTagIds));

        selectedFiles.forEach(file => {
            form.append('photos', file);
        });

        try {
            const url = isEditing
                ? `http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/${id}/edit`
                : 'http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/create';

            // ✅ Используем form (FormData) для обоих случаев
            const res = await axios.post(url, form, {
                withCredentials: true,
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (res.data.success) {
                setSuccess(true);
                if (!isEditing) {
                    // Очищаем форму только для создания
                    setFormData({
                        title: "",
                        text: "",
                        categoryId: categories[0]?.id || "",
                    });
                    setSelectedTagIds([]);
                    setSelectedFiles([]);
                }
                setTimeout(() => {
                    if (isEditing) {
                        navigate(`/post/${id}`);
                    } else {
                        navigate(`/post/${res.data.post.id}`);
                    }
                }, 1000);
            } else {
                setError(res.data.error || "Ошибка сохранения");
            }
        } catch (err) {
            setError(err.response?.data?.error || err.message || "Ошибка сети");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className={styles.loading}>Загрузка...</div>;

    return (
        <div className={styles.container}>
            <h1>{isEditing ? 'Редактирование поста' : 'Создание поста'}</h1>
            {success && <p className={styles.success}>Пост успешно сохранён!</p>}
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="title">Заголовок</label>
                    <input
                        type="text"
                        name="title"
                        id="title"
                        className={styles.input}
                        value={formData.title}
                        onChange={handleInputChange}
                        disabled={submitting}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Категория</label>
                    <select
                        name="categoryId"
                        className={styles.select}
                        value={formData.categoryId}
                        onChange={handleCategoryChange}
                        disabled={submitting}
                    >
                        <option value="">Выберите категорию</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                <div className={styles.formGroup}>
                    <label>Теги</label>
                    <div className={styles.tagsContainer}>
                        {tags.map(tag => (
                            <label key={tag.id} className={styles.tagItem}>
                                <input
                                    type="checkbox"
                                    value={tag.id}
                                    checked={selectedTagIds.includes(tag.id)}
                                    onChange={() => handleTagToggle(tag.id)}
                                    disabled={submitting}
                                />
                                <span>{tag.name}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="text">Текст</label>
                    <textarea
                        rows={8}
                        name="text"
                        id="text"
                        className={styles.textarea}
                        value={formData.text}
                        onChange={handleInputChange}
                        disabled={submitting}
                    />
                </div>

                {isEditing && existingImages.length > 0 && (
                    <div className={styles.existingImages}>
                        <label>Текущие изображения</label>
                        <div className={styles.imageList}>
                            {existingImages.map((img, idx) => (
                                <img key={idx} src={img.url} alt={`existing-${idx}`} className={styles.thumbnail} />
                            ))}
                        </div>
                    </div>
                )}

                <div className={styles.formGroup}>
                    <label>Новые изображения (до 5)</label>
                    <div className={styles.fileInput}>
                        <input
                            type="file"
                            id="photos"
                            accept="image/*"
                            multiple
                            onChange={handleFileChange}
                            disabled={submitting}
                            style={{ display: 'none' }}
                        />
                        <label htmlFor="photos" className={styles.fileInputLabel}>
                            Перетащите файлы сюда или нажмите для выбора
                        </label>
                    </div>
                    {selectedFiles.length > 0 && (
                        <div className={styles.fileList}>
                            <p>Выбрано файлов: {selectedFiles.length}</p>
                            <ul>
                                {Array.from(selectedFiles).map((file, idx) => (
                                    <li key={idx}>{file.name}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" className={styles.button} disabled={submitting}>
                    {submitting ? 'Сохранение...' : (isEditing ? 'Сохранить' : 'Создать')}
                </button>
            </form>
        </div>
    );
}

export default PostForm;