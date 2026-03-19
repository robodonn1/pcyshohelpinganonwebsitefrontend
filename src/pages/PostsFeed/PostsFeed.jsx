import { useEffect, useMemo, useState } from 'react';
import PostsBlock from './Components/PostsBlock/PostsBlock';
import TagsBlock from './Components/TagsBlock/TagsBlock';
import styles from './PostsFeed.module.css';
import axios from 'axios';
import { useOutletContext } from 'react-router-dom';
import FeedHeader from './Components/FeedHeader/FeedHeader';
import usePostActions from '../../utils/PostUtil';

function PostsFeed() {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [errorTag, setErrorTag] = useState("");

    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);
    const [posts, setPosts] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const { user } = useOutletContext();

    const { handleLike, handleFavorite, handleDelete } = usePostActions({setPosts});

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);

                const [postsRes, tagsRes, categoriesRes] = await Promise.all([
                    axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/posts', { withCredentials: true }),
                    axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/tags', { withCredentials: true }),
                    axios.get('http://cfe10936-961a-4087-88c0-a4fdc3d9386a-00-gngmyr8wnp5.pike.replit.dev/posts/categories', { withCredentials: true }),
                ])

                if (postsRes.data.success)
                    setPosts(postsRes.data.posts);
                else
                    setError(postsRes.data.erorr);

                if (tagsRes.data.success)
                    setTags(tagsRes.data.tags);
                else
                    setErrorTag(tagsRes.data.error);

                if (categoriesRes.data.success)
                    setCategories(categoriesRes.data.categories);
                else
                    setErrorTag(categoriesRes.data.error);

            } catch (e) {
                setError(e.message);
            } finally {
                setIsLoading(false);
            }
        }
        fetchData();
    }, []);

    const toogleTag = (tagId) => {
        setSelectedTags(prev =>
            prev.includes(tagId)
                ? prev.filter(t => t !== tagId)
                : [...prev, tagId]
        );
    }

    const handleCategorySelect = (categoryId) => {
        setSelectedCategoryId(categoryId);
    };

    const filteredPosts = useMemo(() => {
        let filtered = posts;

        if (selectedTags.length > 0) {
            filtered = filtered.filter(post =>
                post.tags && post.tags.some(tag => selectedTags.includes(tag.id))
            );
        }

        if (selectedCategoryId !== null) {
            filtered = filtered.filter(post => post.categoryId === selectedCategoryId);
        }

        if (searchQuery.trim() !== '') {
            const query = searchQuery.trim().toLowerCase();
            filtered = filtered.filter(post => {
                const titleMatch = post.title?.toLowerCase().includes(query);
                const textMatch = post.text?.toLowerCase().includes(query);
                return titleMatch || textMatch;
            });
        }


        return filtered;
    }, [posts, selectedTags, selectedCategoryId, searchQuery]);

    return (
        <>
            <FeedHeader
                categories={categories}
                selectedCategoryId={selectedCategoryId}
                onCategorySelect={handleCategorySelect}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />
            <div className={styles.feedPage}>
                <PostsBlock
                    isLoading={isLoading}
                    error={error}
                    posts={filteredPosts}
                    user={user}
                    onLike={handleLike}
                    onFavorite={handleFavorite}
                    onDelete={handleDelete}
                />
                <TagsBlock
                    isLoading={isLoading}
                    error={errorTag}
                    tags={tags}
                    selectedTags={selectedTags}
                    onTagClick={toogleTag}
                />
            </div>
        </>
    );
}

export default PostsFeed;