import TagElement from './TagElement/TagElement';
import styles from './TagsBlock.module.css';

function TagsBlock({ isLoading, error, tags, selectedTags, onTagClick }) {

    if (isLoading) return (<><h1>Загрузка...</h1></>);

    else if (error) return (<><h1>{error}</h1></>);

    else return (
        <>
            <div className={styles.tagsBlock}>
                <h1>Популярные теги</h1>
                <div className={styles.tags}>
                    {tags.map((tag, index) => (
                        <TagElement tagData={tag} key={index} isSelected={selectedTags.includes(tag.id)} onClick={() => onTagClick(tag.id)} />
                    ))}
                </div>
            </div>
        </>
    );
}

export default TagsBlock;